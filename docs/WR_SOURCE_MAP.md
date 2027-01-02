# Wirtschaftsrecht · Quellen und Integration

Modul-ID: `wirtschaftsrecht`, Semester: `semester-5`, Topic-Präfix: `wr-`.
Fachliche Grundlage sind ausschließlich die zehn bereitgestellten PDFs unter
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
| Vorlesung_Nr_9_Folien_Verein_AG_und_SE_HDBW.pdf | 58 | wr-verein-ag-und-se | 13 |
| Wirtschaftsrecht_2_Relevante_Gesetzestexte_Definitionen.pdf | 356 | wr-gesetzestexte-und-definitionen | 346 Normeinträge |

Summe: **489 Vorlesungsseiten, 108 Stationen und 356 Seiten Begleitdokument**.
Die 346 Normeinträge (einschließlich der Fortsetzung auf S. 321) und die Einleitung
werden vollständig übernommen. Das Inhaltsverzeichnis auf S. 1–8 wird in der App
durch Navigation ersetzt; die Original-PDF bleibt ausschließlich lokal unter `sources/`.

`wr-gesamtansicht` bindet alle zehn MDX-Dateien direkt ein, einschließlich
Kernaussagen und Prüfungsschwerpunkten. Keine gekürzte Parallelfassung.
Einzelthemen bleiben über dieselbe Modulregistrierung erreichbar.

## Quellenstand

Die Gesetzessammlung nennt auf S. 9 Ausgangsstand 2021 mit späteren Ergänzungen,
teilweise sinngemäße Wiedergaben und Auszüge sowie einen eigenen Prüfvorbehalt.
Dieser Vorbehalt ist im Nachschlagewerk und in der Gesamtansicht sichtbar.
Keine vollständige externe Rechtsstandsaktualisierung und keine ergänzte Rechtsberatung. Bei VL 9 kennzeichnen drei gezielt geprüfte Hinweise die abweichenden Folienaussagen zu §§ 31a, 33 BGB und die verkürzte Aufzählung zu § 67 AktG (Abgleich 11.12.2026); die Quelltexte bleiben erhalten.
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
  allen zehn Inhalten, statischen Quellenangaben, mindestens acht Quizfragen pro
  Vorlesung, vollständige Lösungen/Quellen, beide Klausuren mit allen neun
  Vorlesungen, konsistente Punkte und Antwortschlüssel.
- Quellencheck: alle 108 Quellstationen im jeweiligen Topic, lückenlose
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
bereitgestellten PDF. Die zweite aktualisiert nur die Metadaten der Gesamtansicht
aus den zehn kanonischen Topics. Imports, Kapiteltrenner, Leitfragen und
Wiederholungen in `00-wr-gesamtansicht.mdx` werden von Hand gepflegt.
Danach alle Prüfungen erneut
ausführen. Keine Änderungen an den Originalquellen.

## Vorlesung 9 · Integration und Quellenlücken

`10-wr-verein-ag-und-se.{js,mdx}` bildet VL 9 ab. Die Dateinummer 09 bleibt beim bestehenden Nachschlagewerk; Topic-IDs und gespeicherter Fortschritt bleiben erhalten. Lernreihenfolge: VL 1–9, Nachschlagewerk. Die Gesamtansicht bindet alle zehn kanonischen Inhalte direkt ein. VL 10 ist nur auf Folie 58 angekündigt und wird mangels Quelle nicht gebaut.

Die Gesetzessammlung endet beim Stand von VL 8. Für VL 9 relevante vorhandene Einträge sind insbesondere § 31 BGB (S. 14), § 93 AktG (S. 313), § 241 AktG (S. 314) und § 243 AktG (S. 315). Diese sind keine vollständige Abdeckung der neuen Vorlesung.

| Bereich | Offene Textgrundlage aus VL 9 |
| --- | --- |
| Verein | Insbesondere §§ 21, 22, 26, 27, 31a, 32, 33, 36–39, 56–59, 65, 68, 70, 71, 77 BGB fehlen als eigene vollständige Normeinträge. |
| AG | Die in VL 9 genannten AG-Normen zu Gründung, Aktie, Organen, Hauptversammlung und Kapitalmaßnahmen sind bis auf die genannten Auszüge (§§ 93, 241, 243 AktG) nicht vollständig in der Sammlung vorhanden. |
| SE | SE-VO, SEAG und SEBG fehlen vollständig als Gesetzestexte; vorhanden sind ausschließlich die Erläuterungen und Normschemata der Vorlesung 9, insbesondere Folien 51 und 55. |

Keine vollständigen externen Gesetzesfassungen ergänzt. Drei gezielte Rechtsstandshinweise bei VL 9 ersetzen keine umfassende Aktualitätsprüfung. Quellenvorbehalte und Normschema-Charakter sind in Topic, Nachschlagewerk und Gesamtansicht sichtbar. Abbildungsinventar: `WR_INVENTORY_9.md`; Bau-, Fidelity-, Qualitäts- und Assessment-Nachweis: `WR_VL9_BUILD_REPORT.md`.

## Zusammenfassung zum Abschreiben

`zusammenfassung/index.mdx` fasst die Vorlesungen 1 bis 9 in neun Kapiteln zusammen (rund 396 Minuten, Grenze 396). `docs/wr/zusammenfassung-seiten.json` ordnet alle 489 Folien zu: 439 Inhaltsfolien, davon 123 nur im Leseteil, und 50 freie Folien. Das Nachschlagewerk ist nicht Teil der Zusammenfassung.

BGB-Normen stehen nur mit Zweck und Folge da, weil das BGB nach Davids Kenntnis in die Klausur darf (nicht bestätigt). Normen anderer Gesetze stehen mit ihren Voraussetzungen im Heft. Abweichungen des Skripts vom geltenden Recht und Widersprüche zwischen Folien stehen in den Lesekästen. Ergänzungen aus dem Gesetz, die nicht im Skript stehen, tragen im Heft ein †.

Prüfung: `node tools/check-zusammenfassung.mjs --modul wirtschaftsrecht`.
