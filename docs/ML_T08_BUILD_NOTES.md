# ML T08 · Build-Notes

## Gebaute Dateien und Scope

- `src/modules/semester-5/multidimensional-leadership/topics/08-ml-operative-entscheidungsinstrumente.js`
- `src/modules/semester-5/multidimensional-leadership/topics/08-ml-operative-entscheidungsinstrumente.mdx`
- `docs/ML_T08_INVENTORY.md` und diese Datei.

ID: `ml-operative-entscheidungsinstrumente`. Keine Registrierung geändert, keine Quizfragen/Exams, keine Assets, Dependencies oder zentralen Komponenten ergänzt. Topic 07 blieb unberührt. Gemäß Parallelauftrag keine Änderung an TASK_LOG, CONTENT_INDEX, module.js oder topics/index.js.

## Sections und lückenlose Abdeckung

| ID | Titel | Quelle |
| --- | --- | --- |
| ml-oe-kostenvergleich | Kostenvergleich: Welche Kosten sind relevant? | PDF 23–25 / S. 322–324 |
| ml-oe-deckungsbeitraege | Gestufte Deckungsbeiträge und Programmplanung | PDF 25–27 / S. 324–326 |
| ml-oe-engpass | Engpassplanung und Grenzen monetärer Kalküle | PDF 27–29 / S. 326–328 |
| ml-oe-zielsystem | Nutzwertanalyse: Ziele und Gewichte | PDF 29–30 / S. 328–329 |
| ml-oe-nutzwert | Bewertung, Nutzwertprofil und Alternativenauswahl | PDF 31–32 / S. 330–331 |
| ml-oe-break-even | Nutzschwellen und zwei Break-even-Modelle | PDF 32–34 / S. 331–333 |
| ml-oe-simulation | Prämissen, Unsicherheit und Simulation | PDF 33–35 bis vor 11.4.5 / S. 332–334 |

Auch der auf PDF 23 auslaufende Counterpart-Absatz ist kurz eingeordnet; auf PDF 35 ausschließlich der Abschluss 11.4.4. Der gesamte zugewiesene Bereich ist erschlossen. Verweise auf nicht enthaltene Übungsbuchaufgaben A.13/B.2 werden als solche kenntlich gemacht; keine Übungen erfunden.

## Abbildungen und Werte

Seitenweises Vorab-Inventar: `ML_T08_INVENTORY.md`. Abb. 11-20 bis 11-26 vollständig inhaltlich nachgebaut, zusätzlich beide Break-even-Geraden auf S. 333. Die große Programmplanung enthält sämtliche **32 Zeilen und zwölf Daten-Spalten**, einschließlich leerer Originalzellen. Steckbriefe erhalten ihre Gruppen und Vor-/Nachteile. Keine Screenshots von Tabellen/Diagrammen eingebunden.

Ableitungen sind im Topic gekennzeichnet:

- Eigenreparaturvorteil 299,78 Euro aus Druckwerten; Rundung der Vollkostenrechnung.
- PD-Zuteilung aus Restkapazität 319,70 / 0,72 = 444,027…; Ergebnisrest 393,39 aus gedruckten Ergebnis-/Reduktionswerten.
- Zielgesamtgewichte als Produkte der gedruckten Stufengewichte; Aggregationsschreibweise fasst den beschriebenen Rechenweg zusammen.
- Break-even-Geraden aus p=10.000, v=800, F=4.600.000 berechnet; Werte in Mio. Euro umgerechnet. 500 Stück, Umsatz 5 Mio. und DB 4,6 Mio.; keine gemessenen Daten behauptet.
- Nutzwertprofil: **PDF-Vektorzentren**, keine Augenschätzung. Lokale Kalibrierung zwischen den fünf vertikalen Skalenlinien x=192,63499 / 208,683 / 226,731 / 243,66 / 259,59 PDF-Punkten. Die Skalenlinien selbst sind im Original nicht exakt äquidistant. Pro Intervall linear auf 1–5 abgebildet. Eigenprofil: 4,0131 / 3,7969 / 2,0067 / 5 / 4 / 5 / 4,0131; Fremdprofil: 5 / 4,2756 / 2,9989 / 4 / 2,9989 / 2,0067 / 1,0052. Diese Dezimalpositionen dienen dem getreuen grafischen Nachbau, nicht einer neu erfundenen Nutzwertbewertung. Gesamtpunktpositionen ebenfalls aus Vektorzentren; gedruckte Gesamtergebnisse separat erhalten.

