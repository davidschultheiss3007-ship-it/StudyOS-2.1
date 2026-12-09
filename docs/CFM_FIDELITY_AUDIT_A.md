# CorpFM Fidelity Audit A

Stand: 2026-12-09. Geprüft wurden die vollständigen JS-/MDX-Bundles der Topics 01, 02, 03, 04, 05 und 07. Grundlage sind `AGENTS.md`, `docs/TOPIC_BUILD_SPEC.md` und ausschließlich die lokalen Vorlesungs-PDFs. Die minimalen Korrekturen sind fachlich eingefroren; der zentrale Abschlussbuild und die erneuten Screenshots der korrigierten Abbildungen werden durch den Workflow-Koordinator geprüft.

## Prüfungsumfang und Belege

| Quelle | Seiten / Folien | Topic | Visuelle Sichtung |
| --- | --- | --- | --- |
| 1 · Vorlesung 1 | 1–16 | 01 | alle Folien als Bild |
| 2 · Grundlagen | 1–47 | 02 | alle Folien als Bild |
| 3 · Übung 2.1 | 1–7 | 04 | alle Folien als Bild |
| 4 · Shareholder Value Management | 1–34 | 03 | 1–14 direkt; 15–34 zusätzlich anhand der identischen Quelle 6 |
| 5 · Übung 2.2 | 1–4 | 05 | alle Folien als Bild |
| 6 · Kapitel 2.3 | 1–20 | 03 | alle Folien als Bild; Dublette von Quelle 4, Folien 15–34 |
| 7 · Kapitel 2.4 | 1–19 | 07 | alle Folien als Bild |

147 PDF-Seiten einschließlich der 20 doppelten Seiten; 127 unterschiedliche Folieninhalte. Das vom Builder dokumentierte Dubletten-Ergebnis beruht neben Textvergleich auf identischen Bildhashes und gleicher Vektorgeometrie. Ein zusätzliches Topic für Quelle 6 würde die CAPM-Inhalte wiederholen.

Die Abbildungsinventare stehen in `docs/CFM_BUILD_ROOT.md` und `docs/CFM_BUILD_A.md`. Quellenbilder liegen unter `tmp/cfm-workflow/root/{1,2}` und `tmp/cfm-workflow/a/{3,4,5,6,7}`. Gerenderte Abbildungen wurden anhand der Desktop- und Mobile-Screenshots unter `output/playwright/cfm-workflow/` gegen die jeweiligen Quellen kontrolliert; breite Diagramme einschließlich ihrer rechten Scroll-Enden. Die aus diesen Screenshots erzeugten Prüfkontakte unter `tmp/cfm-workflow/audit-a-boards/` dienen ausschließlich der lokalen Sichtung.

Systematisch verglichen: Definitionen, Formeln einschließlich Vorzeichen und Nenner, Zahlen, sämtliche Tabellenpositionen, Beispiele und gedruckte Outputs, Quellenangaben, alle Skriptübungen und ihre Lösungen sowie `keyTakeaways`, `examFocus`, `pitfalls` und Section-IDs. Keine externen fachlichen Ergänzungen, kein Redesign, keine Änderungen an Fragen, Klausuren oder zentralen Komponenten.

## Inhaltsbefunde und Korrekturen

| Priorität | Datei | Quelle | Befund / Auswirkung | Minimale Korrektur / Status |
| --- | --- | --- | --- | --- |
| P1 | `04-cfm-finanzkennzahlen-uebung.mdx` | Quelle 3, insbesondere F7 | Echte Encodingfehler ersetzten Umlaute und Zeichen durch `?`; auch die negativen Steuerbeträge erschienen als `?0,51` und `?0,7`. Das zerstörte die eindeutige Rechnung. | Zeichen quellenbasiert wiederhergestellt, Steuern als `−0,51` und `−0,7`, Näherung `≈25,2`; echte Fragezeichen der Aufgaben erhalten. Behoben. |
| P2 | `03-cfm-shareholder-value-management.mdx` | Quelle 4 F25 / Quelle 6 F11 | `Antialias-R?nder` im Quellenhinweis. | `Antialias-Ränder` wiederhergestellt. Behoben. |

Die vollständigen Global-Bilanzen und GuV-Tabellen, die Kapitalflussrechnung sowie alle vier US-Kennzahlentabellen stimmen in Positionen, Werten, Jahren, Einheiten und Vorzeichen mit der Quelle überein. Leere Quellenfelder sind nicht zu Null umgedeutet. Die Global-Übungen enthalten alle drei Aufgaben und die gedruckten Musterlösungen. Der KCP-Fall enthält sämtliche Bewertungsannahmen, alle Planjahre 2005–2011, die FCF-Zeilen, den Fortführungswert 558,6 Mio. USD, operativen Wert 424,8 Mio. USD und Aktienwert 24,85 USD. Rundungsabweichungen der Quellenlösungen sind benannt.

