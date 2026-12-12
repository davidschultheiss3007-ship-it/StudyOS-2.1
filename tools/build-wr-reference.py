"""Rebuild the complete source companion as static MDX; no legal updates.

Run with Python and PyMuPDF installed. The original source is unchanged.
Only PDF line wrapping, running page numbers and the repeated TOC are removed.
"""
from pathlib import Path
import json
import re
import pymupdf

SOURCE = Path('sources/semester-5/Wirtschaftsrecht/Wirtschaftsrecht_2_Relevante_Gesetzestexte_Definitionen.pdf')
TARGET = Path('src/modules/semester-5/wirtschaftsrecht/topics')
GROUPS = [
    ('textgrundlage', 'Textgrundlage und Prüfvermerk', 9, 9),
    ('bgb', 'BGB · Grundlagen, Schuldrecht und Gesellschaft', 10, 124),
    ('hgb-grundlagen', 'HGB · Kaufleute, Firma, Vollmachten und Absatzmittler', 125, 188),
    ('hgb-gesellschaften', 'HGB · Personengesellschaften, stille Gesellschaft und Rechnungslegung', 189, 238),
    ('hgb-geschaefte', 'HGB · Handelsgeschäfte und Handelskauf', 239, 262),
    ('kapitalgesellschaften', 'GmbHG und AktG', 263, 315),
    ('kennzeichen-und-wettbewerb', 'MarkenG, UWG und KWG', 316, 331),
    ('weitere-gesetze', 'Insolvenz, Register, Partnerschaft und weitere Gesetze', 332, 356),
]


def js(value):
    return json.dumps(value, ensure_ascii=False)


def clean(text, page):
    lines = text.strip().splitlines()
    assert lines[-1].strip() == str(page), f'Unexpected footer on page {page}'
    return '\n'.join(lines[:-1]).strip()


def paragraphs(text):
    # Preserve legal numbering and every definition bullet, joining visual wraps.
    lines = text.splitlines()
    result = []
    for line in lines:
        line = line.strip()
        if not line:
            continue
        if re.match(r'^(?:\(\d+\)|\d+[.)]|[a-z]\)|–|Tatbestandsmerkmale|Wichtige Verweise:|Sinn\s+und\s+Zweck|Gebraucht in:|Auszug:|Seit |Kernaussage|Abs\. |Textgrundlage\.|Personengesellschaftsrecht\.|GmbH-Recht\.|Prüfvermerk\.|Aufbau\.|Arbeitsweise mit der Norm\.)', line) or not result:
            result.append(line)
        else:
            result[-1] += ' ' + line
    return [re.sub(r'\s+', ' ', p) for p in result]


