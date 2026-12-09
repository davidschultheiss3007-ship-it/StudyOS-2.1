// Source mapping and numerical content-contract checks for the CorpFM bundle.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { compile } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

const root = 'src/modules/semester-5/corporate-financial-management';
const read = file => fs.readFileSync(file, 'utf8');
const load = file => import(pathToFileURL(path.resolve(file)));
const files = fs.readdirSync(`${root}/topics`).filter(f => /^\d\d-.*\.js$/.test(f)).sort();
const ids = new Set(), anchors = new Set();
let sections = 0, exercises = 0, figures = 0;
assert.equal(files.length, 12, 'Twelve topics; duplicate PDF 6 is mapped to existing topic 03');
for (const file of files) {
  const { meta } = await load(`${root}/topics/${file}`);
  const body = read(`${root}/topics/${file.replace(/\.js$/, '.mdx')}`);
  assert.equal(meta.id, file.slice(3, -3));
  assert(!ids.has(meta.id), `Duplicate topic: ${meta.id}`);
  ids.add(meta.id);
  assert(meta.title && meta.source && meta.estimatedMinutes > 0);
  const actual = [...body.matchAll(/<section\s+id="([^"]+)"/g)].map(m => m[1]);
  assert.deepEqual(actual, meta.sections.map(s => s.id), `${file}: ordered section anchors`);
  for (const section of meta.sections) {
    assert(section.pages && section.title && /^[a-z0-9-]+$/.test(section.id));
    assert(!anchors.has(section.id), `Duplicate anchor: ${section.id}`);
    anchors.add(section.id);
  }
  for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) assert(meta[key]?.length, `${file}: ${key}`);
  assert(!/COMPONENT-GAP|<svg\b|#[\da-fA-F]{6}\b|style=|\.pdf\?url/.test(body), `${file}: static central palette without pending gaps`);
  assert((body.match(/<SourceNote>/g) ?? []).length >= actual.length, `${file}: source notes`);
  assert(read(`${root}/module.js`).includes(`./topics/${file}`), `${file}: metadata registration`);
  assert(read(`${root}/topics/index.js`).includes(`./${file.replace(/\.js$/, '.mdx')}`), `${file}: content registration`);
  await compile(body, { remarkPlugins: [remarkGfm, remarkMath] });
  sections += actual.length;
  exercises += (body.match(/<Exercise\b/g) ?? []).length;
  figures += (body.match(/<(?:DataChart|Diagram|SchematicFigure|DataTable|Formula)\b/g) ?? []).length;
}
const { module } = await load(`${root}/module.js`);
assert.equal(module.topics.length, ids.size);
assert(module.topics.every(t => ids.has(t.id) && t.hasContent && t.status === 'available'));
assert.equal(module.sources.length, 13, 'All source files are bibliographically mapped');
assert(module.sources.every(s => s.title && s.detail && !s.href));
const { questions } = await load(`${root}/questions.js`);
const questionIds = new Set();
for (const q of questions) {
  assert(!questionIds.has(q.id), `Duplicate question: ${q.id}`);
  questionIds.add(q.id);
  assert(ids.has(q.topicId) && q.source && q.question && q.explanation);
  assert(q.options?.length >= 2);
  const answers = q.type === 'multiple' ? q.correctAnswers : [q.correctAnswer];
  assert(answers?.length && new Set(answers).size === answers.length);
  assert(answers.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length));
}
assert([...ids].every(id => questions.some(q => q.topicId === id)), 'Quiz covers every topic');
const { exams } = await load(`${root}/exams.js`);
const examIds = new Set(), taskIds = new Set();
let tasks = 0;
for (const exam of exams) {
  assert(!examIds.has(exam.id)); examIds.add(exam.id);
  assert(exam.durationMinutes > 0 && exam.totalPoints > 0);
  let total = 0;
  for (const section of exam.sections) {
    let points = 0;
    for (const task of section.tasks) {
      assert(!taskIds.has(task.id), `Duplicate task: ${task.id}`); taskIds.add(task.id);
      assert(task.points > 0 && task.task && task.solution && task.gradingHints?.length && task.sourceRef);
      points += task.points; tasks++;
    }
    assert.equal(points, section.points, `${exam.id}/${section.id}: points`);
    total += points;
  }
  assert.equal(total, exam.totalPoints, `${exam.id}: total points`);
}
assert(read(`${root}/index.js`).includes('{ module, topics, questions, exams }'));
console.log(JSON.stringify({ result: 'PASS', topics: ids.size, sections, figures, exercises,
  sourceFiles: module.sources.length, questions: questions.length, exams: exams.length, tasks,
  limits: 'Structural and score checks only; PDF fidelity and visual comparison are documented separately.' }, null, 2));
