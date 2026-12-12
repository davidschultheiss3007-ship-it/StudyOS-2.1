# Data Science · Kapitel 6/7 · Bau-, Fidelity- und Qualitätsnotizen

Stand: 2026-12-11. Rollenpipeline aus `.codex/agents/` selbst nacheinander durchgeführt, ohne Hilfsworker: PDF-Builder → Fidelity Audit → Quality Upgrade → Exam Content Builder. Keine unabhängige Zweitbegutachtung behauptet. Fachliche Primärquelle sind die beiden lokalen PDFs, V26-12-10. Nach dem unabhängigen Claude-Review wurde der ausdrücklich benannte öffentliche Datensatz tips zusätzlich nach Quellenabgleich verwendet; Herkunft und Prüfwerte stehen in `src/modules/semester-5/data-science/data/tips.PROVENANCE.md`.

## Preserve-Map und Umfang

- 113/113 Folien vor dem Bau als Bilder gesichtet; Inventar vor der Umsetzung: `DS_KAPITEL_6_7_SOURCE_MAP.md`.
- Zwei Topics, fünf beziehungsweise acht Sections. Alle Definitionen, Regressionsformen, Annahmen, Testschritte, Gold-Aufgaben a–f, Sparplanmodelle und Modellwahlschritte erhalten.
- Alle für die behandelten Beispiele gedruckten monospaced R-Befehle und Ausgaben übernommen. Eingaben/Codeverweise und Ausgaben werden pro Folie zusammenhängend gruppiert; die Ausgaben einschließlich Konfidenzintervallen, Residualquantilen, Koeffiziententabellen, Signifikanzcodes und AIC-Schritten nicht gekürzt.
- 61 DataChart-Darstellungen, einschließlich wiederverwendeter Quellgrafiken mit zusätzlichen Quellannotationen; 30 Formula-Blöcke und vollständige Tabellen, darunter die 9×9-Gold-Korrelationsmatrix. Die SourceNotes nennen jede Section mit ihrem vollständigen Folienbereich.
- Zwölf Quellübungen mit gedruckten Lösungen beziehungsweise ausdrücklich gekennzeichneter fehlender vollständiger Musterlösung. Die sechs Gold-Arbeitsaufträge bleiben außerhalb der Lösungsbox immer sichtbar.
- 14 zusätzliche Lernchecks ausschließlich in `questions.js`; insgesamt 67. `exams.js` bleibt leer: Modulprüfung ist Hausarbeit und Präsentation.
- Bestehende Topics, IDs, Fortschrittsdaten und zentrale Components/Styles unverändert. Kein COMPONENT-GAP notwendig, keine neuen Dependencies oder Originaldiagramm-Bilder.

## Reviewkorrekturen und tatsächlich belegter Stand

Die frühere Aussage einer abgeschlossenen Abbildungstreueprüfung war zu weitgehend. Der unabhängige Claude-Review fand insbesondere falsche Gold-Achsen und digitalisierte Geraden als zusätzliche Punkte. Diese Befunde widerlegen die frühere pauschale Abnahme; die folgenden Korrekturen und messbaren Grenzen ersetzen sie.

- K1/H1: Gold 360/361 neu an den gedruckten Ticks kalibriert. Dünne Modelllinien vor der Punktgruppenanalyse getrennt; je Plot nur eine analytische Modellgerade. Folie 349 verwendet ausschließlich tips-Originalbeobachtungen, No/Yes in Blau/Orange, Yes zusätzlich als Raute und gestrichelte Gerade; direkte Linienlabels.
- H2: Auf Folie 302 beide Abweichungssegmente nach Nachreview an den vorhandenen Datenpunkt (0,703436; 0,822581) gelegt, mit gemeinsamem Treffpunkt auf der gezeichneten Geraden (ŷ≈0,662), getrennte Farbtokens und Labels, Mittelwertlinie orange; Quellenzeile 295/302.
- H3/M2: tips-Plots auf alle 244 geprüften Originalzeilen umgestellt, einschließlich day, size, smoker, Residuen und Q-Q. Neue horizontale Jitterpositionen sind gekennzeichnet. Andere Rasterpunkte werden als zusammenhängende Gruppen mit Schwerpunkt erfasst; nur verschmolzene Gruppen werden geteilt. Folien 365/366 haben jeweils 30 sichtbare Marken statt über 100 Spaltenpunkte.
- H4: Bei der S&P500-Linie bleiben je Pixelspalte oberstes/unterstes Linienpixel erhalten; Achsenticks außerhalb der Plotfläche ausgeschlossen. Gemessene Renditeextreme −0,1280374 / +0,1102804.
- M1: R-Blöcke erneut aus den Folien extrahiert, führende Leerzeichen erhalten; Fließtextfragmente 306/368/288 entfernt, Seed-Arbeitsauftrag außerhalb der Welch-Ausgabe belassen, Infl-Zeile 362 verbunden, mean vor diffmean auf 338.
- M3/M4: Quellenregeln zu korrigiertem R², AIC, step und Startschritt wiedergegeben; Leitfrage 331 und Arbeitsaufträge a–f vollständig. Allgemeines Modell mit Fehlerterm als Anwendung von 298 auf 307 ergänzt. Größenvergleich von Koeffizienten als skalenabhängige Quellenverkürzung markiert. Apple-Test, SSR unter H0 und Marktmodell/CAPM präzisiert. Aussage zu 332 ausdrücklich als ergänzende Einordnung bezeichnet.
- M5/N: Geradenendpunkte 365 gemessen; Marker 309/321, Linienlabels 321, obere Punkte 326, Histogrammzentren 322/324 und Normalreferenz an korrigierten Zentren, Zwischenpunkt 367, Kontrast 359 und mobiles Layout 284 korrigiert. Doppelte Props beseitigt; Quellen-/Achsenlabels und R-Kommentarzeilen korrigiert; Leerzeichen bereinigt. DS-Zeilen 10/11 in der Build-Spec ergänzt.