Die drei Metafelder je Topic sind durch den jeweiligen Kapitelinhalt gedeckt. Weder Prüfungswissen noch Quellenwidersprüche wurden darin stillschweigend entfernt. Alle fünf vorhandenen Skriptübungen stehen als `Exercise` mit Musterlösung im Kapitel: einmal Topic 02, dreimal Topic 04, einmal Topic 05. Keine selbst verfassten Quizfragen im geprüften MDX.

## Abbildungsbefunde und Korrekturen

| Priorität | Datei | Quelle | Befund / Auswirkung | Minimale Korrektur / Status |
| --- | --- | --- | --- | --- |
| P1 | `02-cfm-finanzberichte-und-kennzahlen.mdx` | Quelle 2 F39 | Die Digitalisierung nur der blauen Fläche ignorierte deren grauweiße Oberkante. Der DAX-Peak 2009 wurde dadurch bei knapp 29 statt knapp 32 wiedergegeben; ähnliche Unterschätzung bei anderen Spitzen. | Direkt anschließende helle Randlinie einbezogen und jede Pixelspalte verwendet. DAX-Rastermaximum ca. 32,20, S&P ca. 34,64; Diagrammtyp, Achsenkalibrierung und gedruckte Stichtagszahlen erhalten. Methodik in `CFM_BUILD_ROOT.md` berichtigt. Behoben; abschließender Renderabgleich beim Koordinator. |
| P1 | `03-cfm-shareholder-value-management.mdx` | Quelle 4 F25 / Quelle 6 F11 | Farbige Legendenstriche wurden als Renditen interpretiert und erzeugten zusätzliche Balken um +36 % in 2014/2016. | Nur das separate Legendenrechteck von der Pixelauswertung ausgeschlossen; sonstige kalibrierte Stabgeometrie unverändert. Behoben; abschließender Renderabgleich beim Koordinator. |
| P2 | `03-cfm-shareholder-value-management.mdx` | Quelle 4 F10 | Zusätzliche Kante „Kapitalkosten → Betrieblicher Cash Flow“ stand nicht in der Quelle. | Genau diese Kante entfernt; Kapitalkosten → Risikofreier Zins und alle übrigen Quellbeziehungen erhalten. Behoben. |
| P2 | `03-cfm-shareholder-value-management.mdx` | Quelle 4 F20 / Quelle 6 F6 | Punkt A war durch Vektorumrechnung bei x = −0,052 außerhalb der symbolischen x-Domain und daher unsichtbar. | x auf den zugehörigen Achsenpunkt 0 gesetzt; sämtliche übrigen Punkte und Kurven erhalten. Behoben; abschließender Renderabgleich beim Koordinator. |

Alle übrigen nachgebauten Abbildungen erhalten den Quelltyp und ihre informativen Bestandteile: Zielsystem/Zieldreieck und Abschlussverknüpfungen, Stakeholder-Verschachtelung, Werttreiber und Bewertungsschema, Diversifikationskurve, Kapitalmarktlinie, sämtliche Beta-Branchen und getrennten Vergleichsgruppen, Cisco-Stabgrafik/Regression/Beta-Linie, WACC-Balken, Prinzipal-Agent-Beziehung samt Eigeninteressen, Informationsbalken sowie die vollständigen Finanzmarkt- und Finanzierungsbäume. KPMG-Jahresreihenfolge und Zahlen bleiben erhalten. Die drei ursprünglich getrennten Gruppen der Beta-Grafik werden als getrennte horizontale Balkengrafiken wiedergegeben.

Die Übersicht in `CFM_BUILD_A.md` bezeichnet F25 einmal als „zwei Linien“; die detaillierte Methodik und der tatsächliche Nachbau verwenden zutreffend die Stab-/Balkengeometrie. Das ist eine Inventarformulierung, kein Diagrammtypwechsel im Topic.

## Rekonstruktionen und erhaltene Quellenprobleme

- Topic 01: Koordinaten der Schemata dienen ausschließlich dem Layout; Bilanzwerte sind gedruckte Zahlen.
- Topic 02 F39: Flächenoberkanten aus kalibrierten Quellpixeln einschließlich Randlinie; weiterhin Raster- und Linienstärkenunsicherheit. Keine Original-Tagesdaten oder aktuell bezogenen Marktwerte. Die gedruckten Stichtagswerte 17,10 und 26,00 bleiben separat.
- Topic 03: Diversifikations- und Kapitalmarktliniengeometrie aus PDF-Vektoren, symbolische Achsen ohne erfundene empirische Werte. Cisco-Renditen, Punktcluster und Beta-Kurve sind ausdrücklich rekonstruierte Grafikgeometrie, keine wiederhergestellten Rohdaten; gedruckte Regressionsgleichung, R² und markierte Monatswerte sind als solche ausgewiesen. KPMG-Werte sind gedruckt.
- Topic 07 F5: Käufer-/Verkäuferbalken aus Quellpixeln mit gemeinsamer Basis und ohne erfundene Zahlenticks; keine empirisch gemessenen Informationsmengen.
- Quelle 2 F27 nennt im Zusammenhang mit der Tabelle 2018 das Jahr 2012. Der Widerspruch bleibt benannt.
- Quelle 2 F40 druckt `2,9 / 22,2 = 9,0 %`. Der Fehler wird benannt; die passende Rechnung mit dem Nettoergebnis 2,0 wird erklärt. Liquiditätsbezeichnung F41 gegenüber F21 sowie die abweichenden DPO- und ROA-Nenner bleiben ausdrücklich auseinandergehalten.
- Quelle 4 F13: Die unklare Gesamtformel bleibt sichtbar und ist als Quellenproblem erklärt. F20: σ-Achse versus SML-Bezeichnung ist benannt. F32: Der dargestellte KPMG-WACC wird nicht als Equity Risk Premium ausgegeben.
- Die gerundeten Lösungen von Quelle 3 F7 und Quelle 5 F3–4 bleiben als Quellenlösungen mit Rundungshinweis erhalten.

