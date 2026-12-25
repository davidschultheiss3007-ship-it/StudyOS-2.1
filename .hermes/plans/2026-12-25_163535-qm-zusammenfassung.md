# Zusammenfassung Qualitätsmanagement · Umsetzungsplan

**Ziel:** Neben dem Hefteintrag entsteht eine Zusammenfassung, die dem Skript Seite für Seite folgt, in 4 bis 6 Stunden aufs Papier passt und keine Inhaltsseite übergeht.

**Ansatz:** Ein Seitenplan führt alle 334 Seiten (327 Skriptseiten, 7 Arbeitsblätter) und legt fest, was von jeder Seite aufs Papier muss. Die Zusammenfassung ist eine eigene MDX-Datei in Skriptreihenfolge und nutzt die Gestaltung des Hefteintrags. Ein Prüfskript blockiert bei jeder fehlenden Seite, bei zu viel Fließtext und bei Überlänge. Danach blättert ein unabhängiger Prüfer das ganze Skript gegen die Zusammenfassung durch.

**Technik:** React 19, MDX, vorhandene SVG-Bausteine, Node 24 (`node:test`), Python 3.11 mit PyMuPDF. Keine neuen Abhängigkeiten.

## 1. Ausgangslage (geprüft am 25.12.2026)

- Branch `main`, HEAD `1157e33`. Unversioniert ist nur `.hermes/`. Lint: 0 Fehler, 3 bekannte Warnungen.
- **Ursache des Problems:** Der abschreibbare Teil des Hefteintrags belegt 189 der 327 Skriptseiten. Ohne Titel, Agenden und Arbeitsaufträge fehlen dort 105 Inhaltsseiten. 84 davon kommen auch in den Nur-lesen-Blöcken nicht vor, darunter 63–66, 72–74, 134–135, 137–139 und 153–155. Der Hefteintrag wählt nach Prüfungsrelevanz aus. Die Zusammenfassung wählt nicht aus, sie verdichtet.
- **36 Skriptseiten brauchen keinen Eintrag:** 24 Titel-, Agenda- oder Organisationsseiten, 11 Arbeitsaufträge ohne Lösung, 1 Dublette (S. 14). Dazu kommt das leere Arbeitsblatt AB2. Es bleiben **297 Inhaltsseiten**.
- `docs/qm/01-` bis `08-abbildungsinventar.md` beschreiben jede Skriptseite bereits einzeln. Daraus entsteht das Gerüst des Seitenplans.
- Seitenangaben meinen immer die **PDF-Seite** von `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`. Die gedruckte Foliennummer weicht ab S. 18 ab und wird zusätzlich angezeigt.

### Vorgaben

| Thema | Regel |
|---|---|
| Skill | Davids Wunsch: `studyos-hefteintrag` und seine Prüfskripte **nicht** verwenden und nicht ändern |
| Unverändert lassen | `hefteintrag.mdx`, `heft/*`, Topics, Fragen, Prüfungen, `module.js` |
| Aussehen | Bausteine und Farben des Hefteintrags. Keine neuen Farben, Schriften oder Kartenstile |
| Commits | Nur auf ausdrücklichen Auftrag (`AGENTS.md`). Ohne Auftrag bleibt der Stand im Arbeitsverzeichnis |
| Rollen | Hermes koordiniert. **Ein** Autor schreibt alles, eine frische Codex-Sitzung (`gpt-6.3-astra`) prüft. Alle Worker laufen in sichtbaren Sitzungen |

### Zeitrechnung

`Minuten = Wörter / 20 + 4 je große Skizze + 2 je kleine Skizze + 1,5 je Tabelle, Kette oder Formel`

Das Ziel sind **350 Minuten**, die Grenze liegt bei 360. Bei 297 Seiten sind das rund 70 Sekunden je Seite. Das geht nur mit klarer Abstufung:

| Stufe | Bedeutung | Umfang auf dem Papier | Anzahl |
|---|---|---|---:|
| **A** | Definition, Modell, Formel, Verfahren, Hauptthema | Skizze, Tabelle oder 15–30 Wörter | höchstens 71 |
| **B** | Eigenständige Aussage, Einteilung, wichtiges Beispiel | eine Tabellenzeile oder 8–12 Wörter | etwa 130 |
| **C** | Weiteres Beispiel, Statistik, Wiederholung | 3–6 Wörter mit konkretem Inhalt | Rest, etwa 96 |

Die 20 Wörter pro Minute sind eine **Annahme**. David misst sie am Pilotkapitel nach. Der Hefteintrag rechnet mit 25.

## 2. Wie Vollständigkeit gesichert wird

| Stufe | Was sie verhindert |
|---|---|
| **1. Seitenplan** | Eine Seite wird übersehen. Jede Inhaltsseite hat Stufe, Kernaussage und Nachweiswörter, **bevor** geschrieben wird |
| **2. Prüfskript** | Eine Seite wird nur als Nummer angehängt. Die Nachweiswörter müssen im abschreibbaren Text derselben Station stehen, ein Beleg darf höchstens zwei Seiten nennen |
| **3. Skriptdurchgang** | Ein Stichwort ist da, erklärt die Folie aber nicht. Ein frischer Prüfer bewertet alle 297 Seiten einzeln |
| **4. Themenprobe** | Ein Hauptthema fehlt. Alle 64 `examFocus`-Punkte der sieben Topics müssen mit der Zusammenfassung beantwortbar sein |

Nur-lesen-Blöcke zählen nirgends als Abdeckung.

## 3. Aufgaben

### Aufgabe 1: Prüfskript mit Tests

**Dateien:** neu `tools/check-zusammenfassung.test.mjs`, neu `tools/check-zusammenfassung.mjs`

**Schritt 1, Test anlegen:**

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import { pruefe } from './check-zusammenfassung.mjs';

const seiten = [
  { seite: '1', kapitel: 1, art: 'frei' },
  { seite: '2', kapitel: 1, art: 'inhalt', stufe: 'A', kern: 'Zehnerregel', nachweis: ['Zehnerregel', '1.000'] },
  { seite: '3', kapitel: 1, art: 'inhalt', stufe: 'B', kern: 'Klima', nachweis: ['Klima'] },
];
const heft = (inhalt, bis = 3) => `import { Kurve } from './heft/Figuren.jsx'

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
  assert.equal(minuten(heft(gut)) - minuten(heft(gut).replace('./heft/', './zusammenfassung/')), 2);
});
```

**Schritt 2:** `node --test tools/check-zusammenfassung.test.mjs` → FAIL mit `ERR_MODULE_NOT_FOUND`.

**Schritt 3, `tools/check-zusammenfassung.mjs` anlegen:**

