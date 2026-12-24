// StudyOS Data Science contract and source-derived numerical regression checks.
// Run with: node tools/check-ds-module.mjs
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { pathToFileURL } from 'node:url';
import { compile, createProcessor } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

const root = 'src/modules/semester-5/data-science';
const read = p => fs.readFileSync(p, 'utf8');
const load = p => import(pathToFileURL(path.resolve(p)));
const files = fs.readdirSync(`${root}/topics`).filter(f => /^\d\d-.*\.js$/.test(f)).sort();
const ids = new Set(), anchors = new Set(), charts = new Map();
let sectionCount = 0, exercises = 0;
for (const file of files) {
  const { meta } = await load(`${root}/topics/${file}`);
  const body = read(`${root}/topics/${file.replace(/\.js$/, '.mdx')}`);
  assert.equal(meta.id, file.slice(3, -3));
  assert(!ids.has(meta.id), `Duplicate topic ${meta.id}`); ids.add(meta.id);
  assert(meta.title && meta.source && meta.estimatedMinutes > 0);
  assert.deepEqual([...body.matchAll(/<section\s+id="([^"]+)"/g)].map(m => m[1]), meta.sections.map(s => s.id));
  for (const section of meta.sections) {
    assert(section.pages && section.title && !anchors.has(section.id)); anchors.add(section.id);
  }
  for (const key of ['keyTakeaways', 'examFocus', 'pitfalls']) assert(meta[key]?.length, `${file}: ${key}`);
  assert(read(`${root}/module.js`).includes(`./topics/${file}`));
  assert(read(`${root}/topics/index.js`).includes(`./${file.replace(/\.js$/, '.mdx')}`));
  sectionCount += meta.sections.length;
  if (!/^1[01]-/.test(file)) continue;
  assert(!/COMPONENT-GAP|#[\da-fA-F]{6}\b|\.pdf\?url/.test(body));
  await compile(body, { remarkPlugins: [remarkGfm, remarkMath] });
  const tree = createProcessor({ remarkPlugins: [remarkGfm, remarkMath] }).parse(body);
  const walk = node => {
    if (node.type === 'mdxJsxFlowElement' || node.type === 'mdxJsxTextElement') {
      const names = (node.attributes ?? []).filter(a => a.type === 'mdxJsxAttribute').map(a => a.name);
      assert.equal(new Set(names).size, names.length, `${file}: duplicate JSX prop in ${node.name}`);
      if (node.name === 'DataChart') {
        const props = Object.fromEntries(node.attributes.map(a => [a.name, typeof a.value === 'string' ? a.value : JSON.parse(a.value.value)]));
        assert(!charts.has(props.title), `Duplicate chart title ${props.title}`); charts.set(props.title, props);
        for (const row of [...(props.data ?? []), ...(props.series ?? []).flatMap(s => s.data ?? [])]) {
          for (const key of ['x', 'y']) if (row[key] != null) assert(Number.isFinite(row[key]), `${props.title}: finite ${key}`);
        }
      }
    }
    for (const child of node.children ?? []) walk(child);
  };
  walk(tree); exercises += (body.match(/<Exercise\b/g) ?? []).length;
  assert(!/# Originalbefehle und Codeverweise|^lm\(\.\.\.\)$|^readRDS\(\)$/m.test(body), `${file}: no extracted prose fragments`);
}
const { module } = await load(`${root}/module.js`);
assert.equal(files.length, 11); assert.equal(module.topics.length, ids.size);
assert(module.topics.every(t => ids.has(t.id) && t.hasContent && t.status === 'available'));
assert.equal(module.sources.length, 7); assert.equal(charts.size, 61); assert.equal(exercises, 12);
const { questions } = await load(`${root}/questions.js`);
const qids = new Set();
for (const q of questions) {
  assert(!qids.has(q.id) && ids.has(q.topicId)); qids.add(q.id);
  const answers = q.type === 'multiple' ? q.correctAnswers : [q.correctAnswer];
  assert(answers.length && answers.every(i => Number.isInteger(i) && i >= 0 && i < q.options.length));
  assert(q.source && q.explanation);
}
assert.equal(questions.length, 75);
assert.equal(questions.filter(q => q.topicId === 'ds-normalverteilung').length, 8);
assert([...ids].every(id => questions.some(q => q.topicId === id)), 'Quiz covers every chapter');
assert.equal((await load(`${root}/exams.js`)).exams.length, 0, 'Assessment remains paper/presentation');
const csv = read(`${root}/data/tips.csv`).trim().split(/\r?\n/).map(line => line.split(',').map(s => s.replace(/^"|"$/g, '')));
const fields = csv.shift(); const tips = csv.map(row => Object.fromEntries(fields.map((f, i) => [f, ['total_bill', 'tip', 'size'].includes(f) ? Number(row[i]) : row[i]])));
const mean = a => a.reduce((x, y) => x + y, 0) / a.length;
const near = (a, b, tol, label) => assert(Math.abs(a - b) <= tol, `${label}: ${a} vs ${b}`);
assert.equal(tips.length, 244);
const mx = mean(tips.map(r => r.total_bill)), my = mean(tips.map(r => r.tip));
const beta = tips.reduce((sum, r) => sum + (r.total_bill - mx) * (r.tip - my), 0) / tips.reduce((sum, r) => sum + (r.total_bill - mx) ** 2, 0);
const alpha = my - beta * mx;
near(alpha, 0.920270, 0.000001, 'Folie310 intercept'); near(beta, 0.105025, 0.000001, 'Folie310 slope');
near(mean(tips.filter(r => r.smoker === 'No').map(r => r.tip)), 2.991854, 0.000001, 'Folie338 No');
near(mean(tips.filter(r => r.smoker === 'Yes').map(r => r.tip)), 3.008710, 0.000001, 'Folie338 Yes');
for (const title of ['Trinkgeld und Rechnungshöhe', 'Trinkgeld: Regressionsgerade', 'Residuen: vertikale Abstände zur Geraden']) {
  assert.deepEqual(charts.get(title).data, tips.map(r => ({ x: r.total_bill, y: r.tip })), `${title}: exactly244 original records`);
}
for (const title of ['Rechnungshöhe und Gruppengröße', 'Rechnungshöhe: Regression auf Gruppengröße']) assert.deepEqual(charts.get(title).data, tips.map(r => ({ x: r.size, y: r.total_bill })));
assert.deepEqual(charts.get('Trinkgeld und Wochentag').data, tips.map(r => ({ x: ['Fri', 'Sat', 'Sun', 'Thur'].indexOf(r.day), y: r.tip })));
const multiple = charts.get('Trinkgeld: Rechnungshöhe und Raucherstatus');
for (const series of multiple.series) assert.deepEqual(series.data, tips.filter(r => r.smoker === series.name).map(r => ({ x: r.total_bill, y: r.tip })), `${series.name}: no line points/negative bills`);
assert.equal(multiple.series.reduce((sum, s) => sum + s.data.length, 0), 244);
for (const title of ['Residuen gegen angepasste Werte', 'Trichtermarkierung der Lösung', 'Q-Q-Plot der Residuen']) {
  const data = charts.get(title).data; assert.equal(data.length, 244);
  near(Math.min(...data.map(r => r.y)), -3.1982, 0.0001, `${title}: printed residual minimum`);
  near(Math.max(...data.map(r => r.y)), 3.7434, 0.0001, `${title}: printed residual maximum`);
}
for (const title of ['Sparplan: Ersparnis über Zeit', 'Lineares Modell: Residualplot', 'Zweifache Quadratwurzeltransformation', 'Transformiertes Modell: Residualplot', 'Polynom 2. Grades: Residuen', 'Polynom 4. Grades: Residuen', 'Polynom 2. Grades: Modellkurve', 'Polynom 4. Grades: Modellkurve']) assert.equal(charts.get(title).data.length, 100, title);
for (const title of ['Linearer Zusammenhang', 'Nicht-linearer Zusammenhang', 'Residuen: linearer Zusammenhang', 'Residuen: nicht-linearer Zusammenhang']) assert.equal(charts.get(title).data.length, 30, `${title}:30 source groups, no horizontal pseudo-points`);
const calibrations = JSON.parse(read('docs/DS_KAPITEL_6_7_CALIBRATIONS.json'));
const goldResults = [];
for (const [slide, name, a, b, xc, yc] of [[360, 'FX', 0.4023, -0.8674, [632,0,938,4], [429,0,130,20]], [361, 'FX.lag', 0.4061, -0.7904, [690,0,1029,4], [474.5,0,142,20]]]) {
  const p = charts.get(`Goldrendite und ${name}`), record = calibrations.find(c => c.slide === slide);
  assert.deepEqual(record.x, xc); assert.deepEqual(record.y, yc);
  assert.deepEqual(p.xTicks.map(t => t.value), [-4,0,4]); assert.deepEqual(p.yTicks.map(t => t.value), [-20,-10,0,10,20]);
  assert.equal(p.referenceLines.length, 1, `${slide}: one model line`);
  const min = Math.min(...p.data.map(r => r.y)), max = Math.max(...p.data.map(r => r.y));
  assert(min > -24 && min < -23.3 && max > 25 && max < 25.6, `${slide}: source extrema`);
  assert(p.data.every(r => r.x > -8 && r.x < 8 && r.y > -26 && r.y < 28));
  const lineFraction = p.data.filter(r => Math.abs(r.y - a - b*r.x) < 0.025).length / p.data.length;
  assert(lineFraction < 0.02, `${slide}: no artificial regression-line point trail`);
  const residualMin = Math.min(...p.data.map(r => r.y-a-b*r.x));
  const residualMax = Math.max(...p.data.map(r => r.y-a-b*r.x));
  near(residualMin, slide===360 ? -23.3303 : -21.5848, 0.08, `${slide}: printed residual Min`);
  near(residualMax, slide===360 ? 25.8014 : 24.5060, 0.08, `${slide}: printed residual Max`);
  goldResults.push({slide, marks:p.data.length, min, max, residualMin, residualMax, lineFraction});
}
const returns = charts.get('S&P500: return').data;
near(Math.min(...returns.map(r=>r.y)), -0.128, 0.001, 'Folie289 lower tail'); near(Math.max(...returns.map(r=>r.y)), 0.110, 0.001, 'Folie289 upper tail');
assert(charts.get('Residualplot A').data.some(r=>r.y>=1)); assert(charts.get('Residualplot C').data.some(r=>r.y>=1.65)); assert(charts.get('Residualplot D').data.some(r=>r.y>=0.21));
const decomposition = charts.get('Gesamte, erklärte und nicht erklärte Abweichung');
assert(decomposition.referenceLines.some(r=>r.label==='ŷᵢ − ȳ')); assert(decomposition.referenceLines.some(r=>r.label==='yᵢ − ŷᵢ'));
const explained = decomposition.referenceLines.find(r => r.label === 'ŷᵢ − ȳ').segment;
const unexplained = decomposition.referenceLines.find(r => r.label === 'yᵢ − ŷᵢ').segment;
assert.deepEqual(explained[1], unexplained[0], 'Folie302: segments meet at fitted point');
assert(decomposition.data.some(p => p.x === unexplained[1].x && p.y === unexplained[1].y), 'Folie302: upper endpoint must be an observation');
for (const p of [...explained, ...unexplained]) near(p.x, unexplained[1].x, 1e-10, 'Folie302: common x');
near(unexplained[1].x, 0.7034, 0.00005, 'Folie302: rounded review anchor');
near(explained[0].y, 0.535, 1e-10, 'Folie302: mean');
near(explained[1].y, 0.15 + (unexplained[1].x-0.04)*(0.86-0.15)/(0.96-0.04), 1e-10, 'Folie302: fitted height on drawn model line');
near(unexplained[1].y, 0.8226, 0.00005, 'Folie302: rounded observed height');
for (const [label, x, y] of [['No',53,6.9], ['Yes',55,6.2]]) {
  const anchor = multiple.referenceLines.find(r => r.label === label);
  assert.deepEqual(anchor.segment, [{x,y},{x,y}], `Folie349: ${label} label near right model endpoint`);
}
assert.deepEqual(charts.get('Rechnungshöhe: Regression auf Gruppengröße').xDomain, [0.8,6.3]);
console.log(JSON.stringify({result:'PASS',topics:ids.size,sections:sectionCount,newSections:13,newCharts:charts.size,newExercises:exercises,questions:questions.length,tips:{n:244,alpha,beta},gold:goldResults,returns:{min:Math.min(...returns.map(r=>r.y)),max:Math.max(...returns.map(r=>r.y))}},null,2));
