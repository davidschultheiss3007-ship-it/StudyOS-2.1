# Multidimensional Leadership · Topic 12 Mündliche Prüfung · Build Notes

Stand: 13.12.2026 · Claude-Worker (Punkt 5). Topic `ml-muendliche-pruefung`,
Dateien `topics/12-ml-muendliche-pruefung.{js,mdx}`. Planungsdokument für den Nutzer:
`docs/ML_MUENDLICHE_PRUEFUNG.md`.

## Quellen (vollständig gelesen)

| Datei | Seiten | Nutzung |
| --- | --- | --- |
| `Prüfungsleistung-Leadership-HDBW-München-WS2026-2027.pdf` (Stand 16.10.2026) | 5 (Deckblatt, S 1–4) | Format, Termine, Pflichtbestandteile, Cluster, Hinweise zur Themenwahl; alle Seiten als Bild gesichtet |
| `@1-NEU-HDBW-PL-Gesamtprüfung-Erläuterung-12-2026.pdf` (Stand 01.12.2026) | 3 | 50 Punkte, Bewertungskriterien, Kompetenzmodell, KI-Regel, Leitmotive |
| `@1-NEU-HDBW-PL-Schriftliche-Prüfung-Erläuterung-12-2026.pdf` | 2 | Case-Teaser (S. 1) und Antwortstruktur (S. 2) für den Praxistransfer |
| `TA-Teamarbeiten-Leadership-HDBW-München-WS2026-2027.pdf` | 6 | Nur als Quelle für Cluster 3 benannt (Teamarbeiten I–IV, 4er-Gruppen); keine Vorgaben zur Präsentation |
| `EM-Test-Handout-Fragebogen-MotivationsArbeitsstil-…pdf` | 40 | Nur als Quelle erfasst (kein Topic): Motivationsstil mit 8 Richtungen (S. 2–19), Arbeitsstil mit 8 Typen (S. 21–40); Nutzung als Selbstreflexions-/Umfragebaustein für Cluster 2 (bzw. 1) vorgeschlagen |
| `output/moodle-ml-report.md` | §3, §6.4–6.6, §7 | Fehlende Themenliste, fehlendes Handout zur mündlichen Prüfung, ungelesene Mitteilungen, Zoom-Raum |

## Abbildungsinventar

| Quelle | Abbildung | Weg | Umsetzung |
| --- | --- | --- | --- |
| PL S 1 (PDF-Seite 2) | 3D-Kreisdiagramm „Co 50% / Le 50%“ | A | `DataChart type="pie"` mit gedruckten Werten und Original-Kürzeln; 3D-Optik weggelassen (kosmetisch). Kürzel in der Quelle nicht ausgeschrieben, im Callout benannt |
| PL S 1 | roter Stempel „Planung zu beiden Prüfungsleistungen in der nächsten Vorlesung!“ | Text | wörtlich im Callout |
| PL Deckblatt, Logos (Human Factors, HDBW) | Deko | D | weggelassen |
| PL S 2–4, GP S. 1–3 | Text, Tabellen | B/Text | Kompetenzmodell als `DataTable`, Pflichtangaben als Cards |

## Bauentscheidungen

- 8 Sections: Format, Cluster, Bewertung, Phasenplan, Checklisten, Rollen, Praxistransfer, offene Punkte.
  Visuals wechseln (KpiGrid/Pie → DataTable → CompareCard/DataTable → Timeline/DataTable → Columns → CompareCard → Diagram/DataTable → DataTable).
- **Belegt vs. Vorschlag** strikt getrennt: Cluster-Namen, Formatangaben, Kriterien, Termine sind Quellzitate;
  Cluster→Topic-Zuordnung, Phasenplan (T-minus), Checklisten, Rollen, Transferfragen und Diagramm sind jeweils
  als Arbeitshilfe/Vorschlag gekennzeichnet. Keine Gewichtung, kein Raster, keine Einzelthemen erfunden;
  fehlende Angaben stehen als „nicht angegeben“.
