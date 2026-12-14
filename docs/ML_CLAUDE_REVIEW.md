# Multidimensional Leadership · Unabhängiges Review (Claude)

Stand: 13.12.2026 · Prüfung: 18.12.2026 (schriftlicher Live-Case)
Modus: **read-only**. Außer dieser Datei wurde nichts geändert: kein Produktcode, keine Inhalte, keine Commits, kein Stash.
Die Browserprüfung lief gegen einen eigenen Vite-Dev-Server (Port 4199). Die Screenshots liegen nur im
Session-Scratchpad. `tools/check-ml-browser.mjs` habe ich **bewusst nicht** ausgeführt, weil es
`output/playwright/…` überschreibt.

Worker- und Integratorberichte habe ich als unverifizierte Selbstauskünfte behandelt. Die Befunde unten
beruhen auf eigenem Abgleich: PDF-Seiten mit PyMuPDF gerendert bzw. mit `pdftotext -layout` gelesen,
MDX gelesen, eigene Playwright-Läufe.

## Urteil

| Aufgabe | Urteil | Kurzbegründung |
| --- | --- | --- |
| **1 · Metadaten** (`module.js`: examDate, assessment, sources) | **bestätigt mit Auflagen** | Datum, Punkte, Zeiten, Papierfassung, handschriftliche Abgabe und Moodle-Freigabe um 13:00 Uhr stimmen. Der Widerspruch 60 ↔ 50 Punkte und 2–3 Seiten ↔ keine Angabe ist sichtbar. Ich habe nichts Erfundenes gefunden. Es fehlen kleinere Angaben: das Kriterium „Argumentation“ aus der Gesamtprüfung, „Mitte des Semesters“ und die Antwortstruktur aus dem Teaser. |
| **2 · Topics 05–09 + Ergänzung 04** | **bestätigt mit Auflagen** | 30+ Stichproben (Zahlen, Formeln, Tabellen, Diagramme) stimmen mit den gerenderten Quellseiten überein. Quellfehler sind sichtbar dokumentiert, abgeleitete Werte gekennzeichnet. Die Seitenabdeckung ist lückenlos, es gibt keine Quiz in MDX, und die Journalismus-Texte sind sauber als Positionen bzw. Vorwürfe gerahmt. Auflagen: eine irreführende Achsenmarke, eine überzogene „Quellwiderspruch“-Formulierung und eine falsche Legendenbezeichnung. |
| **C · Technik** | **bestätigt mit Auflagen** | Modulcheck PASS, Lint 0 Fehler, Build OK, DataChart-Erweiterung rückwärtskompatibel, keine Konsolenfehler, kein Seitenoverflow. Auflage: Auf 390 px werden lange deutsche Komposita in H1/H2 abgeschnitten, z. B. „Entscheidungsinstrumente“ und „geschäftsfeldbezogenen“. |
| **D · Prüfungsbrauchbarkeit** | **nicht bestätigt** (für den Live-Case in der jetzigen Form) | Die Rechenwege sind fachlich vorhanden und korrekt. Für den Live-Case fehlen aber Case-Training (der Mini-Case des Dozenten ist nur inventarisiert), die vom Dozenten empfohlene Antwortstruktur, eine schnelle Rechenweg-Übersicht und Übungsaufgaben (`questions.js` und `exams.js` sind leer). |

## Findings (priorisiert)

### Hoch

**H1 · Der offizielle Übungs-Mini-Case ist nicht erschlossen** (D)
- Datei: `src/modules/semester-5/multidimensional-leadership/module.js:35` („Übungsfälle · KV Mini-Case … nur inventarisiert“); Quelle `Übungsfälle-KV-Mini-Case-12-2025.pdf` (5 S.).
- Befund: Das PDF ist das beste verfügbare Muster für die Prüfung. Es enthält zwei Kurzfälle: Bäckerei Hoffmann & Sohn (Familienbetrieb, Generationenwechsel, KI-Planungstool) und Pflegezentrum Sonnenblick (KI-Assistenzsystem). Dazu kommen Szenarien A/B mit den Aufträgen „Situation analysieren (Akteure, Interessen, Spannungsfelder, finanzielle Situation) → klare Entscheidung → werteorientiert begründen → Kommunikation skizzieren“. Der Case-Teaser beschreibt fast deckungsgleich ein mittelständisches Familienunternehmen im Generations- und Transformationsprozess. In der App ist davon nichts zu sehen.
- Korrektur: Die Fälle als Quellübungen mit `<Exercise>` wörtlich nachbauen, z. B. in einem neuen Topic „Live-Case-Training“ oder als Abschnitt in 04, nach Spec §2.0. **Keine** erfundenen Musterlösungen in MDX. Eigene Lösungsgerüste, etwa eine Checkliste „Welche Controlling-Kennzahl passt?“, gehören gekennzeichnet nach `questions.js`/`exams.js`.

**H2 · Die vom Dozenten empfohlene Antwortstruktur fehlt** (A/D)
- Datei: `module.js:21` (assessment.description); Quelle: Case-Teaser S. 2, §6.
- Befund: Der Teaser empfiehlt wörtlich „Analyse → Entscheidung → Werte → Reflexion“ und einen Schlusssatz „Ich entscheide mich für … weil …“, außerdem „KI offenlegen und kritisch bewerten“. Kein Topic und kein Assessment-Text enthält diese Struktur (Grep über `src/`: 0 Treffer). Die Bewertungskriterien Analyse · Entscheidung · Werte · Controlling · KI-Reflexion stehen nur als Aufzählung im Fließtext.
- Korrektur: In `assessment.description` (oder einem Callout `examfocus` im Case-Training-Topic) die Teaser-Empfehlung als Zitat mit Quelle „Case-Teaser S. 2“ aufnehmen, ebenso die Kompetenzziele aus §4.

