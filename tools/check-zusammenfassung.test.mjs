import assert from 'node:assert/strict';
import test from 'node:test';
import { formelzeichen, pruefe, rang } from './check-zusammenfassung.mjs';

const seiten = [
  { seite: '1', kapitel: 1, art: 'frei' },
  { seite: '2', kapitel: 1, art: 'inhalt', stufe: 'A', kern: 'Zehnerregel', nachweis: ['Zehnerregel', '1.000'] },
  { seite: '3', kapitel: 1, art: 'inhalt', stufe: 'B', kern: 'Klima', nachweis: ['Klima'] },
];
const heft = (inhalt, bis = 3) => `import { Kurve } from '../shared/figuren/Grundlagen.jsx'

<section id="zf-k1">

<Zeitbudget min={4} />

<Station von={2} bis={${bis}}>

${inhalt}

</Station>

</section>
`;
const fehler = (mdx, daten = seiten) => pruefe({ mdx, seiten: daten, kapitel: 1 }).fehler;
const gut = "<Kurve title={<>Zehnerregel bis 1.000 {seite(2)}</>} />\n\n- Qualität beeinflusst das Klima {seite(3)}";

test('vollständige Station', () => assert.deepEqual(fehler(heft(gut)), []));
test('fehlende Seite', () => assert.deepEqual(fehler(heft(gut.replace('{seite(3)}', ''))), ['Seite 3 · fehlt: Klima']));
test('Beleg ohne Inhalt reicht nicht', () =>
  assert.deepEqual(fehler(heft(gut.replace('das Klima', 'vieles'))), ['Seite 3 · Nachweis fehlt: Klima']));
test('NurLesen zählt nicht', () =>
  assert.deepEqual(fehler(heft(gut.replace(/- (.*)$/, '<NurLesen>\n\n$1\n\n</NurLesen>'))), ['Seite 3 · fehlt: Klima']));
test('Sammelbeleg', () =>
  assert.match(fehler(heft(gut.replace('seite(3)', 'seite(2, 3, 3)'))).join(), /Sammelbeleg/));
test('langer Fließtext', () =>
  assert.match(fehler(heft(gut + '\n\n' + 'Wort '.repeat(36))).join(), /Fließtext mit 36 Wörtern/));
test('unausgefüllter Seitenplan', () =>
  assert.deepEqual(fehler(heft(gut), [...seiten.slice(0, 2), { ...seiten[2], nachweis: [] }]), ['Seite 3 · Seitenplan unvollständig']));
test('Station ohne Darstellung', () =>
  assert.match(fehler(heft('- Zehnerregel 1.000 Klima und noch einige Wörter mehr dazu hier {seite(2, 3)}')).join(), /keine Darstellung/));
test('Seite außerhalb der Station', () =>
  assert.match(fehler(heft(gut, 2)).join(), /Seite 3 gehört nicht hierher/));
test('Tabelle ist kein Fließtext', () => {
  const zeilen = Array.from({ length: 12 }, () => '| eins zwei | drei vier |').join('\n');
  assert.deepEqual(fehler(heft(gut + '\n\n<Tafel>\n\n| A | B |\n|---|---|\n' + zeilen + '\n\n</Tafel>')), []);
});
test('kleine Skizzen kosten weniger Zeit', () => {
  const minuten = mdx => pruefe({ mdx, seiten, kapitel: 1 }).summe;
  assert.equal(minuten(heft(gut)) - minuten(heft(gut).replace('../shared/figuren/Grundlagen.jsx', './figuren/KleineSkizzen.jsx')), 2);
});
test('Formeln zählen als Darstellung, Zeit und Nachweis', () => {
  const formel = '<Formula title={<>Zehnerregel 1.000 {seite(2)}</>} expr="x_1=\\frac{a-GK}{2b}" />\n\n- Das Klima im ganzen Betrieb sinkt dann sofort um $\\frac{1}{2}$ {seite(3)}';
  const plan = [...seiten.slice(0, 2), { ...seiten[2], nachweis: ['Klima', '\\frac{a - GK}{2b}'] }];
  assert.deepEqual(fehler(heft(formel), plan), []);
  assert.equal(formelzeichen('x_1=\\frac{a-GK}{2b}'), 10);
  assert.equal(formelzeichen('\\begin{aligned} \\pi &= a \\\\ p &= b \\end{aligned}'), 6);
});
test('doppelte Foliennummer folgt auf die erste', () =>
  assert.deepEqual(['201', '200b', '200'].sort((a, b) => rang(a) - rang(b)), ['200', '200b', '201']));
test('Kapitelzahl je Modul', () =>
  assert.ok(pruefe({ mdx: heft(gut), seiten, anzahl: 9 }).fehler.includes('1 statt 9 Kapitel')));
