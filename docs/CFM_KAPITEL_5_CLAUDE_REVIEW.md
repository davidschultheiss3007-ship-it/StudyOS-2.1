# CFM · Kapitel 5 · Unabhängiges Review (Claude)

Stand: 2026-12-11. Geprüft: uncommitteter Stand der Topics `14-cfm-kapitalstrukturpolitik` und `15-cfm-ausschuettungspolitik`, zugehörige Quiz-/Trainingsinhalte, Registrierung, Dokumentation und CFM-Prüfskripte. Andere Module wurden nicht bewertet. Außer dieser Datei wurde nichts geändert; `npm run build` hat `dist/` neu erzeugt.

## Urteil: PASS mit Auflagen

Texte, Tabellen, Rechnungen, Quiz, Training und Registrierung sind korrekt. Vor der Abnahme müssen **zwei Abbildungen** korrigiert werden: Folie 25 zeigt die Optima neben den Kurvenmaxima, Folie 51 verfälscht Spitzen des GM-Gewinns, teils mit falschem Vorzeichen. Außerdem sind die beiden zentralen Prüfskripte anzupassen.

Pfadkürzel: `topics/`, `questions.js` und `exams.js` liegen unter `src/modules/semester-5/corporate-financial-management/`.

## Befunde

### Hoch

**H1 · Folie 25: Optimum und Steuergerade falsch gezeichnet** (`topics/14-cfm-kapitalstrukturpolitik.mdx:132`)

Aus den Bézier-Koordinaten nachgerechnet und im Rendering bestätigt:

| Kurve | Maximum bei x | D*-Markierung bei x | Höchste Lage über der Geraden V^U + τ*D |
| --- | --- | --- | --- |
| V^L ohne Notlagekosten | 638 | – | 23,7 px |
| V^L, geringe Kosten | 418,7 | 453 | 19,4 px |
| V^L, hohe Kosten | 283,5 | 315 | 2,5 px |

- Beide D*-Linien treffen den **fallenden** Kurvenast. D* ist aber laut Folie 24 und dem Kartentext direkt darüber das Maximum von V^L.
- V^L liegt streckenweise über V^U + τ*D. Auf der Folie fallen die Kurven zunächst mit der Geraden zusammen und liegen danach nur darunter.
- Die Beschriftungen „V^L ohne Kosten …“ und „V^L mit geringen Kosten …“ werden von Kurven geschnitten.
- Der Pfeil „Verlust des BW“ zeigt auf die D*-Markierung. Auf der Folie zeigt er den Abstand zwischen den Kurven ohne und mit geringen Kosten. Achsenbruch und Ticks fehlen (kosmetisch).

Vorschlag, aus der Folie skaliert und rechnerisch geprüft (Maxima exakt bei 337 bzw. 495, keine Kurve über der Geraden), aber nicht gerendert:

```js
{kind:'line', x1:75, y1:319, x2:681, y2:35, tone:'muted', dashed:true}                          // V^U + τ*D
{kind:'path', tone:'purple',  d:'M75 319 L524 109 C575 85 630 80 681 81'}                       // ohne Kosten
{kind:'path', tone:'accent',  d:'M75 319 L371 180.5 C415 160 455 146 495 146 C575 146 630 205 681 272'} // gering
{kind:'path', tone:'warning', d:'M75 319 L195 263 C240 242 290 229 337 229 C420 229 470 285 513 370'}    // hoch
{kind:'line', x1:337, y1:370, x2:337, y2:229, dashed:true}                                     // D* hoch
{kind:'line', x1:495, y1:370, x2:495, y2:146, dashed:true}                                     // D* gering
```

V^U, D*-Labels und Pfeile mitverschieben, den BW-Pfeil senkrecht bei x ≈ 540 zwischen den beiden oberen Kurven setzen, Kurvenlabels in freie Flächen legen. In der Beschreibung den unklaren Satz „Die Steuergerade endet …“ ersetzen durch: „Sobald die Zinsen das EBIT übersteigen, bleibt V^L unter der gestrichelten Geraden V^U + τ*D.“

**H2 · Folie 51: GM-Gewinnspitzen gekappt, Vorzeichen teils falsch** (`topics/15-cfm-ausschuettungspolitik.mdx:117`, Fehlerangabe Zeile 118)

