# Hefteinträge Industrieökonomik, Wirtschaftsrecht und Corporate Financial Management · Umsetzungsplan

> **Für Hermes:** Aufgabe für Aufgabe ausführen, koordiniert über den Skill `studyos-hefteintrag` und mit sichtbaren Orca-Sitzungen (keine versteckten Hintergrund-Agenten). Vor jedem Worker-Start `git status` prüfen.

**Ziel:** Drei modulweite, handschriftlich abschreibbare Hefteinträge nach dem Vorbild Qualitätsmanagement (QM), die mit neuen Vorlesungen wachsen können, ohne dass bereits Abgeschriebenes ungültig wird.

**Architektur:** Zuerst ein kleines gemeinsames Fundament: Heftbausteine aus dem QM-Modul zentralisieren, Belege aus den Topic-Metadaten ableiten und einen prüfbaren Quellenstand je Heft einführen. Danach entsteht Industrieökonomik (IÖK) als Pilot, anschließend Corporate Financial Management (CFM) und Wirtschaftsrecht (WR). Neue Quellen laufen später über einen festgelegten Ergänzungslauf.

**Technik:** React 19, Vite 8, MDX, KaTeX, eigene SVG-Komponenten, Node 24 (`node:test`), vorhandenes globales Playwright. Keine neuen Abhängigkeiten.

---

## 1. Ausgangslage (geprüft am 24.12.2026)

- Branch `main`, sauber, HEAD `1157e33 Hefteintrag erneuerung`.
- Nur QM hat ein Heft: `src/modules/semester-5/qualitaetsmanagement/{hefteintrag.mdx,heftquellen.js,heft/}`. Es dient als Muster für Integration und Qualität: 304 Belege, 105 Pflichtkonzepte, 335 min Abschreibzeit.
- Aufruf: `/module/<moduleId>?ansicht=hefteintrag`, mit Lese- und Abschreibmodus.
- `npm run lint`: 0 Fehler, 3 bestehende Warnungen. `node tools/check-semester-5.mjs`: läuft durch.
- Verbindliche Regeln: `AGENTS.md`, `DESIGN.md` und `.agents/skills/studyos-hefteintrag/` (SKILL.md plus vier Referenzen). **Vor Beginn vollständig lesen.**

### Was vorliegt und was noch fehlt

| Modul | Vorhanden | Offen, mit Beleg | Folge fürs Heft |
|---|---|---|---|
| **IÖK** | 9 Teile, Folien 1–239, Kap. 1–14 d, Vertiefungen 1–8 | Kap. 14 e–g, 15, 16, 17 (Gliederung Teil 1, F. 4–5), Vertiefung 9, Musterlösungen. Folien 26 und 30 fehlen im PDF. Prüfungsform unbekannt | Heft wächst sicher |
| **WR** | VL 1–9 mit 489 Folien, Gesetzessammlung | VL 10 Rechnungslegung und Besteuerung (Ausblick VL 9, F. 58). Weitere Vorlesungen möglich. Gesetzessammlung reicht nur bis VL 8. Prüfungsform und Hilfsmittel unbekannt | Heft wächst sicher |
| **CFM** | Kap. 1–6 vollständig, 15 PDFs | Formelsammlung (VL 1, F. 5: „vorhanden“, liegt nicht vor), mögliche Übungen zu Kap. 3–6. Prüfungsform bekannt: 90 min, Wissens- und Praxisfragen, Single Choice | Heft ist inhaltlich komplett, kann sich aber durch Formelsammlung oder Übungen ändern |

### Technische Stolperstellen

1. `src/pages/Module.jsx` verlinkt „Gesamtansicht“ immer auf `mod.overviewId`. IÖK und CFM haben keine Gesamtansicht, der Link ginge auf `/topic/…/undefined`.
2. `tools/check-semester-5.mjs` verlangt für jedes Heft eine Gesamtansicht und würde bei IÖK und CFM abbrechen.
3. `tools/check-semester-5-browser.mjs` prüft nur das QM-Heft und nur den zuletzt aktiven Lesemodus.
4. `heft/heft.css` enthält Regeln für nackte IDs (`#prozesse h4`, `#werkzeuge h4`). Gleiche IDs in anderen Heften würden mitgestaltet. **Neue Abschnitts-IDs tragen deshalb Präfixe: `ioekh-`, `wrh-`, `cfmh-`.**
5. `tmp/` ist von Git ignoriert. Liegen Kapitelanalyse und Abdeckung nur dort, fehlt beim nächsten Nachtrag die Grundlage.

## 2. Entscheidungen für ein wachsendes Heft

| Regel | Umsetzung |
|---|---|
| **Lücken sichtbar, nie erfunden** | `heftstand.js` je Modul nennt verarbeitete Topics und offene Quellen. Keine leeren Abschnitte und keine Kapitel aus der bloßen Gliederung. |
| **Neue Quellen fallen auf** | `check-semester-5.mjs` schlägt fehl, wenn ein Topic registriert, aber nicht im Heftstand eingeordnet ist oder sich seine Quellenangabe geändert hat. |
| **Belege wachsen mit** | Belegschlüssel entstehen aus `sections[].pages` der Topics. Ein neues Topic braucht nur eine Zeile in `heftquellen.js`. |
| **Abgeschriebenes bleibt gültig** | IDs und Abschnittsnummern sind nach der Freigabe eingefroren. Neues kommt ans Ende oder an eine vorbereitete Stelle. |
| **Platz im Papierheft** | `<PlatzLassen>` sagt im Abschreibmodus, wo Seiten frei bleiben sollen. |
| **Nur Neues nachtragen** | `<Nachtrag datum="…">` markiert spätere Ergänzungen in beiden Modi. |
| **Zeitreserve** | IÖK startet mit 310, WR mit 335 und CFM mit 360 Minuten. Der Hinweiswert des Prüfskripts liegt bei 390. |
| **Analysen bleiben erhalten** | Endfassungen von `coverage.json`, `structure.md`, `figures.json` und `sources.json` liegen unter `docs/heft/<moduleId>/`. |

Bewusst weggelassen: automatische Heft-Erzeugung aus Topics, Versionsverlauf in der App und Lazy Loading der Hefte. QM lädt sein Heft ebenfalls direkt, und die Sprungnavigation setzt voraus, dass der Inhalt sofort da ist.

## 3. Reihenfolge

```text
Phase 0  Quellenstand prüfen
Phase 1  Fundament (Aufgaben 1–7) ── muss abgeschlossen sein
Phase 2  IÖK als Pilot, danach Freigabe durch David
Phase 3  CFM und WR, parallel möglich (getrennte Modulordner)
Phase 4  Gemeinsame Integration und Abschluss
Phase 5  Ergänzungslauf, sobald neue Quellen da sind
```

IÖK zuerst, weil dieses Heft Formeln, Kurven, Rechenwege und eine echte Quellenlücke vereint. Damit wird das Fundament am stärksten geprüft. Steht für CFM oder WR ein früherer Prüfungstermin fest, wird die Reihenfolge der Module getauscht. Phase 1 bleibt unverändert.

**Commits:** `AGENTS.md` verbietet Commits ohne Auftrag. Die „Commit-Punkte“ unten gelten nur nach ausdrücklicher Freigabe. Ohne sie bleibt der Stand im Arbeitsverzeichnis und wird gemeldet.

---

## Phase 0 · Quellenstand

### Aufgabe 0: Moodle abgleichen

**Ziel:** Nicht mit veraltetem Stand beginnen.

1. Antigravity-Worker in sichtbarer Sitzung, nur lesen und PDFs laden. Suchen nach: IÖK Teil 10 und Vertiefung 9, WR Vorlesung 10 und aktualisierter Gesetzessammlung, CFM Formelsammlung und Übungen, dazu Prüfungsform, Termin und Hilfsmittel aller drei Kurse.
2. Bericht nach `output/moodle-download-report-heft.md`. Keine Abstimmungen, Abgaben oder Passworteingaben.
3. Neue PDFs **zuerst als Topic bauen** (`docs/TOPIC_BUILD_SPEC.md`), danach ins Heft übernehmen. Das Heft verlinkt auf Topic-Abschnitte und kann keinen Stoff ohne Topic belegen.

**Fertig, wenn:** Der Bericht jede Position als „neu“, „unverändert“ oder „nicht gefunden“ führt. Ist Moodle nicht erreichbar, mit dem Stand aus Abschnitt 1 weiterarbeiten und das vermerken.

---

## Phase 1 · Fundament

### Aufgabe 1: Ausgangszustand sichern

```sh
cd /c/dev/StudyOS-2.1
git status --short
node tools/check-semester-5.mjs --save tmp/heft-baseline.json
npm run build
```

Erwartet: keine fremden Änderungen außer diesem Plan, Tabelle mit sechs Modulen, erfolgreicher Build. Existiert die Baseline bereits, einen neuen Dateinamen wählen (`--save` überschreibt nicht).

