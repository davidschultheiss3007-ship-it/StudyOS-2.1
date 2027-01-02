// Prüft die Zusammenfassung Seite für Seite gegen das Skript.
// Aufruf: node tools/check-zusammenfassung.mjs [--modul industrieoekonomik] [--kapitel 3]
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createProcessor } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';
import remarkMath from 'remark-math';

export const MODULE = {
  qualitaetsmanagement: { kapitel: 7, seiten: 'docs/qm/zusammenfassung-seiten.json' },
  industrieoekonomik: { kapitel: 9, seiten: 'docs/ioek/zusammenfassung-seiten.json' },
  // Eigene Zeitgrenze, von David am 30.12.2026 freigegeben. Ohne Angabe gilt REGELN.gesamt.
  'corporate-financial-management': { kapitel: 11, seiten: 'docs/cfm/zusammenfassung-seiten.json', gesamt: [240, 470] },
  wirtschaftsrecht: { kapitel: 9, seiten: 'docs/wr/zusammenfassung-seiten.json' },
};

export const REGELN = {
  woerterProMinute: 20, minutenJeSkizze: 4, minutenJeMiniskizze: 2, minutenJeTafel: 1.5, minutenJeNorm: 0.5, formelzeichenProMinute: 60,
  // Ziel 360 Minuten, dazu 10 % Toleranz.
  gesamt: [240, 396], woerterJeAbsatz: 35, seitenJeBeleg: 2, seitenJeStation: 8, woerterJeSeite: 6, woerterJeSkizze: 25,
};
const TAFELN = new Set(['Tafel', 'Kette', 'Strang', 'Register', 'Raster', 'Bewertungsbogen']);
// Normschema (WR): Paragraf unterstreichen, Pluszeichen, ein Pfeil. Die Merkmale selbst zählen als Wörter.
const NORMEN = new Set(['Norm']);
const OHNE_TEXT = new Set(['className', 'label', 'art', 'id', 'expr', 'von', 'bis', 'min', 'breit']);
const zaehle = text => text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
const attribut = (node, name) => {
  const value = node.attributes.find(a => a.name === name)?.value;
  return typeof value === 'object' && value ? value.data.estree.body[0].expression.value : value;
};
// 'AB3' liegt hinter Seite 193, damit die Arbeitsblätter Kapitel 3 abschließen.
// '200b' ist die zweite Folie mit der gedruckten Nummer 200 (IÖK Teil 8).
// '2.10' ist PDF 2, Folie 10 (CFM) und muss Text bleiben, sonst wird daraus 2.1.
export const rang = seite => {
  const s = String(seite);
  if (s.startsWith('AB')) return 193 + Number(s.slice(2)) / 10;
  if (s.includes('.')) { const [pdf, folie] = s.split('.').map(Number); return pdf * 1000 + folie; }
  return s.endsWith('b') ? Number(s.slice(0, -1)) + 0.5 : Number(s);
};
// Zeichen, die man wirklich schreibt. Bruchstrich und griechische Buchstaben zählen einmal, Satzbefehle nicht.
export const formelzeichen = tex => tex
  .replace(/\\(begin|end)\{\w+\}|\\(left|right|text|mathrm|quad|qquad)(?![a-zA-Z])/g, '')
  .replace(/\\[a-zA-Z]+/g, '§').replace(/[\s{}_^&\\]/g, '').length;