### Mittel

**M1 · Keine Übungs- oder Prüfungsaufgaben für den gesamten Modulstoff** (D)
- Dateien: `src/modules/semester-5/multidimensional-leadership/questions.js:1-2`, `exams.js:1-2` (beide leer).
- Befund: Die Rechenwege sind nur lesend vorhanden: Master-Budget X-presso (07), Kostenvergleich und gestufter DB inkl. Engpass (08), Break-even 500 Stück (08), Nutzwert (08), EVA/DCF Lizenz GmbH (02), CAPM Lufthansa (05). Für die Abweichungsanalyse (09) bietet die Quelle nur Algebra ohne Zahlenbeispiel; ein Rechenbeispiel fehlt damit ganz. Der Kommentar in `exams.js:1` („PDFs do not specify an examination format“) ist inzwischen falsch.
- Korrektur: In `questions.js` Rechenaufgaben mit Quellbezug anlegen: Variation der X-presso-Werte, Break-even mit geändertem F, Preis-/Verbrauchs-/Beschäftigungsabweichung mit eigenen, als selbst verfasst gekennzeichneten Zahlen, Nutzwert-Neugewichtung. In `exams.js` ein Live-Case-Probelauf (60 Min). Den veralteten Kommentar in `exams.js:1` ersetzen.

**M2 · Keine schnelle Rechenweg-Übersicht für 60 Minuten Bearbeitung** (D)
- Befund: Die Formeln sind über 6 Topics und rund 50 Sections verteilt; einen modulweiten Index „EVA · DCF · WACC/CAPM · DB I–IV · Engpass-DB · Break-even · Nutzwert · Abweichungen · Master-Budget“ gibt es nicht. Im Live-Case (Papierfassung + KI-Tool) kostet das Suchzeit.
- Korrektur: Auf der Modulseite oder in einem Kurz-Topic eine reine Navigationstabelle mit Formel, Topic und Section-Anker als Link ergänzen, nur Querverweise und keine neuen Inhalte. Zielanker existieren bereits, z. B. `#ml-eva-spread-und-reality`, `#ml-wacc-und-capm`, `#ml-op-kalkulation-erfolg`, `#ml-oe-deckungsbeitraege`, `#ml-oe-engpass`, `#ml-oe-break-even`, `#ml-oe-nutzwert`, `#ml-bfk-zerlegung`.

**M3 · Mobile (390 px): lange Komposita in Überschriften werden abgeschnitten** (C)
- Gemessen in Topic 08: H1 „Kapitel 8 · Operative Entscheidungsinstrumente“ ragt 9 px über den Rand, das End-„e“ ist im Screenshot abgeschnitten. In Topic 05 wird das Section-H2 „Lufthansa: Risiko und geschäftsfeldbezogene Kapitalkosten“ (`05-…mdx:303`) sichtbar abgeschnitten. Weitere Treffer: H3 in 04/05/06 (+2 bis +14 px) und ein Listeneintrag in 08 (`08-…mdx:229`, „Produktions-/Beschaffungsentscheidungen“, +19 px). Das ist kein Seitenoverflow (`scrollWidth = innerWidth`), weil `main` `overflow-x: hidden` hat. Der Text wird also stumm abgeschnitten.
- Ursache: Die Überschriften haben weder Silbentrennung noch `overflow-wrap`. `index.html` setzt `lang="de"`, `hyphens: auto` fehlt in `src/styles`.
- Korrektur (global, tokenneutral): `hyphens: auto; overflow-wrap: break-word;` für `src/pages/Topic.jsx:64` (H1), für die Section-Überschriften und für `src/components/learning/visuals/prose.jsx:7` ff. als Tailwind-Utility `hyphens-auto [overflow-wrap:anywhere]` ergänzen. Danach Topics 01–09 auf 390 px gegenprüfen. Das Problem betrifft auch ältere Topics, ist aber in 05–09 neu sichtbar.

**M4 · Topic 05, Lufthansa Abb. 2: irreführende Achsenmarke „5,1 %“** (B)
- Datei: `src/modules/semester-5/multidimensional-leadership/topics/05-ml-wertorientierung-dcf-eva-und-cva.mdx:305`.
- Befund: Die Quelle (PDF 13 / S. 193) hat keine y-Achse; 5,1 % ist dort der **Spannenbeitrag** des Balkens von 3,2 bis 8,3 und steht über dem Balken. Das Topic setzt `yTicks` bei 5,1 auf Höhe 5,1, wo kein Balken endet. Die übrigen Ticks 3,2/8,3/8,8 sind Niveaus. Wer die Abbildung liest, kann den Beitrag dadurch mit einem Niveau verwechseln.
- Korrektur: Den Tick `5.1` aus `yTicks` entfernen und die gedruckten Beschriftungen über die neue Option `series[].labelKey` an die Balken setzen (`label: '5,1 %'` usw.), so wie in der Quelle.

### Niedrig

**N1 · Topic 06, Abb. 9-4: „Quellwiderspruch“ überzogen formuliert** — `06-…mdx:140`. Der Kommentar „89 % der erwarteten **EBIT-Beiträge**“ bezieht sich nicht nachweislich auf die Balkengröße „Brutto Savings“ (563/852 = 66,1 %). Treffender wäre: „aus den gedruckten Balkenwerten nicht nachvollziehbar (andere Bezugsgröße möglich)“. Die übrigen Angaben stimmen: 233/566 = 41,2 %, und die Segment-Einmalkosten summieren sich auf 557 statt 566.

