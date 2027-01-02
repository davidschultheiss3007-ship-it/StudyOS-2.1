import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { registerHooks } from 'node:module';
import { createProcessor } from '@mdx-js/mdx';

// Keep MDX opaque while checking the actual lazy imports, like check-semester-5.
registerHooks({
  load(url, context, next) {
    if (url.endsWith('.mdx')) return { format: 'module', source: 'export default import.meta.url', shortCircuit: true };
    return next(url, context);
  },
});
const { bundle } = await import('../src/modules/semester-5/industrieoekonomik/index.js');
const { module: mod, topics } = bundle;
const ids = items => items.map(item => item.id);
assert.deepEqual(ids(topics), ids(mod.topics));
const overview = mod.topics.at(-1);
const parts = mod.topics.slice(0, -1);
assert.equal(mod.overviewId, 'ioek-gesamtansicht');
assert.equal(overview.id, mod.overviewId);
assert.deepEqual(ids(parts), Array.from({ length: 9 }, (_, i) => `ioek-teil-${i + 1}`));
assert.equal(overview.estimatedMinutes, parts.reduce((sum, t) => sum + t.estimatedMinutes, 0));
assert.deepEqual(overview.sections, parts.map((t, i) => ({
  id: `ioek-gesamt-teil-${i + 1}`,
  title: t.title.replace(/^Teil \d+ · /, ''),
  pages: t.source,
})));
for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) {
  assert.equal(overview[key].length, parts.length, key);
  parts.forEach((part, i) => {
    const item = overview[key][i];
    assert(item && part[key].includes(item), `${part.id} · ${key}`);
  });
}

const urls = await Promise.all(topics.map(async t => new URL((await t.Content.load()).default)));
const files = urls.map(url => readFileSync(url, 'utf8'));
// Only inspect actual MDX elements and imports. Comments and code samples cannot stand in for a part.
const tree = createProcessor().parse(files.at(-1));
const declarations = tree.children.filter(n => n.type === 'mdxjsEsm')
  .flatMap(n => n.data.estree.body).filter(n => n.type === 'ImportDeclaration');
const imports = new Map(declarations.map(d => [new URL(d.source.value, urls.at(-1)).href, d.specifiers]));
assert(imports.has(new URL('./ioek-overview.css', urls.at(-1)).href), 'CSS der Gesamtansicht');
function binding(url, name) {
  const spec = imports.get(url)?.find(s => name ? s.imported?.name === name : s.type === 'ImportDefaultSpecifier');
  assert(spec, `Import fehlt: ${url}`);
  return spec.local.name;
}
const meta = binding(urls.at(-1).href.replace(/\.mdx$/, '.js'), 'meta');
const sections = tree.children.filter(n => n.type === 'mdxJsxFlowElement');
assert.deepEqual(sections.map(n => n.name), parts.map(() => 'section'));
function props(node) {
  return Object.fromEntries(node.attributes.map(({ name, value }) =>
    [name, typeof value === 'string' ? value : `{${value.value.trim()}}`]));
}
for (const [i, section] of sections.entries()) {
  const { id } = parts[i];
  assert(urls[i].pathname.endsWith(`-${id}.mdx`), id);
  const content = binding(urls[i].href);
  const part = binding(urls[i].href.replace(/\.mdx$/, '.js'), 'meta');
  assert.equal(props(section).id, overview.sections[i].id, id);
  const children = section.children.filter(n => n.type === 'mdxJsxFlowElement');
  assert.deepEqual(children.map(n => n.name), ['ChapterDivider', 'TopicContent', 'ChapterReview'], id);
  const [divider, lesson, review] = children.map(props);
  assert.deepEqual(divider, {
    label: 'Teil', number: `{${i + 1}}`, title: `{${meta}.sections[${i}].title}`, source: `{${part}.source}`,
  }, `${id} · Trenner`);
  assert.equal(lesson.Content, `{${content}}`, `${id} · Inhalt`);
  assert.equal(review.topic, `{${part}}`, `${id} · Rückblick`);
}
const anchors = new Set();
for (const [i, file] of files.entries()) {
  assert.deepEqual([...file.matchAll(/<section\s+id="([^"]+)"/g)].map(m => m[1]), ids(topics[i].sections));
  for (const [, id] of file.matchAll(/\sid=["']([^"']+)["']/g)) {
    assert(!anchors.has(id), 'Doppelte MDX-ID ' + id);
    anchors.add(id);
  }
}
console.log({ result: 'PASS', parts: parts.length, anchors: anchors.size, minutes: overview.estimatedMinutes });
