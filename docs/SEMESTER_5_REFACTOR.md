# Semester 5 · Umbau und Abnahme

Basis ist `ba7a679`. Die [Bestandsprüfung](SEMESTER_5_AUDIT.md) dokumentiert die 68 vorhandenen PDFs und die Ausgangsansichten. Die Spalten zählen registrierte Topics einschließlich der beiden Gesamtansichten, direkte Abschnittsanker, eingebettete Übungen, Quizfragen und vorhandene Prüfungsformate. Das QM-Heft wird separat geführt.

| Modul | Topics | Anker | Übungen | Fragen | Prüfungen | Aufgaben |
| --- | ---: | ---: | ---: | ---: | ---: | ---: |
| Data Science | 11 | 72 | 53 | 75 | 0 | 0 |
| Corporate Financial Management | 15 | 109 | 13 | 98 | 4 | 30 |
| Industrieökonomik | 9 | 68 | 56 | 38 | 0 | 0 |
| Qualitätsmanagement | 8 | 70 | 11 | 61 | 2 | 19 |
| Wirtschaftsrecht | 11 | 88 | 108 | 105 | 2 | 20 |
| Multidimensional Leadership | 16 | 117 | 37 | 65 | 3 | 57 |
| **Gesamt** | **70** | **524** | **278** | **442** | **11** | **126** |
| Vorher | 64 | 482 | 241 | 383 | 11 | 126 |

## Orientierung und Darstellung

- `src/components/navigation/SemesterFive.jsx` und die zugehörigen Styles gestalten den Einstieg, die Modulverzeichnisse und die Leseseiten. Fachillustrationen, Lesefortschritt und Abschnittslinks sind auf Semester 5 begrenzt. Die Designregeln erlauben pro Kontext eine eigene Schriftwahl.
- Die Topics laden über `lazyContent.js` bei Bedarf. Abschnitts-IDs bleiben stabil. Die Themenübersichten von QM und Wirtschaftsrecht können die Kapitel weiterhin gemeinsam anzeigen.
- `ReadingWindow.jsx` bietet bei zu breiten Diagrammen eine Detailansicht und den Wechsel zur ganzen Grafik. Tabellen können innerhalb der Lesespalte seitlich scrollen. Das verhindert getrennte Ziffernfolgen und macht längere Bezeichner lesbar.
- Die Quiz- und Prüfungsansichten unterstützen die Rückkehr zur Auswahl, die Nacharbeit falscher Antworten und den Ausdruck von Aufgaben wahlweise mit Lösungen.

## Fachliche Schwerpunkte

- **Data Science** verbindet Daten, Rechenwege und Grafik. Bei der Gegenprüfung von Folie 191 wurden Punktdarstellung, Balken und Mittelwert korrigiert.
- **Corporate Financial Management** ergänzt Risikomanagement aus PDF 15 mit allen 21 Folien. Die [Quellenkarte](CFM_SOURCE_MAP.md) erklärt die abweichende Nummerierung. Interaktive Modelle unterscheiden Quellenwerte und eigene Illustrationen. Bei gleich hohen Rückflüssen liefern die beiden Zeitreihen intern rund 20,87 % und 10,11 %. Der Effektivzins für Holzwurm ist rund 9,30 %. Einsetzen in die Kapitalwertfunktion ergibt jeweils näherungsweise null.
- **Industrieökonomik** enthält die [Vertiefung zu Teil 8 und Teil 9](IOEK_SOURCE_MAP.md). Die Vertiefung zum Bertrand-Modell ist im zugehörigen Kapitel eingebunden.
- **Multidimensional Leadership** bindet [Lit1, Teamarbeiten und EM-Handout](ML_SOURCE_MAP.md) in vier neuen Kapiteln ein. Der Selbsttest enthält 80 Aussagen und ist über die Tastatur bedienbar.
- **Qualitätsmanagement** verbindet Einzelkapitel, Gesamtansicht und den eigenen Hefteintrag. Die sieben Kapitel decken acht Quellblöcke ab. Die Sprungauswahl im Heft berücksichtigt die früheren Abschnittslinks und bleibt in beiden Lesemodi erreichbar.
- **Wirtschaftsrecht** stellt Fälle und Prüfungswege getrennt vom durchsuchbaren Normenverzeichnis dar. Die PDF-Prüfung rekonstruiert den Text aus den Datenfeldern. Acht fehlerhafte Zuordnungen nach Zeilenumbrüchen wurden berichtigt. Alle 346 Einträge mit 803 Definitionen stimmen in der Reihenfolge mit der Sammlung überein. Das prüft den gelieferten Stand, ohne eine Aussage über die heutige Rechtslage.