**N2 · Topic 06, Abb. 9-5: Legende weicht ab** — `06-…mdx:142`. Die Quelle (PDF 9 / S. 243) nennt „Eher geringe / Mittel / Eher hohe“, das Topic übernimmt „Eher gering / Mittel / Eher intensiv“ aus Abb. 9-3. Die Legende sollte den Wortlaut von Abb. 9-5 haben.

**N3 · Topic 06, Praxis-Abb. 9 ΔVJ-Panel: ungünstige Achsenticks** — `06-…mdx:264`. Gerendert erscheinen Ticks −60 / 15 / 90 / 165 / 240 ohne 0-Linie, deshalb sind die negativen Balken schwer zu lesen. Explizite `xTicks` mit 0 und eine `referenceLines`-Nulllinie setzen.

**N4 · Topic 07: Satzanfang klein** — `07-…mdx:326`: „übernehmen Controller …“ → „Übernehmen Controller …“.

**N5 · Topic 07: PDF 1–2 (Titel/Impressum) der Operative-Planung-PDF nicht referenziert**. Die Abdeckung beginnt mit PDF 3. Einen bibliografischen Satz „PDF 1–2 Titelei“ in die Quellgrenzen-Callout von 07 aufnehmen (wie in 05/06).

**N6 · module.js: kleinere Auslassungen in den Prüfungsangaben** — `module.js:21-22`:
- In der Gesamtprüfung lauten die Bewertungskriterien „Analyse, Werte, Controlling, **Argumentation**, KI-Reflexion“. Nur die Teaser-Fassung wird genannt; die Abweichung steht in `ML_SOURCE_MAP.md`, aber nicht in der App.
- Den Widerspruch „Mitte des Semesters“ (Tabelle Gesamtprüfung S. 1) ↔ 18.12. nennt der Integrationsbericht, die App nicht.
- Die Bewertungskriterien der mündlichen Prüfung (Inhalt, Haltung, Struktur, Wirkung, Medienkompetenz) fehlen.
- „Stand 01.12.2026 gilt als Orientierung“ ist eine redaktionelle Vorrangregel; sie sollte als solche erkennbar sein („redaktionelle Annahme: neuerer Stand“).
- Die Uhrzeit 13:00 Uhr stammt aus dem Moodle-Label, nicht aus den PDFs. `source` nennt „Moodle-Hinweis“, das ist korrekt; die Herkunft könnte im Satz noch deutlicher werden.

**N7 · Topic 06/07: Layout statt 1:1** (bekannt, bereits im Integrationsbericht offen): Praxis-Abb. 8/9 zeigen Panels untereinander bzw. verschränkt statt nebeneinander. Bei Abb. 9-2 fehlt die Verbindungslinie, die zeigt, dass die Frequenz-Grafik den Standardbericht-Sektor aufschlüsselt; der Untertitel sollte das benennen („Frequenz des steuerungsrelevantesten **Standard**berichts“). Inhaltlich vollständig, daher niedrig.

## Bestätigte Stichproben (Bild-Abgleich Quelle ↔ Topic)

