# Data Science · Kapitel 5 · Bau- und Quelleninventar

Primärquelle: `sources/semester-5/Data Science/5_Data_Science_WS26_Kapitel_5.pdf`, 45 PDF-Seiten, gedruckte Folien 230–274, V26-10-25. Jede Seite wurde vor dem Bau als Bild gesichtet (lokale Einzelrenderings und acht Kontaktbögen unter `tmp/ds5/`). Keine externen fachlichen Quellen.

Topic: `09-ds-normalverteilung.{js,mdx}`, ID `ds-normalverteilung`. Acht Sections; Titel- und Agendaangaben stehen im Einstieg. PDF-Seite = gedruckte Folie minus 229.

## Abbildungsinventar vor dem Bau

| Folie | Inhalt / informative Abbildung | Weg und Umsetzung |
| --- | --- | --- |
| 230 | Titel, Version, dekorative Hochschulbilder | Titel/Version in Metadaten; D: Bildleiste/Logo entfallen |
| 231 | Achtteilige Modulagenda, Kapitel 5 hervorgehoben | Textlicher Kontext im Einstieg; keine zusätzliche Grafik |
| 232 | Foto des Zehn-DM-Scheins mit Gaußportrait und Normalverteilung | C: Foto als Originalausschnitt; Motiv ist ein physischer Geldschein, kein Ersatz für ein Datendiagramm |
| 233 | Definition und Dichteformel; drei Normaldichten | A: Formula und DataChart; μ=2/σ=0,5, μ=5/σ=1, μ=2/σ=2 |
| 234 | Vergrößerung derselben drei Normaldichten | A: gemeinsamer, vollständiger Nachbau der identischen Grafik mit x/y, Skalen und Parameterlegende |
| 235 | Dichte- und Verteilungsfunktion μ=55, σ=15 | A: zwei Linienplots, Punkteachsen und Originalticks |
| 236 | Dichte/CDF, Erwartungswert und Varianz | A: vier KaTeX-Formeln, Variablen erklärt |
| 237 | Normaldichte mit Teilflächen links/rechts 44,5; z=−0,7 | A: Flächenplot mit Trennlinie, Ergebnis 0,2419637 und R-Code |
| 238 | z-Transformation, zwei R-Beispiele | A: Formel und vollständige Codeausgaben |
| 239–240 | Übung z=−3 und Lösung | Exercise, drei Originaloptionen und Gegenbeispiel |
| 241–242 | Dichte mit Trennung bei 60; z=0,33; Übung und Lösung | A: Flächenplot, Originalantworten und Ergebnis 0,6305587 |
| 243 | Standardnormaldichte mit drei Flächen bei −2/+2 | A: drei Flächen, Originalgrenzen und Werte 0,02275013/0,97724987; 68/95/99,7-Regel |
| 244–245 | Übung μ=100, σ=15, x=150 und fehlerhafte Lösungsschreibweise | Exercise + expliziter Quellenhinweis zum Nenner |
| 246 | CDF und Quantilfunktion als inverse Kurven | A: zwei Linienplots, q/p-Achsen wie Quelle |
| 247 | Dichte mit 90%-Fläche und Quantil 74,22327 | A: Flächenplot und R-Ergebnis; Rundung der Quelle benannt |
| 248–249 | Monotonie-Übung mit Quantilkurve | Exercise; identische Quantilkurve von Folie 246 mitverwendet, Referenz ausdrücklich genannt |
| 250–251 | Übung oberes Drittel | Exercise, beide Originaloptionen und Lösung; Wortlaut „bis zu“ benannt |
| 252 | Standardnormaldichte bei −3, Ausschuss pro Million | A: Flächenplot, 2699,796 und Originalcode |
| 253–254 | Six-Sigma-Übung, Dichte bei −6 | A: Flächenplot mit x-Skala −6 bis4; Exercise mit vier Originaloptionen, 0,0019732 |
| 255–256 | Vergleich Test A/B | Exercise mit Originaldaten, Antworten, z-Werten und beiden Wahrscheinlichkeiten; Namensfehler benannt |
| 257 | Vier Momente | Strukturierter Vergleich, alle vier Begriffe |
| 258 | Varianz-/Volatilitätsformel und Annualisierung | A: Formula; Beschriftungsunterschied Varianz/Standardabweichung benannt |
| 259 | Schiefe, Wölbung, Exzess und Formeln | A: Formula + Vergleichstabelle, Vorzeichen und Normalreferenz |
| 260 | 10.000 simulierte Zahlen; vier Ausgaben | R-Code und Tabelle mit allen vier exakten Werten |
| 261 | Empirische Apple-Dichte und passende Normaldichte | A: zwei Linien; empirische Kurve aus kalibrierten Rasterkoordinaten, Normaldichte aus gedrucktem μ/σ |
| 262 | Fünf Apple-Kennzahlen und Code | Tabelle mit allen fünf exakten Zahlen und Interpretation |
| 263 | Elf Assetklassen, vier Kennzahlen | A: vollständige DataTable, Quellenzeitraum und Rojahn et al. (2010) |
| 264 | 2×2: Normal-/Chi²-Histogramme mit Dichte und zugehörige QQ-Plots | A: vier getrennte Diagramme in gleicher Anordnung; Werte aus kalibrierten Rasterkoordinaten |
| 265 | QQ-Plot 1.000 normalverteilter Zufallszahlen mit Referenzgerade | A: Scatter, Punktgeometrie und Referenzgerade kalibriert aus Quellpixeln; Originalcode |
| 266 | QQ-Plot total_bill | A: Scatter mit Referenzgerade, Originalachsen und Code |
| 267 | QQ-Plot Apple-Renditen | A: Scatter mit Referenzgerade, Originalachsen und Code |
| 268 | Transformationenübersicht | DataTable/Formula, alle sieben genannten Transformationen und Verkettung |
| 269 | Zwei Histogramme: Ausgangsdaten/log(x) | A: Histogramme mit Originalskalen, binweisen Rasterhöhen; Verschiebungsformel |
| 270 | Drei Histogramme: Ausgangsdaten/√x/⁴√x | A: Histogramme mit Originalskalen, binweisen Rasterhöhen |
| 271 | Drei Histogramme: Ausgangsdaten/1/x/xⁿ | A: Histogramme mit Originalskalen, binweisen Rasterhöhen; n im Skript nicht spezifiziert |
| 272 | Jarque-Bera-Formel, Hypothese und Faustregel | A: Formula, alle Variablen, asymptotische χ²-Verteilung mit2 Freiheitsgraden |
| 273 | Zwei Apple-Testausgaben | Originalbefehle und beide vollständigen Ausgaben, unterschiedliche Inputklassen |
| 274 | Testausgabe für Normalzufallszahlen | Originalcode und vollständige Ausgabe, Nichtablehnung erklärt |

