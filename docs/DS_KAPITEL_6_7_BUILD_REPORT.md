# Data Science · Kapitel 6/7 · Abschluss nach Claude-Review

Stand: 2026-12-11. Topics **10 Hypothesentests** (275–289) und **11 Lineare Regression** (290–387) integriert: 13 Sections, 61 Diagrammdarstellungen, jetzt 30 Formula-Blöcke und zwölf Quellenübungen. 67 Lernchecks im Modul; Prüfungsform weiterhin Hausarbeit/Präsentation, `exams.js` leer. Kapitel 8 liegt nicht vor.

## Nachreview vom 12.12.2026 · D-M1 und D-N1–D-N3

Nur die verbliebenen DS-Befunde aus `NACHREVIEW_SEMESTER5_CLAUDE.md` nachgearbeitet:

- **D-M1 / Folie 302:** Beide Segmente liegen exakt auf x=0,703436. Sie verbinden ȳ=0,535 über ŷ=0,661999522… mit dem vorhandenen Datenpunkt y=0,822581; der Punkt ist hervorgehoben. Die ungerundeten Punktkoordinaten entsprechen den gerundeten Reviewangaben (0,7034; 0,8226). Ein dauerhafter Regressionstest prüft Datenpunkt, gemeinsame x-Lage, Anschluss beider Segmente und Treffpunkt auf der gezeichneten Geraden.
- **D-N1 / Folie 349:** No/Yes an die rechten Geradenenden gerückt, Labelanker (53; 6,9) und (55; 6,2). In beiden Farbmodi gut zuzuordnen.
- **D-N2 / Folie 332:** x-Achse und Gerade beginnen bei 0,8; Ticks 2/4/6 wie in der Quelle. Keine Verlängerung bis x=0.
- **D-N3:** „Folie 343“ und „R² = 0,358“ korrigiert. Der optionale Umzug von `data/tips.csv` nach docs/tools entfällt wegen des ausdrücklich auf Data Science begrenzten Auftrags: Die Datei bleibt als modulinterne Prüffixture beim Herkunftsnachweis. Sie wird nur vom DS-Prüfskript gelesen; die Diagramme verwenden statische Werte, ohne CSV-Import in das App-Bundle.

**Erneute QA:** DS-Modulcheck PASS (11 Topics, 67 Fragen; neue Geometrie-/Labelprüfungen), Lint 0 Fehler/4 bestehende Warnungen, `npm run build` samt Assetcheck PASS ohne PDFs. Zusätzlich isolierter Produktionsbuild wegen paralleler Änderungen an dist. Betroffenes Topic 11 bei 1440 px hell und 390 px dunkel: keine Konsolen-, KaTeX-, Diagrammfehler, Text-/SVG-Clips oder Seitenoverflows; 360-px-Overflowcheck PASS. Navigation, elf Lösungsschalter, Fortschritt nach Reload und Drucksichtbarkeit PASS. Die drei korrigierten Abbildungen visuell gegen frisch gerenderte PDF-Folien geprüft; keine erneute Vollabnahme unveränderter Abbildungen behauptet.

Nachweise: `output/playwright/ds-6-7-nachreview/report-11.json`, `structure-report.json`, Build-/Lint-Logs, `comparison-302.png`, `comparison-332.png`, `comparison-349.png` und Einzelrenderings. Geändert: Topic-11-MDX, DS-Prüfskript, DS-Kalibrierung, DS-Build-Notes und dieser Bericht; TASK_LOG nur um den DS-Nachreview ergänzt. Keine zentralen Komponenten, fremden Module, Dependencies oder Commits geändert.

## Umgesetzte Reviewauflagen

- **K1, H1–H4:** Gold-Plots 360/361 neu kalibriert und künstliche Geradenpunkte entfernt; 349 mit Originaldaten, Blau/Orange, Yes-Rauten, gestrichelter Linie und No/Yes-Labels. Abweichungszerlegung 302 mit beiden beschrifteten Segmenten. tips-Plots einschließlich 331/332 und 343 auf alle 244 geprüften Originalbeobachtungen umgestellt. Renditeextreme 289 wiederhergestellt.
- **H5:** Frühere pauschale Abnahme der Abbildungstreue ausdrücklich zurückgenommen. Der Claude-Review belegte übersehene Fehler. Der neue Stand ist durch Quellenvergleich und Zahlenprüfungen belegt; vollständige punktgenaue Identität dichter Rasterwolken wird nicht behauptet.
- **M1–M4:** R-Blöcke bereinigt, Tabellen ausgerichtet, Reihenfolge korrigiert; ausgelassene Quellenregeln, Leitfrage und Arbeitsaufträge a–f ergänzt. Apple-Test, SSR unter H0, Marktmodell/CAPM und Koeffizientengröße präzisiert. Einordnung zu 332 als Ergänzung gekennzeichnet.
- **M5, N1–N6:** Rastermarken statt mehrfacher Spaltenpunkte; Geraden 365 gemessen; Marker 309/321, obere Punkte 326, Histogrammklassen/Normalreferenz 322/324, Punkt 367 und mobiles Layout 284 korrigiert. Kontrast, Leerzeichen, doppelte Props, Quellen-/Achsenlabels und Codeheader bereinigt. DS-Tabelle ergänzt, dauerhafter Struktur-/Zahlencheck angelegt.