function sammle(node, teil, figuren) {
  if (!node || typeof node !== 'object') return;
  const name = node.type?.startsWith('mdxJsx') ? node.name : node.type === 'JSXElement' ? node.openingElement.name.name : null;
  if (name === 'NurLesen') return;
  if (name === 'Zeitbudget') { teil.budget += Number(attribut(node, 'min')); return; }
  if (figuren.has(name)) { teil.skizzen++; teil.zeichnen += figuren.get(name); }
  if (TAFELN.has(name)) teil.tafeln++;
  if (NORMEN.has(name)) teil.normen++;
  if (name === 'Formula') { teil.formeln++; teil.tex += ' ' + attribut(node, 'expr'); }
  if (['inlineMath', 'math'].includes(node.type)) { teil.tex += ' ' + node.value; return; }
  if (node.type === 'CallExpression' && node.callee.name === 'seite') {
    teil.belege.push(node.arguments.map(a => String(a.value)));
    return;
  }
  if (['mdxJsxAttribute', 'JSXAttribute'].includes(node.type) && OHNE_TEXT.has(node.name?.name ?? node.name)) return;
  const text = ['text', 'inlineCode', 'JSXText'].includes(node.type) ? node.value
    : node.type === 'mdxJsxAttribute' && typeof node.value === 'string' ? node.value
      : node.type === 'Literal' ? String(node.value) : '';
  if (text) teil.text += ' ' + text;
  if (node.type === 'paragraph') {
    const vorher = teil.text;
    teil.text = '';
    node.children.forEach(kind => sammle(kind, teil, figuren));
    teil.absaetze.push(teil.text);
    teil.text = vorher + ' ' + teil.text;
    return;
  }
  for (const [key, kind] of Object.entries(node)) {
    if (['position', 'loc', 'range'].includes(key)) continue;
    if (Array.isArray(kind)) kind.forEach(k => sammle(k, teil, figuren));
    else if (kind && typeof kind === 'object') sammle(kind, teil, figuren);
  }
}
// Lesekästen stehen direkt hinter ihrer Station. Jeder wird für sich gesammelt.
function sammleLesen(node, figuren) {
  const kasten = leer();
  node.children.forEach(kind => sammle(kind, kasten, figuren));
  return kasten;
}
const leer = () => ({ text: '', belege: [], absaetze: [], skizzen: 0, zeichnen: 0, tafeln: 0, normen: 0, formeln: 0, tex: '', budget: 0 });
const glatt = text => text.normalize('NFC').toLowerCase().replace(/[\s\u00ad]+/g, ' ');
const ohneLeer = tex => tex.replace(/\s+/g, '');

