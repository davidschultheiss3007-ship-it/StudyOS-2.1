# Zusammenfassung Industrieökonomik · Umsetzungsplan

**Ziel:** Das Modul Industrieökonomik (IÖK) bekommt eine Zusammenfassung wie Qualitätsmanagement (QM). Sie folgt dem Skript Folie für Folie, passt in rund 6 Stunden aufs Papier und lässt keine Inhaltsfolie aus.

**Ansatz:** Ein Seitenplan legt vor dem Schreiben für jede Folie fest, was aufs Papier muss. Das vorhandene Prüfskript lernt IÖK, Formeln und neun Kapitel. Die gemeinsamen Bausteine ziehen nach `src/components/learning/notebook/` um, damit QM und IÖK gleich aussehen. Ein Autor schreibt, eine fremde Sitzung prüft jede Folie.

**Technik:** React 19, MDX, KaTeX, eigene SVG-Bausteine, Node 24 (`node:test`), Python 3.11 mit PyMuPDF. Keine neuen Abhängigkeiten.

## 1. Ausgangslage (geprüft am 25.12.2026)

- Quellen: neun Vorlesungs-PDFs unter `sources/semester-5/Industrieökonomik/`, **238 PDF-Seiten**, gedruckte Folien 1–239. Folien 26 und 30 fehlen im PDF, die Nummer 200 gibt es zweimal (Ende Teil 7, Anfang Teil 8).
- **229 Inhaltsfolien.** Neun Folien bleiben frei: Titel und Gliederung (1–5), Vorwissen (16), zwei offene Aufgaben (58, 70), eine Dublette (117).
- Acht Vertiefungsblätter mit **47 Aufgaben**, alle ohne Musterlösung. Sie zeigen am besten, was geprüft werden könnte. Die Zusammenfassung muss sie beantwortbar machen, schreibt sie aber nicht ab.
- `docs/IOEK_TEIL_1_BUILD_NOTES.md` bis `docs/IOEK_TEIL_9_BUILD_NOTES.md` beschreiben jede Abbildung und jeden bekannten Fehler im Skript.
- IÖK hat bisher weder Hefteintrag noch Gesamtansicht. `src/pages/Module.jsx` zeigt die Ansichten aber nur bei vorhandenem Hefteintrag.
- Kapitel 14 e–g und 15–17 der Gliederung liegen nicht vor. Nichts davon ergänzen.

### Voraussetzung: QM-Ordnerumbau

Der Umbau des QM-Moduls (`heft/` → `shared/`, `hefteintrag/index.mdx`, `zusammenfassung/index.mdx`) lag beim Schreiben dieses Plans fertig, aber **uncommittet** im Arbeitsverzeichnis. Dieser Plan setzt auf der neuen Struktur auf.

```sh
git status --short
ls src/modules/semester-5/qualitaetsmanagement/shared
node tools/check-zusammenfassung.mjs
```

Erwartet: `figuren HeftParts.jsx Zeichnen.jsx heft.css kurven.js quellen.js` und `297 Inhaltsseiten · 388 min · 0 Fehler`. Läuft der Umbau noch oder weicht etwas ab, **nicht anfangen**, sondern bei David nachfragen. Am saubersten ist es, wenn er den Umbau vorher committet.

### Vorgaben

| Thema | Regel |
|---|---|
| Rollen | Hermes koordiniert. **Ein** Claude-Autor schreibt alles, eine Codex-Sitzung (`gpt-6.3-astra`) prüft. Alle Sitzungen sichtbar in Orca |
| Skill | `studyos-hefteintrag` nicht verwenden |
| Nicht ändern | IÖK-Topics, `questions.js`, `exams.js`, `module.js`, Inhalte von QM |
| Aussehen | Wie die QM-Zusammenfassung. Farben nur aus `src/styles/tokens.css` |
| Git | Kein Commit, Push, `stash`, `reset` oder `checkout`. Die Commit-Punkte unten gelten nur, wenn David Commits freigibt |
| Fremde Arbeit | Vor jedem Arbeitsschritt `git status`. Unbekannte Änderungen stehen lassen |

### Zeit

`Minuten = Wörter / 20 + 4 je große Skizze + 2 je kleine Skizze + 1,5 je Tabelle oder Kette + Formelzeichen / 60`

Neu ist nur der Formelteil: IÖK besteht zu einem großen Teil aus Herleitungen, die bei QM kaum vorkamen. **Ziel 360 Minuten, harte Grenze 396**, wie bei QM. Beide Tempi sind Annahmen, David hat sie noch nicht gestoppt.

| Stufe | Bedeutung | Umfang | Anzahl |
|---|---|---|---:|
| **A** | Modell, Herleitung, zentrales Diagramm, Rechenbeispiel | Skizze, Formelblock oder Tabelle | höchstens 55 |
| **B** | Eigene Aussage, Annahmen, Beispiel | Tabellenzeile oder 8–12 Wörter | etwa 110 |
| **C** | Überleitung, Wiederholung, Zusatzbeispiel | 3–6 Wörter mit Inhalt | Rest |

## 2. Wie Vollständigkeit gesichert wird

| Stufe | Was sie verhindert |
|---|---|
| **1. Seitenplan** | Eine Folie wird übersehen. Stufe, Kernaussage und Nachweise stehen fest, **bevor** geschrieben wird |
| **2. Prüfskript** | Eine Folie wird nur als Nummer angehängt. Nachweise müssen im Text oder in einer Formel derselben Station stehen |
| **3. Foliendurchgang** | Ein Stichwort ist da, erklärt aber nichts. Codex bewertet alle 238 Folien einzeln |
| **4. Themenprobe** | Ein Hauptthema fehlt. Alle **70 `examFocus`-Punkte** und alle **47 Vertiefungsaufgaben** müssen allein mit der Zusammenfassung lösbar sein |

## 3. Aufgaben

### Aufgabe 1: Vergleichsstand von QM sichern

**Datei:** neu `tmp/ioek-zf/ansicht.mjs` (`tmp/` ist von Git ignoriert)

```js
// node tmp/ioek-zf/ansicht.mjs vorher   bzw.   nachher
// Sichert HTML und Vollbild des QM-Hefts und der QM-Zusammenfassung. "nachher" vergleicht mit "vorher".
import fs from 'node:fs';
import { pathToFileURL } from 'node:url';
const { chromium } = await import(pathToFileURL('C:/Users/david/AppData/Roaming/npm/node_modules/playwright/index.mjs').href);
const lauf = process.argv[2];
const ort = name => `tmp/ioek-zf/ansicht/${name}`;
fs.mkdirSync(ort(lauf), { recursive: true });
const browser = await chromium.launch({ channel: 'msedge' });
for (const ansicht of ['hefteintrag', 'zusammenfassung']) for (const breite of [1440, 390]) {
  const page = await browser.newPage({ viewport: { width: breite, height: 900 }, reducedMotion: 'reduce' });
  await page.goto(`${process.argv[3] ?? 'http://127.0.0.1:5186'}/module/qualitaetsmanagement?ansicht=${ansicht}`);
  await page.locator('.topic-prose section').first().waitFor();
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(800);
  const name = `${ansicht}-${breite}`;
  const html = (await page.locator('.topic-prose').innerHTML()).replace(/qmh[_a-zA-Z0-9]*?r[_a-zA-Z0-9]+(?=-|")/g, 'ID');
  fs.writeFileSync(ort(`${lauf}/${name}.html`), html);
  await page.locator('.topic-prose').screenshot({ path: ort(`${lauf}/${name}.png`) });
  if (lauf === 'nachher') {
    const gleich = endung => fs.readFileSync(ort(`vorher/${name}.${endung}`)).equals(fs.readFileSync(ort(`nachher/${name}.${endung}`)));
    console.log(name, 'HTML', gleich('html'), 'Bild', gleich('png'));
  }
  await page.close();
}
await browser.close();
```