| Topic | Stichprobe | Quelle | Ergebnis |
| --- | --- | --- | --- |
| 05 | Abb. 7-3 Kennzahlenbaum + 7 Leitfragen | Cashflow-PDF 3 / S. 183 | ✔ Struktur und Fragen identisch (Fragen minimal gekürzt) |
| 05 | WACC-Formel ohne Steuerschild | PDF 4–5 | ✔ wie gedruckt, Hinweis korrekt |
| 05 | Ökon. Abschreibung 900 TEUR / 10 J / 17 % → 40 TEUR; Nachrechnung 40,19 | PDF 10 / S. 190 | ✔ (eigene Rechnung 153/3,8068 = 40,19) |
| 05 | CFROI-Beispiel A 15 %·10.000 = 1.500; B 11 %·30.000 = 3.300 | PDF 10 | ✔ kein WACC gedruckt, korrekt nicht als CVA ausgegeben |
| 05 | Lufthansa Abb. 2: 3,2 / 5,1 / 8,3 / 0,5 / 8,8 % | PDF 13 / S. 193 | ✔ Werte; ✘ Achsenmarke 5,1 (M4) |
| 05 | Abb. 3 Wertpapierlinie: Technik/IT 1,0→8,3; Airlines/Catering 1,1→8,8; Cargo 1,2→9,3 | PDF 14 / S. 194 | ✔ |
| 05 | 85 % variabel, 50:50, Steuerzuschlag 0,6 % | PDF 13–15 | ✔ |
| 06 | Abb. 9-2 Kreis 50/21/23/6 und Frequenz 11/80/5/1/0/3 | Berichtswesen-PDF 5 / S. 239 | ✔ |
| 06 | Abb. 9-3 Kennzahlennutzung (5 Zeilen × 3 Stufen) | PDF 7 / S. 241 | ✔ |
| 06 | Abb. 9-4 Chemie-Monatsbericht: 12 Segmentzeilen, Konzern 563/852 und 233/566, Zeitmarke 67 %, Achse in Zwölfteln | PDF 8 / S. 242 | ✔ (Prozente als abgeleitet gekennzeichnet) |
| 06 | Abb. 9-5 Darstellungsarten 2/6/92, 14/23/63, 13/25/62 | PDF 9 / S. 243 | ✔ Werte; Legende N2 |
| 06 | Praxis-Abb. 9 Alpha AG: Ertragsteuern 62/33, ΔVJ −33 / −50 % | PDF 14 / S. 248 (4× Zoom) | ✔ Quellfehler korrekt als solcher markiert |
| 07 | X-presso Master-Budget: Absatz 3,2 Mio.; Produktion 15.000/5.000 FP; Material 1.625.000 (Verbrauch) vs. 1.620.000 (Einkauf); Löhne 260.000; GK-Satz 24 €/h; Stückkosten 114/155; Endbestand 574.500 + 130.000 = 704.500; Absatzkosten 2.435.500; Betriebskosten 347.000 + 325.000 = 672.000; Gewinn 92.500 | Operative-PDF 9–13 / S. 308–312 | ✔ alles nachgerechnet und gegen PDF 13 geprüft |
| 07 | Abb. 11-19 Mediane 90/10/95/5/60/40 + Bänder | PDF 22 / S. 321 | ✔ (Bandgrenzen als abgeleitet gekennzeichnet) |
| 08 | Abb. 11-20 Instandhaltung inkl. verschobener Teilbeträge; 931.200 / 388.500 / 1.319.700; 28,22 / 39,99 €/h | PDF 23 / S. 322 | ✔ Quellfehler (Zeilenverschiebung) ist echt und korrekt erhalten |
| 08 | Abb. 11-21 drei Vergleiche 53,75 / 265,40 / 353,68 vs. 353,53 | PDF 24 / S. 323 | ✔ |
| 08 | Abb. 11-22 Engpass Stelle 3: 970,30 h, −220,30 h, PD 444,03 ME, −18.780,58, DB IV 19.173,97 → 393,39 (abgeleitet) | PDF 25–28 | ✔ eigene Nachrechnung identisch |
| 08 | Abb. 11-25 Nutzwert: 3,95 / 3,55, Fremd-Summe 3,75 | PDF 31 / S. 330 | ✔ Quellwiderspruch echt und korrekt dokumentiert |
| 08 | Break-even 4.600.000 / (10.000 − 800) = 500 | PDF 34 / S. 333 | ✔ |
| 09 | Abb. 11-29 Activity Budget: 930.000; „17.500“ bei Initial review | PDF 37 / S. 336 | ✔ Quellfehler echt, Ableitung 17,50 gekennzeichnet |
| 09 | Abweichungsalgebra A = m_s·dp + dm·p_s + dm·dp | PDF 41 / S. 340 | ✔ wie gedruckt; Zuordnungsformel als Zusammenfassung gekennzeichnet |
| 04 | FAZ: Gran Canaria/London, Monk/Solomon, Deloitte/PwC, Microsoft, Kanning, autoritär/permissiv/kooperativ | FAZ-PDF 1–2 | ✔ durchgehend als Position des Artikels formuliert |
| 04 | Musk: > 130 Mio. $, NHTSA 33 Untersuchungen / 11 Tote seit 2016, 12 Rettungsfahrzeug-Kollisionen, Level 2/5, Lidar 360°, Straubel 2019/15 Jahre | Musk-PDF 1–3 | ✔ Vorwürfe/Verdacht als solche gerahmt, historischer Stand 09.10.2021 |

**Seitenabdeckung** (SourceNotes der Sections gegen Triage-Tabelle): 05 PDF 1–15 ✔ · 06 PDF 1–21 ✔ · 07 PDF 3–22 ✔ (1–2 siehe N5) · 08 PDF 23–35 bis vor 11.4.5 ✔ · 09 PDF 35 ab 11.4.5 – 44, 45/46 als Leer- und Auftaktseite dokumentiert ✔ · 04-Ergänzung FAZ 1–2, Musk 1–3 ✔. Lit1.pdf ist ungebaut (OCR nötig) und ausgewiesen.

**Weitere Prüfpunkte B:** keine `<Exercise>`/Quiz-Komponenten in 05–09; in 04 nur der Hinweis, dass der Selbstcheck-Fragebogen fehlt. Abgeleitete Werte sind durchgehend als „abgeleitet/Nachrechnung“ gekennzeichnet. Ich habe keine erfundenen Fachaussagen gefunden; die Stichproben umfassten auch die Meta-Felder `keyTakeaways`/`examFocus`/`pitfalls` von 05.

## Ausgeführte Prüfungen

