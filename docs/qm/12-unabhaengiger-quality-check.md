# Qualitätsmanagement · unabhängige Schlussfreigabe

Stand: 24.11.2026. **PASS.** Die registrierte Gesamtansicht erreicht im dokumentierten Prüfumfang das didaktische, visuelle und strukturelle Referenzniveau von Asset Management Kapitel 5 und Data Science. Aus dieser Prüfung verbleiben keine offenen P1- oder P2-Befunde.

Dieser Prüfer war an der Implementierung der QM-Inhalte und Komponenten nicht beteiligt. Ownership dieses Passes ist ausschließlich dieser Bericht; keine Implementierungsänderungen wurden vorgenommen.

## Preserve-Map

| Zu bewahrender Bestand | Schlussbefund |
| --- | --- |
| Geliefertes Hauptskript und sieben Zusatzseiten | Quellenkarte und Inventare erhalten; Zusatzunterlagen in Kapitel 3 eingeordnet, beide Original-PDFs als Modulquellen verlinkt |
| Acht interne Inhaltsblöcke | Strukturchecker selbst ausgeführt: alle acht vollständigen Bodies sowie ihre Lernanker in der Gesamtansicht erhalten |
| Sieben gewünschte Hauptkapitel | Genau sieben identische Meta-/MDX-Anker; genau diese sieben Einträge im live geprüften Inhaltsverzeichnis |
| Einzige veröffentlichte Lernansicht | `topics/index.js` und `module.js` registrieren ausschließlich `qm-gesamtansicht`; vollständiger Bundle-Vertrag einschließlich Fragen-/Klausurdateien |
| Originaldefinitionen, Formeln, Tabellen und Übungen | Quellgebundene statische Darstellung; keine neue selbst verfasste Prüfung im MDX. Aufgaben ohne Quelllösung bleiben als solche gekennzeichnet |
| Informative Abbildungen und Messwertgrenzen | Native zentrale Visualisierungen; quantitative Rekonstruktionen als solche bezeichnet. Originalbilder auf echte Fotos und Software-Screenshot beschränkt |
| Quellenfehler, Nummernlücken und historische Stände | Sichtbare Einordnung erhalten, einschließlich QFD, SPC, Normständen und fehlenden Foliennummern |
| StudyOS-Gestaltung und Bedienung | Gemeinsame Tokens, Komponenten, Typografie, helle/dunkle Themen und lokale Scrollflächen; keine Topic-Palette und kein Topic-CSS |

## Konkrete Defizitliste und Behandlung

- **P1/P2:** keine neuen offenen Befunde im unabhängigen Schlusslauf. Die früheren fachlichen und visuellen Befunde sind in den Berichten 03, 10 und 11 mit ihren Korrekturen dokumentiert.
- **P3, erledigt:** Die Beschreibungen der komplexen Abbildungen PDF 134/160/165 enthielten technische Implementierungsbegriffe. Der Koordinator hat sie auf studentengerechte Quell- und Messwerthinweise gekürzt. Die aktuellen Texte wurden gelesen; der eigene Live-Test findet den Begriff „warning-Tokens“ im Lerninhalt nicht mehr. Geometrie, Originalbeschriftungen und Messwertgrenzen bleiben erhalten.
- **Kein Defizit:** Breite technische Zeichnungen und Tabellen sind auf Mobilgeräten lokal scrollbar. Eine Verkleinerung auf die volle Gerätebreite würde die Beschriftungen unlesbar machen und fachliche Details verlieren. Der Seitenkörper selbst läuft nicht horizontal über.
- **Kein neuer Inhaltsauftrag:** Zusätzliche Quizfragen oder Klausuren waren nicht Teil der gewünschten ausschließlichen Gesamtansicht. Leere Assessment-Dateien erfüllen hier den Bundle-Vertrag; die Originalübungen stehen im Skript.

## Eigene Prüftiefe

Gelesen: `AGENTS.md`, `DESIGN.md`, vollständige `TOPIC_BUILD_SPEC.md`, Referenzinhalte AM05 und DS01, QM-Quellenkarte, Gesamtmetadaten, Registrierung und Bundle sowie die relevanten zentralen Komponenten `SchematicFigure`, `DataChartImpl` und `FullContentView`. Zusätzlich wurden die Inventar-/Abschlussnachweise 03, 07, 08, 09, 10 und 11 sowie das Kalibrierverfahren für Block 02 ausgewertet.