```sh
npm run build
npm run preview -- --port 5186 --host 127.0.0.1   # eigener Prozess
node tmp/ioek-zf/ansicht.mjs vorher
```

Danach den Server beenden. Erwartet: vier `.html` und vier `.png` in `tmp/ioek-zf/ansicht/vorher/`.

### Aufgabe 2: Bausteine modulübergreifend ablegen

Zielordner: `src/components/learning/notebook/`. Kurz `Q` = `src/modules/semester-5/qualitaetsmanagement`.

**Schritt 1, verschieben:**

```sh
Q=src/modules/semester-5/qualitaetsmanagement; N=src/components/learning/notebook
git mv $Q/shared/Zeichnen.jsx $Q/shared/kurven.js $Q/shared/heft.css $Q/shared/HeftParts.jsx $N/
git mv $Q/zusammenfassung/zusammenfassung.css $N/
```

**Schritt 2, Bewertungsbogen bleibt bei QM.** Neue Datei `Q/shared/Bewertungsbogen.jsx` mit diesem Kopf:

```jsx
// Ausgefülltes Formular der Lieferantenbewertung, nur für Qualitätsmanagement.
import { Klassenskala } from './figuren/Grundlagen.jsx';
```

Darunter aus dem verschobenen `HeftParts.jsx` alles ab `const Zeile =` bis zum Dateiende unverändert **ausschneiden** und einfügen (`Zeile`, `Summe`, `Bewertungsbogen`). In `HeftParts.jsx` außerdem die Zeile `import { Klassenskala } …` löschen und den Kopfkommentar auf „Gemeinsame Bausteine für Hefteinträge und Zusammenfassungen“ ändern.

**Schritt 3, Importe umstellen.** In allen Dateien unter `Q` (ohne `topics/`):

| Bisher (relativ) | Neu |
|---|---|
| `…/Zeichnen.jsx` | `@/components/learning/notebook/Zeichnen.jsx` |
| `…/kurven.js` | `@/components/learning/notebook/kurven.js` |
| `…/HeftParts.jsx` | `@/components/learning/notebook/HeftParts.jsx` |
| `./zusammenfassung.css` | `@/components/learning/notebook/zusammenfassung.css` |

Betroffen sind `hefteintrag/index.mdx`, `hefteintrag/figuren/*.jsx`, `shared/figuren/*.jsx`, `zusammenfassung/index.mdx`, `zusammenfassung/Bausteine.jsx` und `zusammenfassung/figuren/*.jsx`. In `hefteintrag/index.mdx` zusätzlich `Bewertungsbogen` aus der `HeftParts`-Importliste nehmen und ergänzen:

```mdx
import { Bewertungsbogen } from '../shared/Bewertungsbogen.jsx'
```

**Schritt 4, Farben und Überschriften für Kapitel 8 und 9** in `N/zusammenfassung.css`. Nach der Zeile mit `#zf-k7.qmh-sec`:

```css
#zf-k8.qmh-sec { --ton: var(--color-module-teal); }
#zf-k9.qmh-sec { --ton: var(--color-module-purple); }
```

Vor der Zeile mit `#zf-k7 h4::before`:

```css
#zf-k8 h4 { padding-top: 0.6rem; border-top: 2px solid var(--tinte); }
#zf-k9 h4 { padding-left: 0.8rem; border-left: 4px solid var(--ton); }
```

`heft.css` bleibt ungeteilt, auch wenn darin einige QM-Regeln stehen. Sie hängen an QM-Kennungen wie `#prozesse`. IÖK verwendet nur `zf-k1` bis `zf-k9`, deshalb gibt es keine Überschneidung.

**Prüfen:** `npm run lint` (0 Fehler, 3 bekannte Warnungen), `npm run build`, Vorschau starten, dann `node tmp/ioek-zf/ansicht.mjs nachher`. Erwartet:

```text
hefteintrag-1440 HTML true Bild true
hefteintrag-390 HTML true Bild true
zusammenfassung-1440 HTML true Bild true
zusammenfassung-390 HTML true Bild true
```

**Commit-Punkt:** `refactor: teile Heftbausteine zwischen den Modulen`

### Aufgabe 3: Prüfskript erweitern

**Schritt 1, Tests zuerst.** In `tools/check-zusammenfassung.test.mjs` den Import ersetzen durch

```js
import { formelzeichen, pruefe, rang } from './check-zusammenfassung.mjs';
```

und am Ende ergänzen:

```js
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
```

**Schritt 2:** `node --test tools/check-zusammenfassung.test.mjs` → FAIL, `formelzeichen` wird nicht exportiert.

**Schritt 3:** `tools/check-zusammenfassung.mjs` vollständig ersetzen:

```js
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
```

**Schritt 4, prüfen:**

- Tests: `pass 14`, `fail 0`
- `node tools/check-zusammenfassung.mjs` → `297 Inhaltsseiten · 386 min · 0 Fehler`. Die QM-Zahl sinkt von 388 auf 386, weil Formeln jetzt nach Länge zählen statt pauschal. Die Minutenangaben im QM-Dokument **nicht** ändern, sie liegen in der Toleranz.

**Commit-Punkt:** `feat: Zusammenfassungsprüfung für mehrere Module`

### Aufgabe 4: Seitenplan-Gerüst und Bilder

**Datei:** neu `tmp/ioek-zf/seitenplan.py`, Ergebnis `docs/ioek/zusammenfassung-seiten.json`

```python
# Einmaliger Lauf: py -3.11 tmp/ioek-zf/seitenplan.py
# Baut das Gerüst des Seitenplans aus den neun Vorlesungs-PDFs.
import json, pathlib, re
import fitz

ORDNER = pathlib.Path('sources/semester-5/Industrieökonomik')
TEILE = [(1, 47, {26, 30}), (48, 65, set()), (66, 94, set()), (95, 108, set()), (109, 127, set()),
         (128, 167, set()), (168, 200, set()), (200, 223, set()), (224, 239, set())]
FREI = {1: 'Titel', 2: 'Gliederung', 3: 'Gliederung', 4: 'Gliederung', 5: 'Gliederung', 16: 'Hinweis auf Vorwissen',
        58: 'Offene Aufgabe ohne Lösung', 70: 'Offene Frage, beantwortet auf F. 67–69', 117: 'Wortgleich mit F. 116'}
ziel = pathlib.Path('docs/ioek/zusammenfassung-seiten.json')
assert not ziel.exists(), 'Seitenplan existiert bereits, nicht überschreiben'

plan = []
for teil, (von, bis, fehlt) in enumerate(TEILE, 1):
    folien = [f for f in range(von, bis + 1) if f not in fehlt]
    pdf = fitz.open(ORDNER / f'Industrieökonomik WS 26-27 Teil {teil}.pdf')
    assert len(pdf) == len(folien), f'Teil {teil}: {len(pdf)} Seiten statt {len(folien)}'
    for nr, (folie, seite) in enumerate(zip(folien, pdf), 1):
        text = re.sub(r'\s+', ' ', seite.get_text()).replace('Industrieökonomik Wintersemester 26/27', '').strip()
        e = dict(seite='200b' if teil == 8 and folie == 200 else str(folie), pdf=f'{teil}.{nr}', kapitel=teil)
        if folie in FREI:
            e.update(art='frei', grund=FREI[folie])
        else:
            e.update(art='inhalt', befund=text[:160] or 'nur Bild oder Formeln', stufe='', kern='', nachweis=[])
        plan.append(e)
ziel.parent.mkdir(parents=True, exist_ok=True)
ziel.write_text('[\n' + ',\n'.join('  ' + json.dumps(e, ensure_ascii=False) for e in plan) + '\n]\n', encoding='utf8')
print(len(plan), 'Folien,', sum(e['art'] == 'inhalt' for e in plan), 'mit Inhalt')
```

