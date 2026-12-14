// Registration and content-contract check; source fidelity is audited separately.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const root = 'src/modules/semester-5/multidimensional-leadership';
const read = file => fs.readFileSync(file, 'utf8');
const files = fs.readdirSync(`${root}/topics`).filter(file => /^\d\d-.*\.js$/.test(file)).sort();
assert(files.length >= 9, 'Nine source-based topics plus exam aids (10–12)');
const ids = new Set();
const anchors = new Set();
let sections = 0;
let figures = 0;
for (const file of files) {
  const { meta } = await import(pathToFileURL(path.resolve(root, 'topics', file)));
  const body = read(`${root}/topics/${file.replace(/\.js$/, '.mdx')}`);
  assert.equal(meta.id, file.slice(3, -3), `${file}: ID equals filename slug`);
  assert(!ids.has(meta.id), `${file}: unique topic ID`);
  ids.add(meta.id);
  assert(meta.title && meta.source && meta.estimatedMinutes > 0);
  if (meta.id === 'ml-fuehrungspersoenlichkeit') assert.equal(meta.sections.length, 10, 'Workshop plus two articles');
  else assert(meta.sections.length >= 4 && meta.sections.length <= 8, `${file}: 4–8 sections`);
  const actual = [...body.matchAll(/<section\s+id="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(actual, meta.sections.map(section => section.id), `${file}: anchor order matches metadata`);
  for (const section of meta.sections) {
    assert(!anchors.has(section.id), `${file}: unique section anchor`);
    assert(/^[a-z0-9-]+$/.test(section.id) && section.pages && section.title);
    anchors.add(section.id);
  }
  for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) assert(meta[key]?.length >= 4, `${file}: ${key}`);
  assert(!/COMPONENT-GAP|<svg\b|#[\da-fA-F]{6}\b|style=|<Explorable\b/.test(body), `${file}: central static palette, no pending gaps`);
  assert((body.match(/<SourceNote>/g) ?? []).length >= meta.sections.length, `${file}: section sources`);
  assert(read(`${root}/module.js`).includes(`./topics/${file}`), `${file}: module metadata`);
  assert(read(`${root}/topics/index.js`).includes(`./${file.replace(/\.js$/, '.mdx')}`), `${file}: MDX registration`);
  sections += actual.length;
  figures += (body.match(/<(?:DataChart|DataTable|Diagram|SchematicFigure|CompareCard|Timeline|QuadrantMatrix)\b/g) ?? []).length;
}
const moduleSource = read(`${root}/module.js`);
const downloads = [...moduleSource.matchAll(/from ['"]([^'"]+\.pdf)\?url['"]/g)].map(match => match[1]);
assert.equal(downloads.length, 0, 'Source PDFs stay outside the app bundle');
const { module: moduleData } = await import(pathToFileURL(path.resolve(root, 'module.js')));
assert.deepEqual(moduleData.topics.map(topic => topic.id), [...ids]);
assert.equal(moduleData.sources.length, 14, 'PDF inventory including assessment');
assert(moduleData.sources.every(source => source.title && source.detail && !source.href));
assert(read('src/data/moduleRegistry.js').includes(`../modules/semester-5/multidimensional-leadership/index.js`));
assert(read('src/data/semesters.js').includes("'multidimensional-leadership'"));
assert(read(`${root}/index.js`).includes('{ module, topics, questions, exams }'));
console.log(JSON.stringify({ result: 'PASS', topics: ids.size, sections, figures, sources: moduleData.sources.length, sourceDownloads: downloads.length,
  limits: 'Structural contract only. Figure fidelity and source coverage are documented in docs/ML_*.md.' }, null, 2));