Eigene visuelle Stichprobe: Gesamtansicht Kapitel 1 auf Desktop, Kapitel 5 auf Mobil dunkel, Kontakte 8/22/38 mit Radar-/Führungsprofilen, SPC, Prozessarbeitsblättern und Normen/Systemen. Die kritischen Quellen PDF 134 und 165 wurden als gerenderte Originalseiten angesehen und mit den finalen Nachbauten verglichen; außerdem wurde die mobile technische Zeichnung PDF 160 gesichtet. Q/T/K-Kreisstruktur, Messkörper, Ringprofile, Skalen und gedruckte Werte bleiben in den geprüften Nachbauten erkennbar erhalten. Es wird keine aus wenigen Profilwerten erfundene Messoberfläche gezeigt.

Eigener Live-Browserlauf gegen die tatsächlich registrierte Gesamtansicht, jeweils nach Abschluss der asynchronen Diagrammrenderings:

| Prüfung | Desktop 1440 px, hell | Mobil 390 px, dunkel |
| --- | --- | --- |
| Gerenderte Figuren | 326 | 326 |
| Hauptkapitel / TOC-Einträge | 7 / 7 | 7 / 7 |
| Dokumentoverflow | keiner | keiner |
| JavaScript-Pageerrors | 0 | 0 |
| KaTeX-Fehler | 0 | 0 |
| Nicht geladene Originalbilder | 0 | 0 |
| Erneuter gezielter Sprung zu Kapitel 2 | Zieloberkante 111,56 px | Zieloberkante 112,45 px |
| Historische Quellenhinweise sichtbar | ja | ja |

Der erste Browserversuch scheiterte am PowerShell-Encoding eines deutschen Selektors. Der mit ASCII-Selektoren wiederholte Lauf war erfolgreich; dies war kein Appfehler. `node tools/check-qm-overview.mjs` wurde selbst erfolgreich ausgeführt: eine registrierte Ansicht, sieben Hauptkapitel, acht vollständig erhaltene Quellblöcke, keine offenen Komponentenmarker.

## Ergänzende Teamnachweise und Referenzvergleich

Die vom Koordinator bereitgestellten Endberichte wurden geprüft und als solche übernommen: globaler Lint ohne Fehler bei vier bestehenden Warnungen, erfolgreicher Production-Build, beide PDF-Quellen HTTP 200 und erfolgreiche Erledigt-Umschaltung. Der umfassendere Browserbericht meldet in beiden Themen zusätzlich null SVG-Randclips und null zu kleine SVG-Textlabels. Diese vollständigen Labelscans wurden in diesem Pass nicht ein weiteres Mal unabhängig wiederholt.

Bericht 10 dokumentiert das Gesamt-Render-Screening, Bericht 11 die unabhängigen Zahlen-/Quellenstichproben der Bestandsblöcke 01/04/05. Die präzise dort benannten Prüftiefengrenzen gelten fort. Die Angaben der Builder, alle zugewiesenen Quellseiten vor dem Aufbau als Bilder gelesen zu haben, werden nicht als eigene zweite vollständige Quellensichtung ausgegeben.

Gegenüber AM05 und DS01 erfüllt QM dieselben wesentlichen Qualitätsmerkmale: stoffgerechte statt schematisch wiederholte Visualisierungen, klare Hierarchie, kompakte Lernblöcke, gekennzeichnete Prüfungsaspekte, sichtbare Quellenbezüge und keine Click-Walls für Lehrinhalt. Die komplexen Zeichnungen erhalten ihre Struktur, während die gemeinsame Palette den langen Gesamttext zusammenhält. Die sieben abschließenden Kernaussagen, Prüfungsfelder und fachlichen Verwechslungsfallen sind über das gesamte Modul ausgewogen verteilt.

## Grenzen der Freigabe

Dies ist eine unabhängige Schlussbewertung mit gezielten eigenen Inhalts-/Bild-/Browserstichproben und transparenter Übernahme der vollständigen Teamnachweise. Eine zweite unabhängige Prüfung jedes Details sämtlicher 334 Quellseiten oder eine externe fachliche Aktualisierung historischer Normen wird nicht behauptet. Die Rasterauflösung der Quellen begrenzt die Kantenglätte der digitalisierten technischen Konturen. Diese Grenzen sind dokumentiert und stehen der Freigabe auf dem geforderten StudyOS-Referenzniveau nicht entgegen.
