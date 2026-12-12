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
| Analyse von Finanzdaten & Data Science | `src/modules/semester-5/data-science/topics/` | `questions.js` (67 Lernchecks) | `exams.js` (leer; Hausarbeit und Präsentation) | Kapitel 1–7 (11 Topics); Kapitel 8 ohne Quelle; Quellen/Inventar: `docs/DS_KAPITEL_6_7_SOURCE_MAP.md` |
| Corporate Financial Management | `src/modules/semester-5/corporate-financial-management/topics/` | `questions.js` (86 Fragen) | `exams.js` (4 Trainings) | 14 Topics bis Kapitel 5 Finanzierungspolitik; Kapitel 6 Risikomanagement ohne Quelle, Status in-progress; siehe `docs/CFM_KAPITEL_5_BUILD_REPORT.md` |
| Industrieökonomik | `src/modules/semester-5/industrieoekonomik/topics/` | `questions.js` (32 Fragen) | `exams.js` (leer; Prüfungsform nicht belegt) | Acht Vorlesungsteile bis Folie 223; Vertiefungen Teil 1–7, ab Teil 8 nicht vorhanden; Quellen und Abbildungsinventare unter `docs/IOEK_SOURCE_MAP.md` |

Multidimensional Leadership ist unter `src/modules/semester-5/multidimensional-leadership/topics/`
registriert: vier Topics aus beiden vorliegenden PDFs (78 Seiten), siehe
`docs/ML_SOURCE_MAP.md`. Quiz und Probeklausuren sind leer; Originalübungen stehen
in den Topics. Das angekündigte Controlling-Skript 2 liegt noch nicht vor.

Quelleninventar und Plan für die weiteren Kapitel: `docs/SEMESTER_5_PREPARATION.md`.

## Verbindlicher Topic-Vertrag

Jedes inhaltlich ausgearbeitete Topic besteht aus `NN-slug.js` (Metadaten) und `NN-slug.mdx` (Inhalt). Die Zusammenführung erfolgt ausschließlich in `topics/index.js`. Topic-ID, Dateislug und Eintrag in `module.js` müssen identisch sein; Section-IDs in den Metadaten müssen zu den MDX-Section-Ankern passen.

Die aktuelle Quellenzuordnung und der Komponentenvertrag stehen in `docs/TOPIC_BUILD_SPEC.md`. Diese Datei ist die maßgebliche Inhaltsübersicht für Builder und Auditoren.
