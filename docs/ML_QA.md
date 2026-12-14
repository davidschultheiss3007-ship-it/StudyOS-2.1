# Multidimensional Leadership · Abschlussprüfung

Stand: 05.12.2026. Vier neue Topics aus den beiden vorliegenden PDFs sind in
Semester 5 integriert. Der Quellenumfang beträgt 78 PDF-Seiten; die Topics
enthalten 28 Sections. Das angekündigte Controlling-Skript 2 liegt nicht vor;
der Modulstatus bleibt daher `in-progress`.

## Quellen und Inhalt

- Alle Quellseiten vor dem Aufbau bildlich gesichtet, dichte Rasterabbildungen
  zusätzlich vergrößert. Die Inventare dokumentieren jede Seite und die
  Entscheidung zwischen Nachbau, zulässigem Fotoausschnitt und Dekoration.
- Unabhängiger Quellenabgleich: `ML_FIDELITY_AUDIT.md`. Alle 87 gedruckten
  Prozentwerte, Kategorien und Reihenfolgen sowie die vollständige
  Lizenz-GmbH-Lösungstabelle, Formeln und Schemata abgeglichen.
- Die Befunde zur Topologie der Schemata wurden korrigiert und erneut geprüft.
  Diagramme und Tabellen sind mit zentralen Learning-Komponenten nachgebaut;
  nur die informative Power-Posing-Fotocollage ist ein Originalausschnitt.
- Originalübungen stehen im Topic. Die offene Rechercheaufgabe hat keine
  vorgegebene Musterlösung; dies ist benannt. Keine zusätzlichen Quizfragen
  oder Probeklausuren für diesen Topic-Auftrag erstellt.
- Keine quantitativen Werte aus unbeschrifteten Kurven geschätzt. Die
  schematischen Koordinaten dienen dem Layout. Die Kontrollsumme 740 TEUR der
  gerundeten FCF-Barwerte ist eine ausdrücklich erläuterte Nachrechnung;
  der gedruckte Gesamtwert 741 TEUR bleibt erhalten.

## Technische Prüfungen

| Prüfung | Ergebnis |
| --- | --- |
| `node tools/check-ml-module.mjs` | PASS: vier Topics, 28 Sections, eindeutige IDs/Anker, Metadatenfelder, vollständige Registrierung, zwei vorhandene PDF-Dateien |
| `npm run lint` | 0 Fehler, vier bestehende Warnungen in FullContentView, Surface3DImpl, Visuals-Registry und Button |
| `npm run build` | Erfolgreich, einschließlich Assetprüfung auf die 25-MiB-Grenze; bestehende Chunkgrößen-/Plugin-Timing-Hinweise |
| `git diff --check` für den Änderungsscope | Keine Whitespacefehler; Git weist auf LF/CRLF-Konvertierung hin |

Die Strukturprüfung ersetzt keinen semantischen Quellenabgleich. Dieser ist
separat dokumentiert; es wird kein unbekanntes Prüfungsformat behauptet.

## Browser und Darstellung

Reproduzierbarer Browsercheck mit vorhandener Playwright-Installation und
lokalem Vite-Server:

```text
node tools/check-ml-browser.mjs path/to/playwright/index.mjs http://127.0.0.1:4186
```

Chrome headless, Desktop **1440 × 1000 hell**, Mobil **390 × 844 dunkel**,
jeweils mit reduzierter Bewegung. Keine neue Projekt-Dependency installiert.

- Alle acht Topic-/Ansichtskombinationen ohne Konsolen-, Laufzeit- oder
  Mermaidfehler. Keine doppelten DOM-IDs, horizontalen Seitenoverflows,
  abgeschnittenen verborgenen Textblöcke oder SVG-Texte außerhalb des ViewBox.
  Der SVG-Boundscheck berücksichtigt die Rotation vertikaler Beschriftungen.
- Mermaid-Beschriftungen behalten mindestens 12 px. Breite Diagramme und
  Tabellen scrollen intern, statt zu unleserlicher Schrift verkleinert zu werden.
- Navigationsweg Semester 5 → Modul tatsächlich geklickt; alle vier Topiclinks
  vorhanden. Beide Original-PDFs liefern HTTP 200 und PDF-Inhaltstyp.
