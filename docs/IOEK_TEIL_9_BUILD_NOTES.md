# Industrieökonomik Teil 9 und Vertiefung Teil 8 – Bau- und Prüfnotizen

## Quellen und Sichtung

- `Industrieökonomik WS 26-27 Teil 9.pdf`: 16 PDF-Seiten, gedruckte Folien **224–239**, Gliederungsteil II, Kapitel 13 (a–c) und 14 (a–d). Alle Seiten wurden gerendert, als zwei Kontaktbögen gesichtet und der Text extrahiert. Ein Bildobjekt ist mehr als nur das Logo: der Scan des Produktlebenszyklus auf Folie 228, zusätzlich mit 300 dpi gerendert. Die Sichtungsdaten liegen unter `tmp/io-work/p9/`.
- `Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 8.pdf`: 1 Seite, Aufgaben 1–5, eingebettetes Rasterbild der Reaktionsfunktion zu Aufgabe 4 d. Keine Musterlösungen. Sichtungsdaten: `tmp/io-work/v8/`.
- Eine Vertiefung zu Teil 9 liegt nicht vor.

## Abbildungs- und Inhaltsinventar

| Folie / Seite | Inhalt | Umsetzung |
| --- | --- | --- |
| 224 | Teil II, Überschneidung Produktwettbewerb/Marktzutritt, VWL- und BWL-Sicht, zwei Kennzeichen | Callout, zwei Karten |
| 225 | Preispolitik als Teil des Marketing-Mix, vier Ausrichtungen | DefinitionBox; eigene Kursroute zur Orientierung |
| 226–227, 229–230 | Je eine „Wichtig“-Leitfrage, VWL- und BWL-Sicht | lokale `Leitfrage`, CompareCard; Übersicht `PreispolitikLinsen` (i–iv in Quellreihenfolge) |
| 228 | Gescannte Abbildung Produktlebenszyklus (Münter, 2021, S. 76): fünf Phasen, Kurven R/q/p/Nachfolgeprodukt, drei Pfeilbänder a, 1/b, e; Erläuterungstext | A/B: lokaler SVG-Nachbau `Produktlebenszyklus`. Die Kurvenpunkte wurden spaltenweise aus dem 300-dpi-Raster abgetastet, Phasengrenzen und Bandwechsel stammen aus Pixelpositionen. Die Achsen bleiben wie im Original ohne Skala. Legende als Text, `desc` als Textentsprechung |
| 231–232 | Produkteigenschaften, Charakteristika, vertikal/horizontal mit BMW- und Gummibärchen-Beispiel | Karten, CompareCard |
| 233 | Sechs Bestimmungsgründe des Marktzutritts | DataTable in Quellreihenfolge; die Zählung ist ergänzt und gekennzeichnet |
| 234 | Definition zweiseitiger Märkte mit Zitat, Beispiele, drei Quellverweise | DefinitionBox, Pitfall, Beispieltabelle, Quellen-Callout mit allen URLs |
| 235–236 | Kreditkartenmarkt, Interdependenz, Überleitung direkt/indirekt | Karten; eigene Darstellung `KreditkartenMarkt` (ausdrücklich als eigene Darstellung gekennzeichnet) |
| 237–239 | Direkte und indirekte Netzwerkeffekte, Externalitäten, Marktgrößen- und Sortierungsexternalitäten mit je einem positiven und einem negativen Beispiel | DefinitionBox, Karten, CompareCard; eigene Systematik `NetzwerkeffekteSystematik` |
| Vertiefung 8, Aufgaben 1–5 | Paradoxon, Preisgrenzen, Lückenschema RF₁, Preisfaktoren/Steigung, Quersubventionierung | `Exercise` ohne Antwort in den passenden Teil-8-Sections; Lückenschema als Formula; Abbildung 4 d als SchematicFigure (Geometrie aus Folie 206, Beschriftungen nach dem Blatt) |
| Alle Seiten | Logo, Kopf-/Fußdekor | D: entfällt |

## Quellauffälligkeiten (im Inhalt benannt)

