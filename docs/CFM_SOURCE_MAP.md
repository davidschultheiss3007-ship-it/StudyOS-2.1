# Corporate Financial Management: Quellen und Umsetzung

30.12.2026 · Das 16. Topic `cfm-gesamtansicht` bindet alle 109 Abschnitte der 15 Einzelthemen in Lernreihenfolge ein (01, 02, 04, 03, 05, 07–16). Die 15 Kapitelanker und Rückblicke verweisen auf denselben Stoff. Die 15 PDFs umfassen 440 Seiten, davon 420 ohne die Dublette PDF 6. Die Lernzeit der Einzelthemen beträgt zusammen 1.520 Minuten und fällt bei Nutzung der Gesamtansicht nur einmal an.

30.12.2026 · Zusammenfassung zum Abschreiben: `zusammenfassung/index.mdx` im Modul, Seitenplan `docs/cfm/zusammenfassung-seiten.json` mit 420 Folien (356 mit Inhalt, 64 frei mit Grund). Neun Inhaltsfolien stehen nur im Leseteil (`teil: "lesen"`: 2.39, 8.15, 8.16, 10.8, 11.10, 12.12, 12.15, 14.18, 14.21), fünf in beiden Teilen (`nachweisLesen`: 1.11, 4.24, 11.14, 12.13, 12.14). Rund 462 Minuten, Grenze für CFM 470 (von David am 30.12.2026 freigegeben). Seitenkennung `PDF.Folie`, zum Beispiel 8.12. PDF 6 entfällt als Dublette von PDF 4, F. 15–34. Prüfung: `node tools/check-zusammenfassung.mjs --modul corporate-financial-management`.

Stand 22.12.2026 · 15 PDFs, 15 Topics und 109 Abschnitte. PDF 6 ist eine Dublette. Kapitel 5 ergibt zwei Topics. Neu hinzugekommen ist Kapitel 6 mit 21 Folien. Ursprünglicher Workflow: `CFM_WORKFLOW.md`; Ergänzung Kapitel 5 einschließlich Quellenabgleich und QA: `CFM_KAPITEL_5_BUILD_REPORT.md`.

Aktualisiert: 2026-12-11. PDFs sind die Primärquelle; Markdown dient ausschließlich der Klärung und Gegenprüfung. Quellenordner: `sources/semester-5/Corporate Financial Management/`.

## Verbindliche Zuordnung aller vorhandenen PDFs

| PDF | Seiten / lokale Folien | Topic-ID | Einordnung |
| --- | --- | --- | --- |
| `1.CorpFM - Vorlesung 1.pdf` | 1–16 | `cfm-einfuehrung` | Einführung und Prüfungsrahmen |
| `2-CorpFM - Vorlesung 2 Grundlagen.pdf` | 1–47 | `cfm-finanzberichte-und-kennzahlen` | Kapitel 2.1 |
| `3-CorpFM - Vorlesung - Kapitel 2.1-Übung.pdf` | 1–7 | `cfm-finanzkennzahlen-uebung` | Wiederholung, Global-Rechenfälle |
| `4-CorpFM - Vorlesung 2.2 Shareholder Value Management.pdf` | 1–34 | `cfm-shareholder-value-management` | Kapitel 2.2 und 2.3 ab Folie 15 |
| `5-CorpFM - Vorlesung - Kapital 2.2-Übung.pdf` | 1–4 | `cfm-shareholder-value-uebung` | Kenneth Cole / DCF |
| `6-CorpFM - Vorlesung - Kapitel 2.3.pdf` | 1–20 | `cfm-shareholder-value-management` | Vollständige Dublette von PDF 4, Folien 15–34 |
| `7-CorpFM - Vorlesung - Kapitel 2.4.pdf` | 1–19 | `cfm-principal-agent-theorie` | Principal-Agency-Theory |
| `8-CorpFM - Vorlesung - Kapital 3-3.1.pdf` | 1–40 | `cfm-eigenkapitalfinanzierung` | Eigenkapital / Private Equity |
| `9-CorpFM - Vorlesung - Kapital 3.2.pdf` | 1–32 | `cfm-ipo` | Börsengang |
| `10-CorpFM - Vorlesung - Kapitel 4-4.2.pdf` | 1–48 | `cfm-fremdkapital-grundlagen` | Grundlagen und kurzfristige Finanzierung |
| `11-CorpFM - Vorlesung - Kapital 4.3.pdf` | 1–22 | `cfm-langfristige-fremdfinanzierung` | Langfristige Finanzierung |
| `12-CorpFM - Vorlesung - Kapitel 4.4.pdf` | 1–23 | `cfm-ratings` | (Marktimplizite) Ratings |
| `13-CorpFM - Vorlesung - Kapitel 4.5.pdf` | 1–56 | `cfm-sonderformen-fremdfinanzierung` | Mezzanine und Kreditsurrogate |
| `14-CorpFM - Vorlesung - Kapital 5.pdf` | 1–36 / 37–51 | `cfm-kapitalstrukturpolitik` / `cfm-ausschuettungspolitik` | Kapitel 5.1 / 5.2, V26-12-07 |
| `15-CorpFM - Vorlesung - Kapitel 6.pdf` | 1–21 | `cfm-risikomanagement` | Risikokategorien, Risikomanagementprozess, Hedging und Derivate · V26-12-14 |