Vorschau als eigenen Hintergrundprozess starten: `npm run preview -- --port 5186`. Danach QM-Aufnahmen vor dem Umbau:

```sh
node tools/check-semester-5-browser.mjs C:/Users/david/AppData/Roaming/npm/node_modules/playwright/index.mjs http://127.0.0.1:5186 tmp/heft-vorher "qualitaetsmanagement?ansicht"
```

Erwartet: `heft 10 0` und `Auffällige Ansichten []`. Bestehende Auffälligkeiten notieren, nicht nebenbei beheben.

### Aufgabe 2: Belege aus Topic-Metadaten ableiten

**Dateien:** neu `tools/heft-references.test.mjs`, neu `src/components/learning/notebook/heftReferences.js`

**Schritt 1, Test schreiben:**

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import { buildReferences, expandNumbers } from '../src/components/learning/notebook/heftReferences.js';

const module = { id: 'm', topics: [
  { id: 't1', title: 'Teil 1', sections: [
    { id: 'a', title: 'A', pages: 'Folien 1–2, 4 · Vertiefung Teil 1, S. 1, Aufgaben 3, 8–9' },
    { id: 'b', title: 'B', pages: 'Folien 4–5' },
    { id: 'c', title: 'C', pages: 'Vertiefung Teil 1, S. 1' },
  ] },
  { id: 'neu', title: 'Neu', sections: [{ id: 'n', title: 'N', pages: 'Folie 1' }] },
] };
const docs = { t1: { key: 't1', label: 'Teil 1', chapters: [[1, 'Kap. 1'], [4, 'Kap. 2']] } };

test('Bereiche und Einzelwerte', () => {
  assert.deepEqual(expandNumbers('1–3, 5'), [1, 2, 3, 5]);
});

test('Folien, Kapitel und Linkziel', () => {
  const refs = buildReferences(module, docs);
  assert.deepEqual(refs['t1-2'], { label: 'Kap. 1 · Teil 1 · F. 2', href: '/topic/m/t1#a', title: 'Teil 1 · A' });
  assert.equal(refs['t1-4'].href, '/topic/m/t1#a', 'erster Abschnitt gewinnt');
  assert.equal(refs['t1-5'].label, 'Kap. 2 · Teil 1 · F. 5');
  assert.equal(refs['t1-3'], undefined, 'fehlende Folie bleibt unbekannt');
});

test('Vertiefungsaufgaben', () => {
  const refs = buildReferences(module, docs);
  assert.equal(refs['t1-a9'].label, 'Teil 1 · Vertiefung S. 1 · Aufg. 9');
  assert.equal(refs['t1-v'].href, '/topic/m/t1#c');
});

test('Topics ohne Eintrag in docs bleiben außen vor', () => {
  assert.equal(Object.keys(buildReferences(module, docs)).some(k => k.startsWith('neu')), false);
});
```

**Schritt 2:** `node --test tools/heft-references.test.mjs` → FAIL mit `ERR_MODULE_NOT_FOUND`.

**Schritt 3, umsetzen:**

```js
// Belege eines Hefts aus den Abschnittsmetadaten der Topics ableiten. Neue
// Topics und Folien werden dadurch ohne handgepflegte Seitentabelle zitierbar.
// Schlüssel: <key>-<Folie> · <key>-a<Aufgabe> · <key>-v (Vertiefung ohne Nummern)

export function expandNumbers(text) {
  const numbers = [];
  for (const [, from, to] of text.matchAll(/(\d+)(?:\s*[–-]\s*(\d+))?/g)) {
    for (let n = Number(from); n <= Number(to ?? from); n++) numbers.push(n);
  }
  return numbers;
}

// chapters = [[ab Folie, 'Kap. 1'], …], aufsteigend sortiert
function chapterFor(chapters, page) {
  return chapters?.findLast(([from]) => from <= page)?.[1];
}

// docs = { [topicId]: { key, label, unit?, chapters? } }
export function buildReferences(module, docs) {
  const references = {};
  for (const topic of module.topics) {
    const doc = docs[topic.id];
    if (!doc) continue;
    for (const section of topic.sections) {
      const target = {
        href: `/topic/${module.id}/${topic.id}#${section.id}`,
        title: `${topic.title} · ${section.title}`,
      };
      // Bei doppelt zugeordneten Folien gilt der zuerst genannte Abschnitt.
      const add = (suffix, ...label) => {
        references[`${doc.key}-${suffix}`] ??= { label: label.filter(Boolean).join(' · '), ...target };
      };
      const pages = section.pages.match(/(?:Folien?|Seiten?) ([\d–\-, ]+)/)?.[1];
      for (const page of expandNumbers(pages ?? '')) {
        add(page, chapterFor(doc.chapters, page), doc.label, `${doc.unit ?? 'F.'} ${page}`);
      }
      const tasks = section.pages.match(/Aufgaben? ([\d–\-, ]+)/)?.[1];
      for (const task of expandNumbers(tasks ?? '')) add(`a${task}`, doc.label, 'Vertiefung S. 1', `Aufg. ${task}`);
      if (!tasks && section.pages.includes('Vertiefung')) add('v', doc.label, 'Vertiefung S. 1');
    }
  }
  return references;
}
```

**Schritt 4:** Test erneut → 4 bestanden. Der Code wurde beim Planen außerhalb des Repos mit den echten Metadaten der drei Module ausprobiert.

**Grenze:** Folien 115 (IÖK Teil 5) und 3 (CFM Übung 2.2) sind zwei Abschnitten zugeordnet. Der Link führt zum ersten.

**Commit-Punkt:** `feat: leite Heftbelege aus Topic-Metadaten ab`

### Aufgabe 3: Heftstand prüfbar machen

**Dateien:** neu `tools/heft-stand.mjs`, neu `tools/heft-stand.test.mjs`, ändern `tools/check-semester-5.mjs`, `package.json`

**Schritt 1, Test schreiben (`tools/heft-stand.test.mjs`):**

```js
import assert from 'node:assert/strict';
import test from 'node:test';
import { heftStandIssues } from './heft-stand.mjs';

const topics = [{ id: 'a', source: 'Folien 1–5' }, { id: 'b', source: 'Folien 6–9' }];
const issues = heftstand => heftStandIssues({ topics, heftstand });

test('vollständig eingeordnet', () => {
  assert.deepEqual(issues({ enthalten: { a: 'Folien 1–5' }, ohneHeft: ['b'] }), { errors: [], open: [] });
});
test('neues Topic verlangt eine Entscheidung', () => {
  assert.deepEqual(issues({ enthalten: { a: 'Folien 1–5' } }).errors, ['b · im Heftstand nicht eingeordnet']);
});
test('zurückgestelltes Topic ist offen, aber kein Fehler', () => {
  assert.deepEqual(issues({ enthalten: { a: 'Folien 1–5' }, nachzutragen: ['b'] }), { errors: [], open: ['b'] });
});
test('erweiterte Quelle wird erkannt', () => {
  assert.deepEqual(issues({ enthalten: { a: 'Folien 1–3' }, ohneHeft: ['b'] }).errors,
    ['a · Quellenstand geändert, Heft prüfen']);
});
test('unbekannte und doppelte Einträge', () => {
  assert.deepEqual(issues({ enthalten: { a: 'Folien 1–5' }, nachzutragen: ['a', 'x'], ohneHeft: ['b'] }).errors,
    ['a · mehrfach eingeordnet', 'x · kein registriertes Topic']);
});
```

**Schritt 2:** `node --test tools/heft-stand.test.mjs` → FAIL, Modul fehlt.

**Schritt 3, `tools/heft-stand.mjs`:**

```js
// Vergleicht den im Heft verarbeiteten Quellenstand mit den registrierten Topics.
// errors: Entscheidung oder Nachtrag fehlt · open: bewusst zurückgestellt
export function heftStandIssues(mod) {
  const { enthalten = {}, nachzutragen = [], ohneHeft = [] } = mod.heftstand;
  const listed = [...Object.keys(enthalten), ...nachzutragen, ...ohneHeft];
  const known = new Map(mod.topics.map(topic => [topic.id, topic]));
  const errors = [];
  for (const id of known.keys()) {
    if (!listed.includes(id)) errors.push(`${id} · im Heftstand nicht eingeordnet`);
  }
  for (const id of new Set(listed)) {
    if (!known.has(id)) errors.push(`${id} · kein registriertes Topic`);
    if (listed.filter(value => value === id).length > 1) errors.push(`${id} · mehrfach eingeordnet`);
  }
  for (const [id, source] of Object.entries(enthalten)) {
    if (known.has(id) && known.get(id).source !== source) errors.push(`${id} · Quellenstand geändert, Heft prüfen`);
  }
  return { errors, open: nachzutragen };
}
```

**Schritt 4:** Test erneut → 5 bestanden.

**Schritt 5, `tools/check-semester-5.mjs`:** Import nach `import { fileURLToPath, pathToFileURL } from 'node:url';` ergänzen:

```js
import { heftStandIssues } from './heft-stand.mjs';
```

Die Zeile

```js
    assert(Object.hasOwn(entries, mod.overviewId), mod.id + ' · Gesamtansicht');