Die Extraktion nimmt je Rasterspalte den **Median** aller roten Pixel. An schmalen Spitzen wird dadurch die Mitte der steilen Linie statt des Scheitels übernommen. Vergleich mit den äußersten Rasterpixeln (halbe Linienstärke nicht abgezogen, rund 0,05 Dollar):

| Stelle | Quelle | Nachbau |
| --- | --- | --- |
| Spitze Anfang 2006 | ca. +0,9 | −0,50 |
| Tief Mitte 2006 | unter −5 (abgeschnitten) | −4,63, wirkt wie ein echter Tiefpunkt |
| Spitze 2007 vor dem Absturz | ca. +1,4 | +0,94 |
| kurzes Tief 2007 | ca. −0,1 | +0,11 |
| Spitze Ende 2007 | ca. −2,7 | −3,62 |
| Tief 2002 | ca. −0,85 | −0,42 |
| Spitze 2002 | ca. +2,45 | +2,09 |

- Der Hinweis „mehrere Zehntel Dollar“ untertreibt: Die Abweichung erreicht rund 1,4 Dollar.
- „Kleine Lücken entsprechen unterbrochenen/überlagerten Rasterspuren“ stimmt für den Gewinn nicht durchgängig. Um 2005/06 und 2007 fehlen im Nachbau Abstiege unter −5, die die Folie bis zum Diagrammrand zeichnet. Das Segment Ende 2008 ist nur noch ein kurzer waagerechter Strich bei −4,7.

Vorschlag: Die Linie besteht aus geraden Stücken mit etwa vierteljährlichem Abstand. Statt 680 Spaltenmedianen die Knickpunkte extrahieren: lokale Maxima über den obersten, lokale Minima über den untersten roten Pixel, jeweils um die halbe Linienstärke korrigiert. Abgeschnittene Abstiege als Punkt bei −5 führen, nicht als `null`. Den Legendenkasten (roter Musterstrich bei etwa −4,7, 1990–1992) aus der Pixelsuche ausschließen. Danach Zeile 118, `docs/CFM_KAPITEL_5_BUILD_NOTES.md` und den Bericht anpassen.

### Mittel

**M1 · Zentrale Prüfskripte schlagen fehl.** Bestätigt; Anpassung siehe unten.

