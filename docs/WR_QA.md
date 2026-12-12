# Wirtschaftsrecht · Abschlussprüfung

## Ergänzung 11.12.2026 · Vorlesung 9

**PASS:** neun Vorlesungen / 489 PDF-Seiten / 108 Stationen, elf Topics einschließlich Nachschlagewerk und Gesamtansicht. Die Gesamtansicht enthält zehn kanonische Inhalte. Quiz: 97 Fragen; beide Trainingsklausuren: zehn Aufgaben, 100 Punkte und 150 Minuten als Trainingsvorgabe.

Erneut ausgeführt: `npm run check:wirtschaftsrecht`, `python tools/check-wr-source-coverage.py`, `npm run lint` (0 Fehler / 4 Bestandswarnungen), `npm run build` inklusive Assetcheck (keine PDFs in dist). Die 346 Normeinträge bleiben textgleich. `git diff --check` ohne Whitespace-Fehler.

VL-9-Browserprüfung 1440px hell / 390px dunkel: je acht Sections, sechs Diagramme, 17 Tabellen; keine Fehler, Seitenoverflows, Textclips, doppelten IDs oder Diagrammtexte unter 12px. Alle acht Inhaltsziele funktionieren. Normkarten, Tabellen und Vergleiche bildlich gegen die Quelle gesichtet, breite Inhalte intern erreichbar. Vollständiger Trainingsweg erneut in beiden Ansichten: 97/97 Fragen mit hinterlegtem Antwortschlüssel durchlaufen und gespeichert (Funktionstest, keine fachliche Prüfung), beide Klausuren samt Lösungen geöffnet, Fortschritt reversibel. Rohbelege: `tmp/wirtschaftsrecht/qa-9/` und `flow/report.json`.

Inventar: `WR_INVENTORY_9.md`; ausführlicher Abschluss: `WR_VL9_BUILD_REPORT.md`. Offene Textquellen: viele Vereins-/AG-Normen sowie SE-VO/SEAG/SEBG; im Topic und Nachschlagewerk gekennzeichnet. Keine vollständige externe Rechtsstandsaktualisierung und keine VL 10 gebaut; die drei gezielt geprüften Normhinweise sind nachfolgend benannt.

Review-Nacharbeit: 13 lesbare A/B-Lösungen und Fragen, getrennter SE-Vergleich, fünf korrekte Tabellen-Captions, Stichpunktlisten sowie drei gezielte Rechtsstandshinweise. Alle sechs Schemata passen auf Desktop (659–874 px bei 1004 px verfügbar); mobil interner Scrollbereich mit sichtbarem Hinweis. Stationen 3/6/9 in Quiz und beiden Klausuren abgedeckt. Prüfsystem kontrolliert alle Inventarseiten 1–58 und die getrennten Lösungen. Details und begründete Zurückstellungen im Baubericht.

## Historischer Prüfstand · Vorlesungen 1–8

Stand: 01.12.2026. Ergebnis: **PASS** für Integration, Quellenabdeckung,
Assessments und Browserprüfung. Die nachfolgenden Prüfungen wurden tatsächlich
ausgeführt; Einschränkungen sind unten benannt.

## Vollständigkeit

| Prüfgegenstand | Ergebnis |
| --- | --- |
| Vorlesungen | 8 von 8, 431 PDF-Seiten und alle 95 Quellstationen |
| Begleitdokument | 356 PDF-Seiten; Einleitung und alle 346 Normeinträge vollständig |
| Textvergleich Begleitdokument | Exakt nach Normalisierung der PDF-Zeilenumbrüche; Inhaltsverzeichnis durch Navigation ersetzt |
| Topics | 8 Vorlesungen + Nachschlagewerk + Gesamtansicht = 10 |
| Gesamtansicht | Direkte Einbindung sämtlicher neun kanonischen MDX-Inhalte; 9 Kapitelziele und insgesamt 79 eindeutige Abschnittsanker |
| Quellenlinks | Alle 9 Original-PDFs im Browser mit HTTP 200 und PDF-Inhaltstyp |
| Quiz | 84 Fragen: 10 / 8 / 10 / 10 / 10 / 12 / 12 / 12 je Vorlesung |
| Trainingsklausuren | 2; jeweils alle 8 Vorlesungen, 8 Aufgaben, 80 Punkte, 120 Minuten als Trainingsvorgabe |
| Antworten und Punkte | Eindeutige IDs, gültige Topic-Zuordnungen/Antwortindizes, Quellen/Erklärungen/Musterlösungen/Bewertungshinweise; alle Summen korrekt |

## Ausgeführte Prüfungen

- `npm run check:wirtschaftsrecht`: PASS. Registrierung, Bundle-Vertrag,
  Metadaten/Anker, Originalquellen, Gesamtansicht, Assessment-Abdeckung und Summen.
- `python3.11 tools/check-wr-source-coverage.py`: PASS. 431 Vorlesungsseiten,
  95 Stationen, keine Seitenbereichslücke; alle 346 Normeinträge textgleich.
- `npm run lint`: 0 Fehler; 4 bereits vorhandene Warnungen in FullContentView,
  Surface3DImpl, Visuals-Registry und Button.
- `npm run build`: erfolgreich; alle Assets unter 25 MiB. Bestehende Hinweise
  zu großen Chunks und MDX-Plugin-Laufzeit bleiben bestehen.
- `git diff --check`: keine Whitespace-Fehler; Git meldet nur LF/CRLF-Hinweise.

