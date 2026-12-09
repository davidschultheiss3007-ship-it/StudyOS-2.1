# Data Science · Kapitel 5 · Unabhängiger Quellenabgleich

Stand: 2026-12-08. Quelle: `sources/semester-5/Data Science/5_Data_Science_WS26_Kapitel_5.pdf`, 45 PDF-Seiten, gedruckte Folien 230–274, V26-10-25.

Geprüft: `09-ds-normalverteilung.js` und `.mdx`, Abbildungsinventar, `topics/index.js`, `module.js` und Modul-Bundle. Alle 45 Quellfolien wurden als Bilder auf acht Kontaktbögen gesichtet; beschädigte Textextraktion wurde insbesondere bei Formeln und Diagrammen am Bild geprüft. Folie 258 zusätzlich einzeln vergrößert. Desktop-Renderings aller acht Sections wurden mit den entsprechenden Quellen verglichen. Mobile- und technische Browserabnahme führt die zentrale Integration durch.

## Fachlicher Befund

Keine offenen inhaltlichen Befunde mit Korrekturbedarf. Definitionen, Formeln, Beispiele, Tabellen und gedruckte R-Ausgaben sind vollständig vertreten; die acht Metadatenabschnitte entsprechen exakt den acht MDX-Section-IDs. Topic-ID und Registrierung stimmen überein. `keyTakeaways`, `examFocus` und `pitfalls` sind mit dem Kapitel konsistent. Die Lernzeit ist eine redaktionelle Schätzung und keine Quellenangabe.

| Folien | Prüfung | Ergebnis |
| --- | --- | --- |
| 230–236 | Titel/Version, Agenda, Gaußverteilung, Parameter, Dichte, Verteilungsfunktion, Erwartungswert und Varianz | Vollständig; Parameterkurven und Punktebeispiel erhalten |
| 237–242 | `xpnorm`, `pnorm`, beide `zscore`-Beispiele; zwei Quellübungen mit Optionen, Lösungen und Rücktransformation | Werte 0.2419637 und 0.6305587 sowie alle Optionen korrekt |
| 243–251 | 68–95–99,7-Regel, Standardnormalreferenz, Quantilfunktion und drei Quellübungen | Werte 0.02275013, 0.97724987 und 74.22327 korrekt; untere Grenze des oberen Drittels korrekt eingeordnet |
| 252–256 | 3σ/6σ-Code, Ausschusswerte, Six-Sigma-Übung und Testvergleich Gabi/Max | 2699.796, 0.0019732, z=1.5/1 und 0.9331928/0.8413447 korrekt; keine zusätzliche Prozessverschiebung angenommen |
| 257–260 | Vier Momente, Volatilität, Annualisierung, Schiefe, Kurtosis/Exzess, Simulation | Formeln und vier exakte Ausgaben 0.006759995, 1.00032, 0.004636246, 2.989827 korrekt |
| 261–263 | Dichtevergleich, vollständiger R-Code, fünf Apple-Kennzahlen und elf Assetklassen | Sämtliche 44 Kennzahlentabellenwerte, Reihenfolge, Zeitraum und Rojahn-Quellenangabe korrekt |
| 264–267 | Q-Q-Definition, Histogramm/QQ-Vergleich, Simulation, tips und Apple | Achsen/Diagrammtypen und Interpretationen erhalten; Originalcode vollständig |
| 268–271 | Sieben Transformationsarten, Verschiebung, acht Histogramme | Sämtliche Arten und Abbildungen vertreten; unbekannter Potenzexponent nicht erfunden |
| 272–274 | JB-Formel, lokale Variablennotation, Hypothese, Faustregel und drei Testausgaben | 7794.4, p-Wert unter 2.2e-16, 2.3117 und 0.3148 korrekt; alle Ausgaben einschließlich Input und Alternativhypothese erhalten |