```js
// Prüft die Zusammenfassung Seite für Seite gegen das Skript.
// Aufruf: node tools/check-zusammenfassung.mjs [--kapitel 3]
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import { createProcessor } from '@mdx-js/mdx';
import remarkGfm from 'remark-gfm';

export const REGELN = {
  woerterProMinute: 20, minutenJeSkizze: 4, minutenJeMiniskizze: 2, minutenJeTafel: 1.5,
  gesamt: [240, 360], woerterJeAbsatz: 35, seitenJeBeleg: 2, seitenJeStation: 8, woerterJeSeite: 6, woerterJeSkizze: 25,
};
const TAFELN = new Set(['Tafel', 'Kette', 'Formula', 'Strang', 'Register', 'Raster', 'Bewertungsbogen']);
const OHNE_TEXT = new Set(['className', 'label', 'art', 'id', 'expr', 'von', 'bis', 'min', 'breit']);
const zaehle = text => text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
const attribut = (node, name) => {
  const value = node.attributes.find(a => a.name === name)?.value;
  return typeof value === 'object' && value ? value.data.estree.body[0].expression.value : value;
};
// 'AB3' liegt hinter Seite 193, damit die Arbeitsblätter Kapitel 3 abschließen.
export const rang = seite => String(seite).startsWith('AB') ? 193 + Number(String(seite).slice(2)) / 10 : Number(seite);

function sammle(node, teil, figuren) {
  if (!node || typeof node !== 'object') return;
  const name = node.type?.startsWith('mdxJsx') ? node.name : node.type === 'JSXElement' ? node.openingElement.name.name : null;
  if (name === 'NurLesen') return;
  if (name === 'Zeitbudget') { teil.budget += Number(attribut(node, 'min')); return; }
  if (figuren.has(name)) { teil.skizzen++; teil.zeichnen += figuren.get(name); }
  if (TAFELN.has(name)) teil.tafeln++;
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
const leer = () => ({ text: '', belege: [], absaetze: [], skizzen: 0, zeichnen: 0, tafeln: 0, budget: 0 });
const glatt = text => text.normalize('NFC').toLowerCase().replace(/[\s\u00ad]+/g, ' ');

export function pruefe({ mdx, seiten, kapitel }) {
  const fehler = [];
  // Heftfiguren sind große Skizzen, Figuren aus zusammenfassung/ bewusst kleine.
  const figuren = new Map([...mdx.matchAll(/import\s*\{([^}]+)\}\s*from\s*'([^']*)Figuren\.jsx'/g)].flatMap(([, namen, ordner]) =>
    namen.match(/\w+/g).map(name => [name, ordner.includes('heft') ? REGELN.minutenJeSkizze : REGELN.minutenJeMiniskizze])));
  const stationen = [];
  const bilanz = [];
  for (const section of createProcessor({ remarkPlugins: [remarkGfm] }).parse(mdx).children.filter(n => n.name === 'section')) {
    const id = attribut(section, 'id');
    const nummer = Number(id?.match(/^zf-k(\d)$/)?.[1]);
    if (!nummer) { fehler.push(`${id} · unerwarteter Abschnitt`); continue; }
    if (kapitel && nummer !== kapitel) continue;
    const ganz = leer();
    sammle(section, ganz, figuren);
    const minuten = Math.round(zaehle(ganz.text) / REGELN.woerterProMinute + ganz.zeichnen + ganz.tafeln * REGELN.minutenJeTafel);
    bilanz.push({ Kapitel: nummer, Wörter: zaehle(ganz.text), Skizzen: ganz.skizzen, Tafeln: ganz.tafeln, Minuten: minuten, Angabe: ganz.budget });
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
    if (!st.skizzen && !st.tafeln) fehler.push(`${name} · keine Darstellung`);
    const dichte = zaehle(st.text) + st.skizzen * REGELN.woerterJeSkizze;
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
    for (const wort of s.nachweis) if (!glatt(st.text).includes(glatt(wort))) fehler.push(`Seite ${s.seite} · Nachweis fehlt: ${wort}`);
  }
  const summe = bilanz.reduce((n, b) => n + b.Minuten, 0);
  if (!kapitel) {
    if (bilanz.length !== 7) fehler.push(`${bilanz.length} statt 7 Kapitel`);
    if (summe < REGELN.gesamt[0] || summe > REGELN.gesamt[1]) fehler.push(`Gesamtzeit ${summe} min außerhalb ${REGELN.gesamt.join('–')}`);
  }
  return { fehler, bilanz, summe, soll: soll.length };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const wahl = process.argv.indexOf('--kapitel');
  const { fehler, bilanz, summe, soll } = pruefe({
    mdx: readFileSync('src/modules/semester-5/qualitaetsmanagement/zusammenfassung.mdx', 'utf8'),
    seiten: JSON.parse(readFileSync('docs/qm/zusammenfassung-seiten.json', 'utf8')),
    kapitel: wahl > 0 ? Number(process.argv[wahl + 1]) : undefined,
  });
  console.table(bilanz);
  fehler.forEach(f => console.error(f));
  console.log(`${soll} Inhaltsseiten · ${summe} min · ${fehler.length} Fehler`);
  if (fehler.length) process.exitCode = 1;
}
```

**Schritt 4:** Test erneut → `pass 11`, `fail 0`.

### Aufgabe 2: Gerüst des Seitenplans erzeugen

**Datei:** neu `tmp/zusammenfassung/seitenplan.py` (`tmp/` ist von Git ignoriert). Ergebnis: `docs/qm/zusammenfassung-seiten.json`.