| Prüfung | Ergebnis |
| --- | --- |
| `node tools/check-ml-module.mjs` | **PASS**: 9 Topics, 68 Sections, 143 Palettenvisuals, 14 Quellen, 0 PDF-Downloads |
| `npm run lint` | **0 Fehler**, 4 Warnungen (alle vorbestehend, außerhalb des Moduls) |
| `npm run build` | **erfolgreich** (24 s), Static-Asset-Check PASS; nur bekannte Chunk-Größen- und Plugin-Timing-Hinweise |
| `git diff src/components/learning/visuals/DataChartImpl.jsx` | rückwärtskompatibel: `LabelList dataKey={s.labelKey ?? s.key}`, `shape` nur bei gesetztem `markerKey`; Farben nur über Token `--color-text-primary` |
| Grep `labelKey`/`markerKey` in `src/` | nur `06-…mdx` und `07-…mdx` verwenden die Optionen |
| Regression im Browser (1440 hell / 390 dunkel) | `cfm-shareholder-value-management` (DataChart mit `valueLabels`) und `asset-management/traditionelle-assetklassen` (Bar-Charts): 0 Konsolenfehler, kein Overflow. Die zu kleine Mermaid-Schrift in AM (8,1 px mobil) ist vorbestehend und gehört nicht zu diesem Diff |
| Hartcodierte Farben / Inline-Styles in 04–09 MDX | Grep auf `#hex`, `rgb(`, `hsl(`, `style={{`, `className=`: **0 Treffer** |
| Browser, eigener Playwright-Lauf (Chrome headless, reduced motion), Topics 04–09 + Modulseite, 1440 px hell und 390 px dunkel | 0 Konsolen-/Laufzeitfehler, kein Dokument-Overflow, keine Mermaid-Labels < 12 px in ML. 16 Sections als Element-Screenshots gesichtet (je 2–3 pro Topic und Modus: 04 FAZ/Musk; 05 DCF/Lufthansa-Risiko/Mindest-EBITDAplus; 06 Form/Praxis; 07 Gegenstrom/Kalkulation/Controllerrollen; 08 DB/Break-even/Nutzwert; 09 ZBB/Forecast/Zerlegung). Breite Diagramme scrollen mobil horizontal im eigenen Container, wie vorgesehen. Befund M3 |
| Eigener Clipping-Detektor mobil (Text-Range rechts > nächster clippender Vorfahr) | H1 08 (+9 px), H2/H3 in 04/05/06 (+2 bis +14 px), LI in 08 (+19 px). Die Treffer in den Vor-/Zurück-Karten sind absichtliche Ellipsen |
| PDF-Rendering (PyMuPDF 1.28) | Cashflow 3, 10, 13, 14; Berichtswesen 5, 7, 8, 9, 14 (inkl. Zoom); Operative 13, 22, 23, 24, 31, 37 (Zoom), 41; Prüfungs-PDFs vollständig per `pdftotext` |

## Nicht geprüft / Grenzen

- Die übrigen rund 110 Visuals habe ich nicht einzeln gegen die Quelle gesichtet; die Stichprobenquote liegt bei etwa 30 Visuals bzw. Tabellen.
- Lit1.pdf (Scan) habe ich nicht geprüft, weil es nicht gebaut ist.
- Es gab keinen Test auf einem physischen Mobilgerät, und die Druck- bzw. PDF-Ansicht habe ich nicht geprüft.
- Den Moodle-Stand (13:00 Uhr, Anmeldung „Ich nehme teil“) habe ich nur über `output/moodle-ml-report.md` abgeglichen, nicht live. **Die Moodle-Anmeldung war laut Bericht am 13.12. noch nicht gespeichert; sie ist Teilnahmevoraussetzung.**

---

## Re-Review der Korrekturen (`docs/ML_REVIEW_FIXES.md`)

Stand: 13.12.2026 · read-only. Außer diesem Abschnitt habe ich nichts geändert.
Geprüft habe ich H2, M3, M4 und N1–N6. **H1, M1, M2 und N7** (Mini-Case, Aufgaben, Rechenweg-Index, 1:1-Layout) sind ausdrücklich nicht Teil dieses Re-Reviews.
Methode: `git diff` für die versionierten Dateien (`module.js`, `Topic.jsx`, `prose.jsx`). Die Topics 05–09 sind nicht versioniert (untracked), deshalb habe ich ihren Ist-Stand direkt gelesen. Abgleich mit den Quellseiten, die ich im ersten Review gerendert hatte. Eigener Playwright-Lauf gegen Vite-Dev :4199, Screenshots nur im Scratchpad.

| Finding | Ergebnis | Beleg |
| --- | --- | --- |
| **H2** Antwortstruktur | **erledigt** | `module.js:21`: „(Analyse → Entscheidung → Werte → Reflexion)“, „Ich entscheide mich für … weil …“, „KI offenlegen und kritisch bewerten“ und Kompetenzziele §4 (Analyse, Entscheidung, Verantwortung, Medienkompetenz, Selbstführung) sind wortgleich mit Case-Teaser S. 2 §4/§6. |
| **M3** Mobile Abschneidung | **erledigt** | `Topic.jsx:64` (H1 `min-w-0`) und `prose.jsx` (h2–h4, li) erhalten `[overflow-wrap:break-word]` sowie `max-sm:hyphens-auto [hyphenate-limit-chars:20_8_8]`. Dazu kommen 6 `&shy;` in den MDX von 04, 05, 06 und 08; sie werden als U+00AD gerendert, nicht als Literal (geprüft: `literalShy=false`). Clipping-Detektor Topics 01–09 bei 390 px dunkel und 1440 px hell: **0 abgeschnittene Elemente**, Dokument-Overflow 0, 0 Konsolenfehler. Screenshot 08: H1 bricht als „…instrumen/te“ um. Headless-Chrome hat kein Trennwörterbuch, deshalb erscheint dort kein Trennstrich; der Text ist nicht mehr abgeschnitten. |
| **M4** Achsenmarke 5,1 % | **erledigt** | `05-…mdx:305-311`: Tick 5,1 entfernt; `labelKey:'druck'` setzt 3,2/5,1/8,3/0,5/8,8 % über die Balken wie auf PDF 13 / S. 193. Screenshots 1440 hell und 390 dunkel korrekt; die Erläuterung „Spannenbeitrag 3,2 → 8,3“ steht in `source`. |
| **N1** „Quellwiderspruch“ | **erledigt** | `06-…mdx:140`: Der Titel lautet jetzt „Nicht nachvollziehbare Kommentarzahl“, mit offener Bezugsgröße. Der Quellfehler ist präzise benannt: One-Time-Costs-Jahreswerte ergeben 557 statt 566. Eigene Nachrechnung: 108+245+162+29+6+7 = 557; 563/852/233 stimmen. |
| **N2** Legende Abb. 9-5 | **erledigt** | „Eher geringe / Mittel / Eher hohe“ wie PDF 9 / S. 243; Abb. 9-3 unverändert („Eher intensiv“ ist dort korrekt). |
| **N3** ΔVJ-Ticks | **erledigt** | `xTicks` −60/0/60/120/180/240 plus durchgezogene Nulllinie; im Screenshot gut lesbar, Werte unverändert. |
| **N4** Satzanfang | **erledigt** | `07-…mdx:326`: „Übernehmen Controller …“. |
| **N5** PDF 1–2 Titelei | **erledigt** | `07-…mdx:6`, Quellgrenzen-Callout nennt „PDF-Seiten 1–2 … Titelei und Impressum“. |
| **N6** module.js | **erledigt** | „Argumentation“ (Gesamtprüfung S. 2), „Mitte des Semesters“ (S. 1) als Widerspruch zum 18.12. (Teaser S. 1) und die mündlichen Kriterien Inhalt/Haltung/Struktur/Wirkung/Medienkompetenz (S. 2) stehen jetzt in der App. Den Neuer-Stand-Vorrang kennzeichnet sie als „redaktionelle Annahme“, die 13:00-Uhr-Freigabe als „laut Moodle-Hinweis (nicht in den PDFs)“. Alle Seitenangaben gegen die PDFs geprüft. |

