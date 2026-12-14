# Multidimensional Leadership · Triage der Zusatzquellen

Stand: 13.12.2026. Nur Quellensichtung und Bauvorschlag, keine Topic-Erstellung.
Alle Dateinamen beziehen sich auf `sources/semester-5/Multidimensional Leadership/`.
Prüfungsmaßstab: „Live Decision mit KI“, Wertorientierte Unternehmensführung/Controlling;
schriftlich 18.12.2026. Vorgaben und Jahreswiderspruch siehe `ML_SOURCE_MAP.md`.

Methode: Seitenzahlen direkt aus den PDFs mit PyMuPDF ermittelt, Text mit
`pdftotext -layout -enc UTF-8` und PyMuPDF ausgelesen; alle Seiten der sechs
Zusatzquellen als gerenderte Kontaktbögen gesichtet. Die Scanquelle wurde visuell
triagiert, nicht vollständig transkribiert oder fachlich abgenommen. Seitenbereiche
unten sind **PDF-Seiten**, gedruckte Seiten werden separat genannt. Relevanz und
Baupriorität sind redaktionelle Einschätzungen, keine Prüfungszusagen des Dozenten.

## Übersicht

| Datei | Umfang / Textzugang | Inhalt und Visuals grob | Überschneidung mit Topics 01–04 | Case-Relevanz und Empfehlung |
| --- | --- | --- | --- | --- |
| `1_Cash_Flow-Verfahren__EVA__amp__Shareholder_Value-Ermittlung.pdf` | 15 Seiten; auslesbarer Text, kein flächiges OCR nötig; PDF 3–15 = Buch S. 183–195 | Wertorientierung, WACC/CAPM, DCF, EVA, CFROI/CVA; Formeln, Kennzahlenhierarchie, Bewertungsschema und Lufthansa-Grafiken | Stark mit 02 (EVA, Conversions, DCF und Grenzen); ergänzend 01 (Entscheidungsunterstützung), 03 (Zielsysteme); kaum 04 | **Hoch**: Kapitalkosten, Wertbeitrag und Bewertungsannahmen für Entscheidungen. Eigenes Vertiefungstopic 05, mit Querverweisen auf 02 |
| `Berichtswesen-aus-Weber-Schäffer-2016-Einführung-in-das-Controlling-15-Auflage.pdf` | 21 Seiten; auslesbarer Text, kein flächiges OCR nötig; PDF 3–21 = Buch S. 237–255 | Berichtsgestaltung, Informationsnutzung und Managementkommunikation; viele Berichtsbeispiele, Tabellen, Balken-/Kreisdiagramme, Organigramm-/Prozessschemata | 01 (Informations-/Transparenzverantwortung), 02 (Kennzahlen), 03 (Informationsfluss und Organisation); indirekt 04 (Kommunikation) | **Hoch**: Befunde adressatengerecht verdichten und entscheidungsrelevante Informationen auswählen. Eigenes Topic 06 |
| `Operative-Planung-und-Kontrolle-aus-Weber-Schäffer-2016-Einführung-in-das-Controlling-15-Auflage.pdf` | 46 Seiten; auslesbarer Text, kein flächiges OCR nötig; PDF 3–44 = Buch S. 302–343, PDF 45 Leerseite, PDF 46 Kapitel-12-Auftakt | Budgets, Forecasts, Kosten-/Deckungsbeitragsrechnung, Nutzwert, Break-even, Abweichungen; zahlreiche Rechentabellen, Formeln und Prozessgrafiken | Stark mit 03 (Planung/Kontrolle/Regelkreis); 01 (Controllerrollen), 02 (Kennzahlen/Zielkonflikte); indirekt 04 (Verhalten/Motivation) | **Hoch**: Handlungsalternativen finanziell und mehrkriteriell beurteilen, Umsetzung steuern. In drei eigene Topics 07–09 aufteilen |
| `1.2_Fuehrung_FAZ_10_2021 DE.pdf` | 2 Seiten; auslesbarer Text, kein OCR nötig | „Warum Führung neu gelernt werden muss“: Remote Work, Motivation, soziale Legitimation und Führungsansätze; reiner Text ohne informative Diagramme, Tabellen oder Formeln | Vor allem 04 (Situation, Verhalten, Verantwortung und Reflexion); indirekt 01/03 (Führungsunterstützung/Organisation), kaum 02 | **Mittel**: Begründung von Führungsmaßnahmen und menschlichen Zielwirkungen; keine Wertberechnung. In Topic 04 ergänzen |
| `2.2c_Elon Musk DE.pdf` | 3 Seiten; auslesbarer Text, kein OCR nötig | Historischer SPIEGEL-Auszug zu Innovation, Arbeitsbedingungen, Sicherheit, Widerspruch und Personenabhängigkeit; reiner Text ohne informative Diagramme, Tabellen oder Formeln | Vor allem 04 (Führungspersönlichkeit/-erfolg), 01 (kritischer Counterpart), 03 (Zielkonflikte/Organisation); 02 nur indirekt | **Mittel**: Stakeholder-, Risiko- und Verantwortungsabwägung als Case-Kontrast; kein Bewertungsmodell. In Topic 04 ergänzen |
| `Lit1.pdf` | 25 Seiten; überwiegend Scan: PDF 3–25 ohne extrahierbaren Text, PDF 1–2 nur Teiltext; **OCR vor Bau nötig** | Horváth/Gleich/Seiter, *Controlling*, 13. Auflage, 2015: Koordinationskonzept, Ziele, Rationalität, Organisation und Praxisfälle; Schemata, Tabellen, Organigramme und Wertbeitragsdarstellung | Stark 01/03; 02 punktuell (Ziele/Wertbeitrag), 04 indirekt (Manager–Controller-Interaktion) | **Mittel**: theoretische Fundierung für Koordination/Umsetzung; weniger unmittelbar als die drei Weber/Schäffer-Texte. Nach OCR gezielt in 01/03 ergänzen |

