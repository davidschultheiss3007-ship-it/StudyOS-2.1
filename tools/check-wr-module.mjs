// Run: node tools/check-wr-module.mjs
// Structural coverage; source text/stations are checked separately by Python.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { pathToFileURL } from 'node:url';

const base = 'src/modules/semester-5/wirtschaftsrecht';
const read = file => fs.readFileSync(file, 'utf8');
const load = file => import(pathToFileURL(path.resolve(file)));
const files = fs.readdirSync(`${base}/topics`).filter(file => /^\d{2}-.*\.js$/.test(file)).sort((a, b) => Number(a.includes('gesetzestexte')) - Number(b.includes('gesetzestexte')) || a.localeCompare(b));
assert.equal(files.length, 11, 'Nine lectures, reference and overall view');
const entries = [];
let figureCount = 0;
for (const file of files) {
  const { meta } = await load(`${base}/topics/${file}`);
  const body = read(`${base}/topics/${file.replace(/\.js$/, '.mdx')}`);
  assert.equal(file.slice(3, -3), meta.id, `${file}: filename/id`);
  const anchors = [...body.matchAll(/<section\s+id="([^"]+)"/g)].map(match => match[1]);
  assert.deepEqual(anchors, meta.sections.map(section => section.id), `${file}: section/metadata anchors`);
  assert.equal(new Set(anchors).size, anchors.length, `${file}: unique anchors`);
  for (const section of meta.sections) assert(section.pages?.length, `${file}: precise page references`);
  for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) assert(meta[key]?.length >= 4, `${file}: ${key}`);
  assert(!/COMPONENT-GAP|#[\da-f]{6}\b/.test(body), `${file}: central palette, no pending gaps`);
  assert(!/<Explorable\b/.test(body), `${file}: all content initially visible`);
  assert(body.includes('<SourceNote>') || file.startsWith('00-'), `${file}: source notes`);
  figureCount += (body.match(/<(?:DataTable|Diagram|CompareCard|Timeline|SchematicFigure)\b/g) ?? []).length;
  entries.push({ file, meta, body });
}
const lectureIds = entries.slice(1, 10).map(entry => entry.meta.id);
const lecture9 = entries.find(entry => entry.meta.id === 'wr-verein-ag-und-se');
assert(lecture9, 'Lecture 9 is registered');
assert.equal(lecture9.meta.sections.length, 8, 'Lecture 9: eight source-based sections');
assert.equal((lecture9.body.match(/<Exercise\b/g) ?? []).length, 13, 'Lecture 9: all thirteen source cases');
assert(lecture9.body.includes('SE-VO, SEAG und SEBG'), 'Lecture 9: missing law texts explicitly marked');
const inventory9 = read('docs/WR_INVENTORY_9.md');
for (let page = 1; page <= 58; page++) {
  assert(inventory9.includes(`| ${page} |`), `Lecture 9: inventory includes source page ${page}`);
}
const exercises9 = [...lecture9.body.matchAll(/<Exercise\b[\s\S]*?<\/Exercise>/g)].map(match => match[0]);
for (const [index, exercise] of exercises9.entries()) {
  assert(exercise.includes('"A: ') && exercise.includes('"B: '), `Lecture 9, case ${index + 1}: readable A/B solutions`);
  assert(exercise.includes('question={<><p>'), `Lecture 9, case ${index + 1}: separate question paragraphs`);
}
assert.equal(new Set(entries.map(entry => entry.meta.id)).size, 11, 'Unique topic IDs');
const overview = entries[0];
for (const entry of entries.slice(1)) {
  assert(overview.body.includes(`./${entry.file.replace(/\.js$/, '.mdx')}`), `Unified view includes full ${entry.meta.id}`);
  assert(overview.body.includes(`./${entry.file}`), `Unified view includes learning anchors for ${entry.meta.id}`);
}
const allChildAnchors = entries.slice(1).flatMap(entry => entry.meta.sections.map(section => section.id));
assert.equal(new Set(allChildAnchors).size, allChildAnchors.length, 'Child anchors remain unique in overall view');
const moduleSource = read(`${base}/module.js`);
const registry = read(`${base}/topics/index.js`);
for (const { file } of entries) {
  assert(moduleSource.includes(`./topics/${file}`), `Module lists ${file}`);
  assert(registry.includes(`./${file.replace(/\.js$/, '.mdx')}`), `MDX registered: ${file}`);
}
const sourcePaths = [...moduleSource.matchAll(/from ['"]([^'"]+\.pdf)\?url['"]/g)].map(match => match[1]);
assert.equal(sourcePaths.length, 0, 'Source PDFs stay outside the app bundle');
const { module: moduleData } = await load(`${base}/module.js`);
assert.equal(moduleData.sources.length, 10, 'Ten bibliographic source references');
assert(moduleData.sources.every(source => source.title && source.detail && !source.href));
assert(read('src/data/moduleRegistry.js').includes(`../modules/semester-5/wirtschaftsrecht/index.js`));
assert(read('src/data/semesters.js').includes("'wirtschaftsrecht'"));