Alle wiederkehrenden Logos, Seitenleisten und reinen Dekorationsmotive: D. Originalcharts, Formeln und Tabellen werden nicht als Bilder eingebunden.

## Rekonstruktionsmethode und Grenzen

- Analytische Dichten, Verteilungs- und Quantilfunktionen werden aus den auf den Folien gedruckten Parametern berechnet. Stützstellen sind numerische Darstellungswerte der Quellformeln, keine zusätzlichen Messdaten.
- Rasterdiagramme werden an gedruckten Tickpositionen linear kalibriert. Histogrammhöhen sind digitalisierte Grafikwerte; gerundete Klassenhäufigkeiten werden ausdrücklich nicht als Originaldatensatz ausgegeben. QQ-Plots zeigen die digitalisierte sichtbare Punktgeometrie einschließlich der isolierten Randpunkte. Überlagerte Punkte sind aus dem Raster nicht einzeln identifizierbar; die Rekonstruktion ist keine Wiedergewinnung der Originalbeobachtungen.
- Die empirische Dichte von Folie261 wird pixelweise aus der blauen Linie gewonnen und gegen die sichtbare Spitze knapp unter30 und die Achsenticks geprüft. Die Normalreferenz verwendet die Werte von Folie262.
- Alle digitalen Rekonstruktionen sind direkt am Diagramm als solche gekennzeichnet. Die Einzelkalibrierungen werden nach der Umsetzung unten dokumentiert.

## Benannte Quellenauffälligkeiten

- Folie245 druckt in der z-Rechnung den Nenner100 statt der in der Aufgabe gegebenen Standardabweichung15. Rechnung und behauptetes Ergebnis passen sonst nicht zusammen.
- Folie247 nennt das kontinuierliche 90%-Quantil74,22327, formuliert danach „ab74 Punkten“. Rundung und exakte Grenze werden unterschieden.
- Folien250/251 fragen „bis zu wie vielen Punkten“ für das obere Drittel; die Musterlösung meint dessen untere Grenze.
- Folie256 bezeichnet Max in einem Lösungssatz als Klaus.
- Folie258 beschriftet die Formel links mit σ², rechts steht bereits die Wurzel aus der Stichprobenvarianz. Die linke Beschriftung ist also falsch; die Wurzel fehlt nicht. Das Topic nennt die Originalgleichung und stellt die Standardabweichung mit passender linker Bezeichnung σ dar.
- Folie268 formuliert die Positivitätsbedingung zusammenfassend auch bei ln(x+1); maßgeblich ist ein positives Logarithmusargument. Folie270 schließt sprachlich0 bei der Quadratwurzel aus; die Wurzel ist auch für0 definiert. Hinweise bleiben an der betreffenden Quelle sichtbar.
- Folie272 verwendet K für die Anzahl der Regressionsparameter und W für Kurtosis; Folie259 verwendet K für Kurtosis. Die Notation wird lokal erklärt. Die Aussage über „Irrtumswahrscheinlichkeit für die Nullhypothese“ wird als Faustregel des Skripts kenntlich gemacht; keine Wahrscheinlichkeit der Hypothese aus dem p-Wert behauptet.