- Folie 228: Die gezeichnete Preiskurve p sinkt bereits ab der Einführung, während der Text Einführung und Wachstum als günstig für hohe Preise beschreibt. Beides bleibt nebeneinander stehen. Die Bandwechsel liegen nur ungefähr an den Phasengrenzen. Tippfehler „Dursetzung“.
- Folie 239: Das negative Marktgrößenbeispiel (Kunden → Konsumenten) wirkt nach der Definition auf Folien 236–238 innerhalb derselben Gruppe, steht aber unter den indirekten Effekten. Beim negativen Sortierungsbeispiel bleibt die zweite Gruppe offen. Die Spannung ist benannt, nicht aufgelöst.
- Kleinere Sprachfehler („erfolgversprechensten“, „Sich zeichnen“, „des besser“, „niedrigere Preis“) wurden sprachlich geglättet. Die Aussagen bleiben unverändert.
- Teil 1 kündigt für Kapitel 14 noch e–g sowie die Kapitel 15–17 an. Diese Inhalte liegen nicht vor und werden nicht ergänzt.
- Vertiefung 8: „Betrand“ wie im Folientitel; Aufgabe 4 d bildet die homogene 45°-Reaktion ab, während die Frage nach geringerer Steigung auf γ (Folien 216–220) zielt. Der Hinweis steht am Exercise.

## Registrierung und Wissenschecks

- `09-ioek-teil-9.js/.mdx` mit sieben Sections; IDs = Anker. Registriert in `topics/index.js` (inzwischen durch eine parallele Session auf `lazyContent` umgestellt) und `module.js`. Ergänzt wurden die Quellen Teil 9 und Vertiefung Teil 8, die Beschreibung wurde aktualisiert.
- Teil-8-Meta: Seitenangaben der vier betroffenen Sections und die Quelle nennen die Vertiefung. Je ein examFocus und ein Pitfall ergänzt, Zeitansatz 115 min. Die veralteten Hinweise „keine Vertiefung Teil 8“ und „keine Fortsetzung Teil 9“ wurden ersetzt.
- `questions.js`: `ioek-8-q5` sowie `ioek-9-q1` bis `ioek-9-q5`, zusammen jetzt 38 Fragen mit eindeutigen IDs. Die richtige Antwort ist nie die längste Option, und die Lösungspositionen sind gestreut. `exams.js` bleibt leer, weil keine Prüfungsform belegt ist.

## Gestalterische Überarbeitung des Fachs

- Neue lokale Komponenten in `topics/components/IoekVisuals.jsx`, nur mit Tokens: `FormelTitel`, `Leitfrage`, `FallLeiste`, `GammaSkala`, `NachfrageStrahl`, `Kursroute`, `Produktlebenszyklus`, `PreispolitikLinsen`, `KreditkartenMarkt` und `NetzwerkeffekteSystematik`. Breite SVGs nutzen den gemeinsamen `ReadingWindow`.
- Teil 1–7: 91 Formeltitel wechseln vom Großbuchstaben-Kartenkopf zu einer ruhigen Überzeile. Gleichungsnummer und Folienangabe stehen als Chips daneben, der Titeltext bleibt wörtlich erhalten.
- Teil 8: 22 ungestaltete `<p><strong>`-Formeltitel wurden umgestellt. Die viermal wiederholten ①②③-Absätze stehen jetzt als Fallleiste, mit identischem Text. Neu ist der Nachfrage-Anteilsvisual zu Folie 201 als eigene Darstellung.
- Teil 1: Die Kursroute ergänzt die unveränderte Kapitelübersicht.
- Teil 7: Die SpectrumAxis brach am rechten Rand ihre Beschriftung buchstabenweise um. Sie wurde durch die `GammaSkala` mit identischen Texten ersetzt. Die Marke γ = 0,5 zeigt nur den Wert des Rechenbeispiels.

## Prüfung

Geprüft auf dem laufenden Dev-Server 5185 mit Playwright/Edge, Desktop 1440 px hell und Mobil 390 px dunkel. Kein eigener Build, ESLint war in dieser Umgebung nicht freigegeben.

- Alle neun Topics: Section-Anker gleich Meta-Reihenfolge, 0 KaTeX-Fehler, 0 Konsolen-/Page-Fehler, kein Seitenoverflow.
- Automatischer Text-/SVG-Clipping-Check ohne Befund, ebenso der Check auf zu schmale Textcontainer.
- Modulseite zeigt 9 Themen, das Quiz lädt 38 Fragen.
- Neue und geänderte Grafiken wurden einzeln per Screenshot neben der Quelle beurteilt.
