# QM 04 · vollständiges Abbildungsinventar

Builder: Koordinator selbst in Rolle `studyos-pdf-topic-builder` (keine freien Unteragent-Slots). Separater Fidelity-/Quality-/Exam-Durchlauf folgt zentral. Inventar nach Sichtung aller Seiten, vor Erstellung der MDX angelegt.

Quelle: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, PDF-Seiten **174–193 (1-basiert)**. Stand V 2.0/Oktober 2025, Prof. Dr. Markus Kleinschwärzer. Keine externen Fakten. Bildansichten temporär `tmp/qm/04-page-174.png` bis `04-page-193.png`. Keine dieser Dateien wird im Topic importiert. Wiederkehrendes HBW-Logo, Kopf-/Fußgestaltung und Schatten sind Dekoration (D).

| PDF | gedruckte Folie | Vollständiger Bildbefund / informative Struktur | Umsetzung |
|---|---|---|---|
| 174 | 193 | Kapiteltitel Prozessmanagement, Hochschule/Dozent; Fotostreifen und Logo dekorativ. | Text einordnen; Fotos D. |
| 175 | 194 | Agenda: Basis des Prozessmanagement; Prozesse definieren, bewerten, lenken; Prozesskettenabsicherung. | Card; kein quantitatives Diagramm. |
| 176 | 196 | Vollständige Prozessdefinition im Bild; Lieferant → Input → Tätigkeit → Output → Kunde, Grenzen nach Lieferant und vor Kunde. | B: DefinitionBox + Diagram mit Prozessgruppierung. Quelle Benes, Groh 2011. |
| 177 | 197 | Kundenanfrage/Service-Wartung: Vergabe, Anfrage, Service, Datenbanken, Entscheidung Konzept ja/nein, Auftragseingabe, Konzept mit Kunden, ggf. Besuch, Angebot erstellen/versenden, Personal/Termin, Durchführung, Rückführung Kunde. | B: Diagram mit allen Knoten und Quellverbindungen; Grenzen des im Text beschriebenen Prozesses zusätzlich erläutern. Benes, Groh 2011. |
| 178 | 198 | ISO 9000:2005-Modell; vier Prozessbereiche im Verbesserungskreis, linke/rechte Kunden, Anforderungen/Eingabe, Produktrealisierung, Produkt/Ergebnis, Zufriedenheit; Information gestrichelt, Wertschöpfung durchgezogen. | B: Diagram mit Gruppierung, Kreislauf und differenzierten Kanten; Normjahr unverändert. |
| 179 | 200 | Organigramm Geschäftsleitung, I/II/III und unbeschriftete Unterkästen, überlagert mit Prozess 1/2 und drei Schnittstellenhinweisen. | B: SchematicFigure, Layout schematisch, zwei unterscheidbare Pfade. Frühmeldung GAP 200; durch neue API auflösbar. Benes, Groh 2014. |
| 180 | 202 | Links Audit-Prozessfluss mit Entscheidungen und Rückschleifen; rechts drei Swimlanes Geschäftsleitung / Entwicklung und Konstruktion / Produktmanagement mit Produktentwicklung und Freigabe. | B: links Diagram, rechts SchematicFigure mit festen Bahnen und ja/nein-Kanten. Frühmeldung GAP 202-swimlane; neue API. |
| 181 | 203 | Fünfstufige Treppe, x Phasen, y Prozessorientierung; Identifikation/Abgrenzung, Analyse Ist, Konzeption Soll, Realisierung Verbesserungspotential, Validierung. Keine Zahlenwerte. | B: SchematicFigure; Layoutkoordinaten keine Messwerte. GAP 203 durch neue API. Wag01. |
| 182 | 204 | Systemebenen A/B/C, Umsystem links/rechts; Unter-Systeme in B, Detailnetzwerke in C, Abwärtspfeil Detaillierungsgrad. | B: Diagram mit Ebenengruppen, Verfeinerungskanten und vollständigem Erklärungstext. Schö00. |
| 183 | 205 | Sechs Detaillierungsebenen: zwei Pfeilketten, zwei Swimlanes, zwei Flussdiagramme; selektierte Kästen und Zoom-Zuordnungen; sämtliche Ziele rechts. | B: SchematicFigure + DataTable der sechs vollständigen Ziele. GAP 205 durch neue API. AUDI AG-intern. |
| 184 | 207 | Prozesslandschaft: 11–15 Führung, 21–25 Kern, 31–35 Unterstützung; 41 Zielvereinbarung, 42 Berichtswesen/Reviews, 43 Kommunikation und Informationsmanagement als quer verbindende Bänder. | B: SchematicFigure mit überlagerten Bereichen und IDs; kein Ersatz durch reine Liste. Benes, Groh 2014. |
| 185 | 208 | Angebotsphase: Kundenlastenheft/Kundenanfragen → Angebot/Zielpreis/Prototyp/Serienauftrag; Projektstart/Produktangebotskonzept-Zielpreisfindung/Projektende; parallele QM-Aufgaben, Konzeptdetaillierung, Kalkulation, Muster, Angebotsfreigabe/-abgabe/Verhandlung, Serienentwicklungsbeauftragung. | B: Diagram, alle Aufgaben und Schnittstellen. Benes, Groh 2012. |
| 186 | 209 | Turtle: Kunde/Input → Prozess (Risiken, Verantwortlicher) → Output/Kunde; oben links Womit/Ausrüstung/Einrichtung, oben rechts Mit wem/Schulung/Wissen/Fähigkeiten, unten links Womit/Leistungsindikatoren, unten rechts Wie/Methoden/Verfahren/Anweisungen. Schildkröte nur Hintergrundmetapher. | B: SchematicFigure räumlich gleich; Schildkrötenbild D. Zweimal „Womit?“ quellgetreu erhalten. Benes, Groh 2014. |
| 187 | 211 | Zwölfachsiges Radar; Management links, Ergebnisse rechts; Skala 0–10, Einerschritte, 5/10 beschriftet; gefülltes Profil ohne gedruckte Einzelwerte. | A: neue DataChart type=radar. Werte aus kalibrierter Pixelanalyse, siehe unten. GAP 211 durch zentrale API aufgelöst. Ben9.1. |
| 188 | 212 | Textbeispiel neue Produktionstechnologie: Prozessverantwortlichen rechtzeitig informieren; Investitions-/Installations- und Weiterbildungsmaßnahme; Kriterium Prozessführung. Präsentations-Clipart dekorativ. | Card/Timeline; Clipart D. |
| 189 | 213 | Regelkreisschema Prozessplanung/-steuerung/-kontrolle; Mengengerüst/Soll/Ist/Messdaten, Änderungen/Abweichungen, Maßnahmen, Definition/Ausführung/Abschluss, Kunde links/rechts, Legende. | B: Diagram mit Informations-/Steuerkanten, Kategorien und allen Begriffen. Bur07. |
| 190 | 214 | Qualitatives Zeit-/Kontrollgrößendiagramm mit Soll gestrichelt, drei Istverläufen, 100%-Linie, zwei Erkennungszeitpunkten und Verzögerungs-Doppelpfeilen. | B: SchematicFigure, keine quantitativen Datensätze; Geometrie schematisch. GAP 214 durch neue API. Bur07. |
| 191 | 216 | Vier technische Schemata: SPC Stichprobe + Rückkopplung; KPR 100%-Prüfung + Rückkopplung; SQÜ Stichprobe + gut/schlecht-Sortierung; KQÜ Prüfautomat 100% + Sortierung. Maschinen/Messgeräte/Personen sind Symbolbilder. | B: vier native Diagramme, Symbolbilder durch Funktionslabels erklärt, keine Assets. Benes, Groh 2011. |
| 192 | 217 | Regelkreis: Störgröße (Material/Vorschub/Drehzahl/…), Regelstrecke, Maßsystem, Werkstück; Regelgröße (Durchmesser/Rauhtiefe/…), Prüfplan, Führungsgröße (Sollwert/…), Regler, Stellgröße (Vorschub/Drehzahl/Kühlung/…). Unterer Detailkreis: Regelkarte führen → analysieren → Stellgröße ermitteln; zwei unskalierte Mini-Kurven. | B: Diagram für Regelkreis und SchematicFigure für qualitative Mini-Kurven; Maschinen/Computer/Messgeräte durch Funktionslabels. Benes, Groh 2011. |
| 193 | 218 | SPC-Linienkarte: x Nr. 3–10 / 08:30–10:15, y x̄ mit 29,2/29,4/29,6/29,8. Gedruckt 29,736 OEG, 29,264 UEG; gezeichnete Positionen weichen ab. Acht unbeschriftete Punkte. Werkzeug-Clipart D. | A: DataChart line, exakte gedruckte Labels/Zeiten; kalibrierte Punkte und geometrische Grenzpositionen ausdrücklich rekonstruiert, Widerspruch hervorgehoben. Benes, Groh 2011. |

