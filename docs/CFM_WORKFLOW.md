# Corporate Financial Management · Workflow

Start: 2026-12-09. Ausgeführt wird der Projektworkflow aus `.claude/workflows/build-remaining-topics.js`, mit einem auf CorpFM angepassten Quellenmanifest. Das historische AM/BF/HR-Manifest wird nicht ausgeführt.

## Umfang und Reihenfolge

PDFs sind die Primärquelle. 13 Dateien, 368 PDF-Seiten; PDF 6 wiederholt die 20 Seiten von PDF 4 ab Seite 15. Die Dublette wurde anhand normalisierter Texte, identischer eingebetteter Bildbytes und Vektorobjektzahlen bestätigt. Damit 348 unterschiedliche Quellseiten, zwölf Topics: drei vorhandene plus neun neue. Kapitel 5/6 der Gesamtmodulagenda liegen weiterhin nicht als eigene Quellen vor.

| Phase | Zuständigkeit / Ergebnis |
| --- | --- |
| Recon | Quellenliste, Seitenzahlen, Versionsstände und Dublette 4/6 geprüft |
| Build A | Neue 04/05/07: Übungen 2.1/2.2, Principal-Agent; bestehende 03: aktuelle Abbildungsregeln anwenden |
| Build B | Neue 08/09/10: Eigenkapitalfinanzierung, IPO, Fremdkapitalgrundlagen |
| Build C | Neue 11/12/13: langfristige Fremdfinanzierung, Ratings, Sonderformen |
| Bestandsprüfung | 01/02: Quellsichtung und gezielter Ersatz alter Tabellen-/Diagrammausschnitte; IDs erhalten |
| Wire | Zentrale Registrierung, Quellenliste und Beschreibungen |
| Components | Zentrale abwärtskompatible Ergänzungen für Kreisdiagramme, zweite Wertachse und gestapelte Flächen |
| Fidelity Audit | Unabhängiger Abgleich der Topics mit Folien und Inventaren; Befunde vor Freigabe beheben |
| Quality Upgrade | Quellen und IDs erhalten; nur belegte didaktische/visuelle Defizite korrigieren |
| Exams | Quellenbasierte Ergänzung von `questions.js` und `exams.js`; bestehende IDs erhalten |
| Final | Lint, Build, Struktur-/Punkteprüfung und Browserabnahme Desktop hell / Mobil dunkel |

Die vorherigen Data-Science-Änderungen sind vorbestehende Arbeit und gehören nicht zu diesem Workflow. Keine Commits, Pushes, Deployments oder neuen Dependencies.

## Nachweise

Seiten-/Abbildungsinventare: `CFM_BUILD_ROOT.md`, `CFM_BUILD_A.md`, `CFM_BUILD_B.md`, `CFM_BUILD_C.md`. Vollständige Quellenzuordnung: `CFM_SOURCE_MAP.md`. Temporäre Renderings und Extraktion: `tmp/cfm-workflow/`.

Status: **Abgeschlossen.** Alle zwölf Topics sind registriert. Build, unabhängige Fidelity-Audits A/B/C, Quality-Freigabe, Prüfungsinhalte und Produktions-/Browserabnahme sind abgeschlossen. Neun neue Topics ergänzen die drei vorhandenen; die vorhandenen wurden an den aktuellen Abbildungsvertrag angepasst.

## Abschließender Prüfstand