export function pruefe({ mdx, seiten, kapitel, anzahl = 7, gesamt = REGELN.gesamt }) {
  const fehler = [];
  // Jeder Import aus einem Pfad mit /figuren/ zählt als Skizze: KleineSkizzen.jsx mit 2 Minuten, alle übrigen mit 4.
  const figuren = new Map([...mdx.matchAll(/import\s*\{([^}]+)\}\s*from\s*'([^']*\/figuren\/[^']+)'/g)].flatMap(([, namen, pfad]) =>
    namen.match(/\w+/g).map(name => [name, pfad.endsWith('KleineSkizzen.jsx') ? REGELN.minutenJeMiniskizze : REGELN.minutenJeSkizze])));
  const stationen = [];
  const bilanz = [];
  for (const section of createProcessor({ remarkPlugins: [remarkGfm, remarkMath] }).parse(mdx).children.filter(n => n.name === 'section')) {
    const id = attribut(section, 'id');
    const nummer = Number(id?.match(/^zf-k(\d+)$/)?.[1]);
    if (!nummer) { fehler.push(`${id} · unerwarteter Abschnitt`); continue; }
    if (kapitel && nummer !== kapitel) continue;
    const ganz = leer();
    sammle(section, ganz, figuren);
    const minuten = Math.round(zaehle(ganz.text) / REGELN.woerterProMinute + ganz.zeichnen + ganz.tafeln * REGELN.minutenJeTafel + ganz.normen * REGELN.minutenJeNorm
      + formelzeichen(ganz.tex) / REGELN.formelzeichenProMinute);
    bilanz.push({ Kapitel: nummer, Wörter: zaehle(ganz.text), Skizzen: ganz.skizzen, Tafeln: ganz.tafeln, ...(ganz.normen && { Normen: ganz.normen }), Formelzeichen: formelzeichen(ganz.tex), Minuten: minuten, Angabe: ganz.budget });
    if (Math.abs(minuten - ganz.budget) > 5) fehler.push(`Kapitel ${nummer} · Zeitbudget ${ganz.budget}, berechnet ${minuten}`);
    for (const absatz of ganz.absaetze) {
      if (zaehle(absatz) > REGELN.woerterJeAbsatz) fehler.push(`Kapitel ${nummer} · Fließtext mit ${zaehle(absatz)} Wörtern: ${absatz.trim().slice(0, 50)}`);
    }
    for (const node of section.children) {
      if (node.name === 'NurLesen') stationen.findLast(st => st.nummer === nummer)?.lesen.push(sammleLesen(node, figuren));
      if (node.name !== 'Station') continue;
      const teil = leer();
      sammle(node, teil, figuren);
      stationen.push({ ...teil, lesen: [], nummer, von: attribut(node, 'von'), bis: attribut(node, 'bis') });
    }
  }
  const soll = seiten.filter(s => s.art === 'inhalt' && (!kapitel || s.kapitel === kapitel));
  let ende = 0;
  for (const st of stationen) {
    const name = `Station ${st.von}–${st.bis}`;
    if (rang(st.von) <= ende || rang(st.bis) < rang(st.von)) fehler.push(`${name} · nicht in Skriptreihenfolge`);
    ende = rang(st.bis);
    const eigene = soll.filter(s => rang(s.seite) >= rang(st.von) && rang(s.seite) <= rang(st.bis));
    if (eigene.length > REGELN.seitenJeStation) fehler.push(`${name} · ${eigene.length} Inhaltsseiten, teilen`);
    if (!st.skizzen && !st.tafeln && !st.normen && !st.formeln) fehler.push(`${name} · keine Darstellung`);
    const dichte = zaehle(st.text) + st.skizzen * REGELN.woerterJeSkizze + formelzeichen(st.tex) / 5;
    const heft = eigene.filter(s => s.teil !== 'lesen').length;
    if (dichte < heft * REGELN.woerterJeSeite) fehler.push(`${name} · zu dünn für ${heft} Seiten`);
    for (const beleg of st.belege) {
      if (beleg.length > REGELN.seitenJeBeleg) fehler.push(`${name} · Sammelbeleg ${beleg.join(', ')}`);
      for (const s of beleg) if (!eigene.some(e => e.seite === s)) fehler.push(`${name} · Seite ${s} gehört nicht hierher`);
    }
  }
  const fehlt = (teil, worte) => worte.filter(wort => !glatt(teil.text).includes(glatt(wort)) && !ohneLeer(teil.tex).includes(ohneLeer(wort)));
  // teil: 'lesen' = Folie steht ganz im Lesekasten. nachweisLesen = Folie steht im Heft und zusätzlich im Lesekasten.
  const pruefeLesen = (s, st, worte) => {
    const kaesten = st?.lesen.filter(k => k.belege.some(b => b.includes(s.seite))) ?? [];
    if (!kaesten.length) { fehler.push(`Seite ${s.seite} · fehlt im Leseteil: ${s.kern}`); return; }
    const offen = kaesten.map(k => fehlt(k, worte)).sort((a, b) => a.length - b.length)[0];
    for (const wort of offen) fehler.push(`Seite ${s.seite} · Nachweis fehlt im Leseteil: ${wort}`);
  };
  for (const s of soll) {
    if (s.teil !== undefined && s.teil !== 'lesen') { fehler.push(`Seite ${s.seite} · unbekannter Teil: ${s.teil}`); continue; }
    if (!['A', 'B', 'C'].includes(s.stufe) || !s.kern || !s.nachweis?.length) { fehler.push(`Seite ${s.seite} · Seitenplan unvollständig`); continue; }
    const st = stationen.find(x => rang(s.seite) >= rang(x.von) && rang(s.seite) <= rang(x.bis));
    const imHeft = st?.belege.some(b => b.includes(s.seite));
    if (s.teil === 'lesen') {
      if (imHeft) fehler.push(`Seite ${s.seite} · als Leseteil gekennzeichnet, steht aber im Abschreibteil`);
      pruefeLesen(s, st, s.nachweis);
      continue;
    }
    if (s.nachweisLesen) pruefeLesen(s, st, s.nachweisLesen);
    if (!imHeft) { fehler.push(`Seite ${s.seite} · fehlt: ${s.kern}`); continue; }
    for (const wort of fehlt(st, s.nachweis)) fehler.push(`Seite ${s.seite} · Nachweis fehlt: ${wort}`);
  }
  const summe = bilanz.reduce((n, b) => n + b.Minuten, 0);
  if (!kapitel) {
    if (bilanz.length !== anzahl) fehler.push(`${bilanz.length} statt ${anzahl} Kapitel`);
    if (summe < gesamt[0] || summe > gesamt[1]) fehler.push(`Gesamtzeit ${summe} min außerhalb ${gesamt.join('–')}`);
  }
  return { fehler, bilanz, summe, soll: soll.length, lesen: soll.filter(s => s.teil === 'lesen').length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const option = name => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; };
  const id = option('--modul') ?? 'qualitaetsmanagement';
  const modul = MODULE[id];
  if (!modul) throw new Error(`Unbekanntes Modul ${id}`);
  const kapitel = option('--kapitel');
  const { fehler, bilanz, summe, soll, lesen } = pruefe({
    mdx: readFileSync(`src/modules/semester-5/${id}/zusammenfassung/index.mdx`, 'utf8'),
    seiten: JSON.parse(readFileSync(modul.seiten, 'utf8')),
    kapitel: kapitel ? Number(kapitel) : undefined,
    anzahl: modul.kapitel,
    gesamt: modul.gesamt,
  });
  console.table(bilanz);
  fehler.forEach(f => console.error(f));
  if (lesen) console.log(`${soll - lesen} Seiten im Heft · ${lesen} Seiten im Leseteil`);
  console.log(`${soll} Inhaltsseiten · ${summe} min · ${fehler.length} Fehler`);
  if (fehler.length) process.exitCode = 1;
}
