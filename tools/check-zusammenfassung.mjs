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
};

export const REGELN = {
  woerterProMinute: 20, minutenJeSkizze: 4, minutenJeMiniskizze: 2, minutenJeTafel: 1.5, formelzeichenProMinute: 60,
  // Ziel 360 Minuten, dazu 10 % Toleranz.
  gesamt: [240, 396], woerterJeAbsatz: 35, seitenJeBeleg: 2, seitenJeStation: 8, woerterJeSeite: 6, woerterJeSkizze: 25,
};
const TAFELN = new Set(['Tafel', 'Kette', 'Strang', 'Register', 'Raster', 'Bewertungsbogen']);
const OHNE_TEXT = new Set(['className', 'label', 'art', 'id', 'expr', 'von', 'bis', 'min', 'breit']);
const zaehle = text => text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
const attribut = (node, name) => {
  const value = node.attributes.find(a => a.name === name)?.value;
  return typeof value === 'object' && value ? value.data.estree.body[0].expression.value : value;
};
// 'AB3' liegt hinter Seite 193, damit die Arbeitsblätter Kapitel 3 abschließen.
// '200b' ist die zweite Folie mit der gedruckten Nummer 200 (IÖK Teil 8).
export const rang = seite => {
  const s = String(seite);
  if (s.startsWith('AB')) return 193 + Number(s.slice(2)) / 10;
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
const leer = () => ({ text: '', belege: [], absaetze: [], skizzen: 0, zeichnen: 0, tafeln: 0, formeln: 0, tex: '', budget: 0 });
const glatt = text => text.normalize('NFC').toLowerCase().replace(/[\s\u00ad]+/g, ' ');
const ohneLeer = tex => tex.replace(/\s+/g, '');

export function pruefe({ mdx, seiten, kapitel, anzahl = 7 }) {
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
    const minuten = Math.round(zaehle(ganz.text) / REGELN.woerterProMinute + ganz.zeichnen + ganz.tafeln * REGELN.minutenJeTafel
      + formelzeichen(ganz.tex) / REGELN.formelzeichenProMinute);
    bilanz.push({ Kapitel: nummer, Wörter: zaehle(ganz.text), Skizzen: ganz.skizzen, Tafeln: ganz.tafeln, Formelzeichen: formelzeichen(ganz.tex), Minuten: minuten, Angabe: ganz.budget });
    if (Math.abs(minuten - ganz.budget) > 5) fehler.push(`Kapitel ${nummer} · Zeitbudget ${ganz.budget}, berechnet ${minuten}`);
    for (const absatz of ganz.absaetze) {
      if (zaehle(absatz) > REGELN.woerterJeAbsatz) fehler.push(`Kapitel ${nummer} · Fließtext mit ${zaehle(absatz)} Wörtern: ${absatz.trim().slice(0, 50)}`);
    }
    for (const node of section.children.filter(n => n.name === 'Station')) {
      const teil = leer();
      sammle(node, teil, figuren);
      stationen.push({ ...teil, nummer, von: attribut(node, 'von'), bis: attribut(node, 'bis') });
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
    if (!st.skizzen && !st.tafeln && !st.formeln) fehler.push(`${name} · keine Darstellung`);
    const dichte = zaehle(st.text) + st.skizzen * REGELN.woerterJeSkizze + formelzeichen(st.tex) / 5;
    if (dichte < eigene.length * REGELN.woerterJeSeite) fehler.push(`${name} · zu dünn für ${eigene.length} Seiten`);
    for (const beleg of st.belege) {
      if (beleg.length > REGELN.seitenJeBeleg) fehler.push(`${name} · Sammelbeleg ${beleg.join(', ')}`);
      for (const s of beleg) if (!eigene.some(e => e.seite === s)) fehler.push(`${name} · Seite ${s} gehört nicht hierher`);
    }
  }
  for (const s of soll) {
    if (!['A', 'B', 'C'].includes(s.stufe) || !s.kern || !s.nachweis?.length) { fehler.push(`Seite ${s.seite} · Seitenplan unvollständig`); continue; }
    const st = stationen.find(x => rang(s.seite) >= rang(x.von) && rang(s.seite) <= rang(x.bis));
    if (!st?.belege.some(b => b.includes(s.seite))) { fehler.push(`Seite ${s.seite} · fehlt: ${s.kern}`); continue; }
    for (const wort of s.nachweis) if (!glatt(st.text).includes(glatt(wort)) && !ohneLeer(st.tex).includes(ohneLeer(wort))) fehler.push(`Seite ${s.seite} · Nachweis fehlt: ${wort}`);
  }
  const summe = bilanz.reduce((n, b) => n + b.Minuten, 0);
  if (!kapitel) {
    if (bilanz.length !== anzahl) fehler.push(`${bilanz.length} statt ${anzahl} Kapitel`);
    if (summe < REGELN.gesamt[0] || summe > REGELN.gesamt[1]) fehler.push(`Gesamtzeit ${summe} min außerhalb ${REGELN.gesamt.join('–')}`);
  }
  return { fehler, bilanz, summe, soll: soll.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const option = name => { const i = process.argv.indexOf(name); return i > 0 ? process.argv[i + 1] : undefined; };
  const id = option('--modul') ?? 'qualitaetsmanagement';
  const modul = MODULE[id];
  if (!modul) throw new Error(`Unbekanntes Modul ${id}`);
  const kapitel = option('--kapitel');
  const { fehler, bilanz, summe, soll } = pruefe({
    mdx: readFileSync(`src/modules/semester-5/${id}/zusammenfassung/index.mdx`, 'utf8'),
    seiten: JSON.parse(readFileSync(modul.seiten, 'utf8')),
    kapitel: kapitel ? Number(kapitel) : undefined,
    anzahl: modul.kapitel,
  });
  console.table(bilanz);
  fehler.forEach(f => console.error(f));
  console.log(`${soll} Inhaltsseiten · ${summe} min · ${fehler.length} Fehler`);
  if (fehler.length) process.exitCode = 1;
}