## Einzelbefunde

### Cashflow-Verfahren, EVA und Shareholder Value

Der Auszug aus Weber/Schäffer, *Einführung in das Controlling*, 15. Auflage (2016),
beginnt nach Titel und Impressum bei traditionellen Kennzahlen und führt zu
wertorientierten Kennzahlen über (PDF 3–4 / S. 183–184).
PDF 4–10 behandeln Kapitalkosten einschließlich WACC/CAPM, DCF/Free Cashflow,
EVA und CFROI/CVA sowie Probleme periodischer Steuerungsgrößen.
PDF 11–15 zeigen die CVA-Steuerung bei Lufthansa einschließlich Kapitalbasis,
EBITDAplus, Kapitalwiedergewinnung und geschäftsfeldbezogener Kapitalkosten.
Die Quelle ergänzt das vorhandene Lizenz-GmbH-Beispiel und die EVA-Grundlagen
aus Topic 02 um alternative Maßstäbe und deren Implementierungsgrenzen;
historische Unternehmenszahlen bleiben als damalige Beispiele gekennzeichnet.

Visuals: Kennzahlenübersicht (PDF 3), DCF-Schema (7), zahlreiche Bewertungsformeln
(u. a. 4–10), CVA-Wasserfall/Schema (11), Kapitalbasis-Balken (13),
Kapitalkosten-/Beta-Darstellung (14), Mindest-EBITDAplus-Schema (15).
Kein aus dem Dateinamen abzuleitender zusätzlicher Inhalt wird unterstellt.

### Berichtswesen

Der Auszug umfasst Kapitel 9 von der Einführung bis zu Gestaltungsempfehlungen,
mit Titel/Impressum auf PDF 1–2 und Fachtext auf PDF 3–21 (S. 237–255).
Er unterscheidet Berichtszweck, Berichtstyp, Inhalt, Form, Termin, Empfänger und
Träger und bespricht Standard-, Abweichungs- und Bedarfsberichte.
Enthalten sind Regeln für verständliche Managementberichte, Beispiele zu Continental
und die Unterscheidung diagnostischer und interaktiver Informationsnutzung.
Für den schriftlichen Case ist dies besonders zur Auswahl belastbarer Kennzahlen,
zur Darstellung von Abweichungen und zur knappen Begründung einer Entscheidung nützlich.

Visuals: Gestaltungsdimensionen (PDF 4), Kreis-/Balkengrafiken zur Berichtspraxis
(5, 7, 9), Berichtsmuster mit Soll/Ist-Abweichungen (8), Gestaltungsbeispiele und
Diagrammvergleiche (10–14), Konzern-/Konsolidierungsstrukturen (16–17),
Informationsnutzungsprozess (18), Gestaltungsmatrix (19) und Ergebnisbericht (20).
Der bestehende Regelkreis in 03 ersetzt diese detaillierte Berichtsgestaltung nicht.

### Operative Planung und Kontrolle

Der Auszug setzt auf PDF 3 mitten in Kapitel 11.1 bei Buchseite 302 ein;
der Kapitelanfang davor fehlt, weshalb dies kein vollständiges Kapitel 11 ist.
Nach traditioneller Budgetierung und dem Master-Budget-Beispiel X-presso folgen
Better/Beyond Budgeting, ein Henkel-Praxisfall und Controlleraufgaben (PDF 3–22).
PDF 23–42 behandeln Kostenvergleich, Deckungsbeiträge, Nutzwertanalyse,
Nutzschwellen/Simulation, Zero-Base und Activity-based Budgeting,
Rolling Forecasts, Abweichungs- und Stichprobenanalysen.
PDF 43–44 enthalten Fazit und Literatur; nach einer Leerseite folgt auf PDF 46
nur die Einführung in Kapitel 12, keine vollständige taktische Planungslehre.
Damit lassen sich Alternativen im Case rechnen, subjektive Wertungen offenlegen
und Steuerungsmaßnahmen begründen; Topic 03 enthält bislang nur den allgemeineren Rahmen.