### Ableitungen und verbleibende Messgrenzen

Gedruckte Formeln/R-Ausgaben liefern Modellgeraden und Polynomkurven. Anscombe stammt aus dem bereits verwendeten benannten Datensatz. tips stammt aus dem geprüften lokalen Mirror. Histogramme bleiben aus Quellpixeln erfasste Balken, die Normalreferenz 324 aus PDF-Bézierkoordinaten; Trichterlinien 330/372 aus PDF-Vektoren.

Gold 360/361 enthält 309/333 trennbare sichtbare Rastermarken; dies sind ausdrücklich keine wiedergewonnenen 460 Rohdatensätze. Ihre Residualextreme liegen gegenüber den gedruckten Min/Max innerhalb 0,08 Prozentpunkten. In dichten Überlagerungen bleibt die Anzahl nicht rekonstruierbar; kein Anspruch auf punktgenaue Identität. Der Sparplan verwendet 100 aus dem gut getrennten Residualplot 370 zurückgerechnete grafische Beobachtungen. Zeit und Ersparnis folgen aus dessen fitted/resid-Achsen und den gerundeten Modellkoeffizienten; Zieltransformation und Polynomresiduen sind daraus abgeleitet und entsprechend gekennzeichnet. Dies ersetzt die fehlerhaften mehrfachen Spaltenpunkte, liefert aber keine originalen Rohdaten.

Optionale Intensitätskodierung/−1…1-Farbskala von 359 nicht ergänzt: Vorzeichen sind kontrastreich blau/orange, Betrag über Blasengröße und genaue Korrelationswerte über die unmittelbar vorherige Tabelle lesbar. Keine zentrale Komponentenerweiterung. Die generische Linienkomponente hat keine Pfeilspitzen für 309; die vorgeschlagenen beiden Beobachtungsmarker und vertikalen Residuen sind vorhanden. Diese Detailabweichungen bleiben benannt.

Kalibrierungen: `DS_KAPITEL_6_7_CALIBRATIONS.json`. Dauerhafter Prüfcode: `tools/check-ds-module.mjs`. Neue Browser-/Vergleichsnachweise unter `output/playwright/ds-6-7-review/`; die ältere Serie `ds-6-7/` dokumentiert den inzwischen beanstandeten Stand.

## Sichtbar benannte Quellenauffälligkeiten

| Folie | Befund / Behandlung im Topic |
| --- | --- |
| 276/291 gegenüber 8/11 | Neue Agenden bestätigen die Reihenfolge 6 Tests, 7 Regression, 8 Hausarbeit; frühe Abweichungen bleiben dokumentiert. |
| 284 gegenüber278 | „Annahme H0“ widerspricht dem ausdrücklichen Nichtablehnungswortlaut. Grafik benutzt α zusätzlich als x-Grenzbeschriftung; Wahrscheinlichkeit und kritischer Wert getrennt erklärt. |
| 293/300 gegenüber337–345 | Pauschale Forderung nach metrischem Regressor widerspricht den späteren reinen Dummyregressionen. |
| 296/298/299 | Residuum und Störgröße werden in der Quelle teilweise gleichbedeutend bezeichnet; Notation erläutert. |
| 304 | R² „vergrößert“ sich durch zusätzliche Variable: als „sinkt nicht“ präzisiert. |
| 312 | Lösung d korrekt für Y=tip; Zusatz „c nicht falsch“ nur über die umgekehrte Einfachregression und R²=r² erklärbar. |
| 315 | „Nicht signifikant = kein Einfluss“ ist kein Beweis des Nulleffekts. Zweiseitige Faustregel muss den Betrag des t-Werts betreffen. |
| 316 gegenüber385 | Nur signifikante Koeffizienten in die Prognose übernehmen ist das vereinfachte Quellbeispiel, keine allgemeine Gleichsetzung mit AIC-Selektion. |
| 339 | Raucherkoeffizient einmal β2, im einfachen Modell anschließend β1. |
| 345 | Lösung spricht von Rechnungshöhe, Frage/Modell betreffen Trinkgeldhöhe. |
| 365 | OLS minimiert weiterhin innerhalb der gewählten linearen Modellklasse; eine nichtlineare Modellform kann besser passen. |
| 372 | R² vor/nach Zieltransformation bezieht sich auf unterschiedliche Zielskalierungen. |
| 377 | Prüfgröße links T, Verteilung und Ausgaben F; im Topic einheitlich F und Quellenabweichung genannt. |
| 378 | Befehl nennt Gold~Infl, gedruckter Call/Koeffizient/F-Test gehören zu Gold~FX. Beide Originalteile erhalten und Widerspruch markiert. |
| 380 | AIC enthält zusätzlich den Komplexitätsterm; Minimierung ist bei wechselnder Parameterzahl keine reine Minimierung des mittleren quadratischen Anpassungsfehlers. Unterschiedliche R-Konventionen nicht ungeprüft mischen. |

## Grenzen

Kapitel 8 liegt nicht vor. Für die Wiederholung mit `set.seed(2022)` und die vollständige S&P500-Hausaufgabe sind keine zusätzlichen Ergebnisse erfunden. Die Gold-Übung enthält die gedruckten Befehle und Ausgaben, aber die Quelle liefert nicht für jede Teilaufgabe eine ausgeschriebene Musterinterpretation. Keine R-Installation oder Ausführung der Originalanalysen behauptet; geprüft wurden die gedruckten Ergebnisse. Kein vollständig paginiertes PDF-Drucklayout abgenommen.
