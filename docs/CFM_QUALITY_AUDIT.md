# CorpFM · Didaktische und visuelle Qualitätsprüfung

## Abschluss durch Workflow-Koordination · 2026-12-09

Die folgenden ursprünglichen Prüfvermerke bleiben als Verlauf erhalten. **Alle dort genannten Restpunkte sind geschlossen:** Fidelity B ist abgeschlossen und 08/09/10 sind nach den dokumentierten Korrekturen freigegeben; fehlende Wortabstände und ungültige Glyphen wurden lokal bereinigt. Der Fixed-Income-Pie verwendet kollisionsfreie zentrale Außenlabels mit Kategorien/Werten und geordneter Legende. Alle zwölf Topics wurden nach dem Inhalts-Freeze im Produktionsbuild auf Desktop hell und Mobil dunkel gerendert; zwei verbleibende MDX-Absatzgrenzen in 12/13 wurden korrigiert und erfolgreich nachgeprüft.

Finale technische Freigabe: 24 Topic-Ansichten ohne Befund, 74 Quizantworten und drei Trainings mit 24 Aufgaben erfolgreich durchlaufen; Lint ohne Fehler (vier Bestandswarnungen), Strukturcheck und Build bestanden. Nachweise und genaue Prüftiefe: `CFM_WORKFLOW.md`, `output/playwright/cfm-workflow/report-final.json` und `assessment-report.json`. Kein weiterer Qualitätsumbau erforderlich; bekannte Quellen-/Rekonstruktionsgrenzen bleiben sichtbar.

Stand: 2026-12-09. Read-only-Prüfung der zwölf Topic-Bundles; ausschließlich dieser Bericht wird durch den Quality-Agenten geschrieben. Produktdateien, Quellenbasis und bestehende fremde Änderungen bleiben erhalten.

## Prüfgrundlage und Grenze

Gelesen: `AGENTS.md`, `DESIGN.md`, die vollständige `TOPIC_BUILD_SPEC.md`, Workflow, Quelleninventare und die abgeschlossenen Fidelity-Berichte A/C. Als Nachbarpattern wurde Data Science 4.5 herangezogen. Geprüft wurden die Abschnittsfolgen, Metadaten-/MDX-Struktur, Definitionen, Erklärungen, Aufgabenplatzierung und sichtbaren Quellen-/Rekonstruktionshinweise. Die genaue Zahlen- und Diagrammquellentreue von A/C stützt sich auf deren unabhängige Fidelity-Audits; sie wird hier nicht als neuer vollständiger Quellenabgleich ausgegeben.

Vorliegende Desktop-/Mobil-Screenshots wurden exemplarisch auf Hierarchie, Stoffgliederung und innere Scrollbereiche gesichtet. Einige Bilder stammen noch aus dem Vorlauf vor den dokumentierten Encoding-/Abbildungskorrekturen. Maßgeblich für Fehlerfreiheit, Clipping und Abbildungsabnahme ist deshalb der abschließende Browserlauf des Workflow-Koordinators.

## Preserve-Map vor möglichen Änderungen

| Topic | Unverändert zu erhalten | Qualitätsstand |
| --- | --- | --- |
| 01 · Einführung | ID, acht Sections, Prüfungsrahmen, Literatur, vollständige Beispielbilanz, drei Quellschemata, Liquiditäts-/Rentabilitätsformeln | Didaktisch freigegeben |
| 02 · Finanzberichte | ID, acht Sections, alle Global-Tabellen, Quellenübung, vier Quartilstabellen, KGV-Flächenplots und Quellfehler | Didaktisch freigegeben; nach Audit korrigierte Kurven final nachrendern |
| 03 · Shareholder Value / CAPM | ID, acht Sections, Ziele/Stakeholder/Werttreiber, FCF/DCF/WACC/CAPM, Cisco-Geometrien, Branchenbetas und KPMG-Tabelle | Didaktisch freigegeben; nach Audit korrigierte Abbildungen final nachrendern |
| 04 · Kennzahlenübung | ID, vier Sections, drei Originalaufgaben, vollständige Bilanz-/GuV-Tabellen, Steuer-Vorzeichen und Quellenrundungen | Didaktisch freigegeben; Encodingfix im finalen Render bestätigen |
| 05 · KCP-Bewertung | ID, vier Sections, sämtliche Annahmen/Planjahre, Bewertungsauftrag, Fortführungswert und Eigenkapitalbrücke | Didaktisch freigegeben |
| 07 · Principal-Agent | ID, sieben Sections, Informationsasymmetrien und Maßnahmen, Informationsbalken sowie Finanzmarkt-/Finanzierungsbäume | Didaktisch freigegeben |
| 08 · Eigenkapital | ID, acht Sections, Finanzierung/PE/VC, Lebenszyklus und Prozess, J-Curve/IRR/PME/Vintages, historische Microsoft-Aufgabe | Vorläufig strukturell stimmig; Fidelity-Audit B steht aus |
| 09 · IPO | ID, acht Sections, Motive/Kosten/Gantt, Marktdaten, Preisfindung/Greenshoe/Segmente/IR und Bezugsrechte | Vorläufig strukturell stimmig; Fidelity-Audit B steht aus |
| 10 · Fremdkapitalgrundlagen | ID, acht Sections, ESG-/Forestplot-Beispiel, Kreditprozess/Rating, vollständige Sicherheiten und Covenants, Holzwurm-Übung | Vorläufig strukturell stimmig; Fidelity-Audit B steht aus |
| 11 · Langfristige Finanzierung | ID, acht Sections, zwei Quellenübungen mit Lösungen, Disagio/IRR, SSD-/Anleihetabellen und Marktgrafiken | Didaktisch freigegeben; Pie-Label-Kollision technisch offen |
| 12 · Ratings | ID, acht Sections, Kreditwürdigkeitsbegriffe, prüfungsrelevante Merton-Zusammenfassung und vollständige Vertiefung, KMV/Bondspread/CDS | Didaktisch freigegeben; Blockgrenzen im finalen Browserlauf bestätigen |
| 13 · Sonderformen | ID, acht Sections, Mezzanine/Leasing/Factoring-Bilanzen, ABS-Strukturen, Private-Credit-/Krisengrafiken, Originalkarte | Didaktisch freigegeben; Fidelity-Korrekturen final nachrendern |

