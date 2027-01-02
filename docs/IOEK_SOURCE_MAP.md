# Industrieökonomik – Quellen und Integration

Modul `industrieoekonomik`, Semester 5, Wintersemester 26/27, Prof. Dr. Oliver Schlick.
Je Vorlesungsteil ein Topic; die zugehörige Vertiefung steht im selben Topic.
PDFs sind die Primärquelle; vorhandenes Markdown dient ausschließlich der Gegenprüfung.

Die Gesamtansicht `ioek-gesamtansicht` importiert alle neun Topic-MDX in der Reihenfolge aus `module.js`. Änderungen der Einzelinhalte erscheinen automatisch, eine Regeneration ist nicht nötig.

| Topic-ID | Vorlesungsquelle | PDF-Seiten / gedruckte Folien | Vertiefung |
| --- | --- | --- | --- |
| `ioek-teil-1` | Industrieökonomik WS 26-27 Teil 1.pdf | 45 Seiten; Folien 1–25, 27–29, 31–47 | Teil 1: 1 Seite, 9 Aufgaben |
| `ioek-teil-2` | Industrieökonomik WS 26-27 Teil 2.pdf | 18 Seiten; Folien 48–65 | Teil 2: 1 Seite, 5 Aufgaben |
| `ioek-teil-3` | Industrieökonomik WS 26-27 Teil 3.pdf | 29 Seiten; Folien 66–94 | Teil 3: 1 Seite, 5 Aufgaben |
| `ioek-teil-4` | Industrieökonomik WS 26-27 Teil 4.pdf | 14 Seiten; Folien 95–108 | Teil 4: 1 Seite, 8 Aufgaben |
| `ioek-teil-5` | Industrieökonomik WS 26-27 Teil 5.pdf | 19 Seiten; Folien 109–127 | Teil 5: 1 Seite, 7 Aufgaben |
| `ioek-teil-6` | Industrieökonomik WS 26-27 Teil 6.pdf | 40 Seiten; Folien 128–167 | Teil 6: 1 Seite, 4 Aufgaben |
| `ioek-teil-7` | Industrieökonomik WS 26-27 Teil 7.pdf | 33 Seiten; Folien 168–200 | Teil 7: 1 Seite, 4 Aufgaben |
| `ioek-teil-8` | Industrieökonomik WS 26-27 Teil 8.pdf | 24 Seiten; Folien 200–223 (Nummer 200 erneut vergeben) | Teil 8: 1 Seite, 5 Aufgaben |
| `ioek-teil-9` | Industrieökonomik WS 26-27 Teil 9.pdf | 16 Seiten; Folien 224–239 | Nicht vorhanden |

Alle 17 PDFs liegen unter `sources/semester-5/Industrieökonomik/`, die Vertiefungen im Unterordner `Übungsvertiefung/`. Seit der PDF-Entfernung aus der veröffentlichten App am 07.12.2026 bleiben die Originale ausschließlich lokal; die Modulquellen sind statische Angaben ohne Download-Import. Frühere Linktests unten dokumentieren den damaligen Stand.

Die acht Vorlesungsteile decken Einführung, Propädeutik, Konkurrenz, Monopol, Preisdiskriminierung, monopolistische Konkurrenz, Cournot, Spieltheorie, Produktdifferenzierung, Stackelberg sowie den Preiskampf und seine Auswege ab. Teil 8 führt Kapitel 12d–12e bis Folie 223 fort; die doppelte Foliennummer 200 bezeichnet unterschiedliche Inhalte am Anschluss an Teil 7. Teil 9 eröffnet Gliederungsteil II mit Kapitel 13 und Kapitel 14 a–d (Folien 224–239); Kapitel 14 e–g und 15–17 sowie eine Vertiefung Teil 9 liegen nicht vor. Aus der Gesamtgliederung werden keine fehlenden Kapitel erfunden. Gedruckte Folien 26 und 30 fehlen in Teil 1.

## Abbildungstreue und Quellenprüfung

Vollständige seitenbezogene Inventare, die Begründung jedes Originalausschnitts, rekonstruierte Werte und Quellenauffälligkeiten:

