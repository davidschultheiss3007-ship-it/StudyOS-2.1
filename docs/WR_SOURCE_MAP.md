# Wirtschaftsrecht · Quellen und Integration

Modul-ID: `wirtschaftsrecht`, Semester: `semester-5`, Topic-Präfix: `wr-`.
Fachliche Grundlage sind ausschließlich die neun bereitgestellten PDFs unter
`sources/semester-5/Wirtschaftsrecht/`. Die Skripte nennen WS 2026/2027.

| Datei | PDF-Seiten | Topic-ID | Stationen |
| --- | ---: | --- | ---: |
| Vorlesung_Nr_1_Folien_Kaufleute_HDBW.pdf | 57 | wr-kaufleute | 13 |
| Vorlesung_Nr_2_Folien_Handelsregister_HDBW.pdf | 31 | wr-handelsregister | 6 |
| Vorlesung_Nr_3_Folien_Firmenrecht_HDBW.pdf | 55 | wr-firmenrecht | 12 |
| Vorlesung_Nr_4_Folien_Prokura_etc_HDBW.pdf | 59 | wr-prokura-und-handlungsvollmacht | 13 |
| Vorlesung_Nr_5_Folien_Handelsvertreter_HDBW.pdf | 55 | wr-handelsvertreter | 12 |
| Vorlesung_Nr_6_Folien_Handelsgeschaefte_Handelskauf_HDBW.pdf | 58 | wr-handelsgeschaefte-und-handelskauf | 13 |
| Vorlesung_Nr_7_Folien_Personengesellschaften_stille_Gesellschaft_HDBW.pdf | 58 | wr-personengesellschaften | 13 |
| Vorlesung_Nr_8_Folien_Die_GmbH_HDBW.pdf | 58 | wr-gmbh | 13 |
| Wirtschaftsrecht_2_Relevante_Gesetzestexte_Definitionen.pdf | 356 | wr-gesetzestexte-und-definitionen | 346 Normeinträge |

Summe: **431 Vorlesungsseiten, 95 Stationen und 356 Seiten Begleitdokument**.
Die 346 Normeinträge (einschließlich der Fortsetzung auf S. 321) und die Einleitung
werden vollständig übernommen. Das Inhaltsverzeichnis auf S. 1–8 wird in der App
durch Navigation ersetzt; das vollständige Original bleibt als Download erreichbar.

`wr-gesamtansicht` bindet alle neun MDX-Dateien direkt ein, einschließlich
Kernaussagen und Prüfungsschwerpunkten. Keine gekürzte Parallelfassung.
Einzelthemen bleiben über dieselbe Modulregistrierung erreichbar.

## Quellenstand

Die Gesetzessammlung nennt auf S. 9 Ausgangsstand 2021 mit späteren Ergänzungen,
teilweise sinngemäße Wiedergaben und Auszüge sowie einen eigenen Prüfvorbehalt.
Dieser Vorbehalt ist im Nachschlagewerk und in der Gesamtansicht sichtbar.
Keine externe Rechtsstandsaktualisierung und keine ergänzte Rechtsberatung.
Quiz und Probeklausuren prüfen das bereitgestellte Material. Zeit und Punkte der
Probeklausuren sind ausdrücklich Trainingsvorgaben; ein verbindliches
Prüfungsformat ist den Quellen nicht zu entnehmen.

## Reproduzierbare Prüfungen

```text
npm run check:wirtschaftsrecht
python3.11 tools/check-wr-source-coverage.py
npm run lint
npm run build
```

Der Python-Quellencheck benötigt Python und PyMuPDF; auf anderen Systemen kann
`python` oder `python3` statt `python3.11` verwendet werden.

- Modulcheck: vollständige Registrierung, eindeutige IDs/Anker, Gesamtansicht mit
  allen neun Inhalten, Original-Downloads, mindestens acht Quizfragen pro
  Vorlesung, vollständige Lösungen/Quellen, beide Klausuren mit allen acht
  Vorlesungen, konsistente Punkte und Antwortschlüssel.
- Quellencheck: alle 95 Quellstationen im jeweiligen Topic, lückenlose
  Seitenbereiche sowie exakter Textvergleich jedes Eintrags der Gesetzessammlung
  nach Normalisierung der PDF-Zeilenumbrüche.
- Grenzen: Seiten-/Stationsabdeckung beweist allein keine semantische
  Vollständigkeit. Dafür dienen die dokumentierten Fidelity-Audits und
  Abbildungsinventare; die Browserkontrolle prüft die tatsächliche Darstellung.

Optionale Browserprüfungen mit einer vorhandenen Playwright-Installation und
laufendem lokalen Server (keine neue Projekt-Dependency erforderlich):

```text
node tools/check-wr-browser.mjs path/to/playwright/index.mjs http://127.0.0.1:4175
node tools/check-wr-visuals.mjs path/to/playwright/index.mjs http://127.0.0.1:4175
```

Die Läufe verwenden Chrome; `PLAYWRIGHT_CHANNEL` erlaubt einen anderen
installierten Browserkanal. Messprotokolle und Screenshots liegen unter
`tmp/wirtschaftsrecht/flow/` beziehungsweise `tmp/wirtschaftsrecht/browser/`.

## Regeneration

```text
python3.11 tools/build-wr-reference.py
node tools/build-wr-overview.mjs
```

Die erste Datei regeneriert ausschließlich das Quellen-Nachschlagewerk aus der
bereitgestellten PDF; die zweite aktualisiert Metadaten und Imports der
Gesamtansicht aus den neun kanonischen Topics. Danach alle Prüfungen erneut
ausführen. Keine Änderungen an den Originalquellen.