### Regression Topic.jsx / prose.jsx

- Diff: Es kommen nur Klassen hinzu (`min-w-0`, `[overflow-wrap:break-word]`, `max-sm:`-Silbentrennung ab Wortlänge 20); Struktur und Farben bleiben unverändert, es gibt keine hartcodierten Farben.
- Messung: Auf jeder Seite habe ich die Höhen aller H1/H3/H4/H5/LI mit den neuen Regeln gemessen und dann ein zweites Mal, nachdem ich die Regeln per injiziertem CSS neutralisiert hatte (`overflow-wrap:normal; hyphens:manual; min-width:auto`).
  - **Desktop 1440 px: 0 Unterschiede** in allen 13 Seiten. Geprüft: ML 01–09, AM `grundlagen-der-portfoliotheorie` und `traditionelle-assetklassen`, CFM `cfm-shareholder-value-management` und `cfm-eigenkapitalfinanzierung`.
  - **Mobil 390 px:** Unterschiede gibt es nur bei Elementen, deren Wort vorher breiter als die Box war: ML 01 H3, ML 03 H3, ML 06 H1, ML 08 H1 und CFM `eigenkapitalfinanzierung` mit 2 H3. Dort wird jetzt umbrochen statt überzulaufen bzw. abgeschnitten. Das ist die beabsichtigte Wirkung und keine Regression. Andere Module verändern sich mobil also an genau diesen Stellen, zum Besseren.
- Grenze: Headless-Chrome hat kein Trennwörterbuch, deshalb ist `hyphens:auto` hier nicht wirksam. Auf Geräten mit Wörterbuch kann mobil zusätzlich bei Wörtern ab 20 Zeichen getrennt werden.

### Technik

| Prüfung | Ergebnis |
| --- | --- |
| `node tools/check-ml-module.mjs` | **PASS**: 9 Topics, 68 Sections, 143 Figuren, 14 Quellen, 0 PDF-Downloads |
| `npm run lint` | **0 Fehler**, 4 vorbestehende Warnungen |
| `npm run build` | **erfolgreich** (23,4 s), Static-Asset-Check PASS |
| Browser 26 Läufe (13 Seiten × 2 Modi) | HTTP 200, 0 Konsolen-/Laufzeitfehler, Dokument-Overflow 0, 0 abgeschnittene Elemente |

### Restauflagen (außerhalb dieses Re-Reviews bzw. niedrig)

1. **H1, M1, M2, N7 bleiben offen** und sind für den nächsten Schritt vorgesehen. Für die Prüfungsbrauchbarkeit (Aufgabe D) bleibt das Urteil deshalb „nicht bestätigt“, bis Mini-Case, Aufgaben und Rechenweg-Index gebaut sind. Dabei auch den veralteten Kommentar in `exams.js:1` ersetzen.
2. Niedrig: Ohne Trennwörterbuch bricht die H1 von 08 als „…instrumen/te“ ohne Trennstrich um. Optional ließe sich das mit `&shy;` im Anzeigetitel beheben; darauf wurde bewusst verzichtet (Suche/Breadcrumb).
3. Niedrig, nur Lesbarkeit: In `module.js:21` steht „Laut Case-Teaser S. 2 30 Minuten …“; die Zahl folgt direkt auf die Seitenangabe. Besser „Laut Case-Teaser (S. 2): 30 Minuten …“.

**Aufgabe 1: bestätigt; Aufgabe 2: bestätigt.** Restauflagen: H1/M1/M2/N7 (Prüfungsmaterial) im nächsten Schritt; niedrig sind die Formulierung „S. 2 30 Minuten“ in `module.js:21` und der Umbruch ohne Trennstrich in H1 08 auf Browsern ohne Trennwörterbuch.

---

## Abschlussreview (13.12.2026)