Die sieben Frage-/Lösungspaare der Quelle stehen als `Exercise` im Kapitel. Die auf Folie 262 als „Übung“ betitelte Kennzahlenausgabe enthält keine zusätzliche Frage/Optionsliste; sie wird vollständig als Befehls-/Ergebnistabelle wiedergegeben. Keine selbst verfassten Quizfragen im MDX.

## Quellenauffälligkeiten

Die wesentlichen Quellprobleme sind im Topic sichtbar und nicht still korrigiert:

- Folie 245: Nenner 100 statt Standardabweichung 15.
- Folie 247: exaktes Quantil 74.22327 gegenüber gerundetem „ab 74“.
- Folien 250/251: „bis zu“ gegenüber tatsächlich gesuchter unterer Grenze des oberen Drittels.
- Folie 256: Max wird einmal Klaus genannt.
- Folie 258: links steht σ², rechts bereits die Wurzel aus der Stichprobenvarianz. Die Wurzel fehlt nicht; die linke Bezeichnung ist falsch. Diese Präzisierung wurde während des Audits übernommen.
- Folien 268/270: Definitionsbedingungen von ln(x), ln(x+1) und geraden Wurzeln werden präzisiert.
- Folie 272: wechselnde Bedeutung von K sowie irreführender Wortlaut zur „Irrtumswahrscheinlichkeit für die Nullhypothese“ werden ausdrücklich eingeordnet.

Die Standardisierung wird korrekt von der Erzeugung einer Normalverteilung unterschieden; die Nichtablehnung beim JB-Beispiel wird nicht als Beweis interpretiert.

## Abbildungen und Rekonstruktionsgrenzen

27 `DataChart`-Blöcke und ein zulässiges Originalfoto des physischen Zehn-DM-Scheins. Keine Diagramme, Formeln oder Tabellen als Screenshot eingebunden. Wiederholte Quellgrafiken werden nachvollziehbar gemeinsam genutzt. Titel-/Logo-Dekoration ist im Inventar als ausgelassen dokumentiert.

Analytische Normalverteilungsplots sind aus gedruckten Parametern abgeleitet und als analytischer Nachbau bezeichnet. Empirische Dichten, Histogramme und Q-Q-Geometrien sind direkt am Diagramm als aus kalibrierten Quellpixeln rekonstruiert gekennzeichnet. Die Texte unterscheiden ausdrücklich sichtbare Grafikgeometrie von ursprünglichen Beobachtungen; überlagerte Punkte und Originaldatensätze werden nicht als wiederhergestellt behauptet. Gedruckte R-Ausgaben bleiben davon getrennt.

Bei der ersten Desktop-Sichtung wurden zwei technische Prüfpunkte an die zentrale Integration gemeldet und vor Abschluss bearbeitet:

1. `desktop-section-4.png` zeigte zunächst leere Six-Sigma-Plotflächen (Folien 252/254), obwohl Daten und Diagramme im MDX vollständig vorhanden waren. Die zentrale Integration hat den Screenshot nach Renderabschluss erneuert und beide Diagramme vollständig sichtbar bestätigt.
2. Die langen ausgeschriebenen Millionenwerte der x-Achse des Potenzhistogramms (Folie 271) waren eng am rechten Rand. Der Builder hat sie durch kompakte Beschriftungen ersetzt.

Damit bleiben aus diesem Audit keine offenen fachlichen oder Abbildungsbefunde. Maßgeblich für die vollständige technische und mobile Abnahme ist der abschließende Browserbericht der zentralen Integration unter `output/playwright/data-science-5/`.

## Scope und Prüfgrenze

Dieser Audit ändert ausschließlich diesen Bericht. Kein Redesign, keine fachliche Erweiterung, keine Änderungen an Lerninhalt, Shared-Komponenten, Quiz oder Klausuren. Kein erneuter Lint-/Build-Lauf durch den Auditor; die zentrale Integration übernimmt diese Prüfungen und die abschließende Prüfung in Desktop hell und Mobil dunkel.
