# Wirtschaftsrecht · Vorlesung 9 · Bau und Prüfung

Stand: 11.12.2026. **Ergebnis: PASS**, mit offenen Gesetzestextquellen.

## Gebaut

`wr-verein-ag-und-se` enthält sämtliche 58 Folien in acht Sections: Rückblick/Lernziele, Verein, AG-Gründung/Aktie, Organe, Haftung, Hauptversammlung/Aktionärsrechte, Kapital und SE. Alle 13 Originalfälle stehen als Exercise mit Quellenlösung im Kapitel; Normen, Lösungsschemata, Merksätze und Zusatzhinweise sind statisch sichtbar. Folie 58 bleibt ausschließlich Ausblick/Vorbereitung auf VL 10; kein VL-10-Topic angelegt.

39 Normblöcke folgen dem bestehenden WR-Muster Tatbestand → Rechtsfolge. Sechs gerichtete Prüfschemata, 17 Lösungstabellen und zwei Systemvergleiche erhalten Originaldaten, Reihenfolge und Lösungsgruppen; die Lernzielübersicht bleibt zweispaltig. Alle Seiten wurden vor dem Bau als Bilder gesichtet. Abbildungsinventar: `WR_INVENTORY_9.md`. Keine geschätzten/abgeleiteten Werte, keine eingebundenen Originalbilder oder PDFs. Lernzeit sowie Klausurpunkte/-zeit sind redaktionelle Trainingsvorgaben.

## Rollenpipeline

Die vier Rollen aus `.codex/agents/` wurden ohne Hilfsworker nacheinander angewendet:

1. PDF-Builder: vollständige Quellenlektüre, Bildinventar, JS/MDX, Registrierung und direkte Gesamtansicht.
2. Fidelity Audit: Fälle, Beträge, Normzitate, Rechtsfolgen, Lösungen und Folienbereiche gegen die lokale PDF abgeglichen; zusätzliche lexikalische Deckungsprobe. Kein offener inhaltlicher Auslassungsbefund. Die Probe allein ist kein semantischer Vollständigkeitsbeweis.
3. Quality Upgrade: Preserve-Map sind die 13 Stationsfolgen und ihre vier Folientypen; unverändert bleiben alle Sachverhalte, Normkriterien, Ergebnisse und Quellenverweise. Belegte Defizite korrigiert: PDF-Wortumbrüche, Gruppierung getrennter Lösungsteile und zu lange Vergleichsüberschriften. Keine zentralen Components/Styles geändert.
4. Exam Builder: 13 neue quellenbasierte Quizfragen; zunächst je eine zusätzliche 10-Punkte-Aufgabe mit Lösung/Bewertung in den beiden vorhandenen Trainingsklausuren. Nach der Review-Nacharbeit jeweils zehn Aufgaben, 100 Punkte und 150 Minuten als ausdrücklich eigene Trainingsvorgabe.

Keine unabhängige Zweitprüferrolle behauptet: alle Durchgänge durch denselben beauftragten Worker.

## Geänderte Dateien

- `src/modules/semester-5/wirtschaftsrecht/topics/10-wr-verein-ag-und-se.{js,mdx}`: neues Bundle; Dateinummer 09 bleibt zur Stabilität beim Nachschlagewerk.
- `src/modules/semester-5/wirtschaftsrecht/module.js`, `topics/index.js`: Quellenliste, Lernreihenfolge und vollständige Registrierung.
- `topics/00-wr-gesamtansicht.{js,mdx}`: alle zehn kanonischen Inhalte direkt eingebunden, einschließlich VL 9.
- `topics/09-wr-gesetzestexte-und-definitionen.mdx`: Quellenlücke und Verweis auf VL 9, keine Quellnorm verändert.
- `questions.js`, `exams.js`: Quiz/Training erweitert.
- `tools/check-wr-module.mjs`, `check-wr-source-coverage.py`, `check-wr-browser.mjs`: VL-9-Abdeckung und neue Gesamtzahlen.
- `tools/build-wr-overview.mjs`, `build-wr-reference.py`: Regeneration erhält neue Reihenfolge und Quellenhinweis.
- `docs/WR_SOURCE_MAP.md`, `WR_REFERENCE_INVENTORY.md`, `WR_INVENTORY_9.md`, `WR_QA.md`, dieser Bericht sowie `TASK_LOG.md`: Quellenstand, Inventar und Prüfbelege.

