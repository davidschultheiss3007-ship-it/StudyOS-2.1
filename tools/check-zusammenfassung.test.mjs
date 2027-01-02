import assert from 'node:assert/strict';
import test from 'node:test';
import { formelzeichen, MODULE, pruefe, rang } from './check-zusammenfassung.mjs';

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
test('PDF.Folie sortiert nach PDF, dann Folie', () =>
  assert.deepEqual(['10.1', '2.10', '3.1', '2.9', '2.1'].sort((a, b) => rang(a) - rang(b)), ['2.1', '2.9', '2.10', '3.1', '10.1']));
test('PDF.Folie als Kennung einer Station', () => {
  const plan = seiten.map((s, i) => ({ ...s, seite: ['2.8', '2.9', '2.10'][i] }));
  const mdx = heft(gut.replace('seite(2)', "seite('2.9')").replace('seite(3)', "seite('2.10')")).replace('von={2} bis={3}', 'von="2.9" bis="2.10"');
  assert.deepEqual(fehler(mdx, plan), []);
});

// Folie 3 steht nur zum Lesen hinter der Station.
const lesen = (block, station = gut.split('\n\n')[0] + '\n\n- Noch ein paar Wörter zur Regel') => heft(station)
  .replace('</Station>\n', `</Station>\n\n<NurLesen title="Lesen">\n\n${block}\n\n</NurLesen>\n`);
const lesePlan = [...seiten.slice(0, 2), { ...seiten[2], teil: 'lesen' }];
test('Folie im Leseteil: Beleg und Nachweis gelten dort', () =>
  assert.deepEqual(fehler(lesen('- Das Klima {seite(3)}'), lesePlan), []));
test('Folie im Leseteil: fehlender Beleg', () =>
  assert.deepEqual(fehler(lesen('- Das Klima'), lesePlan), ['Seite 3 · fehlt im Leseteil: Klima']));
test('Folie im Leseteil: fehlender Nachweis', () =>
  assert.deepEqual(fehler(lesen('- Vieles {seite(3)}'), lesePlan), ['Seite 3 · Nachweis fehlt im Leseteil: Klima']));
test('Folie im Leseteil: Nachweis aus einem anderen Lesekasten reicht nicht', () =>
  assert.deepEqual(fehler(lesen('- Vieles {seite(3)}\n\n</NurLesen>\n\n<NurLesen title="B">\n\nDas Klima'), lesePlan), ['Seite 3 · Nachweis fehlt im Leseteil: Klima']));
test('Folie im Leseteil steht nicht zugleich im Heft', () =>
  assert.deepEqual(fehler(lesen('- Das Klima {seite(3)}', gut), lesePlan), ['Seite 3 · als Leseteil gekennzeichnet, steht aber im Abschreibteil']));
test('ohne Kennzeichnung reicht der Leseteil nicht', () =>
  assert.deepEqual(fehler(lesen('- Das Klima {seite(3)}')), ['Seite 3 · fehlt: Klima']));
test('unbekannte Kennzeichnung', () =>
  assert.deepEqual(fehler(heft(gut), [...seiten.slice(0, 2), { ...seiten[2], teil: 'Lesen' }]), ['Seite 3 · unbekannter Teil: Lesen']));
test('Lesekasten gehört hinter die Station der Folie', () => {
  const mdx = lesen('- Das Klima {seite(3)}').replace(/(<Station[\s\S]*<\/Station>)\n\n(<NurLesen[\s\S]*<\/NurLesen>)/, '$2\n\n$1');
  assert.deepEqual(fehler(mdx, lesePlan), ['Seite 3 · fehlt im Leseteil: Klima']);
});
test('geteilte Folie braucht Nachweise in beiden Teilen', () => {
  const plan = [...seiten.slice(0, 2), { ...seiten[2], nachweisLesen: ['Branchenwerte'] }];
  assert.deepEqual(fehler(lesen('- Branchenwerte {seite(3)}', gut), plan), []);
  assert.deepEqual(fehler(lesen('- Vieles {seite(3)}', gut), plan), ['Seite 3 · Nachweis fehlt im Leseteil: Branchenwerte']);
  assert.deepEqual(fehler(lesen('- Branchenwerte {seite(3)}'), plan), ['Seite 3 · fehlt: Klima']);
});
test('Leseteil kostet keine Zeit', () => {
  const summe = mdx => pruefe({ mdx, seiten: lesePlan, kapitel: 1 }).summe;
  assert.equal(summe(lesen('- Das Klima ' + 'Wort '.repeat(30) + '{seite(3)}')), summe(lesen('- Das Klima {seite(3)}')));
});
test('Zeitgrenze je Modul', () => {
  const zeit = gesamt => pruefe({ mdx: heft(gut), seiten, anzahl: 1, gesamt }).fehler;
  assert.match(zeit(undefined).join(), /außerhalb 240–396/);
  assert.deepEqual(zeit([1, 470]), []);
  assert.deepEqual(MODULE['corporate-financial-management'].gesamt, [240, 470]);
  assert.equal(MODULE.qualitaetsmanagement.gesamt, undefined);
  assert.equal(MODULE.industrieoekonomik.gesamt, undefined);
});
test('Normschema zählt als Darstellung mit halber Minute, Merkmale zählen als Text', () => {
  const norm = '<Norm p="§ 1 HGB" beleg={seite(2)} wenn={["Zehnerregel", { oder: ["Art 1.000", "Umfang"] }]} dann="Klima gilt dann als gut und stabil" />\n\n- Das Klima im Betrieb {seite(3)}';
  assert.deepEqual(fehler(heft(norm)), []);
  assert.match(fehler(heft(norm.replace('"Zehnerregel"', '"Regel"'))).join(), /Seite 2 · Nachweis fehlt: Zehnerregel/);
  const bilanz = mdx => pruefe({ mdx, seiten, kapitel: 1 }).bilanz[0];
  assert.equal(bilanz(heft(gut + '\n\n<Norm wenn={[]} />\n\n<Norm wenn={[]} />')).Minuten - bilanz(heft(gut)).Minuten, 1);
  assert.equal(bilanz(heft(norm)).Normen, 1);
  assert.ok(!('Normen' in bilanz(heft(gut))));
});
test('Wirtschaftsrecht: neun Kapitel ohne eigene Zeitgrenze', () => {
  assert.equal(MODULE.wirtschaftsrecht.kapitel, 9);
  assert.equal(MODULE.wirtschaftsrecht.seiten, 'docs/wr/zusammenfassung-seiten.json');
  assert.equal(MODULE.wirtschaftsrecht.gesamt, undefined);
});