```

ersetzen durch:

```js
    // Eine Gesamtansicht ist optional, ein angegebenes Ziel muss aber existieren.
    if (mod.overviewId) assert(Object.hasOwn(entries, mod.overviewId), mod.id + ' · Gesamtansicht');
    if (mod.heftstand) {
      const { errors, open } = heftStandIssues(mod);
      assert.deepEqual(errors, [], mod.id + ' · Heftstand');
      for (const id of open) console.warn(mod.id + ' · Heft-Nachtrag offen · ' + id);
    }
```

**Schritt 6, `package.json`:** nach `check:wirtschaftsrecht` ergänzen:

```json
    "check:heft": "node --test \"tools/*.test.mjs\" && node tools/check-semester-5.mjs",
```

**Prüfen:** `npm run check:heft` → 9 Tests bestanden, Modultabelle unverändert. QM hat noch keinen `heftstand` und wird deshalb nicht zusätzlich geprüft.

**Commit-Punkt:** `feat: prüfe den Quellenstand der Hefteinträge`

### Aufgabe 4: Heftbausteine zentralisieren

**Ziel:** Vier Hefte nutzen dieselben Bausteine, das QM-Heft sieht danach unverändert aus.

1. `git mv src/modules/semester-5/qualitaetsmanagement/heft/Zeichnen.jsx src/components/learning/notebook/Zeichnen.jsx`
2. `git mv src/modules/semester-5/qualitaetsmanagement/heft/heft.css src/components/learning/notebook/heft.css`
3. In `FigurenA.jsx` bis `FigurenD.jsx` den Import `'./Zeichnen.jsx'` durch `'@/components/learning/notebook/Zeichnen.jsx'` ersetzen.
4. Neue Datei `src/modules/semester-5/qualitaetsmanagement/heft/heft.css`. Aus der zentralen Datei **ausschneiden** und unverändert dort einfügen:
   - alle Regeln für `#bedeutung`, `#qualitaetsbegriff`, `#einflussfaktoren`, `#lieferantenbewertung`, `#qm-prinzip`, `#prozesse`, `#optimierung`, `#techniken`, `#werkzeuge`, `#systeme` samt Kommentaren (bisher Zeilen 12–16 und 37–57)
   - den Block „Bewertungsbogen“ (bisher Zeilen 172–184)
   - Die allgemeinen Regeln `.qmh-sec h4` und `#quellen …` bleiben zentral.
5. Neue Datei `src/components/learning/notebook/HeftParts.jsx`: `HeftCite`, `Auftakt`, `Blatt`, `Raster`, `Doppel`, `Register`, `Eintrag`, `Strang`, `Etappe`, `Tafel`, `Kette` unverändert aus dem QM-`HeftParts.jsx` verschieben. Kopf und zusätzliche Bausteine:

```jsx
// Gemeinsame Bausteine der Hefteinträge. Alle Texte kommen als Kinder aus dem
// MDX, damit Aussagen und Belege dort zusammenstehen. Das Klassenpräfix qmh
// stammt aus dem ersten Heft und gilt für alle Module.
import { PenLine } from 'lucide-react';
import { Cite, NurLesen } from './NotebookParts.jsx';
import { useCopyMode } from './notebookMode.js';
import './heft.css';

// Quellenstand und offene Lücken. Nur im Lesemodus.
export function Heftstand({ stand, offen = [] }) {
  return (
    <NurLesen title={`Stand ${stand}`}>
      <p>Das Heft enthält alle bis dahin vorliegenden Quellen. Spätere Ergänzungen tragen ein Nachtragsdatum.</p>
      {offen.length ? (
        <ul className="m-0 list-disc pl-5">
          {offen.map(o => <li key={o.was}><strong>{o.was}</strong> · {o.grund}</li>)}
        </ul>
      ) : null}
    </NurLesen>
  );
}

// Hinweis für das Papierheft. Bleibt im Abschreibmodus sichtbar.
export function PlatzLassen({ seiten, fuer }) {
  return (
    <p className="qmh-platz">
      <PenLine className="size-4" aria-hidden="true" />
      <span><strong>{seiten} {seiten === 1 ? 'Seite' : 'Seiten'} frei lassen</strong> · {fuer}</span>
    </p>
  );
}

// Kennzeichnet nach der ersten Freigabe ergänzten Stoff in beiden Modi.
export function Nachtrag({ datum }) {
  return <strong className="qmh-nachtrag">Nachtrag {datum} · </strong>;
}
```

6. In der zentralen `heft.css` vor „Zeichnungen“ ergänzen:

```css
/* ---------- Wachsendes Heft ---------- */
.qmh-platz { display: flex; align-items: center; gap: 0.6rem; padding: 0.8rem 1rem; border: 1.5px dashed var(--color-border-strong); border-radius: var(--radius-md); font-size: 0.9rem; color: var(--color-text-secondary); }
.qmh-platz svg { flex-shrink: 0; }
.qmh-nachtrag { font-size: 0.82rem; color: color-mix(in srgb, var(--color-module-orange) 62%, var(--color-text-primary)); }
```

7. Das QM-`HeftParts.jsx` behält nur `Zeile`, `Summe` und `Bewertungsbogen`. Neuer Kopf (Importreihenfolge beibehalten, damit QM-Regeln nach den gemeinsamen geladen werden):

```jsx
// QM-eigene Ergänzung zu den gemeinsamen Heftbausteinen.
import '@/components/learning/notebook/heft.css';
import { Klassenskala } from './FigurenA.jsx';
import './heft.css';
```

8. In `qualitaetsmanagement/hefteintrag.mdx` den Import aufteilen:

```mdx
import {
  HeftCite, Auftakt, Blatt, Raster, Doppel, Register, Eintrag, Strang, Etappe, Tafel, Kette,
} from '@/components/learning/notebook/HeftParts.jsx'
import { Bewertungsbogen } from './heft/HeftParts.jsx'
```

**Prüfen:**

```sh
npm run lint
npm run build
node .agents/skills/studyos-hefteintrag/scripts/validate-references.mjs src/modules/semester-5/qualitaetsmanagement
node .agents/skills/studyos-hefteintrag/scripts/validate-coverage.mjs src/modules/semester-5/qualitaetsmanagement tmp/hefteintrag/qualitaetsmanagement/2026-12-24/coverage.json
```

Erwartet: 0 Lint-Fehler und nur die 3 bekannten Warnungen, Build erfolgreich, `304 Belege, 223 Schlüssel, 11 Abschnitte`, `116 Einträge, davon 105 Pflichtkonzepte`.

Danach den Browserlauf aus Aufgabe 1 mit Ausgabe `tmp/heft-nachher` wiederholen und vergleichen:

```sh
py -3.11 -c "
from PIL import Image, ImageChops
import glob, os
for a in sorted(glob.glob('tmp/heft-vorher/*.jpg')):
    x, y = Image.open(a), Image.open(a.replace('vorher', 'nachher'))
    print(os.path.basename(a), x.size == y.size and max(m for _, m in ImageChops.difference(x, y).getextrema()))
"
```

Erwartet: überall Werte nahe 0. Diese Aufnahmen zeigen nur den oberen Ausschnitt. Zusätzlich „Lieferantenbewertung“ (Bewertungsbogen) und „Prozesse“ (Pfeilüberschriften) direkt ansehen. Findet der Aufruf kein PIL, die installierten Versionen mit `py -0` prüfen, nichts nachinstallieren.

**Commit-Punkt:** `refactor: teile Heftbausteine zwischen den Modulen`

### Aufgabe 5: Gesamtansicht-Link optional machen

**Datei:** `src/pages/Module.jsx`. Den Link in `views` ersetzen durch:

```jsx
      {mod.overviewId && (
        <Link to={`/topic/${moduleId}/${mod.overviewId}`}
          className={buttonVariants({ variant: 'secondary', size: 'sm' })}>Gesamtansicht</Link>
      )}
```

**Prüfen:** `npm run lint`. QM zeigt weiterhin drei Ansichten. Der Fall ohne Gesamtansicht wird im IÖK-Browserlauf geprüft.

### Aufgabe 6: Browserprüfung für alle Hefte und beide Modi

**Datei:** `tools/check-semester-5-browser.mjs`

Die bisherige Zeile `routes.push({ url: '/module/qualitaetsmanagement?ansicht=hefteintrag', … });` löschen. Innerhalb der Schleife `for (const id of fs.readdirSync(root))` am Ende ergänzen:

