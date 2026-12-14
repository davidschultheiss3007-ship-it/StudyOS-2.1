# Multidimensional Leadership · Topic 11 Prüfungs-Playbook · Build Notes

Stand: 13.12.2026 · Claude-Worker (Auftrag Punkt 4) · Prüfung: 18.12.2026.

## Dateien

- `src/modules/semester-5/multidimensional-leadership/topics/11-ml-pruefungs-playbook.js` (neu, id `ml-pruefungs-playbook`)
- `src/modules/semester-5/multidimensional-leadership/topics/11-ml-pruefungs-playbook.mdx` (neu, 8 Sections)
- `docs/ML_PRUEFUNG_PROMPTS.md` (neu): Prompt-Paket als reine Textdatei zum Ausdrucken und für die Offline-Nutzung
- `module.js` und `topics/index.js`: nur je ein Import (index.js: Meta + MDX) und ein Listeneintrag `playbook` angehängt
- `tools/check-ml-module.mjs`: `files.length === 9` → `files.length >= 9` (Topics 10–12 kommen parallel hinzu)
- `TASK_LOG.md`, `CONTENT_INDEX.md`: je ein gezielter Eintrag

## Quellen

Nur Prüfungsunterlagen und Querverweise auf Topics 01–09; keine neuen Fachaussagen.

| Inhalt | Beleg |
| --- | --- |
| Ablauf 30 + 60 Min, Papierfassung, Szenarien A–C, Hilfsmittel, handschriftliche Abgabe, 50 Punkte, Kriterien | Case-Teaser S. 2, Punkt 3 (`output/moodle-ml-report.md` §6.6) |
| Fall: Familienunternehmen 2025, Generations-/Transformationsprozess; Fokus | Case-Teaser S. 1–2 |
| Struktur „Analyse → Entscheidung → Werte → Reflexion“, Schlusssatz „Ich entscheide mich für … weil …“ | Case-Teaser S. 2, Punkt 6 |
| Kompetenzziele | Case-Teaser S. 2, Punkt 4 |
| Kriterien Analyse, Werte, Controlling, Argumentation, KI-Reflexion; KI „transparent reflektiert“, „Haltung im Umgang“ | Gesamtprüfung S. 2, Punkte 3–4 (§6.5) |
| „KI darf unterstützen, aber nicht ersetzen.“ | Gesamtprüfung S. 3, Punkt 6 |
| KI vor/während, Ideensammlung/Strukturierung/Formulierung, keine Vollautomatisation, „Welche Prompts? Welche Grenzen?“, „KI darf dabei helfen, aber nicht denken“ | Prüfungsleistungen PDF-Seite 3 / S 2 (Stand 16.10.2026), per PyMuPDF gelesen |
| 60 Punkte, 2 bis max. 3 Seiten, Themenbereich Wertorientierte Unternehmensführung/Controlling | Prüfungsleistungen S 1 |
| Freigabe 13:00 Uhr, Anmeldung „Ich nehme teil“ | Moodle §6.1/§6.2; offene Punkte §7 |
| Controlling-Checkliste | Section-Titel und Formeln aus Topics 01–03, 05–09 (per Import der Metadaten und Grep der `<Formula>` geprüft) |
| Werte-/Führungsbausteine | Topic 04 (Folien 1–10, 21, 23, 27–30, FAZ-/SPIEGEL-Auszug), Topic 03 (soziale/ökologische Ziele als Nebenbedingungen), Topic 02 (dysfunktionale Verhaltenswirkungen), Topic 06 (Botschaft am Anfang), Topic 01 (Controllerfähigkeiten) |

## Als eigener Vorschlag gekennzeichnet (nicht aus den Unterlagen)

- Minutenplan für Einlesen (0–10/10–20/20–30) und Bearbeitung (5/10/8/8/12/6/6/5 Min).
- Szenario-Auswahlkriterien (DecisionTree, gute/Warnzeichen).
- **Punkte je Kriterium:** Die Unterlagen nennen keine Verteilung. Die Tabelle zeigt seit der Review-Nacharbeit das Übungsraster der Probe-Cases in `exams.js` (10/12/8/8/6/6), ausdrücklich als eigene Annahme gekennzeichnet; der Minutenplan folgt denselben Gewichten.
- Formulierungsbausteine, Rechenweg-Schema, KI-Protokollstruktur, Rückfragenliste.
- Im Prompt-Paket ein einziges Rechenbeispiel (Break-even, F = 100.000, p = 50, v = 30 → 5.000 Stück), ausdrücklich als „Übungsbeispiel, nicht aus dem Skript“ markiert. Die Formel x = F / (p − v) stammt aus Topic 08.