15 Dateien, 440 PDF-Seiten, 420 nach Abzug der Dublette. Die 20 Seiten von PDF 6 stimmen nach Normalisierung von Versionsdatum/Foliennummer textlich vollständig mit PDF 4 überein; eingebettete Bildbytes sind pro Seite identisch, ebenso die Vektorobjektzahlen. Kein künstlicher zusätzlicher Eintrag 06; Kapitel 5 ist in Topics 14 und 15 geteilt. Die bestehende ID des Shareholder-Value-Topics bleibt erhalten.

Die Lernreihenfolge ist 01, 02, 04 (Übung 2.1), 03, 05 (Übung 2.2), 07–16. Foliennummern beginnen je PDF neu; Quellenbezüge nennen deshalb Kapitel/Skript. Die Quellen für Finanzierungspolitik und Risikomanagement liegen vor.

Workflow und Abnahmestand: `CFM_WORKFLOW.md`, Ergänzung `CFM_KAPITEL_5_BUILD_REPORT.md`. Seiten-/Abbildungsinventare, Ableitungen und Quellenfehler: `CFM_BUILD_ROOT.md`, `CFM_BUILD_A.md`, `CFM_BUILD_B.md`, `CFM_BUILD_C.md`, `CFM_KAPITEL_5_BUILD_NOTES.md`.

Original-PDFs bleiben ausschließlich im lokalen Quellenordner; sie werden seit der Projektentscheidung vom 2026-12-07 nicht veröffentlicht oder durch Vite gebündelt. Bibliografische Angaben bleiben sichtbar. Diagramme, Schemata, Tabellen und Formeln werden mit zentralen Learning-Komponenten nachgebaut.

## Historischer Prüfstand der ersten drei Topics (2026-11-03)

Die folgenden Angaben dokumentieren den damaligen Stand. Neue Gesamtzahlen und die aktuelle technische Abnahme stehen im Workflowbericht. Historische Dateinamen und PDF-Downloadchecks sind überholt; maßgeblich sind die Tabelle oben und die Entscheidung vom 2026-12-07.

Stand: 2026-11-03. PDF ist auf ausdrücklichen Nutzerwunsch die Primärquelle; Markdown dient ausschließlich zur Klärung und Gegenprüfung. Keine externe fachliche Ergänzung.

| Topic-ID | PDF unter `sources/semester-5/Corporate Financial Management/` | Abdeckung |
| --- | --- | --- |
| `cfm-einfuehrung` | `1.CorpFM - Vorlesung 1.pdf` | 16 Seiten/Folien, Organisation und Kapitel 1, V26-10-13 |
| `cfm-finanzberichte-und-kennzahlen` | `2-CorpFM - Vorlesung 2 Grundlagen.pdf` | 47 Seiten/Folien, Kapitel 2.1 einschließlich Corporate Governance, V26-10-13 |
| `cfm-shareholder-value-management` | `3.CorpFM - Vorlesung 2.2 Shareholder Value Management.pdf` | 34 Seiten/Folien, Kapitel 2.2 und ab Folie 15 auch 2.3 WACC/CAPM, V26-11-02 |

