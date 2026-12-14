# Multidimensional Leadership · Nacharbeit zum Review `ML_CLAUDE_REVIEW.md`

Stand: 13.12.2026 · Worker (Claude). Keine Commits, kein Stash/Checkout/Reset.
Nicht in diesem Auftrag (separat geplant): `questions.js`, `exams.js`, Mini-Case-Aufbau, Rechenweg-Index, Playbook.

Jede Korrektur wurde gegen die gerenderte bzw. per `pdftotext` gelesene Quellseite geprüft (PyMuPDF/pdftotext). Keine Zahl aus dem Gedächtnis.

## Ergebnis pro Finding

| Finding | Status | Umsetzung / Begründung | Quellbeleg |
| --- | --- | --- | --- |
| **H1** Mini-Case nicht erschlossen | **nicht behoben (außerhalb des Auftrags)** | Mini-Case-Aufbau kommt separat. | – |
| **H2** Antwortstruktur des Dozenten fehlt | **behoben** | `module.js` `assessment.description`: Zitat „(Analyse → Entscheidung → Werte → Reflexion)“, Schlusssatz „Ich entscheide mich für … weil …“, „KI offenlegen und kritisch bewerten“, Kompetenzziele §4 (Analyse, Entscheidung, Verantwortung, Medienkompetenz, Selbstführung) mit Quelle „Case-Teaser S. 2, §6“. | `@1-NEU-…Schriftliche-Prüfung…pdf` S. 2 (gerendert, Pfeile bestätigt) |
| **M1** Keine Übungs-/Prüfungsaufgaben | **nicht behoben (außerhalb des Auftrags)** | `questions.js`/`exams.js` kommen separat; veralteter Kommentar in `exams.js:1` bleibt deshalb ebenfalls unangetastet. | – |
| **M2** Rechenweg-Übersicht | **nicht behoben (außerhalb des Auftrags)** | Rechenweg-Index kommt separat. | – |
| **M3** Mobil abgeschnittene H1/H2/H3/LI | **behoben** | Zentral und minimal: `src/pages/Topic.jsx` (H1: `min-w-0`) und `src/components/learning/visuals/prose.jsx` (h2→h3, h3→h4, h4→h5, li) erhalten `[overflow-wrap:break-word]` sowie nur unter 640 px `hyphens-auto` mit `hyphenate-limit-chars: 20 8 8` (nur Wörter ≥ 20 Zeichen). `overflow-wrap:break-word` und `min-w-0` wirken nur, wenn ein Wort sonst überläuft → Desktop in allen Modulen unverändert. Zusätzlich weiche Trennstellen (`&shy;`) an den sechs gemessenen ML-Stellen (04: 2× H2, 05: 2× H2, 06: 1× H2, 08: LI), damit der Umbruch auch ohne Trennwörterbuch sauber ist. Topic-Titel in `meta` bewusst ohne `&shy;` (Suche, Breadcrumb, `document.title`). | – |
| **M4** Topic 05 Abb. 2: Achsenmarke 5,1 % | **behoben** | Tick 5,1 entfernt; gedruckte Werte 3,2/5,1/8,3/0,5/8,8 % stehen über `series[].labelKey` als Beschriftung über den Balken wie in der Quelle. `source` erklärt, dass die Quelle keine y-Achse hat und 5,1 % ein Spannenbeitrag (3,2 → 8,3) ist. | Cashflow-PDF 13 / S. 193 (gerendert) |
| **N1** Topic 06 Abb. 9-4 „Quellwiderspruch“ überzogen | **behoben** | Callout umbenannt in „Nicht nachvollziehbare Kommentarzahl“: 89 % „aus den gedruckten Balkenwerten nicht nachvollziehbar“, andere Bezugsgröße möglich (EBIT-Beiträge statt Brutto Savings). Der echte Quellfehler ist jetzt präzise benannt: Segment-Jahreswerte One-Time Costs 108+245+162+29+6+7 = 557 statt gedruckt 566; Ist-Summen 563/233 und Savings-Summe 852 stimmen (nachgerechnet). | Berichtswesen-PDF 8 / S. 242 (gerendert) |
| **N2** Topic 06 Abb. 9-5 Legende | **behoben** | „Eher geringe / Mittel / Eher hohe“ statt „Eher gering / … / Eher intensiv“ (nur Abb. 9-5; Abb. 9-3 unverändert). | Berichtswesen-PDF 9 / S. 243 (gerendert) |
| **N3** Topic 06 Praxis-Abb. 9 ΔVJ-Ticks | **behoben (trivial)** | Explizite `xTicks` −60/0/60/120/180/240 und durchgezogene Nulllinie (`referenceLines`). Werte unverändert. | – |
| **N4** Topic 07 Satzanfang klein | **behoben** | „Übernehmen Controller …“. | – |
| **N5** Topic 07 PDF 1–2 nicht referenziert | **behoben (trivial)** | Quellgrenzen-Callout: „PDF-Seiten 1–2 enthalten nur Titelei und Impressum (Weber/Schäffer, 15. Aufl., 2016)“. | Operative-PDF 1–2 (pdftotext) |
| **N6** module.js Auslassungen | **behoben** | „Argumentation“ als abweichendes Kriterium der Gesamtprüfung S. 2; „Mitte des Semesters“ (Gesamtprüfung S. 1) als Widerspruch zu 18.12.2026 (Teaser S. 1); mündliche Kriterien Inhalt, Haltung, Struktur, Wirkung, Medienkompetenz (Gesamtprüfung S. 2); „redaktionelle Annahme: neuerer Stand 01.12.2026“; 13:00 Uhr ausdrücklich „laut Moodle-Hinweis (nicht in den PDFs)“. | `@1-NEU-…Gesamtprüfung…pdf` S. 1–2, Teaser S. 1–2 |
| **N7** Topic 06/07 Layout statt 1:1 | **nicht behoben** | Nicht trivial (Panel-Layout/Verbindungslinie bräuchte Komponentenarbeit); bleibt im Integrationsbericht als offenes Risiko. | – |
| Umlautfehler `docs/ML_T06_*` | **behoben** | `ML_T06_BUILD_NOTES.md` und `ML_T06_INVENTORY.md`: alle „?“-Ersatzzeichen kontextgenau ersetzt (Umlaute/ß, außerdem Δ, −, ≈, →, ×, –, „ “). Mehrdeutige Stellen gegen Quelle/MDX geprüft: „−2,4/−1,1“ (PDF 20), „Ich lüge dich an!“ (PDF, Byte 0xFC). Danach 0 „?“ in beiden Dateien. | Berichtswesen-PDF 20 u. a. |