## QA

| Prüfung | Ergebnis |
| --- | --- |
| `npm run check:wirtschaftsrecht` | PASS: 11 Topics, 9 Vorlesungen, 97 Fragen, 2 Trainingsklausuren; gültige IDs, Anker, Imports und Punktsummen; 13 VL-9-Exercises |
| `python tools/check-wr-source-coverage.py` | PASS: 489 Vorlesungsseiten, 108 Stationen; alle 346 vorhandenen Normeinträge weiterhin textgleich |
| `npm run lint` | 0 Fehler, 4 unveränderte Bestandswarnungen außerhalb dieses Scopes |
| `npm run build` | PASS einschließlich Assetcheck; keine PDFs in dist; bestehende Chunk-/Plugin-Timing-Hinweise |
| Browser 1440 × 1000 hell / 390 × 844 dunkel | Je 8 Sections, 6 Diagramme, 17 Tabellen; keine Laufzeit-/Konsolen-/Diagrammfehler, kleinen Diagrammtexte, Textclips, doppelten IDs oder Seitenoverflows; Inhaltsnavigation erfolgreich |
| Vollständiger Trainingsweg, beide Ansichten | 97/97 Fragen mit hinterlegtem Antwortschlüssel durchlaufen und gespeichert (Funktionstest, keine fachliche Prüfung); beide Klausuren mit Lösungen geöffnet; Topic-Fortschritt gespeichert und reversibel |
| Sichtprüfung | Normkarten, Abbildungen und Vergleiche gegen Folien gesichtet; breite Tabellen/Schemata scrollen intern, auch rechte Ränder aufgenommen |
| `git diff --check` | Keine Whitespace-Fehler, nur Git-Hinweise zu LF/CRLF |

Lokale Rohbelege: `tmp/wirtschaftsrecht/qa-9/report.json`, Einzelbilder und Kontaktbögen, `build-review.log`; `tmp/wirtschaftsrecht/flow/report.json`; `tmp/wirtschaftsrecht/source-coverage.json`; PDF-Kontaktbögen unter `tmp/pdfs/wr9/`. Browserprüfung mit vorhandenem Chrome/Playwright, ohne neue Dependency. Keine Tests auf physischen Mobilgeräten.

## Offene Quellenlücken

Die Gesetzessammlung reicht bis zum Stand von VL 8. Für VL 9 vorhanden sind insbesondere § 31 BGB (S. 14) und §§ 93, 241, 243 AktG (S. 313–315). Wesentliche Vereins-/AG-Normen und sämtliche vollständigen Texte von SE-VO, SEAG und SEBG fehlen; Details in `WR_SOURCE_MAP.md`. Diese Lücken sind im Topic und im Nachschlagewerk sichtbar und werden nicht durch erfundene Gesetzestexte gefüllt.

Die ursprüngliche Fassung wurde ohne externe Rechtsstandsprüfung gebaut. Das unabhängige Review identifizierte anschließend zwei Abweichungen zum heutigen Recht (§§ 31a, 33 BGB) und eine verkürzte Aufzählung (§ 67 AktG); diese sind jetzt direkt neben der unveränderten Folienaussage markiert. Geprüft wurden ausschließlich diese drei Normstellen, keine vollständige Aktualitätsprüfung. VL 10 liegt nicht vor. Keine Dependencies, Commits, Pushes oder Deployments; bestehende unversionierte Dateien unter `output/` unverändert.


## Nacharbeit zum unabhängigen Claude-Review

Grundlage: `WR_VL9_CLAUDE_REVIEW.md` (PASS mit Auflagen). Die ursprüngliche Eigenprüfung hatte die unlesbaren Lösungen und die Zeilenverschmelzung im Vergleich übersehen; beides ist korrigiert.

