import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

// Run from the repository root: node tools/check-qm-overview.mjs
// Seven chapter topics are the single source of truth; the overview topic only
// imports their MDX bodies. This checks wiring, IDs, anchors and assessments.
const base = 'src/modules/semester-5/qualitaetsmanagement';
const topicDir = `${base}/topics`;
const read = file => fs.readFileSync(file, 'utf8');
const load = file => import(pathToFileURL(path.resolve(file)));

const chapterFiles = fs.readdirSync(topicDir).filter(file => /^0[1-7]-.*\.mdx$/.test(file)).sort();
assert.equal(chapterFiles.length, 7, 'Seven chapter topics');

const ids = [];
const chapterSources = [];
let visuals = 0;
for (const file of chapterFiles) {
  const body = read(`${topicDir}/${file}`);
  chapterSources.push(body);
  for (const [, component] of body.matchAll(/from\s+['"](\.\/[^'"]+\.jsx)['"]/g)) {
    chapterSources.push(read(path.resolve(topicDir, component)));
  }
  const { meta } = await load(`${topicDir}/${file.replace(/\.mdx$/, '.js')}`);
  assert.equal(file.slice(3, -4), meta.id, `${file}: ID/filename`);
  ids.push(meta.id);
  const anchors = [...body.matchAll(/<section\s+id="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(anchors, meta.sections.map(s => s.id), `${file}: section anchors match meta`);
  for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) assert(meta[key].length >= 5, `${file}: ${key}`);
  assert(!/COMPONENT-GAP|#[0-9a-f]{6}\b/i.test(body), `${file}: tokens and no pending gaps`);
  for (const match of body.matchAll(/from\s+['"]([^'"]+)['"]/g)) {
    assert(fs.existsSync(path.resolve(topicDir, match[1])), `${file}: asset exists ${match[1]}`);
  }
  visuals += (body.match(/<(?:DataChart|DataTable|Diagram|SchematicFigure|Timeline|CompareCard)\b/g) ?? []).length;
}
assert.equal(new Set(ids).size, 7, 'Unique chapter IDs');

const overview = read(`${topicDir}/00-qm-gesamtansicht.mdx`);
const { meta: overviewMeta } = await load(`${topicDir}/00-qm-gesamtansicht.js`);
const overviewAnchors = [...overview.matchAll(/<section\s+id="([^"]+)"/g)].map(m => m[1]);
assert.deepEqual(overviewAnchors, overviewMeta.sections.map(s => s.id), 'Overview anchors match meta');
for (const file of chapterFiles) assert(overview.includes(`./${file}`), `Overview imports ${file}`);
for (const term of ['BESCHAFFUNG DURCHFÜHREN', 'Schnittstellenanalyse', 'Liste der Verbesserungspotentiale']) {
  assert(chapterSources.some(source => source.includes(term)), `Supplement included: ${term}`);
}

const registry = read(`${topicDir}/index.js`);
const moduleFile = read(`${base}/module.js`);
for (const id of [...ids, 'qm-gesamtansicht']) {
  const prefix = id === 'qm-gesamtansicht' ? '00' : String(ids.indexOf(id) + 1).padStart(2, '0');
  assert(registry.includes(`./${prefix}-${id}.mdx`), `Registered: ${id}`);
  assert(moduleFile.includes(`./topics/${prefix}-${id}.js`), `Listed in module.js: ${id}`);
}

const { questions } = await load(`${base}/questions.js`);
const { exams } = await load(`${base}/exams.js`);
assert.equal(new Set(questions.map(q => q.id)).size, questions.length, 'Unique question IDs');
for (const q of questions) {
  assert(ids.includes(q.topicId), `${q.id}: topicId`);
  if (q.type === 'single') assert(q.correctAnswer >= 0 && q.correctAnswer < q.options.length, `${q.id}: answer index`);
  else assert(q.correctAnswers.every(i => i >= 0 && i < q.options.length), `${q.id}: answer indices`);
}
for (const exam of exams) {
  const sum = exam.sections.reduce((s, sec) => s + sec.points, 0);
  assert.equal(sum, exam.totalPoints, `${exam.id}: section points`);
  for (const sec of exam.sections) assert.equal(sec.tasks.reduce((s, t) => s + t.points, 0), sec.points, `${sec.id}: task points`);
}

console.log(JSON.stringify({ result: 'PASS', chapterTopics: 7, overviewTopic: 1, questions: questions.length, exams: exams.length, paletteVisuals: visuals }, null, 2));
