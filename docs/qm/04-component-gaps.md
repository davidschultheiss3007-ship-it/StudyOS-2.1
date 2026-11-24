# QM 04 · zentrale Komponentenlücken

## Abschlussstatus Builder

**Alle sechs früh gemeldeten Fähigkeiten sind im Topic nativ umgesetzt. Keine offene Library-Delegation und keine verbleibenden COMPONENT-GAP-Marker.** Die zentrale Erweiterung durch den Nutzer hat die Umsetzung ermöglicht; der Builder hat keine gemeinsame Komponente verändert.

| Früher Gap | Umsetzung im Topic | Restprüfung |
|---|---|---|
| Folie 200: Organigramm mit Prozesspfaden | SchematicFigure, gemeinsame räumliche Knoten, zwei Pfadarten, drei Schnittstellenhinweise | unabhängiger Quellen-/Browserabgleich |
| Folie 202: Swimlane | SchematicFigure, feste Verantwortungsbahnen und Rückkopplungen | unabhängiger Quellen-/Browserabgleich |
| Folie 203: Phasentreppe | SchematicFigure, fünf steigende Stufen, beide Achsen, vollständige Phasenlabels | unabhängiger Quellen-/Browserabgleich |
| Folie 205: Detaillierungsebenen | SchematicFigure mit sechs Ebenen und Zoomlinien, vollständige Zieltexte zusätzlich DataTable | unabhängiger Quellen-/Browserabgleich |
| Folie 211: Radar | DataChart type='radar', minWidth=960, yDomain 0–10, zwölf kalibrierte Werte | unabhängiger Quellen-/Browserabgleich |
| Folie 214: Maßnahmenzeitpunkte | SchematicFigure mit qualitativen Kurven, Soll/Ist, 100%, Erkennungspfeilen und Verzögerungs-Doppelpfeilen | unabhängiger Quellen-/Browserabgleich |

Die folgenden Abschnitte dokumentieren die ursprüngliche frühe Lückenmeldung und ihre Quellenanforderungen. Die damaligen Aussagen zur fehlenden API sind durch die oben genannte Umsetzung überholt. Geometrie ist im Topic ausdrücklich schematisch gekennzeichnet; sie stellt keine quantitative Datenreihe dar. Radar-Kalibrierung und SPC-Datengewinnung sind dauerhaft in `04-abbildungsinventar.md` dokumentiert.

Quelle ausschließlich `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`. PDF-Seiten sind 1-basiert; gedruckte Foliennummern gesondert angegeben. Alle 20 Seiten wurden als Bild geprüft. Keine Originalbilder in den Lerninhalt übernehmen. Nachstehende Marker werden im Topic an der jeweiligen Position gesetzt. Text und Beschriftungen bleiben daneben vollständig verfügbar.

## qm-prozessmanagement-folie-200 · PDF 179 · Organigramm mit Prozessüberlagerung

- Typ: Organigramm mit zwei darüberliegenden, abteilungsübergreifenden Pfaden.
- Geschäftsleitung über Abteilung I, II, III. Jede Abteilung hat zwei untergeordnete Spalten; linke Spalte jeweils zwei Kästen, rechte jeweils drei. Kästen unterhalb der Abteilungsnamen sind unbeschriftet.
- Prozess 1 (durchgezogen): von links in Abteilung I, durch deren Abteilungskasten; Zickzack in der rechten unteren I-Spalte; weiter zum oberen linken II-Kasten, zum mittleren rechten II-Kasten, zum oberen linken III-Kasten, zum mittleren linken III-Kasten, zum oberen rechten III-Kasten, nach rechts hinaus.
- Prozess 2 (gestrichelt): von links zum oberen linken I-Kasten, darunter zum unteren linken I-Kasten, zum oberen rechten I-Kasten, zum mittleren und unteren rechten I-Kasten, zum oberen linken II-Kasten, zum oberen rechten II-Kasten, zum mittleren rechten II-Kasten, zum unteren linken II-Kasten, zum unteren rechten II-Kasten, zum mittleren linken III-Kasten, zum mittleren rechten III-Kasten, nach rechts hinaus.
- Rote Hinweispfeile mit Text „Schnittstelle zweier Prozesse“ zeigen auf den oberen rechten I-Kasten sowie die gemeinsamen mittleren Knoten in II und III.
- Diagram/DecisionTree können das Organigramm zeichnen, aber keine zwei unabhängigen Pfade über dieselben räumlich festgelegten Knoten legen. Vorschlag: generisches Organigramm mit Overlay-Pfaden; Labels, Zuordnung und Stricharten müssen erhalten bleiben. Original: Benes, Groh 2014.

## qm-prozessmanagement-folie-202-swimlane · PDF 180 · Schwimmbahnendiagramm