## Preserve-Map und anschließende Qualitätsbewertung

| Topic | Unverändert zu erhalten | Belegte Qualitätsdefizite |
| --- | --- | --- |
| 01 · Einführung | ID, acht Sections, vollständiger Modul-/Prüfungsrahmen, Beispielbilanz, Quelltopologie aller drei Schemata, alle Liquiditäts- und Rentabilitätsformeln | Keine weitere fachliche Änderung begründet. |
| 02 · Berichte und Kennzahlen | ID, acht Sections, alle Global-Tabellen, Skriptübung, vier Quartilstabellen, Quellenfehlerhinweise, gleiche KGV-Flächenplots mit Rekonstruktionshinweis | Spitzenunterschätzung behoben; keine weitere fachliche Änderung begründet. |
| 03 · Shareholder Value / CAPM | ID, acht Sections, vollständiger Inhalt beider identischer Quellenpakete, Schemata/Kurven/Punktbilder, alle KPMG-Daten, gedruckte und benannte fehlerhafte Quellenformel | Unbelegte Kante, fehlender Punkt und Legendenartefakte behoben; keine weitere fachliche Änderung begründet. |
| 04 · Kennzahlenübung | ID, vier Sections, Bankenregulierung nach historischem Quellenstand, drei Originalaufgaben, vollständige Tabellen und Lösungen | Encoding und Steuervorzeichen behoben; keine weitere fachliche Änderung begründet. |
| 05 · KCP-Bewertung | ID, vier Sections, alle Annahmen/Planwerte, ein Bewertungsauftrag, Lösung mit korrektem Zeitbezug und Rundungshinweis | Keine weitere fachliche Änderung begründet. |
| 07 · Agency / Finanzmärkte | ID, sieben Sections, Annahmen/Institutionen, PA-Beziehung, Lemons/Pecking Order/Maßnahmen, Governance, beide Finanzmarktschemata, vollständiger Finanzierungsbaum | Keine weitere fachliche Änderung begründet. |

Nach den belegten Fidelity-Korrekturen besteht kein Anlass für einen zusätzlichen fachlichen oder didaktischen Umbau. Die bereits vorhandene Mischung aus Definitionen, Formeln, Tabellen, Schemata und Originalübungen soll erhalten bleiben. Technische oder rein visuelle Verbesserungen außerhalb dieser Befunde werden hier nicht erfunden.

## Prüfungen und Abschlussgrenze

- Alle sechs MDX-Dateien mit `@mdx-js/mdx`, `remark-gfm` und `remark-math` erfolgreich kompiliert.
- 39 Metadaten-Sections stimmen exakt und in Reihenfolge mit eindeutigen MDX-Section-IDs überein (8/8/8/4/4/7); bestehende IDs erhalten.
- Erneuter Scan auf Fragezeichen: nur echte Aufgabenfragen, eine rhetorische Textfrage und der Quellen-Video-URL-Parameter; keine verbleibenden Encodingdefekte im Scope.
- `npm run lint`: bestanden, 0 Fehler; 4 bestehende Warnungen in zentralen Komponenten außerhalb dieses Scopes.
- Zentrale Browserprüfung laut Koordinator: alle sechs Topics in Desktop hell und Mobil dunkel ohne Seitenoverflow, Konsolenfehler oder abgeschnittene Inhalte; Navigation, Übungen, Fortschritt und Druck geprüft. Die nach diesem Lauf korrigierten Abbildungen/Zeichen benötigen den abschließenden Wiederholungslauf.
- Produktionsbuild, Wiederholungslauf der Topics 02/03/04 und zentraler `TASK_LOG.md`-Eintrag erfolgen beim Workflow-Koordinator. Keine Änderungen an anderen Topics oder fremden Arbeitsbereichen durch diesen Audit.

Geänderte Produktdateien dieses Audits: MDX 02, 03 und 04; außerdem Methodenkorrektur in `docs/CFM_BUILD_ROOT.md` mit ausdrücklicher Freigabe und dieser Bericht. JS-Metadaten unverändert.