Gegenstand: Topic 10 (`ml-rechenwege-und-formeluebersicht`, Mini-Cases und Formelindex), `questions.js` (40 Fragen), `exams.js` (3 Probe-Cases), Topic 11 (`ml-pruefungs-playbook`) mit `docs/ML_PRUEFUNG_PROMPTS.md`, Topic 12 (`ml-muendliche-pruefung`) mit `docs/ML_MUENDLICHE_PRUEFUNG.md`, außerdem Registrierung, Checks, TASK_LOG und CONTENT_INDEX. Das Review lief rein lesend; geschrieben wurde nur diese Datei.

### Urteil

| Aufgabe | Umfang | Urteil |
| --- | --- | --- |
| 3 | Topic 10, questions.js, exams.js | **bestätigt** (nur niedrige Hinweise) |
| 4 | Topic 11 Playbook, ML_PRUEFUNG_PROMPTS.md | **mit Auflagen** (niedrig: Laptop-Annahme, 50/60 fehlt in der Prompt-Datei) |
| 5 | Topic 12, ML_MUENDLICHE_PRUEFUNG.md | **bestätigt** |

### Durchgeführte Prüfungen

| Prüfung | Ergebnis |
| --- | --- |
| (1) Mini-Case wörtlich gegen `Übungsfälle-KV-Mini-Case-12-2025.pdf` S. 1–5 | Bäckerei und Pflegezentrum samt Szenario A/B stimmen wortgleich. Die Eigenheiten der Quelle („Z.B Stakeholder“, „Z.B.Menschenwürde“, o-Aufzählungen) sind erhalten. Die Exercises sind als „Strukturvorschlag, keine Musterlösung der Dozentur“ markiert. |
| (2) Formelindex: Stichprobe von 15 Formeln gegen Topics 02/05–09 und die Quellseiten | Alle stimmen, u. a. EVA/MVA, WACC, CAPM, β, DCF mit Restwert, CFROI-Alternative, CVA, Lufthansa-Mindest-EBITDAplus, CVC/ROCE, Produktionsmenge, Kostenvergleich, Engpass-DB, Nutzwert, Break-even, Abweichungsterme und Zieldimensionen (SK1 S 35). **33 interne Links/Anker, 0 defekt.** |
| (3) questions.js: 40 Fragen geprüft, alle Rechenfragen nachgerechnet | Fachlich korrekt. Nachgerechnet: q04 −150, q17 8,81 (8,3/9,3 als Distraktoren korrekt), q18 40,19, q19 1.500/3.300, q25 1 pp/25 %, q26 15.000, q27 2.435.500 bzw. 2.305.500 und Gewinn 92.500, q30 500 (5 Mio./4,6 Mio.), q31 2.000/800/1.333, q33 299,78, q34 3,2/3,4, q37 320 = 220 + 100. Quellzahlen stimmen mit den Topics überein. Eigene Zahlen sind im Fragetext als „Übungsbeispiel, nicht aus dem Skript“ markiert (q25, q31, q34, q37). Lösungspositionen 0/1/2/3 = 9/10/10/11. |
| (3) exams.js: 3 Probe-Cases, alle 8 Rechenteile nachgerechnet | Durchgängig als „selbst erstellt / fiktiv / Übungszahlen“ gekennzeichnet (Kopfkommentar `exams.js:1–5`, DISCLAIMER `:8`, Titel `:60/:258/:437`). Rechnungen korrekt: PC1-A 1.800 Stück, EVA −28.000, Kapitalwert −41.021/+38.834, Schwelle ≈ 2.103, EVA J5 +10.400, RBF 3,99271. PC1-B 3.300 h, Rangfolge S→R→X, 45.000 / 54.000 / Δ 9.000. PC1-C 2,6/4,0/3,8 mit Ausschluss V3. PC2-A DB III 80.000/−25.000, DB IV −15.000, +10.000 / −50.000. PC2-B 10.000 = 8.000 + 1.600 + 400 bzw. 8.400 + 1.600. PC3-A 4.200 bzw. 8.300 €/Monat, 1,7 Monate. PC3-B CVA 30.000/40.000/10.000. PC3-C 4 % / 14,7 %, optisch +60 %. Je Szenario 10+12+8+8+6+KI 6 = 50 P. |
| (4) Playbook und Prompts gegen die drei Prüfungs-PDFs (pdftotext) | Alle KI-Zitate sind wörtlich belegt: PL S 2 „kann und soll…“, „nicht zur Vollautomatisation“, „Welche Prompts? Welche Grenzen?“, „helfen, aber nicht denken“; Teaser S. 2 Punkte 3/6; GP S. 2 „Haltung im Umgang“ und GP S. 3 „unterstützen, aber nicht ersetzen“. Es gibt keine erfundene Erlaubnis für Geräte oder WLAN; beides steht ausdrücklich als „nicht geregelt“ (`11-…mdx:384, :392`; Prompts `:21–25`). Der 50/60-Widerspruch ist sichtbar (`11-…mdx:158, :371`), die handschriftliche Abgabe ebenfalls (`:39, :367, :375`), die Moodle-Anmeldung „Ich nehme teil“ steht in `:359–361` sowie Prompts `:286`. |
| (5) Topic 12 gegen PL S 1/3/4 und GP S. 1–3 | Alle Zitate wortgleich, darunter „Führung im Moment … in Reflexion“, „gleichwertig“, „Wissen endet“, „zukunftsgerichtet“, „nachhaltig reflektieren“, Teaser „zweite Lernstufe“ und S 4 mit fehlendem Bezugswort (offen markiert). Die Termine 18.12./08.01./15.01./22.01. sind Freitage; alle 21 T-minus-Daten nachgerechnet und korrekt. Offene Punkte sind benannt (`12-…mdx:273–294`, `docs/ML_MUENDLICHE_PRUEFUNG.md` §4: Themenliste, Zuteilung, Handout-Abgabe, Raster, Case-Verfügbarkeit, unterschiedliche Szenarien, Technik). |
| Registrierung | `module.js:10–12` und `topics/index.js:19–24` sind verdrahtet; TASK_LOG-Einträge `:75/:77/:79` und CONTENT_INDEX `:29/:31/:41` sind vorhanden. |
| (6) `node tools/check-ml-module.mjs` | **PASS**: 12 Topics, 90 Sections, 170 Figuren, 14 Quellen, 0 Downloads |
| (6) `npm run lint` / `npm run build` | 0 Fehler / Build erfolgreich |
| (6) Browser (eigenes Playwright-Skript im Scratchpad, `output/playwright` unberührt) | 1440 hell und 390 dunkel: Topics 10, 11 und 12, Modulseite, Quiz (40 Fragen) sowie Tab „Prüfungen“ mit geöffnetem Probe-Case 1 inkl. „Aufgaben + Lösungen“. Überall HTTP 200, **0 Konsolen-/Laufzeitfehler, Dokument-Overflow 0**. Einziger Clip-Treffer ist der Titel in der Vor/Zurück-Navigation auf 390 px; er ist bewusst per `truncate` gekürzt (`TopicNavigation.jsx:15`), also ein Fehlalarm. |
| (7) Diff-Scope | `git status` zeigt außerhalb des ML-Moduls nur die bereits reviewten Dateien `DataChartImpl.jsx`, `prose.jsx` und `Topic.jsx` sowie Docs/Tools. Andere Module sind nicht verändert. |