```python
# Einmaliger Lauf: py -3.11 tmp/zusammenfassung/seitenplan.py
# Baut aus den acht Abbildungsinventaren das Gerüst des Seitenplans.
import json, pathlib

FREI = {
    'Titel, Agenda oder Organisation': [1, 2, 3, 4, 6, 7, 8, 9, 44, 45, 121, 122, 174, 175, 194, 195, 215, 235, 236, 237, 264, 265, 298, 299],
    'Gruppenarbeit oder Shortpaper ohne Lösung': [35, 61, 78, 79, 109, 110, 151, 166, 233, 234, 267],
    'Wiederholt S. 13': [14],
}
ENDEN = [120, 173, 193, 234, 263, 297, 327]
AB = {1: 'Prozessidentifikation Beschaffung, ausgefüllt', 2: 'dasselbe Blatt leer', 3: 'Ablauf mit Verantwortlichkeit D/E/M/I',
      4: 'FMEA-Arbeitsblatt', 5: 'Fischgräte 7-M-Methode', 6: 'Schnittstellenanalyse', 7: 'Liste der Verbesserungspotenziale'}
grund = {seite: text for text, seiten in FREI.items() for seite in seiten}
ziel = pathlib.Path('docs/qm/zusammenfassung-seiten.json')
assert not ziel.exists(), 'Seitenplan existiert bereits, nicht überschreiben'

befunde = {}
for nr in range(1, 9):
    for zeile in pathlib.Path(f'docs/qm/{nr:02d}-abbildungsinventar.md').read_text(encoding='utf8').splitlines():
        zellen = [z.strip() for z in zeile.strip().strip('|').split('|')]
        if len(zellen) < 4 or not zellen[0].isdigit():
            continue
        if nr < 8:
            if zellen[1].isdigit():
                befunde.setdefault(int(zellen[0]), (int(zellen[1]), zellen[2]))
        else:  # Inventar 08 nennt nur Folien; Folie 375 fehlt im PDF
            folie = int(zellen[0])
            befunde[folie - (52 if folie < 375 else 53)] = (folie, zellen[2])
assert sorted(befunde) == list(range(1, 328)), 'Inventar unvollständig'


def eintrag(seite, folie, kapitel, befund, frei):
    if frei:
        return dict(seite=seite, folie=folie, kapitel=kapitel, art='frei', grund=frei)
    return dict(seite=seite, folie=folie, kapitel=kapitel, art='inhalt', befund=befund, stufe='', kern='', nachweis=[])


plan = []
for seite, (folie, befund) in sorted(befunde.items()):
    kapitel = next(i for i, ende in enumerate(ENDEN, 1) if seite <= ende)
    plan.append(eintrag(str(seite), folie, kapitel, befund, grund.get(seite)))
    if seite == 193:
        plan += [eintrag(f'AB{n}', None, 3, text, 'Leeres Doppel von AB1' if n == 2 else None) for n, text in AB.items()]
ziel.write_text('[\n' + ',\n'.join('  ' + json.dumps(e, ensure_ascii=False) for e in plan) + '\n]\n', encoding='utf8')
print(len(plan), 'Seiten,', sum(e['art'] == 'inhalt' for e in plan), 'mit Inhalt')
```

**Ausführen:** `py -3.11 tmp/zusammenfassung/seitenplan.py` → `334 Seiten, 297 mit Inhalt`.

Meldet Python einen Importfehler, stammt er meist aus einer geerbten Umgebung. Dann `env -u PYTHONPATH -u PYTHONHOME` voranstellen.

### Aufgabe 3: Seitenplan ausfüllen

**Hilfsskript** `tmp/zusammenfassung/bogen.py`:

```python
# py -3.11 tmp/zusammenfassung/bogen.py 174 193   → je sechs Skriptseiten auf einem Bild
import io, pathlib, sys
import fitz
from PIL import Image, ImageDraw

von, bis = map(int, sys.argv[1:3])
ordner = pathlib.Path('tmp/zusammenfassung/seiten')
ordner.mkdir(parents=True, exist_ok=True)
pdf = fitz.open('sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf')
for start in range(von, bis + 1, 6):
    gruppe = range(start, min(start + 6, bis + 1))
    bogen = Image.new('RGB', (1800, 1900), 'white')
    for i, seite in enumerate(gruppe):
        bild = Image.open(io.BytesIO(pdf[seite - 1].get_pixmap(dpi=110).tobytes('png')))
        bild.thumbnail((880, 590))
        x, y = 10 + i % 2 * 900, 30 + i // 2 * 630
        bogen.paste(bild, (x, y))
        ImageDraw.Draw(bogen).text((x, y - 16), f'S. {seite}', fill='red')
    bogen.save(ordner / f'{gruppe[0]:03d}-{gruppe[-1]:03d}.png')
    print(ordner / f'{gruppe[0]:03d}-{gruppe[-1]:03d}.png')
```

Je Kapitel, beginnend mit **Kapitel 3**:

1. Bögen erzeugen, zum Beispiel `py -3.11 tmp/zusammenfassung/bogen.py 174 193`, und **jedes Bild ansehen**. Das Inventar ersetzt den Blick aufs Original nicht. Arbeitsblätter AB1–AB7 liegen in der Datei `202411 HDBW … Prozessmanagement (1).pdf`.
2. Für jede Inhaltsseite `stufe`, `kern` und `nachweis` eintragen:

```json
{"seite": "190", "folie": 214, "kapitel": 3, "art": "inhalt", "befund": "…", "stufe": "B", "kern": "Eingriffszeitpunkt und Verzögerungszeit", "nachweis": ["Verzögerungszeit"]}
```

| Feld | Gut | Schlecht |
|---|---|---|
| `kern` | „Verspätetes Eingreifen vergrößert die Abweichung“ | „Folie zu Prozessen“ |
| `nachweis` bei A | 2–4 Begriffe oder Zahlen, die nur auf dieser Seite tragend sind | „Qualität“, „Prozess“ |
| `nachweis` bei B und C | 1–2 solche Begriffe | der Folientitel, wenn die Aussage darunter steht |

3. Listen auf A-Seiten vollständig nachweisen. Bei `SPC, KPR, SQÜ, KQÜ` gehören alle vier in `nachweis`.
4. Eine Seite darf nur dann von `inhalt` auf `frei` wechseln, wenn sie keine Fachaussage enthält. Den Grund in `grund` nennen und im Abschlussbericht aufführen.

**Prüfen** (Beispiel Kapitel 3):

```sh
node -e "const s=require('./docs/qm/zusammenfassung-seiten.json').filter(x=>x.kapitel===3&&x.art==='inhalt');console.log(s.length,'Seiten',s.filter(x=>x.stufe==='A').length,'A',s.filter(x=>!x.stufe||!x.kern||!x.nachweis.length).map(x=>x.seite))"
```

Erwartet: `24 Seiten`, höchstens `8 A`, leere Liste.

### Aufgabe 4: Bausteine anlegen

**Ordner:** neu `src/modules/semester-5/qualitaetsmanagement/zusammenfassung/`

`Bausteine.jsx`:

```jsx
// Bausteine, die nur die Zusammenfassung braucht. Alles Übrige kommt aus ../heft/.
import { useCopyMode } from '@/components/learning/notebook/notebookMode.js';
import { SourceLink } from '@/components/learning/visuals/SourceNote.jsx';
import { references } from '../heftquellen.js';
import './zusammenfassung.css';

const kurz = seite => String(seite).startsWith('AB') ? `AB\u00a0${seite.slice(2)}` : `S.\u00a0${seite}`;
const folie = seite => references[seite].label.split(' · F. ')[1];

// Seitenzahl am Stoff. Bleibt auch im Abschreibmodus stehen, damit man im Skript mitgehen kann.
export function Seite({ p }) {
  const copyMode = useCopyMode();
  return p.map(seite => copyMode
    ? <span key={seite} className="zf-seite">{kurz(seite)}</span>
    : <SourceLink key={seite} {...references[seite]} label={kurz(seite)} />);
}

// Zusammenhängender Skriptbereich in Originalreihenfolge.
export function Station({ von, bis, children }) {
  const bereich = von === bis ? kurz(von) : `${kurz(von)} bis ${String(bis).replace('AB', '')}`;
  return (
    <div className="zf-station">
      <p className="zf-marke"><b>{bereich}</b>{folie(von) ? <span>Folie {folie(von)}{von === bis ? '' : `–${folie(bis)}`}</span> : null}</p>
      {children}
    </div>
  );
}
```

