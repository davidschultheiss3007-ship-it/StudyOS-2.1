# Industrieökonomik Teil 5 – Bau- und Prüfnotizen

## Quellen und Sichtung vor dem Bau

Primärquellen: `Industrieökonomik WS 26-27 Teil 5.pdf` (19 PDF-Seiten, gedruckte Folien 109–127) und `Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 5.pdf` (eine Seite, sieben Aufgaben). Alle 20 Seiten wurden vor dem Bau mit PyMuPDF gerendert und als Kontaktbögen beziehungsweise Einzelbild angesehen. Sichtungsdateien und Textextraktion: `tmp/pdfs/ioek5/`. Keine externen fachlichen Quellen.

## Abbildungsinventar (vor MDX-Bau)

| Folie / PDF-Seite | Inhalt | Umsetzung |
| --- | --- | --- |
| 109 / 1 | Reaktionsverbundenheit, Mengen/Preise, Produktdifferenzierung | Cards; keine Abbildung |
| 110 / 2 | Entscheidungsmatrix: Menge/Preis und simultan/sequenziell | A: DataTable, gleiche Zeilen-/Spaltenreihenfolge und vier Modellnamen |
| 111–113 / 3–5 | Annahmen, Branchenbeispiele, Funktionsweise Cournot | Cards und DefinitionBox |
| 114 / 6 | PAF, zwei Kostenfunktionen, Gewinn, Ableitung, RF1 | Formula, alle Gleichungen einschließlich Fixkostenausgangsfall |
| 115 / 7 | RF1/RF2, Einsetzen, optimale Einzelmengen | Formula |
| 116–118 / 8–10 | Definition und wiederholte Formeln der Reaktionsfunktion | DefinitionBox/Formula, identische Folien 116/117 gemeinsam belegt |
| 119 / 11 | Zwei Reaktionsgeraden, Gleichgewicht, Projektionen, Steigungsdreiecke | A: EconDiagram, Geometrie aus PDF-Vektoren; Formeln und Steigungsinformation zusätzlich gerendert |
| 120 / 12 | Auswärtsverschiebung RF1, zwei Gleichgewichte und Projektionen | A: EconDiagram aus PDF-Vektoren; unternehmens-/branchenspezifische Erklärung erhalten |
| 121 / 13 | Gesamtmenge, Preis, Einzel-/Gesamtgewinne | Formula, vollständig |
| 122 / 14 | Drei Spalten mit allgemeinen Marktformergebnissen | B: drei Cards mit Formula, gleiche Reihenfolge Oligopol/Monopol/Konkurrenz |
| 123 / 15 | Symmetrischer Vergleich, 2/3-Lösung, Mengen-/Preis-/Gewinnordnung | B: drei Cards mit Formula und Merksatz |
| 124 / 16 | Rechenübung a–c | Exercise mit Quelllösung von 125 |
| 125 / 17 | Musterrechnung | Formula, Quellrundung markiert |
| 126 / 18 | Vergleichstabelle Menge/Preis/Gewinn | A: DataTable, alle Werte einschließlich Einzelmengen/-gewinne |
| 127 / 19 | Nachfrage, GK, Symbolticks, zwei Verlustdreiecke, Grenzerlösbeschriftung | A: EconDiagram aus PDF-Vektoren mit überlagerten Schraffurflächen; vollständige Interpretation und Quellhinweis zur Residualnachfrage |
| Vertiefung / 1 | Sieben Aufgaben; Gesamtmengenformel in Aufgabe 6 | Exercise und Formula; keine Lösungen im Blatt, Verweise auf belegte Vorlesungsableitung |
| Alle | Hochschullogo, Trennlinien, Fußzeilendekor | D: weggelassen; Folienbezug in SourceNote |

## Rekonstruktion und Quellauffälligkeiten