- Inhaltsnavigation in jedem Topic geöffnet und jeweils das letzte Ziel
  angesprungen; Section-Anzahl entspricht den Metadaten.
- Topic 1 in beiden Ansichten als erledigt markiert, Reload mit gespeichertem
  Zustand geprüft und Markierung anschließend wieder aufgehoben.
- Alle eingebundenen Bilder geladen und mit Alternativtext versehen.
- Figure-Captures beider Ansichten und Messprotokoll:
  `output/playwright/multidimensional-leadership/`.

Die zusätzliche Sichtprüfung der kompletten horizontalen Scrollinhalte gegen
die Quellfolien ist in den beiden Abbildungsinventaren dokumentiert. Sie
ergänzt die automatischen Messungen, die keine Bedeutungstreue beweisen.
Die Prüfung verwendet Browseremulation und keine physischen Mobilgeräte.

## Kleine zentrale Erweiterung

`DataChartImpl.jsx` unterstützt optional `series[].labelPosition` und
`preserveSeriesOrder`. Damit stehen die 15 gedruckten Prozentwerte im
gestapelten Diagramm direkt in den Segmenten; die Legende folgt der Quelle.
Beide Optionen sind opt-in, bestehende Aufrufe behalten die bisherigen
Standardwerte. Die verwendeten Farben stammen ausschließlich aus Tokens.
Keine Topic-UI, Styles oder neuen Dependencies ergänzt.

## Sichtbar erhaltene Quellenlücken und Besonderheiten

Skript 2 und der Workshop-Selbstcheck-Fragebogen fehlen. Workshop-Seite 4 hat
eine abweichende Semesterangabe. Die Bezeichnungen „Effizient“ und „Dekoratives
prozedurales Wissen“ auf Seite 23 bleiben als ungewöhnlicher Quellwortlaut
kenntlich. Der pauschale Haftungssatz bleibt ein Workshop-Leitsatz.
Die EVA-Rundungsabweichung bleibt sichtbar. Prüfungsformat, Dauer und Gewichtung
sind inzwischen durch drei Prüfungs-PDFs belegt (siehe `ML_SOURCE_MAP.md`).

Geänderte Bereiche: neues Modul unter
`src/modules/semester-5/multidimensional-leadership/`, Registrierung in
`src/data/moduleRegistry.js` und `src/data/semesters.js`, optionale DataChart-API,
zwei Prüfskripte, `docs/ML_*.md`, API-Ergänzung in `TOPIC_BUILD_SPEC.md`,
`CONTENT_INDEX.md` und `TASK_LOG.md`. Keine Commits oder Pushes ausgeführt.

## Integration Topics 05–09 und 04-Ergänzung (13.12.2026)

Neun Topics, 68 Sections, 14 Quelleneinträge. Details, gelöste COMPONENT-GAPs und
Risiken: `ML_INTEGRATION_REPORT.md`.

| Prüfung | Ergebnis |
| --- | --- |
| `node tools/check-ml-module.mjs` | PASS: 9 Topics, 68 Sections, 143 Palettenvisuals, 14 Quellen, 0 PDF-Downloads, keine offenen COMPONENT-GAP-Marker |
| `npm run lint` | 0 Fehler, 4 bestehende Warnungen (FullContentView, Surface3DImpl, Visuals-Registry, Button) |
| `npm run build` | Erfolgreich inkl. Assetprüfung (keine PDFs, < 25 MiB); bekannte Chunk-/Plugin-Timing-Hinweise |
| `node tools/check-ml-browser.mjs …` (Vite-Dev) | PASS: 18 Routen (9 Topics × 1440 hell / 390 dunkel, reduzierte Bewegung), 136 Sections, 366 Figuren erfasst, 0 Konsolen-/Laufzeit-/Mermaidfehler, kein Seitenoverflow, keine abgeschnittenen Texte, Mermaid-Schrift ≥ 12 px, TOC-Sprung zur letzten Section je Topic |

Zusätzlich: Klicknavigation 04 → 05 → 06 → 07 → 08 → 09 und zurück ohne Konsolenfehler;
die drei umgebauten Abbildungen (T06 Praxis-Abb. 8/9, T07 Abb. 11-19) in beiden Ansichten
einzeln gesichtet und mit den Quellseiten verglichen.
