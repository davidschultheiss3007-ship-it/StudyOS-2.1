# Vom Skript zum zusammenhängenden Heft

## Quellen und Anforderungen

Erfasse in `sources.json` Dateien und Versionen, Prüfungsform, Lernziele, Übungen, Originalklausuren und die Zuordnung von Quellkapiteln, PDF-Seiten, gedruckten Folien und Topic-Abschnitten. Prüfe jede relevante Folie als Bild. Inventarisiere in `figures.json` Seite, Aussage, Struktur, Auswahl und Begründung. Kopfzeilen und Inhalte entscheiden bei vertauschten Dateinamen. Gesamtansichten und Kopien zählen einmal.

Unterscheide explizite Dozentenhinweise, offizielle Aufgaben, Kompetenzziele und begründete fachliche Einschätzungen. Beziehe notwendige Voraussetzungen ein, auch wenn sie nur einmal vorkommen. Wiederholung allein belegt keine Prüfungsrelevanz. StudyOS-Fragen, Probeklausuren und examFocus dienen zur Gegenprobe. Keine erfundenen Wahrscheinlichkeiten. Bei Hausarbeiten die tatsächlich geforderte Leistung zugrunde legen.

## Budget und Verdichtung festlegen

Lege **vor** den Kapitelanalysen das Zielbudget für den Abschreibmodus fest und halte es in `sources.json` und `structure.md` fest:
- **Standard für ein volles Modul:** **4–6 Stunden Abschreibzeit** bzw. ca. **4.000–6.000 Wörter** im Abschreibmodus (ohne `NurLesen`). Kleinere oder fokussierte Module entsprechend knapper.
- **Teilbudgets je Kapitel:** Teile das Gesamtbudget nach Prüfungsgewicht auf die Quellkapitel auf, bevor die Einzelanalysen starten.
- **Abgrenzung zum Topic:** Das Heft ist kein Zweitskript. Ins Heft gehört nur, was man aktiv aus dem Gedächtnis reproduzieren, skizzieren, berechnen oder abgrenzen muss. Vollständige Aufzählungen, Nebenbeispiele, historische/Datenfolien und Randdetails bleiben bewusst im Topic (`D`) – die Beleglinks im Heft führen direkt dorthin.

## Kapitel einzeln erörtern

Schreibe pro Kapitel `chapters/NN.md` innerhalb des zugewiesenen Kapitelbudgets. Welche typischen Prüfungsaufgaben muss der Lernende ohne Nachschlagen lösen können? Was muss er dafür definieren, unterscheiden, zeichnen, berechnen oder begründen? Ordne jedes Thema und seine **prüfbaren Konzepte** ein. Begründe Auswahl, Weglassungen und Unsicherheiten mit Fundstellen. Prüfe auch das Verhältnis zu späteren Kapiteln. Eine bloße Namensnennung ersetzt keine Erklärung, aber nicht jede Unterzeile braucht einen eigenen Eintrag.

- **A** unverzichtbares Grundlagenwissen (Kerndefinition, Modell, Formel, Entscheidungsregel), **B** notwendige Anwendung (**eine** repräsentative Musterrechnung/Anwendung, prüfungskritische Grenzen und Sonderfälle). Beides im Abschreibmodus.
- **C** hilfreiche Vertiefung, kurzer Quellenkonflikt oder Einordnung im Lesemodus (`NurLesen`). **D** vollständige Listen, weitere Beispiele, Daten-/Kontextfolien und Randdetails – bewusst im Topic belassen.
- **Konzept- statt Mikrodetail-Granularität:** Ein Eintrag in `coverage.json` repräsentiert ein eigenständiges, prüfbares Konzept, Verfahren oder eine zentrale Abgrenzung – keine einzelnen Tabellenzeilen, Einzelwerte oder Nebenbeispiele. Richtwert für ein volles Modul: ca. **80–180 `A/B`-Einträge** (statt hunderter Mikro-Fakten).
- Separat erfassen, was als Konzept eigenständig ist oder an anderer Stelle einen neuen Prüfaspekt ergänzt. Identische oder eng zusammengehörige Aussagen zusammenführen. Bedingungen, Gegenbeispiele und kritische Grenzen als Teil des jeweiligen Konzepts erhalten.

Beispiel QM · Bei Kano prüfen, ob man die Achsen und Kurven zeichnen, Erfüllung und Nichterfüllung vergleichen, ein Beispiel zuordnen und den Zeitpfeil erklären kann (1–2 Konzepteinträge statt 15 Einzelfakten). Bei den 7M einmal definieren, für Ishikawa die zusätzliche Anwendung erklären. Bei Fallbeispielen (Audi, A-Klasse, Lufthansa) reicht eine kompakte Auswertungsregel im Kern; historische Einzelzahlen bleiben im Lesemodus oder Topic.

## Zusammenführen

In `structure.md` das Gesamtzielbudget, die Kapitelbudgets sowie je Leitfrage Voraussetzungen, Zusammenhänge und den Übergang zur nächsten Frage festhalten. Behalte eine gute Skriptreihenfolge bei. Erkläre jeden Gedanken an seinem stärksten Ort. Verweise an anderen Stellen knapp darauf und ergänze dort nur den neuen Aspekt. Plane erst jetzt die Darstellungen.

**Pflicht-Kürzung in der Synthese:** Addiere die Kapitelanalysen nicht ungefiltert. Priorisiere alle `A/B`-Vorschläge modulweit gegen das Zielbudget (4–6 h / 4.000–6.000 Wörter, ca. 80–180 `A/B`-Einträge). Reicht das Budget nicht, stufe weniger prüfungskritische Punkte nachvollziehbar auf `C` oder `D` herab, statt den Umfang aufzublähen.

In `coverage.json` steht ein Array mit einem Eintrag pro eigenständigem Konzept/Lernpunkt. Gleiche Aussagen erhalten eine ID und alle Herkunftskapitel. Verweise in den Kapitelanalysen auf diese IDs. `section` bezeichnet den Heftanker, `refs` die Schlüssel aus heftquellen.js. `evidence` ist ein kurzer, eindeutiger Text- oder Formelteil aus dem fertigen MDX, den der Autor ergänzt. Für ausgelassene C/D-Details entfallen section, refs und evidence. Die Fundstelle bleibt immer erhalten.

```json
[{"id":"qm-kano-zeit","chapters":["1"],"detail":"Kano-Modell: Achsen, drei Kurven, Zeitpfeil und Beispielzuordnung","level":"A","reason":"Forderungsarten unterscheiden und Entwicklung der Erwartungen erklären","source":"Gesamt-PDF S. 58, F. 60","section":"anforderungen","refs":["58"],"evidence":"Begeisterung → Leistung → Basis"}]
```

Die Zuordnung ermöglicht eine Lücken- und Umfangsprüfung. Ob die Erklärung wirklich reicht und kompakt bleibt, beurteilen die Prüfer anhand repräsentativer Prüfungsaufgaben.
