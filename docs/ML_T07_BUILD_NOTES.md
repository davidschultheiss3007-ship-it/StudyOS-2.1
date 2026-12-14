# ML_T07 · Baubericht

Stand: 13.12.2026. Topic 07 aus Weber/Schäffer, *Einführung in das Controlling*, 15. Auflage 2016, dem lokalen PDF `Operative-Planung-und-Kontrolle-aus-Weber-Schäffer-2016-Einführung-in-das-Controlling-15-Auflage.pdf`.

## Dateien und Scope

- `src/modules/semester-5/multidimensional-leadership/topics/07-ml-operative-planung-und-budgetierung.js`
- `src/modules/semester-5/multidimensional-leadership/topics/07-ml-operative-planung-und-budgetierung.mdx`
- `docs/ML_T07_INVENTORY.md`
- `docs/ML_T07_BUILD_NOTES.md`

Nur diese vier Dateien erstellt. Keine Registrierung, Fragen, Klausuren, zentralen Komponenten oder fremden Topics geändert; TASK_LOG bleibt gemäß Parallelbau-Vorgabe beim Integrator. Keine Dependencies, Originalbilder, Commits oder Pushes.

## Inhalt und Quellabdeckung

PDF 3–22 / Buch S. 302–321 lückenlos inhaltlich berücksichtigt. Der Auszug setzt mitten in 11.1 ein; der fehlende Kapitelanfang wird im Topic ausdrücklich benannt. Der fortlaufende Satz am Ende von S. 321 wird nicht mit Inhalten ab PDF 23 ergänzt. Die Fallbeschreibung Henkel und die konzeptionelle Praxiseinschätzung bleiben historisch auf Lehrbuchstand 2016 datiert.

| Section-ID | Titel | Quelle |
|---|---|---|
| `ml-op-planungsstruktur` | Planungsstruktur und Budgetfunktionen | PDF-Seiten 3–4 · Buch S. 302–303 |
| `ml-op-gegenstrom` | Gegenstromverfahren und Planungsfahrplan | PDF-Seiten 5–7 · Buch S. 304–306 |
| `ml-op-masterbudget` | Master-Budget und X-presso: Absatz und Produktion | PDF-Seiten 8–10 · Buch S. 307–309 |
| `ml-op-material-personal` | X-presso: Material und Fertigungslöhne | PDF-Seiten 10–11 · Buch S. 309–310 |
| `ml-op-kalkulation-erfolg` | X-presso: Gemeinkosten, Bestände und Erfolg | PDF-Seiten 12–13 · Buch S. 311–312 |
| `ml-op-better-beyond` | Better und Beyond Budgeting: Auswahl nach Kontext | PDF-Seiten 13–16, 21 · Buch S. 312–315, 320 |
| `ml-op-henkel` | Henkel: Planung erneuern und Ziele kaskadieren | PDF-Seiten 17–21 · Buch S. 316–320 |
| `ml-op-controllerrollen` | Controlleraufgaben und Unabhängigkeit | PDF-Seiten 21–22 · Buch S. 320–321 |

Alle elf X-presso-Rechentabellen (Abb. 11-6 bis 11-16) mit allen gedruckten Zahlen, Teil-/Gesamtsummen und Einheiten nachgebaut. Zusätzlich vollständig: Konzern-Planungsinhalte, zehn Budgetierungsschritte, zwölf Beyond-Budgeting-Prinzipien, Auswahl-/Implementierungsfragen, Henkel-Reformstufen und Controlleraufgaben. Verweise auf externe Übungsbuchaufgaben A.12, B.8 und D.7 sind keine im Auszug vorliegenden Aufgabenstellungen; daraus keine Aufgaben erfunden. Das McKinsey-Zitat wurde inhaltlich paraphrasiert statt als langer Originalblock reproduziert.

## Abbildungsinventar

Alle 20 Quellseiten vor dem Bau als Bilder gesichtet; dichte Schemata und Rechentabellen zusätzlich vergrößert. Inventar: `docs/ML_T07_INVENTORY.md`.

- 19 nummerierte Abbildungen 11-1 bis 11-19 plus zwei Henkel-Prozessabbildungen.
- 11 Rechentabellen als DataTable; 11-4 als vollständige Vergleichstabelle.
- Planungsstruktur, Master-Budget, qualitative Kontextmatrix und Henkel-Prozessverläufe mit SchematicFigure; Gegenstrom, Fahrplan, zwölf Prinzipien und TP/KP-Hierarchie mit Diagram.
- Abb. 11-19 als horizontale Intervallbalken und exakte Mediantabelle; Medianstriche noch zentral zu ergänzen (siehe unten).
- Keine Originalausschnitte; dekorative Logos nicht übernommen. Keine Diagrammtypwechsel oder geschätzten Werte.

