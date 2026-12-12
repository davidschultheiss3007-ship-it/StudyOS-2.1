// Regenerate the unified view from the ten canonical topics, without copies.
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const directory = 'src/modules/semester-5/wirtschaftsrecht/topics';
const files = fs.readdirSync(directory).filter(file => /^(?:0[1-9]|10)-.*\.js$/.test(file)).sort((a, b) => Number(a.includes('gesetzestexte')) - Number(b.includes('gesetzestexte')) || a.localeCompare(b));
if (files.length !== 10) throw new Error('All nine lectures and the reference must exist first.');
const entries = await Promise.all(files.map(async (file, i) => ({
  file,
  number: i + 1,
  meta: (await import(pathToFileURL(path.resolve(directory, file)))).meta,
})));
const meta = {
  id: 'wr-gesamtansicht',
  title: 'Gesamtansicht · Wirtschaftsrecht',
  source: 'Wirtschaftsrecht 2 · WS 2026/2027 · alle neun Vorlesungen (489 PDF-Seiten) und Gesetzessammlung (356 PDF-Seiten)',
  estimatedMinutes: entries.reduce((sum, entry) => sum + entry.meta.estimatedMinutes, 0),
  sections: entries.map(({ number, meta: item }) => ({
    id: `wr-gesamt-kapitel-${number}`,
    title: item.title,
    pages: item.source,
  })),
  keyTakeaways: entries.slice(0, 9).map(entry => entry.meta.keyTakeaways[0]),
  examFocus: entries.slice(0, 9).map(entry => entry.meta.examFocus[0]),
  pitfalls: entries.slice(0, 9).map(entry => entry.meta.pitfalls[0]),
};
const body = entries.map(({ file, number }) => `import Kapitel${number} from './${file.replace(/\.js$/, '.mdx')}';
import { meta as kapitel${number} } from './${file}';`).join('\n') + `
import { proseComponents } from '@/components/learning/visuals/prose.jsx';

export const List = proseComponents.ul;
export const Item = proseComponents.li;

` + entries.map(({ number, meta: item }) => `<section id="wr-gesamt-kapitel-${number}">

<ChapterDivider number={${number}} title={${JSON.stringify(item.title)}} source={${JSON.stringify(item.source)}} />

<Kapitel${number} />

### Lernanker und Prüfungsschwerpunkte

<Card title="Kernaussagen" tone="accent">
<List>{kapitel${number}.keyTakeaways.map((text, index) => <Item key={index}>{text}</Item>)}</List>
</Card>

<ExamFocusBox examFocus={kapitel${number}.examFocus} pitfalls={kapitel${number}.pitfalls} />

</section>
`).join('\n');
fs.writeFileSync(`${directory}/00-wr-gesamtansicht.js`, `export const meta = ${JSON.stringify(meta, null, 2)};\n`);
fs.writeFileSync(`${directory}/00-wr-gesamtansicht.mdx`, body);
console.log(`Unified view generated from ${entries.length} canonical MDX topics.`);