- Kalenderdaten der T-minus-Schritte und die Wochentage (Freitage) sind abgeleitet und so beschriftet.
- Quellfehler sichtbar: Fußzeilen WS 2025/2026; S 4 „müssen zu Leadership und Case haben“ (Bezugswort fehlt);
  GP „Ende des Semesters“ ohne Datum; Verweis auf Handouts zur Durchführung (mündlich nicht in Moodle).
- Keine Quiz-/Selbsttest-Elemente in MDX; keine neuen Komponenten, Farben nur über Tokens
  (`--color-module-blue`, `--color-module-pink` für die Kreissegmente).
- H2 „Präsentations&shy;prüfung“ mit weichem Trennzeichen, weil Chrome ohne Trennwörterbuch mobil „…prüfun/g“ brach.

## Registrierung

`module.js` (Import + Eintrag `oralExam` als letzter Topic) und `topics/index.js` (Import meta + MDX, `{ ...oralExam, Content: OralExam }`).
Beim parallelen Edit hatte ein anderer Worker gleichzeitig Topic 11 eingetragen; die Reihenfolge wurde
auf 09 → 10 → 11 → 12 korrigiert, die Einträge der anderen blieben erhalten. `tools/check-ml-module.mjs`
hatte bereits ein anderer Worker auf `>= 9` Topics umgestellt; keine Änderung durch mich.
`questions.js`, `exams.js`, `sources` in `module.js` unverändert (alle genutzten PDFs sind dort bereits inventarisiert).

## QA

- `node tools/check-ml-module.mjs`: **PASS** – 12 Topics, 90 Sections, 170 Palettenvisuals, 14 Quellen, 0 PDF-Downloads.
- `npm run lint`: 0 Fehler, 4 bestehende Warnungen. `npm run build`: erfolgreich.
- Browser (Vite-Dev, Playwright, Kopie von `tools/check-ml-browser.mjs`, nur Topic 12, Captures im Scratchpad statt
  `output/playwright/`): 1440 px hell und 390 px dunkel **ohne Fehler** – kein Seitenoverflow, 0 Konsolenfehler,
  0 abgeschnittene Texte, keine Mermaid-Beschriftung unter 12 px, 8 Sections, 7 Figuren, TOC-Sprung zur letzten Section.
  Befund im ersten Lauf: LR-Flowchart mit 2 px Schrift → auf einspaltiges TD-Layout umgebaut, danach PASS.
  Die 4-spaltige Phasenplan-Tabelle scrollt mobil innerhalb der Tabelle (kein Seitenoverflow).

## Abschlussbericht

Topic 12 bereitet die mündliche Prüfung vor: Format (2er-Gruppen, 20 + 10 Min., Handout 3–5 S., mind. zwei Medien,
Fachkonferenz, Literatur, Praxistransfer, Termine 08./15./22.01.2027, Themenvergabe, Beteiligung an anderen
Präsentationen), Cluster 1–4 mit Verweisen auf Topics 01–09 und Quellen, Bewertung (50 Punkte, fünf Kriterien ohne
Gewichtung) samt Kompetenzmodell, Phasenplan rückwärts je Termin, Checklisten Handout/Medien/Q&A, Rollenvorschlag,
Brücke zum Live-Case und offene Punkte. `docs/ML_MUENDLICHE_PRUEFUNG.md` enthält Entscheidungen, To-dos und
11 Rückfragen an den Dozenten.

**Offen:** konkrete Themenliste, eigenes Thema, Partner und Termin, Handout zur mündlichen Prüfung, Abgabeweg des
Handouts, Bewertungsraster, Verfügbarkeit des Case nach dem 18.12. Das EM-Test-Handout bleibt nur inventarisiert;
ob es der in Topic 04 angekündigte Selbstcheck ist, ist nicht belegt. Kein Commit.