Die drei Dateien sind keine Kapitel 1–3 der Gesamtmodulagenda: Die späteren Kapitel zur Beschaffung von Eigen-/Fremdkapital, Finanzierungspolitik und Risikomanagement liegen noch nicht vor. Foliennummern beginnen in jedem PDF erneut bei 1. Quellenangaben nennen deshalb immer das Skript.

## Technische Einbindung

Vollständiges Bundle unter `src/modules/semester-5/corporate-financial-management/`, registriert in `src/data/moduleRegistry.js` und Semester 5. Dateipräfixe 01/02/03 dienen der Reihenfolge; die Topic-ID ohne Dateipräfix entspricht dem bestehenden Projektpattern. Präfix `cfm-` verhindert Kollisionen mit gespeicherten Fortschritts-IDs anderer Module.

Die drei Original-PDFs und die verwendeten Bildausschnitte werden lokal durch Vite gebündelt. Quellenbilder erhalten beschreibende Alt-Texte und Begleittext; sie sind statisch sichtbar. Originalschemata bewahren räumliche Zusammenhänge und Beschriftungen. Formeln und Kennzahlen werden zusätzlich als zugängliche Learning-Komponenten dargestellt. Keine neuen Dependencies, Komponenten oder Topic-Styles.

## Prüfungsrahmen

Vorlesung 1, Folie 5: Klausur zu 100 %, 90 Minuten, Wissensfragen, praxisbezogene Fragen und Single Choice. Formelsammlung laut Skript vorhanden. Kein Prüfungstermin angegeben.

18 Single-Choice-Wissenschecks stehen ausschließlich in `questions.js`. Das Training in `exams.js` umfasst 45 Punkte/45 Minuten zu den vorliegenden Quellen. Dauer und Punkte sind didaktische Festlegungen dieses Trainings und keine Angaben zu einer offiziellen Klausur. Aufgaben behandeln Begriffe, Bilanz, Global-Rechenbeispiele, Agency-Probleme, CAPM und WACC; Lösungen und Quellen sind hinterlegt.

## Quellenwidersprüche

Die Topics kennzeichnen relevante Inkonsistenzen lokal, darunter die ROE-Beispielrechnung und abweichende Kennzahlendefinitionen in den Vergleichstabellen sowie die DCF-Gesamtformel und CML/SML-Beschriftung. Originalgrafiken dokumentieren dabei den Quellenstand. Historische Tabellen, Studien und Rechts-/Governance-Hinweise werden als Skriptinhalt dargestellt; sie sind keine Aktualitätsbehauptung für heutige Markt- oder Rechtsverhältnisse.

Unabhängige visuelle Bewertung und Abnahme: `docs/CFM_VISUAL_AUDIT.md`.

## Technische Abnahme

- Lint: keine Fehler, vier bereits vorhandene Warnungen. Build erfolgreich; bestehende Warnung für große Chunks.
- 24/24 Section-Anker, gültige eindeutige Fragen-IDs und Topic-Zuordnungen, Trainingspunkte 45 = 15 + 15 + 15 geprüft.
- Produktions-Chromium: drei Topics bei 1440/768/390/360 px ohne horizontalen Seitenoverflow, fehlende Bilder, KaTeX-Fehler oder Konsolenfehler. Große native Tabellen dürfen innerhalb ihres Containers horizontal gescrollt werden.
- Semesterzugang, drei Original-PDFs (HTTP 200), Inhaltsnavigation, Training und Quiz (18/18), Fortschrittspersistenz nach Reload erfolgreich.
- Modul- und Trainingsansicht auch bei 360 px ohne Seitenoverflow. Alle 18 Bildlinks öffnen lokal gebündelte Abbildungen; Bilanzzoom exemplarisch tatsächlich geöffnet. WACC-Tabelle enthält alle 20 Zeilen.
- Hell/Dunkel visuell gesichtet; acht Sections des Shareholder-Value-Topics bleiben im Druckmodus sichtbar. Vollständiges paginiertes Drucklayout und physische Mobilgeräte wurden nicht abgenommen.
- Screenshots unter `output/playwright/cfm/`. Reproduzierbare Rohberichte und Zwischenrenderings liegen unter dem ignorierten `tmp/cfm/`.