- Diagramme 119/120/127: Zeichenkoordinaten aus `page.get_drawings()`; Ursprung im PDF bei (34,693; 321,757). Transformiert durch x = PDF-x − 34,693 und y = 321,757 − PDF-y. Symbolische Achsen; diese Layoutkoordinaten sind keine ökonomischen Messwerte. Im Topic als Rekonstruktion gekennzeichnet.
- Folie 119 bezeichnet die Neigung beider Reaktionsfunktionen als −1/2. Das gilt jeweils für die eigene Menge in Abhängigkeit von der anderen; im gemeinsamen Diagramm mit x1 horizontal und x2 vertikal ist RF1 umgestellt und hat Steigung −2. Die Quellgeometrie bleibt erhalten; ein Warnhinweis erläutert den Achsenwechsel.
- Folie 115 spricht von Symmetrie, führt aber GK1 und GK2 getrennt. Das Topic trennt die gleiche Modellstruktur vom erst später vorausgesetzten Sonderfall gleicher Grenzkosten.
- Folie 123 enthält im letzten Stichpunkt den nicht eindeutigen Nennerhinweis „¼,5“. Das Topic benennt ihn und verwendet die auf derselben Folie gedruckten Gewinnformeln.
- Folien 125/126 schreiben x_i = 53,3 und x = 106,6. Das sind abgeschnittene Dezimalwerte; die exakten Brüche ergeben 53,333… und 106,666…. Quellwerte bleiben in Rechnung/Tabelle sichtbar, Abweichung ist gekennzeichnet.
- Folie 127 zeigt einen Grenzerlös-Schriftzug, aber keine zweite ausgezogene Grenzerlöskurve. Keine zusätzliche Kurve erfunden; der Schriftzug ist als Quellbeschriftung benannt. Die Warnung vor Verwendung einer Einzelunternehmens-Grenzerlöskurve für den Gesamtmarkt bleibt erhalten.
- Das Vertiefungsblatt enthält keine Musterlösungen. Antworten aus der Vorlesung werden als solche mit Folienbezug benannt, keine eigenständige Lösung als Quelllösung ausgegeben.

## Prüfstatus

- Lokale MDX-Kompilierung mit `@mdx-js/mdx` erfolgreich; sieben eindeutige Section-Anker stimmen in Reihenfolge und ID exakt mit den Metadaten überein.
- ESLint für die neue Metadatendatei erfolgreich. Keine Imports, Originalcrops, eigenen Styles, neuen Komponenten oder Dependencies nötig; keine Component-Gaps.
- Quellenabgleich gegen alle 19 Vorlesungsseiten und das Vertiefungsblatt: beide Matrizen-/Tabellendarstellungen, drei Diagramme, sämtliche Modellgleichungen, Quellübung a–c und alle sieben Vertiefungsaufgaben enthalten. Wiederholungen 116/117 gemeinsam belegt; allgemeine Ergebnisse von 122 stehen bereits in der vorangehenden Herleitung, die symmetrischen von 123 im Drei-Spalten-Vergleich.
- Lokale didaktische Prüfung: benachbarte Sections variieren zwischen Modellmatrix, Formelherleitung, Diagrammen, Ergebnisrechnung, Marktformvergleich und Rechenübung; Quellfehler sichtbar, keine selbst verfassten Tests im MDX. Die in Vertiefungsaufgabe 6 vorgegebene Formel steht außerhalb des Lösungsschalters und ist sofort sichtbar.
- Browserprüfung Desktop hell / Mobil dunkel sowie Gesamtbuild erfolgen zentral nach Integration. Kein solcher Browservergleich wird hier als bereits erfolgt behauptet.

## Abschließende zentrale Prüfung

Unabhängiger Abgleich des gesamten Inhalts durch den Orchestrator gegen alle 19 als Bild gesichteten Vorlesungsseiten: Definitionen, Modellmatrix, Formeln, Zahlen, Reihenfolge und Aufgaben vollständig, keine weitere fachliche Lücke. Ein zweiter visueller Prüfer hat die drei gerenderten Diagramme neben Folien 119/120/127 geprüft. Quellformeln und Steigungsinformationen außerhalb der Originalplots bleiben im zugehörigen Text erhalten. Für mobile Lesbarkeit alle drei `EconDiagram` mit Mindestbreite 600 px: Text mindestens 13 px innerhalb des vorhandenen inneren Scrollers. Finale Desktop-/Mobilaufnahmen links und rechts erneut mit Quelle verglichen; keine abgeschnittenen SVG-Texte. Metadaten-/Ankerprüfung, Gesamt-Lint/Build und Browserprüfung erfolgreich; vollständige Ergebnisse unter `IOEK_SOURCE_MAP.md` und `output/playwright/ioek-4-7/`.
