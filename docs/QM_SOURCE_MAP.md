# Qualitätsmanagement – Quellen und Arbeitsblöcke

Primärquelle: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, V 2.0, Oktober 2025, 327 PDF-Seiten. Der Markdown-Export dient ausschließlich als Lesehilfe. Die gedruckten Foliennummern haben Lücken; PDF-Seiten und Folien sind nicht gleichzusetzen. Aussagen zu Normen und Prüfungsorganisation geben den Skriptstand wieder.

| Block | Thema | PDF-Seiten (1-basiert) | Topic-ID |
| --- | --- | --- | --- |
| 01 | Veranstaltungsüberblick und Bedeutung der Qualität | 1–43 | qm-bedeutung-der-qualitaet |
| 02 | Qualität und ihre Eigenschaften | 44–120 | qm-qualitaet-und-ihre-eigenschaften |
| 03 | Prinzip des Qualitätsmanagements | 121–173 | qm-prinzip-des-qualitaetsmanagements |
| 04 | Prozessmanagement | 174–193 | qm-prozessmanagement |
| 05 | Strategien zur Qualitäts- und Prozessoptimierung | 194–234 | qm-qualitaets-und-prozessoptimierung |
| 06 | Qualitätstechniken | 235–263 | qm-qualitaetstechniken |
| 07 | Qualitätswerkzeuge | 264–297 | qm-qualitaetswerkzeuge |
| 08 | Normen, Richtlinien und QM-Systeme | 298–327 | qm-normen-und-qm-systeme |

## Verbindliche Gesamtansicht (24.11.2026)

Die acht obigen Blöcke dienen intern dem Quellenabgleich. Im Modul ist ausschließlich `00-qm-gesamtansicht.{js,mdx}` mit der ID `qm-gesamtansicht` registriert. Alle Inhalte der acht Blöcke bleiben darin erhalten. Die Navigation enthält genau die sieben gewünschten Hauptkapitel:

| Hauptkapitel | Interne Quellblöcke | PDF-Seiten |
| --- | --- | --- |
| 1 · Bedeutung der Qualität | 01 + 02, einschließlich Qualität und ihre Eigenschaften | 1–120 |
| 2 · Prinzip des Qualitätsmanagements | 03 | 121–173 |
| 3 · Prozessmanagement | 04 + sämtliche Zusatzarbeitsblätter | 174–193 + Zusatzdatei 1–7 |
| 4 · Strategien zur Qualitäts- und Prozessoptimierung | 05 | 194–234 |
| 5 · Qualitätstechniken | 06 | 235–263 |
| 6 · Qualitätswerkzeuge | 07 | 264–297 |
| 7 · Normen, Richtlinien, Qualitätsmanagementsysteme | 08 | 298–327 |

Die Kapitelnummern in älteren Quellenbelegen bezeichnen die Originalgliederung des Skripts; PDF-Seiten und gedruckte Foliennummern bleiben unverändert. Die separate Datei `202411 HDBW WS2425 Vorlesung Qualitätsmanagement _ Gesamte Unterlagen Prozessmanagement (1).pdf` ist vollständig in Kapitel 3 eingeordnet und ebenso wie das Hauptskript über die Modulquellen erreichbar. Ihr Inventar steht in `docs/qm/09-zusatzunterlagen-inventar.md`.

Builder-, Fidelity- und Quality-Prüfungen stehen unter `docs/qm/`. Diagramme, Schemata, Tabellen und Formeln werden nativ nachgebaut; Originalbilder nur für Fotos und Software-Screenshots. Quiz-/Klausurdateien erfüllen den Bundle-Vertrag; zusätzliche Prüfungsinhalte sind nicht Teil dieses Gesamtansichtsauftrags.

## Zusammenfassung, Kapitel 1–7 (25.12.2026)

`zusammenfassung.mdx` ergänzt den Hefteintrag um eine knappe Fassung zum Abschreiben, in der jede Inhaltsseite mindestens eine belegte Aussage hat. Bearbeitet sind die PDF-Seiten 1–327 und die Arbeitsblätter AB1–AB7, zusammen 297 Inhaltsseiten und rund 388 Minuten.

Der Seitenplan `docs/qm/zusammenfassung-seiten.json` führt alle 334 Seiten mit Stufe, Kernaussage und Nachweisen. `node tools/check-zusammenfassung.mjs` prüft Abdeckung und Zeitbudget, mit `--kapitel 4` nur ein Kapitel.

Im Text benannte Widersprüche in Kapitel 4–7: Störungskosten S. 222/223 (3.678,75 € gegen 3.684,20 €), Prozentwerte im QFD-Beispiel S. 252–254, Fehlerkosten Schmutz im Pareto S. 282 (90,30 € gegen 90,24 €), Puffer im Netzplan S. 295 sowie HACCP und 90/385/EWG auf S. 307. Die Normausgaben auf S. 305–308 sind der Stand des Skripts.

## Web-Downloads

Das unveränderte Original `Vorlesung gesamt.pdf` bleibt die maßgebliche Quelle im Repository. Für die Veröffentlichung auf Cloudflare Pages werden drei verlustfreie Auszüge unter `sources/semester-5/Qualitätsmanagement/web/` eingebunden: Original-PDF-Seiten 1–120, 121–234 und 235–327. Zusammen enthalten sie alle 327 Seiten; Seitenlabels behalten die Originalzählung. Jede Datei liegt unter der statischen Dateigrenze von 25 MiB. `tools/split-qm-source.py` erstellt die Auszüge und prüft jede gespeicherte Seite auf identischen Text und identische gerenderte Pixel. Es werden weder Bilder neu komprimiert noch Seiten verkleinert.

`npm run build` prüft anschließend sämtliche Dateien im Build-Verzeichnis mit `tools/check-pages-assets.mjs` auf diese Grenze. Die Lerninhalte und die sieben Kapitel der Gesamtansicht sind von der Download-Aufteilung unabhängig.

## Grenzen der gelieferten Quelle

Die 327 vorhandenen PDF-Seiten tragen eindeutige gedruckte Foliennummern zwischen 1 und 380. Folgende Nummern sind in der gelieferten Datei nicht enthalten: 18, 55, 97–99, 102, 105, 136, 139, 141, 178–186, 195, 199, 201, 206, 210, 215, 219–223, 229–231, 279, 289–290, 316–327, 331–334, 375. Diese Inhalte werden nicht erfunden oder aus der Nummerierung erschlossen.

Gedruckte Bereiche je Block: 01 = 1–44; 02 = 45–127; 03 = 128–192; 04 = 193–218; 05 = 224–267; 06 = 268–299; 07 = 300–349; 08 = 350–380. Bereichsangaben schließen die oben dokumentierten Lücken nicht ein.
