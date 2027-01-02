# Content Index

## Semester 4

| Modul | Topic-Verzeichnis | Fragen | Prüfungen | Status |
| --- | --- | --- | --- | --- |
| Asset Management | `src/modules/semester-4/asset-management/topics/` | `questions.js` | `exams.js` | Inhalte vorhanden |
| Behavioral Finance | `src/modules/semester-4/behavioral-finance/topics/` | `questions.js` | `exams.js` | Inhalte vorhanden |
| Human Resources | `src/modules/semester-4/human-resources/topics/` | `questions.js` | `exams.js` | Inhalte vorhanden |
| Business English | `src/modules/semester-4/business-english/topics/` | `questions.js` | optional/leer | geplant |

## Semester 5

| Modul | Topic-Verzeichnis | Fragen | Prüfungen | Status |
| --- | --- | --- | --- | --- |
| Analyse von Finanzdaten & Data Science | `src/modules/semester-5/data-science/topics/` | 75 | Hausarbeit und Präsentation | 11 Topics, Kapitel 1–7. Zu Kapitel 8 fehlt die Quelle. Siehe `docs/DS_KAPITEL_6_7_SOURCE_MAP.md`. |
| Corporate Financial Management | `src/modules/semester-5/corporate-financial-management/topics/` | 98 | 4 Trainings | 15 Einzelthemen bis Kapitel 6 einschließlich Risikomanagement und eine Gesamtansicht mit 15 Sprungzielen; Zusammenfassung zum Abschreiben (11 Kapitel, PDF 1–15 ohne Dublette 6, rund 462 Minuten, 9 Randfolien nur im Leseteil). Siehe `docs/CFM_SOURCE_MAP.md`. |
| Industrieökonomik | `src/modules/semester-5/industrieoekonomik/topics/` | 38 | Prüfungsform nicht belegt | 9 Vorlesungsteile bis Folie 239, Vertiefungen 1–8 und Gesamtansicht mit 9 Sprungzielen; Zusammenfassung zum Abschreiben (Teile 1–9, F. 6–239). Siehe `docs/IOEK_SOURCE_MAP.md`. |
| Multidimensional Leadership | `src/modules/semester-5/multidimensional-leadership/topics/` | 65 | 3 Probe-Cases | 16 Topics mit Prüfungsvorbereitung, Controllingvertiefungen, Teamarbeiten und Selbsttest |
| Qualitätsmanagement | `src/modules/semester-5/qualitaetsmanagement/topics/` | 61 | 2 Trainings | 7 Kapitel plus Gesamtansicht und eigener Hefteintrag ohne Fortschritts-ID; Zusammenfassung zum Abschreiben (Kapitel 1–7, S. 1–327 und AB1–AB7) |
| Wirtschaftsrecht | `src/modules/semester-5/wirtschaftsrecht/topics/` | 105 | 2 Trainings | 9 Vorlesungen, Gesetzessammlung mit Suche und Gesamtansicht; Zusammenfassung zum Abschreiben (9 Kapitel, 439 Inhaltsfolien, rund 396 Minuten, 123 Folien nur im Leseteil). Siehe `docs/WR_SOURCE_MAP.md`. |

Der Bestand umfasst 70 Topics, 442 Lernfragen und 11 Trainings. Je Modul stehen die Fragen in `questions.js` und die Trainings in `exams.js`. Die Bestandsprüfung ist in `docs/SEMESTER_5_AUDIT.md` dokumentiert.

### Multidimensional Leadership

Die ersten neun Topics behandeln die zwei Skripte, drei Weber/Schäffer-Auszüge und zwei Presseartikel (Ergänzung Topic 04). Die Quellenzuordnung steht in `docs/ML_SOURCE_MAP.md`. Topics 13 und 14 erschließen den Scan Lit1.pdf, Topic 15 die Teamarbeiten und Topic 16 den EM-Test. Der in Teamarbeit IV erwähnte Text von Reichmann liegt nicht vor.

Prüfung: schriftlicher Live-Case am 18.12.2026 und
Präsentationen im Januar 2027 (50/50 Punkte laut Stand 01.12.2026; Widerspruch zum
älteren Stand 60 Punkte dort benannt). Quiz: `questions.js` (65 selbst erstellte Lernchecks mit Quellenbezug);
`exams.js`: drei selbst erstellte Probe-Cases (Szenarien A–C, je 50 Punkte, kein Original der Dozentur).
Originalübungen stehen in den Topics. Controlling-Skript 2 liegt nicht vor.

Prüfungs-Playbook für den Live-Case: Topic 11 `ml-pruefungs-playbook`; Prompt-Vorlagen zum Ausdrucken in `docs/ML_PRUEFUNG_PROMPTS.md`, Bauhinweise in `docs/ML_PLAYBOOK_BUILD_NOTES.md`.

Mündliche Prüfung (Präsentationen 08./15./22.01.2027): Topic 12 `ml-muendliche-pruefung` (Format, Cluster→Topics, Bewertung, Phasenplan, Checklisten, Rollen, Praxistransfer, offene Punkte); To-do-/Rückfragenliste in `docs/ML_MUENDLICHE_PRUEFUNG.md`, Bauhinweise in `docs/ML_MUENDLICHE_BUILD_NOTES.md`.

Quelleninventar und Plan für die weiteren Kapitel: `docs/SEMESTER_5_PREPARATION.md`.

## Verbindlicher Topic-Vertrag

Jedes inhaltlich ausgearbeitete Topic besteht aus `NN-slug.js` (Metadaten) und `NN-slug.mdx` (Inhalt). Die Zusammenführung erfolgt ausschließlich in `topics/index.js`. Topic-ID, Dateislug und Eintrag in `module.js` müssen identisch sein; Section-IDs in den Metadaten müssen zu den MDX-Section-Ankern passen.

Die aktuelle Quellenzuordnung und der Komponentenvertrag stehen in `docs/TOPIC_BUILD_SPEC.md`. Diese Datei ist die maßgebliche Inhaltsübersicht für Builder und Auditoren.

Rechenwege und Formelübersicht: Topic 10 `ml-rechenwege-und-formeluebersicht` (Formelindex zu Topics 01–09 mit Einsatz/Entscheidungsregel/Fundstelle, Kennzahl je Case-Frage, Mini-Case-PDF wortgetreu als Übungen mit Strukturvorschlag); Bauhinweise in `docs/ML_PRUEFUNGSTRAINING_BUILD_NOTES.md`.
