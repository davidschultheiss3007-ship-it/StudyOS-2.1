# Unabhängiger Quellen- und Darstellungsabgleich · Wirtschaftsrecht 7–8

## Umfang und Ergebnis

Geprüft wurden beide vollständigen Vorlesungs-PDFs mit je 58 Seiten, die beiden JS-/MDX-Topic-Bundles und das Abbildungsinventar. Alle 116 Seiten wurden anhand gerenderter Kontaktbögen betrachtet. Normenraster und Falltabellen wurden zusätzlich gegen PDF-Text und Vektorrahmen geprüft. Die 26 Originalstationen einschließlich Sachverhalt, Fragen, Normen, Lösungen und Merksätzen sind abgedeckt. Kein offener Befund zur fachlichen Quellenabdeckung.

Die Prüfung dient der Übereinstimmung mit den bereitgestellten Unterlagen für das WS 2026/2027. Sie ist keine Aktualisierung oder externe Überprüfung des Rechtsstands.

## Festgestellte und korrigierte Abbildungsbefunde

| Priorität | Quelle | Befund | Korrektur |
| --- | --- | --- | --- |
| Hoch | VL8, Folie 8 | Die Dreier-Pfeilkette der Gründungsphasen war als Zeile einer Subsumtionstabelle dargestellt. | Eigenständiges Diagramm: Vorgründungsgesellschaft → Vor-GmbH → GmbH; Beschriftungen unverändert, Tabelle enthält nur die eigentlichen Fallprüfungen. |
| Hoch | VL8, Folie 20 | Die Pfeilkette zur UG-Rücklage war als Tabellenzeile dargestellt. | Eigenständiges Diagramm: Jahresüberschuss 8.000 € → gesetzliche Rücklage 2.000 € → höchstens 6.000 € ausschüttbar. Tabellen vor und nach dem Diagramm erhalten die ursprüngliche Reihenfolge. |
| Mittel | Beide Topics, Prüfschemata | Die Quellrichtung links nach rechts war zu oben nach unten geändert worden. | Alle 20 Prüfschemata verwenden wieder `flowchart LR`. Die zentrale Option `minWidth="content"` erhält die intrinsische Diagrammbreite und lesbare Beschriftungen; schmale Ansichten scrollen innerhalb des Diagramms. |
| Mittel | Beide Topics, Prüfschemata | Bei zunächst numerisch bemessener Mindestbreite wurden einzelne Beschriftungen auf 10–11 px verkleinert. | Intrinsische Breite; im finalen Browsercheck keine Diagrammbeschriftung unter 12 px. |

Die Normenraster verwenden die vorhandenen zentralen Cards: Normüberschrift, getrennte Tatbestandsmerkmale und Rechtsfolgen-Callout. Sämtliche Knotenbeschriftungen und Kriterien bleiben erhalten. Subsumtionstabellen bleiben DataTables mit ursprünglicher Zeilen-/Spaltenreihenfolge. Gegenüberstellungen bleiben CompareCards. Es wurden keine topic-spezifischen Komponenten, Styles oder Farben angelegt.

## Fachlicher Gegencheck

- VL7: Entstehung der GbR und Abgrenzung zum Bruchteilseigentum; Notgeschäftsführung gegenüber Vertretungsmacht; persönliche Gesamtschuld und Eintrittshaftung; Voreintragung und Publizität der eGbR; Kündigung, Geldabfindung und Nachhaftung; Entstehung und Haftung der OHG; Haftsumme, geleistete Einlage und Rückgewähr in der KG; GmbH & Co. KG; stille Gesellschaft, Verlustauffüllung, Kündigung und Insolvenz; Unterbeteiligung und Schenkungsform stimmen mit den Falllösungen überein.
- VL8: Vorgründungsgesellschaft, Vor-GmbH und GmbH; Handelndenhaftung und Vorbelastung; Hin- und Herzahlen gegenüber verdeckter Sacheinlage; UG und gesetzliche Rücklage; Anteilserwerb und Listenlegitimation; Innen- und Außenverhältnis des Geschäftsführers; Beschlussmängel und Satzungsänderung; Gewinnverwendung; Kapitalerhaltung; Geschäftsführerhaftung; Krise; Einziehung, Kaduzierung und Liquidation stimmen mit den Falllösungen überein.
- Gedruckte Fallbeträge und Rechnungen sind erhalten, insbesondere offene KG-Haftsumme 30.000 €, Wiederaufleben 15.000 €, stilles Guthaben 35.000 €, verdeckte Sacheinlage mit 6.000 € offener Pflicht, UG-Rücklage 2.000 €, Unterbilanz 15.000 € und Liquidationsverteilung 10.800 €/7.200 €.
- Die Quellenformulierung „faktisch 25.000 €“ bei der Komplementär-GmbH (VL7, Folie 36) bleibt erhalten und ist ausdrücklich als Fallansatz erläutert; sie wird nicht als allgemeine Haftungsobergrenze ausgegeben.
- Keine geschätzten oder aus Pixelkoordinaten abgeleiteten Werte. Keine neuen fachlichen Quellen.

## Belegende technische Prüfung

- Seitenweiser Wort-/Zahlentest für die 106 einzeln referenzierten Lehrseiten 6–58: kein fehlender bedeutungstragender Quellbegriff und keine fehlende Zahl im jeweiligen MDX-Folienblock. Einstieg 1–5 separat anhand der Quelle betrachtet. Detailnachweis: `tmp/wirtschaftsrecht/cross78-coverage.json`; Testskript: `tmp/wirtschaftsrecht/cross78.py`.
- Dieser Test belegt lexikalische Abdeckung. Er ersetzt nicht die zusätzlich durchgeführte fachliche Prüfung der Verknüpfungen und Falllösungen.
- Beide MDX-Dateien erfolgreich kompiliert. Acht Sections je Topic mit passenden IDs und Seitenbereichen.
- Browser: Chrome über vorhandenes Playwright-Modul; Desktop 1440 × 1000, hell; Mobil 390 × 844, dunkel; reduzierte Bewegung. Je Topic und Ansicht: 10 Diagramme, 13 bzw. 15 Tabellen; keine Laufzeit-/Diagrammfehler, kein horizontaler Seitenoverflow, keine Diagrammbeschriftung unter 12 px.
- 147 Abbildungs-/Normen-/Vergleichsblöcke je Ansichtsmodus erfasst: VL7 79, VL8 68. Screenshots und Kontaktbögen unter `tmp/wirtschaftsrecht/qa-7-8/`, Messprotokoll `report.json`. Sichtprüfung gegen Quellkontaktbögen; breite Tabellen und LR-Schemata besitzen die vorhandenen internen Scrollbereiche.
- Gesamt-Lint und Produktionsbuild erfolgen abschließend zentral durch Root.