## Ableitungen und Zahlenprüfung

Rechenformeln formulieren die in den Tabellen enthaltenen Schritte explizit: Produktionsmenge, Bohnenbedarf, Einkauf, direkte Löhne, Gemeinkostensatz, Stückkosten, Bestandsbrücke und Gewinn. Keine neu angenommenen Inputs.

Kontrollkette: 3.200.000 Euro Erlöse; 15.000/5.000 FP Produktion; 375.000/125.000 kg Bohnenverbrauch; 380.000/120.000 kg Einkauf; 1.625.000 Euro Materialverbrauch gegenüber 1.620.000 Euro Beschaffungswert; 25.000 Arbeitsstunden und 260.000 Euro Löhne; 600.000 Euro Fertigungsgemeinkosten / 25.000 h = 24 Euro/h; 114/155 Euro Stückkosten; 130.000 Euro Rohstoff- und 574.500 Euro Fertigwarenendbestand = 704.500 Euro Gesamtendbestand; 2.435.500 Euro Absatzkosten; 672.000 Euro Betriebskosten; 92.500 Euro budgetierter Gewinn. Gedruckte Ergebnisse bleiben erhalten.

Aus der Preisrelation 150/25 bzw. 200/25 sind 6 bzw. 8 Euro/kg als **Nachrechnung** erklärt; der Fließtext druckt an seiner Preisangabe keine eindeutige Bezugsgröße. „kg je FP“ ergänzt in Abb. 11-8 die im Original nur mit „kg“ bezeichneten Verbrauchskoeffizienten; der FP-Bezug ist aus Abb. 11-12 und den Mengenrechnungen belegt.

Abb. 11-19: Bandgrenzen aus `page.get_drawings()` und Achse x=228,5278 (0) bis x=389,3388 (100) in PDF-Koordinaten rekonstruiert, Formel: (x − 228,5278) / (389,3388 − 228,5278) × 100. Auf zwei Nachkommastellen gerundet; geringfügig über der 100-Achse liegende Druckgeometrie auf den Achsenrand begrenzt. Dies sind **keine gedruckten numerischen Bandgrenzen**, keine als Quartile oder Konfidenzintervalle interpretierte Statistik. Die sechs gedruckten Medianwerte bleiben unabhängig von der Geometrie unverändert.

| Kategorie in Quellreihenfolge | Rekonstruiertes Band (%) | Gedruckter Median (%) |
|---|---|---|
| Planungsmanagement – Controller | 59,48–100 | 90 |
| Planungsmanagement – Manager | 0,16–40,20 | 10 |
| Technische Aufgaben – Controller | 79,78–100 | 95 |
| Technische Aufgaben – Manager | 0,16–20,14 | 5 |
| Inhaltliche Mitarbeit – Controller | 24,68–89,93 | 60 |
| Inhaltliche Mitarbeit – Manager | 9,96–74,83 | 40 |

## Benannte Quellenbesonderheiten

1. Fehlender Beginn von Kapitel 11.1 vor Buch S. 302.
2. Fließtextpreise 6/8 Euro ohne eindeutige Einheit gegenüber 150/200 Euro pro FP in Abb. 11-6; Nachrechnung der kg-Relation ausdrücklich benannt.
3. Annahmenblock S. 308 nennt Verkaufserlöse als Treiber variabler Fertigungsgemeinkosten; die Zurechnung und spätere Kalkulation erfolgen nach Arbeitsstunden. Widerspruch bleibt sichtbar, keine stille Vereinheitlichung.
4. Fließtext S. 310 spricht bei Zeitkoeffizienten von einer „Packung“; die Tabellen rechnen pro FP. Diese Einheitenabweichung wird im Topic gewarnt.
5. X-presso berechnet nur das Operating Budget; keine erfundene Planbilanz, Cash-Planung oder Kapitalflussrechnung.
6. „Viermal länger mit Budgetierung beschäftigt“ ist die eigenständige Textaussage S. 321 und keine Nachrechnung aus den Aufgabenmedianen.

## COMPONENT-GAP

**ML-T07-11-19-range-median**, PDF 22 / Buch S. 321, Abb. 11-19.

Benötigt wird je horizontalem Intervallbalken ein senkrechter Medianstrich einschließlich gedrucktem Wert, wie im Original. DataChart kann bereits Arraywerte als Range-Bar darstellen; eine kategoriale Medianmarkierung pro Bar fehlt. Die Daten liegen unmittelbar im vorhandenen `data` als `zeitanteil: [low, high]` und `median` vor; alle Kategorien, Mediane, Achse 0–100 und 10er-Ticks sind vorhanden. Vorschlag: opt-in-Erweiterung von DataChart/Impl um `series[].medianKey` und einen passenden Balkenrenderer; Default unverändert. Kein eigener Topic-Renderer gebaut. Bis zur zentralen Ergänzung bleiben Range-Bar und vollständige Mediantabelle als beste bestehende Darstellung sichtbar; Marker im MDX an Ort und Stelle. Die Zwischenlösung ist inhaltlich vollständig, visuell noch kein vollständiger Nachbau der Medianstriche.