| Reviewpunkt | Umsetzung und Nachweis |
| --- | --- |
| H1 | Alle 13 Exercises: je zwei getrennte Frageabsätze und ausformulierte A/B-Lösungen. Reviewvorlage gegen Lösungsfolien 8–56 geprüft; Antrag nach § 132 AktG präzise als Möglichkeit formuliert. Alle 26 Lösungsabsätze im Browser geöffnet und sichtbar geprüft. |
| H2 | Folie 56: je zwei getrennte Vergleichspunkte für dualistisches und monistisches System; kein verschmolzener Satz mehr. |
| H3 | Folien 11/15 unverändert: 840 Euro und „schriftlich“. Warnhinweise nennen die heute abrufbaren 3.300 Euro beziehungsweise Textform und erklären die unveränderten Fallergebnisse. |
| M1 | Drei zusätzliche Quizfragen zu Station 3, 6 und 9; nun 13 VL-9-Fragen und 97 insgesamt. Beide Klausuren erhalten eine weitere 10-Punkte-Aufgabe zu allen drei Stationen; jeweils zehn Aufgaben/100 Punkte/150 Minuten als Trainingsvorgabe. |
| M2 | Quellenlücke vorab in beiden Klausurhinweisen erläutert; Verweis auf die Normschemata für Aufgaben 9 und 10. Der verspätete Hinweis am Ende der SE-Lösung entfällt. |
| M3 | Alle sechs Schemata mit ursprünglichen Zeilengrenzen, kompakteren Abständen und sichtbarem Scrollhinweis. Desktopbreiten 692 / 874 / 659 / 760 / 845 / 844 px bei 1004 px verfügbar; alle vollständig sichtbar, Schrift weiterhin mindestens 12 px. Mobil nur interner Scrollbereich, kein Seitenoverflow. |
| M4 | Fünf Gruppentitel als Caption der zugehörigen Tabellen; keine künstlichen Info-Boxen für „Der Drucker“, „Das Kabel“, „Zweckänderung“, „Ausschluss Bernds“ oder „Einberufung“. |
| N1/N2 | Sachverhalte und Ausblick als Listen; Leitfrage von Annas Normenweg getrennt. Alle 13 Lösungsüberschriften tragen den Stationstitel der Folie. |
| N3/N4/N5 | Begriff „geschäftsführende Direktoren“ korrigiert; VL-9-Antwortpositionen unregelmäßig und mehrere Distraktoren angeglichen. VL 1–8 bleiben inhaltlich unverändert. Einheitliche Objekteinrückung. |
| N6/N7 | Prüfsystem verlangt alle Inventarseiten 1–58, 13 getrennte A/B-Lösungen, drei neue Quizfragen und Klausurabdeckung der Stationen 3/6/9. Inventar benennt je Lösungsfolie die tatsächlich verwendeten Komponenten. |
| QA-Berichte | Quizdurchlauf ausdrücklich als Funktionstest mit hinterlegtem Schlüssel bezeichnet. Die fachliche Gegenprüfung erfolgt getrennt gegen die Folien. |

Nicht übernommen: Umstellung auf `flowchart TB` (M3), da alle Diagramme nach dem lokalen Abstands-/Umbruchfix vollständig auf den Desktop passen; LR erhält zudem die Pfeilrichtung der Quelle nach Spec §2.0. Der optionale Dreispaltenumbau sämtlicher Normkarten (N8) wurde zugunsten der lesbaren langen Normkriterien, direkt zugeordneten Rechtsstandshinweise und des etablierten WR-Musters zurückgestellt; keine Inhalte versteckt oder gekürzt. Änderungen an VL 7/8 sowie eine modulweite Änderung der Antwortmuster bleiben gemäß Review ein eigener Auftrag; hier wurden nur die VL-9-Fragen verbessert.