### Findings (priorisiert)

Es gibt keine hohen und keine mittleren Findings.

1. **Niedrig (Aufgabe 4)**: Die Lern-App setzt einen Laptop voraus, obwohl die Unterlagen Endgeräte nicht regeln. Fundstellen: `topics/11-ml-pruefungs-playbook.mdx:364` („Prompt-Datei … offline auf dem Laptop ablegen“) und `docs/ML_PRUEFUNG_PROMPTS.md:3` („Offline-Nutzung auf dem Laptop“). Gleichzeitig steht in `:384/:392` korrekt, dass das nicht geregelt ist. Empfehlung: „falls Endgeräte zugelassen“ ergänzen.
2. **Niedrig (Aufgabe 4)**: `docs/ML_PRUEFUNG_PROMPTS.md` nennt den Punktewiderspruch 50 (Stand 01.12.) gegenüber 60 (Stand 16.10.) nicht; nur die Seitenvorgabe steht in `:219–220`. Im Topic ist der Widerspruch sichtbar. Für die ausgedruckte Datei sollte er in §0 als eine Zeile ergänzt werden.
3. **Niedrig (Aufgabe 3/4)**: Es gibt zwei unterschiedliche Punkte-Arbeitsannahmen. Das Playbook rechnet mit ≈ 10 je Kriterium (`11-…mdx:148–154`), die Probe-Cases mit 10/12/8/8/6 + KI 6 (`exams.js:40, :94–140`). Beide sind als Annahme markiert; sie sollten vereinheitlicht oder es sollte auf die Abweichung hingewiesen werden.
4. **Niedrig (Aufgabe 3)**: In Probe-Case 3, Teil b), entfällt im langfristigen Vergleich der volle Personalblock von 12.000 € (`exams.js:483`). Der Fall sagt aber nur, dass zwei der drei Mitarbeitenden wechseln könnten (`:459`). Die Annahme „alle drei Stellen entfallen“ sollte offengelegt werden. Der Satz in `:484` („setzt keine langfristige Kapazitätsänderung voraus – ein Stellenabbau ist eine solche“) ist missverständlich formuliert.
5. **Niedrig (Aufgabe 3)**: In `questions.js` ist die richtige Option in 14 von 40 Fragen die längste (35 % statt erwarteter 25 %). Es gibt keinen systematischen Hinweis, aber bei künftigen Fragen die Distraktoren in der Länge angleichen.
6. **Niedrig (Aufgabe 3)**: `topics/10-ml-rechenwege-und-formeluebersicht.mdx:149` behauptet, die Quellen verwendeten „ROI“ nicht. In `cf.txt` kommt „ROI“ zweimal vor, allerdings nur als Teil von „CF-ROI“ mit Zeilenumbruch. „Residual Income“ kommt 0× vor, „Residualeinkommen/-gewinn“ 4×. Die Aussage ist inhaltlich richtig; präziser wäre „nur als Bestandteil von CFROI“.
7. **Sehr niedrig (Aufgabe 5)**: Die Timeline in `12-…mdx:144–153` beginnt mit T − 14; die Tabelle `:156` und `ML_MUENDLICHE_PRUEFUNG.md` §3 enthalten zusätzlich T − 21. Das ist nur eine kleine Darstellungsdifferenz.

**Aufgabe 3: bestätigt; Aufgabe 4: mit Auflagen; Aufgabe 5: bestätigt.** Die Auflagen sind alle niedrig: Laptop-Annahme in `11-…mdx:364` und `ML_PRUEFUNG_PROMPTS.md:3` relativieren, den 50/60-Widerspruch in die Prompt-Datei §0 aufnehmen und die Punkte-Arbeitsannahmen vereinheitlichen. Die übrigen Hinweise (#4–#7) sind optional.