Details und begründete Grenzen: `DS_KAPITEL_6_7_BUILD_NOTES.md`. Quellenkarte und Abbildungsinventar: `DS_KAPITEL_6_7_SOURCE_MAP.md`; Ableitungen: `DS_KAPITEL_6_7_CALIBRATIONS.json`.

## QA der ersten Nacharbeit (11.12.2026)

| Prüfung | Ergebnis |
| --- | --- |
| `node tools/check-ds-module.mjs` | PASS: elf Topics, 72 Sections insgesamt, 13 neue Sections, 61 neue Charts, zwölf Übungen, 67 gültige Fragen; IDs/Imports/MDX/Props geprüft |
| Numerische Quellenprüfungen | PASS: tips n=244, OLS 0,92026961 / 0,10502452, Gruppenmittelwerte und Residualextreme; Gold-Ticks, Wertebereiche, Min/Max und fehlende künstliche Linienspur; S&P500 −0,1280374 / +0,1102804 |
| `npm run lint` | 0 Fehler; vier bestehende Warnungen in zentralen Komponenten |
| `npm run build` / Assetcheck | PASS; keine PDFs, alle Assets innerhalb 25 MiB; bekannter Chunk-Hinweis |
| Produktionsbrowser | Beide Topics bei 1440 px hell / 390 px dunkel: keine Konsolen-, KaTeX-, Diagrammfehler, Text-/SVG-Clips, zu kleinen SVG-Labels oder Seitenoverflows; zusätzlich 360-px-Overflowcheck bestanden |
| Bedienung | Navigation, zwölf Lösungsschalter, Fortschritt nach Reload und Drucksichtbarkeit bestanden |
| Quellenvergleich | Korrigierte Abbildungen gegen gerenderte PDF-Folien geprüft; 61 Quellen-/Desktop-/Mobil-Gegenüberstellungen als Nachweis erzeugt |

Nachweise: `output/playwright/ds-6-7-review/report-10-11.json`, `structure-report.json`, `comparison-index.json`, `comparison-00.png` bis `comparison-20.png`, Einzelrenderings und Build-/Lint-Logs. Browserprüfung auf eingefrorener Produktionskopie, um parallele HMR-Änderungen auszuschließen. Kein neuer unabhängiger Audit nach der Korrektur behauptet.

## Geänderte Dateien und verbleibende Grenzen

In dieser Nacharbeit: beide Topic-Paare 10/11, `questions.js`, `data/tips.csv` samt Herkunftsnachweis, die vier DS-Begleitdokumente, `tools/check-ds-module.mjs` und die genannten QA-Artefakte. Gemeinsame Dokumente ausschließlich mit DS-Zeilen geändert: `docs/TOPIC_BUILD_SPEC.md`, `TASK_LOG.md`. Registrierung aus dem Erstbau bleibt erhalten. Keine zentralen Komponenten, Dependencies, fremden Module, Commits oder Pushes geändert.

**Begründet offen:** Gold 360/361 hat 309/333 trennbare sichtbare Rastermarken; die 460 Originalbeobachtungen sind aus Überlagerungen nicht vollständig wiederzugewinnen. Die Abweichung der rekonstruierten Residualextreme zu gedrucktem Min/Max beträgt höchstens rund 0,028 Prozentpunkte (Testtoleranz 0,08). Sparplanplots verwenden 100 aus Plot 370 grafisch zurückgerechnete Beobachtungen; Rundungs-/Rasterfehler bleiben ausgewiesen. Jitterpositionen sind ausdrücklich neu erzeugt. Die optionale Farbintensitätsskala 359 bleibt zugunsten von kontrastreichem Vorzeichen, Blasengröße und genauer Wertetabelle aus; Pfeilspitzen 309 fehlen in der vorhandenen generischen Komponente, die vorgeschlagenen Beobachtungsmarker und Residuen sind vorhanden. Diese Details rechtfertigen keine zentrale Erweiterung im parallelen Modulworkflow.

Nicht vorliegende Ergebnisse, vollständige Musterinterpretationen und Kapitel 8 wurden nicht erfunden. Die abweichenden Agenden und benannten Quellenfehler bleiben erhalten. Keine R-Ausführung und kein vollständig paginiertes PDF-Drucklayout abgenommen.