## Fidelity Audit und lokaler Quality-Pass

Phasen selbst ausgeführt, keine Subagenten: Builder → Quellenabgleich → lokale Qualitätskorrekturen. Preserve-Map: acht Quellabschnitte; sämtliche gedruckten X-presso-Inputs/-Outputs; alle 21 Abbildungen; Originalannahmen und erkennbare Quellenlücken. Korrigiert wurden UTF-8-Übertragungsfehler der anfänglichen Shell-Pipe, Preis-/Vorzeichen, Rückkopplungen in Abb. 11-1, der kompakte Master-Budget-Aufbau, die Ebenenverläufe in Henkel-Abbildung 2 und die physisch aufwärts gerichtete Bottom-up-Hierarchie. Keine fachliche Quellenerweiterung oder erfundene Wissensabfrage.

## Prüfungen

- ESLint für die Metadatendatei: erfolgreich. Die Repository-ESLint-Konfiguration lintet MDX nicht; der Compiler übernimmt dessen Syntaxprüfung.
- `@mdx-js/mdx`-Kompilierung: erfolgreich; acht Section-Anker identisch zu den Metadaten, eindeutig; Pflichtfelder gefüllt; keine Imports oder PDF-Assets.
- Vite-Import-/Renderprobe über temporären In-Memory-Preview-Plugin mit bestehenden Projektplugins und tatsächlichem TopicContent/Visuals-Provider: erfolgreich, ohne verbotene Registrierungsdateien zu verändern.
- Headless Chrome über die bereits vorhandene Playwright-Installation, 1440 × 1000 hell und 390 × 844 dunkel, reduzierte Bewegung: je acht Sections; Dokumentbreite gleich Viewportbreite; keine Mermaid-/KaTeX-/Laufzeitfehler; keine Mermaid-Schrift unter 12 px; SVG-Text-Bounds ohne abgeschnittene Beschriftungen.
- Alle 21 Quellabbildungen in beiden Modi gerendert und als einzelne Figuren erfasst; breite Scrollinhalte zusätzlich vollständig für den Quellenvergleich erfasst. Mobile Tabellen/Diagramme scrollen intern, statt die Seite aufzuziehen. Source- und Render-Sichtvergleich der Zahlen und Topologien durchgeführt; offener Medianstrich-Gap bleibt benannt.
- Im ersten isolierten Preview-Start trat ein Favicon-404 und zuvor eine Quirks-Mode-Warnung des temporären HTML-Harness auf; nach Standards-Doctype und Wiederholung keine fehlgeschlagenen Requests. Keine entsprechenden Änderungen an App-Dateien erforderlich.
- `git diff --check` im eigenen Scope: erfolgreich. Untracked-Dateien zusätzlich über MDX-Compiler und UTF-8-/Ankerprüfung geprüft.

Die temporären Prüfartefakte liegen außerhalb des Repos unter `%TEMP%/ML_T07/`; keine Prüfdateien oder Serverdateien im Änderungsscope. Einen vollständigen App-Build und die Navigation/Registrierung prüft der Integrator nach Einbindung. Kein vollständiger Build behauptet.

## Verbleibend für Integration

Topic in `topics/index.js` und Modulvertrag einbinden, zentrale Medianstrich-Erweiterung ergänzen und Marker entfernen, TASK_LOG/Content-Index zentral pflegen, danach Gesamt-Lint/Build und finalen App-Navigationscheck ausführen. Der große Budgetierungsfahrplan behält alle Details, ist aber auch am Desktop intern horizontal scrollbar; keine Inhalte für eine kompaktere Ansicht weggelassen.

## Integration 13.12.2026 · Auflösung des COMPONENT-GAP

**ML-T07-11-19-range-median → Stufe 2.** `DataChart` hat die opt-in-Eigenschaft `series[].markerKey` erhalten (`DataChartImpl.jsx`, Tokens only, Standardverhalten unverändert): je Balken ein Strich am Wert des Datenfelds samt gedruckter Zahl. Abb. 11-19 nutzt `markerKey: "median"`; alle sechs Mediane stehen als Strich mit Wert im Diagramm und weiter in der Tabelle. Marker und Darstellungsgrenzen-Callout ersetzt durch Hinweis auf die abgeleiteten Bandgrenzen.