`zusammenfassung.css`:

```css
/* Ergänzungen zur Gestaltung aus ../heft/heft.css. Farben nur aus tokens.css. */
#zf-k2.qmh-sec, #zf-k5.qmh-sec { --ton: var(--color-module-purple); }
#zf-k3.qmh-sec { --ton: var(--color-module-teal); }
#zf-k4.qmh-sec { --ton: var(--color-module-green); }
#zf-k6.qmh-sec { --ton: var(--color-module-pink); }
#zf-k7.qmh-sec { --ton: var(--color-module-orange); }

.zf-station { display: flex; flex-direction: column; gap: 1rem; min-width: 0; margin-top: 1.25rem; }
.zf-station > p, .zf-station > ul, .zf-station > ol { max-width: 46rem; }
.zf-station > h4 { margin-top: 0; }
.zf-marke { display: flex; flex-wrap: wrap; gap: 0.2rem 0.8rem; margin: 0; padding-top: 0.6rem; border-top: 1px solid var(--color-border-strong); font-size: 0.82rem; color: var(--color-text-secondary); font-variant-numeric: tabular-nums; }
.zf-marke b { color: var(--ton-text); }
.zf-seite { margin-inline: 0.25rem; font-size: 0.78rem; color: var(--color-text-secondary); white-space: nowrap; }

@media print { .zf-station { break-inside: auto; } .zf-marke { break-after: avoid; } }
```

`Figuren.jsx`, zunächst mit einer Figur als Vorlage:

```jsx
// Kleine Merkskizzen der Zusammenfassung. Höchstens acht Beschriftungen, in zwei Minuten nachzuzeichnen.
import { Box, Fig } from '../heft/Zeichnen.jsx';

const M7 = ['Mensch', 'Maschine', 'Material', 'Methode', 'Messbarkeit', 'Management', 'Mitwelt'];

export function SiebenM({ title }) {
  return (
    <Fig label="Sieben Einflussfaktoren wirken auf die Qualität: Mensch, Maschine, Material, Methode, Messbarkeit, Management, Mitwelt"
      title={title} w={420} h={300} max={480}>
      {M7.map((name, i) => {
        const winkel = (i / M7.length) * 2 * Math.PI - Math.PI / 2;
        const x = 210 + 148 * Math.cos(winkel);
        const y = 150 + 120 * Math.sin(winkel);
        return (
          <g key={name}>
            <line x1={x} y1={y} x2="210" y2="150" className="ln" />
            <Box x={x - 50} y={y - 15} w={100} h={30} t={name} />
          </g>
        );
      })}
      <Box x={155} y={130} w={110} h={40} t="Qualität" c="box-ton" tc="t-b" />
    </Fig>
  );
}
```

Weitere kleine Figuren nach demselben Muster erst anlegen, wenn ihr Kapitel geschrieben wird. Beschriftungen und Beziehungen aus der Originalseite übernehmen:

| Figur | Seite | Muss erkennbar sein |
|---|---|---|
| `Absatzknick` | 22 | Audi USA: 74.000 (1985), 21.100 (1990), 12.600 (1994), 27.400 (1996), 85.700 (2002). Nur gedruckte Werte |
| `Zeitleiste` | 29–33 | Hammurabi, Zünfte, Krupp 1879, Bosch, Versorgung → Wachstum → Qualität → Globalisierung |
| `Interessen` | 36 | Dreieck Kunde, Produzent, Allgemeinheit mit Gegenpfeilen |
| `DreiTrends` | 37–39 | Drei Mini-Achsen: relative Kosten, relativer Preis, ROS/ROI gegen Qualität |
| `SiebenM` | 62 | sieben M um Qualität |
| `FuehrungsKette` | 71–77 | Führung → Mitarbeiter → Prozess → Ergebnis. Hinweis „Zusammenhang, kein Beweis“ |
| `Ebenen` | 133 | Lenkungskreis → Prozessteams → Q-Zirkel |
| `Pruefmittel` | 162 | Beschaffung → Eignung → Betrieb → Überwachung → Instandhaltung oder Ausmusterung |
| `Schwimmbahn` | 180 | zwei Bahnen, ein Zuständigkeitswechsel |
| `Ueberlappung` | 232 | fünf Phasen nacheinander und überlappend, Zeitgewinn |
| `Systemhaus` | 311 | Qualitätspolitik als Dach, Aufbau/Ablauf, Ressourcen |

**Prüfen:** `npm run lint` → 0 Fehler, 3 bekannte Warnungen.

### Aufgabe 5: Ansicht in die App einbinden

**5a · `src/pages/Module.jsx`** (CRLF beibehalten). Zehn Ersetzungen. Die geänderte Datei wurde beim Planen mit ESLint geprüft.

**1.** Ersetze

```jsx
  const showNotebook = mod?.Notebook && params.get('ansicht') === 'hefteintrag';
```

durch

```jsx
  // Beide Abschreibfassungen teilen Rahmen, Sprungnavigation und Modusschalter.
  const sheets = [
    mod?.Notebook && { id: 'hefteintrag', title: 'Hefteintrag', Content: mod.Notebook, sections: mod.notebookSections },
    mod?.Summary && { id: 'zusammenfassung', title: 'Zusammenfassung', Content: mod.Summary, sections: mod.summarySections },
  ].filter(Boolean);
  const sheet = sheets.find(s => s.id === params.get('ansicht'));
  const sheetId = sheet?.id;
```

**2.** Ersetze

```jsx
  }, [mod, showNotebook]);
```

durch

```jsx
  }, [mod, sheetId]);
```

**3.** Ersetze

```jsx
aria-current={!showNotebook ? 'page' : undefined}
        className={buttonVariants({ variant: showNotebook ? 'secondary' : 'primary', size: 'sm' })}>Einzelthemen
```

durch

```jsx
aria-current={!sheet ? 'page' : undefined}
        className={buttonVariants({ variant: sheet ? 'secondary' : 'primary', size: 'sm' })}>Einzelthemen
```

**4.** Ersetze

```jsx
      <Link to="?ansicht=hefteintrag" aria-current={showNotebook ? 'page' : undefined}
        className={buttonVariants({ variant: showNotebook ? 'primary' : 'secondary', size: 'sm' })}>Hefteintrag</Link>
```

durch

```jsx
      {sheets.map(s => (
        <Link key={s.id} to={`?ansicht=${s.id}`} aria-current={s === sheet ? 'page' : undefined}
          className={buttonVariants({ variant: s === sheet ? 'primary' : 'secondary', size: 'sm' })}>{s.title}</Link>
      ))}
```

**5.** Ersetze

```jsx
  if (showNotebook) {
```

durch