- [Teil 1](IOEK_TEIL_1_BUILD_NOTES.md)
- [Teil 2](IOEK_TEIL_2_BUILD_NOTES.md)
- [Teil 3](IOEK_TEIL_3_BUILD_NOTES.md)
- [Teil 4](IOEK_TEIL_4_BUILD_NOTES.md)
- [Teil 5](IOEK_TEIL_5_BUILD_NOTES.md)
- [Teil 6](IOEK_TEIL_6_BUILD_NOTES.md)
- [Teil 7](IOEK_TEIL_7_BUILD_NOTES.md)
- [Teil 8](IOEK_TEIL_8_BUILD_NOTES.md) · [Abschlussbericht](IOEK_TEIL_8_BUILD_REPORT.md)
- [Teil 9 und Vertiefung Teil 8](IOEK_TEIL_9_BUILD_NOTES.md)

Jeder Teil wurde einem eigenen PDF-Topic-Builder zugewiesen; die Integration und übergreifende Prüfung liegen beim Orchestrator. Die Builder führen nach dem Bau einen Quellenabgleich und eine lokale Qualitätsprüfung anhand der bestehenden spezialisierten Rollenregeln durch. Separat erstellte Wissenschecks werden ausschließlich in `questions.js` registriert. Ohne belegte Prüfungsform wird keine Klausurdauer oder offizielle Probeklausur vorgegeben.

Die Vertiefungsblätter enthalten keine Musterlösungen. Das Topic kennzeichnet diese Lücke; vorhandene Musterrechnungen der Vorlesung werden übernommen.

## Zentrale Chart-Erweiterung

`DataChart` unterstützt für Liniendiagramme zusätzlich `xType="number"`, die bereits vorhandenen `xTicks`/`yTicks` und optional `showGrid={false}`. Damit lassen sich symbolische Quellachsen mit rekonstruierten PDF-Koordinaten zeigen, ohne zusätzliche Zahlen oder einen anderen Diagrammtyp einzuführen. Standardwerte und bisherige Charts bleiben erhalten. Neu verwendete Referenzlinienbeschriftungen haben 12 px Schriftgröße.

Explizite Achsenticks bleiben vollständig sichtbar. `Diagram` unterstützt optional eine Mindestbreite mit einem fokussierbaren inneren Scrollbereich, damit die horizontale SCP-Struktur mobil lesbar bleibt. Ein reproduzierter Mermaid-Fehler unter `prefers-reduced-motion: reduce` behielt die temporäre 2000-Pixel-Messfläche im SVG-ViewBox. Die zentrale Komponente korrigiert ausschließlich solche übergroßen Flowchart-ViewBoxes unter reduzierter Bewegung anhand der tatsächlich gerenderten Geometrie; ohne reduzierte Bewegung bleibt die Mermaid-Geometrie erhalten. Schriftmessungen warten auf die lokal geladenen Fonts.

## Übergreifende Qualitätsprüfung des ursprünglichen Ausbaus (Teil 1–3)

- Drei Topics, 22 Sections, 35 referenzierte Originalausschnitte, zwölf quellengeprüfte Single-Choice-Fragen. Metadaten, eindeutige IDs, Ankerreihenfolge, Seitenangaben, relative Imports und ungenutzte Assets geprüft.
- `npm run lint`: 0 Fehler, 4 bereits bestehende Warnungen. `npm run build`: erfolgreich, bekannte Warnung zu großen Chunks. Keine neue Projekt-Dependency.
- Produktionsbuild mit Headless Edge bei 1440 px (hell) sowie 390 und 360 px (dunkel, reduzierte Bewegung): alle drei Topics und der Semester-/Modulzugang ohne Seitenoverflow, defekte Bilder, KaTeX-/Mermaidfehler, Konsolenfehler oder fehlgeschlagene Requests.
- Alle informativen Darstellungen wurden von den zuständigen Topic-Agenten anhand der Desktop-/Mobilaufnahmen mit den Quellfolien abgeglichen. Gefundene Crop-Ränder, fehlende Ticks, lange Formeln und das SCP-Diagramm korrigiert und erneut geprüft.
- Alle sechs gebündelten Original-PDFs: HTTP 200 und `application/pdf`. Inhaltsnavigation, Lernfortschritt nach Reload, Bild-Vergrößerungslink, Quellübungs-Lösungsschalter und Sichtbarkeit aller Lösungen im Druckmodus geprüft.
- Quiz vollständig durchgespielt: 12/12, Ergebnis in LocalStorage gespeichert. Stichproben bestehender Asset-Management-/Data-Science-Topics ohne Laufzeitfehler oder Seitenoverflow.
- Screenshots und maschinenlesbare Berichte: `output/playwright/ioek/verification.json`, `final-smoke.json` und die zugehörigen PNGs.