Visuals: operative Planungsstruktur (PDF 3), Gegenstrom-/Planungsabläufe (5–7),
Master-Budget und zahlreiche verknüpfte Rechentabellen (8–13),
Budgetierungsvergleiche (14–15), Henkel-Prozessgrafiken (18–19), Rollenstatistik (22),
Kosten-/Deckungsbeitragstabellen (23–28), Ziel-/Nutzwertmodelle (30–32),
Break-even-Formeln und -Geraden (34), Budgetierungsprozesse (35, 37),
Budgetvergleich und Forecast-Zeitleiste (37, 39), Abweichungsformeln (41–42).
Die vollständige Zahlenerfassung und das Abbildungsinventar bleiben dem späteren Bau vorbehalten.

### Führung neu lernen (FAZ-Dateiname)

Der zweitseitige Text „Warum Führung neu gelernt werden muss“ beschreibt den
Wandel durch Corona, Digitalisierung und Remote Work und kritisiert eine
reine Kontroll- und Präsenzmentalität.
Er stellt Mitarbeitermotive, Vertrauen und soziale statt bloß formaler
Führungslegitimation in den Mittelpunkt und unterscheidet transaktionale,
transformationale sowie situative Führung.
Die zweite Seite verbindet gute Führung mit Innovation und kritisiert
vereinfachende populäre Führungsrezepte.
Der Bezug zu Topic 04 ist unmittelbar; der FAZ-/Oktober-2021-Bezug stammt hier
aus dem Dateinamen, eine vollständige Autoren-/Publikationsangabe ist im Text nicht ausgewiesen.

Empfehlung: quellengebundener Ergänzungsabschnitt zu Führungsverhalten/Reflexion
in 04, PDF 1–2 vollständig berücksichtigen; journalistische Positionen nicht
als empirischen Wirkungsnachweis ausgeben.

### Elon Musk

Der dreiseitige Auszug „Der Ausserirdische: Warum Elon Musk vergöttert und
verteufelt wird“ nennt am Ende ausdrücklich *Der Spiegel* Nr. 41 vom 09.10.2021.
Er kontrastiert Zukunftsvisionen mit den im Artikel berichteten Belastungen der
Beschäftigten, Arbeitsbedingungen, Führungswechseln und Sicherheitskonflikten
bei Tesla.
Thematisiert werden die Diskrepanz zwischen öffentlichen Autonomieversprechen
und technischen Einschätzungen sowie die Abhängigkeit des Unternehmens von einer Person.
Der Auszug enthält Auslassungszeichen und ist als historischer journalistischer
Fall mit damaligen Aussagen und Vorwürfen zu behandeln, ohne ihn zu aktualisieren
oder berichtete Vorwürfe zu gesicherten Tatsachen umzudeuten.

Empfehlung: Fallergänzung in 04 aus PDF 1–3 mit Querverweisen auf den kritischen
Controller aus 01 und Zielkonflikte aus 03; keine ausgedachten Aufgaben oder
Musterlösungen als Originalbestandteil ergänzen.

### Lit1

Das Deckblatt identifiziert Péter Horváth, Ronald Gleich und Mischa Seiter,
*Controlling*, 13. Auflage; das Impressum nennt Vahlen 2015 und ISBN
978-3-8006-4954-9.
Nach diesen beiden Seiten zeigt der Scan Buchseiten 43–64 (PDF 3–24) mit dem
koordinationsbasierten Controllingkonzept, Zielsystemen, Rationalitätssicherung,
Controllingsystem und Praxisbeispielen; PDF 3 beginnt außerdem mit einem Rest
der vorausgehenden Theorieabschnitte.
Erkennbar sind unter anderem Volkswagen-Strukturen, Bosch und die
Bundesrepublik Deutschland – Finanzagentur GmbH als Praxisbeispiele sowie
Zusammenfassung und Wiederholungs-/Gestaltungsfragen am Ende.
PDF 25 ist lediglich die Auftaktseite von Kapitel 3 „Koordination des Planungs-
und Kontrollsystems“, weshalb daraus keine vollständige Behandlung dieses Kapitels folgt.