```jsx
  if (sheet) {
```

**6.** Ersetze

```jsx
          { label: 'Hefteintrag' },
```

durch

```jsx
          { label: sheet.title },
```

**7.** Ersetze

```jsx
tracking-tight">Hefteintrag</h1>
```

durch

```jsx
tracking-tight">{sheet.title}</h1>
```

**8.** Ersetze

```jsx
ariaLabel="Ansicht des Hefteintrags"
```

durch

```jsx
ariaLabel={`Darstellung · ${sheet.title}`}
```

**9.** Ersetze

```jsx
{mod.notebookSections && <NotebookNavigation sections={mod.notebookSections} />}
```

durch

```jsx
{sheet.sections && <NotebookNavigation sections={sheet.sections} />}
```

**10.** Ersetze

```jsx
<NotebookContent Content={mod.Notebook} />
```

durch

```jsx
<NotebookContent Content={sheet.Content} />
```

**5b · `src/modules/semester-5/qualitaetsmanagement/index.js`**

Nach `import Notebook from './hefteintrag.mdx';`:

```js
import Summary from './zusammenfassung.mdx';
```

Vor dem Kommentar `// Supplementary reading …`:

```js
const summarySections = [
  ['zf-k3', 'Prozesse'],
];
```

Im `bundle` hinter `notebookSections,` ergänzen: `Summary, summarySections,`.

Am Ende von Aufgabe 8 lautet die Liste:

```js
const summarySections = [
  ['zf-k1', 'Bedeutung und Eigenschaften'],
  ['zf-k2', 'Prinzip des QM'],
  ['zf-k3', 'Prozesse'],
  ['zf-k4', 'Optimierung'],
  ['zf-k5', 'Techniken'],
  ['zf-k6', 'Werkzeuge'],
  ['zf-k7', 'Normen und Systeme'],
];
```

**5c · `tools/check-semester-5.mjs`**, direkt vor `  inventory[mod.id] = {`:

```js
  if (mod.Summary) {
    const mdx = fileText(fileURLToPath(mod.Summary));
    const anchors = [...mdx.matchAll(/<section id="([^"]+)"/g)].map(match => match[1]);
    assert.deepEqual(mod.summarySections.map(([id]) => id), anchors, mod.id + ' · Navigation der Zusammenfassung');
  }
```

**5d · `tools/check-semester-5-browser.mjs`**. Nach der Zeile `routes.push({ url: '/module/qualitaetsmanagement?ansicht=hefteintrag', …` ergänzen:

```js
const summary = fs.readFileSync(path.join(root, 'qualitaetsmanagement/zusammenfassung.mdx'), 'utf8');
for (const mode of ['Lesemodus', 'Abschreibmodus']) {
  routes.push({ url: '/module/qualitaetsmanagement?ansicht=zusammenfassung', key: 'zusammenfassung-' + mode.toLowerCase(),
    selector: '.topic-prose', anchors: [...summary.matchAll(/<section id="([^"]+)"/g)].map(m => m[1]), mode });
}
```

`const { url, key, selector, anchors = [] } = tasks.shift();` ersetzen durch:

```js
    const { url, key, selector, anchors = [], mode } = tasks.shift();
```

Nach `await page.locator(selector).first().waitFor({ timeout: 25000 });` ergänzen:

```js
      if (mode) await page.getByRole('button', { name: mode, exact: true }).click();
```

Geprüft wird 5b bis 5d zusammen mit Aufgabe 6, weil `zusammenfassung.mdx` erst dort entsteht.

### Aufgabe 6: Pilot mit Kapitel 3

**Datei:** neu `src/modules/semester-5/qualitaetsmanagement/zusammenfassung.mdx`

Dateikopf. Importe nur für tatsächlich benutzte Bausteine:

```mdx
import { Abgeleitet, NurLesen, Zeitbudget } from '@/components/learning/notebook/NotebookParts.jsx'
import { Auftakt, Blatt, Tafel, Kette } from './heft/HeftParts.jsx'
import { Prozesskette, Turtle, Regelkreis } from './heft/Figuren.jsx'
import { Schwimmbahn } from './zusammenfassung/Figuren.jsx'
import { Seite, Station } from './zusammenfassung/Bausteine.jsx'

export const seite = (...p) => <Seite p={p} />

<section id="zf-k3" className="qmh-sec">

<Auftakt>

## 3 · Prozesse

<Zeitbudget min={30} />

</Auftakt>

… Stationen 176–178, 179–183, 184–188, 189–193, AB1–AB7 …

</section>
```

**Musterstation.** Sie gibt Dichte und Ton vor, wurde an S. 189–193 abgeglichen und besteht das Prüfskript:

```mdx
<Station von={189} bis={193}>

### Steuern, regeln, überwachen

<Kette label="Prozesslenkung" steps={[
  {k:'Planung',t:'Soll festlegen'},{k:'Ausführung',t:'Messdaten liefern'},{k:'Kontrolle',t:'Soll mit Ist vergleichen'},{k:'Steuerung',t:'Lösung wählen, Maßnahme auslösen'},
]} loop="Änderungen zurück in die Planung" />

- Prozessplanung, Prozesssteuerung und Prozesskontrolle bilden einen Kreis {seite(189)}
- **Verzögerungszeit** zwischen Erkennen und Wirkung: früh eingreifen → nahe am Soll · zu spät → über 100 % · unkontrolliert → steigt weiter {seite(190)}

<Tafel art="matrix">

| {seite(191)} | Stichprobe | 100 % |
|---|---|---|
| **Regelung** · Rückkopplung zum Prozess | SPC | KPR |
| **Überwachung** · nur gut/schlecht trennen | SQÜ | KQÜ |

</Tafel>

<Regelkreis title={<>SPC als Regelkreis {seite(192)}</>}
  soll={['Prüfplan','Führungsgröße = Sollwert']}
  regler={['Regler',['Regelkarte führen → analysieren →','Stellgröße ermitteln']]}
  stell={['Stellgröße','Vorschub · Drehzahl · Kühlung']}
  strecke={['Regelstrecke','= Prozess']}
  stoer={['Störgrößen','Material · Vorschub · Drehzahl']}
  regelgroesse={['Regelgröße am Produkt','Durchmesser, Rauhtiefe']}
  mess={['Maßsystem','erfasst die Regelgröße']} />

- **Beispiel Verschleiß:** Mittelwerte sinken Richtung UEG 29,264 (OEG 29,736) → Werkzeugwechsel vor dem Ausschuss {seite(193)}

</Station>
```

Sie kostet rechnerisch 12 Minuten für fünf Seiten, weil drei davon Stufe A sind. **So dicht darf nur eine A-lastige Station sein.** Reine B- und C-Stationen bestehen aus einer Tafel mit einer Zeile je Seite.

**Schreibregeln**

