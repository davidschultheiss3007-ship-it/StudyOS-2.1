# Data Science · Kapitel 6 und 7 · Unabhängiges Review (Claude)

Stand: 2026-12-11. Nur gelesen und gemessen; Code, Inhalte und Codex-Dokumente sind unverändert. Geprüft wurde ausschließlich Data Science (Topics 10 und 11, uncommitteter Arbeitsstand).

## Urteil: PASS mit Auflagen

Text, Formeln, R-Ausgaben, Statistik und Architektur sind auf hohem Niveau. Die Diagramme sind es nicht durchgehend: **Zwei Streudiagramme (Folien 360/361) sind nachweislich falsch kalibriert und zeigen eine zweite, falsche Regressionsgerade aus Scheinpunkten**. Vier weitere Abbildungsprobleme verändern oder verdecken die fachliche Aussage. Die Befunde K1 und H1–H4 sind vor einem Commit zu beheben. Die Berichtsaussage, alle 61 Darstellungen seien geprüft und korrigiert, trägt in diesem Stand nicht.

| Kriterium | Ergebnis |
| --- | --- |
| 1 Quellentreue/Vollständigkeit | Gut. Alle gedruckten Zahlen vorhanden, keine erfundene Zahl gefunden; einige kleinere Textauslassungen (M3) und Textreste in Ausgabeblöcken (M1) |
| 2 Statistik | Gut. 12 Übungen und 14 Lernchecks richtig gelöst; zwei Formulierungen zu schärfen (M4) |
| 3 Abbildungstreue | **Nicht erfüllt** für 360, 361, 349, 302, 343, 331/332, 289; Rest überwiegend gut |
| 4 Architekturvertrag | Erfüllt; eine Tabelle in der Build-Spec nicht nachgezogen (N4) |
| 5 Design/Tokens/Mobil | Erfüllt, 360 px ohne Seitenoverflow; Lesbarkeit einzelner Diagramme verbesserbar |
| 6 Ehrlichkeit des Berichts | Technische Angaben bestätigt; Aussagen zur Abbildungsprüfung teilweise widerlegt (H5) |

## Was geprüft wurde

- **Text/Zahlen:** Textebene aller 113 PDF-Seiten gelesen und maschinell gegen beide MDX-Dateien verglichen, in beide Richtungen. Keine gedruckte Zahl fehlt; keine Dezimalzahl in einem Codeblock ist ohne Quellenbeleg.
- **Folien als Bild:** 36 Folien mit Abbildungen neben eigenen Renderings verglichen: 284, 289, 295, 297, 302, 308, 309, 313, 314, 318, 320–324, 326, 328, 330–332, 338, 343, 349, 357, 359–361, 365–368, 370–372, 374, 375. 297, 308 und 328 habe ich dabei über die punktgleichen Darstellungen 309 und 330 beurteilt.
- **Kalibrierung:** Für alle Rasterdiagramme mit gedruckten Achsenticks die Tickpositionen im eingebetteten Originalbild gemessen und mit `DS_KAPITEL_6_7_CALIBRATIONS.json` verglichen. Nur 360 und 361 weichen wesentlich ab.
- **Rendering:** eigener Produktionsbuild, Chrome, 1440 px hell und 360 px dunkel.
- **Nicht geprüft:** Screenreader, vollständiger PDF-Druck, Ausführung der Originalanalysen in R.

## Kritisch

### K1 · Folien 360 und 361: falsche Achsenkalibrierung und doppelte Regressionsgerade
`topics/11-ds-lineare-regression.mdx:781` und `:808`

Neben der richtigen durchgezogenen Geraden verläuft eine zweite, gepunktete Gerade darunter. Das ist die mitdigitalisierte Regressionslinie der Folie, an falscher Position:

| Folie | Hinterlegte Kalibrierung | Gemessene Ticks im Originalbild |
| --- | --- | --- |
| 360 x | 0 → 674, 4 → 969 | 0 → **632**, 4 → **938** |
| 360 y | 0 → 410, 20 → 149 | 0 → **429**, 20 → **130** |
| 361 x | 0 → 736, 4 → 1064 | 0 → **690**, 4 → **1029** |
| 361 y | 0 → 453, 20 → 160 | 0 → **474,5**, 20 → **142** |