Visuals: Unternehmenssteckbriefe, Konzern-/Funktionsorganigramme (PDF 8–9, 21–22),
Zielkategorien und Ziel-/Ergebniszusammenhänge (11–14), Manager–Controller-Schema
(15), Rationalitätsprozess (16), Controllingsystem-Schemata (17–18),
Koordinationsschema (20), Fragenblöcke (24) und Kapitelübersicht (25).
Vor einer detailgetreuen Übernahme sind OCR und anschließender visueller
Text-/Zahlenabgleich erforderlich; die Triage behauptet keinen vollständigen OCR- oder Formelabgleich.

## Bauvorschlag und Reihenfolge

Die Nummern ab 05 sind **Vorschläge**, keine Reservierung oder neue Registrierung.
IDs folgen wie im Bestand dem Präfix `ml-`; Dateiname jeweils `NN-slug.js` und `.mdx`.
Bestehende Quellenabschnitte in 01–04 bleiben erhalten und bekommen bei späteren
Ergänzungen klar getrennte Quellenangaben.

| Priorität | Nummer / Slug | Quelle und PDF-Bereich | Zuschnitt / Abgrenzung |
| --- | --- | --- | --- |
| 1 | 05 · `ml-wertorientierung-dcf-eva-und-cva` | Cashflow-PDF 3–15 (Buch S. 183–195); 1–2 bibliografisch | Vertiefung zu 02: DCF-Annahmen, Kapitalkosten, CFROI/CVA, Lufthansa; Doppelungen ausdrücklich als Rückbezug |
| 2 | 06 · `ml-berichtswesen-und-entscheidungsinformation` | Berichtswesen-PDF 3–21 (S. 237–255); 1–2 bibliografisch | Informationsauswahl, Berichtsgestaltung, Nutzung und kritische Diagrammbeispiele |
| 3 | 07 · `ml-operative-planung-und-budgetierung` | Operative-PDF 3–22 (S. 302–321) | Planungsstruktur, Master Budget, Better/Beyond Budgeting, Henkel und Controllerrollen; fehlenden Kapitelanfang benennen |
| 3 | 08 · `ml-operative-entscheidungsinstrumente` | Operative-PDF 23–35, auf 35 nur Abschluss 11.4.4 vor 11.4.5 (S. 322–334) | Kostenvergleich, Deckungsbeitrag, Nutzwert und Break-even/Simulation; Abschnittsgrenze auf PDF 35 beachten |
| 4 | 09 · `ml-budgetverfahren-forecasts-und-kontrollanalysen` | Operative-PDF 35 ab 11.4.5 bis 44 (S. 334–343) | ZBB, ABB, Forecast, Abweichungen/Stichproben, Fazit/Literatur; PDF 45 leer, 46 nur als unvollständigen Kapitel-12-Ausblick dokumentieren |
| 4 | Ergänzung 04, kein neues Topic | FAZ-Datei 1–2; Musk-Datei 1–3 | Führungsverhalten, Legitimation, Verantwortung und historischer Fallkontrast |
| 5 | Ergänzung 01/03 nach OCR, kein neues Topic | Lit1 PDF 3–24 (S. 43–64); 1–2 bibliografisch, 25 Kapitelauftakt | Koordination/Zielsysteme und Praxisstrukturen gezielt ergänzen; Doppelungen und nicht zusammenhängenden Ausschnitt offen ausweisen |

Keines dieser Dokumente ist als bloßer Quellenlink fachlich ausreichend erschlossen;
die beiden Artikel und Lit1 brauchen wegen der Überschneidungen aber kein eigenes Topic.
„Quelle verlinken“ bedeutet im aktuellen Repo ausschließlich bibliografisch referenzieren:
keine PDF in der veröffentlichten App bündeln (bestehende Repo-Entscheidung 07.12.2026).
Vor tatsächlichem Bau gelten der vollständige `TOPIC_BUILD_SPEC`-Vertrag und ein
seitenweises Abbildungsinventar; Kontaktbögen dieser Triage ersetzen das nicht.

## Fehlendes Skript 2 und Grenzen

Das vorhandene `SK1-Grundlagen-Controlling-Leadership-HDBW-München-WS2026-2027.pdf`
verweist auf **PDF-Seite 46 / gedruckt S 45** ausdrücklich auf
„Ende Skript 1 (Fortsetzung in Skript 2)“.
Keine der sechs Zusatzdateien ist als dieses Skript 2 ausgewiesen; die Lehrbuch-
Kapitelnummern 2, 3, 9, 11 oder 12 sind kein Nachweis für das fehlende Vorlesungsskript.
In den auslesbaren Zusatztexten ist kein entsprechender Skript-2-Verweis erkennbar;
für Lit1 gilt diese Aussage nur für die visuelle Triage, nicht für einen Volltextscan.
Das fehlende Skript und der fehlende Selbstcheck aus dem Workshop bleiben offene
Quellenlücken; die Zusatzliteratur schließt sie nicht stillschweigend.