```js
  const notebook = path.join(root, id, 'hefteintrag.mdx');
  if (fs.existsSync(notebook)) {
    const anchors = [...fs.readFileSync(notebook, 'utf8').matchAll(/<section id="([^"]+)"/g)].map(m => m[1]);
    for (const mode of ['Lesemodus', 'Abschreibmodus']) {
      routes.push({ url: '/module/' + id + '?ansicht=hefteintrag', key: 'heft-' + id + '-' + mode.toLowerCase(),
        selector: '.topic-prose', anchors, mode });
    }
  }
```

Im Worker die Destrukturierung erweitern:

```js
    const { url, key, selector, anchors = [], mode } = tasks.shift();
```

Direkt nach `await page.locator(selector).first().waitFor({ timeout: 25000 });` ergänzen:

```js
      if (mode) await page.getByRole('button', { name: mode, exact: true }).click();
```

**Prüfen:** Vorschau neu bauen, dann mit Filter `"qualitaetsmanagement?ansicht"` ausführen. Erwartet: zwei Zeilen `heft-qualitaetsmanagement-…` mit je `10 0`.

**Commit-Punkt (5 und 6):** `feat: unterstütze Hefte ohne Gesamtansicht`

### Aufgabe 7: Skill und Belegprüfer anpassen

1. `.agents/skills/studyos-hefteintrag/scripts/validate-references.mjs`: `/Kap\.|Kapitel/i` ersetzen durch `/Kap\.|Kapitel|VL \d|Vertiefung|Gesetzestexte/i`. WR ist nach Vorlesungen gegliedert, Vertiefungsblätter haben keine Kapitelnummer.
2. `.agents/skills/studyos-hefteintrag/references/ablauf.md` am Ende ergänzen:

```md
## Heft mit wachsendem Quellenstand

`heftstand.js` ordnet jedes Topic als `enthalten`, `nachzutragen` oder `ohneHeft` ein und nennt fehlende Quellen unter `offen`. `npm run check:heft` meldet neue Topics und geänderte Quellenangaben.

Nach der Freigabe liegen `coverage.json`, `structure.md`, `figures.json` und `sources.json` unter `docs/heft/<moduleId>/`. Für einen Nachtrag nur neue Quellen und davon berührte Abschnitte bearbeiten. IDs, Abschnittsnummern und freigegebene Aussagen erhalten. Neue Aussagen im Abschreibmodus mit `<Nachtrag datum="TT.MM.JJJJ" />` beginnen, Korrekturen zusätzlich mit dem bisherigen Wert benennen. Kein Platzhalterabschnitt für Stoff ohne Quelle.
```

3. `.agents/skills/studyos-hefteintrag/references/gestaltung.md`, Abschnitt „Integration“, ergänzen:

```md
Gemeinsame Bausteine kommen aus `src/components/learning/notebook/HeftParts.jsx` und `Zeichnen.jsx`, Belege aus `heftReferences.js`. Eigene Figuren und Farbtöne liegen im Modulordner `heft/`. Abschnitts-IDs neuer Hefte tragen ein Modulpräfix.
```

**Prüfen:** Belegprüfer für QM erneut ausführen, Ergebnis wie in Aufgabe 4.

**Commit-Punkt:** `docs: beschreibe Hefteinträge mit wachsendem Quellenstand`

---

## Gemeinsamer Ablauf je Heft (Aufgaben A–H)

Dieser Ablauf gilt für IÖK, CFM und WR. Platzhalter: `<mod>` = Modul-ID, `<lauf>` = `tmp/hefteintrag/<mod>/<Datum>/`.

### A · Quellen und Kapitelanalyse

- Rolle: Codex-Worker mit `gpt-6.3-astra`. Lesen: Skill, `references/stoff.md`, `docs/*_SOURCE_MAP.md` des Moduls, Original-PDFs, Topics.
- Jede relevante Folie als Bild prüfen, nicht nur den extrahierten Text. PyMuPDF und PIL sind über `py -3.11` verfügbar.
- Ergebnis im Laufordner: `sources.json`, `figures.json`, `chapters/NN.md`, `coverage.json`, `structure.md`.
- Einstufung A/B/C/D nach `stoff.md`. Ziel sind 80–130 Pflichtkonzepte, keine Folienabschrift.
- **Fertig, wenn:** Jede Quellfolie einem Konzept, einer Zusammenführung oder einer begründeten Auslassung zugeordnet ist.

### B · Gerüst integrieren

Vier Dateien nach den Vorlagen im Modulabschnitt anlegen: `heftquellen.js`, `heftstand.js`, `heft/heft.css`, `hefteintrag.mdx`. Dann `index.js` anpassen. Die Quellenangaben für `enthalten` exakt aus den Metadaten ausgeben:

```sh
node -e "import('./src/modules/semester-5/<mod>/module.js').then(({module:m})=>console.log(JSON.stringify(Object.fromEntries(m.topics.map(t=>[t.id,t.source])),null,2)))"
```

`notebookSections` enthält nur Abschnitte, die im MDX existieren, in gleicher Reihenfolge. `id` muss das erste Attribut von `<section>` sein, sonst findet das Prüfskript den Abschnitt nicht.

### C · Abschnitte schreiben

- Rolle: Opus-Worker, derselbe für das ganze Heft. Der Skill nennt Opus 5.5, das QM-Heft entstand zuletzt mit Opus 5.6. Vor dem Start die verfügbare Kennung prüfen und in `stand.md` festhalten.
- **Ein Abschnitt je Durchgang:** Leitfrage → Darstellung → Text → Belege → Zeitbudget → Belegprüfer → Sichtprüfung.
- Zeitbudget schätzen: rund 25 Wörter pro Minute und 4 Minuten je Skizze, wie beim QM-Heft.
- Jede Definition, Formel, Zahl, Norm und Grafik trägt `cite('…')`. Eigene Schlüsse tragen `<Abgeleitet />`.
- Prüfungswichtiges nie nur in `NurLesen` setzen. Es fehlt sonst beim Abschreiben.

### D · Automatisch prüfen

```sh
node .agents/skills/studyos-hefteintrag/scripts/validate-references.mjs src/modules/semester-5/<mod>
node .agents/skills/studyos-hefteintrag/scripts/validate-coverage.mjs src/modules/semester-5/<mod> <lauf>/coverage.json
npm run check:heft
npm run lint
npm run build
```

Erwartet: alle Befehle mit Exitcode 0, keine Meldung „Fehlender Quellenbeleg“ oder „Unbekanntes Linkziel“, höchstens 390 Minuten.

### E · Browser prüfen

Vorschau neu starten, dann:

```sh
node tools/check-semester-5-browser.mjs C:/Users/david/AppData/Roaming/npm/node_modules/playwright/index.mjs http://127.0.0.1:5186 <lauf>/browser "<mod>?ansicht"
```

Erwartet: zwei Heft-Routen mit je `10 0` und `Auffällige Ansichten []`. Zusätzlich von Hand: jeder Sprung in der Heftnavigation, drei Beleglinks je Abschnitt, Druckvorschau A4, jede Figur bei 1440 px hell und 390 px dunkel.

### F · Unabhängige Prüfung

Frische Codex-Sitzung nach `references/pruefung.md`, zunächst ohne Kenntnis der Analysen. Sie löst die Prüfaufgaben des Modulabschnitts **nur mit dem Abschreibmodus**. Ergebnis: `<lauf>/codex-audit.md`.

### G · Eine Korrekturrunde und Schlussprüfung

Hermes bewertet die Befunde an den Quellen (`revision-plan.md`), derselbe Autor korrigiert einmal gebündelt (`revision-log.md`), D und E laufen erneut. Danach prüft ein frischer Opus und schreibt `opus-final-review.md`. Offene P0/P1 verhindern die Freigabe.

### H · Stand sichern

`coverage.json`, `structure.md`, `figures.json` und `sources.json` nach `docs/heft/<mod>/` kopieren und die Abdeckungsprüfung mit diesem Pfad wiederholen. David zur Freigabe vorlegen, dabei Abschreibzeit, bewusste Auslassungen und offene Quellen nennen.

**Commit-Punkt:** `feat: ergänze Hefteintrag <Modulname>`

---

## Phase 2 · Industrieökonomik (Pilot)

**Ordner:** `src/modules/semester-5/industrieoekonomik/`

### Vorlagen

`heftquellen.js`:

```js
import { buildReferences } from '../../../components/learning/notebook/heftReferences.js';
import { module } from './module.js';

// Die Foliennummern laufen über alle Teile durch: [erste Folie, Originalkapitel].
const chapters = [
  [1, 'Kap. 1'], [16, 'Kap. 2'], [44, 'Kap. 3'], [62, 'Kap. 4'], [87, 'Kap. 5'], [95, 'Kap. 6'], [107, 'Kap. 7'],
  [111, 'Kap. 8'], [128, 'Kap. 9'], [168, 'Kap. 10'], [185, 'Kap. 11'], [198, 'Kap. 12'], [224, 'Kap. 13'], [234, 'Kap. 14'],
];

// Neuer Vorlesungsteil: Nummer ergänzen, neue Kapitelanfänge oben eintragen.
const parts = [1, 2, 3, 4, 5, 6, 7, 8, 9];

// Schlüssel: t5-124 = Teil 5, Folie 124 · t5-a3 = Vertiefung 5, Aufgabe 3
export const references = buildReferences(module, Object.fromEntries(
  parts.map(n => [`ioek-teil-${n}`, { key: `t${n}`, label: `Teil ${n}`, chapters }]),
));
```

`heftstand.js` (Quellenangaben mit dem Befehl aus Aufgabe B einsetzen, hier gekürzt gezeigt):

```js
// Bei neuen Quellen: docs/heft/industrieoekonomik/ und den Ergänzungslauf im Skill beachten.
export const heftstand = {
  stand: '24.12.2026',
  // Topic-ID → im Heft verarbeitete Quellenangabe, wortgleich mit meta.source
  enthalten: {
    'ioek-teil-1': 'Industrieökonomik · WS 26/27 · Teil 1 · Folien 1–25, 27–29, 31–47 · Vertiefung Teil 1, S. 1',
    // ioek-teil-2 bis ioek-teil-9 ebenso
  },
  nachzutragen: [],
  ohneHeft: [],
  offen: [
    { was: 'Kapitel 14 e–g', grund: 'Rolle des Intermediärs und Effekte zweiseitiger Märkte, laut Gliederung Folie 4, Quelle fehlt' },
    { was: 'Kapitel 15 bis 17', grund: 'Forschung und Entwicklung, Wettbewerbsbeschränkungen, Wettbewerbspolitik, laut Gliederung Folie 5, Quelle fehlt' },
    { was: 'Vertiefung Teil 9 und Musterlösungen', grund: 'liegen nicht vor' },
    { was: 'Prüfungsform und Geltung von Kapitel 11', grund: 'in den Unterlagen nicht belegt' },
  ],
};
```

`index.js`:

```js
import { module } from './module.js';
import { topics } from './topics/index.js';
import { questions } from './questions.js';
import { exams } from './exams.js';
import Notebook from './hefteintrag.mdx';
import { heftstand } from './heftstand.js';

const notebookSections = [
  ['ioekh-rahmen', 'Markt und Marktformen'],
  ['ioekh-werkzeuge', 'Rechenwerkzeuge'],
  ['ioekh-konkurrenz', 'Vollkommene Konkurrenz'],
  ['ioekh-monopol', 'Monopol'],
  ['ioekh-preisdiskriminierung', 'Preisdiskriminierung'],
  ['ioekh-monopolistische-konkurrenz', 'Monopolistische Konkurrenz'],
  ['ioekh-cournot', 'Oligopol und Cournot'],
  ['ioekh-spieltheorie', 'Spieltheorie'],
  ['ioekh-differenzierung', 'Produktdifferenzierung'],
  ['ioekh-stackelberg', 'Stackelberg'],
  ['ioekh-bertrand', 'Bertrand und Preiskampf'],
  ['ioekh-vergleich', 'Marktformen im Vergleich'],
  ['ioekh-produktwettbewerb', 'Preispolitik und Marktzutritt'],
  ['ioekh-zweiseitige-maerkte', 'Zweiseitige Märkte'],
];

export const bundle = { module: { ...module, Notebook, notebookSections, heftstand }, topics, questions, exams };
```

`heft/heft.css` setzt nur Farbtöne und eigene Figuren, zum Beispiel:

```css
/* Farbtöne des IÖK-Hefts. Grundregeln: src/components/learning/notebook/heft.css */
.qmh-sec[id^='ioekh-'] { --ton: var(--color-module-pink); }
#ioekh-konkurrenz.qmh-sec, #ioekh-vergleich.qmh-sec { --ton: var(--color-module-teal); }
#ioekh-monopol.qmh-sec, #ioekh-preisdiskriminierung.qmh-sec { --ton: var(--color-module-orange); }
#ioekh-cournot.qmh-sec, #ioekh-stackelberg.qmh-sec { --ton: var(--color-module-blue); }
#ioekh-spieltheorie.qmh-sec, #ioekh-bertrand.qmh-sec { --ton: var(--color-module-purple); }
```

Anfang von `hefteintrag.mdx` und ein Musterabschnitt, der Tiefe und Belegdichte vorgibt (Werte an den Folien 115 und 122–126 geprüft):

```mdx
import { Abgeleitet, NurLesen, Zeitbudget } from '@/components/learning/notebook/NotebookParts.jsx'
import {
  HeftCite, Heftstand, PlatzLassen, Auftakt, Blatt, Tafel,
} from '@/components/learning/notebook/HeftParts.jsx'
import { references } from './heftquellen.js'
import { heftstand } from './heftstand.js'
import './heft/heft.css'

export const cite = key => <HeftCite {...references[key]} />

<section id="ioekh-cournot" className="qmh-sec">

<Auftakt>

## 7 · Wie viel produziert ein Oligopolist, wenn der andere mitentscheidet?

<Zeitbudget min={40} />

**Cournot:** Beide wählen gleichzeitig ihre **Menge**. Der Preis ergibt sich aus der Gesamtmenge. {cite('t5-111')}

</Auftakt>

### Rechenweg am Beispiel

**Gegeben:** a = 100 · b = 0,5 · GK = 20 für beide · keine Fixkosten. {cite('t5-124')}

<Blatt art="rechnung" marke="Rechenweg" kopf="Menge → Preis → Gewinn">

1. **Reaktionsfunktion** · $x_1=\dfrac{a-GK_1}{2b}-\dfrac{x_2}{2}$, für Unternehmen 2 entsprechend {cite('t5-115')}
2. **Einsetzen, Einzelmenge** · $x_i=\dfrac{1}{3}\cdot\dfrac{100-20}{0{,}5}=53{,}33$ {cite('t5-125')}
3. **Gesamtmenge** · $x=x_1+x_2=106{,}67$ {cite('t5-125')}
4. **Preis** · $p=\dfrac{100+20+20}{3}=46{,}67$ € {cite('t5-125')}
5. **Gewinn** · $\pi_i=1422{,}22$ €, zusammen $2844{,}44$ € {cite('t5-125')}

</Blatt>

<NurLesen title="Rundung im Skript">

Das Skript kürzt auf 53,3 und 106,6. Die Gewinne passen zu den ungekürzten Mengen. {cite('t5-125')}

</NurLesen>

</section>
```

Der erste Abschnitt `ioekh-rahmen` beginnt mit `<Heftstand stand={heftstand.stand} offen={heftstand.offen} />`. Der letzte endet mit:

```mdx
<PlatzLassen seiten={2} fuer="Rest von Kapitel 14, sobald die Folien vorliegen. Kapitel 15 bis 17 folgen danach als eigene Abschnitte." />
```

### Aufbau

Ohne belegte Prüfungsform richten sich die Leistungen nach den Vertiefungsaufgaben und Rechenbeispielen des Skripts. Die „Klausur“-Marken in den Topics sind redaktionell und **kein** Dozentenhinweis: Der Text der Folien enthält das Wort nicht.

