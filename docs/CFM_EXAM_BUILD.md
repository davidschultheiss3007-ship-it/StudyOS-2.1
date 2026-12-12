# CorpFM · Wissenschecks und Trainingsklausuren

Ergänzung 2026-12-11: Kapitel 5 wurde nach Quellenabgleich und Qualitätsprüfung ergänzt: zwölf Single-Choice-Fragen (`cfm-k5-q01` bis `cfm-k5-q12`, je sechs pro neuem Topic) und ein 45-Minuten-/45-Punkte-Training mit sechs Aufgaben (24 + 21 Punkte). Quellen sind ausschließlich die 51 Folien der neuen Kapitel-5-PDF. Rechenfälle verwenden gedruckte Originalzahlen, keine Rasterwerte. Lösungen unterscheiden den WACC-Quellfehler von der richtigen EK-Rendite. Bestand: 86 Fragen, vier Trainings, 30 Aufgaben; alte Fragen/Aufgaben bleiben erhalten. Prüfung und Nachweise: `CFM_KAPITEL_5_BUILD_REPORT.md`. Nur Kapitel 6 fehlt weiterhin; die folgenden Abschnitte dokumentieren den historischen Stand 2026-12-09.

Stand: 2026-12-09. Exam-Phase nach Fidelity Audit und Quality Review der zwölf Topics; Freigabe für Gruppe B (08/09/10) vom Workflow-Verantwortlichen vor Veröffentlichung übernommen. Quellenbasis ausschließlich die lokal bereitgestellten und in `CFM_SOURCE_MAP.md` zugeordneten Skripte. Keine externe fachliche Ergänzung.

## Umsetzung

- `questions.js`: 74 Single-Choice-Fragen mit jeweils vier Optionen, einer richtigen Antwort, Erklärung, Topic-ID und Skript-/Folienbezug. Die bestehenden 18 Fragen einschließlich ihrer IDs und Inhalte bleiben unverändert. Neu: 56 Fragen.
- Verteilung in der Lernreihenfolge 01/02/04/03/05/07/08/09/10/11/12/13: 6/7/6/5/6/6/6/6/6/6/6/8 Fragen. Damit hat jedes Topic mindestens einen Wissenscheck; jeder neue Topic erhält sechs, Sonderformen acht.
- `exams.js`: Das historische 45-Minuten-/45-Punkte-Grundlagentraining bleibt mit allen sieben Aufgaben und IDs erhalten. Nur die Beschreibung seines ursprünglichen Grundlagenscopes wurde aktualisiert.
- Zusätzlich zwei Trainings mit jeweils 90 Minuten und 90 Punkten, drei Abschnitten zu jeweils 30 Punkten, Musterlösungen, Bewertungsrastern und aufgabenbezogenen Quellen. Dauer, Punkte und Zusammenstellung sind ausdrücklich didaktische Vorgaben.

| Training | Aufgaben | Abdeckung |
| --- | ---: | --- |
| Grundlagen | 7 | Einführung, Finanzberichte/Kennzahlen, Shareholder Value, WACC/CAPM |
| Bewertung, Agency und Eigenkapital | 8 | Kapitel 1–3.2 einschließlich Global und Kenneth Cole, Informationsasymmetrien, PE-Performance/Exit und IPO |
| Fremdfinanzierung, Ratings und Sonderformen | 9 | Kapitel 4–4.5: Kredit/Sicherheiten, kurzfristige und langfristige Finanzierung, Ratings/CDS, Mezzanine/Leasing, Factoring, ABS/Subprime |

Die beiden neuen Trainings decken gemeinsam die bereitgestellten Kapitel 1–4.5 ab. Sie sind keine vollständige offizielle Modulabschlussklausur. Die Einführung nennt eine reale 90-Minuten-Klausur mit 100 % Gewicht an der Modulnote; sie liefert keine offizielle 90-Punkte-Verteilung. Eigene Skripte zu Kapitel 5 Finanzierungspolitik und Kapitel 6 Risikomanagement fehlen weiterhin.

## Rechenfälle und Quellenabgrenzung