`py -3.11 tmp/ioek-zf/seitenplan.py` → `238 Folien, 229 mit Inhalt`

**Datei:** neu `tmp/ioek-zf/bogen.py`

```python
# py -3.11 tmp/ioek-zf/bogen.py 5   → alle Folien aus Teil 5, je sechs auf einem Bild. V5 = Vertiefungsblatt 5
import io, pathlib, sys
import fitz
from PIL import Image, ImageDraw

wahl = sys.argv[1]
quelle = pathlib.Path('sources/semester-5/Industrieökonomik')
datei = quelle / 'Übungsvertiefung' / f'IÖK Vertiefung und Wiederholung Teil {wahl[1:]}.pdf' if wahl.startswith('V') \
    else quelle / f'Industrieökonomik WS 26-27 Teil {wahl}.pdf'
ordner = pathlib.Path('tmp/ioek-zf/seiten')
ordner.mkdir(parents=True, exist_ok=True)
seiten = list(fitz.open(datei))
for start in range(0, len(seiten), 6):
    gruppe = seiten[start:start + 6]
    bogen = Image.new('RGB', (1800, 1900), 'white')
    for i, seite in enumerate(gruppe):
        bild = Image.open(io.BytesIO(seite.get_pixmap(dpi=130).tobytes('png')))
        bild.thumbnail((880, 590))
        x, y = 10 + i % 2 * 900, 30 + i // 2 * 630
        bogen.paste(bild, (x, y))
        ImageDraw.Draw(bogen).text((x, y - 16), f'Teil {wahl}, PDF-Seite {start + i + 1}', fill='red')
    name = ordner / f'{wahl}-{start + 1:02d}.png'
    bogen.save(name)
    print(name)
```

`py -3.11 tmp/ioek-zf/bogen.py 9` → drei Bilder. Bei Importfehlern `env -u PYTHONPATH -u PYTHONHOME` voranstellen.

### Aufgabe 5: IÖK-Bausteine

**Ordner:** neu `src/modules/semester-5/industrieoekonomik/zusammenfassung/`

`quellen.js` (Folie → Teil, PDF-Seite und Topic-Abschnitt, alle 238 Folien geprüft):

```js
// Belege der Zusammenfassung. Schlüssel = gedruckte Foliennummer. Teil 7 endet und Teil 8 beginnt mit
// Nummer 200, deshalb heißt die erste Folie aus Teil 8 hier '200b'. Linkziele stehen in den Topic-Metadaten.
import { module } from '../module.js';

// [erste Folie, letzte Folie, im PDF fehlende Folien]
const TEILE = [[1, 47, [26, 30]], [48, 65], [66, 94], [95, 108], [109, 127], [128, 167], [168, 200], [200, 223], [224, 239]];

export const references = {};
TEILE.forEach(([von, bis, fehlt = []], i) => {
  const teil = i + 1;
  const topic = module.topics[i];
  let pdf = 0;
  for (let folie = von; folie <= bis; folie++) {
    if (fehlt.includes(folie)) continue;
    pdf++;
    const section = topic.sections.find(s => bereiche(s.pages).some(([a, b]) => folie >= a && folie <= b)) ?? topic.sections[0];
    references[teil === 8 && folie === 200 ? '200b' : String(folie)] = {
      teil, pdf, folie,
      href: `/topic/${module.id}/${topic.id}#${section.id}`,
      title: `Teil ${teil}, PDF-Seite ${pdf} · ${section.title}`,
    };
  }
});

// 'Folien 115, 121 · Vertiefung S. 1' → [[115, 115], [121, 121]]
function bereiche(pages) {
  return [...pages.split(/Vertiefung/)[0].matchAll(/(\d+)(?:[–-](\d+))?/g)].map(([, a, b]) => [Number(a), Number(b ?? a)]);
}
```

`Bausteine.jsx`:

```jsx
// Folienbeleg und Stationskopf für Industrieökonomik.
import { useCopyMode } from '@/components/learning/notebook/notebookMode.js';
import { SourceLink } from '@/components/learning/visuals/SourceNote.jsx';
import '@/components/learning/notebook/zusammenfassung.css';
import { references } from './quellen.js';

const kurz = folie => `F.\u00a0${references[folie].folie}`;

// Foliennummer am Stoff. Bleibt auch im Abschreibmodus stehen, damit man im Skript mitgehen kann.
export function Seite({ p }) {
  const copyMode = useCopyMode();
  return p.map(folie => copyMode
    ? <span key={folie} className="zf-seite">{kurz(folie)}</span>
    : <SourceLink key={folie} href={references[folie].href} title={references[folie].title} label={kurz(folie)} />);
}