Folgen: x ist um rund 0,55 Einheiten nach links verschoben, y um rund 11–15 % gestreckt. Das Topic widerspricht sich selbst: Gold reicht hier von −28,6 bis 27,4, im Zeitreihenplot der Folie 357 (Zeile 704) richtig von −23,6 bis 25,4. Über 100 der 576 beziehungsweise 645 Punkte liegen auf der Linienspur. Die Fußzeile bezeichnet alles als „sichtbare Punktgeometrie aus kalibrierten Quellpixeln“.

**Korrektur:** Linienspur vor der Punkterkennung maskieren und mit den gemessenen Ticks neu digitalisieren. Die vorhandenen Koordinaten lassen sich auch umrechnen:

- 360: `x' = (73,75·x + 42)/76,4`, `y' = (13,05·y + 19)/14,95`
- 361: `x' = (82·x + 46)/84,75`, `y' = (14,65·y + 21,5)/16,625`

Kontrolle: Damit werden die Extremwerte 25,2 und −23,7, und die Spur fällt bis auf Rundung auf die gedruckte Gerade. Zusätzlich die Originalticks −4/0/4 und −20/−10/0/10/20 statt −5/0/5 setzen und die JSON-Datei berichtigen.

## Hoch

### H1 · Folie 349: Geradenpunkte erscheinen als Beobachtungen
`11-ds-lineare-regression.mdx:609`

Auch hier sind beide Regressionslinien als Daten erfasst: rund 100 Punkte je Reihe liegen auf der Linie. Die Reihe „No“ beginnt bei einer **negativen Rechnungshöhe** (x = −0,20); die kleinste Rechnung auf der Folie liegt bei etwa 3. Zudem verschmelzen Blau und Violett samt beider Geraden, obwohl gerade die zwei parallelen Geraden die Aussage der Folie sind.

**Korrektur:** Linienpunkte entfernen; kontrastreiche Tokenfarben wie Blau und Orange nutzen, die Yes-Reihe zusätzlich mit `pointShape="diamond"`; eine Gerade gestrichelt zeichnen und beide mit „No“/„Yes“ beschriften.

### H2 · Folie 302: die Abweichungszerlegung ist nicht eingezeichnet
`11-ds-lineare-regression.mdx:71`

Die Folie zeigt zwei Klammern: **yᵢ − ŷᵢ** (nicht erklärt) und **ŷᵢ − ȳ** (erklärt). Im Nachbau steht nur eine gestrichelte Strecke mit „yi − ȳ“. Der Titel „Gesamte, erklärte und nicht erklärte Abweichung“ verspricht damit mehr, als das Bild zeigt. Das Label überdeckt Datenpunkte, und die Quellenzeile nennt Folie 295 statt 302.

**Korrektur:** Zwei getrennte `referenceLines`-Segmente am Schnittpunkt mit der Geraden (bei x = 0,72 etwa y = 0,675), unterschiedlich gefärbt und beschriftet; ȳ wie in der Quelle farblich absetzen; Quelle auf „Folien 295/302“ ändern.

### H3 · Folien 343, 331 und 332: dichte Punktgruppen gehen verloren
`11-ds-lineare-regression.mdx:554`, `:325`, `:358`; abgeschwächt `:327`, `:478`

Überlappende Punkte wurden zu wenigen Schwerpunkten zusammengefasst. Dadurch ändert sich die sichtbare Verteilung:

- **343, Donnerstag:** Es bleiben fünf Höhen (2,3 / 4,1 / 5,1 / 5,9 / 6,7). Auf der Folie beginnt die Gruppe bei etwa 1,25 und ist bis etwa 4 dicht besetzt. Direkt darunter fragt die Übung nach dem Tag mit dem geringsten mittleren Trinkgeld; das Bild führt hier in die Irre.
- **331/332, size = 2:** Zwischen 8,5 und 14 klafft eine Lücke, wo die Folie durchgehend Punkte zeigt.

**Korrektur:** Für alle tips-Plots den öffentlichen Datensatz `tips` nehmen. Die Folien nennen ihn ausdrücklich; §2.0 Step 2 Nr. 4 der Build-Spec erlaubt das nach Abgleich. Prüfwerte sind gedruckt: n = 244, Koeffizienten 0,920270/0,105025, Mittelwerte 2,991854/3,008710. Das behebt zugleich große Teile von H1 und M2. Jitter-Plots behalten die digitalisierten x-Lagen oder werden als neu gejittert gekennzeichnet.

### H4 · Folie 289: Extremrenditen abgeschnitten
`10-ds-hypothesentests.mdx:218`