## Browser und Darstellung

Vorhandenes Chrome über Playwright, Desktop **1440 × 1000 hell** und Mobil
**390 × 844 dunkel**. Keine neue Dependency installiert.

`tools/check-wr-visuals.mjs` prüfte alle 10 Topics in beiden Ansichten, zusätzlich
die bestehenden Referenzen AM Kapitel 5 und Data Science Kapitel 2. Ergebnis:

- 20 Wirtschaftsrecht-Routen ohne Laufzeit-/Konsolen-/Diagrammfehler.
- Keine doppelten DOM-IDs, abgeschnittenen verborgenen Textblöcke oder
  horizontalen Seitenoverflows.
- Keine Diagrammbeschriftung unter 12 px; die intrinsische Schriftgröße wird
  erhalten. Breite Quellschemata und Tabellen scrollen intern.
- Die Gesamtansicht rendert 230 Figure-Elemente. Der statische Modulcheck zählt
  236 Instanzen strukturierender Palette-Komponenten; auch CompareCards ohne
  eigenes Figure-Element sind darin enthalten.
- Inhaltsnavigation geöffnet und letztes Ziel jedes Topics tatsächlich
  angesprungen; auch das neunte Kapitel der Gesamtansicht erreicht das
  vollständige Nachschlagewerk.
- Vergleich mit den Referenzmodulen: dieselbe zentrale Typografie, Palette,
  Karten, Tabellen, Callouts und Lesefläche. Quellenfiguren behalten ihren Typ.
- Jede Quellseite wurde vor dem Aufbau bildlich gesichtet. Abbildungen und
  Normschemata wurden im Quellen-/Cross-Audit gegen ihre Folien geprüft;
  gerenderte Abbildungsblöcke liegen für beide Ansichten vor.

`tools/check-wr-browser.mjs` prüfte den vollständigen Nutzerweg in beiden
Ansichten: Semester → Modul → Quellen/Quiz/Klausuren → Topic. Alle **84 Fragen**
wurden im echten QuizRunner beantwortet: **84/84**, Ergebnis gespeichert.
Beide Klausuren samt sämtlichen Aufgaben und Lösungsanzeige geöffnet.
Topic-Erledigung gespeichert, nach Reload bestätigt und wieder aufgehoben.
Themen- und Quellenlinks zusätzlich gegen das Viewport-Rechteck geprüft, damit
ein übergeordneter `overflow:hidden` keine Breitenfehler verdecken kann.

## Korrigierte technische Befunde

1. Reduzierte Bewegung: globale Transition-Dauer 0,01 ms verfälschte die
   Mermaid-Messung verschachtelter Schemata. 0 s verhindert diesen Effekt und
   erfüllt die bestehende Bewegungsreduktion. Unabhängiger Repro isolierte
   Transition-Dauer als Ursache; Diagrammcode und Animation-Dauer sind erhalten.
2. Zu kleine Diagrammtexte: optionale zentrale API `minWidth="content"`
   ergänzt. Bestehende numerische oder fehlende Werte behalten ihr Verhalten.
3. Mobile Modulübersicht: Grid-Spalten und Kinder können korrekt schrumpfen;
   lange Topic-Titel umbrechen vollständig. Zentraler, kleiner Fix statt
   Wirtschaftsrecht-spezifischer Styles.

## Quelleninventare und fachliche Prüfgrenzen

Die seitenweisen Abbildungsinventare liegen in `WR_INVENTORY_1_3.md`,
`WR_INVENTORY_4_6.md`, `WR_INVENTORY_7_8.md` und `WR_REFERENCE_INVENTORY.md`.
Die Gegenprüfungen stehen in `WR_CROSS_AUDIT_1_6.md` und
`WR_CROSS_AUDIT_7_8.md`; Zuordnung und Prüfkommandos in `WR_SOURCE_MAP.md`.
Keine Zahlen aus Diagrammen geschätzt oder abgeleitet. Lernzeiten sowie
Klausurzeit/-punkte sind redaktionelle Trainingsvorgaben.

Benannte Quellbesonderheiten bleiben sichtbar: VL2 Folien 26/28 widersprechen
sich bei Anmeldung/Gerichtsfehler; VL6 Folie 36 markiert die Abgrenzung
§ 354a HGB/§ 407 BGB; VL7 Folie 36 verkürzt den Fallansatz auf „faktisch
25.000 €“, ohne dass die App daraus eine allgemeine Haftungsobergrenze macht.
Die Gesetzessammlung enthält sinngemäße Wiedergaben/Auszüge und einen eigenen
Prüfvorbehalt auf Seite 9; „§ 34 GG“ auf Seite 356 ist als Quellbezeichnung
gekennzeichnet. Kein aktueller amtlicher Gesetzesstand behauptet.

Automatische Seiten-/Stations- und Worttests sind strukturelle bzw.
lexikalische Belege. Sie ersetzen weder den dokumentierten fachlichen
Quellenabgleich noch eine juristische Aktualitätsprüfung. Browserprüfung mit
Emulation, kein Test auf physischen Mobilgeräten. Es bestehen keine offenen
Integrations- oder Darstellungsbefunde aus den ausgeführten Prüfungen.

Lokale Rohbelege: `tmp/wirtschaftsrecht/browser/report.json`,
`flow/report.json`, `source-coverage.json`, `qa-4-6/browser-report.json`,
`qa-7-8/report.json` sowie zugehörige Screenshots und Kontaktbögen.