- Bestehende Data-Science- und neue Leadership-Quelldateien bleiben außerhalb des CorpFM-Scopes.
- Fidelity A behob Encodingfehler, eine zusätzliche Schemakante, den unsichtbaren Punkt A, Legendenartefakte in den Cisco-Stäben sowie die unterschätzte KGV-Kurvenoberkante. Details: `CFM_FIDELITY_AUDIT_A.md`.
- Fidelity C behob MDX-Blockgrenzen, Extraktionsartefakte in Wandelanleihe/MBS/RMBS, ein falsches Endrating und die Höhe des Subprime-Charts. Details: `CFM_FIDELITY_AUDIT_C.md`.
- Fidelity B prüfte alle 120 Quellseiten von 08/09/10. IRR-Geometrien, Forestplot-Gewichte und Konfidenzintervalle, Gantt-Beschriftungen sowie Glyphen und Wortabstände wurden abgeglichen beziehungsweise korrigiert. Details: `CFM_FIDELITY_AUDIT_B.md`.
- Pie-Labelkonflikt 11/F20 behoben: optionale `pieLabelLayout="spread"`, Verbindungslinien sowie Kategorien und gedruckte Werte in Beschriftung und Legende. Echte Quellgrafik auf Desktop/Mobil nachgerendert; Kreissegmente unverändert.
- Zentrale Komponentenchecks: Standard-Linie, Kreisdiagramm, zwei Achsen, gewichtete Scatter-Quadrate, metrischer CI-Diamant und bestehende kleine QQ-Punkte bestanden. Lint: 0 Fehler, vier bestehende Warnungen.
- Prüfungsbestand: 74 Quizfragen (18 bestehende unverändert, 56 neue), drei Trainings mit 24 Aufgaben. Bestehendes Training: 45 Minuten/45 Punkte; zwei neue Trainings: je 90 Minuten/90 Punkte. Dies sind didaktische Trainings, keine behauptete offizielle Klausurform. Nachweise: `CFM_EXAM_BUILD.md`.

## Finale Abnahme

- `node tools/check-cfm-module.mjs`: PASS; zwölf Topics, 87 Sections, 272 gezählte Abbildungs-/Formelkomponenten, neun Skriptübungen, 13 Quellen, 74 Fragen, drei Trainings und 24 Aufgaben. IDs, Imports, MDX, Antworten und Punktesummen konsistent.
- `npm run lint`: 0 Fehler, vier bestehende Warnungen. `npm run build`: erfolgreich; Assetcheck bestanden, keine PDFs in `dist`, alle Assets unter 25 MiB. Bestehende Chunk-/Plugin-Timing-Hinweise bleiben.
- Produktionsbrowser: alle zwölf Topics bei 1440 px hell und 390 px dunkel geprüft, inklusive Section-/Figuraufnahmen, innerer Scrollenden, Inhaltsnavigation, Übungen, Drucksichtbarkeit, Fortschritt mit Reload und zusätzlichem 360-px-Overflowcheck. Keine Laufzeit-, Diagramm-, KaTeX-, Absatzverschachtelungs-, Seitenoverflow- oder Textclipbefunde im finalen Bericht.
- Der erste vollständige Produktionslauf fand noch zwei MDX-Absatzgrenzen in 12/13. Nach minimaler Leerzeilenkorrektur, erneutem Build und gezieltem Wiederholungslauf sind auch diese vier Ansichten fehlerfrei. `output/playwright/cfm-workflow/report-final.json` führt die 24 gültigen Ansichten zusammen; `report.json` bewahrt den ersten Befund und `report-12-13.json` dessen Nachprüfung.
- `tools/check-cfm-assessment.mjs`: PASS; alle 74 Antworten mit gespeichertem Ergebnis durchlaufen, alle drei Trainings auf Desktop/Mobil inklusive 24 Musterlösungen und Bewertungshinweisen geprüft. Keine externen Requests oder Browserfehler. Nachweis: `output/playwright/cfm-workflow/assessment-report.json`.

## Verbleibende Quellgrenzen

Für die vorliegenden 13 PDFs sind keine Workflow-Schritte mehr offen. Kapitel 5 (Finanzierungspolitik) und 6 (Risikomanagement) der Gesamtmodulagenda haben weiterhin keine eigenen PDFs; deshalb bleibt der Modulstatus `in-progress`. PDF 6 ist vollständig durch Topic 03/PDF 4 abgedeckt und erhält kein redundantes Topic. Abbildungsinventare, pixel-/vektorbasierte Ableitungen, Rundungen und benannte Quellfehler stehen in den Build-/Fidelity-Berichten und direkt an den betreffenden Inhalten. Keine zusätzlichen fachlichen Quellen oder aktuellen Rechts-/Marktbehauptungen ergänzt.