## Kalibrierung der Rasterdiagramme

Die Koordinaten beziehen sich auf die aus dem PDF extrahierten jeweiligen Einzelbilder, nicht auf die vollständige Folie. Die Interpolation zwischen gedruckten Ticks ist linear. Eine Pixelposition ist ein grafischer Messwert; die Darstellung beansprucht keine höhere Genauigkeit als das Quellraster.

| Folie / Panel | x-Kalibrierung (Pixel → Wert) | y-Kalibrierung (Pixel → Wert) |
| --- | --- | --- |
| 261 · Apple-Dichte | 140 → −0,2; 460 → −0,1; 780 → 0; 1100 → 0,1 | 773 → 0; 525 → 10; 278 → 20; 30 → 30 |
| 264 · Normalhistogramm | 104 → −3; 234 → 0; 321 → 2 | 198 → 0; 163 → 0,1; 128 → 0,2; 92 → 0,3; 57 → 0,4 |
| 264 · Chi²-Histogramm | 117 → 0; 179 → 5; 241 → 10; 303 → 15 | 450 → 0; 408 → 0,05; 366 → 0,1; 323 → 0,15; 281 → 0,2 |
| 264 · Beide QQ-Panels | 442 → −3; 582 → 0; 722 → 3 | oben: 113 → 0, 30,5 Pixel pro Einheit; unten: 418 → 0, 7,2 Pixel pro Einheit |
| 265 · Normal-QQ | 157 → −2; 296 → 0; 435 → 2 | 300 → −2; 202 → 0; 105 → 2; 7 → 4 |
| 266 · tips-QQ | 61 → −3; 298 → 0; 535 → 3 | 339 → 0; 277 → 10; 215 → 20; 153 → 30; 91 → 40; 29 → 50 |
| 267 · Apple-QQ | 57 → −4; 179 → −2; 301 → 0; 424 → 2; 546 → 4 | 367 → −0,2; 263 → −0,1; 159 → 0; 55 → 0,1 |
| 269 · Ausgangsdaten | 98 → 0; 202 → 10; 306 → 20; 410 → 30; 514 → 40 | 464 → 0; 361 → 100; 258 → 200; 155 → 300 |
| 269 · log(x) | 695 → −5; 795 → −2,5; 895 → 0; 995 → 2,5 | 464 → 0; 323 → 50; 182 → 100 |
| 270 · Ausgangsdaten | 93 → 0; 157 → 2,5; 221 → 5; 285 → 7,5 | 459 → 0; 382 → 50; 305 → 100; 228 → 150; 151 → 200; 74 → 250 |
| 270 · √x | 425 → 0; 505 → 1; 584 → 2; 664 → 3 | 459 → 0; 311 → 50; 163 → 100 |
| 270 · ⁴√x | 777 → 0,4; 849 → 0,8; 921 → 1,2; 993 → 1,6 | 459 → 0; 362 → 30; 265 → 60; 168 → 90 |
| 271 · Ausgangsdaten | 72 → 8; 134 → 10; 196 → 12; 258 → 14 | 439 → 0; 339 → 50; 238 → 100; 138 → 150 |
| 271 · 1/x | 472 → 0,08; 547 → 0,10; 622 → 0,12 | 439 → 0; 301 → 100; 164 → 200 |
| 271 · xⁿ | 763 → 0; 827 → 3 Mio.; 891 → 6 Mio.; 955 → 9 Mio.; 1019 → 12 Mio. | 439 → 0; 342 → 25; 244 → 50; 147 → 75 |

Die Transformationshistogramme nutzen automatisch erkannte konstante Oberkanten der grauen Originalbalken. Klassenbreite und Klassenmittelpunkt stammen aus diesen Rechtecken und der jeweiligen Achsenkalibrierung. Leere Klassen und sehr niedrige Randklassen bleiben erhalten. Histogramm- und Dichtelinien von Folie 264 sind gemeinsam als `composed` mit Balken und Linie rekonstruiert. Die Dichtelinie wird zwischen den digitalisierten Stützstellen monoton interpoliert. Die einzelnen sichtbaren QQ-Punktcluster und isolierten Randpunkte werden als Scatter-Geometrie nachgebaut; die Referenzgeraden aus den Quellpositionen rekonstruiert.