## Nicht behauptet

- Keine Aussage, welche KI-Tools, Endgeräte, WLAN oder Strom zugelassen bzw. vorhanden sind. Das Topic und das Prompt-Paket nennen das als offene Frage. Auch eine allgemeine Laptop-Freigabe steht in den PDFs nicht; sie wird nicht behauptet.
- Ob die Szenarien schon in der Einlesezeit vorliegen, ist offen (Moodle: Case zuerst, „im Anschluss“ Aufgabe und Szenarien).

## Visualisierung (nach Stofftyp, benachbarte Sections unterschiedlich)

| Section | Hauptvisual |
| --- | --- |
| Rahmen | KpiGrid + Cards + DataTable |
| Zeitplan | Timeline + ProportionBar (Farben explizit über Tokens, 8 eindeutige Segmente) + DataTable |
| Szenario | DecisionTree + Cards |
| Struktur | Diagram (Mermaid, `flowchart TB`, damit es mobil ohne Querscrollen passt) + DataTable + Cards |
| Controlling | DataTable (13 Zeilen Frage → Instrument → Topic) + Cards + Callout |
| Werte | Columns/Cards + CompareCard |
| KI | CompareCard (darf/darf nicht) + DataTable-Protokoll + Cards |
| Organisation | Callout + Timeline + DataTable + Card (Rückfragen) |

Keine neue Komponente, keine Topic-spezifische UI, keine Hex-Farben, kein `style=`. Alle Inhalte statisch sichtbar; keine Quiz-/Reveal-Elemente.

## QA

- Eigene Strukturprüfung von Topic 11: 8 Section-Anker = Metadaten in gleicher Reihenfolge, 8 SourceNotes, kein verbotenes Muster.
- `node tools/check-ml-module.mjs`: anfangs nicht lauffähig, weil Topic 10 des parallelen Workers noch ohne `.mdx` war (ENOENT). Nach dessen Abschluss **PASS**: 12 Topics, 90 Sections, 170 Visuals, 14 Quellen; module.js/index.js enthalten 10, 11, 12 in Reihenfolge.
- `npm run lint`: 0 Fehler, 4 Bestandswarnungen.
- `npm run build`: erfolgreich, Assetcheck PASS (bekannte Chunk-/Plugin-Timing-Hinweise).
- Browser (Produktions-Preview Port 4417, Playwright-Chromium, reduzierte Bewegung): 1440 px hell und 390 px dunkel, alle 8 Sections gerendert, 0 Konsolen-/Laufzeitfehler, Dokument-Overflow 0, kein abgeschnittener Text. Sections Zeitplan/Struktur/Controlling einzeln gesichtet.
- Behobene Befunde: Mermaid-Flussdiagramm in Querrichtung zeigte mobil nur den ersten Knoten → `flowchart TB`; ProportionBar wiederholte Palettenfarben bei 8 Segmenten → feste Token-Farben.

## Offen

- Die Kriterientabelle scrollt mobil horizontal (Standardverhalten von DataTable).
- Ein Verweis auf Topic 10 (Rechenwege) wurde nicht eingebaut, weil Topic 10 beim Bau noch nicht registriert war. Sobald es steht, kann die Controlling-Section darauf verweisen.
- Rückfragen an den Dozenten (Seitenumfang, Punkteverteilung, Papier/Moodle, KI-Tools/WLAN/Strom, KI in der Einlesezeit, Form der Offenlegung) beantworten nur der Dozent oder neue Moodle-Infos.
- Review-Findings: H2-Struktur ist jetzt im Topic sichtbar. H1 (Mini-Case), M1 (Aufgaben) und M2 (Rechenweg-Index) betreffen andere Worker; N7 ist nicht Teil dieses Auftrags.