1. Stationen und Seiten bleiben in Skriptreihenfolge. Keine thematische Umsortierung.
2. Erst Darstellung wählen, dann beschriften. Reihenfolge der Wahl: Skizze, Tabelle, Kette, Formel, Stichpunkt. Kein Absatz über 35 Wörter.
3. Jede Aussage trägt `{seite(n)}` direkt am Stoff. Arbeitsblätter als `{seite('AB1')}`.
4. Eine C-Seite nennt ihren Inhalt: „Gallup 2001–2015: Mitarbeiterbindung“ statt „weitere Statistik“.
5. Zahlen nur, wenn sie zum Verstehen oder Rechnen nötig sind. Rekonstruierte Werte nie als gedruckt ausgeben.
6. Quellenfehler kurz benennen, nicht still korrigieren. Bekannte Fälle stehen in den `pitfalls` der Topic-Metadaten.
7. Eigene Schlüsse mit `<Abgeleitet />` kennzeichnen.
8. Wiederholt eine Seite früheren Stoff, genügt ein kurzer Satz mit Verweis: „Fischgräte 7 M, Aufbau siehe S. 283“.

**Prüfen:**

```sh
node tools/check-zusammenfassung.mjs --kapitel 3
node tools/check-semester-5.mjs
npm run lint
npm run build
```

Erwartet: `24 Inhaltsseiten · … min · 0 Fehler`, Modultabelle ohne Abbruch, 0 Lint-Fehler, Build erfolgreich. `Zeitbudget` auf den berechneten Wert setzen.

Danach `npm run preview -- --port 5186` als eigenen Prozess starten und prüfen:

```sh
node tools/check-semester-5-browser.mjs C:/Users/david/AppData/Roaming/npm/node_modules/playwright/index.mjs http://127.0.0.1:5186 tmp/zusammenfassung/browser "ansicht="
```

Erwartet: `heft 10 0`, `zusammenfassung-lesemodus 10 0`, `zusammenfassung-abschreibmodus 10 0`, `Auffällige Ansichten []`. Die Bilder bei 1440 px hell und 390 px dunkel ansehen.

### Aufgabe 7: Haltepunkt mit David

David schreibt Kapitel 3 im Abschreibmodus ab, stoppt die Zeit und blättert dabei S. 174–193 mit.

| Ergebnis | Folge |
|---|---|
| Zeit passt ungefähr zur Berechnung | weiter mit Aufgabe 8 |
| Deutlich langsamer oder schneller | `woerterProMinute` und Skizzenminuten in `REGELN` anpassen, Kapitelziele neu verteilen |
| Hochgerechnet über 360 min | zuerst C-Texte auf Stichworte kürzen, dann große Skizzen durch Tabellen ersetzen. **Nie Seiten streichen** |
| Eine Seite erklärt zu wenig | Stufe im Seitenplan anheben und an anderer Stelle Zeit einsparen |

Rückmeldungen zu Dichte und Aussehen gelten danach für alle Kapitel.

### Aufgabe 8: Übrige Kapitel

Reihenfolge **4, 5, 6, 7, 2, 1**. Kapitel 1 kommt zuletzt, weil es mit 103 Seiten am schwersten zu verdichten ist. In der Datei stehen die Kapitel trotzdem von 1 bis 7.

Je Kapitel ein vollständiger Durchgang:

1. Seitenplan ausfüllen (Aufgabe 3).
2. Stationen nach dem Stationsplan in Abschnitt 4 schreiben.
3. Kapitel in `summarySections` eintragen.
4. `node tools/check-zusammenfassung.mjs --kapitel N` → `0 Fehler`.
5. `npm run build` und kurze Sichtprüfung bei 1440 px und 390 px.
6. Erst dann das nächste Kapitel beginnen.

An den Anfang von `zf-k1` kommt:

```mdx
<NurLesen title="So gehst du im Skript mit">

Die Seitenzahlen sind **PDF-Seiten**, die Folie steht am Stationskopf. Ohne Eintrag bleiben Titel, Agenden, Arbeitsaufträge und eine Dublette: S. 1–4, 6–9, 14, 35, 44–45, 61, 78–79, 109–110, 121–122, 151, 166, 174–175, 194–195, 215, 233–237, 264–265, 267, 298–299 und das leere Arbeitsblatt AB2.

</NurLesen>
```

**Gesamtprüfung:** `node tools/check-zusammenfassung.mjs` → `297 Inhaltsseiten · 240 bis 360 min · 0 Fehler`.

### Aufgabe 9: Unabhängiger Skriptdurchgang

Frische Codex-Sitzung. Sie bekommt **nur** das PDF, die Arbeitsblätter und die Ansicht im Abschreibmodus, nicht den Seitenplan. Auftrag:

> Gehe das Skript von S. 1 bis 327 und AB1 bis AB7 durch. Schlage jede Seite in der Zusammenfassung nach. Trage in `tmp/zusammenfassung/durchgang.md` je Seite ein: Seite, Bewertung, fehlende Aussage. Bewertung **2** = Kernaussage verständlich, **1** = nur ein Stichwort, **0** = fehlt. Prüfe zusätzlich jede Zahl und Formel am Original. Beantworte danach alle `examFocus`-Punkte aus `topics/01-*.js` bis `07-*.js` allein mit der Zusammenfassung und nenne jeden Punkt, bei dem das nicht gelingt.

**Bestanden, wenn:**

- 334 Zeilen vorhanden, jede ohne Eintrag gebliebene Seite begründet
- keine Inhaltsseite mit 0
- keine A-Seite mit 1 (Hermes gleicht die Stufen ab)
- nie zwei Inhaltsseiten hintereinander mit 1
- alle 64 `examFocus`-Punkte beantwortbar, keine falsche Zahl oder Formel

Der Autor korrigiert gebündelt. Danach laufen das Prüfskript und die beanstandeten Seiten samt Nachbarseiten erneut. Das wiederholt sich, bis alle Kriterien erfüllt sind.

### Aufgabe 10: Abschluss

```sh
node --test tools/check-zusammenfassung.test.mjs
node tools/check-zusammenfassung.mjs
node tools/check-semester-5.mjs
npm run lint
npm run build
git diff --check
git status --short
```

Zusätzlich den Browserlauf aus Aufgabe 6 wiederholen, jeden Sprung in der Navigation testen und die A4-Druckvorschau in beiden Themes ansehen. `hefteintrag.mdx` und `heft/` dürfen im Diff nicht auftauchen.

`CONTENT_INDEX.md` (Zeile Qualitätsmanagement) und `docs/QM_SOURCE_MAP.md` um die Zusammenfassung ergänzen, dazu einen kurzen Eintrag in `TASK_LOG.md`. Bericht an David: Abschreibzeit, geänderte Seiteneinstufungen, offene Punkte.

## 4. Stationsplan