def main():
    TARGET.mkdir(parents=True, exist_ok=True)
    doc = pymupdf.open(SOURCE)
    assert len(doc) == 356
    content = []
    inventory = []
    norm_count = 0
    for group_id, title, first, last in GROUPS:
        content.extend([f'<section id="wr-ref-{group_id}">', '', f'## {title}', ''])
        if first == 9:
            content.extend(['<Callout type="warn" title="Vorlesung 9 · Quellenlücke">Diese Sammlung reicht nur bis zum Stand von Vorlesung 8. Für Vorlesung 9 sind SE-VO, SEAG, SEBG und weitere fehlende Normtexte nicht ergänzt. Für VL 9 vorhanden sind insbesondere § 31 BGB (S. 14) und §§ 93, 241, 243 AktG (S. 313–315). Viele Vereins- und AG-Normen fehlen ebenfalls. Diese Auszüge ersetzen keine vollständige Textgrundlage. <a href="/topic/wirtschaftsrecht/wr-verein-ag-und-se">Vorlesung 9 · Verein, AG und SE</a></Callout>\n\n', ''])
            content.extend(['<Callout type="warn" title="Quellenstand und Prüfvorbehalt">',
                'Dieses Nachschlagewerk gibt die bereitgestellte Sammlung wieder. Die Quelle nennt als Ausgangsstand 2021 und enthält spätere Ergänzungen, sinngemäße Wiedergaben und Auszüge. Sie verlangt selbst einen Abgleich mit der amtlichen Fassung. Die Wiedergabe ist daher kein Nachweis des aktuellen Gesetzeswortlauts.',
                '</Callout>', ''])
        page = first
        while page <= last:
            text = clean(doc[page-1].get_text(), page)
            # One norm spans pp. 320–321; retain the continuation in its card.
            end_page = page
            if page == 320:
                text += '\n' + clean(doc[320].get_text(), 321)
                end_page = 321
            lines = text.splitlines()
            if page == 9:
                heading, body = lines[0], '\n'.join(lines[1:])
            else:
                norm_start = next(i for i, line in enumerate(lines) if line.startswith('§ '))
                body_lines = lines[norm_start:]
                heading = body_lines.pop(0)
                # Wrapped source heading: the first body line is a continuation
                # if it is above the first body paragraph in the PDF text blocks.
                blocks = [b[4].strip() for b in doc[page-1].get_text('blocks') if b[4].strip().startswith('§ ')]
                if blocks:
                    full_heading = re.sub(r'\s+', ' ', blocks[0])
                    # The bold heading is always a separate source block.
                    heading_lines = blocks[0].splitlines()
                    if len(heading_lines) > 1:
                        for continuation in heading_lines[1:]:
                            assert body_lines[0].strip() == continuation.strip()
                            body_lines.pop(0)
                        heading = full_heading
                body = '\n'.join(body_lines)
                norm_count += 1
            page_label = f'Seite {page}' if page == end_page else f'Seiten {page}–{end_page}'
            content.extend([f'<Card title={{{js(heading)}}}>', ''])
            for para in paragraphs(body):
                if para.startswith('Tatbestandsmerkmale und Definitionen'):
                    content.append('<h4>Tatbestandsmerkmale und Definitionen</h4>')
                    rest = para[len('Tatbestandsmerkmale und Definitionen'):].strip()
                    if rest:
                        content.append(f'<p>{{{js(rest)}}}</p>')
                else:
                    content.append(f'<p>{{{js(para)}}}</p>')
            if page == 356:
                content.extend(['<Callout type="warn" title="Quellbezeichnung">Die Quelle bezeichnet die Vorschrift als „§ 34 GG“. Diese Bezeichnung wird hier zur Quellentreue erhalten; sie ist als fehlerhafte Paragraphenbezeichnung im Grundgesetz zu beachten.</Callout>'])
            content.extend([f'<SourceNote>Wirtschaftsrecht 2 · Relevante Gesetzestexte · {page_label}</SourceNote>', '</Card>', ''])
            inventory.append(f'| {page_label} | Text / Norm und Definitionen | Statische Card mit vollständigem Text, Definitionen, Verweisen, Zweck und Vorlesungsbezug |')
            page = end_page + 1
        content.extend([f'<SourceNote>Wirtschaftsrecht 2 · Relevante Gesetzestexte · Seiten {first}–{last}</SourceNote>', '</section>', ''])
    (TARGET / '09-wr-gesetzestexte-und-definitionen.mdx').write_text('\n'.join(content), encoding='utf-8')
    meta = {
        'id': 'wr-gesetzestexte-und-definitionen',
        'title': 'Nachschlagewerk · Gesetzestexte und Definitionen',
        'source': 'Wirtschaftsrecht 2 · Relevante Gesetzestexte · WS 2026/2027 · Seiten 9–356 (Inhaltsverzeichnis: Seiten 1–8)',
        'estimatedMinutes': 180,
        'sections': [{'id': f'wr-ref-{gid}', 'title': title, 'pages': f'Seite {a}' if a == b else f'Seiten {a}–{b}'} for gid, title, a, b in GROUPS],
        'keyTakeaways': ['Die Sammlung ordnet die Normen nach Gesetzen und Paragraphen.', 'Jede Norm wird durch Tatbestandsmerkmale, Definitionen, Verweise und Vorlesungsbezüge erschlossen.', 'Bei der Falllösung zuerst Tatbestand und Merkmale bestimmen, dann definieren und subsumieren.', 'Die Rechtsfolge steht am Ende der Prüfung.', 'Sinngemäße Wiedergaben und Auszüge sind als solche zu beachten.', 'Die Quelle verlangt selbst einen Abgleich mit der amtlichen Fassung.'],
        'examFocus': ['Normmerkmale definieren und am Sachverhalt prüfen.', 'BGB-Grundlagen und handelsrechtliche Sondervorschriften zusammen lesen.', 'Registerpublizität, Vollmachten und Firmenfortführung normbezogen abgrenzen.', 'Gesellschaftsrechtliche Geschäftsführung, Vertretung und Haftung unterscheiden.', 'Die Quellverweise auf Vorlesungen und Stationen zur Wiederholung nutzen.'],
        'pitfalls': ['Die Sammlung als aktuell geprüften amtlichen Gesetzeswortlaut behandeln.', 'Sinngemäße Wiedergaben oder Auszüge mit vollständigen Vorschriften verwechseln.', 'Eine Definition nennen, ohne den Sachverhalt darunter zu subsumieren.', 'Tatbestand und Rechtsfolge vermischen.', 'Quellbezeichnung „§ 34 GG“ ungeprüft als korrekte Zitierweise übernehmen.'],
    }
    (TARGET / '09-wr-gesetzestexte-und-definitionen.js').write_text('export const meta = ' + json.dumps(meta, ensure_ascii=False, indent=2) + ';\n', encoding='utf-8')
    note = '# Wirtschaftsrecht · Ergänzende Gesetzessammlung\n\n'
    note += f'Quelle: `{SOURCE.as_posix()}` · 356 Seiten. {norm_count} Normeinträge und Einleitung vollständig als statisches MDX übernommen. Seiten 1–8: Inhaltsverzeichnis durch die App-Navigation ersetzt; Original-PDF vollständig verlinkt. Seite 321 setzt § 8 MarkenG von Seite 320 fort.\n\n'
    note += 'Alle 356 Seiten als Bilder in 18 Kontaktbögen gesichtet: ausschließlich Text, keine informativen Diagramme, Tabellen, Fotos oder Formeln. Unterstrichene Tatbestandsmerkmale werden durch die erhaltene, ausdrücklich benannte Definitionsliste erschlossen. Keine Zahlen abgeleitet.\n\n'
    note += 'Quellvorbehalte (S. 9) vollständig erhalten: Ausgangsstand 2021, spätere Ergänzungen, MoPeG-Wortlaut teilweise sinngemäß, GmbH-Ergänzungen teils Auszüge, eigener Prüfauftrag der Quelle. S. 356: „§ 34 GG“ als Quellbezeichnung gekennzeichnet. Keine externe Rechtsstandsprüfung vorgenommen.\n\n'
    note += '## Seiteninventar\n\n| PDF-Seite | Typ | Umsetzung |\n| --- | --- | --- |\n' + '\n'.join(inventory) + '\n'
    Path('docs/WR_REFERENCE_INVENTORY.md').write_text(note, encoding='utf-8')
    print(f'Generated reference: {norm_count} norm entries, {len(GROUPS)} sections, all source pages 9–356.')


if __name__ == '__main__':
    main()