**M2 · Folie 51: Reihen kaum unterscheidbar** (`topics/15-…mdx:117`). Dividende `--color-module-pink` (#db2777) und Gewinn `--color-error` (#e11d48) sind im hellen Modus fast gleich, die Legendensymbole ebenfalls. Das verletzt „Farbe nie alleiniger Bedeutungsträger“. Vorschlag: Dividende `var(--color-module-blue)`, Gewinn unverändert; zusätzlich Dividende stricheln, falls `DataChart` das je Serie unterstützt.

**M3 · Folie 40: Prognosekennzeichnung verloren** (`topics/15-…mdx:29`). Die Quelle schreibt „Dividenden-Summe **2022e**“, das Topic „Summe 2022 (Mio. EUR)“, obwohl die Tabelle als „vollständige Quelltabelle“ bezeichnet ist. Vorschlag: Spaltentitel „Summe 2022e (Mio. EUR)“ und im Hinweis „e = erwartet (Schätzung)“.

**M4 · Folie 9 gekürzt** (`topics/14-…mdx:50`). Es fehlen der definierte Begriff „Eigenkapital des unverschuldeten Unternehmens“ und die Begründung, dass dessen Risiko dem Projektrisiko entspricht und die Anteilseigner deshalb eine angemessene Rendite erhalten. Vorschlag: `DefinitionBox` mit Begriff und Begründung vor der Formel.

### Niedrig

- **N1 · Folie 22 falsch zugeordnet** (`topics/14-…mdx:121`): „Zahlungen an Fremdkapitalgeber können sinken …“ steht unter *indirekten* Kosten, gilt laut Folie aber für Insolvenzkosten insgesamt. In einen eigenen Satz unter der `CompareCard` verschieben.
- **N2 · Satz unverständlich** (`topics/14-…mdx:118`): „die für alle verfügbaren Zahlungen ändern sich dadurch nicht“ ersetzen durch „der für alle Investoren verfügbare Betrag ändert sich dadurch nicht“.
- **N3 · Folie 16: Originalfrage umformuliert** (`topics/14-…mdx:75`). Wortlaut übernehmen: „Diskutieren Sie die These, dass die Emission von Aktien zur Verwässerung des Aktionärsbesitzes führt.“ Danach das JSA-Beispiel.
- **N4 · Folie 51 still korrigiert** (`topics/15-…mdx:120`): Die Folie druckt „Capital**Q**“, das Topic schreibt „Datenquelle laut Folie: … CapitalIQ“. „CapitalQ [gemeint wohl: Capital IQ]“ schreiben.
- **N5 · Folie 44** (`topics/15-…mdx:63`): Die Aussage, Pecking Order sei eine Theorie zur Dividendensignalisierung, wird korrekt der Quelle zugeschrieben, aber nicht eingeordnet. Kurzer Hinweis: In 5.1 (Folien 32–35) ist sie eine Finanzierungshierarchie.
- **N6 · Folie 20** (`topics/14-…mdx:105`): Der Warnhinweis sagt nicht, worin die Vereinfachung besteht. Vorschlag nach Abgleich mit § 4h EStG: „Die Fünfjahresfrist betrifft den EBITDA-Vortrag; der Zinsvortrag ist nicht auf fünf Jahre befristet.“ Das ist Fachwissen außerhalb des Skripts und als Ergänzung zu kennzeichnen.
- **N7 · Wiederholungsvermerke fehlen:** Folie 5 („Wiederholung aus Inv. & Finanzierung“) und Folien 27–31 („Wiederholung aus Kapitel 2.4“). Weder im Topic noch im Inventar erwähnt; als kurzer Verweis auf `cfm-principal-agent-theorie` nützlich.
- **N8 · Quizqualität:** Die zwölf Lösungen folgen exakt dem Muster 0, 2, 1, 3 (dreimal). In neun von zwölf Fragen ist die richtige Antwort die längste. Einige Distraktoren sind offensichtlich falsch, z. B. „Eine zwingend ewige Rückkaufverpflichtung“ (q08) oder „Dividenden sind unter allen Umständen steuerfrei“ (q10). Optionen neu mischen und plausible Verwechslungen nutzen, z. B. Signalling oder Tax Preference bei q10.
- **N9 · Schreibweise:** „Folien 42“ und „Folien 44“ in `questions.js:1220` und `:1250` zu „Folie“ ändern.
- **N10 · Mobil:** Breite Formeln, Tabellen und Schemata sind intern scrollbar, aber ohne sichtbaren Scrollhinweis; bei 390 px ist z. B. das Ergebnis „= 200 EUR“ zunächst nicht sichtbar. Lange Formeln in zwei Zeilen teilen.

## Prüfskripte: konkrete Anpassung

| Datei | Verhalten heute | Änderung |
| --- | --- | --- |
| `tools/check-cfm-module.mjs:16` | bricht ab: `actual: 14, expected: 12` | `assert.equal(files.length, 14, 'Fourteen topics; duplicate PDF 6 stays mapped to topic 03');` |
| `tools/check-cfm-module.mjs:44` | würde danach abbrechen | `assert.equal(module.sources.length, 14, 'All source files are bibliographically mapped');` |
| `tools/check-cfm-browser.mjs:60` | Exit 1, je ein Fehler pro Modus | `count()===14,'Expected 14 bibliographic references'` |

`tools/check-cfm-assessment.mjs` leitet seine Zahlen aus den Daten ab und braucht keine Änderung. Beide Browserprüfer schreiben nach `output/playwright/cfm-workflow/` und überschreiben dort den älteren Nachweis; ein optionaler Ausgabepfad wäre sinnvoll. Für `check-cfm-module.mjs` lassen sich die Zahlen nicht sinnvoll aus `module.js` ableiten, weil der feste Wert gerade fehlende Registrierungen aufdecken soll.

Die Skripte erkennen H1, H2 und M2 grundsätzlich nicht: Sie prüfen Struktur, Overflow und Textgrößen, nicht die Geometrie.

## Prüfungen im Einzelnen

**1. Quellentreue.** Volltext aller 51 Folien mit beiden Topics verglichen, alle Folien als Übersicht gesichtet. Als vergrößertes Bild geprüft: 5, 6, 10, 13, 15, 21, 25, 27, 29, 34, 38, 39, 40, 43, 51. Keine Folie fehlt; Kürzungen und Abweichungen sind oben genannt. Keine erfundenen Zahlen in Texten oder Tabellen gefunden.

Dokumentierte Quellenfehler:

- Folie 13: berechtigt. EK-Kosten steigen laut Tabelle von 15 % auf 25 %, WACC bleibt 15 %.
- Folie 40: Differenzen stimmen (69.662 statt 69.664; 46.657 statt 46.658). Emittentensummen 638 und 326 gehen auf.
- Folie 43: ungleichmäßige Tickabstände vorhanden und übernommen.

**2. Rechnungen.** Alle nachgerechnet, keine Fehler.

- MM: erwarteter Cashflow 1.150; Barwert 1.000; Kapitalwert 200; FK 525; EK 875/375; Renditen 75 %/−25 %, Erwartung 25 %; WACC 15 %.
- JSA: 8 Mrd.; 62,5 Mio. neue Aktien; 9.000/562,5 = 16 USD.
- Macy’s: 2.400 × 35 % = 840, Ertrag 1.560; 2.800 × 35 % = 980, Ertrag 1.820.
- Vier Quellenfragen, zwölf Antwortschlüssel und sechs Trainingslösungen sind fachlich richtig. Punkte: 10 + 6 + 8 = 24 und 7 + 7 + 7 = 21, zusammen 45; alle Bewertungshinweise summieren sich je Aufgabe korrekt.

**3. Abbildungstreue.** Folien 15, 27, 34 und 43 sind treu. Folie 21 stimmt im Sichtvergleich in Reihenfolge, Achsen und Werten im Rahmen der angegebenen Genauigkeit. Folien 25 und 51 sind nicht treu (H1, H2).

**4. Architekturvertrag.** Erfüllt: IDs, Dateinamen, 14 Section-Anker, Registrierung in `module.js` und `topics/index.js`, Bundle mit `exams`. Quellenkarte (419 bzw. 399 Seiten) und `CONTENT_INDEX.md` (86 Fragen, vier Trainings, 14 Topics) sind richtig.

**5. Design.** Keine hartcodierten Farben, kein Inline-SVG, nur zentrale Komponenten. Kein Seitenoverflow bei 1440, 390 und 360 px. Einschränkungen: M2, N10.

**6. Ehrlichkeit des Berichts.**

| Aussage im Bericht | Ergebnis |
| --- | --- |
| Lint 0 Fehler, vier Warnungen | bestätigt |
| Build und Assetcheck | bestätigt |
| Struktur 14 Topics / 101 Sections / 14 Quellen / 86 Fragen / 4 Trainings / 30 Aufgaben | bestätigt, mit 14/14 in temporärer Kopie |
| Originalprüfer enthalten Altzahlen | bestätigt und offen benannt; im Abschnitt QA fehlt die klare Aussage, dass sie dadurch fehlschlagen |
| Browser beider Topics fehlerfrei, 28 Figure-Blöcke | bestätigt, mit korrigierter Quellenzahl: 4 Ansichten, 0 Fehler |
| 86 Quizantworten, acht Trainingsansichten | bestätigt |
| Abbildungen „mit den Quellfolien abgeglichen“ | Ergebnis nicht haltbar für Folien 25 und 51 |
| „Keine abgeschnittenen Texte“ | zutreffend; Überlagerungen von Text und Kurven (Folie 25) erfasst der Prüfer nicht |

Der Bericht weist selbst darauf hin, dass kein unabhängiges Audit stattfand.

## Empfohlene Reihenfolge

1. H1 und H2 korrigieren, danach beide Abbildungen neben der Folie rendern (hell/dunkel).
2. Prüfskripte anpassen und M2–M4 umsetzen.
3. N1–N10 in einem Textdurchgang; anschließend Lint, Build und alle drei CFM-Prüfer erneut ausführen.

## Grenzen dieses Reviews

Der Browsercheck lief nur für die Topics 14 und 15 sowie alle Trainings und das Quiz. Nicht geprüft: physische Geräte, paginierter Druck, Screenreader, die Buchquelle Berk/DeMarzo und das aktuell geltende Recht. Der Vergleich „alte 74 Fragen und drei Trainings unverändert“ wurde nur über den Diff nachvollzogen (nur Ergänzungen).