Alle 297 Inhaltsseiten sind genau einer von 70 Stationen zugeordnet (maschinell geprüft), keine Station hat mehr als acht. **(H)** = vorhandene Figur aus `./heft/Figuren.jsx`, **(N)** = neue kleine Figur. Eigenschaften der H-Figuren aus ihrer Verwendung in `hefteintrag.mdx` übernehmen. Dort stehende `cite(…)` durch `seite(…)` ersetzen.

Mit 24 großen und 11 kleinen Skizzen sind 118 Minuten gebunden. Weitere Skizzen nur im Tausch gegen andere.

#### Kapitel 1 · Bedeutung und Eigenschaften · 103 Inhaltsseiten · Ziel 115 min · höchstens 18 A-Seiten

| Seiten | Inhaltsseiten | Station | Darstellung |
|---|---:|---|---|
| 5 | 1 | Prüfung | Kette: 90 min, Freitext, keine Hilfsmittel, 100 % |
| 10–13 | 4 | Qualität als Erfolgsfaktor | `QtkDreieck` (H), Vierer-Kette Kunde/Image/Markterfolg/Gewinn, Ziele-Waage, erste Umfragezeile |
| 15–17 | 3 | Kosten- und Zeitwirkung (Umfrage) | Tafel Ja/Nein/unbekannt mit drei Umfragen (die erste steht bei S. 13) |
| 18–24 | 7 | Nichtqualität: Hersteller, Audi, Haftung | Tafel Fall/Ursache/Folge, `Absatzknick` (N) |
| 25–28 | 4 | A-Klasse und Lufthansa | zwei Ursache-Folge-Ketten |
| 29–33 | 5 | Geschichte der Qualität | `Zeitleiste` (N) Hammurabi bis Globalisierung |
| 34–36 | 2 | Marktwandel und Interessen | Tafel Hersteller-/Kundenmarkt, `Interessen` (N) |
| 37–40 | 4 | Kosten, Preis, Rendite, Zeitwirkung | `DreiTrends` (N), Tafel kurz-/mittel-/langfristig |
| 41–43 | 3 | Zehnerregel, globale Wirkung, Erfolgsfaktoren | `Zehnerregel` (H), Rangliste der neun Faktoren |
| 46–50 | 5 | Qualitätsbegriff | Definition, Tafel Garvin, Zeile Unternehmenssicht, Taguchi |
| 51–54 | 4 | Merkmale: Wert und Urteil | Tafel hart/weich mit Beispielen |
| 55–58 | 4 | Anforderungen und Kano | Kette Markt/Allgemeinheit → Forderung → Qualitätspolitik, `KanoModell` (H) |
| 59–62 | 3 | Betriebsstruktur und 7 M | `SiebenM` (N) |
| 63–70 | 8 | Faktor Mensch: Ausgangslage | Tafel mit einer Zeile je Seite, Dreieck der Rahmenbedingungen |
| 71–77 | 7 | Führung und Zusammenhänge | `FuehrungsKette` (N): Führung → Mitarbeiter → Prozess → Ergebnis, Register |
| 80–86 | 7 | Mitarbeiterqualität und Unternehmenserfolg | Tafel Befund je Seite, fünf Leitkriterien |
| 87–91 | 5 | Maschine und Material | Baum Antriebs-/Arbeitsmaschine, Ursachenbaum Radsatzwelle |
| 92–94 | 3 | Methode | Tafel der drei Methodengruppen, Mini-Morphologie |
| 95–99 | 5 | Messen und Messabweichung | `Messabweichungen` (H), Formel vollständiges Messergebnis |
| 100–104 | 5 | Management | Tafel strategisch/operativ, Kette der sechs Schritte |
| 105–108 | 4 | Mitwelt | Tafel der sechs Äste, Ursache-Folge-Kette Vulkanasche |
| 111–115 | 5 | Bewertung und QZ1 | Kette Segment → Punkte → Gewicht, Formeln QZ1 und ppm |
| 116–120 | 5 | QZ2 bis Lieferantenklasse | Formeln, `Bewertungsbogen` aus `./heft/HeftParts.jsx` mit Musterrechnung |

#### Kapitel 2 · Prinzip des QM · 49 Inhaltsseiten · Ziel 55 min · höchstens 13 A-Seiten

| Seiten | Inhaltsseiten | Station | Darstellung |
|---|---:|---|---|
| 123–127 | 5 | Prinzip, Ziele, 6 M | Kette der Zielhierarchie, Zeile 75 % Entstehung / 80 % Behebung, Tafel 6 M |
| 128–131 | 4 | Elemente und Praxisbeispiele | Tafel drei Modelle, Tafel Salzgebäck/Babynahrung |
| 132–135 | 4 | Ebenen und Prozesslandkarte | `Ebenen` (N), Tafel |
| 136–140 | 5 | Qualitätsplanung und QM-Prozesse | Tafel Begriffe mit Beispiel, Mini-Pareto mit acht Fehlerarten |
| 141–143 | 3 | Planungsschritte und Merkmale | Tafel quantitativ/qualitativ, Tafel fünf Einflussbereiche |
| 144–147 | 4 | Zuverlässigkeit und Beschaffung | `Badewanne` (H), Tafel sechs Begriffe, Formel Ausfallrate |
| 148–150 | 3 | Prüfen: Begriffe und Arten | Tafel neun Kriterien, Grenzwertbeispiel |
| 152–154 | 3 | Prüfverfahren und Audits | Tafel subjektiv/objektiv, Tafel Auditarten |
| 155–160 | 6 | Prüfplan und Prüfumfang | Kette vier Schritte, 4W-Tafel, `Pruefdynamik` (H) |
| 161–167 | 6 | Prüfmittel, Dokumentation, Prognose | `Pruefmittel` (N), Tafel |
| 168–173 | 6 | Qualitätslenkung und Regelkreise | Tafel unmittelbar/mittelbar, Kette der vier Ebenen, Werkerregelkreis als `Kette` mit `loop` |

#### Kapitel 3 · Prozesse · 24 Inhaltsseiten · Ziel 30 min · höchstens 8 A-Seiten

| Seiten | Inhaltsseiten | Station | Darstellung |
|---|---:|---|---|
| 176–178 | 3 | Prozess und Prozessmodell | `Prozesskette` (H), Kette Kundenanfrage, Zeile ISO-Modell mit Verweis auf S. 313 |
| 179–183 | 5 | Organisation, Phasen, Detaillierung | `Schwimmbahn` (N), Kette fünf Phasen, sechs Ebenen |
| 184–188 | 5 | Landschaft, Turtle, Bewertung | `Turtle` (H), Tafel Führung/Kern/Unterstützung, zwölf Kriterien |
| 189–193 | 5 | Steuern, regeln, überwachen | `Regelkreis` (H), Tafel SPC/KPR/SQÜ/KQÜ |
| AB1–AB7 | 6 | Arbeitsblätter | Tafel: Blatt, Spalten, wofür |

