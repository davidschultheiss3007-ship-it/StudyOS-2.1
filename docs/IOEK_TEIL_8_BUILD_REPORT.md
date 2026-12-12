# Industrieökonomik Teil 8 – Abschlussbericht

Stand: 11.12.2026, nach Umsetzung des unabhängigen Claude-Reviews.

## Gebaut

`ioek-teil-8` schließt an Teil 7 an: Kapitel 12d–12e aus allen 24 PDF-Seiten, gedruckte Folien 200–223. Acht Sections behandeln Nachfrage/Bertrand, Preisreaktionen, Preisprozess, Best-Preis-Garantie, Differenzierung mit vollständiger Herleitung, vier PD-Grafiken, Gleichgewicht/Grenzfälle und Quersubventionierung. Neun Diagramme sind mit der vorhandenen `SchematicFigure` nachgebaut; vier neue Wissenschecks ergeben insgesamt 32 Fragen. `exams.js` bleibt leer.

Beim ersten Bau wurden die Rollen PDF-Builder → Fidelity Audit → Quality Upgrade → Exam Builder nacheinander durch denselben Worker angewendet. Anschließend erfolgte der [unabhängige Claude-Review](IOEK_TEIL_8_CLAUDE_REVIEW.md); seine Befunde sind unten abgearbeitet. Inventar und Preserve-Map: [Build-Notes](IOEK_TEIL_8_BUILD_NOTES.md).

## Geänderte Dateien

- Neu: `src/modules/semester-5/industrieoekonomik/topics/08-ioek-teil-8.js` und `.mdx`.
- Integration: `industrieoekonomik/module.js`, `topics/index.js`, `questions.js`.
- Dokumentation: `docs/IOEK_SOURCE_MAP.md`, `docs/IOEK_TEIL_8_BUILD_NOTES.md`, dieser Bericht sowie gezielte Ergänzungen in `CONTENT_INDEX.md` und `TASK_LOG.md`.
- Aktuelle QA-Nachweise: `output/playwright/ioek-8/review-revision/` mit Struktur-/Browserberichten, Fragenlängen, Abschnittsaufnahmen und neun Gegenüberstellungen PDF/1440 hell/390 dunkel links und rechts. Die Bilder im übergeordneten Ordner dokumentieren den ursprünglichen Stand.

Keine bestehenden Topics, zentralen Komponenten, Styles oder Dependencies verändert. Keine PDF-Imports und keine PDFs in `dist`. Kein Commit oder Push.

## QA

- Strukturprüfung: **PASS**, acht Modul-Topics, 61 übereinstimmende Section-Anker; vollständige Metadaten, gültige Fragenzuordnungen und Antwortindizes, neun fertige Diagramme, keine Komponentenlücken.
- `npm run lint`: **0 Fehler**, vier vorhandene Warnungen. `npm run build`: **erfolgreich**, bekannte Chunk-/Plugin-Timing-Hinweise; Assetcheck ohne PDFs und ohne übergroße Assets.
- Neuer Produktionslauf mit **Headless Edge/Playwright**, frischen isolierten Kontexten: **1440 px hell / 390 px dunkel**. URL und geladene `/assets/`-Ressourcen protokolliert, **0 Dev-Ressourcen** und leere Fehlerkonsole; der frühere gemischte Orca-Konsolenverlauf wird nicht als Produktionsnachweis verwendet.
- Alle neun überarbeiteten Diagramme erneut neben ihren Quellfolien gesichtet, mobil links und rechts. Keine Seitenüberläufe, KaTeX-Fehler, SVG-Textclips, zu kleinen Texte oder überlappenden SVG-Textlabels; Diagrammschrift mindestens **13 px**. Natürliche Formeltitel ohne `text-transform`; keine links abgeschnittenen Formelanfänge. Quellfehler-/Herleitungsabschnitte 1/5/7 erneut als vollständige Aufnahmen festgehalten.
- Inhaltsnavigation und Erledigt-Status nach Reload erneut geprüft; vollständiger Quizlauf **32/32** mit allen vier überarbeiteten Optionen, Erklärungen und Ergebnis-Speicherung. Die isolierten Browserkontexte wurden danach geschlossen. Nachweis: `review-revision/verification.json`.
- `git diff --check` für den eigenen Scope ohne Whitespace-Befund; parallele Fremdänderungen erhalten.

## Quellenauffälligkeiten und offene Grenzen