## Umsetzung und Builder-Prüfung

- 45/45 PDF-Seiten als Bilder gesehen; 8 Sections mit exakt passenden Metadaten-IDs und 8 SourceNotes.
- 27 `DataChart`-Grafiken: 11 analytische Normalverteilungsdarstellungen und 16 Rasterrekonstruktionen (einschließlich der kombinierten Histogramm-/Dichteplots). Ein Fotoausschnitt des Geldscheins; keine Diagramm-Screenshots.
- Sieben Quellenübungen mit sämtlichen Originaloptionen und Musterlösungen. Keine selbst verfassten Tests im MDX, keine neue Prüfungsform.
- Alle 44 Assetklassen-Kennzahlen sowie Simulations-, Apple- und Jarque-Bera-Ausgaben vom unabhängigen Quellen-Auditor nachgeprüft.
- MDX mit `@mdx-js/mdx` und dem vorhandenen `remark-math` kompiliert: PASS. Section-IDs, Chart-/Übungszahl und SourceNotes maschinell geprüft: PASS.
- Desktop hell (1440 px) und Mobil dunkel (390 px): alle gerenderten Formel-/Diagramm-/Tabellenframes gegen die vorher gesichteten Quellbilder verglichen. Identifizierte lokale Korrekturen: vollständiger Quantilkurvenbereich, glatte Dichtelinien im Vergleich von Folie 264, vollständige Histogramm-y-Skalen, kompakte wissenschaftliche x-Ticks im Potenzplot und versetzte z-Labels bei 3σ/6σ. Die abschließende Browserrunde nach diesen Korrekturen führt der Integrator aus.
- Lange Formeln und breite Tabellen nutzen die vorhandenen zentralen inneren Scrollbereiche. Keine Topic-Styles, neuen Dependencies, selbst verfassten UI-Komponenten oder absoluten lokalen Importpfade.
- Registrierung, Gesamtlint/-build, Trainingsfragen, Task-Log und finale Navigations-/Fortschrittsprüfung liegen beim Integrator. Visuelle Nachweise: `output/playwright/data-science-5/`.

## Abschließende Integration und Abnahme · 2026-12-08

- Topic als neunter Eintrag im Data-Science-Bundle registriert; Modulbeschreibung, Quellenliste, Vorbereitungsdokument und Topic-Zuordnung aktualisiert. Der Auftrag umfasst das Topic; bestehende Quizfragen und `exams.js` bleiben unverändert.
- Zentrale `DataChart`-Erweiterung: optionaler positiver `series[].pointRadius` für dichte Streudiagramme. Recharts-Symbolfläche wird aus dem Radius berechnet. Separater Browservergleich: unveränderter Standarddurchmesser ca. 9,028 px, konfigurierter Durchmesser 3 px bei Radius 1,5; je drei Punkte, keine Fehler.
- Unabhängiger Quellenabgleich: `DS_KAPITEL_5_FIDELITY_AUDIT.md`, keine offenen fachlichen Befunde. Zusätzliche didaktische Qualitätsprüfung ohne notwendigen Änderungsbedarf.
- Finaler Produktionsbuild und Assetcheck erfolgreich: keine PDFs in `dist`, alle Assets unter 25 MiB. Lint: 0 Fehler, 4 unveränderte Bestandswarnungen. Bestehende Build-Hinweise zu großen Chunks und MDX-Pluginlaufzeit bleiben bestehen.
- Browserprüfung am finalen Produktionsbuild: 1440 px hell und 390 px dunkel mit reduzierter Bewegung, jeweils 8 Sections und 48 Figure-Blöcke einschließlich Formeln/Tabellen. Keine Konsolen-, KaTeX- oder Diagrammfehler, doppelten IDs, abgeschnittenen SVG-Texten oder horizontalen Seitenoverflows. Zusätzlicher Seitenoverflowcheck bei 360 px bestanden.
- Modulzugang und fünf bibliografische Quellenangaben, alle sieben Übungslösungen, Inhaltsnavigation zum letzten Abschnitt sowie Erledigt-Speicherung nach Reload und Rücksetzen geprüft. Im Druckmodus bleiben alle Abschnitte und Lösungen sichtbar; ein vollständig paginiertes PDF-Drucklayout wurde nicht separat abgenommen.
- Alle 27 Diagramme gerendert neben den Quellfolien in Desktop hell und Mobil dunkel verglichen. Quelleninventar, analytisch abgeleitete Stützstellen, kalibrierte Rasterwerte und Quellfehler sind oben dokumentiert; keine Schätzung von Rohdaten.
- Nachweise: `output/playwright/data-science-5/report.json` und die zugehörigen Abschnitts-/Abbildungsscreenshots. Keine neuen Dependencies, Commits, Pushes oder Deployments.
