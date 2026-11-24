# QM 06 – zentrale Komponentenlücken

Quelle: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, ausschließlich PDF-Seiten 235–263 (1-basiert). Alle Seiten als Bild geprüft. Keine Bildassets im Topic. IDs beziehen sich auf gedruckte Foliennummern.

## qm-qualitaetstechniken-folie-283 – House of Quality

PDF 249 / Folie 283 sowie PDF 250–251 / Folien 284–285 (Schritthervorhebungen). Benötigt eine generische HouseOfQuality-Komponente: Dach „Korrelation der WIE’s“ über Kopf „WIE erfüllen wir die Forderungen?“, links „WAS fordern die Kunden?“ mit Eingangspfeil, darunter „WIEVIEL? WIEGUT?“, zentral „Unterstützungsgrad der WIE’s zu den WAS’s“, rechts „WARUM müssen wir verbessern?“ und Ausgangspfeil; unten „WIE VIEL wollen wir zu den WIE’s erreichen?“. Horizontaler Pfeil „Markt“ von links durch Matrix nach rechts, vertikal „Technik“ vom Kopf nach unten. Schritt 1 hebt linke Anforderungsspalten hervor; 2 Kopf und erste untere Zeile; 3 Kopf und zwei untere Zeilen; 4 Dach und Zentralmatrix; 5 rechte Vergleichsspalte und unterste Zeile; 6 gesamtes Haus. Vorhandene Diagram/Columns können Beziehungen erklären, verlieren aber die informative Haus-/Matrix-Topologie. DataTable hat kein Korrelationsdach und keine orthogonalen Randgruppen. Vorschlag: generische HouseOfQuality (mit optionaler Schritthervorhebung).

## qm-qualitaetstechniken-folie-287 – vollständiges QFD-Maushaus

PDF 253–254 / Folien 287–288. Dieselbe zentrale Erweiterung wie oben, mit Dach und zwei Vergleichsprofilen. Spaltenreihenfolge: Kraftaufwand, Tastendruck, zerlegbar, Ergonomie, Abmessung, Verriegelter Ball. Änderungsrichtung: ↓, ↓, ○, ○, ↓, ○; Legende ↓ minimieren / ↑ maximieren / ○ Vorgabeziel. Zeilen mit Gewicht und Matrixwerten (⊙ stark=9, ○ mittel=3, △ schwach=1, leer keine=0):

| WAS | Gewicht | Kraft | Taste | zerlegbar | Ergonomie | Abmessung | Ball |
|---|---:|---|---|---|---|---|---|
| Leicht beweglich | 8 | ⊙ | | | | ○ | |
| Klemmt nicht | 5 | ○ | | | | | |
| Leicht zu klicken | 4 | | ⊙ | | △ | | |
| Liegt gut in der Hand | 4 | | | | ⊙ | ⊙ | |
| Leicht zu reinigen | 2 | | | ⊙ | | | |

Dach-Legende: ⊕ stark positiv, + positiv, − negativ, ⊖ stark negativ. Dachbelegung bitte anhand gerendertem PDF 253 prüfen (Rasteroriginal, keine gedruckten Zahlen). Sichtbare Zeichen liegen nur in den ersten fünf Merkmalspaaren; kein Korrelationswert darf aus einer Textannahme ergänzt werden. Exakte Zellzuordnung wird im weiteren Builder-Verlauf ergänzt.

Gedruckte Spaltenergebnisse: absolut **87, 36, 18, 40, 36, 24**; relativ **49, 14, 7, 16, 14, 10 %**; Schwierigkeitsgrad **9, 10, 1, 1, 8, 1**. Zielwerte: „Reduzierung auf 345 Pa“, „Reduzierung auf 235 Pa“, „Nicht verändern“, „Nicht verändern“, „Längenänderung auf 10 cm“, „Nicht verändern“. Quellfehler erhalten: Text PDF 252 nennt für Kraftaufwand 31 %, Tabelle 49 %; die Prozentzeile summiert sich zu 110 %. Weitere Widersprüche zwischen Matrix und Spaltenergebnissen nicht korrigieren.

