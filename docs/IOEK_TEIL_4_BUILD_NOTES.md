# Industrieökonomik Teil 4 – Bau- und Prüfnotizen

## Quellen und Sichtung vor dem Bau

Primärquelle: `Industrieökonomik WS 26-27 Teil 4.pdf`, 14 PDF-Seiten, gedruckte Folien 95–108. Ergänzung: `Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 4.pdf`, eine Seite, acht Aufgaben einschließlich Unterfragen 8a–c. Jede Seite vor dem Bau gerendert und als Bild gesichtet: `tmp/pdfs/ioek4/`.

## Abbildungsinventar (vor MDX-Bau)

| Folie | Darstellung | Behandlung |
| --- | --- | --- |
| 95–96 | Annahmen und Beispiele als Text | DefinitionBox, Cards und CompareCard; alle Annahmen und Beispiele erhalten |
| 97 | Preisbeispiele/Fühlbarkeitsschwelle | DataTable mit allen genannten Preisen und zugehörigen Alternativen |
| 98 | Markteintritt und Nachfrageverschiebung als Text | Diagram mit identischer Wirkungsrichtung, textliche Aussage erhalten |
| 99 | Gesamtkosten, variable/fixe Kosten, Einheiten- und GK-Pfeil | A: SchematicFigure; native PDF-Vektoren und Textpositionen in semantischen Tokens rekonstruiert, keine metrische Achsenskalierung erfunden |
| 100 | U-förmige ATC-Kurve und Minimalkostenmenge | A: SchematicFigure aus nativen Vektoren; symbolische Achsen und Minimum erhalten |
| 101 | Erste Firma, GK/ATC/Nachfrage/GE, Gewinnrechteck und C/P*/A/X* | A: SchematicFigure aus PDF-Vektoren; Gewinnfläche als native Rechteckgeometrie rekonstruiert |
| 102 | Eintritt zweite Firma, alte/neue Nachfrage und GE, Gewinn neu, Vergleichspfeile | A: SchematicFigure aus PDF-Vektoren; neue Gewinnfläche aus gedruckter Vektorgeometrie; rasterisierte Schatten nicht übernommen, alle informativen Pfeile sind vektoriell vorhanden |
| 103 | Ende des Eintrittsprozesses, Tangentiallösung, P*=ATC, C/X*, alte/neue Kurven | A: SchematicFigure aus PDF-Vektoren; erläuternde Beschriftungen erhalten; rasterisierte Schatten dekorativ |
| 104 | Vollkommene Konkurrenz, MC/ATC/p*/y*, Q | A: SchematicFigure aus PDF-Vektoren; symbolische Skalen; Langfristkontext der Textaussage erläutert |
| 105 | Langfristiges Gleichgewicht und Vergleich mit Q | A: SchematicFigure aus PDF-Vektoren; Q und Mengenpfeil erhalten |
| 106 | Dreispaltiger Marktformenvergleich | A: DataTable, sämtliche Zeilen und Vergleichsaussagen erhalten; Verweis „Offene Fragen: Update 2“ sichtbar benannt |
| 107–108 | Oligopolannahmen und fünf Branchenbeispiele | DefinitionBox und Cards, alle fünf Annahmen und fünf Beispiele erhalten |
| Vertiefung 1 | Acht offene Aufgaben, 8a–c | Exercise, unveränderte Fragen; keine Quellmusterlösungen vorhanden |
| Alle | Logo, Kopf-/Fußdekor, Folie 99/100 zusätzlich alte VWL-Fußzeilen | D: dekorative Elemente ausgelassen; Quellenherkunft benannt |

## Rekonstruktion und Quellgrenzen

Die Quellgrafiken sind symbolisch und besitzen keine numerischen Skalen. Die zeichnerischen Koordinaten stammen aus `page.get_drawings()` und den PDF-Textpositionen; sie sind Layoutkoordinaten, keine ökonomischen Messwerte. Bezierkurven bleiben als Kurven erhalten. Farbige Flächen und Linien werden ausschließlich auf semantische Tokens abgebildet. Originalbilder oder Bild-Crops werden nicht verwendet.

Folie 104 formuliert die Gleichheit von Preis, Grenzkosten und minimalen Durchschnittskosten als allgemeines Gewinnmaximum vollkommener Konkurrenz. Das Topic hält den Quellwortlaut fest und stellt den in Folie 105 behandelten langfristigen Gleichgewichtskontext ausdrücklich daneben; kurzfristige Gewinnmaximierung ist allein daraus nicht mit dem Durchschnittskostenminimum gleichzusetzen. Folien 99–100 enthalten zusätzlich die alte Fußzeile „Einführung in die VWL · WING Wintersemester 2023/24“; die Industrieökonomik-Foliennummern 99–100 bleiben maßgeblich. Vertiefung Aufgaben 1–4 wiederholt den Stoff aus Teil 3; sie werden vollständig erhalten und als Wiederholung bezeichnet. Für keine der acht Vertiefungsaufgaben ist eine Musterlösung in der gelieferten Vertiefungsquelle enthalten.