## Benannte Quellfehler

1. Abb. 11-20: zeilenversetzte variable/fixe Teilbeträge gegenüber Gesamtspalte. Sämtliche Originalzellen bleiben erhalten; keine unbelegte Neuzuordnung.
2. Abb. 11-25: Fremd-Teilwerte summieren sich auf 3,75, Drucksumme 3,55. Koordinationsprofilpunkt ca. 2 widerspricht gewichteter Zelle 0,40 bei Gewicht 0,10. Weitere grafische Positionen passen nicht exakt zu tabellarisch implizierten Werten. Unterschied zwischen Geometrie, Tabelle und Nachrechnung sichtbar erläutert.
3. Abb. 11-22: Reduktion 18.780,58 versus Differenz gerundeter Tabellenwerte 18.780,57; kontinuierliche Mengenangabe 444,03 versus vereinfachter Fließtext 444 Stück.

## Prüfung und Selbst-Audit

- Rollenregeln Builder → Fidelity Audit → Quality Upgrade selbst nacheinander angewandt; kein unabhängiger Zweitprüfer behauptet. Preserve-Map: Quelle, Reihenfolge, Druckwerte, Formeln, Zielbaum, Profile und Grenzen erhalten. Belegte Defizite nach Sichtprüfung lokal behoben: mobile Chartbreiten, Diagramm-Annotationspositionen, Legendenreihenfolge und explizite Quellenwarnungen.
- ESLint auf beiden neuen Metadaten-Dateien: **0 Fehler / 0 Warnungen**.
- Direkte Kompilierung mit vorhandenem `@mdx-js/mdx`: **PASS**, sieben Sections; Metadaten-IDs und MDX-Anker identisch. Keine eigenen Imports erforderlich.
- Isolierte Vite-Vorschau ohne Registrierungsänderung; Chrome/Playwright Desktop **1440 × 1000 hell**, Mobil **390 × 844 dunkel**, reduzierte Bewegung. Alle Figuren links und rechts in internen Scrollbereichen erfasst, informative Nachbauten gegen die gerenderten Quellseiten kontrolliert. **Keine Laufzeit-/Konsolenfehler, KaTeX-Fehler, horizontalen Seitenoverflows oder SVG-Texte außerhalb des ViewBox** im geprüften Stand. Breite Tabellen/Diagramme bleiben intern scrollbar.
- Rechenwerte, Kostenarten, Produktreihenfolge, Gewichte und Tabellenpositionen gegen den Druck abgeglichen. Der Vektorabgleich wurde zusätzlich automatisiert extrahiert.
- Scratch-Prüfskripte, Screenshots und `browser-results.json` liegen ausschließlich unter `%TEMP%/ml-t08-t09/`; keine Prüfdateien im Repo hinterlassen.

## Übergabe / offene Risiken

**COMPONENT-GAPs: keine.** Vorhandene DataTable, DataChart, Diagram und SchematicFigure genügen. Beim Profil sind Punktformen/Serienfarben und eine separat lesbare Gewichtungstabelle vorhanden; Linienstrichelung und Kreisfüllung unterscheiden sich kosmetisch vom Druck.

Registrierung über topics/index.js und module.js durch den Integrator erforderlich. Gesamt-Build und Prüfung der echten Topicroute samt Inhaltsnavigation erfolgen nach der zentralen Integration; der isolierte Rendercheck ersetzt diese Schritte nicht. Nicht enthaltene Originalübungsbücher und fehlendes Vorlesungsskript 2 wurden nicht ergänzt.