- Drei durchgehende vertikale Bahnen: Geschäftsleitung | Entwicklung und Konstruktion | Produktmanagement.
- Produktmanagement: Portfolio → Produktplanung. Entwicklung: Produktfindung ↔ Produktplanung; Produktfindung → Entwicklungsvorschlag → Entscheidung.
- Entwicklungsvorschlag → Geschäftsleitung; Geschäftsleitung → Entscheidung und → Freigabe (Entscheidungsraute in Entwicklung).
- Entscheidung: ja → Produktentwicklung (Entwicklung), nein → Produktplanung. Produktplanung → Produktverfolgung (Produktmanagement); Produktverfolgung → Produktentwicklung. Produktentwicklung → Freigabe; Produktüberwachung (Produktmanagement) → Produktentwicklung. Freigabe: nein → Produktplanung, ja → Freigabe (Rechteck in Entwicklung).
- Zusätzlich führt die linke obere Verbindung der Produktplanung zur Geschäftsleitung. Die Abbildung erhält ihre Rückkopplungen; nicht als reine lineare Schrittfolge umdeuten.
- Diagram mit Mermaid-Subgraphs gruppiert Knoten, garantiert aber keine durchgehenden Verantwortungsbahnen und festen Zeilen. Vorschlag: zentrale Swimlane-Komponente mit lanes/nodes/edges, Entscheidungsrauten, ja/nein und Rückkanten. Das linke Audit-Flussdiagramm derselben Folie wird mit vorhandener Diagram-Komponente gebaut.

## qm-prozessmanagement-folie-203 · PDF 181 · Fünfstufiges Treppenschema

- Achsen: horizontal „Phasen“, vertikal „Prozessorientierung“; keine numerischen Skalen.
- Fünf aneinanderliegende, ansteigende Stufen, je ein Aufwärtspfeil zur nächsten: Phase 1 Identifikation und Abgrenzung; Phase 2 Analyse „Ist“-Prozesse; Phase 3 Konzeption „Soll“-Prozesse; Phase 4 Realisierung „Verbesserungspotential“; Phase 5 Validierung der Ergebnisse.
- Timeline/Diagram erhalten die Reihenfolge, aber nicht den durch Stufen und Achsen transportierten Zusammenhang. EconDiagram hat Flächen und Achsen, erfordert aber manuelle numerische Koordinaten; keine erfundenen Messwerte einführen. Vorschlag: generisches Staircase-/MaturityDiagram mit kategorischen Stufen und Achsenlabels. Quelle: Wag01. Kein Säulendiagramm mit erfundenen Werten.

## qm-prozessmanagement-folie-205 · PDF 183 · Sechs Detaillierungsebenen mit Zoom-Verknüpfungen

- Links durchgehender Abwärtspfeil „Zunehmende Detaillierung“, Ebenen 1–6, je horizontale Trennlinie.
- Ebene 1: vier Chevron-Prozesse, zweiter hervorgehoben. Ziel: Darstellung der obersten Prozesslandschaft (Pfeilkette).
- Ebene 2: drei Chevrons; erster hervorgehoben; Zoom-Linien aus dem zweiten Prozess von Ebene 1 begrenzen diese Ebene. Ziel: Darstellung der wertschöpfenden Prozesse (Pfeilkette).
- Ebene 3: Bahnen A I/A II/A III; verknüpfte Rechtecke mit Abzweigung oben, ein mittlerer rechter Prozess hervorgehoben. Ziel: Darstellung der Verknüpfung, Zuständigkeiten, Rollen, Lenkung (Schwimmbahnendiagramm).
- Ebene 4: Bahnen B I/B II/B III, verzweigter Prozess mit einem hervorgehobenen mittleren Schritt; Zoom aus Ebene 3. Ziel: Detaildarstellung der Verknüpfung, Zuständigkeiten, Rollen, Lenkung (Schwimmbahnendiagramm).
- Ebene 5: vier Rechtecke, davon eines als unterer Umweg; dieser hervorgehoben; Zoom aus Ebene 4. Ziel: Prozessablauf, operative Prozessschritte (Flussdiagramm).
- Ebene 6: vier Rechtecke, die mittleren beiden nach unten versetzt; Zoom aus Ebene 5. Ziel: Teilprozessablauf, operative Prozessschritte, Verfahrensanweisungen (Flussdiagramm).
- Diagram/Timeline/DataTable verlieren die geometrische Zuordnung von markiertem Prozess und seiner nächsten Detailansicht. Tabelle mit allen sechs Zielen wird bereits eingebaut. Vorschlag: generische DrilldownHierarchy, ggf. kombiniert mit zentralen Swimlanes. Quelle: AUDI AG-intern. Unbeschriftete Kästen nicht mit erfundenen Tätigkeiten füllen.