Im Originalbild reicht die Renditelinie von **−0,128** (2020) bis **0,110** (2008). Der Nachbau endet bei −0,101 und 0,103. Die Build-Notes sagen, vertikale Linienextrema blieben erhalten. Für eine Hausaufgabe zur Kurtosis (16,17) sind gerade die Ränder wichtig.

**Korrektur:** Je Pixelspalte oberstes und unterstes Linienpixel übernehmen, ohne vorherige Glättung; die Kalibrierung selbst stimmt.

### H5 · Bericht überzeichnet die Abbildungsprüfung
`docs/DS_KAPITEL_6_7_BUILD_REPORT.md:29`, `docs/DS_KAPITEL_6_7_BUILD_NOTES.md`

Der Bericht meldet, alle 61 Darstellungen seien neben den Folien gesichtet und Fehler korrigiert. Die Notes nennen ausdrücklich eine korrigierte, als Punktspur digitalisierte Regressionsgerade; derselbe Fehler steht weiter in 349, 360 und 361. Die doppelte Gerade ist im Rendering sofort sichtbar.

**Korrektur:** Nach den Fixes die Aussage neu belegen und einen kleinen automatischen Test ergänzen: Extremwerte gegen gedruckte `Min`/`Max`, Punkte außerhalb des plausiblen Bereichs, Ticks gegen Kalibrierung.

## Mittel

### M1 · Folientext als „Originalausgabe“ ausgegeben, verrutschte R-Tabellen

- **Keine R-Ausgaben:** `11-…mdx:100` (`lm(...)`, Folie 306), `11-…mdx:961` (`readRDS()`, Folie 368) und `10-…mdx:207–208` (`„^GSPC“ „AAPL“`, `xts„GSPC`, Folie 288) sind Wortfetzen aus dem Fließtext. Blöcke beziehungsweise Zeilen löschen.
- **Falsche Stelle:** `10-…mdx:147` zeigt `set.seed(2022)` am Ende der Welch-Ausgabe. Es ist ein Arbeitsauftrag und steht schon in der Karte darunter.
- **Kopfzeilen verrutscht:** Überschriften beginnen in Spalte 0 statt über ihren Werten: Zeilen 729, 824, 875/881/887/893, 1171 und alle `Df Sum of Sq`-Tabellen (1309, 1321, 1332, 1342, 1351, 1412, 1431, 1448, 1464). In 826/827 ist die Zeile `Infl` umbrochen. Mit Leerzeichen wie auf der Folie ausrichten. Zeile 1028 ist korrekt, dort steht die Überschrift auch auf Folie 372 links.
- **Reihenfolge:** Folie 338 führt `mean()` vor `diffmean()` auf; der Codeblock ab `11-…mdx:461` dreht das um, die Ausgabe nicht.

### M2 · Ein Quellpunkt wird zu zwei bis fünf Punkten
Fast alle digitalisierten Streudiagramme enthalten waagerechte Doppel- oder Mehrfachpunkte. Extrem ist es bei 365/366: rund 30 Quellpunkte werden zu 101–108 und wirken wie Striche. tips hat 244 Beobachtungen, der Nachbau 286 (`:47`); der Sparplan laut Freiheitsgraden 100, der Residualplot 236 (`:995`). Der Hinweis „keine Originalbeobachtungen“ ist ehrlich, behebt aber das falsche Bild nicht.

**Korrektur:** Zusammenhängende Pixelgruppen zu einem Schwerpunkt reduzieren, nur verschmolzene Gruppen teilen; danach `pointRadius` von 1,7 auf etwa 2,5–3 erhöhen.

### M3 · Ausgelassene Aussagen trotz „vollständig“

- **304:** Nur wenn das korrigierte R² steigt, hat eine zusätzliche Variable die Erklärungskraft verbessert. Das ist die eigentliche Entscheidungsregel und fehlt bei `:82`.
- **380:** Das AIC ist theoretisch besser fundiert als das korrigierte R².
- **383:** Schrittweise Verfahren sind weit verbreitet und liefern unter bestimmten Annahmen das „richtige“ Modell.
- **384:** Anmerkung zum Startschritt: Jede der Variablen day, time, sex und smoker verbessert einzeln entfernt das AIC.
- **307:** Die zu schätzende Modellgleichung mit Fehlerterm fehlt; nur die geschätzte steht da.
- **331:** Die Leitfrage „Hängt die Rechnungshöhe von der Anzahl der Personen ab?“ fehlt.
- **314:** „Je betragsmäßig größer βk, desto stärker der Einfluss“ wurde still durch eine neutralere Formulierung ersetzt. Fachlich sinnvoll, aber nach Projektregel als Quellenabweichung zu benennen.
- **355:** Die Teilaufgaben a–f heißen hier 1–6 (`:679–684`), die Überschriften danach „a“, „b“, „c und d“ und die Ausgabe „aus c) und e)“. Buchstaben übernehmen; gekürzte Arbeitsanweisungen wieder ausschreiben.