Verwendet werden ausschließlich Originalfälle/-zahlen: Global 2019, Kenneth Cole, Holzwurm-Lieferantenkredit und Disagio-Darlehen, Holzmüller-Factoring sowie das vereinfachte Einjahres-Bondspread-Beispiel. Keine kalibrierten Diagrammpixel werden zu vermeintlich exakt vorgegebenen Wirtschaftsdaten für Rechenaufgaben gemacht.

- Global: Umsatz 214,705 Mio. EUR, EBIT 9,661725 Mio. EUR, Nettoergebnis rund 1,453130 Mio. EUR und Kurs rund 10,17 EUR; die Quellrundung von 10,2 EUR bleibt akzeptiert.
- Kenneth Cole: Aus den ausdrücklich gerundeten Quellen-FCFs folgt ein operativer Barwert von 424,862 Mio. USD gegenüber 424,8 Mio. USD in der Quellentabelle. Beide Rundungswege führen zu rund 24,85 USD je Aktie. Unterschiedliche Zwischenrundung ist in Aufgabe und Lösung kenntlich.
- Lieferantenkredit: 1.200 × 365 / (58.800 × 25) = rund 29,8 % p.a.
- Disagio: Näherung 9,47 % im fünfjährigen Holzwurm-Fall; exakter interner Zins rund 7,796 % im separaten Zweijahresfall. Die unterschiedlichen Verfahren/Fälle und die positive Abschlagskonvention der Beispiele sind ausdrücklich getrennt.
- Factoring: erst Aktivtausch, dann Tilgung/Bilanzverkürzung; Eigenkapital unverändert 1,5 Mio. EUR, Bilanzsumme 9,3 Mio. EUR, Quote rund 16,1 %.
- Bondspread: ausdrücklich vereinfachtes Modell ohne Recovery und mit reiner Ausfallvergütung; abgeleitete Modell-PD rund 0,2497 %. Allgemeine Spreads können Liquiditätsprämien enthalten.

Quellenfehler werden nicht als richtige Antwort reproduziert: RVPI folgt der eindeutigen gedruckten Formel NAV/PIC; die Grundschuld wird zusammen mit der Sicherungsabrede behandelt. Von Merton wird nur die im Skript prüfungsrelevante Zusammenfassung geprüft, nicht die als Vertiefung markierten und teilweise fehlerhaften Formeln. Historische Markt-/Rechtsdarstellungen bleiben als Quellenstand gekennzeichnet.

## Eigene Prüfung

- JS-Import und Strukturprüfung erfolgreich: 74 eindeutige Fragen-IDs, gültige Topic-Zuordnungen für alle zwölf Topics, gültige Antwortindizes, vier unterschiedliche Optionen je Frage, Quellen/Erklärungen vollständig.
- Antwortschlüssel fachlich mit den freigegebenen Topics gegengelesen; richtige Positionen A/B/C/D: 19/20/18/17.
- Drei eindeutige Klausur-IDs und 24 global eindeutige Aufgaben-IDs; alle Abschnitts- und Gesamtsummen stimmen: 45 = 15+15+15 sowie zweimal 90 = 30+30+30.
- Bewertungsraster je Aufgabe auf die jeweilige Punktzahl geprüft. Originalfälle mit unabhängigen Rechenausdrücken nachgerechnet.
- Git-HEAD-Vergleich bestätigt: bestehende 18 Wissenschecks und sieben Originalaufgaben einschließlich Lösungen und Bewertungsrastern unverändert.
- `node tools/check-cfm-module.mjs`: PASS, zwölf Topics, 87 Sections, 13 Quellen, 74 Fragen, drei Klausuren, 24 Aufgaben.
- Abschließendes projektweites Lint, Build und Browserprüfung führt der Workflow-Verantwortliche auf dem eingefrorenen Gesamtstand aus und dokumentiert sie im Workflowbericht.

Keine MDX-Fragen, neue UI, Schemaänderung oder Abhängigkeit. Geändert wurden in dieser Phase ausschließlich `questions.js`, `exams.js` und dieser Bericht; Arbeitsskripte verbleiben unter dem ignorierten `tmp/cfm-workflow/`.