Verbleibende Quellgrenzen: fehlende Folien 26/30 und fehlende Vertiefungslösungen; keine belegte Prüfungsform. Detailreiche Originalgrafiken benötigen mobil für kleine Beschriftungen den vorhandenen Vergrößerungslink. Breite Tabellen und das SCP-Schema nutzen gekennzeichnete innere Scrollbereiche. Die Quellenauffälligkeiten und abgeleiteten Diagrammkoordinaten sind in den Teilinventaren und direkt im Lerninhalt kenntlich gemacht.

## Erweiterung Teil 4–7 · Dezember 2026

- Alle 106 neuen Vorlesungsseiten (Folien 95–200) und vier Vertiefungsseiten vor dem Bau als Bilder gesichtet. Vier neue Topics mit 31 Sections; 26 rekonstruierte Diagramme/Matrizen, native Tabellen und KaTeX-Formeln, 26 Quellübungsblöcke einschließlich aller 23 Vertiefungsaufgaben und drei Vorlesungsrechenübungen. Keine neuen Originalcrops oder Komponenten notwendig.
- Separate Fidelity-/Quality-Prüfungen: Teil 4 durch Builder und zentralen Grafikcheck, Teil 5 zusätzlich durch Orchestrator sowie zweiten visuellen Prüfer, Teil 6 durch unabhängigen Quellenprüfer und separaten Matrixvergleich, Teil 7 durch unabhängigen Auditor. Inventare und konkrete Quellfehler stehen in den vier Buildnotes.
- Diagrammkoordinaten der Teile 4/5/7 aus PDF-Vektoren rekonstruiert und im Inhalt ausdrücklich als Geometrie gekennzeichnet; keine neuen ökonomischen Messwerte. Teil 6 verwendet die gedruckten Auszahlungen. Numerische Nachrechnungen sind als Nachrechnung statt als Quelldatum bezeichnet.
- Insgesamt 28 Single-Choice-Fragen; die ursprünglichen zwölf erhalten, 16 neue ergänzt. Vollständiger Browserdurchlauf: 28/28, Ergebnis gespeichert. Keine belegte offizielle Klausurform angenommen, `exams.js` bleibt leer.
- Finale Browserprüfung am Produktionsbuild: 1440 px hell, 390/360 px dunkel, reduzierte Bewegung. Alle zwölf neuen Topic-/Viewport-Kombinationen ohne Seitenoverflow, KaTeX- oder Konsolenfehler. Alle 26 Diagramme/Matrizen Desktop hell und Mobil dunkel gegen Quellfolien geprüft, Mobil jeweils auch am rechten Ende der inneren Scrollregion. Korrigiert wurden lokale Beschriftungsüberlagerungen, Randtitel und kleine Schriften; minimale SVG-Schriftgröße mindestens 12 px. Lange neue Überschriften nutzen bedingte Trennstellen.
- Quellenlinks: alle 14 PDFs HTTP 200 / `application/pdf`; Semester-/Modulnavigation, Inhaltsverzeichnis und Lernfortschritt nach Reload erfolgreich. Übungsschalter und vollständige Drucksichtbarkeit in allen vier neuen Topics geprüft. Reiner Text-/Formel-Clippingcheck für Desktop und beide Mobilbreiten ergänzt.
- `npm run lint`: keine Fehler, vier bestehende Warnungen. `npm run build`: erfolgreich, bestehende Chunkwarnung und Assetprüfung unter 25 MiB. Alle 53 Section-IDs des gesamten Fachs, Metadatenfelder und Fragenzuordnungen geprüft; keine Komponentenlücken, Topic-Styles, neuen Dependencies oder Änderungen an bestehenden Topics/Shared-UI. Sechs bereits unreferenzierte Originalassets aus Teil 1/3 im unveränderten Bestand belassen.
- Nachweise: `output/playwright/ioek-4-7/verification.json`, `final-check.json`, `recheck.json`, `text-check.json` und die zugehörigen PNGs. `recheck.json` ersetzt die vor den letzten Teil-4-Korrekturen erhobenen SVG-Befunde aus `final-check.json`.