## Prüfstatus

Bau, Metadaten-/MDX-Prüfung und lokale Fidelity-/Qualitätsprüfung folgen; Integration und gerenderter Desktop-/Mobilvergleich erfolgen zentral.
## Preserve-Map und lokale Fidelity-/Qualitätsprüfung

- Sämtliche 14 Vorlesungsfolien und alle acht Vertiefungsaufgaben einschließlich 8a–c abgedeckt. Alle fünf Annahmen monopolistischer Konkurrenz, alle Preisbeispiele, vollständige Kostenlogik, drei Eintrittsstufen, Punkt Q, gesamte Vergleichstabelle und fünf Oligopolbranchen erhalten.
- Acht Sections mit passenden Metadaten-/MDX-Ankern und acht präzisen SourceNotes. Sieben symbolische Diagramme als zentrale SchematicFigure-Nachbauten; keine Topic-Komponenten, kein Topic-CSS, keine Bild-Crops, keine neuen Dependencies, keine COMPONENT-GAP-Marker.
- Preserve-Map: Begriffe/Annahmen → DefinitionBox und Columns; Preisbeispiele → DataTable; Kostenmechanismus → Quellgrafiken und Timeline; Erstgewinn/Eintritt/Gleichgewicht → jeweils eigene Originalstruktur mit Formel; Marktformen → Quellvergleichstabelle; Oligopol → Annahmen und Branchen; Vertiefung → acht Exercise.
- Befund und Korrektur: Unterfragen 8a–c standen zunächst im Lösungsbereich; sie wurden vor Abschluss in die stets sichtbaren Aufgabenoptionen verschoben.
- MDX lokal mit `@mdx-js/mdx` kompiliert: erfolgreich. Metadaten-/Anchor-Reihenfolge identisch; 8 Sections, 7 Grafiken, 8 Übungen, 8 Quellenhinweise. Keine Platzhalter oder Assetimporte.
- ESLint für `04-ioek-teil-4.js`: erfolgreich ohne Befunde. Vollständiger Build/Lint und gerenderter Desktop-/Mobilabgleich erfolgen zentral nach Integration; hier nicht als bereits bestanden ausgewiesen.
## Gerenderter Desktop-/Mobilabgleich und Korrekturen

Alle sieben Desktop-Quellgrafiken gegen Folien 99–105 geprüft; Typ, vollständige Beziergeometrie, symbolische Achsen und Beschriftungen, Gewinnflächen, Eintrittspfeile und Punkt Q stimmen. Mobile-Dunkelaufnahmen zeigen lesbare Schriften innerhalb der zentralen inneren Scrollregion; die rechte Grafikseite ist durch Scrollen zugänglich.

Lokale Korrekturen aus der visuellen Prüfung: Überlagerte alte/neue Gewinnbeschriftungen auf Folie 102 bereinigt, „Gewinn neu“ oberhalb der kleinen Fläche platziert; versehentlich extrahierte Dekofußzeile aus Folie 104 entfernt; oberer Zeichenraum für die P-Beschriftung auf Folie 105 vergrößert; redundant überlappendes zweites „Kosten“ auf Folie 100 entfernt. Keine informative Kurve, kein Punkt, Pfeil oder Wert entfernt. Erneute MDX-/Anchor-Prüfung bestanden; zentraler Browser-Wiederholungslauf für diese Korrekturen angefordert.
### Abschließender Mobilvergleich

Alle sieben Abbildungen in den finalen 390-px-Dunkelaufnahmen jeweils am linken und rechten Ende des inneren Scrollbereichs gegen die Quellfolien 99–105 geprüft. Keine fehlenden Achsenenden, Kurven, Flächen, Beschriftungen oder Symbole auf der rechten Grafikseite. Der automatisierte SVG-BBox-Befund fand zusätzlich einen redundant intern extrahierten Folientitel in Grafik 101; dieser wurde entfernt, die sichtbare Figure-Caption bleibt erhalten. Mindestbreiten für die zwei Grafiken mit kleinsten Quelltexten minimal auf 706 bzw. 727 Layoutpixel angehoben; daraus folgen mindestens 12,05 px effektive SVG-Schriftgröße innerhalb der inneren mobilen Scrollfläche. Alle übrigen Grafiken liegen darüber. Erneute MDX-/Ankerprüfung erfolgreich.