## Prüfungen wiederholen

```sh
npm run lint
npm run build
node tools/check-semester-5.mjs
python tools/check-wr-source-coverage.py
```

Der lokale Vergleich mit `node tools/check-semester-5.mjs --compare tmp/s5-baseline.json` kontrolliert die bisherigen Topic-IDs, Abschnittsanker, Übungszahlen und Prüfsummen aller vorhandenen Fragen und Prüfungen. Die Hinweise zu veränderten Quellenblöcken betreffen die Erweiterung von Industrieökonomik und die neu gegliederten Rechtskapitel. Prüfsummen oder Seitenzahlen allein beweisen keine vollständige inhaltliche Gleichheit.

Für den Browserlauf die gebaute Vorschau starten und den Pfad zur vorhandenen Playwright-Installation übergeben. Mit der Umgebungsvariable `S5_SECTIONS=1` werden die Abschnitte zusätzlich bei 1440 px hell und 390 px dunkel aufgenommen.

```sh
npm run preview -- --port 5186
node tools/check-semester-5-browser.mjs <playwright/index.mjs> http://127.0.0.1:5186 tmp/s5-matrix
```

Die Matrix prüft 360, 390, 768, 1280 und 1440 px in beiden Themes. Kleine SVG-Beschriftungen unter 11 CSS-Pixeln stehen als gesonderte Hinweise in den Ergebnisdateien. Der Sichtvergleich unter `tmp/compare.html` verwendet lokale Bildschirmfotos. Die Bilder, Prüfprotokolle und Original-PDFs gehören nicht zum statischen Build.

## Ergebnisse des Browserlaufs

- 78 Routen in je zehn Kombinationen aus Breite und Theme wurden auf Seitenüberlauf, doppelte IDs, falsche Sprungziele, abgeschnittene SVG-Beschriftungen, Lade- und Formelfehler geprüft. Die 1.048 neuen Abschnittsaufnahmen stehen lokal neben 964 Aufnahmen vom Ausgangsstand.
- Die Quiz- und Klausurprüfung lief ebenfalls bei allen zehn Kombinationen. Für die elf Prüfungsformate wurden außerdem 44 A4-Ausgaben mit und ohne Lösungen in beiden Themes kontrolliert.
- Das Drucklayout wurde für alle 70 Topics gemessen. 67 Einzelkapitel wurden zusätzlich in Edge als A4 gerendert. Die beiden Gesamtansichten und das Normenregister waren vom PDF-Stapel ausgenommen. Nach Korrekturen an R-Code, einem hohen Entscheidungsdiagramm und den Abständen am Seitenende hatten alle 1.847 Seiten der Stichprobe extrahierbaren Text. Das schließt einzelne ungünstige Umbrüche nicht aus.
- Die Heftnavigation wurde bei 360 und 1440 Pixeln im Lese- und Abschreibmodus auf alle zehn Kapitelziele und die Rückkehr zum Anfang geprüft.

## QM · Zweite Korrekturrunde

Die neun Punkte aus der [ersten Schlussprüfung](../tmp/hefteintrag/qualitaetsmanagement/run-01/opus-final-review.md) sind im [Nachtrag](../tmp/hefteintrag/qualitaetsmanagement/run-01/revision-log.md) dokumentiert. Alle 30 QFD-Zellen stimmen zwischen Heft und Kapitel überein. Die sechs Spalten summieren sich auf 241 Punkte, davon 36 für Abmessung und 24 für den verriegelten Ball. Der Kraftaufwand hat rechnerisch 36,1 %. Bei Kano bleibt der Kurvenbeginn wie auf S. 58 knapp über der Nulllinie. Die geänderten Grafiken zeigen in der Nachprüfung keine überlappenden Beschriftungen. 63 Belegziele und 20 Kapitelsprünge wurden erfolgreich geprüft.

## Grenzen des Quellenbestands

Für die QM-Statistikfolien 316–327 und 331–334, Data Science Kapitel 8, eine gesonderte Vertiefung zu Industrieökonomik 9 und den Reichmann-Auszug zu Teamarbeit IV gibt es keine entsprechende Vorlage im Bestand. Die Auflage des Lit1-Scans ist uneindeutig. Die Gesetzessammlung reicht nicht für sämtliche Normen der neunten Vorlesung. Diese Lücken wurden nicht mit fremdem Material ergänzt.
