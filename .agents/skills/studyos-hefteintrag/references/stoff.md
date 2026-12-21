# Vom Skript zum zusammenhängenden Heft

## Quellen und Anforderungen

Erfasse in `sources.json` Dateien und Versionen, Prüfungsform, Lernziele, Übungen, Originalklausuren und die Zuordnung von Quellkapiteln, PDF-Seiten, gedruckten Folien und Topic-Abschnitten. Prüfe jede relevante Folie als Bild. Inventarisiere in `figures.json` Seite, Aussage, Struktur, Auswahl und Begründung. Kopfzeilen und Inhalte entscheiden bei vertauschten Dateinamen. Gesamtansichten und Kopien zählen einmal.

Unterscheide explizite Dozentenhinweise, offizielle Aufgaben, Kompetenzziele und begründete fachliche Einschätzungen. Beziehe notwendige Voraussetzungen ein, auch wenn sie nur einmal vorkommen. Wiederholung allein belegt keine Prüfungsrelevanz. StudyOS-Fragen, Probeklausuren und examFocus dienen zur Gegenprobe. Keine erfundenen Wahrscheinlichkeiten. Bei Hausarbeiten die tatsächlich geforderte Leistung zugrunde legen.

## Kapitel einzeln erörtern

Schreibe pro Kapitel `chapters/NN.md`. Welche Aufgabe muss der Lernende ohne Nachschlagen lösen können? Was muss er dafür definieren, unterscheiden, zeichnen, berechnen oder begründen? Ordne jedes Thema und dann seine Details ein. Begründe Auswahl, Weglassungen und Unsicherheiten mit Fundstellen. Prüfe auch das Verhältnis zu späteren Kapiteln. Eine Erwähnung ersetzt keine Erklärung.

- **A** unverzichtbares Grundlagenwissen, **B** notwendige Anwendung. Beides im Abschreibmodus.
- **C** hilfreiche Vertiefung, bei Mehrwert in den Lesemodus. **D** entbehrlicher Kontext, im Topic belassen.
- Separat erfassen, was eigenständig ist, wiederkehrt oder später vertieft wird. Nur die identische Aussage zusammenführen. Bedingungen, Gegenbeispiele und neue Anwendungen erhalten.

Beispiel QM · Bei Kano prüfen, ob man die Achsen und Kurven zeichnen, Erfüllung und Nichterfüllung vergleichen, Beispiele zuordnen und den Zeitpfeil erklären kann. Der bloße Modellname deckt keine dieser Leistungen ab. Bei den 7M einmal definieren, für Ishikawa die zusätzliche Anwendung erklären.

## Zusammenführen

In `structure.md` je Leitfrage Voraussetzungen, Zusammenhänge und den Übergang zur nächsten Frage festhalten. Behalte eine gute Skriptreihenfolge bei. Erkläre jeden Gedanken an seinem stärksten Ort. Verweise an anderen Stellen knapp darauf und ergänze dort nur den neuen Aspekt. Plane erst jetzt die Darstellungen.

In `coverage.json` steht ein Array mit einem Eintrag pro eigenständigem Detail. Gleiche Aussagen erhalten eine ID und alle Herkunftskapitel. Verweise in den Kapitelanalysen auf diese IDs. `section` bezeichnet den Heftanker, `refs` die Schlüssel aus heftquellen.js. `evidence` ist ein kurzer, eindeutiger Text- oder Formelteil aus dem fertigen MDX, den der Autor ergänzt. Für ausgelassene C/D-Details entfallen section, refs und evidence. Die Fundstelle bleibt immer erhalten.

```json
[{"id":"qm-kano-zeit","chapters":["1"],"detail":"Zeitliche Verschiebung der Forderungen","level":"A","reason":"Entwicklung der Erwartungen erklären","source":"Gesamt-PDF S. 58, F. 60","section":"anforderungen","refs":["58"],"evidence":"Begeisterung → Leistung → Basis"}]
```

Die Zuordnung ermöglicht eine Lückenprüfung. Ob die Erklärung wirklich reicht, beurteilen die Prüfer anhand der geforderten Leistung.
