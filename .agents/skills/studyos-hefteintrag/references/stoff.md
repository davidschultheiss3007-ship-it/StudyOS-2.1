# Vom Skript zum zusammenhängenden Heft

## Quellen und Anforderungen

Erfasse in `sources.json` Dateien und Versionen, Prüfungsform, Lernziele, Übungen, Originalklausuren und die Zuordnung von Quellkapiteln, PDF-Seiten, gedruckten Folien und Topic-Abschnitten. Prüfe jede relevante Folie als Bild. Inventarisiere in `figures.json` Seite, Aussage, Struktur, Auswahl und Begründung. Kopfzeilen und Inhalte entscheiden bei vertauschten Dateinamen. Gesamtansichten und Kopien zählen einmal.

Unterscheide explizite Dozentenhinweise, offizielle Aufgaben, Kompetenzziele und begründete fachliche Einschätzungen. Beziehe notwendige Voraussetzungen ein, auch wenn sie nur einmal vorkommen. Wiederholung allein belegt keine Prüfungsrelevanz. StudyOS-Fragen, Probeklausuren und examFocus dienen zur Gegenprobe. Keine erfundenen Wahrscheinlichkeiten. Bei Hausarbeiten die tatsächlich geforderte Leistung zugrunde legen.

## Umfang abschätzen

Schätze vorab in `structure.md` den Aufwand für den Abschreibmodus. Für ein volles Modul können 4–6 Stunden als Ausgangspunkt dienen. 4.000–6.000 Wörter sind eine grobe Orientierung bei textreichen Heften, kein Mindestumfang und keine Umrechnung für Zeichnungen oder Rechnungen. Kapitelanteile dürfen sich mit dem Quellenbefund ändern. Ausdrückliche Nutzervorgaben gehen vor.

## Kapitel einzeln erörtern

Schreibe pro Kapitel `chapters/NN.md`. Welche typischen Prüfungsaufgaben muss der Lernende ohne Nachschlagen lösen können? Was muss er dafür definieren, unterscheiden, zeichnen, berechnen oder begründen? Ordne jedes Thema und seine **prüfbaren Konzepte** ein. Begründe Auswahl, Weglassungen und Unsicherheiten mit Fundstellen. Prüfe auch das Verhältnis zu späteren Kapiteln. Eine bloße Namensnennung ersetzt keine Erklärung, aber nicht jede Unterzeile braucht einen eigenen Eintrag.

- **A** unverzichtbares Grundlagenwissen (Kerndefinition, Modell, Formel, Entscheidungsregel), **B** notwendige Anwendung (repräsentative Musterrechnungen oder Anwendungen, prüfungskritische Grenzen und Sonderfälle). Beides im Abschreibmodus.
- **C** hilfreiche Vertiefung, kurzer Quellenkonflikt oder Einordnung im Lesemodus (`NurLesen`). **D** entbehrliche Details im Topic. Eine Liste, ein Beispiel oder eine Abbildung kann selbst Prüfungsstoff sein. Entscheide nach Funktion.
- **Konzept- statt Mikrodetail-Granularität:** Ein Eintrag in `coverage.json` repräsentiert ein eigenständiges, prüfbares Konzept, Verfahren oder eine zentrale Abgrenzung – keine einzelnen Tabellenzeilen, Einzelwerte oder Nebenbeispiele.
- Separat erfassen, was als Konzept eigenständig ist oder an anderer Stelle einen neuen Prüfaspekt ergänzt. Identische oder eng zusammengehörige Aussagen zusammenführen. Bedingungen, Gegenbeispiele und kritische Grenzen als Teil des jeweiligen Konzepts erhalten.

Beispiel QM · Bei Kano prüfen, ob man die Achsen und Kurven zeichnen, Erfüllung und Nichterfüllung vergleichen, ein Beispiel zuordnen und den Zeitpfeil erklären kann (1–2 Konzepteinträge statt 15 Einzelfakten). Bei den 7M einmal definieren, für Ishikawa die zusätzliche Anwendung erklären. Bei Fallbeispielen (Audi, A-Klasse, Lufthansa) reicht eine kompakte Auswertungsregel im Kern; historische Einzelzahlen bleiben im Lesemodus oder Topic.

## Zusammenführen

Verbinde in `structure.md` die Leitfragen und Voraussetzungen. Führe doppelte Erklärungen zusammen. Erhalte notwendige Unterschiede, auch wenn dadurch mehr Platz gebraucht wird. Verschiebe Stoff nach Prüfungsrelevanz und vermeide Umstufungen allein für eine Kennzahl.

Nutze `figures.json` für den Abgleich mit dem Skript. Verknüpfe aussagekräftige Vorlagen mit der geplanten Stelle oder vermerke knapp, warum sie zusammengeführt, vereinfacht oder ausgelassen werden. Auch verstreuter Fließtext kann eine Beziehung enthalten, die sich zeichnen lässt. Skizziere für komplexe Stellen vor dem Ausformulieren die tragende Beziehung und eine mögliche Darstellung. Der Autor kann sie beim Rendern ändern.

## Nachweise

`coverage.json` enthält ein Array prüfbarer Konzepte. Eine ID kann mehrere Herkunftskapitel haben. `section` ist der Heftanker, `refs` enthält die Schlüssel aus `shared/quellen.js`. Bei ausgelassenen C/D-Konzepten entfallen section, refs und evidence. Die Quelle bleibt erhalten.

Der Autor ergänzt `evidence` passend zur fertigen Darstellung. Möglich sind ein eindeutiger Text- oder Formelausschnitt als String, ein im Abschnitt einmal verwendetes Element per `{"component":"KanoModell"}` oder eine statische ID per `{"elementId":"kano-kurven"}`. Beide Felder zusammen bezeichnen dasselbe Element. Bei Wiederholungen eignet sich eine ID am konkreten Element oder einem eng zugehörigen Wrapper. Für Markdown-Tabellen genügt auch eine charakteristische Zeile. Mehrere Konzepte dürfen dieselbe Grafik nutzen. Der jeweilige Lerninhalt steht in `detail`.

```json
[{"id":"qm-kano-zeit","chapters":["1"],"detail":"Achsen, Kurven und Zeitpfeil im Kano-Modell erklären","level":"A","reason":"Entwicklung der Erwartungen erklären","source":"Gesamt-PDF S. 58, F. 60","section":"anforderungen","refs":["58"],"evidence":{"component":"KanoModell"}}]
```

Der Locator weist die Stelle im MDX nach. Ob der Inhalt dort tatsächlich verständlich und im richtigen Modus sichtbar ist, prüft die fachliche Abnahme.