## qm-prozessmanagement-folie-211 · PDF 187 · Radarprofil

- Typ: zwölfachsiges Radar-/Netzdiagramm, ein gefülltes Profil. Skala 0–10, Einerschritte, 5 und 10 beschriftet; oben beginnend im Uhrzeigersinn:
  1. Prozessgeschwindigkeit; 2. Prozessflexibilität; 3. Kundenzufriedenheit; 4. Prozesskosten; 5. Prozessqualität; 6. Prozessstabilität; 7. Prozesseffizienz; 8. Qualitätsnachweis; 9. Prozessmessung; 10. Prozessabstimmung; 11. Prozessgestaltung; 12. Prozessführung.
- Rechte Gruppe einschließlich oberer/unterer Achse: „Ergebnisse des Prozesses“. Linke Gruppe: „Management des Prozesses“. Vertikale Trennung außerhalb des Kreises oben/unten.
- Keine gedruckte Wertetabelle! Profil muss kalibriert aus Rasterdaten rekonstruiert und so gekennzeichnet werden. Raw-Raster im PDF: xref 1756, 1309×718 Pixel. Temporäre lokale Ansicht `tmp/qm/04-raw-187.png`; Mittelpunkt (651,356), obere 10-Markierung (651,86), rechte 10-Markierung (902,356), untere (651,623), linke (398,356). Wegen Rasterverzerrung Achsen einzeln kalibrieren, nicht einen einheitlichen Kreisradius annehmen. Polygon-Ecken sind direkt an den Achsen erkennbar; keine bloß per Auge geschätzten Scores verwenden.
- DataChart unterstützt line/bar/area/scatter, kein Radar; ScaleProfile wäre ein anderer Diagrammtyp. Vorschlag: zentrale RadarChart mit exakten Labels, Achsenreihenfolge, Gruppenlabels und Achsenskalierung. Quelle: Ben9.1. Noch keine verifizierte numerische Datenreihe freigegeben.

## qm-prozessmanagement-folie-214 · PDF 190 · Maßnahmenzeitpunkte und Verzögerung

- Typ: schematisches Mehrkurven-Zeitdiagramm, x „Phasen“, y „Kontrollgröße“, einzige numerische y-Beschriftung „100%“; keine numerische x-Skala.
- Gestrichelter Sollverlauf steigt vom Ursprung asymptotisch bis 100 %. Istverlauf 1: frühzeitige Maßnahmenergreifung, erreicht ebenfalls 100 %. Istverlauf 2: zu späte Maßnahmenergreifung, endet über 100 %. Verlauf 3: unkontrolliert, am höchsten.
- Zwei vertikale Pfeile unter x-Achse: „Erkennungszeitpunkt der Planabweichung“ (früh/spät). Jeweils rechts daneben weiteres vertikales Lot und horizontaler Doppelpfeil für die „Verzögerungszeit“. Frühe Maßnahme wirkt unterhalb der 100%-Linie, späte erst nach deren Überschreitung. Alle drei Istkurven besitzen anfangs denselben Verlauf.
- Keine Zahlen für Endwerte oder Zeitpunkte erfinden. Original-Raster xref 1776, 1294×690. EconDiagram kann Kurven, symbolische Ticks und Hilfslinien, aber keine gerichteten Doppelpfeil-Annotationen außerhalb der Achse oder mehrfach gestrichelte/benannte Kurvenlegende. Vorschlag: abwärtskompatible Annotation-/Pfeil-Erweiterung von EconDiagram; Kurven aus PDF-Raster geometrisch rekonstruieren, Koordinaten ausdrücklich nur als Bildkoordinaten kennzeichnen. Quelle: Bur07.

## Weitere Quellenbesonderheiten (keine Library-Lücke)

- PDF 181/Folie 203 nennt Phase 3 „Konzeption Soll-Prozesse“ und Phase 4 „Realisierung Verbesserungspotential“; Detailfolien 211/213 nennen sie „Prozesse bewerten“ bzw. „Prozesse lenken und überwachen“. Im Topic sichtbar kennzeichnen.
- PDF 184/Folie 207: vertikale Spalte „43 Kommunikation und … Informationsmanagement“ ist durch das Kernprozessband unterbrochen; die Gesamtbeschriftung muss über/unter dem Band erhalten bleiben.
- PDF 193/Folie 218: gedruckte UEG 29,264 liegt im Raster deutlich tiefer (nahe 29,22); OEG 29,736 liegt ebenfalls nicht exakt auf dem aus Achsen abgeleiteten Niveau. Gedruckte Werte bleiben maßgeblich, Widerspruch ausdrücklich nennen. Datenpunkte sind nicht numerisch beschriftet und müssen kalibriert abgeleitet werden.
