# Multidimensional Leadership · Integrationsbericht Topics 05–09

Stand: 13.12.2026 · Integrator (Claude), übernommen nach abgebrochenem Codex-Lauf.
Prüfung: 18.12.2026.

## Ausgangslage und Übernahme

Der Codex-Worker hatte Registrierung (`module.js`, `topics/index.js`), Modulbeschreibung,
Quellenliste, Prüfungsmetadaten und `tools/check-ml-module.mjs` bereits angepasst.
Alles wurde nachgeprüft: Imports/relative Pfade korrekt, `meta.id` = Dateislug =
Topic-ID in `module.js` für alle neun Topics, Section-IDs = MDX-Anker (Reihenfolge
identisch, global eindeutig), PDF-Seitenzahlen der 14 Quelleneinträge per PyMuPDF
bestätigt. Übernommen; der Modulcheck schlug nur noch an den drei offenen
COMPONENT-GAP-Markern fehl.

## Geänderte Dateien (dieser Lauf, inkl. geprüfter Codex-Vorarbeit)

- `src/modules/semester-5/multidimensional-leadership/module.js` – Topics 05–09, Beschreibung, `examDate`, `assessment`, 14 Quellen (Codex, geprüft)
- `src/modules/semester-5/multidimensional-leadership/topics/index.js` – Topics 05–09 (Codex, geprüft)
- `topics/06-ml-berichtswesen-und-entscheidungsinformation.mdx` – Praxis-Abb. 8/9 (Gaps)
- `topics/07-ml-operative-planung-und-budgetierung.mdx` – Abb. 11-19 (Gap)
- `topics/09-ml-budgetverfahren-forecasts-und-kontrollanalysen.mdx` – ein Mermaid-Diagramm `minWidth="content"` (Schrift mobil 6,5 px → scrollt)
- `src/components/learning/visuals/DataChartImpl.jsx` – opt-in `series[].labelKey`, `series[].markerKey`
- `docs/TOPIC_BUILD_SPEC.md` – API-Zeile zu Range-Bars/`labelKey`/`markerKey`
- `tools/check-ml-module.mjs` – 4 → 9 Topics, 2 → 14 Quellen, Topic 04 mit 10 Sections, Reihenfolgeabgleich module.js (Codex, geprüft)
- `tools/check-ml-browser.mjs` – Topiclink-/Quellenzahl aus Moduldaten statt fest 4/2; Warten auf letzten Topiclink vor dem Zählen
- `docs/ML_SOURCE_MAP.md`, `docs/ML_QA.md`, `docs/ML_T06_BUILD_NOTES.md`, `docs/ML_T07_BUILD_NOTES.md`, `CONTENT_INDEX.md`, `TASK_LOG.md`, dieser Bericht
- `output/playwright/multidimensional-leadership/` – vom Browsercheck neu erzeugte Nachweise (überschreibt die alten Captures)

Nicht angefasst: `questions.js`, `exams.js`, Builder-Inhalte fachlich, andere Module.

## Prüfungsmetadaten (Teil 2)

`assessment` und `ML_SOURCE_MAP.md` führen den Stand 01.12.2026 (Gesamtprüfung 3 S.,
Case-Teaser 2 S.): 50 Punkte schriftlich, 30 Min Einlesen (Papierfassung) + 60 Min
Bearbeitung eines von drei Szenarien A–C, handschriftliche Abgabe vor Ort, KI erlaubt,
aber offenzulegen und zu reflektieren, Bewertung Analyse/Entscheidung/Werte/Controlling/KI-Reflexion,
Moodle-Veröffentlichung 18.12.2026 um 13:00 Uhr, Anmeldung „Ich nehme teil“ als Voraussetzung.
**Sichtbarer Widerspruch** zum Stand 16.10.2026 (60 Punkte, 2–max. 3 Seiten) als Tabelle
in der Quellenkarte, außerdem Papier vs. Moodle und „Mitte des Semesters“ vs. 18.12.
Inventar ohne Topic: KV-Mini-Case (5 S.), TA-Teamarbeiten (6 S.), EM-Test-Handout (40 S.).
Lit1.pdf (25 S., Scan) bleibt ungebaut, OCR nötig.

## COMPONENT-GAPs (Teil 3, Leiter Spec §2.0 Step 2b)

