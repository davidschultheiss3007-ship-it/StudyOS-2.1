"""Independent PDF-to-topic coverage check. Requires PyMuPDF.

Checks all source station numbers, source page ranges, inventories, and the
complete companion text (normalized whitespace only). Semantic fidelity and
visual quality additionally require the documented audits/browser review.
"""
from pathlib import Path
import json
import re
import sys
import pymupdf

ROOT = Path('src/modules/semester-5/wirtschaftsrecht/topics')
SOURCE = Path('sources/semester-5/Wirtschaftsrecht')


def normalize(text):
    return re.sub(r'\s+', ' ', text).strip()


def meta_for(file):
    # Metadata are static data exports; Node serializes without evaluating MDX.
    import subprocess
    result = subprocess.run(['node', '--input-type=module', '-e',
        'const {meta}=await import(process.argv[1]); process.stdout.write(JSON.stringify(meta));',
        file.resolve().as_uri()], check=True, capture_output=True, encoding='utf-8')
    return json.loads(result.stdout)


def page_numbers(label):
    # The contract uses page/slide ranges, with optional comma-separated lists.
    result = set()
    for match in re.finditer(r'(\d+)(?:\s*[–−-]\s*(\d+))?', label):
        start = int(match[1])
        end = int(match[2]) if match[2] else start
        result.update(range(start, end + 1))
    return result


def paragraph(n):
    parts = [n['norm'], n['heading'], *n['text']]
    if n['defs']:
        parts.append('Tatbestandsmerkmale und Definitionen')
        parts.extend('– ' + k + (': ' + v if v else '') for k, v in n['defs'])
    for key, label in [('refs', 'Wichtige Verweise'), ('purpose', 'Sinn und Zweck, Wissenswertes'), ('used', 'Gebraucht in')]:
        if n[key]:
            parts.append(label + ': ' + n[key])
    return normalize(' '.join(parts))


def main():
    report = []
    lecture_sources = [] if '--reference-only' in sys.argv else sorted(SOURCE.glob('Vorlesung*.pdf'))
    for number, pdf in enumerate(lecture_sources, 1):
        doc = pymupdf.open(pdf)
        topic_file = ROOT / '10-wr-verein-ag-und-se.mdx' if number == 9 else next(ROOT.glob(f'{number:02}-*.mdx'))
        body = topic_file.read_text(encoding='utf-8')
        meta = meta_for(topic_file.with_suffix('.js'))
        source_text = '\n'.join(page.get_text() for page in doc)
        stations = set(int(x) for x in re.findall(r'Station (\d+)', source_text))
        topic_stations = set(int(x) for x in re.findall(r'Station\s+(\d+)', body))
        assert stations <= topic_stations, f'{topic_file}: missing source stations {stations-topic_stations}'
        covered = set().union(*(page_numbers(section['pages']) for section in meta['sections']))
        missing = set(range(1, len(doc) + 1)) - covered
        assert not missing, f'{topic_file}: source page labels omit {sorted(missing)}'
        assert not covered - set(range(1, len(doc) + 1)), f'{topic_file}: out-of-bounds page labels'
        report.append({'lecture': number, 'pdf': pdf.name, 'pages': len(doc), 'sourceStations': len(stations), 'coveredStations': len(stations & topic_stations)})

    # Compare every source norm with its rendered fields, including definition order.
    companion = pymupdf.open(SOURCE / 'Wirtschaftsrecht_2_Relevante_Gesetzestexte_Definitionen.pdf')
    reference = (ROOT / '09-wr-gesetzestexte-und-definitionen.mdx').read_text(encoding='utf-8')
    cards = re.findall(r'<Card title=\{("(?:\\.|[^"\\])*")\}>(.*?)</Card>', reference, re.S)
    assert len(cards) == 1, 'Expected one introduction'
    js = (ROOT.parent / 'components/normen.data.js').read_text(encoding='utf-8')
    data = json.loads(js[js.index('['):js.rindex(']') + 1])
    assert re.findall(r'<NormSection id="([^"]+)"', reference) == [s['id'] for s in data]
    norms = [n for s in data for n in s['norms']]
    assert len(norms) == 346 and sum(len(n['defs']) for n in norms) == 803
    assert any(n['norm'] == '§ 34 GG' and n.get('notes') for n in norms)
    card_index = 0
    for page in range(9, 357):
        if page == 321:
            continue
        text = companion[page-1].get_text().strip().splitlines()
        assert text[-1].strip() == str(page)
        text = '\n'.join(text[:-1]).strip()
        if page == 320:
            continuation = companion[320].get_text().strip().splitlines()
            assert continuation[-1].strip() == '321'
            text += '\n' + '\n'.join(continuation[:-1])
        if page != 9:
            text = text[text.index('§ '):]
        if page == 9:
            heading, body = cards[card_index]
            rendered = normalize('1 ' + json.loads(heading) + ' ' + body.split('<SourceNote>')[0].replace('**', ''))
        else:
            entry = norms[card_index - 1]
            assert int(re.search(r'\d+', entry['page'])[0]) == page
            assert sorted({int(x) for x in re.findall(r'Vorlesung (\d+)', entry['used'] or '')}) == entry['lectures']
            rendered = paragraph(entry)
        assert normalize(text) == rendered, f'Companion text differs on PDF page {page}'
        card_index += 1
    result = {'result': 'PASS', 'lecturePages': sum(row['pages'] for row in report),
              'sourceStations': sum(row['sourceStations'] for row in report),
              'companionPages': len(companion), 'completeNormEntries': 346,
              'companionText': 'exact after whitespace normalization; TOC replaced by navigation',
              'lectures': report,
              'limits': 'Page/station coverage is structural evidence, not an automatic proof of semantic equivalence; see inventories, cross-audits and browser QA.'}
    out = Path('tmp/wirtschaftsrecht/source-coverage.json')
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_text(json.dumps(result, ensure_ascii=False, indent=2), encoding='utf-8')
    print(json.dumps(result, ensure_ascii=False, indent=2))


if __name__ == '__main__':
    main()