## QA

| Prüfung | Ergebnis |
| --- | --- |
| `node tools/check-ml-module.mjs` | **PASS** – 9 Topics, 68 Sections, 143 Figuren, 14 Quellen, 0 PDF-Downloads |
| `npm run lint` | **0 Fehler**, 4 Warnungen (vorbestehend, außerhalb des Moduls) |
| `npm run build` | **erfolgreich** (23,7 s), Static-Asset-Check PASS |
| Clipping-Detektor (eigenes Playwright-Skript, Chrome headless, reduced motion), Modulseite + Topics 01–09, 1440 hell / 390 dunkel | **vorher** 6 abgeschnittene Elemente mobil (H1 08 +9 px, H3 04 +14/+2, 05 +4, 06 +8, LI 08 +19); **nachher 0**; 0 Konsolenfehler, Dokument-Overflow 0 auf allen 20 Läufen |
| Regression andere Module (AM Portfoliotheorie, CFM Einführung, CFM Shareholder Value), 1440 hell / 390 dunkel | 0 Konsolenfehler, 0 Overflow, 0 Clipping |
| Sichtprüfung Screenshots | Lufthansa Abb. 2 (1440 hell, 390 dunkel – mobil scrollt wie zuvor im eigenen Container), Abb. 9-5 Legende, ΔVJ-Panel mit Nulllinie, H2 05/04, LI 08 mobil mit sauberer Trennung |

## Grenzen

- Headless-Chrome besitzt kein deutsches Trennwörterbuch; `hyphens:auto` greift dort nicht. Die H1 „Kapitel 8 · Operative Entscheidungsinstrumente“ bricht im Test daher per `overflow-wrap` als „…instrumen|te“ um (nicht mehr abgeschnitten). Auf Mobilbrowsern mit Wörterbuch (Android-Chrome, iOS-Safari) wird getrennt. Ein `&shy;` im Titel wurde bewusst vermieden.
- Auf Mobil (< 640 px) können in anderen Modulen Wörter ≥ 20 Zeichen am Zeilenende jetzt getrennt werden, sofern der Browser ein Wörterbuch hat; Desktop bleibt unverändert.
- `tools/check-ml-browser.mjs` wurde nicht ausgeführt (überschreibt `output/playwright/…`); stattdessen eigenes Skript im Session-Scratchpad.