| Gap | Stufe | Lösung |
| --- | --- | --- |
| ML_T06_POST_BARS (Praxis-Abb. 8) | 1 · bestehende Komponenten | Baum bleibt `Diagram` mit allen Werten/Operatoren; zwei horizontale `DataChart`s zeigen die Balken (2012 + Δ VJ) in Baumreihenfolge, getrennt nach Mio. CHF und %/PP. Eingebettete/gefaltete Balken = Layout ohne Zusatzinformation, im Callout benannt. |
| ML_T06_REPORT_PANELS (Praxis-Abb. 9) | 2 · `series[].labelKey` | Jahrespanel jetzt Range-Bar-Wasserfall: fünf Aufwandspositionen hängen wie in der Quelle (2009: 857 → 272, 2010: 1069 → 234; aus gedruckten Werten berechnet, als abgeleitet gekennzeichnet), Beschriftung = gedruckter Betrag. ΔVJ-/ΔVJ-%-Panels unverändert mit gleicher Zeilenfolge. |
| ML-T07-11-19-range-median | 2 · `series[].markerKey` | Je Zeitanteil-Band ein Medianstrich mit gedrucktem Wert (90/10/95/5/60/40), wie im Original. |

Die Erweiterung nutzt nur Tokens (`--color-text-primary`), greift ausschließlich bei
gesetzter Option; ohne `labelKey`/`markerKey` rendert jeder Bar identisch wie zuvor
(`LabelList dataKey={s.labelKey ?? s.key}`, `shape` nur bei `markerKey`). Kein anderes
Modul nutzt die Optionen.

## QA (Teil 5)

- `node tools/check-ml-module.mjs`: **PASS** – 9 Topics, 68 Sections, 143 Palettenvisuals, 14 Quellen, 0 PDF-Downloads.
- `npm run lint`: **0 Fehler**, 4 bestehende Warnungen.
- `npm run build`: **erfolgreich**, Assetcheck PASS (bekannte Chunk-/Plugin-Timing-Hinweise).
- Browser (Vite-Dev, Chrome headless via globalem Playwright 1.60, reduzierte Bewegung):
  **18/18 Routen PASS** (9 Topics × 1440 px hell / 390 px dunkel), 136 Sections, 366 Figuren
  erfasst, 0 Konsolen-/Laufzeit-/Mermaidfehler, kein Seitenoverflow, keine abgeschnittenen
  Texte, Mermaid-Schrift ≥ 12 px, TOC-Sprung zur letzten Section in jedem Topic, Modulseite
  mit 9 Topiclinks und 14 Quellen, keine PDF-Links. Klicknavigation 04 → 09 und zurück ohne Fehler.
- Behobene Befunde: T09-Mermaid mobil 6,5 px (→ `minWidth="content"`); Browserskript mit
  festen Zahlen 4/2 und Timing beim Linkzählen.
- Die drei umgebauten Abbildungen in beiden Ansichten einzeln gegen PDF S. 247, 248, 321 gesichtet.

## Offene Risiken

- Praxis-Abb. 8/9 sind inhaltlich vollständig, aber kein 1:1-Layout (keine in Knoten
  eingebetteten Balken, Panels untereinander statt nebeneinander, keine Summenlinien).
- `ML_T06_BUILD_NOTES.md`/`ML_T06_INVENTORY.md` enthalten vom Builder „?“ statt Umlauten
  (Kodierungsfehler beim Schreiben); fachlich lesbar, nicht korrigiert.
- Browserprüfung ohne physisches Gerät; der Bedeutungsabgleich aller übrigen ~140 Builder-Visuals
  stützt sich auf die Builder-Notes, nicht auf eine erneute Einzelsichtung.
- Prüfungsorganisation (Papier vs. Moodle, Seitenumfang) widersprüchlich – Rückfrage beim Dozenten;
  Moodle-Anmeldung „Ich nehme teil“ war laut Moodle-Bericht am 13.12. noch nicht gespeichert.
- `questions.js`/`exams.js` für Topics 05–09 fehlen noch (geplanter Folgeschritt).
- Ein früher Browserlauf brach einmal mit einem Element-Screenshot-Timeout in Topic 03 ab (nicht reproduzierbar).