// Zusammenhängender Skriptbereich in Originalreihenfolge.
export function Station({ von, bis, children }) {
  const a = references[von];
  const b = references[bis];
  const einzeln = String(von) === String(bis);
  return (
    <div className="zf-station">
      <p className="zf-marke">
        <b>{kurz(von)}{einzeln ? '' : `–${b.folie}`}</b>
        <span>Teil {a.teil}, PDF-Seite {a.pdf}{einzeln ? '' : `–${b.pdf}`}</span>
      </p>
      {children}
    </div>
  );
}
```

`figuren/Achsen.jsx`:

```jsx
// Zeichenhilfen für Preis-Mengen- und Reaktionsdiagramme. Koordinaten sind Modellwerte, keine Pixel:
// Wer a = 100, b = 0,5 und GK = 20 einsetzt, bekommt die Schnittpunkte aus dem Rechenbeispiel.
import { Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';

const RAND = { links: 46, rechts: 110, oben: 28, unten: 40 };

// xm und ym sind die größten Modellwerte der Achsen. children erhält { X, Y, pfeil }.
export function Achsen({ label, title, note, x = 'x', y = 'p', xm, ym, w = 460, h = 290, max = 560, children }) {
  const X = v => RAND.links + (v / xm) * (w - RAND.links - RAND.rechts);
  const Y = v => h - RAND.unten - (v / ym) * (h - RAND.oben - RAND.unten);
  return (
    <Fig label={label} title={title} note={note} w={w} h={h} max={max}>
      {pfeil => (
        <>
          {children({ X, Y, pfeil })}
          <path d={`M${X(0)} ${Y(0)} H${X(xm) + 14}`} className="ax" markerEnd={pfeil('ink')} />
          <path d={`M${X(0)} ${Y(0)} V${Y(ym) - 12}`} className="ax" markerEnd={pfeil('ink')} />
          <T x={X(xm) + 20} y={Y(0) + 4} c="t-b" t={x} />
          <T x={X(0) - 6} y={14} a="end" c="t-b" t={y} />
        </>
      )}
    </Fig>
  );
}

// Gerade von Punkt zu Punkt, Beschriftung am Endpunkt.
export function Linie({ s, von, bis, c = 'ln-blau dick', t, tc = 't-b', dx = 6, dy = 4 }) {
  return (
    <g>
      <path d={`M${s.X(von[0])} ${s.Y(von[1])} L${s.X(bis[0])} ${s.Y(bis[1])}`} className={c} />
      {t ? <T x={s.X(bis[0]) + dx} y={s.Y(bis[1]) + dy} c={tc} t={t} /> : null}
    </g>
  );
}

// Gestrichelte Hilfslinien von einem Punkt zu den Achsen, mit Achsenbeschriftung.
export function Lot({ s, p: [x, y], tx, ty }) {
  return (
    <g>
      {tx ? <path d={`M${s.X(x)} ${s.Y(y)} V${s.Y(0)}`} className="ln-hell strich" /> : null}
      {ty ? <path d={`M${s.X(x)} ${s.Y(y)} H${s.X(0)}`} className="ln-hell strich" /> : null}
      {tx ? <T x={s.X(x)} y={s.Y(0) + 17} a="middle" c="t-b" t={tx} /> : null}
      {ty ? <T x={s.X(0) - 6} y={s.Y(y) + 4} a="end" c="t-b" t={ty} /> : null}
    </g>
  );
}

// Fläche mit Beschriftung im Schwerpunkt der Ecken oder an der Stelle tp.
export function Flaeche({ s, ecken, c, t, tp }) {
  const mitte = i => tp?.[i] ?? ecken.reduce((n, e) => n + e[i], 0) / ecken.length;
  return (
    <g>
      <polygon points={ecken.map(([x, y]) => `${s.X(x)},${s.Y(y)}`).join(' ')} className={c} />
      {t ? <T x={s.X(mitte(0))} y={s.Y(mitte(1)) + 4} a="middle" c="t-b" t={t} /> : null}
    </g>
  );
}

export function Punkt({ s, p: [x, y], t, dx = 7, dy = -7 }) {
  return (
    <g>
      <circle cx={s.X(x)} cy={s.Y(y)} r="4" className="fill-ink" />
      {t ? <T x={s.X(x) + dx} y={s.Y(y) + dy} c="t-b" t={t} /> : null}
    </g>
  );
}
```

`figuren/GrosseSkizzen.jsx`, zuerst nur mit der Vorlage:

```jsx
// Große Skizzen: mehr als acht Beschriftungen oder mehrere Flächen. Das Prüfskript zählt sie mit vier Minuten.
import { Achsen, Flaeche, Linie, Lot, Punkt } from './Achsen.jsx';

// Monopol gegen vollkommene Konkurrenz, gezeichnet mit a = 100, b = 0,5, GK = 20 (F. 74, 81–83).
export function Monopol({ title }) {
  return (
    <Achsen title={title} xm={200} ym={100} y="p, GK"
      label="Monopol: Grenzerlös gleich Grenzkosten bestimmt die Menge x m, darüber liegt an der Nachfrage der Preis p m. Konsumentenrente ABE, Produzentenrente HBEG, Wohlfahrtsverlust GED. Bei Konkurrenz ist die Rente ADH.">
      {s => (
        <>
          <Flaeche s={s} ecken={[[0, 100], [0, 60], [80, 60]]} c="fill-oks" t="KR" tp={[13, 71]} />
          <Flaeche s={s} ecken={[[0, 60], [80, 60], [80, 20], [0, 20]]} c="flaeche-ton2" t="PR" />
          <Flaeche s={s} ecken={[[80, 60], [160, 20], [80, 20]]} c="box-err" t="Verlust" />
          <Linie s={s} von={[0, 100]} bis={[186, 7]} t="Nachfrage" tc="t-b t-blau" />
          <Linie s={s} von={[0, 100]} bis={[94, 6]} c="ln-pur" t="GE" tc="t-b t-pur" />
          <Linie s={s} von={[0, 20]} bis={[200, 20]} c="ln-err dick" t="GK" tc="t-b t-err" />
          <Lot s={s} p={[80, 60]} tx="xₘ" ty="pₘ" />
          <Lot s={s} p={[160, 20]} tx="x*" ty="p*" />
          <Punkt s={s} p={[0, 100]} t="A" />
          <Punkt s={s} p={[0, 60]} t="B" />
          <Punkt s={s} p={[80, 60]} t="E" />
          <Punkt s={s} p={[80, 20]} t="G" dx={-16} dy={16} />
          <Punkt s={s} p={[160, 20]} t="D" />
          <Punkt s={s} p={[0, 20]} t="H" dy={16} />
        </>
      )}
    </Achsen>
  );
}
```

`figuren/KleineSkizzen.jsx`, zuerst nur mit der Vorlage:

```jsx
// Kleine Skizzen: höchstens acht Beschriftungen. Das Prüfskript zählt sie mit zwei Minuten.
import { Achsen, Linie, Lot, Punkt } from './Achsen.jsx';

// Cournot-Reaktionsfunktionen, gezeichnet mit a = 100, b = 0,5, GK = 20 (F. 119).
export function Reaktionen({ title }) {
  return (
    <Achsen title={title} x="x₁" y="x₂" xm={170} ym={170}
      label="Reaktionsfunktionen im Cournot-Modell. Die Gerade RF 1 ist steil und trifft die x1-Achse bei der Monopolmenge, RF 2 ist flach. Ihr Schnittpunkt ist das Gleichgewicht.">
      {s => (
        <>
          <Linie s={s} von={[80, 0]} bis={[0, 160]} t="RF₁" tc="t-b t-blau" dx={14} />
          <Linie s={s} von={[0, 80]} bis={[160, 0]} c="ln-ok dick" t="RF₂" tc="t-b t-ok" dx={2} dy={-12} />
          <Lot s={s} p={[160 / 3, 160 / 3]} tx="x₁*" ty="x₂*" />
          <Punkt s={s} p={[160 / 3, 160 / 3]} t="Gleichgewicht" />
        </>
      )}
    </Achsen>
  );
}
```

Die übrigen Skizzen aus Abschnitt 5 entstehen erst mit ihrem Kapitel.

### Aufgabe 6: Ansicht einbinden

**`src/pages/Module.jsx`** (CRLF beibehalten), drei Ersetzungen:

**1.** Ersetze

```jsx
    if (mod?.Notebook) window.scrollTo
```

durch

```jsx
    if (mod?.Notebook || mod?.Summary) window.scrollTo
```

**2.** Ersetze

```jsx
  const views = mod.Notebook && (
```

durch

```jsx
  const views = sheets.length > 0 && (
```

**3.** Ersetze

```jsx
      <Link to={`/topic/${moduleId}/${mod.overviewId}`}
        className={buttonVariants({ variant: 'secondary', size: 'sm' })}>Gesamtansicht</Link>
```

durch

```jsx
      {mod.overviewId && (
        <Link to={`/topic/${moduleId}/${mod.overviewId}`}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}>Gesamtansicht</Link>
      )}
```

**`src/modules/semester-5/industrieoekonomik/index.js`** vollständig:

```js
import { module } from './module.js';
import { topics } from './topics/index.js';
import { questions } from './questions.js';
import { exams } from './exams.js';
import Summary from './zusammenfassung/index.mdx';

const summarySections = [
  ['zf-k5', 'Cournot'],
];

export const bundle = { module: { ...module, Summary, summarySections }, topics, questions, exams };
```

Mit jedem fertigen Kapitel wächst die Liste. Endstand:

```js
const summarySections = [
  ['zf-k1', 'Grundlagen'],
  ['zf-k2', 'Konkurrenz'],
  ['zf-k3', 'Monopol'],
  ['zf-k4', 'Monopolistische Konkurrenz'],
  ['zf-k5', 'Cournot'],
  ['zf-k6', 'Spieltheorie'],
  ['zf-k7', 'Differenzierung und Stackelberg'],
  ['zf-k8', 'Preiskampf'],
  ['zf-k9', 'Preispolitik und Plattformen'],
];
```

**`tools/check-semester-5-browser.mjs`**: Den Block ab `const summary = fs.readFileSync(` bis zur schließenden Klammer der folgenden `for`-Schleife ersetzen durch:

```js
for (const id of fs.readdirSync(root)) {
  const file = path.join(root, id, 'zusammenfassung/index.mdx');
  if (!fs.existsSync(file)) continue;
  const anchors = [...fs.readFileSync(file, 'utf8').matchAll(/<section id="([^"]+)"/g)].map(m => m[1]);
  for (const mode of ['Lesemodus', 'Abschreibmodus']) {
    routes.push({ url: '/module/' + id + '?ansicht=zusammenfassung', key: 'zusammenfassung-' + id + '-' + mode.toLowerCase(),
      selector: '.topic-prose', anchors, mode });
  }
}
```

`tools/check-semester-5.mjs` prüft `summarySections` bereits für jedes Modul und bleibt unverändert.

### Aufgabe 7: Muster mit Teil 5 (Cournot)

**Datei:** neu `src/modules/semester-5/industrieoekonomik/zusammenfassung/index.mdx`

Teil 5 kommt zuerst, weil er Herleitung, Diagramm, Rechenbeispiel und Vergleich vereint. Im fertigen Dokument stehen die Teile von 1 bis 9.

```mdx
import { NurLesen, Zeitbudget } from '@/components/learning/notebook/NotebookParts.jsx'
import { Auftakt, Tafel, Kette } from '@/components/learning/notebook/HeftParts.jsx'
import { Formula } from '@/components/learning/visuals/Formula.jsx'
import { Reaktionen } from './figuren/KleineSkizzen.jsx'
import { Seite, Station } from './Bausteine.jsx'

export const seite = (...p) => <Seite p={p.map(String)} />

<section id="zf-k5" className="qmh-sec">

<Auftakt>

## 5 · Cournot

<Zeitbudget min={34} />

</Auftakt>

… Stationen 109–113, 114–118, 119–120, 121–123, 124–127 …

</section>
```

**Musterstationen.** Sie geben Dichte und Ton vor, wurden an F. 114–120 abgeglichen, bestehen das Prüfskript und wurden bei 1100 und 390 px angesehen:

```mdx
<Station von={114} bis={118}>

### Von der Nachfrage zur Reaktionsfunktion

<Formula title={<>Gewinn ableiten, ohne Fixkosten {seite(114)}</>} expr="\begin{aligned} p &= a-b(x_1+x_2) \\ \pi_1 &= p\,x_1-GK_1x_1 = ax_1-bx_1^2-bx_1x_2-GK_1x_1 \\ \frac{\partial\pi_1}{\partial x_1} &= a-2bx_1-bx_2-GK_1=0 \end{aligned}" />

<Formula title={<>Reaktionsfunktionen {seite(115)}</>} expr="x_1=\frac{a-GK_1}{2b}-\frac{x_2}{2} \qquad x_2=\frac{a-GK_2}{2b}-\frac{x_1}{2}" />

- **Reaktionsfunktion** = beste eigene Menge zu jeder Menge des anderen {seite(116)} · beide Gleichungen heißen $RF_1$ und $RF_2$ {seite(118)}
- $x_2=0$ → Monopolmenge {seite(114)}

<Formula title={<>RF₂ in RF₁ einsetzen → Gleichgewicht {seite(115)}</>} expr="x_1^*=\frac{1}{3}\cdot\frac{a-2GK_1+GK_2}{b} \qquad x_2^*=\frac{1}{3}\cdot\frac{a-2GK_2+GK_1}{b}" />

</Station>

<Station von={119} bis={120}>

### Reaktionsfunktionen zeichnen

<Reaktionen title={<>Schnittpunkt = beide wählen ihre beste Antwort {seite(119)}</>} />

- **Steigung:** $x_2$ steigt um 1 → $x_1$ sinkt um $\frac{1}{2}$. Weil $x_1$ waagerecht liegt, sieht RF₁ steiler aus {seite(119)}

<Tafel art="register">

| Was ändert sich? {seite(120)} | Wirkung |
|---|---|
| $GK_1$ sinkt | nur RF₁ nach außen → Unternehmen 1 produziert mehr |
| $a$ steigt oder $b$ sinkt | beide nach außen → insgesamt mehr Menge |

</Tafel>

</Station>
```

**Schreibregeln**

1. Stationen und Folien bleiben in Skriptreihenfolge.
2. Erst die Darstellung wählen: Skizze, Tabelle, Kette, Formel, Stichpunkt. Kein Absatz über 35 Wörter.
3. Jede Aussage trägt `{seite(n)}` direkt am Stoff, höchstens zwei Folien je Beleg. Erste Folie aus Teil 8: `{seite('200b')}` und `von="200b"`.
4. **Herleitungen** zeigen Ansatz, Ableitung und Ergebnis. Reines Umformen weglassen, aber so, dass David den Schritt selbst nachrechnen kann.
5. **Formeln** als `<Formula expr="…" />` mit einfachem Text in Anführungszeichen, nicht als `{…}`. Das Prüfskript liest nur diese Form. Lange Gleichungen mit `aligned` umbrechen, damit sie bei 390 px lesbar bleiben.
6. In Tabellen und Stichpunkten kurze Formeln als `$…$`. Kein `|` innerhalb einer Formel in einer Tabelle.
7. **Rechenbeispiele** zeigen Formel, eingesetzte Zahlen und Ergebnis. Alles selbst nachrechnen. Gedruckt und gerechnet trennen.
8. Bei einem Trennpunkt neben Formeln Klammern oder Kommas verwenden, sonst liest er sich wie ein Malzeichen.
9. **Spiele** als `<Tafel art="matrix">`: Zeilenspieler zuerst nennen und die Reihenfolge der Auszahlungen in der Kopfzelle angeben. Beste Antworten fett.
10. Diagramme mit Modellwerten zeichnen, nicht mit geschätzten Pixeln. Achsen immer beschriften, bei Preisreaktionen steht `p₂` waagerecht.
11. Gleiche Zeichnung nicht zweimal zeichnen lassen, sondern auf die Folie verweisen.
12. Eine C-Folie nennt ihren Inhalt: „Beispiele: Energienetze, Flughäfen“ statt „weitere Beispiele“.
13. Fehler im Skript kurz benennen, nicht still korrigieren (Abschnitt 6).
14. Keine leeren Tabellenköpfe.

Am Ende jedes Teils mit Vertiefungsblatt steht ein Selbsttest. Er kostet keine Schreibzeit:

```mdx
<NurLesen title="Selbsttest: Vertiefung 5">

Aufgabe 1 → F. 114 · Aufgabe 2 → F. 114 · Aufgabe 3 → F. 114–115 · …

</NurLesen>
```

**Prüfen:**

```sh
node tools/check-zusammenfassung.mjs --modul industrieoekonomik --kapitel 5
node tools/check-semester-5.mjs
npm run lint
npm run build
```

Erwartet: `18 Inhaltsseiten · … min · 0 Fehler`, übrige Befehle ohne Fehler. `Zeitbudget` auf den berechneten Wert setzen. Danach mit laufender Vorschau:

```sh
node tools/check-semester-5-browser.mjs C:/Users/david/AppData/Roaming/npm/node_modules/playwright/index.mjs http://127.0.0.1:5186 tmp/ioek-zf/browser "ansicht="
```

Erwartet: fünf Zeilen mit je `10 0`, dann `Auffällige Ansichten []`.

### Aufgabe 8: Übrige Teile

Reihenfolge **1, 2, 3, 4, 6, 7, 8, 9**. Je Teil ein vollständiger Durchgang:

1. `bogen.py N` und bei Teil 1–8 `bogen.py VN` ausführen, **jedes Bild ansehen**. Den Abschnitt in `docs/IOEK_TEIL_N_BUILD_NOTES.md` lesen.
2. Seitenplan ausfüllen: `stufe`, `kern`, `nachweis`. Nachweise sind Begriffe, Zahlen oder Formelteile, die nur diese Folie ausmachen. Beispiel:

```json
{"seite": "115", "pdf": "5.7", "kapitel": 5, "art": "inhalt", "befund": "…", "stufe": "A", "kern": "RF₂ in RF₁ ergibt die Gleichgewichtsmenge", "nachweis": ["Reaktionsfunktionen", "a-2GK_1+GK_2"]}
```

3. Stationen nach Abschnitt 4 schreiben, Skizzen nach Abschnitt 5 anlegen.
4. `examFocus` in `topics/0N-ioek-teil-N.js` und das Vertiefungsblatt durchgehen: Ist jeder Punkt allein mit der Zusammenfassung lösbar?
5. Kapitel in `summarySections` eintragen, `--kapitel N` mit 0 Fehlern, `npm run build`, Ansicht bei 1440 und 390 px.

Den Seitenplan nach dem Schreiben nicht passend zum Text abschwächen. An den Anfang von `zf-k1` kommt:

```mdx
<NurLesen title="So gehst du im Skript mit">

Die Nummern sind die **gedruckten Folien**, Teil und PDF-Seite stehen am Stationskopf. Ohne Eintrag bleiben F. 1–5 (Titel, Gliederung), 16 (Vorwissen), 58 und 70 (offene Aufgaben) und 117 (gleich wie 116). F. 26 und 30 fehlen im PDF, F. 200 gibt es zweimal. Kapitel 14 e–g und 15–17 liegen noch nicht vor.

</NurLesen>
```

**Gesamtprüfung:** `node tools/check-zusammenfassung.mjs --modul industrieoekonomik` → `229 Inhaltsseiten · höchstens 396 min · 0 Fehler`

Der Autor schreibt `tmp/ioek-zf/autor-bericht.md`: Minuten je Teil, Anzahl A/B/C, auf `frei` geänderte Folien mit Grund, Widersprüche im Skript, Prüfergebnisse, bekannte Schwächen.

### Aufgabe 9: Unabhängiger Foliendurchgang

Frische Codex-Sitzung. Sie liest **nicht** Seitenplan, Baunotizen, Autorbericht und diesen Plan. Auftrag:

> Sieh jede der 238 Folien als Bild an und schlage sie in der Zusammenfassung nach. Bewerte: **2** = ohne Skript verständlich, **1** = nur Stichwort, missverständlich oder wesentlicher Teil fehlt, **0** = fehlt, **–** = ohne Fachinhalt mit Grund. Rechne jede Formel und jedes Beispiel nach, auch jede Ableitung. Vergleiche in jeder Skizze Achsen, Schnittpunkte, Flächen und Beschriftungen mit dem Original. Prüfe jeden behaupteten Widerspruch im Skript. Löse alle 70 `examFocus`-Punkte und alle 47 Vertiefungsaufgaben allein mit der Zusammenfassung und nenne jede, bei der das nicht gelingt. Sieh alle neun Teile im Abschreibmodus bei 1440 und 390 px an, Skizzen auch dunkel. Speichere nach jedem Teil unter `tmp/ioek-zf/review/`. Muss ist nur, was falsch ist, in die Irre führt, eine Folie unverständlich lässt, eine Aufgabe verhindert oder sichtbar kaputt ist. Zu jedem Muss ein kurzer Ersatztext, dazu Kürzungen ohne Verlust an Skizzen und Tabellen.

**Bestanden, wenn:** keine 0, keine A-Folie mit 1, nie zwei Inhaltsfolien hintereinander mit 1, alle 70 Punkte und 47 Aufgaben lösbar, keine falsche Zahl, Formel oder Skizze.

Der Autor korrigiert gebündelt. Codex kontrolliert geänderte Stellen samt Nachbarfolien. Das wiederholt sich, bis alles erfüllt ist.

### Aufgabe 10: Abschluss

```sh
node --test tools/check-zusammenfassung.test.mjs
node tools/check-zusammenfassung.mjs
node tools/check-zusammenfassung.mjs --modul industrieoekonomik
node tools/check-semester-5.mjs
npm run lint
npm run build
git diff --check
git status --short
```

Dazu Browserlauf mit `ansicht=`, Sprungmenü zu allen neun Teilen, A4-Druckvorschau und ein Blick auf ein Modul ohne Zusammenfassung (`/module/wirtschaftsrecht`): Dort darf keine Ansichtsleiste ohne Inhalt erscheinen. Vorschauserver beenden.

`CONTENT_INDEX.md` (Zeile Industrieökonomik), `docs/IOEK_SOURCE_MAP.md` und `TASK_LOG.md` kurz ergänzen.

**Commit-Punkt:** `feat: Zusammenfassung Industrieökonomik`

## 4. Stationsplan

Alle 229 Inhaltsfolien sind genau einer von 56 Stationen zugeordnet (maschinell geprüft), keine Station hat mehr als acht. **(G)** = große Skizze, 4 Minuten. **(N)** = kleine Skizze, 2 Minuten. Mit 7 großen und 18 kleinen sind 64 Minuten gebunden, weitere nur im Tausch.

#### Teil 1 · Einführung, Propädeutik, vollkommene Konkurrenz · 39 Inhaltsfolien · Richtwert 62 min · höchstens 10 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 6–10 | 5 | Struktur, Verhalten, Ergebnis | `Kette` Struktur → Verhalten → Ergebnis, Tafel Annahme/Folge des vollkommenen Wettbewerbs |
| 11–15 | 5 | Marktformen | Tafel Annahme/Ergänzung, Matrix vier Marktformen mit allen Zeilen aus F. 12 und 13 |
| 17–18 | 2 | Ableiten und Maximum | Tafel aller Ableitungsregeln, `Formula` π = ax − bx² bis x = a/(2b) |
| 19–23 | 5 | Wie entscheidet ein Unternehmer? | Tafel Homo oeconomicus/Kritik, `Kette` Grenzerlös mit Grenzkosten vergleichen |
| 24–28 | 4 | Produktionsfunktion | `Ertragsgesetz` (N), `Formula` Cobb-Douglas mit Eigenschaften |
| 29–33 | 4 | Vom Ertrag zu den Kosten | `ErtragZuKosten` (N), Tafel steigende/konstante/fallende Skalenerträge |
| 34–38 | 5 | Kostenkurven und Gewinnmaximum | `Kostenkurven` (G), `Formula` π(x) und GE = GK |
| 39–43 | 5 | Preis-Absatz-Funktion | `PafLage` (N), Tafel a und b mit Bedeutung und Wirkung |
| 44–47 | 4 | Vollkommene Konkurrenz | Tafel Annahmen/Beispiele, `Formula` (1.1)–(1.6) |

#### Teil 2 · Vollkommene Konkurrenz und Monopol · 17 Inhaltsfolien · Richtwert 30 min · höchstens 4 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 48–50 | 3 | Überleben und Angebot | `GewinnVerlust` (N), `Angebotskurve` (N) |
| 51–53 | 3 | Gesamtmodell | `KonkurrenzModell` (N), Tafel mit und ohne Kapazitätsengpass |
| 54–57 | 4 | Rechenbeispiel | Rechentafel a) bis d), Hinweis Unternehmerlohn |
| 59–61 | 3 | Konsumentenrente | `Konsumentenrente` (N), Begriffe Rente und Wohlfahrt |
| 62–65 | 4 | Monopol: Grundidee | Tafel Annahmen/Beispiele, `Kette` Korrektureffekt |

#### Teil 3 · Monopol und Preisdiskriminierung · 28 Inhaltsfolien · Richtwert 52 min · höchstens 8 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 66–69 | 4 | Grenzerlös | Tafel Menge/Preis/Umsatz/GE, Konkurrenz neben Monopol |
| 71–74 | 4 | Monopollösung | `Formula` (2.1)–(2.6), Tafel gegen Konkurrenz, `Monopol` (G) |
| 75–77 | 3 | Rechenbeispiel | Rechentafel b = 0,5 und b = 0,1 |
| 78–83 | 6 | Renten und Wohlfahrt | Tafel Flächen ABE, HBEG, GED, ADH mit Verweis auf die Skizze bei F. 74 |
| 84–86 | 3 | Standardfall mit steigenden GK | `Standardfall` (N), Tafel vorher/nachher |
| 87–91 | 5 | Preisdiskriminierung | `Preistreppe` (N), Tafel drei Grade mit Beispielen und Konsumentenrente |
| 92–94 | 3 | Wohlfahrt im Vergleich | `RentenVergleich` (G), vier Gesamturteile |

#### Teil 4 · Monopolistische Konkurrenz und Oligopol · 14 Inhaltsfolien · Richtwert 28 min · höchstens 4 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 95–98 | 4 | Monopolistische Konkurrenz | Tafel Preisbeispiele und Fühlbarkeitsschwelle, `Kette` Eintritt |
| 99–100 | 2 | Durchschnittskosten | `Umlage` (N) |
| 101–103 | 3 | Vom Gewinn zum Nullgewinn | `Eintritt` (G) mit drei Zeitpunkten |
| 104–106 | 3 | Vergleich mit Konkurrenz | `PunktQ` (N), Tafel drei Marktformen |
| 107–108 | 2 | Oligopol | Tafel Annahmen/Branchen |

#### Teil 5 · Cournot · 18 Inhaltsfolien · Richtwert 34 min · höchstens 6 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 109–113 | 5 | Oligopolmodelle | Tafel Menge/Preis × simultan/sequenziell, Annahmen und Beispiele Cournot |
| 114–118 | 4 | Von der Nachfrage zur Reaktionsfunktion | drei `Formula`, siehe Musterstation |
| 119–120 | 2 | Reaktionsfunktionen zeichnen | `Reaktionen` (N), Tafel Verschiebungen, siehe Musterstation |
| 121–123 | 3 | Preis, Gewinn, Vergleich | `Formula` (3.7)–(3.9), Tafel Oligopol/Monopol/Konkurrenz |
| 124–127 | 4 | Rechenbeispiel und Wohlfahrt | Rechentafel, Ergebnistafel, `VerlustVergleich` (N) |

#### Teil 6 · Spieltheorie · 40 Inhaltsfolien · Richtwert 48 min · höchstens 7 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 128–132 | 5 | Warum keine Absprache? | Rechentafel Absprache/Cournot/Abweichen |
| 133–140 | 8 | Das Spiel als Matrix | Auszahlungsmatrix, `Kette` Lösungsweg für beide Spieler |
| 141–145 | 5 | Gefangenendilemma | Auszahlungsmatrix, Tafel individuell/kollektiv, zwei Definitionen |
| 146–149 | 4 | Dominante Strategie und beste Antwort | Auszahlungsmatrix, Prüfung je Spieler |
| 150–155 | 6 | Nash-Gleichgewicht | 3×3-Matrix mit besten Antworten, drei Pfade |
| 156–163 | 8 | Cournot, Nash, Smith | Tafel Person/Gedanke/Grenze |
| 164–167 | 4 | Beispiel Zeitschriftenladen | `Kette` Reaktion und Gegenreaktion, Verknüpfung mit dem Dilemma |

#### Teil 7 · Differenzierung, Stackelberg, Preiskampf · 33 Inhaltsfolien · Richtwert 46 min · höchstens 7 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 168–173 | 6 | Produktdifferenzierung | `GammaSkala` (N), Tafel vertikal/horizontal |
| 174–176 | 3 | Modell mit Gamma | `Formula` (4.1)–(4.8), Tafel Grenzfälle γ = 0 und γ = 1 |
| 177–180 | 4 | Unterschiedliche a, b, GK | `Formula` Reaktionsfunktion und Lösung, Rückführung auf Cournot |
| 181–184 | 4 | Rechenbeispiel Gamma | Rechentafel, Ergebnistafel vier Marktformen |
| 185–188 | 4 | Stackelberg | Tafel Führer/Folger, `Kette` Ablauf |
| 189–193 | 5 | Stackelberg rechnen | `Formula` (5.1)–(5.6), Tafel vier Marktformen allgemein |
| 194–197 | 4 | Rechenbeispiel und Wohlfahrt | Rechentafel, `VierFormen` (N) |
| 198–200 | 3 | Preiskampf | Tafel Annahmen/Beispiele, `Kette` Unterbieten mit `loop` |

#### Teil 8 · Bertrand und Auswege · 24 Inhaltsfolien · Richtwert 40 min · höchstens 6 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 200b–203 | 4 | Nachfrage und Bertrand-Paradoxon | Tafel drei Nachfragefälle, Merksatz Paradoxon |
| 204–208 | 5 | Preisreaktion | `Preisreaktion` (G), Tafel drei Fälle |
| 209–211 | 3 | Preisverfall und Best-Preis-Garantie | `Preisverfall` (N), `Kette` Beispiel 100 € |
| 212–216 | 5 | Differenzierung rechnen | `Formula` Nachfrage, Gewinn, Preisreaktion |
| 217–221 | 5 | Wirkung von a und Gamma | `FlachereReaktion` (G), Tafel a ↑ und γ ↓, `Formula` Gleichgewichtspreis |
| 222–223 | 2 | Quersubventionierung | `Quersubvention` (N) |

#### Teil 9 · Produktwettbewerb und zweiseitige Märkte · 16 Inhaltsfolien · Richtwert 20 min · höchstens 3 A-Folien

| Folien | Inhalt | Station | Darstellung |
|---|---:|---|---|
| 224–230 | 7 | Preispolitik | Tafel vier Ausrichtungen × Leitfrage/VWL/BWL, `Lebenszyklus` (G) |
| 231–233 | 3 | Produkte und Marktzutritt | Tafel vertikal/horizontal, sechs Bestimmungsgründe |
| 234–236 | 3 | Zweiseitige Märkte | `Kreditkarten` (N) |
| 237–239 | 3 | Netzwerkeffekte | Tafel direkt/indirekt, Tafel Marktgröße/Sortierung mit Vorzeichen |

**Summe:** 229 Folien, 360 Minuten.

## 5. Skizzen

Alle Marktbilder nutzen, wo möglich, a = 100, b = 0,5, GK = 20. Dann stimmen Zeichnung und Rechenbeispiel überein. `Monopol` und `Reaktionen` sind fertige Vorlagen.

| Skizze | Folie | Muss erkennbar sein |
|---|---|---|
| `Ertragsgesetz` | 24–25 | S-Kurve des Ertrags, markierter Abschnitt mit abnehmenden Grenzerträgen |
| `ErtragZuKosten` | 29–33 | Ertragskurve flacht ab → Achsen tauschen → Kostenkurve wird steiler |
| `Kostenkurven` (G) | 34–35 | MC steigt und schneidet ATC im Minimum, AVC, fallende AFC, Minimalkostenmenge |
| `PafLage` | 41–43 | a als Achsenabschnitt, b ↓ dreht nach außen, a ↓ verschiebt parallel nach innen |
| `GewinnVerlust` | 48 | Zwei Bilder: p über ATC = Gewinn, p unter ATC = Verlust |
| `Angebotskurve` | 50 | Steigende GK, p₁ → x₁ und p₂ → x₂ |
| `KonkurrenzModell` | 51, 53 | Nachfrage mit steigender und mit konstanter GK, p* am Schnittpunkt |
| `Konsumentenrente` | 61 | Dreieck zwischen Nachfrage und p* |
| `Monopol` (G) | 74, 81–83 | Vorlage. A, B, D, E, G, H und die drei Flächen |
| `Standardfall` | 84–86 | Steigende GK, KR oben, PR unten, Verlustdreieck beim Monopol |
| `Preistreppe` | 89 | Ein Preis je Kunde, Treppe folgt der Nachfrage |
| `RentenVergleich` (G) | 92–93 | Vier kleine Bilder: Konkurrenz, Monopol, geringe, perfekte Diskriminierung |
| `Umlage` | 99–100 | ATC fällt durch Fixkostenumlage, steigt durch GK, Minimum |
| `Eintritt` (G) | 101–103 | Drei Bilder: Gewinn, kleinere Nachfrage, Berührung von Nachfrage und ATC |
| `PunktQ` | 104–105 | Gleichgewicht links vom ATC-Minimum Q |
| `Reaktionen` | 119 | Vorlage |
| `VerlustVergleich` | 127 | Verlustdreieck Cournot liegt im Monopoldreieck |
| `GammaSkala` | 172–173 | γ = 0 unabhängig bis γ = 1 gleich |
| `VierFormen` | 197 | xM < xC < xS < xK auf der Nachfrage, dazu 80, 106,7, 120, 160 |
| `Preisreaktion` (G) | 206–208 | Drei Abschnitte: GK, 45°-Gerade mit p₂ − ε, Monopolpreis |
| `Preisverfall` | 209 | Unterbieten in Stufen von pM bis GK |
| `FlachereReaktion` (G) | 217–220 | Alte Reaktion gestrichelt, neue flacher und mit höherem Achsenabschnitt. Probe mit γ = 0,5: 35 + 0,25 · p₂, Schnittpunkt 46,67 |
| `Quersubvention` | 223 | Preis unter GK, Abstand zu GK = Zuschuss |
| `Lebenszyklus` (G) | 228 | Fünf Phasen, Kurven R, q, p, Bänder a, 1/b, e. Schematisch, ohne Skala |
| `Kreditkarten` | 235 | Händler ↔ Kartenfirma ↔ Kunden, beide Gruppen ziehen sich an |

## 6. Bekannte Fehler und Fallen im Skript

| Folie | Befund | Umgang |
|---|---|---|
| 40 | Nachfrage und Umkehrfunktion mit denselben a und b | kurz benennen |
| 47, 55, 56 | Gewinn 0 gilt nur ohne Fixkosten | immer dazuschreiben |
| 51 | p* liegt in der Zeichnung zu tief | richtig zeichnen, Hinweis |
| 62 | Text verneint Preissetzungsmacht, Annahme nennt sie | beides nennen |
| 76 | „Für a = 0“, gemeint ist p = 0 | Hinweis |
| 80, 81 | p* bedeutet zwei verschiedene Preise | p* nur für Konkurrenz verwenden |
| 119 | Beide Steigungen −½, RF₁ wirkt im Bild steiler | siehe Musterstation |
| 123 | Unklarer Nennerhinweis „¼,5“ | gedruckte Gewinnformeln nutzen |
| 125, 126 | 53,3 und 106,6 abgeschnitten | „≈ 53,33 / 106,67, gedruckt …“ |
| 131 | Gedruckt 1.780 €, Ansatz ergibt 1.777,56 € | Matrix mit 1.780, Hinweis |
| 158 | Satz im Original beschädigt | Lücke nicht erfinden |
| 185–197 | Hinweis „nicht Bestandteil des Stoffes WS 25-26“, Skript ist WS 26/27 | vollständig, aber knapp, Hinweis am Kapitelteil |
| 189 | Quadratischer Term doppelt | richtige Ableitung zeigen, Hinweis |
| 191, 196 | Folgermenge mit Index 1 statt 2 | Index 2 verwenden |
| 201 | „und“ statt „oder“ im Nullfall | „eine Bedingung genügt“ |
| 205 | Bei p₂ = GK ergibt die Formel GK − ε | Randfall nennen |
| 215 | Klammerfehler in der ersten Einsetzzeile | richtige Zeile, Hinweis |
| 221 | γ = 0 als „komplette Komplemente“ | gemeint sind unabhängige Produkte |
| 228 | Preis fällt von Anfang an, Text nennt hohe Preise am Anfang | beides nennen |
| 239 | Negatives Beispiel passt nicht zur eigenen Definition | kurz benennen |

## 7. Risiken und Abwägungen

| Risiko | Gegenmaßnahme |
|---|---|
| Viele Herleitungen sprengen die Zeit | Formelzeichen zählen mit, Zwischenschritte kürzen, Teil 5 zeigt früh die echte Dichte |
| Umzug der Bausteine verändert QM | Vergleich von HTML und Bild vor und nach dem Umzug. In einer Kopie des Projekts bereits geprüft: alle vier Ansichten identisch |
| Parallele Arbeit am QM-Modul | Voraussetzung in Abschnitt 1, `git status` vor jedem Schritt |
| Prüfskript erkennt Zeichen, kein Verständnis | Foliendurchgang und 47 Aufgaben als Probe |
| Neue Folien kommen nach | Neuer Abschnitt `zf-k10`, dazu `MODULE`, `TEILE` in `quellen.js` und Seitenplan erweitern |
| Hefteintrags-Plan vom 24.12. enthält dieselben Umbauten | Dessen Aufgaben 4 und 5 sind danach weitgehend erledigt und vor Ausführung abzugleichen |

**Bewusst weggelassen:** Hefteintrag, Gesamtansicht, eigener Fortschritt, Musterlösungen für die Vertiefungsblätter, Übertragung auf weitere Module.

## 8. Offene Fragen an David

Keine blockiert den Start.

1. **Stackelberg (F. 185–197):** Ist das Kapitel dieses Semester Stoff? Ohne Antwort bleibt es vollständig, aber knapp enthalten.
2. **Neue Unterlagen:** Gibt es auf Moodle schon Teil 10 oder ein Vertiefungsblatt 9?
3. **Foliennummern:** Geplant ist die gedruckte Folie am Stoff, weil sie über alle neun PDFs fortläuft. Bei QM war es die PDF-Seite.