Erneute QA: WR-Check und Quellencheck PASS; Lint 0 Fehler/4 Bestandswarnungen; finaler Build/Assetcheck PASS ohne PDFs; Desktop 1440px hell und Mobil 390px dunkel einschließlich aller geöffneten Lösungen ohne Laufzeit-/Diagrammfehler, Textclips oder Seitenoverflow. Beide erweiterten Klausuren im vollständigen Trainingsweg geöffnet; 97/97 Fragen mit hinterlegtem Antwortschlüssel durchlaufen und gespeichert. Rohbelege in den oben genannten QA-Verzeichnissen; finale Build-Ausgabe `tmp/wirtschaftsrecht/qa-9/build-review.log`.

Gezielter Rechtsabgleich am 11.12.2026: [§ 31a BGB](https://www.gesetze-im-internet.de/bgb/__31a.html), [§ 33 BGB](https://www.gesetze-im-internet.juris.de/bgb/__33.html), [§ 67 AktG](https://www.gesetze-im-internet.de/aktg/__67.html). Die vollständigen Texte der übrigen fehlenden Normen wurden nicht ergänzt.

## Verbleibende Auflagen aus dem Semester-5-Nachreview

Grundlage: `NACHREVIEW_SEMESTER5_CLAUDE.md`, Abschnitt 1. Ausschließlich Wirtschaftsrecht nachgearbeitet; keine Inhalte anderer Module geändert.

- **W-M1 behoben:** Aufgabe 10 der Klausur A bleibt erhalten. Klausur B hat jetzt die eigenständige Aufgabe „Ausschluss, Weisung und Vollversammlung“: Bernds Ausschluss durch das falsche Organ ohne Ladung/Anhörung (Folien 14/16), Weisung des Aufsichtsratsvorsitzenden und Gesamtvertretung/Genehmigung (Folien 26/28), ausdrücklich bezeichnete Variante mit sämtlichen Aktionären ohne Widerspruch zur Heilung der Einberufungsmängel (Folie 40). Aufgabe, Musterlösung und Bewertung unterscheiden sich von Klausur A. Quellenverweis sowie 3/3/4 Punkte bleiben erhalten; weiterhin je zehn Aufgaben, 100 Punkte und 150 Minuten.
- **W-N1 behoben:** „Ergänzung der Folie“ in VL 9 durch „Auf der Folie außerdem“ ersetzt. Das Nachreview nennt acht Stellen; derselbe Titel steht an insgesamt 13 Abschlusszeilen der Lösungsfolien 8–56. Alle 13 sind als Quelleninhalt bezeichnet, ohne den Inhalt zu verändern.
- **W-N2 behoben:** Unsichtbaren abschließenden Zeilenumbruch im B-Lösungstext der Station 13 entfernt.

Geänderte Dateien dieses Durchgangs: `src/modules/semester-5/wirtschaftsrecht/exams.js`, `topics/10-wr-verein-ag-und-se.mdx`, dieser Bericht sowie der Wirtschaftsrecht-Eintrag in `TASK_LOG.md`. Keine Änderungen an Quiz, Registrierung, zentralen Komponenten oder fremden Modulen; kein Commit.

Erneut geprüft: `npm run check:wirtschaftsrecht` PASS (97 Fragen, 13 VL-9-Fragen, zwei Klausuren und korrekte Summen); `python tools/check-wr-source-coverage.py` PASS; `npm run lint` 0 Fehler/4 bestehende zentrale Warnungen; `npm run build` PASS einschließlich PDF-/Assetcheck. Produktionsvorschau bei 1440px hell und 390px dunkel: beide unterschiedlichen Aufgaben 10 samt vollständiger Lösung/Bewertung geöffnet und bildlich geprüft, alle 13 Quellen-Callouts vorhanden, keine Konsolen-/Laufzeitfehler und kein Seitenoverflow. Ein zusätzlicher Vergleich bestätigt unterschiedliche Aufgaben- und Lösungstexte. Das unveränderte Quiz wurde in diesem Durchgang nicht erneut durchlaufen.

Belege: `tmp/wirtschaftsrecht/qa-9/nachreview/report.json` und Screenshots; Build-Ausgabe `tmp/wirtschaftsrecht/qa-9/build-nachreview.log`. Die früher dokumentierten Quellenlücken bleiben bestehen; keine weitere offene Auflage aus dem Wirtschaftsrecht-Abschnitt dieses Nachreviews.