Die doppelte Foliennummer **200** bezeichnet verschiedene Inhalte in Teil 7/8. Sichtbar benannt sind die widersprüchlichen „und“-/„oder“-Aussagen und Reservationspreis-Schreibweisen auf Folie 201, der Randwiderspruch `GK − ε` auf Folie 205, „Betrand“, der **Klammerfehler auf Folie 215**, die schematischen Preisuntergrenzen/„asymmetrische Reaktion“, die Kombination von a↑ und γ↓, „komplette Komplemente“ für γ = 0 sowie die widersprüchliche Unterbietungsbeschriftung unter GK auf Folie 223. Originalfehler bleiben sichtbar; eine korrigierte Formel ist ausdrücklich als solche bezeichnet. γ = 1 wird wegen des Nenners 1 − γ² als Grenzfall erläutert. Die Grenzerlös-Beschriftung auf Folie 209 erhält keine erfundene Zusatzkurve.

Diagrammkoordinaten stammen aus PDF-Vektoren und sind als **Layoutrekonstruktion**, nicht als ökonomische Messwerte gekennzeichnet. Die gekürzte Gleichgewichtsform ist ausdrücklich als algebraische Ableitung markiert; keine geschätzten Daten. Detailreiche Grafiken scrollen mobil innerhalb ihres Containers.

**Teil 9 ff. und Vertiefungen ab Teil 8 liegen nicht vor und wurden nicht gebaut.** Eine offizielle Prüfungsform ist weiterhin nicht belegt; keine Probeklausur erfunden. Keine offene technische Komponentenlücke.

## Umsetzung der Review-Befunde

**H1/H2 und M1–M7 sind erledigt; kein hoher oder mittlerer Befund bleibt offen.**

| Befund | Umsetzung |
| --- | --- |
| H1 | Falsche Einsetzzeile von Folie 215 zusätzlich gedruckt, Quellenfehler erklärt, korrekte Klammerung getrennt ausgewiesen. |
| H2 | Gedrucktes „und für“ wiederhergestellt; Warnhinweis nennt den Widerspruch zum Erklärkasten mit „oder“. |
| M1 | Beide Winkelbezugslinien auf 217/218 ergänzt; grünes γ/2 liegt außerhalb der Reaktionsgeraden. |
| M2 | ①/②/③ mit Zuordnungspfeilen auf 206–208/223; vollständige Falltexte direkt unter jeder Grafik. |
| M3 | Grenzerlös wieder innerhalb der Grafik nahe x*, gestrichelte Preisniveau-Verbindungen; vier nummerierte Gewinnflächen. |
| M4 | Reaktionspfeile zur Geradenmitte statt zum Schnittpunkt; getrennte blaue Preis- und rote Subventionspfeile ohne Kreuzung der Rivalenreaktion. |
| M5 | Formelüberschriften in natürlicher Schreibweise als einfache Beschriftungen vor der Formel; zentrale Komponente unverändert. |
| M6 | Alle neun Mindestbreiten von 850 auf 560 px reduziert; Textspalte durch kurze direkte Labels und fließende Erläuterungen ersetzt, sämtliche Quellinformationen erhalten. |
| M7 | Neue Antwortlängen ausgewogen; richtige Antworten 90/80/70/97 Zeichen, jeweils mindestens ein längerer Distraktor. Lösungsschlüssel unverändert. |
| N1–N8 | Pfeilformel, genaue Kartellaussage, Minimal-/Maximalpreis, Folie-223-Widerspruch, Monopolindex-Legende, Bruchzeilenabstände, kontrastierende Tags und bisherige Winkel auf 219/220 ergänzt bzw. korrigiert. |

Diese Nachbearbeitung ändert nur `08-ioek-teil-8.mdx`, die vier Teil-8-Fragen in `questions.js` und die drei `docs/IOEK_*`-Dokumente zu Bau, Bericht und Quellenkarte. IDs, Registrierung und Inhaltszahlen bleiben erhalten; globale Index-/Logdateien werden gemäß dem eingegrenzten Folgeauftrag nicht erneut verändert.

**Zurückgestellte Empfehlungen:** Keine zusätzliche fünfte Quizfrage und keine Umformulierung der 28 Bestandsfragen, da der Folgeauftrag die vier neuen Fragen betrifft. Die allgemeine CompareCard-/Formula-Ursache wird wegen der Modulgrenze nicht zentral geändert; beide Probleme sind hier lokal über vorhandene APIs bzw. natürliche Beschriftungen behoben. Auch 560-px-Grafiken müssen mobil innerhalb ihres Containers gescrollt werden, damit Schriftgröße und Quellgeometrie lesbar bleiben.