| Nr. | Abschnitt | Quelle | Muss man ohne Nachschlagen können | Tragende Darstellung | min |
|---:|---|---|---|---|---:|
| 1 | `ioekh-rahmen` | F. 6–15 | Structure-Conduct-Performance erklären, vier Marktformen einordnen | Wirkungskette, Merkmalsmatrix | 15 |
| 2 | `ioekh-werkzeuge` | F. 16–43, `t1-a1`, `a2`, `a4`–`a7` | Ableiten und Maximum prüfen, Grenzprodukt und Skalenerträge trennen, Kostenkurven und PAF deuten | Kostenkurven, PAF mit Wirkung von a und b | 40 |
| 3 | `ioekh-konkurrenz` | F. 44–61, `t1-a3`, `a8`, `a9`, `t2-v` | p = GK begründen, Angebot, Gewinn/Verlust und Konsumentenrente zeichnen | Angebot-Nachfrage-Bild mit Rente | 25 |
| 4 | `ioekh-monopol` | F. 62–86, `t3-a1`–`a5` | GE herleiten, Menge → Preis → Gewinn, Renten und Wohlfahrtsverlust zuordnen | Monopolgrafik mit nummerierter Lesereihenfolge | 35 |
| 5 | `ioekh-preisdiskriminierung` | F. 87–94 | Drei Grade unterscheiden, Rentenverteilung beurteilen | Vergleich der Rentenflächen | 15 |
| 6 | `ioekh-monopolistische-konkurrenz` | F. 95–106, `t4-a1`–`a8` | Markteintritt bis zum Nullgewinn erklären | Zwei Zeitpunkte derselben Kurven | 20 |
| 7 | `ioekh-cournot` | F. 107–127, `t5-a1`–`a7` | Vier Oligopolmodelle zuordnen, Reaktionsfunktion herleiten und rechnen | Modellmatrix, Reaktionsdiagramm | 40 |
| 8 | `ioekh-spieltheorie` | F. 128–167, `t6-a1`–`a4` | Matrix lesen, dominante Strategie, beste Antwort und Nash finden | Lösungsverfahren in einer Auszahlungsmatrix | 25 |
| 9 | `ioekh-differenzierung` | F. 168–184, `t7-a1`–`a4` | Gamma deuten, Menge, Preis und Gewinn für γ = 0,5 berechnen | Gamma-Skala, Rechenblatt | 20 |
| 10 | `ioekh-stackelberg` | F. 185–197 | Rollen, Rückwärtsrechnung, 80/40 → p = 40 → 1600/800 | Zweistufiger Ablauf | 15 |
| 11 | `ioekh-bertrand` | F. 198–223, `t8-a1`–`a5` | Paradoxon, Preisreaktionen und drei Auswege erklären | Unterbietungstreppe, Reaktionskurven | 25 |
| 12 | `ioekh-vergleich` | F. 94, 106, 123, 126, 184, 193, 195, 196 | Mengen-, Preis- und Gewinnreihenfolge begründen | Eine Matrix mit durchgehendem Beispiel | 10 |
| 13 | `ioekh-produktwettbewerb` | F. 224–233 | Vier Preisstrategien, Lebenszyklus, Differenzierung, Marktzutritt | Entscheidungsmatrix, Lebenszykluskurve | 15 |
| 14 | `ioekh-zweiseitige-maerkte` | F. 234–239 | Intermediär, direkte und indirekte Netzwerkeffekte trennen | Zwei Gruppen um den Intermediär | 10 |
| | | | | **Summe** | **310** |

**Durchgehendes Beispiel:** a = 100, b = 0,5, GK = 20 verbindet Monopol, Konkurrenz, Cournot und Stackelberg. Für Abschnitt 12 belegte Gesamtwerte:

| | Konkurrenz | Stackelberg | Cournot | Monopol |
|---|---:|---:|---:|---:|
| Menge | 160 | 120 | 106,67 | 80 |
| Preis | 20 | 40 | 46,67 | 60 |
| Gewinn | 0 | 2400 | 2844,44 | 3200 |

**Besonders beachten**

- Folien 185–197 tragen den Stempel „nicht Bestandteil des Stoffes in der Vorlesung WS 25-26“. Das Skript selbst gilt für WS 26/27. Stackelberg bleibt deshalb ein eigener, kurzer Abschnitt. Der Hinweis „Relevanz ungeklärt, zuletzt abschreiben“ steht **auch im Abschreibmodus**.
- Foliennummer 200 gibt es zweimal: `t7-200` und `t8-200` sind verschiedene Folien.
- Bekannte Quellfehler sichtbar behandeln: „Für a=0“ (F. 76), Gewinnaussage ohne Fixkosten (F. 54–56), Klammerfehler (F. 215). Details in `docs/IOEK_TEIL_*_BUILD_NOTES.md`.
- Vertiefungsaufgaben haben keine Musterlösung. Eigene Lösungen als `<Abgeleitet />` kennzeichnen.

**Prüfaufgaben für Schritt F**

1. Monopol und Cournot mit a = 100, b = 0,5, GK = 20 vollständig rechnen, dann b auf 0,1 ändern und den Preis begründen.
2. Wohlfahrtsverlust im Monopol zeichnen und von der Umverteilung trennen.
3. In einer unbekannten 2×2-Matrix dominante Strategien und Nash-Gleichgewichte bestimmen.
4. Bertrand-Paradoxon und seine drei Auswege erklären.
5. Direkte und indirekte Netzwerkeffekte am Kreditkartenmarkt zuordnen.

**Haltepunkt:** Nach Schritt H gibt David das Pilotheft frei. Rückmeldungen zu Umfang, Bildsprache und Abschreibbarkeit in den Skill übernehmen, bevor Phase 3 beginnt.

---

## Phase 3a · Corporate Financial Management

**Ordner:** `src/modules/semester-5/corporate-financial-management/`

### Abweichungen von der IÖK-Vorlage

`heftquellen.js` (Foliennummern beginnen je PDF neu):

```js
import { buildReferences } from '../../../components/learning/notebook/heftReferences.js';
import { module } from './module.js';

const doc = (key, label, ...chapters) => ({ key, label, chapters });

// Schlüssel: k22-15 = Skript 2.2, Folie 15 · u21-5 = Übung 2.1, Folie 5
export const references = buildReferences(module, {
  'cfm-einfuehrung': doc('k1', 'Skript 1', [1, 'Kap. 1']),
  'cfm-finanzberichte-und-kennzahlen': doc('k21', 'Skript 2.1', [1, 'Kap. 2.1']),
  'cfm-finanzkennzahlen-uebung': doc('u21', 'Übung 2.1', [1, 'Kap. 2.1']),
  'cfm-shareholder-value-management': doc('k22', 'Skript 2.2', [1, 'Kap. 2.2'], [15, 'Kap. 2.3']),
  'cfm-shareholder-value-uebung': doc('u22', 'Übung 2.2', [1, 'Kap. 2.2']),
  'cfm-principal-agent-theorie': doc('k24', 'Skript 2.4', [1, 'Kap. 2.4']),
  'cfm-eigenkapitalfinanzierung': doc('k31', 'Skript 3.1', [1, 'Kap. 3–3.1']),
  'cfm-ipo': doc('k32', 'Skript 3.2', [1, 'Kap. 3.2']),
  'cfm-fremdkapital-grundlagen': doc('k42', 'Skript 4.2', [1, 'Kap. 4–4.2']),
  'cfm-langfristige-fremdfinanzierung': doc('k43', 'Skript 4.3', [1, 'Kap. 4.3']),
  'cfm-ratings': doc('k44', 'Skript 4.4', [1, 'Kap. 4.4']),
  'cfm-sonderformen-fremdfinanzierung': doc('k45', 'Skript 4.5', [1, 'Kap. 4.5']),
  'cfm-kapitalstrukturpolitik': doc('k51', 'Skript 5', [1, 'Kap. 5.1']),
  'cfm-ausschuettungspolitik': doc('k52', 'Skript 5', [37, 'Kap. 5.2']),
  'cfm-risikomanagement': doc('k6', 'Skript 6', [1, 'Kap. 6']),
});
```

`heftstand.js`: alle 15 Topics unter `enthalten`, dazu

```js
  offen: [
    { was: 'Formelsammlung', grund: 'laut Skript 1, Folie 5 vorhanden, Umfang unbekannt. Bis dahin sind alle Kernformeln zum Auswendiglernen enthalten' },
    { was: 'Übungen zu Kapitel 3 bis 6', grund: 'im Kurs bisher nicht gefunden' },
  ],
```

`index.js` wie bei IÖK, ohne `overviewId`, mit den IDs der Tabelle. Tonregel: `.qmh-sec[id^='cfmh-'] { --ton: var(--color-module-green); }`.

### Aufbau

