import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

// From the repository root with Node 22.15+ or 24+. Keep MDX opaque so this
// checks the real routing, not a reconstruction of the registry via regex.
registerHooks({
  load(url, context, next) {
    if (url.endsWith('.mdx')) return { format: 'module', source: 'export default import.meta.url', shortCircuit: true };
    return next(url, context);
  },
});
const registry = await import(pathToFileURL(path.resolve('src/data/moduleRegistry.js')));
const modules = registry.getModulesBySemester('semester-5');
const base = 'src/modules/semester-5';
const fileText = file => readFileSync(file, 'utf8');
const ids = list => list.map(item => item.id);
const hash = data => createHash('sha256').update(JSON.stringify(data)).digest('hex');
const fingerprint = list => Object.fromEntries(list.map(item => [item.id, hash(item)]));
function unique(list, scope) {
  assert(list.every(Boolean) && list.length === new Set(list).size, scope + ' · leere oder doppelte ID');
}

assert.deepEqual(ids(modules).sort(), readdirSync(base, { withFileTypes: true })
  .filter(entry => entry.isDirectory()).map(entry => entry.name).sort(), 'Modulregister');
const otherIDs = new Set(registry.allModules.filter(m => m.semesterId !== 'semester-5').flatMap(m => ids(m.topics)));
unique([...otherIDs, ...modules.flatMap(m => ids(m.topics))], 'Semesterübergreifende Fortschritts-IDs');

const inventory = {};
const counts = [];
for (const mod of modules) {
  const dir = path.join(base, mod.id, 'topics');
  const topics = registry.getTopicsForModule(mod.id);
  const questions = registry.getQuestionsForModule(mod.id);
  const exams = registry.getExamsForModule(mod.id);
  const files = readdirSync(dir).filter(name => /^\d+-.+\.mdx$/.test(name));
  assert.deepEqual(ids(topics), ids(mod.topics), mod.id + ' · Reihenfolge');
  const sources = await Promise.all(topics.map(async ({ Content }) =>
    fileURLToPath(Content.load ? (await Content.load()).default : Content)));
  assert.deepEqual(sources.map(source => path.basename(source)).sort(), files.sort(), mod.id + ' · MDX-Register');
  const entries = {};
  for (const [index, topic] of topics.entries()) {
    const sourcePath = sources[index];
    const mdx = fileText(sourcePath);
    const { meta } = await import(pathToFileURL(sourcePath.replace(/\.mdx$/, '.js')));
    assert.equal(meta.id, topic.id, sourcePath);
    assert(topic.title && topic.source && topic.sections.length && topic.sections.every(s => s.title && s.pages), topic.id);
    const sections = ids(topic.sections);
    unique(sections, topic.id);
    const anchors = [...mdx.matchAll(/<section\b[^>]*?\sid=["']([^"']+)["']/g)].map(m => m[1]);
    assert.deepEqual(anchors, sections, topic.id + ' · Sprungmarken');
    entries[topic.id] = {
      sections, source: topic.source, exercises: (mdx.match(/<Exercise\b/g) ?? []).length,
      visuals: (mdx.match(/<(?:DataChart|Diagram|SchematicFigure|DataTable|Formula|svg|EconDiagram)\b/g) ?? []).length,
      notes: (mdx.match(/<SourceNote\b/g) ?? []).length,
    };
  }
  unique(ids(questions), mod.id + ' · Fragen');
  for (const q of questions) {
    assert(Object.hasOwn(entries, q.topicId) && q.question && q.source && q.explanation && q.options.length >= 2, q.id);
    const answers = q.type === 'multiple' ? q.correctAnswers : [q.correctAnswer];
    assert(['multiple', 'single'].includes(q.type) && answers.length && new Set(answers).size === answers.length &&
      answers.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length), q.id + ' · Lösungsschlüssel');
  }
  unique(ids(exams), mod.id + ' · Prüfungen');
  const tasks = exams.flatMap(exam => {
    const items = exam.sections.flatMap(section => section.tasks);
    unique(ids(items), exam.id);
    assert(items.length && items.every(t => t.task && t.solution && t.sourceRef &&
      (!t.topicId || Object.hasOwn(entries, t.topicId))), exam.id + ' · Aufgaben');
    return items;
  });
  const notebook = mod.Notebook && path.basename(fileURLToPath(mod.Notebook));
  if (notebook) {
    assert(Object.hasOwn(entries, mod.overviewId), mod.id + ' · Gesamtansicht');
    const mdx = fileText(fileURLToPath(mod.Notebook));
    assert(mdx.trim(), mod.id + ' · Heft');
    if (mod.notebookSections) {
      const current = mod.notebookSections.map(([id]) => id);
      const aliases = mod.notebookSections.flatMap(([, , old = []]) => old);
      unique([...current, ...aliases], mod.id + ' · Heft-Lesezeichen');
      const anchors = [...mdx.matchAll(/<section id="([^"]+)"/g)].map(match => match[1]);
      assert.deepEqual(current, anchors.filter(id => id !== 'quellen'), mod.id + ' · Heftnavigation');
    }
  }
  if (mod.Summary) {
    const mdx = fileText(fileURLToPath(mod.Summary));
    const anchors = [...mdx.matchAll(/<section id="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(mod.summarySections.map(([id]) => id), anchors, mod.id + ' · Navigation der Zusammenfassung');
  }
  inventory[mod.id] = { topics: entries, questions: fingerprint(questions), exams: fingerprint(exams), notebook };
  counts.push({ Modul: mod.id, Topics: topics.length, Anker: Object.values(entries).flatMap(t => t.sections).length,
    Übungen: Object.values(entries).reduce((sum, t) => sum + t.exercises, 0), Fragen: questions.length,
    Prüfungen: exams.length, Aufgaben: tasks.length });
}

const [mode, file] = process.argv.slice(2);
if (mode === '--save') {
  mkdirSync(path.dirname(file), { recursive: true });
  writeFileSync(file, JSON.stringify(inventory, null, 2) + '\n', { flag: 'wx' });
} else if (mode === '--compare') {
  const before = JSON.parse(fileText(file));
  for (const [id, old] of Object.entries(before)) {
    const current = inventory[id];
    assert(current, id);
    if (old.notebook) assert.equal(current.notebook, old.notebook, id);
    for (const [key, topic] of Object.entries(old.topics)) {
      const now = current.topics[key];
      assert(now, key);
      for (const section of topic.sections) assert(now.sections.includes(section), key + '#' + section);
      assert(now.exercises >= topic.exercises, key + ' · fehlende Übung');
      if (now.notes < topic.notes || now.source !== topic.source) console.warn(key + ' · Quellenänderung prüfen');
    }
    for (const type of ['questions', 'exams']) {
      for (const [key, digest] of Object.entries(old[type])) {
        assert.equal(current[type][key], digest, key + ' · fehlender oder veränderter Datensatz');
      }
    }
  }
} else assert(!mode, 'node tools/check-semester-5.mjs [--save|--compare Datei.json]');
console.table(counts);
