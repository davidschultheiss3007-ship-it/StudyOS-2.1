# QM 08 · Abschluss des Topic-Builds

Umgesetzt: `08-qm-normen-und-qm-systeme.{js,mdx}`, Anzeige Kapitel 7. Alle 30 PDF-Seiten 298–327 vor dem Schreiben als Bild gelesen. Sieben Sections, zehn native SchematicFigure, zwei Mermaid-Schemata, vollständige Norm-/Regelwerkslisten, Projektphasen, ISO-Abschnitte, Auditarten, RADAR und Qualitätspreise.

Inventar: `08-abbildungsinventar.md`. Aktualisierung gegenüber der ursprünglichen Planung: Folie 372 wird als native dreispaltige SchematicFigure mit Rückschleife statt Mermaid dargestellt, da die Mermaid-Langfassung im Render zu kleine Schrift erzeugte. Folie 377 erhält die kreuzenden Ellipsen des Quellenmodells. Keine offenen Komponentenlücken.

Keine numerisch abgeleiteten Daten; Originalgewichte und datierter Auditzyklus sind gedruckt. Der Reifegradverlauf Folie 362 ist ausdrücklich ein qualitatives Schema ohne metrische y-Skala. Quellenauffälligkeiten: historische Normausgaben, uneinheitliches ISO/TR 16949, HACCP unter Medizin, Gleichsetzung 90/385/EWG mit MPG, fehlende Folie 375. Alle sichtbar gekennzeichnet.

Prüfung: direkte MDX-Kompilation mit Projektplugins erfolgreich, sieben Anker stimmen mit Meta überein, keine Gaps. Eigene gerenderte Desktop-hell-/Mobil-dunkel-Figuren unter `output/playwright/qm/08/`, keine Laufzeit-/Diagrammfehler und keine SVG-Randclips. Lesbarkeit im zweiten Pass verbessert: echte Zeilenumbrüche, Auditprozess, EFQM-Verbindungsbänder in Zwischenräume. Das isolierte Legacy-Preview hat mobilen Seitenoverflow; die echte App-Gesamtansicht muss zentral geprüft werden (Root meldet dort 0 Overflow). Globaler Build/Lint wird zentral ausgeführt. Separate Gesamtmodulprüfung folgt im Bericht 10; dieser Builderbericht behauptet kein unabhängiges Vollmodulaudit.