| Nr. | Abschnitt | Quelle | Muss man ohne Nachschlagen können | Tragende Darstellung | min |
|---:|---|---|---|---|---:|
| 1 | `cfmh-ziele` | `k1` 10–13, `k22` 1–9 | Finanzierung/Investition, Zielkonflikte, Shareholder/Stakeholder | Bilanz als zwei Blickrichtungen, Zieldreieck | 15 |
| 2 | `cfmh-abschluss` | `k21` 1–28 | Bilanz, GuV und Cashflow verbinden, Buch- und Marktwert trennen | Weg vom Gewinn zum Zahlungsmittelbestand | 30 |
| 3 | `cfmh-kennzahlen` | `k1` 14–16, `k21` 29–44, `u21` | Kennzahl wählen, rechnen und deuten | Formeltafel mit Bezugsgröße, Global-Rechenblatt | 30 |
| 4 | `cfmh-bewertung` | `k22` 10–14, `u22` | FCF → Fortführungswert → Unternehmens- → Aktienwert | Rechenstrahl Kenneth Cole | 30 |
| 5 | `cfmh-capm` | `k22` 15–34 | Risikoarten, Beta, CAPM und WACC | Risikozerlegung, Formelkette | 25 |
| 6 | `cfmh-agency` | `k24`, `k21` 45–47 | Hidden Information/Action, Gegenmaßnahmen, Governance | Zeitachse vor/nach Vertragsschluss | 20 |
| 7 | `cfmh-eigenkapital` | `k31` | PE/VC/Business Angels, Prozess, J-Curve, IRR, DPI/RVPI/TVPI | Phasenleiste, J-Curve | 25 |
| 8 | `cfmh-ipo` | `k32` | Motive, Kosten, Bookbuilding, Greenshoe, Bezugsrecht rechnen | Ablauf und Bezugsrechtsrechnung | 20 |
| 9 | `cfmh-kredit` | `k42`, `k44` 1–7 | Rating, Sicherheiten, Covenants, Lieferantenkredit rechnen | Sicherheitenmatrix mit zwei Achsen | 35 |
| 10 | `cfmh-anleihen` | `k43` | Darlehen/Schuldschein/Anleihe, Effektivzins | Vergleichsmatrix, Zahlungsstrahl | 20 |
| 11 | `cfmh-ratings` | `k44` 8–23 | Marktimplizite Ratings, Merton-Kernaussage, CDS | CDS-Zahlungsströme | 20 |
| 12 | `cfmh-sonderformen` | `k45` | Mezzanine, Leasing, Factoring, ABS, Subprime-Ablauf | Bilanzfolge Holzmüller, ABS-Wasserfall | 30 |
| 13 | `cfmh-kapitalstruktur` | `k51` | MM, Steuervorteil, Trade-Off, Pecking Order | Wertkurve mit D*, Theorienvergleich | 30 |
| 14 | `cfmh-ausschuettung` | `k52` | Dividende/Rückkauf, drei Theorien, Glättung | Entscheidungsweg für freie Cashflows | 15 |
| 15 | `cfmh-risiko` | `k6` | Risikobegriff, Prozess, Hedge-Arten, Vor- und Nachteile | Regelkreis, Hedge-Entscheidung | 15 |
| | | | | **Summe** | **360** |

**Besonders beachten**

- Skript 4.4, Folie 11 bezeichnet nur die Merton-Zusammenfassung als prüfungsrelevant. Sie ist Stufe A, die Folien 12–15 sind höchstens `NurLesen`.
- Rating und Covenants kommen in 4.2 und 4.4 vor. Einmal in Abschnitt 9 erklären, in Abschnitt 11 nur verweisen.
- Bekannte Quellwidersprüche: ROE auf Folie 40, abweichende Kennzahlendefinitionen auf 21/33/40 und 41/42/44 (Skript 2.1), DCF-Gesamtformel auf Folie 13 und SML/CML auf Folie 20 (Skript 2.2), Eigenkapitalkosten auf Folie 13 (Skript 5). Im Abschreibmodus steht nur die geklärte Fassung mit kurzer Warnung.
- Historische Markt-, Steuer- und Rechtsangaben mit Quellenstand versehen, nicht als aktuell ausgeben.
- Zu jeder Formel gehören Variablen, Einheit, Voraussetzung und ein Satz zur Deutung.

**Prüfaufgaben für Schritt F:** die vier Trainings in `exams.js`, vor allem Global, Kenneth Cole, Holzwurm (Lieferantenkredit), Holzmüller (Factoring), MM-Projekt und JSA. Zusätzlich 20 Single-Choice-Fragen quer aus `questions.js`.

---

## Phase 3b · Wirtschaftsrecht

**Ordner:** `src/modules/semester-5/wirtschaftsrecht/`

### Abweichungen von der IÖK-Vorlage

`heftquellen.js`:

```js
import { buildReferences } from '../../../components/learning/notebook/heftReferences.js';
import { module } from './module.js';

// Neue Vorlesung: Topic-ID am Ende ergänzen. Die Position ergibt die VL-Nummer.
const lectures = [
  'wr-kaufleute', 'wr-handelsregister', 'wr-firmenrecht', 'wr-prokura-und-handlungsvollmacht', 'wr-handelsvertreter',
  'wr-handelsgeschaefte-und-handelskauf', 'wr-personengesellschaften', 'wr-gmbh', 'wr-verein-ag-und-se',
];

// Schlüssel: vl4-22 = Vorlesung 4, Folie 22 · g-313 = Gesetzessammlung, Seite 313
export const references = buildReferences(module, {
  ...Object.fromEntries(lectures.map((id, i) => [id, { key: `vl${i + 1}`, label: `VL ${i + 1}` }])),
  'wr-gesetzestexte-und-definitionen': { key: 'g', label: 'Gesetzestexte', unit: 'S.' },
});
```

`heftstand.js`: neun Vorlesungen unter `enthalten`, dazu

```js
  ohneHeft: ['wr-gesamtansicht', 'wr-gesetzestexte-und-definitionen'],
  offen: [
    { was: 'Vorlesung 10', grund: 'Rechnungslegung und Besteuerung, angekündigt in VL 9, Folie 58, Quelle fehlt' },
    { was: 'Gesetzestexte zu Vorlesung 9', grund: 'Sammlung reicht bis Vorlesung 8, Normen nur nach den Folien' },
    { was: 'Prüfungsform und Hilfsmittel', grund: 'in den Unterlagen nicht belegt' },
  ],
```

`index.js` wie bei IÖK, zusätzlich `overviewId: 'wr-gesamtansicht'` im Modulobjekt. Tonregel: `.qmh-sec[id^='wrh-'] { --ton: var(--color-module-orange); }`.

### Aufbau

| Nr. | Abschnitt | Quelle | Muss man ohne Nachschlagen können | Tragende Darstellung | min |
|---:|---|---|---|---|---:|
| 1 | `wrh-falltechnik` | Fälle VL 1–9 | Frage → Norm → Voraussetzungen → Fall → Ergebnis | Ausgefülltes Antwortgerüst | 10 |
| 2 | `wrh-kaufmann` | VL 1 | §§ 1–6 HGB mit Wirkung der Eintragung zuordnen | Entscheidungsbaum Kaufmannsarten | 30 |
| 3 | `wrh-register` | VL 2 | § 15 Abs. 1–3 HGB unterscheiden | Drei Fälle: schweigt, richtig, falsch | 25 |
| 4 | `wrh-firma` | VL 3 | Firmenname prüfen, Haftung nach § 25 HGB | Prüfliste, Haftungsweiche | 30 |
| 5 | `wrh-vertretung` | VL 4 | Prokura und Handlungsvollmacht, Können und Dürfen | Umfangsmatrix mit Grundstücksgeschäften | 35 |
| 6 | `wrh-handelsvertreter` | VL 5 | Status, Provision, Kündigung, Ausgleich, Wettbewerb | Zeitstrahl Vertragsbeginn bis Nachlauf | 30 |
| 7 | `wrh-handelsgeschaefte` | VL 6 | Schweigen, Bürgschaft, Abtretung, Fixkauf, Rüge | BGB/HGB-Vergleich, Rügeablauf | 40 |
| 8 | `wrh-personengesellschaften` | VL 7 | GbR, OHG, KG, GmbH & Co. KG, stille Gesellschaft | Haftungsbild, Rechnung Haftsumme | 40 |
| 9 | `wrh-gmbh` | VL 8 | Gründungsphasen, Kapital, Organe, Krise | Phasenleiste mit Haftung | 40 |
| 10 | `wrh-verein-ag-se` | VL 9 | Organe, Beschlüsse, Haftung, SE-Systeme | Organdreieck AG, SE-Gegenüberstellung | 40 |
| 11 | `wrh-vergleich` | VL 7–9 | Rechtsform nach Entstehung, Vertretung, Haftung, Kapital wählen | Eine Rechtsformmatrix | 15 |
| | | | | **Summe** | **335** |

Abschnitt 11 endet mit:

```mdx
<PlatzLassen seiten={4} fuer="Vorlesung 10: Rechnungslegung und Besteuerung der Gesellschaften" />
```

**Besonders beachten**

- Jede Regel besteht aus **Norm, Voraussetzung, Rechtsfolge und wichtigster Ausnahme**. Eine Paragrafenliste allein genügt nicht.
- Weil die Hilfsmittel unbekannt sind, darf das Heft nicht voraussetzen, dass man Gesetzestexte nachschlagen kann. Wörtlich nur kurze Schlüsselbegriffe aufnehmen.
- Annas Fälle als kurze Anwendung nutzen, nicht nacherzählen.
- Quellenhinweise zu § 31a BGB, § 33 BGB und § 67 AktG aus `docs/WR_SOURCE_MAP.md` und `docs/WR_VL9_CLAUDE_REVIEW.md` übernehmen. Folienstand und dokumentierten Abgleich vom 11.12.2026 trennen. Keine weitere Rechtsaktualisierung ohne Auftrag.
- VL 10 führt nach Folie 58 die Ergebnisverwendung aus Station 11 fort. Diese Stelle in Abschnitt 10 so gliedern, dass der Verweis später ergänzt werden kann.

