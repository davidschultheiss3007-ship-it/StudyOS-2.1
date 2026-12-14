# ML T09 · Build-Notes

## Gebaute Dateien und Scope

- `src/modules/semester-5/multidimensional-leadership/topics/09-ml-budgetverfahren-forecasts-und-kontrollanalysen.js`
- `src/modules/semester-5/multidimensional-leadership/topics/09-ml-budgetverfahren-forecasts-und-kontrollanalysen.mdx`
- `docs/ML_T09_INVENTORY.md` und diese Datei.

ID: `ml-budgetverfahren-forecasts-und-kontrollanalysen`. Keine Registrierung, gemeinsamen Komponenten, TASK_LOG, CONTENT_INDEX oder Quiz-/Examdateien geändert; keine Dependencies und keine Originalbild-Assets ergänzt.

## Sections und Abdeckung

| ID | Titel | Quelle |
| --- | --- | --- |
| ml-bfk-zero-base | Zero-Base Budgeting: von Grund auf begründen | PDF 35–36 / S. 334–335 |
| ml-bfk-activity | Activity-based Budgeting: Aktivitäten und Ressourcen | PDF 36–38 / S. 335–337 |
| ml-bfk-forecast | Rolling Forecasts und jährliche Budgets | PDF 38–40 / S. 337–339 |
| ml-bfk-kostenkontrolle | Plan-, Soll- und Ist-Kosten unterscheiden | PDF 40–41 / S. 339–340 |
| ml-bfk-zerlegung | Preis, Verbrauch und Überschneidungen | PDF 41–42 / S. 340–341 |
| ml-bfk-stichprobe | Stichproben: Kontrollnutzen und Kontrollkosten | PDF 42–43 / S. 341–342 |
| ml-bfk-fazit | Fazit, Literatur und Quellgrenze | PDF 43–46 / S. 342–343 plus Leerseite/Kapitelauftakt |

Lückenlos ab **11.4.5 auf PDF 35**, kein Übergriff auf den vorherigen Simulationsabschluss in Topic 08. Alle dreizehn Literatur-Rubriken von PDF 44 sind enthalten. PDF 45 ist inhaltlich leer; PDF 46 lediglich Auftakt Kapitel 12, keine vollständige Quelle für taktische Planung. Diese Grenze steht im Inhalt und Inventar. Übungsbuch A.14 ist nur referenziert, keine Aufgabe im Auszug vorhanden.

## Abbildungen, Ableitungen und Quellenfehler

Vorab-Inventar: `ML_T09_INVENTORY.md`. Abb. 11-27 und 11-28 als aufsteigende neunstufige Treppen; Abb. 11-29 als vollständiges traditionelles und Aktivitätenbudget samt Überführung; Abb. 11-30 als zweistufiges Forecast-Schema mit Jahresbudgets 2006/2007, Juli-/Oktober-Erwartungen, Ist-Pfeil, Soll–Ist/Soll–Wird und gestaffelten 12-Monats-Fenstern. SchematicFigure-Koordinaten dienen allein dem nichtmetrischen Layout.

Die Ist-Soll-Algebra enthält Ausgangsprodukte, Zerlegung der Ist-Werte, Ansatz der Differenz, Ausmultiplizieren und Kürzen bis zu Preis-, Verbrauchs- und Überschneidungsterm. Die zusätzliche kompakte Schreibweise A_Preis=m_i·dp und A_Verbrauch=dm·p_s ist ausdrücklich als Zusammenfassung der beschriebenen Zuordnung gekennzeichnet.

Quellenbesonderheiten bleiben sichtbar:

1. **ZBB-Stufen:** Abbildung 11-27 nennt Pakete bei 4, abteilungsweise Rangordnung bei 5, abteilungsübergreifende bei 6; Fließtext behandelt bei 4 Verfahrenswahl, bei 5 Pakete und bei 6 die Rangordnung insgesamt. Beide Darstellungen erhalten.
2. **ABB-Schritt 5:** Abbildung „Outputniveau pro Output“ versus Fließtext „Aktivitätsniveau pro Output“. Nicht vereinheitlicht.
3. **Initial review:** Gedruckter Cost-per-Output-Wert „17.500“ passt nicht zu Usage 20.000 und Kosten 350.000. Originalwert erhalten, **17,50 Dollar ausschließlich als Nachrechnung** erläutert. Englische Originalkategorien und gemischte Punktnotation der Quelle bleiben in der Tabelle.
4. Aussagen im Fazit zu zukünftiger Verbreitung traditioneller Budgets sind als Lehrbuchstand **2016** eingeordnet; keine Aktualitätsbehauptung.

## Prüfung und Selbst-Audit

- Builder-, Fidelity- und Quality-Rollenregeln selbst nacheinander angewandt. Preserve-Map: Schrittfolgen, Leistungsniveaus, sämtliche Budgetzahlen, Forecast-Ebenen, Algebra, Verantwortungsgrenzen, Stichprobenvergleich und Literatur erhalten. Keine behauptete unabhängige Zweitprüfung.
- ESLint auf den beiden neuen JS-Metadaten-Dateien: **0 Fehler / 0 Warnungen**.
- MDX-Kompilierung mit vorhandenem Compiler: **PASS**, sieben Section-Anker identisch zu den Metadaten. Keine zusätzlichen Imports oder Assetpfade.
- Isolierte Vite-Vorschau und Chrome/Playwright: **1440 × 1000 hell** sowie **390 × 844 dunkel**, reduzierte Bewegung. Jede Figur links/rechts in den internen Scrollbereichen erfasst und informative Abbildungen gegen die gerenderten PDF-Seiten kontrolliert. Keine Laufzeit-/Konsolen- oder KaTeX-Fehler; keine SVG-Texte außerhalb des ViewBox. Ein zunächst überlaufendes langes Wort im Sectiontitel wurde durch „Überschneidungen“ ersetzt; anschließend **kein horizontaler Seitenoverflow**.
- Breite Tabellen und Schemata scrollen intern. Historische Jahreszahlen und sämtliche Tabellenwerte/Legenden erhalten. Scratch-Prüfungen und Screenshots ausschließlich unter `%TEMP%/ml-t08-t09/`.

## Übergabe / offene Risiken

**COMPONENT-GAPs: keine.** Kein zentraler Komponentenumbau nötig. Registrierung und vollständiger App-Build durch den Integrator stehen aus; echte Topicnavigation und Inhaltsverzeichnis nach Integration prüfen. Die isolierte Vorschau verändert keinen gemeinsamen Content-Registry-Eintrag. Kapitel 12 und nicht gelieferte Übungsbuchinhalte werden nicht als erschlossen ausgewiesen.