## Datengewinnung: Radar PDF 187 / Folie 211

Keine gedruckten Einzelwerte, keine PDF-Vektoren der Kurve: Grafik ist Raster xref 1756 (1309×718). Mittelpunkt (651,356). Zehnerachsen aus Strichmarkierungen: oben (651,86), rechts (901,356), unten (651,623), links (398,356). Übrige Achsen einzeln über ihre Strichrichtungen kalibriert, um die Rasterverzerrung zu berücksichtigen. Schwarze Achsenpixel wurden innerhalb eines schmalen Streifens mittels Hauptachsenanpassung bestimmt; blaue Flächenpixel abseits schwarzer Tickmarks liefern die Polygon-Grenze. Alle Koordinaten hier Pixel im Originalraster, keine inhaltlichen Messdaten.

| Achse ab oben im Uhrzeigersinn | kalibrierter Rasterwert | Rekonstruktion auf sichtbarer Einerschritt-Skala |
|---|---:|---:|
| Prozessgeschwindigkeit | 8,94 | 9 |
| Prozessflexibilität | 4,92 | 5 |
| Kundenzufriedenheit | 6,90 | 7 |
| Prozesskosten | 3,94 | 4 |
| Prozessqualität | 6,94 | 7 |
| Prozessstabilität | 6,86 | 7 |
| Prozesseffizienz | 4,93 | 5 |
| Qualitätsnachweis | 7,73 | 8 |
| Prozessmessung | 8,87 | 9 |
| Prozessabstimmung | 3,06 | 3 |
| Prozessgestaltung | 4,05 | 4 |
| Prozessführung | 6,84 | 7 |