**Prüfaufgaben für Schritt F:** Trainingsklausuren A und B aus `exams.js` (je zehn Aufgaben) allein mit dem Abschreibmodus lösen. Jede Aufgabe muss Norm, Subsumtion und Ergebnis erlauben. Zusätzlich `npm run check:wirtschaftsrecht` ausführen.

---

## Phase 4 · Gemeinsamer Abschluss

Die Modulautoren ändern nur ihren Modulordner. **Ein Integrator** bearbeitet danach die gemeinsamen Dateien.

1. `CONTENT_INDEX.md`: in den Zeilen der drei Module „eigener Hefteintrag ohne Fortschritts-ID, Stand TT.MM.JJJJ“ ergänzen.
2. `docs/IOEK_SOURCE_MAP.md`, `docs/WR_SOURCE_MAP.md`, `docs/CFM_SOURCE_MAP.md`: je ein kurzer Abschnitt „Hefteintrag“ mit Verweis auf `docs/heft/<mod>/`.
3. `TASK_LOG.md`: ein Eintrag mit Änderungen, Prüfungen und offenen Quellen.
4. Gesamtprüfung:

```sh
npm run check:heft
npm run check:wirtschaftsrecht
node tools/check-semester-5.mjs --compare tmp/heft-baseline.json
npm run lint
npm run build
node tools/check-semester-5-browser.mjs C:/Users/david/AppData/Roaming/npm/node_modules/playwright/index.mjs http://127.0.0.1:5186 tmp/heft-final "ansicht=hefteintrag"
git diff --check
```

Erwartet: Exitcode 0, acht Heft-Routen (vier Hefte, zwei Modi) ohne Auffälligkeiten, keine veränderten Fragen, Prüfungen oder Topic-Anker, keine PDFs in `dist`.

5. Größe von `dist/assets/index-*.js` mit dem Ausgangswert vergleichen (3.130.694 Byte beim Planen). Wächst die Datei um mehr als 500 KB, das Nachladen der Hefte als eigene Aufgabe vorschlagen, nicht nebenbei umbauen.

---

## Phase 5 · Ergänzungslauf bei neuen Quellen

| Auslöser | Vorgehen |
|---|---|
| **Neue Vorlesung** (IÖK Teil 10, WR VL 10) | Topic bauen. `check:heft` meldet es als nicht eingeordnet. Sofort ergänzen oder unter `nachzutragen` eintragen. |
| **Vorhandenes Skript erweitert** | Topic und `meta.source` aktualisieren. `check:heft` meldet den geänderten Quellenstand. Nur betroffene Konzepte neu prüfen. |
| **Neue Übung oder Musterlösung** | Prüfen, ob das Heft zum Lösen reicht. Nur fehlende Schritte ergänzen. |
| **Prüfungsform, Hilfsmittel oder Formelsammlung bekannt** | A/B/C-Einstufung in `coverage.json` neu bewerten. Keine neue Kapitelanalyse. |
| **Stoff ausgeschlossen** (z. B. Stackelberg) | Abschnitt behalten, in beiden Modi als „nicht prüfungsrelevant laut …“ kennzeichnen und Zeitbudget auf 0 setzen. Nummern bleiben. |

### Wohin mit neuem Stoff

| Quelle | Stelle im Heft |
|---|---|
| IÖK Kap. 14 e–g | Bestehender Abschnitt `ioekh-zweiseitige-maerkte` |
| IÖK Kap. 15 | Neuer Abschnitt 15 `ioekh-innovation` |
| IÖK Kap. 16 | Neuer Abschnitt 16 `ioekh-wettbewerbsbeschraenkungen` |
| IÖK Kap. 17 | Neuer Abschnitt 17 `ioekh-wettbewerbspolitik` |
| WR VL 10 | Neuer Abschnitt 12 `wrh-rechnungslegung-steuern`, Rechtsformmatrix bei Bedarf um eine Zeile ergänzen |
| CFM Formelsammlung oder Übungen | In den vorhandenen Fachabschnitt, kein Sammelanhang |

Diese IDs sind Vorschläge und werden erst angelegt, wenn die Quelle vorliegt.

### Schritte je Nachtrag

1. Neues Topic bauen, registrieren und prüfen. `heftquellen.js` ergänzen: IÖK Teilnummer und Kapitelanfang, WR Topic-ID, CFM `doc`-Zeile.
2. `docs/heft/<mod>/` als Ausgangsstand in einen neuen Laufordner kopieren. Kapitelanalyse **nur für die neue Quelle** schreiben und in `coverage.json` ergänzen.
3. Berührte frühere Abschnitte suchen: gleiche Begriffe, Vergleichstabelle, angekündigte Fortsetzung.
4. Stoff einfügen. Neue Aussagen beginnen mit `<Nachtrag datum="TT.MM.JJJJ" />`. Bei Korrekturen steht zusätzlich „bisher: …“, damit die Stelle im Papierheft auffindbar ist.
5. `notebookSections`, `heftstand.js` (`stand`, `enthalten`, `offen`), Zeitbudget und `<PlatzLassen>` aktualisieren.
6. Schritte D und E für das Modul. Unabhängige Prüfung auf neue und berührte Abschnitte begrenzen, danach Schritt H.
7. Übersteigt die Summe 390 Minuten, zuerst Wiederholungen und Nebenstoff **im neuen Teil** kürzen. Freigegebenen Stoff nur nach Rückfrage entfernen.

**Probe der Erweiterbarkeit (einmal nach dem Piloten):** In `heftstand.js` testweise `ioek-teil-9` aus `enthalten` entfernen. `npm run check:heft` muss mit `ioek-teil-9 · im Heftstand nicht eingeordnet` abbrechen. Danach nach `nachzutragen` verschieben: Die Prüfung läuft durch und meldet `Heft-Nachtrag offen`. Anschließend den ursprünglichen Stand wiederherstellen.

---

## 4. Dateien im Überblick

| Bereich | Dateien |
|---|---|
| Neu, gemeinsam | `src/components/learning/notebook/{HeftParts.jsx,Zeichnen.jsx,heft.css,heftReferences.js}`, `tools/heft-stand.mjs`, zwei Testdateien |
| Neu, je Modul | `hefteintrag.mdx`, `heftquellen.js`, `heftstand.js`, `heft/heft.css`, `heft/Figuren*.jsx`, `docs/heft/<mod>/*` |
| Geändert | drei `index.js`, `src/pages/Module.jsx`, QM-`heft/*` und QM-`hefteintrag.mdx` (nur Importe), zwei Prüfskripte, `package.json`, Skill, Index- und Quellendokumente |
| **Nicht ändern** | Topics, Fragen, Prüfungen, `module.js`, Fortschrittsdaten, Semester 4 |

## 5. Abnahme je Heft

- [ ] Alle vorliegenden Quellen eingeordnet, alle Lücken unter `offen` genannt
- [ ] Prüfaufgaben allein mit dem Abschreibmodus lösbar
- [ ] Jede A/B-Aussage belegt oder als abgeleitet gekennzeichnet
- [ ] Zeitbudget höchstens 390 Minuten, Summe der Abschnitte stimmt mit der Gesamtangabe überein
- [ ] Desktop und Mobil, hell und dunkel, beide Modi und Druck geprüft
- [ ] Unabhängige Prüfung ohne offene P0/P1
- [ ] Analysen unter `docs/heft/<mod>/` gesichert
- [ ] Freigabe durch David

## 6. Risiken

| Risiko | Gegenmaßnahme |
|---|---|
| Zentralisierung verändert das QM-Heft | Vorher-nachher-Aufnahmen, gleiche Prüfwerte, CSS-Reihenfolge beibehalten |
| Hefte werden zu gekürzten Topics statt Lernheften | Auswahl von der Prüfungsleistung aus, Lösungstest im Abschreibmodus |
| Belege zeigen auf den richtigen Abschnitt, aber die falsche Folie | Das Skript prüft nur, ob das Ziel existiert. In Schritt F jede Formel und Zahl am PDF kontrollieren |
| Neue Vorlesung ändert eine frühere Aussage | Schritt 3 im Ergänzungslauf und „bisher: …“ |
| Unbekannte Prüfungsform (IÖK, WR) | Annahme sichtbar nennen, Einstufung später ohne Neubau ändern |
| Parallele Worker ändern gemeinsame Dateien | Erst Phase 1 abschließen, danach nur eigene Modulordner, ein Integrator |

## 7. Offene Fragen an David

Keine davon blockiert Phase 1.

1. Gibt es Prüfungstermine, die eine andere Reihenfolge als IÖK → CFM und WR nahelegen?
2. Ist Kapitel 11 (Stackelberg) in diesem Semester Stoff?
3. Sind in Wirtschaftsrecht Gesetzestexte erlaubt? Was steht in der CFM-Formelsammlung?
4. Sollen freigegebene Zwischenstände committet werden, je Phase oder gesammelt?