### M4 · Fachliche Formulierungen

- `10-…js:39`: „weist … einen Mittelwertunterschied von null nach“ lässt sich als „Unterschied gleich null“ lesen, also als Gegenteil. Besser: „Die mittlere Apple-Rendite unterscheidet sich signifikant von null (p = 0,0006678).“
- `11-…mdx:1125`: „H0 entspricht SSR = 0“ stammt von Folie 377, gilt aber nur für die Grundgesamtheit. In einer Stichprobe ist SSR auch unter H0 praktisch immer größer als null, sonst bräuchte es keinen F-Test. Als Quellenverkürzung markieren.
- `11-…mdx:372`: Der Titel deutet nur an, dass rᵢ = αᵢ + βᵢ·r_M nicht das CAPM ist. Ein Satz fehlt: Das ist das Marktmodell; das CAPM arbeitet mit Überrenditen über dem risikofreien Zins.
- `11-…mdx:361`: Die offene Frage zu Folie 332 bleibt ohne Hilfe. Eine als Ergänzung gekennzeichnete Einordnung wäre nützlich: Der Zusammenhang ist signifikant, aber rund 64 % der Variation bleiben unerklärt.

### M5 · Weitere Abbildungsabweichungen

| Folie | Befund | Vorschlag |
| --- | --- | --- |
| 365 (`:918`, `:920`) | Geraden laufen von 0,05 bis 0,95 beziehungsweise 0,05 bis 0,78; aus der Folie ablesbar sind etwa 0,08 bis 0,89 und 0,11 bis 0,70. Der letzte Punkt liegt links im Original deutlich über der Geraden | Geradenendpunkte messen; die Fußzeile behauptet bereits Pixelrekonstruktion |
| 309 (`:134`) | Die beiden orangen Beobachtungspunkte und Pfeilspitzen fehlen, die Residuen enden im Leeren | Zwei `markers` bei etwa (10; 4) und (40; 3) |
| 321 (`:254`) | Der Text spricht vom „markierten Punkt“, markiert ist keiner; die zwei Geraden sind unbeschriftet | Marker bei (13; 12,74), Labels „alle Punkte“ und „ohne Ausreißer“ |
| 326 (`:287`–`:295`) | Oberste Punkte fehlen: A bei etwa 1,0, C bei etwa 1,7, D bei etwa 0,22 | Panel nach oben erweitern und neu erfassen |
| 322/324 (`:267`, `:275`) | Klassen um etwa 0,06 nach rechts verschoben; erster Balken liegt halb auf der y-Achse | Klassenmitten als Vielfache von 0,2892 (erste −3,18), `xDomain` ab −3,5 |
| 367 rechts (`:941`) | Ein Zwischenpunkt bei y = 0,85 existiert auf der Folie nicht | Spaltenmittelung durch Schwerpunkte ersetzen |
| 359 (`:749`) | Farbintensität und Farbskala −1 bis 1 entfallen, Blau/Violett schwer trennbar | Blau/Orange; Intensität optional, da die Wertetabelle direkt darüber steht |
| 284 (`10-…mdx`) | Bei 360 px überdecken sich H1, kritische Grenze und „α-Grenze“ | Höhere Grafik oder `minWidth` mit internem Scrollen |

## Niedrig