Die ganzzahligen Rekonstruktionen runden bewusst auf die sichtbaren Einerschritte, maximale Abweichung zum Pixelbefund 0,27. Keine Behauptung gedruckter Originalwerte. Im Topic steht die Kennzeichnung am Diagramm und im Erläuterungskasten. Die Grafik ist ein illustratives Bewertungsprofil ohne benanntes Unternehmen; keine allgemeingültigen Sollwerte daraus ableiten.

## Datengewinnung: SPC PDF 193 / Folie 218

Raster xref 1795, 1063×482. Kalibrierung y=73 → 29,8; y=342 → 29,2. Daher `Wert = 29,8 − (y−73) × 0,6/269`. Acht blaue Punktmitten: (215,162), (289,206), (360,188), (432,233), (506,206), (577,252), (650,270), (723,297). Auf zwei Dezimalstellen abgeleitet: **29,60; 29,50; 29,54; 29,44; 29,50; 29,40; 29,36; 29,30**. Gegenprobe: Punkt 3 liegt auf der gedruckten 29,6-Gitterlinie, Punkt 8 auf 29,4. Rasterauflösung begrenzt die Genauigkeit (etwa einige Tausendstel).

Die roten Linien liegen bei y≈103 und y≈334, entsprechend ≈29,733 und ≈29,218. Diese geometrischen Positionen werden getrennt von den unverändert gedruckten Labels **29,736 OEG / 29,264 UEG** behandelt. Besonders die untere Linie widerspricht dem Zahlenlabel. Keine stille Korrektur.

## Quellenprobleme / Grenzen

- Gedruckte Folien: 193, 194, 196, 197, 198, 200, 202, 203, 204, 205, 207, 208, 209, 211, 212, 213, 214, 216, 217, 218. Fehlende Nummern sind nicht im zugewiesenen PDF-Ausschnitt vorhanden, keine erfundenen Ergänzungen.
- Überblick Phase 3/4 weicht von Detailüberschriften ab; beide Lesarten werden genannt.
- Phase 5 nur im Überblick, Prozesskettenabsicherung nur als Agendapunkt. Keine weiterführende Darstellung im zugewiesenen Ausschnitt.
- Text PDF 177 endet bei Personal-/Terminplanung, Diagramm zeigt zusätzlich Durchführung und Rückführung zum Kunden. Beide Ebenen bleiben erläutert.
- Turtle-Frage unten links lautet tatsächlich „Womit?“; nicht eigenmächtig in „Woran?“ ändern.
- Die Quelle schreibt „Rauhtiefe“ und verwendet SQÜ/KQÜ; quellgetreu erhalten.
- Unbeschriftete Diagrammknoten bleiben unbeschriftet; keine erfundenen Aufgaben.