const { questions } = await load(`${base}/questions.js`);
const { exams } = await load(`${base}/exams.js`);
// Load the real bundle while leaving MDX compilation to Vite.
registerHooks({
  load(url, context, next) {
    if (url.endsWith('.mdx')) return { format: 'module', source: 'export default import.meta.url', shortCircuit: true };
    return next(url, context);
  },
});
const { bundle } = await load(`${base}/index.js`);
const { topics } = await load(`${base}/topics/index.js`);
assert.equal(bundle.questions, questions);
assert.equal(bundle.exams, exams);
assert.equal(bundle.topics, topics);
assert.deepEqual(bundle.module, { ...bundle.module, ...moduleData, overviewId: overview.meta.id });
assert(topics.some(topic => topic.id === bundle.module.overviewId), 'Overview topic is registered');
for (const id of ['wr9-q11', 'wr9-q12', 'wr9-q13']) {
  assert(questions.some(question => question.id === id), `Lecture 9: missing station coverage ${id}`);
}
for (const exam of exams) {
  assert(exam.sections.flatMap(section => section.tasks).some(task => task.sourceRef.includes('Stationen 3, 6 und 9')), `${exam.id}: stations 3, 6 and 9 covered`);
  assert(exam.instructions.some(instruction => instruction.includes('Normschemata aus Vorlesung 9')), `${exam.id}: source limitation before tasks`);
}
assert.equal(new Set(questions.map(q => q.id)).size, questions.length, 'Unique question IDs');
const referenceId = 'wr-gesetzestexte-und-definitionen';
assert(entries.some(({ meta }) => meta.id === referenceId), 'Reference chapter registered');
const quizIds = [...lectureIds, referenceId];
const counts = Object.fromEntries(quizIds.map(id => [id, 0]));
const answerPositions = new Set();
for (const question of questions) {
  assert(quizIds.includes(question.topicId), `${question.id}: valid topicId`);
  counts[question.topicId]++;
  assert(question.source && question.explanation, `${question.id}: source and explanation`);
  assert.equal(new Set(question.options).size, question.options.length, `${question.id}: distinct options`);
  const answers = question.type === 'single' ? [question.correctAnswer] : question.correctAnswers;
  assert(answers?.length && answers.every(i => Number.isInteger(i) && i >= 0 && i < question.options.length), `${question.id}: answer indices`);
  answers.forEach(i => answerPositions.add(i));
}
for (const [id, count] of Object.entries(counts)) assert(count >= 8, `${id}: at least eight source-based questions`);
assert(answerPositions.size >= 3, 'Varied answer positions');
assert(exams.length >= 2, 'At least two complete practice exams');
assert.equal(new Set(exams.map(exam => exam.id)).size, exams.length, 'Unique exam IDs');
for (const exam of exams) {
  assert.equal(exam.sections.reduce((sum, section) => sum + section.points, 0), exam.totalPoints, `${exam.id}: total points`);
  const covered = new Set();
  const taskIds = [];
  for (const section of exam.sections) {
    assert.equal(section.tasks.reduce((sum, task) => sum + task.points, 0), section.points, `${section.id}: points`);
    for (const task of section.tasks) {
      assert(lectureIds.includes(task.topicId), `${task.id}: source topic`);
      covered.add(task.topicId);
      taskIds.push(task.id);
      assert(task.task && task.solution && task.sourceRef && task.gradingHints?.length, `${task.id}: task, source, full solution, marking guide`);
    }
  }
  assert.equal(new Set(taskIds).size, taskIds.length, `${exam.id}: unique task IDs`);
  assert.deepEqual([...covered].sort(), [...lectureIds].sort(), `${exam.id}: all nine lectures covered`);
}
console.log(JSON.stringify({ result: 'PASS', topics: 11, lectures: 9, sourceDownloads: 0,
  overallChapters: 10, paletteFigures: figureCount, questions: questions.length,
  questionsPerLecture: Object.fromEntries(lectureIds.map(id => [id, counts[id]])),
  referenceQuestions: counts[referenceId], practiceExams: exams.length,
  limits: 'Structural coverage; source-fidelity and visual quality additionally use the PDF check and documented browser audit.' }, null, 2));