Rechter Vergleich „Vergleich zum Wettbewerb“, Skala 1–6 (schlechter → besser), Serien △ eigene Maus, × Systec, ○ Comtec. Unten „Technischer Vergleich zum Wettbewerb“, Skala 1–6 (schlechter → besser), dieselben Symbolserien. Profile sind Rasterlinien, keine gedruckte Datentabelle: Werte ausschließlich kalibriert rekonstruieren und als rekonstruiert kennzeichnen. PDF 253 zeigt Dach und oberen Profilteil, PDF 254 den vollständigen unteren Teil. DataChart hat keine horizontale Profilmatrix mit angekoppeltem Haus; DataTable allein verliert Dach und Profile. Vorschlag: HouseOfQuality + optionale Profile.

## qm-qualitaetstechniken-folie-295 – formcodierte Telefonstecker

PDF 259 / Folie 295. Technische Zeichnung (kein Foto): links N-codiert, Mitte sechspolige Anschlussdose mit Positionsnummern 1–6, rechts F-codiert; Steckerseiten und Buchsen tragen unterschiedliche mechanische Kerben, N/F-Zuordnung muss erhalten bleiben. Beschriftung „Sicherheit für Funktion“. Die Codierung selbst ist informative Geometrie. Diagram kann sie nicht als mechanische Form wiedergeben, EconDiagram hat fest eingebaute Achsen; keine Topic-SVG zulässig. Vorschlag: generische KeyedConnectorDiagram-Komponente oder eine zentrale technische Zeichnung mit tokenisierten Pfaden; Geometrie aus PDF 259 nachzeichnen, keine elektrischen Funktionen ergänzen. Tankstutzen- und Geldautomatenfotos werden dagegen textlich erklärt.

## qm-qualitaetstechniken-folie-297 – gekoppelte Verlust-/Verteilungsabbildung

PDF 261 / Folie 297. Drei vertikal gekoppelte Koordinatenräume mit gemeinsamer Merkmalsachse: oben schmale Glockenkurve Prozess A links vom Zielwert, Mitte gleich breite Glockenkurve Prozess B am Zielwert, unten parabelförmige Verlustkurve. Durchgehende gestrichelte Vertikalen: Unterer Grenzwert, Zielwert, Oberer Grenzwert. Rote Projektionen von A und grüne von B bis auf die Verlustkurve, rote Fläche „Verlust A“, kleinere grüne „Verlust B“. Gleiche Streubreite beider Verteilungen; keine numerischen Skalen oder Formel in der Quelle. DataChart/EconDiagram können Einzelkurven, aber nicht die gekoppelten Teilachsen und Projektionsflächen mit konsistenter Achse darstellen. Vorschlag: generische DistributionLossDiagram-Komponente (tokenisierte Kurven, gemeinsame symbolische Achse). Keine erfundenen Mittelwerte/Standardabweichungen.

## qm-qualitaetstechniken-folie-298 – robuste Prozessübertragung

PDF 262 / Folie 298. Achsen: x Prozessparameter, y Zielgröße; anfangs steile, dann abflachende steigende blaue Übertragungskurve. Zwei gleich breite Parameterverteilungen auf x: rot links im steilen Bereich, grün rechts im flachen Bereich. Senkrechte und waagerechte gepunktete Projektionen begrenzen jeweilige Streubreiten. Auf y eine breite rote Verteilung „nicht robust“ und schmale grüne „robust“. Keine Skalenwerte. EconDiagram unterstützt Linien/Flächen, aber Verteilungen auf den beiden Achsen und Projektionstopologie fehlen als sichere generische API; DataChart hat keine Randverteilungen. Vorschlag: generische TransferDistributionDiagram-Komponente, alternativ EconDiagram zentral um Randverteilungen und Projektionsbänder erweitern. Alle Geometrie aus Quellbild, keine numerischen Prozessparameter erfinden.

## Status

Diese sechs Marker werden im MDX gesetzt. Text, Tabellen und Entscheidungsabläufe werden parallel nativ fertiggestellt. Gemeinsame Komponenten bleiben unverändert. Die Diagramme ohne Zahlenskalen sind qualitative Quellabbildungen; geometrische Rekonstruktionen dürfen keine Messwerte vortäuschen.


## Abschluss 24.11.2026

Alle sechs ehemaligen Gaps sind geschlossen: QFD-Haus und Schritthervorhebungen, Maushaus mit Korrelationsdach, Telefonstecker, Taguchi-Verlustverteilungen und robuste Prozessübertragung verwenden die inzwischen vorhandene zentrale SchematicFigure. Diagrammprofile bleiben DataChart. Keine COMPONENT-GAP-Marker im Topic. Keine neue Komponente erforderlich.