#### Kapitel 4 · Optimierung · 36 Inhaltsseiten · Ziel 42 min · höchstens 10 A-Seiten

| Seiten | Inhaltsseiten | Station | Darstellung |
|---|---:|---|---|
| 196–199 | 4 | Ziele, Fokus und KVP | Tafel gesamtheitlich/prozessintern, Beziehungsviereck, KVP-Bausteine |
| 200–202 | 3 | Standardisierung, 3Mu, 5S | `Kette` SDCA mit `loop`, Tafel 3Mu, Tafel 5S |
| 203–205 | 3 | Rüsten und Checklisten | Tafel Rüstanteile 24/76 %, Tafel 7M, Tafel 6W |
| 206–210 | 5 | Six Sigma und DMAIC | Kette DMAIC, `SixSigma` (H), Tafel Sigma-Level |
| 211–214 | 4 | Fehlerquoten, CTQ, Leiterplatte | Tafel, CTQ-Kette, Mini-Fischgräte |
| 216–219 | 4 | Leistungsarten und Wirkungsgrad | Tafel N/S/B/F, Formeln |
| 220–224 | 5 | Fall Babynahrung | `Leistungsband` (H), Rechenblatt |
| 225–228 | 4 | Wirkungsgrad bewerten und einführen | Tafel Komplexität, acht Vorteile, sechs Hürden |
| 229–232 | 4 | PPS, Kanban, Simultaneous Engineering | `SchubZug` (H), `Ueberlappung` (N) |

#### Kapitel 5 · Techniken · 26 Inhaltsseiten · Ziel 35 min · höchstens 8 A-Seiten

| Seiten | Inhaltsseiten | Station | Darstellung |
|---|---:|---|---|
| 238–241 | 4 | Techniken im Überblick, FMEA-Prinzip | Kette definieren/erzeugen/kontrollieren/erkennen, Formel RPZ |
| 242–245 | 4 | Bewertungszahlen und FMEA-Arten | eine Tafel B/A/E mit Stufen, Tafel FMEA-Arten |
| 246–248 | 3 | FMEA durchführen | Rechenblatt 600 → 60, Formblattspalten, Vor-/Nachteile |
| 249–251 | 3 | QFD-Haus | `QfdHaus` (H), sechs Schritte |
| 252–254 | 3 | QFD Computermaus | Rechenblatt mit Widerspruch 31/49 % |
| 255–256 | 2 | Benchmarking | Tafel vier Arten, Zeile Leistungsprofil |
| 257–259 | 3 | Poka Yoke | Entscheidungskette mit drei Fragen, Tafel Fehlhandlungen |
| 260–263 | 4 | Taguchi und Balanced Scorecard | `TaguchiVerlust` (H), Zeile robuster Arbeitspunkt, `ScorecardKreuz` (H) |

#### Kapitel 6 · Werkzeuge · 31 Inhaltsseiten · Ziel 40 min · höchstens 8 A-Seiten

| Seiten | Inhaltsseiten | Station | Darstellung |
|---|---:|---|---|
| 266–271 | 5 | Q7 im Überblick, Fehlersammelliste | Tafel sieben Werkzeuge, Strichliste, M7-Namen |
| 272–275 | 4 | Histogramm, Normalverteilung, Kartenaufbau | `Histogramm` (H), `Regelkarte` (H), Tafel Sigma-Anteile |
| 276–281 | 6 | Regelkarten wählen und deuten | Tafel Kartenwahl, Tafel Grenzen, Tafel Run/Trend/Eingriff |
| 282–284 | 3 | Pareto und Ishikawa | `Pareto` (H), `Ishikawa` (H) |
| 285–289 | 5 | M7: Affinität, Relation, Portfolio | `M7Skizzen` (H), Tafel mit einer Zeile je Seite |
| 290–293 | 4 | M7: Matrix und Baum | Tafel Matrixformen, Baum Telefonstörung |
| 294–297 | 4 | Netzplan, Problementscheidungsplan | `Netzplan` (H), Kette Störung/Gegenmaßnahme |

#### Kapitel 7 · Normen und Systeme · 28 Inhaltsseiten · Ziel 33 min · höchstens 6 A-Seiten

| Seiten | Inhaltsseiten | Station | Darstellung |
|---|---:|---|---|
| 300–304 | 5 | Normung | Definition, Tafel Ebenen/Arten/Gruppen |
| 305–308 | 4 | Normenfamilien und Regelwerke | Tafel mit Skriptstand |
| 309–312 | 4 | Integriertes System und Aufbau | `Systemhaus` (N), Entwicklungsleiste, Kette neun Phasen |
| 313–315 | 3 | Prozessmodell und ISO-Familie | `Prozessmodell` (H), Tafel 9000/9001/9004/19011 |
| 316–319 | 4 | Dokumentation und Audit | `DokuPyramide` (H), Tafel Gegenstand/Partei |
| 320–322 | 3 | Auditprozess und Zertifizierung | zwei Ketten, Drei-Jahres-Leiste |
| 323–327 | 5 | TQM, EFQM, RADAR, Preise | `Efqm` (H), Tafel RADAR, acht Grundkonzepte, Preise |

**Summe:** 297 Seiten, 350 Minuten.

## 5. Risiken und Abwägungen

| Risiko | Gegenmaßnahme |
|---|---|
| 297 Seiten in 6 Stunden sind knapp | Stufen A/B/C, Zeitgrenze im Prüfskript, Messung am Pilot vor den übrigen 273 Seiten |
| Nachweiswörter stehen da, die Aussage bleibt unverständlich | Skriptdurchgang mit Bewertung 0/1/2 |
| Seitenplan wird passend zum Text nachträglich abgeschwächt | Plan vor dem Schreiben ausfüllen, Prüfer kennt ihn nicht, Änderungen im Abschlussbericht |
| Zusammenfassung wird ein zweiter Hefteintrag | Skriptreihenfolge ist Pflicht und wird geprüft |
| Der offene Plan `2026-12-24_184308-hefteintraege-ioek-wr-cfm.md` verschiebt `HeftParts.jsx` und `Zeichnen.jsx` und ändert `Module.jsx` sowie das Browserskript | Nicht parallel ausführen. Läuft er später, die Importe in `zusammenfassung.mdx` und `zusammenfassung/Figuren.jsx` mit umstellen und beim Link zur Gesamtansicht die neue Fassung von `views` erhalten |

**Bewusst weggelassen:** eigener Fortschritt, Quiz, automatische Texterzeugung aus Topics, Übertragung auf andere Module. Bewährt sich das Format, wird es danach verallgemeinert.

## 6. Offene Fragen

Keine blockiert den Start.

1. Gehst du im Skript nach PDF-Seite oder nach gedruckter Folie mit? Geplant ist die PDF-Seite am Stoff und die Folie am Stationskopf.
2. Sollen fertige Zwischenstände committet werden?