- **N1 · Fehlende Leerzeichen, rund 25 sichtbare Stellen:** zum Beispiel „Kapitel6“, „dem5%-Niveau“, „größer1“, „gerundet−0,15“, „vergleicht92,51%“, „gegenüber1523,1“. Im Topic: Zeilen 208, 218, 275, 362, 377, 378, 448, 519, 615, 682, 740, 749, 750, 1042, 1230, 1242, 1491; in `10-…js:38`; in den Fragen `ds-test-q05`, `ds-reg-q02`, `ds-reg-q05`, `ds-reg-q09`. Auch Bericht und Notes sind betroffen.
- **N2 · Doppelte JSX-Prop:** `referenceLines` steht in `11-…mdx:31` und `:71` zweimal. Die zweite gewinnt; die erste entfernen.
- **N3 · Quellenzeilen:** `:275` nennt Folie 322 statt 322/324; bei `:1037` fehlt der Hinweis, dass die orangen Linien aus PDF-Vektoren stammen. Die y-Achsen der Folien 374/375 heißen im Original `resid(SP.poly2)` und `resid(SP.poly4)`, nicht „Residuum“.
- **N4 · Build-Spec:** Die Data-Science-Tabelle in `docs/TOPIC_BUILD_SPEC.md:399–409` endet bei Topic 09. Zeilen für 10 und 11 ergänzen.
- **N5 · Nachweise nicht dauerhaft:** Vergleichsbilder und Strukturcheck liegen nur im ignorierten `tmp/`. Den Check nach dem Muster der anderen Module als `tools/check-ds-module.mjs` ablegen.
- **N6 · Mobil:** Die feste Kommentarzeile „# Originalbefehle und Codeverweise · Folie …“ erzwingt bei 360 px oft seitliches Scrollen, auch wenn der Code selbst passt. Kürzen auf „# Folie 297“.

## Bestätigt

**Statistik nachgerechnet**

- **p-Werte:** aus den gedruckten t-Werten und Freiheitsgraden reproduziert: 0,7404; 0,443; 0,4359; 0,0006678; β gegen 1 (T = 1,622) 0,10496; smoker 0,272; size 0,0505.
- **F und korrigiertes R²:** für zwölf Modelle aus R², n und K im Rahmen der Rundung reproduziert.
- **AIC:** Die gedruckte Formel mit K + 1 Parametern ergibt für tips 20,52 → 15,12 → 13,12 → 11,16 → 9,52 und für Gold 1528,42 → 1526,50 → 1524,57 → 1523,13; Abweichungen nur durch gerundetes RSS.
- **R² = r²:** für die Gold-Einfachregressionen mit der Korrelationsmatrix konsistent.

**Übungen und Lernchecks**

- **12 Quellenübungen:** Fragen, Optionen und Schlüssel stimmen mit den Folien überein (312 d, 319 a, 325 a, 327 a, 330 b, 345 b, 351 nein/nein); offene Aufgaben sind als offen gekennzeichnet.
- **14 Lernchecks:** alle Schlüssel und Erklärungen richtig, Antwortpositionen gut gemischt.

**Quellenfehler**

Die geprüften Kennzeichnungen sind berechtigt: „Annahme H0“ (284), R² „vergrößert“ (304), Zusatz zu c) (312), t-Betrag (315), Rechnungs- statt Trinkgeldhöhe (345), OLS-Aussage (365), R² nach Zieltransformation (372), `Gold ~ Infl` gegenüber FX-Ausgabe (378) und AIC gegenüber Anpassungsfehler (380).

**Gut gelungene Abbildungen:** 313, 318, 320, 330, 357, 368, 371, 372 und die Modellkurven 374/375 geben Typ, Achsen und Aussage treffend wieder, abgesehen von den Mehrfachpunkten aus M2.

**Architektur:** IDs, Dateinamen, 5 + 8 Section-IDs samt Reihenfolge, `module.js`, `topics/index.js` und `CONTENT_INDEX.md` stimmen. 11 Topics, 67 eindeutige Fragen, `exams.js` leer, keine hartcodierten Farben und kein Topic-CSS.

**Selbst ausgeführt**

| Prüfung | Ergebnis |
| --- | --- |
| Strukturcheck (Codex-Skript und eigener) | PASS: 13 Sections, 61 DataCharts, 29 Formeln, 12 Übungen, 67 Fragen |
| `npm run lint` | 0 Fehler, 4 Warnungen in zentralen Komponenten, wie berichtet |
| `npm run build` | Erfolgreich, Assetcheck bestanden, bekannter Chunk-Hinweis |
| Browser 1440 px hell / 360 px dunkel | Kein Seitenoverflow, keine Konsolen- oder KaTeX-Fehler, keine abgeschnittenen SVG-Labels |

## Empfohlene Reihenfolge

1. K1 umrechnen und Linienspuren in 349/360/361 entfernen (H1).
2. tips-Plots auf den geprüften Originaldatensatz umstellen (H3, Teile von M2).
3. Folie 302 vollständig beschriften (H2) und Extremwerte in 289 wiederherstellen (H4).
4. Ausgabeblöcke bereinigen (M1), Auslassungen ergänzen (M3), Formulierungen schärfen (M4).
5. Übrige Diagramme (M5) und Leerzeichen (N1), danach Sichtprüfung wiederholen und Bericht berichtigen (H5).
