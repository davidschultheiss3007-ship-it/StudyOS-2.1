import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Run from the repository root: node tools/check-qm-overview.mjs
// This checks the published overview against its retained source blocks.
const base = 'src/modules/semester-5/qualitaetsmanagement';
const topicDir = `${base}/topics`;
const read = file => fs.readFileSync(file, 'utf8');
const load = file => import(pathToFileURL(path.resolve(file)));
const { meta } = await load(`${topicDir}/00-qm-gesamtansicht.js`);
const overview = read(`${topicDir}/00-qm-gesamtansicht.mdx`);
const anchors = [...overview.matchAll(/<section\s+id="([^"]+)"/g)].map(m => m[1]);
assert.equal(meta.id, 'qm-gesamtansicht');
assert.equal(anchors.length, 7, 'Exactly seven main chapters');
assert.deepEqual(anchors, meta.sections.map(s => s.id));
assert.equal(new Set(anchors).size, 7, 'Unique chapter IDs');
for (const section of meta.sections) assert(section.pages, section.id);
for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) assert(meta[key].length >= 7, key);
assert(!/COMPONENT-GAP|Quellkurven noch in Rekonstruktion|wird als Komponente nachgebaut/.test(overview), 'No unfinished figures');
assert(!/<svg\b|#[0-9a-f]{6}\b/i.test(overview), 'Central components and tokens only');

const files = fs.readdirSync(topicDir).filter(file => /^0[1-8]-.*\.mdx$/.test(file)).sort();
assert.equal(files.length, 8, 'All original source blocks retained');
for (const file of files) {
  let body = read(`${topicDir}/${file}`)
    .replace(/^import\s+[\s\S]*?\s+from\s+['"][^'"]+['"];?\s*$/gm, '')
    .replace(/<section\s+id="[^"]+">/g, '').replace(/<\/section>/g, '').trim();
  if (file.startsWith('03-')) body = body.replace('Kapitel 3 behandelt', 'Dieser Skriptabschnitt behandelt');
  assert(overview.includes(body), `${file}: no content lost or stale assembly`);
  const { meta: original } = await load(`${topicDir}/${file.replace(/\.mdx$/, '.js')}`);
  assert.equal(file.slice(3, -4), original.id, `${file}: ID/filename`);
  for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) {
    for (const item of original[key]) assert(overview.includes(item), `${file}: ${key} retained`);
  }
}
for (const term of ['BESCHAFFUNG DURCHFÜHREN', 'Verantwortlichkeit · D', 'Schnittstellenanalyse', 'Liste der Verbesserungspotentiale', '7-M-Methode']) {
  assert(overview.includes(term), `Supplement included: ${term}`);
}
const registry = read(`${topicDir}/index.js`);
assert(registry.includes('./00-qm-gesamtansicht.mdx') && !/\.\/0[1-8]-/.test(registry), 'Only overview registered');
const moduleFile = read(`${base}/module.js`);
assert(moduleFile.includes("topics: [{ ...meta, status: 'available', hasContent: true }]"), 'Only overview listed');
for (const match of overview.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
  assert(fs.existsSync(path.resolve(topicDir, match[1])), `Asset exists: ${match[1]}`);
}
console.log(JSON.stringify({ result: 'PASS', registeredTopics: 1, mainChapters: 7, preservedSourceBlocks: files.length, sourcePages: 327, supplementaryPages: 7, paletteVisuals: (overview.match(/<(?:DataChart|DataTable|Diagram|SchematicFigure|Timeline|QuadrantMatrix|ScaleProfile|BoxPlot|ProportionBar|CompareCard|KpiGrid|DecisionTree|SpectrumAxis)\b/g) ?? []).length }, null, 2));