## Bewertung A/C und Exam-Freigabe

Für **01/02/03/04/05/07/11/12/13** bestehen nach dem Text-/Strukturreview und den abgeschlossenen Fidelity-Korrekturen **keine zusätzlichen fachlich-didaktischen Defizite, die die Examphase blockieren**. Fragen und Trainingsaufgaben können auf dieser freigegebenen Quellenbasis erstellt werden. Das ersetzt keine technische Schlussabnahme.

- Definitionen stehen vor ihrer Anwendung; Kennzahlen werden über Bezugsgrößen und Fallrechnungen erschlossen.
- Buch-/Marktwert, Gewinn/Cashflow, WACC/Eigenkapitalkosten, Wandlung/Optionsausübung und Rating/marktimplizite Beurteilung werden ausdrücklich unterschieden.
- Quellenübungen stehen am Stoffort in `Exercise`; Primärstoff ist statisch sichtbar. Im Gesamtbestand sind neun `Exercise`-Blöcke vorhanden, einschließlich der zwei B-Quellfälle; keine `Explorable`-Click-Walls.
- Die Komposition folgt dem Stoff: Tabellen für Daten/Vergleiche, Formeln für Rechnungen, Diagramme für Quellenbeziehungen, Karten für Definitionen und Aufzählungen. Es besteht kein Grund, treue Quellabbildungen zur bloßen Abwechslung umzubauen.
- Quellenfehler, Rundungen, historische Rechts-/Marktstände und Grenzen der Grafikrekonstruktion sind sichtbar. Keine zusätzliche Klausurform wird behauptet.
- Im aktuellen A/C-Dateibestand keine echten Fragezeichen-/Ersetzungszeichen-Encodingdefekte gefunden. Fragezeichen in Aufgaben und Video-URL-Parametern sind korrekt.

## Konkrete Restpunkte

| Priorität | Bereich | Minimaler weiterer Schritt | Zuständigkeit |
| --- | --- | --- | --- |
| P2 | 11 / F20, Fixed-Income-Pie | Kleine Prozentlabels kollisionsfrei und weiter eindeutig zuordenbar darstellen; Werte/Kategorien/Diagrammtyp erhalten | Root, bereits als zentraler Fidelity-Befund bekannt |
| P2 | Finale Renderings A/C | Nach den dokumentierten Auditkorrekturen Encoding, KGV-Spitzen, Werttreiber/Cisco/CML, MDX-Blockgrenzen und drei Topic-13-Kurven erneut rendern | Root / Browserabnahme |
| P3 | B / lesbarer Text und Metadaten | Fehlende Wort-/Zahlabstände lokal ergänzen, ohne Inhalt oder Zahlen zu ändern: z. B. `meist15% und4–6Wochen` in 09-Metadaten; `Vintage2015–2017` in 08-KPIs; `ca.1Woche`, `Folien6–7`, `mindestens20Mitarbeiter` in B-Prosa | Nach Fidelity-Freeze B mit Root abstimmen; blockiert keine Quellenrechnung |
| offen | B / Quellen-Audit | 08/09/10 bleiben bis unabhängigem Fidelity-Bericht fachlich nicht endgültig freigegeben | Fidelity-Agent B |

Es wurden **keine Produktänderungen** vorgenommen. Der Bericht verlangt keinen zusätzlichen Umbau, wenn die genannten technischen Restpunkte und der B-Audit abgeschlossen sind. Lint/Build wurden für diese reine Berichtsänderung nicht erneut gestartet; sie laufen zentral nach dem finalen Inhalts-Freeze.