Quellgrenzen bleiben sichtbar: keine Musterlösungen in den Vertiefungsblättern; Rundungs-/Formel-/Beschriftungsfehler der Vorlesung. Das Kapitel 11 von Teil 7 ist für WS 25/26 ausgeschlossen, das Skript trägt WS 26/27: die aktuelle Prüfungsrelevanz ist nicht belegt. Der Inhalt bleibt vollständig erhalten; neue Quizfragen setzen diese Relevanz nicht voraus. Breite Diagramme und Tabellen scrollen innerhalb ihrer Container.

## Erweiterung Teil 8 · 11.12.2026

24 vollständig gesichtete PDF-Seiten als achtes Topic mit acht Sections, neun aus PDF-Vektoren rekonstruierten schematischen Diagrammen und vier neuen Wissenschecks integriert. Gesamtstand: acht Topics, 61 Sections, 32 Quizfragen. Kapitel 12d–12e schließt unmittelbar an Teil 7 an; keine Vertiefung Teil 8 vorhanden. Die doppelte Nummer 200, Reservationspreis-/Randbedingungen, Begriffsauffälligkeiten und γ-Grenzfälle sind sichtbar erläutert. Keine neuen Komponenten, Originalcrops oder PDF-Downloads.

Die vier Rollenregeln wurden beim ersten Bau durch denselben Worker nacheinander angewendet; der anschließende [unabhängige Claude-Review](IOEK_TEIL_8_CLAUDE_REVIEW.md) wurde vollständig für H1/H2, M1–M7 und N1–N8 nachbearbeitet. Gedruckte Fehler auf Folien 201/215 sind erhalten und sichtbar erklärt; Bezugslinien und Zuordnungen ergänzt, natürliche Formeltitel und vier ausgewogene Quizfragen. Strukturprüfung, Lint, Build einschließlich PDF-Ausschluss und isolierter Produktionsbrowser bei 1440 px hell / 390 px dunkel bestanden, Quiz 32/32. Alle neun Diagramme erneut neben der Quelle geprüft; 560 px Mindestbreite mit internem Scrollen, Beschriftungen ab 13 px. Inventar und Detailprüfung: [Build-Notes](IOEK_TEIL_8_BUILD_NOTES.md); vollständiger QA-Abschluss, Nachweise und Grenzen: [Bericht](IOEK_TEIL_8_BUILD_REPORT.md).

## Erweiterung Teil 9, Vertiefung Teil 8 und Gestaltung · 22.12.2026

Teil 9 (16 Seiten, Folien 224–239) wurde als neuntes Topic mit sieben Sections integriert. Die einzige informative Quellabbildung, der gescannte Produktlebenszyklus auf Folie 228, ist als SVG nachgebaut; die Kurven wurden aus dem Quellraster abgetastet. Dazu kommen drei gekennzeichnete eigene Darstellungen: Preispolitik i–iv, Kreditkartenmarkt und Netzwerkeffekte. Die fünf Aufgaben der Vertiefung Teil 8 stehen in den passenden Teil-8-Sections; die Abbildung zu Aufgabe 4 d ist nachgebaut, Musterlösungen gibt es keine. Sechs neue Wissenschecks ergeben insgesamt 38 Fragen. Das ganze Fach nutzt lokale, tokenbasierte Komponenten (`topics/components/IoekVisuals.jsx`): natürliche Formeltitel in Teil 1–8, Kursroute, Fallleisten und eine Gamma-Skala als Ersatz für die abgeschnittene SpectrumAxis in Teil 7. Alle Texte bleiben erhalten. Einzelheiten und Prüfnachweise: [Teil-9-Notizen](IOEK_TEIL_9_BUILD_NOTES.md).

## Zusammenfassung · 26.12.2026

Eigene Ansicht `?ansicht=zusammenfassung` unter `src/modules/semester-5/industrieoekonomik/zusammenfassung/`. 229 Inhaltsfolien in neun Teilen, rund 396 Minuten Abschreibzeit. Belegt wird mit der gedruckten Folie; die erste Folie von Teil 8 heißt intern `200b`. Stufen, Kerne und Nachweise je Folie stehen in `docs/ioek/zusammenfassung-seiten.json`, geprüft mit `node tools/check-zusammenfassung.mjs --modul industrieoekonomik`. Skriptfehler stehen kurz an der betroffenen Stelle, eigene Rechnungen sind gekennzeichnet.
