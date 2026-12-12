# Semester 5 · Nach-Review der Codex-Nacharbeit (Claude)

Stand: 11.12.2026. Ich habe nur gelesen, gemessen und gerendert. Code, Inhalte und Codex-Dokumente sind unverändert; nur diese Datei ist neu. `npm run build` hat `dist/` neu erzeugt. Die CFM-Browserprüfer schreiben nach `output/playwright/cfm-workflow/`. Diesen Ordner habe ich danach aus einer Sicherung in den Stand vor dem Lauf zurückversetzt (`diff -rq` ohne Unterschiede).

Maßstab sind die Quell-PDFs, nicht die Codex-Berichte. Ich habe alle betroffenen Abbildungen selbst gegen den Produktionsbuild (`vite preview`, Chrome) gerendert und neben die PDF-Seite gelegt. Die Daten habe ich direkt aus dem MDX ausgelesen.

## Gesamturteil

| Modul | Urteil | Commitbereit? |
| --- | --- | --- |
| Wirtschaftsrecht VL 9 | **PASS mit Auflagen** | Ja. Die offene Auflage (identische Klausuraufgabe) blockiert nicht und kann im Folgecommit erledigt werden. |
| Industrieökonomik Teil 8 | **PASS** | Ja. Es bleiben nur kosmetische Punkte. |
| CFM Kapitel 5 | **PASS mit Auflagen** | Ja. Vorher empfohlen: zwei Beschriftungen auf Folie 25 verschieben (rund 5 Minuten). |
| Data Science Kap. 6+7 | **PASS mit Auflagen** | Ja. Vorher empfohlen: Folie 302, beide Segmente auf einen echten Datenpunkt legen (rund 5 Minuten). |

Kein früherer Befund der Schwere kritisch oder hoch ist offen geblieben. Kein Modul ist FAIL.

## Selbst ausgeführte Prüfungen

| Prüfung | Ergebnis |
| --- | --- |
| `npm run lint` | Exit 0. 0 Fehler, 4 Warnungen, alle in zentralen Komponenten (`FullContentView.jsx`, `Surface3DImpl.jsx`, `visuals/index.jsx`, `ui/Button.jsx`). Keine Warnung in einem der vier Module. |
| `npm run build` | Exit 0. Assetcheck bestanden: keine PDFs, alle Dateien unter 25 MiB. Nur der bekannte Hinweis auf große Chunks. Keine Fehler anderer Module. |
| `npm run check:wirtschaftsrecht` | PASS: 97 Fragen, VL 9 mit 13 Fragen, 2 Trainingsklausuren |
| `node tools/check-cfm-module.mjs` | PASS: 14 Topics, 101 Sections, 86 Fragen, 4 Trainings, 30 Aufgaben |
| `node tools/check-cfm-browser.mjs <pw> <url> '14,15'` | `failureCount: 0`, 4 Routen |
| `node tools/check-cfm-browser.mjs <pw> <url>` (alle Topics) | `failureCount: 0`, 28 Routen |
| `node tools/check-cfm-assessment.mjs <pw> <url>` | PASS: 86 Quizfragen, 4 Trainings, 8 Ansichten, keine Fehler |
| `node tools/check-ds-module.mjs` | PASS: 11 Topics, 67 Fragen, tips n = 244 und α/β = 0,92027/0,10502. Gold 360: −23,73 bis 25,21, Anteil Punkte auf der Linie 0. Gold 361: −23,70 bis 25,23, Anteil 0,003. Renditen 289: −0,128 bis 0,110 |
| Eigener Browserlauf: 6 Topics, 1440 px hell und 390 px dunkel | Kein Seitenoverflow, 0 Konsolenfehler, 0 KaTeX-Fehler. Bei 1440 px passen jetzt alle WR-Schemata ohne Querscrollen. Breitere Inhalte scrollen mobil innerhalb ihres Blocks. |

Hinweis: `check-cfm-assessment.mjs` und `check-cfm-browser.mjs` brechen ohne das Argument `<playwright/index.mjs>` mit einem `TypeError` ab. Das ist so dokumentiert und kein Fehler. Eine verständliche Fehlermeldung bei fehlendem Argument wäre trotzdem besser (niedrig).

---

## 1 · Wirtschaftsrecht VL 9

`T` = `src/modules/semester-5/wirtschaftsrecht/topics/10-wr-verein-ag-und-se.mdx`

### Auflagen des ersten Reviews

| Befund | Status | Beleg |
| --- | --- | --- |
| H1 · 13 Fall-Lösungen lesbar | **behoben** | Jedes `<Exercise>` hat jetzt zwei Absätze „A: …“ / „B: …“ sowie getrennte `Frage A`/`Frage B` im `question`-Prop (`T:116, 206, 300, 402, 494, 594, 681, 776, 871, 961, 1061, 1160, 1253`). Die Fragetexte stimmen wörtlich mit den Folien überein (Stichprobe Folie 14: identisch). `check-wr-module.mjs:42` prüft A/B jetzt automatisch. |
| H2 · Folie-56-Vergleichskarte | **behoben** | `T:1313`: Dualistisch hat „Vorstand leitet – Aufsichtsrat bestellt und überwacht“ und „wie die deutsche AG“. Monistisch hat „Verwaltungsrat leitet und überwacht“ und „geschäftsführende Direktoren führen aus – weisungsgebunden“. Das entspricht Folie 56 Zeile für Zeile. |
| H3 · Rechtsstand § 31a / § 33 BGB | **behoben** | `T:262–264` ist ein Warn-Callout: Folie 11 nennt 840 €, das geltende Recht 3.300 €. Der Folientext bleibt in `T:253` stehen. `T:342–344` behandelt „schriftlich“ gegenüber Textform. `T:535` ergänzt § 67 AktG. `T:25` enthält einen Sammelhinweis. Beide Callouts sagen ausdrücklich, dass sich das Fallergebnis nicht ändert. |
| M1 · Stationen 3/6/9 im Quiz | **behoben** | `questions.js:1414` (`wr9-q11`, Station 3), `:1429` (`wr9-q12`, Station 6), `:1444` (`wr9-q13`, Station 9). Alle drei sind fachlich richtig und an den Folien 14–17, 26–29 und 38–41 belegt. Die richtigen Antworten stehen an den Positionen 1, 3 und 2. |
| M1 · Stationen 3/6/9 in den Klausuren | **behoben, mit neuem Mangel** | Neue Aufgabe 10 mit 10 P. in beiden Klausuren (`exams.js:197–209` und `:407–419`). A deckt Station 3 ab, B Station 6, C Station 9. Lösung und Bewertungshinweise (3 + 3 + 4 P.) sind richtig. Summen: je 10 Aufgaben, 100 P., 150 min (1,5 min/P. wie bisher). Siehe neuer Befund W-M1. |
| M2 · Klausurhinweis Gesetzestexte | **behoben** | `exams.js:28` und `:239` weisen auf die Normschemata aus VL 9 hin. Der späte Hinweis in der Musterlösung ist entfernt. |
| M3 · Schemata | **behoben (Desktop)** | Die Zeilenumbrüche stehen wie auf der Folie (`T:175, 462, 555, 1023, 1120, 1221`). Mein Messlauf bei 1440 px zeigt kein Schema mit Querscrollen. Bei 390 px scrollen sechs Schemata innerhalb ihres Blocks, ohne Seitenoverflow. |
| M4 · Zwischenüberschriften | **behoben** | Die Titel stehen jetzt als `caption` („Der Drucker · Folie 12“, „Das Kabel · Folie 12“, „Zweckänderung · Folie 16“, „Ausschluss Bernds · Folie 16“, „Einberufung · Folie 40“). |
| N1–N3, N6 | **behoben** | Die Sachverhalte sind Listen. Folie 1 ist in Leitfrage und „Annas Weg“ getrennt. Die Lösungsüberschriften enthalten den Folientitel. Der Distraktor ist korrigiert (`questions.js:1406`). Das Prüfskript iteriert über die Seiten 1–58 (`check-wr-module.mjs:37`). |
| Formulierung 94/94 | **behoben** | `WR_VL9_BUILD_REPORT.md:42` lautet jetzt „97/97 … (Funktionstest, keine fachliche Prüfung)“. |

### Verbleibende und neue Befunde

**W-M1 · mittel · Aufgabe 10 ist in Klausur A und B wortgleich.** `exams.js:202–203` und `:412–413` sind identisch (per `diff` geprüft). Die Aufgabe greift außerdem fast wörtlich die Fragen `wr9-q11` bis `wr9-q13` auf. Wer beide Trainingsklausuren schreibt, bekommt dieselbe Aufgabe zweimal, und die zweite Klausur verliert ihren Trainingswert.
*Vorschlag:* Klausur B auf die jeweils andere Teilfrage derselben Stationen umstellen, nur mit Folieninhalt:
- A′: Bernds Ausschluss (Folie 16: Zuständigkeit, Ladung, Anhörung)
- B′: Weisung des Aufsichtsratsvorsitzenden und Gesamtvertretung (Folie 28)
- C′: Heilung durch Vollversammlung, wenn alle erscheinen (Folie 40, § 121 Abs. 6)

Punkte (3/3/4) und `sourceRef` bleiben gleich.

**W-N1 · niedrig · Titel „Ergänzung der Folie“ ist irreführend.** Acht Callouts tragen diesen Titel (`T:181, 274, 368, 468, 561, 656, 743, 837`). Der Inhalt steht aber wörtlich als Abschlusszeile auf den Folien 8, 12, 16, 20, 24, 28, 32 und 36 (am PDF-Text geprüft). Der Titel legt nahe, es handle sich um Fremdinhalt.
*Vorschlag:* Den Titel in „Auf der Folie außerdem“ ändern oder ganz streichen.

**W-N2 · trivial.** In `T:1257` endet der B-Absatz mit `\n` im String. Das wird nicht sichtbar gerendert, kann aber entfernt werden.

Unverändert offen (bewusst als eigener Auftrag vorgesehen, kein Teil dieser Abnahme): N4 (Antwortmuster im ganzen Modul) und H1 in VL 7/8.

---

## 2 · Industrieökonomik Teil 8

`M` = `src/modules/semester-5/industrieoekonomik/topics/08-ioek-teil-8.mdx`

### Auflagen

| Befund | Status | Beleg |
| --- | --- | --- |
| H1 · Klammerfehler Folie 215 | **behoben** | `M:190–192` zeigt die gedruckte Zeile mit dem Fehler. `M:194` ist ein Warn-Callout, `M:196–198` die korrigierte Klammerung unter einem eigenen Titel. Am PDF geprüft: Die gedruckte Fassung stimmt. |
| H2 · „und“/„oder“ Folie 201 | **behoben** | `M:15` druckt „und für“ wie die Folie. `M:40` erklärt, dass „oder“ gemeint ist. |
| M1 · Bezugslinien γ/2 | **behoben** | Folie 217 gerendert: Die waagerechte blaue Linie auf Höhe von A und die senkrechte grüne Linie am unteren A sind vorhanden. Das grüne „γ/2“ steht neben der Geraden. |
| M2 · Fallzuordnung | **behoben (Alternative ①②③)** | Folien 206, 207, 208 und 223 verweisen mit Pfeilen und Ziffern auf die Abschnitte, darunter stehen die Erklärungen ① bis ③. Auf Folie 209 führen gestrichelte Pfeile zu ①, ② und ③/④. |
| M3 · Folie 209 | **teilweise** | „Grenzerlös“ steht jetzt im Diagramm, und die Preisniveaus sind verbunden. Neu entstanden: siehe I-N1. |
| M4 · Irreführende Pfeile | **behoben** | Auf Folie 219 zeigt der RF₁-Pfeil auf die Geradenmitte. Auf Folie 223 kreuzt kein Pfeil mehr RF₂. „Subventionsbedarf“ (rot) und „Quersubventionierter Preis“ (blau) sind getrennt. Das deckt sich mit der Folie. |
| M5 · Großgeschriebene Symbole | **behoben** | Die Formeltitel sind als `<p><strong>` gesetzt, Symbole stehen nur außerhalb von Großbuchstaben. |
| M6 · Mobil | **behoben** | Alle neun Grafiken haben `width`/`minWidth` 560 (vorher 850). Es gibt keine rechte Textspalte mehr. |
| M7 · Antwortlängen | **behoben** | In keiner der vier Fragen ist die richtige Antwort die längste. Längen der richtigen Antwort gegenüber der längsten Option: q1 90 zu 113, q2 80 zu 105, q3 70 zu 105, q4 97 zu 112. |
| N1–N8 | **behoben** | Pfeilformel (`M:227`), Kartellaussage (`M:162`), Minimal-/Maximalpreis (`M:66–67`), Quellwiderspruch und „GK₂ = GK₁“ (`M:340`, gerendert). Die Legende zu p_M liegt bei `M:73`, die Zeilenabstände `\\[6pt]` sind gesetzt, die alten Winkel auf Folie 219 sind blassgrau. |

### Verbleibende Befunde (alle niedrig)

**I-N1 · Folie 209: Zwei Beschriftungen stoßen aneinander.** „Grenzerlös“ (x = 284, y = 346) und „Nachfragefunktion“ (x = 355, y = 340) überlappen um etwa 6 px und lesen sich als „GrenzerlösNachfragefunktion“.
*Vorschlag:* „Nachfragefunktion“ rechts neben das Kurvenende setzen (etwa x = 375, y = 322). „Grenzerlös“ bleibt über x*. Danach neu rendern.

**I-N2 · Folien 206, 209 und 223: Monopolpreis als „pₘ“.** Der Index ist klein gesetzt, während Folie und Legende (`M:73`) „p_M“ verwenden. Ein tiefgestelltes großes M gibt es in Unicode nicht.
*Vorschlag:* „p_M“ als Text oder „pM“ mit `fontSize` für den Index setzen. Alternativ die Legende um „im Diagramm als pₘ gesetzt“ ergänzen.

**I-N3 · Folie 206: Achsenmarke verkürzt.** Die Folie schreibt „p₁ = GK₁ = GK₂“, der Nachbau „GK₁=GK₂“.

---

## 3 · Corporate Financial Management Kapitel 5

`T14` = `…/topics/14-cfm-kapitalstrukturpolitik.mdx`, `T15` = `…/topics/15-cfm-ausschuettungspolitik.mdx`

### Auflagen

| Befund | Status | Beleg |
| --- | --- | --- |
| H1 · Folie 25 Geometrie | **behoben** | `T14:137` übernimmt exakt die vorgeschlagene Geometrie. Die D*-Linien liegen bei x = 337 und 495 auf den Maxima, keine Kurve liegt über der Steuergeraden. Ticks und Achsenbruch sind ergänzt, der BW-Pfeil steht senkrecht bei x = 540 zwischen den oberen Kurven. Gerendert und mit Folie 25 verglichen. Neue Beschreibung: „Sobald die Zinsen das EBIT übersteigen …“. |
| H1 · Kurvenlabels in freien Flächen | **teilweise** | Siehe C-M1. |
| H2 · Folie 51 Gewinnspitzen | **behoben** | Am MDX nachgemessen: Spitze Anfang 2006 +0,883 (Quelle ca. +0,9), Tief Mitte 2006 bis −5 geführt, Spitze 2007 +1,385 (ca. +1,4). Ferner kurzes Tief 2007 −0,069 (ca. −0,1), Ende 2007 −2,684 (ca. −2,7), Tief 2002 −0,831 (ca. −0,85), Spitze 2002 +2,442 (ca. +2,45). Abgeschnittene Abstiege laufen bis −5. Das Rendering entspricht im Verlauf der Folie. Der Callout `T15:120` beschreibt das Verfahren zutreffend. |
| M1 · Prüfskripte | **behoben** | Alle drei CFM-Prüfer laufen durch (siehe Tabelle oben), auch der volle Browserlauf mit 28 Routen. |
| M2 · Farben Folie 51 | **behoben** | Die Dividende ist `--color-module-blue`, der Gewinn `--color-error`. Die Reihennamen „Stufenlinie“ und „Zickzacklinie“ unterscheiden zusätzlich ohne Farbe. |
| M3 · 2022e | **behoben** | Spaltentitel „Summe 2022e (Mio. EUR)“, `T15:32` erklärt „e = erwartet“. |
| M4 · Folie 9 | **behoben** | `T14:53` enthält eine `DefinitionBox` mit Begriff und Begründung über das Projektrisiko. |
| N1–N5, N7, N9 | **behoben** | Insolvenzkosten insgesamt (`T14:127`), Satz zum verfügbaren Betrag (`T14:122`), Originalfrage zu JSA (`T14:79`), „CapitalQ [gemeint wohl: Capital IQ]“ (`T15:122`), Einordnung der Pecking Order (`T15:65`), Wiederholungsvermerke (`T14:20`, `:154`). „Folien 42/44“ kommt nicht mehr vor. |
| N6 · Folie 20 | **vertretbar gelöst** | `T14:109` sagt jetzt, worin die Verkürzung liegt, ohne ungeprüftes Steuerrecht einzuführen. Das ist konservativer als mein Vorschlag und entspricht der Projektregel. |
| N8 · Quiz | **behoben** | Antwortpositionen 2,0,3,1,1,3,0,2,3,1,2,0. Die richtige Antwort ist nur noch in 6 von 12 Fragen die längste (vorher 9). |

### Verbleibende Befunde

**C-M1 · mittel · Folie 25: Zwei Kurvenlabels hängen an der falschen Kurve.** Gerendert bei 1440 px:
- „Vᴸ mit geringen Notlagekosten“ (`x 375, y 205`) liegt direkt über dem Scheitel der **orangen** Kurve, also der Kurve mit hohen Kosten. Die zugehörige blaue Kurve verläuft 25 px darüber.
- „Vᴸ mit hohen Kosten einer finanziellen Notlage“ (`x 520, y 325`) steht rechts unten neben dem fallenden Ast der **blauen** Kurve. Die orange Kurve endet schon bei x = 513.

Die Farbe allein klärt die Zuordnung nicht, und die Labels sind ungefärbt. Damit wird die Kernaussage der Folie (höhere Kosten, früheres Optimum) leicht falsch gelesen. Auf der Folie steht „geringen“ rechts von D*gering unter der dunklen Kurve, „hohen“ zwischen den D*-Linien unter dem hellen Bogen.
*Vorschlag (nicht gerendert):*
- „geringen“ auf etwa `x 560, y 200` setzen, rechts von D* gering und unter der blauen Kurve.
- „hohen“ auf etwa `x 345, y 300` setzen, dreizeilig wie auf der Folie, unter dem orangen Bogen zwischen den D*-Linien.
- Beide Texte mit `tone` passend zur Kurve färben. Danach neu rendern (hell und dunkel).

**C-N1 · niedrig.** Die Prüfer verlangen das Playwright-Modul als Pflichtargument und brechen ohne es mit einem `TypeError` ab (siehe oben). Sie überschreiben außerdem weiterhin `output/playwright/cfm-workflow/`. Den optionalen Ausgabepfad aus dem ersten Review gibt es noch nicht.

---

## 4 · Data Science Kapitel 6 und 7

`R` = `src/modules/semester-5/data-science/topics/11-ds-lineare-regression.mdx`, `H` = `…/10-ds-hypothesentests.mdx`

### Auflagen

| Befund | Status | Beleg |
| --- | --- | --- |
| K1 · Folien 360/361 | **behoben** | Beide Streudiagramme sind gerendert und neben den Folien verglichen. Es gibt nur noch eine Gerade, berechnet aus den gedruckten Koeffizienten. Die Extremwerte entsprechen der Folie (25,2 / −23,7), ebenso die Ticks −4/0/4 und −20…20. Die x-Lage stimmt (Ausreißer bei FX ≈ 6,5 und −5,6). Laut `check-ds-module.mjs` liegen 0 % bzw. 0,3 % der Marken auf der Linie. `R:810`, `R:839`. |
| H1 · Folie 349 | **behoben** | Originaldaten `tips` (244 Beobachtungen). Blau gegenüber Orange, „Yes“ als Raute, eine Gerade gestrichelt, keine Geradenpunkte und keine negative Rechnungshöhe mehr. Die Punktlagen stimmen sichtbar mit der Folie (z. B. Yes bei 7,25/5,15 und 50,8/10). Siehe aber D-N1. |
| H2 · Folie 302 | **teilweise** | Zwei getrennt gefärbte und beschriftete Segmente, ȳ in Orange. Die Quelle heißt jetzt „Folien 295/302“, die doppelte `referenceLines`-Prop ist entfernt. Es bleibt ein Geometriefehler: siehe D-M1. |
| H3 · Folien 343, 331, 332 | **behoben** | Alle drei aus `tips.csv` nachgebaut. Donnerstag reicht jetzt dicht von 1,25 bis 4, `size = 2` ist ohne Lücke zwischen 8,5 und 14 besetzt. Gerendert und neben den Folien verglichen. Herkunft und Abgleich mit Folien 310 und 338 sind in `data/tips.PROVENANCE.md` dokumentiert. `check-ds-module.mjs` prüft n, α/β und die Übereinstimmung der Diagrammwerte. |
| H4 · Folie 289 | **behoben** | Die Renditen reichen jetzt von −0,128 bis 0,110, wie im Original. Gerendert: Die Spitzen 2008 und 2020 stimmen mit der Folie überein (`H:217`). |
| H5 · Bericht | **behoben** | `DS_KAPITEL_6_7_BUILD_REPORT.md:8` nimmt die frühere pauschale Abnahme ausdrücklich zurück. Der automatische Test aus meinem Vorschlag liegt dauerhaft in `tools/check-ds-module.mjs` (Extremwerte, Linienanteil, Kalibrierung). |

Stichprobe der mittleren und niedrigen Punkte, alle umgesetzt:
- M1: `set.seed(2022)` steht nicht mehr in der Ausgabe, sondern als Auftrag (`H:154`).
- M3: korrigiertes R², AIC und schrittweise Verfahren sind ergänzt (`R:1275`, `:1336`), die Leitfrage zu Folie 331 steht in `R:322`.
- M4: Marktmodell (`R:382`), SSR (`R:1163`) und Einordnung zu Folie 332 (`R:372`) sind ergänzt.
- N2: die doppelte Prop ist entfernt.
- N3: `resid(SP.poly2/4)` ist korrigiert.
- N4: `TOPIC_BUILD_SPEC.md:410–411` enthält die neuen Zeilen.
- N5: `tools/check-ds-module.mjs` existiert.

Die Punkte M2 und M5 habe ich nicht vollständig nachgeprüft.

### Verbleibende Befunde

**D-M1 · mittel · Folie 302: Die Zerlegung endet nicht an einem Datenpunkt.** `R:71`: Beide Segmente stehen bei x = 0,72, das obere reicht bis y = 0,85. Dort liegt kein Punkt. Die nächsten Punkte sind (0,7034; 0,8226) und (0,7414; 0,7218). Gerendert endet die gestrichelte Strecke „yᵢ − ŷᵢ“ im Leeren, etwa 15 px rechts neben dem Punkt. Gerade das soll die Folie zeigen: Die Abweichung eines konkreten yᵢ wird zerlegt. Auf der Folie beginnt die Klammer am Punkt.
*Vorschlag:* Beide Segmente auf x = 0,7034 setzen. Auf der gezeichneten Geraden (0,04; 0,15)–(0,96; 0,86) liegt ŷ dort bei 0,662. Damit ergeben sich:
- `ŷᵢ − ȳ`: (0,7034; 0,535) → (0,7034; 0,662)
- `yᵢ − ŷᵢ`: (0,7034; 0,662) → (0,7034; 0,8226)

Den Punkt optional als `marker` hervorheben.

**D-N1 · niedrig · Folie 349: Die Labels „No“ und „Yes“ stehen weit von ihren Geraden.** „No“ steht links oben bei (0; 6,2) in freier Fläche, „Yes“ rechts unten bei (55; 1,8). Die Zuordnung leistet faktisch nur die Legende.
*Vorschlag:* Beide Labels an die rechten Geradenenden setzen, etwa bei (53; 6,9) und (55; 6,2).

**D-N2 · niedrig · Folie 332: Die x-Achse beginnt bei 0.** Die Gerade ist dadurch bis x = 0 verlängert. Die Folie beginnt bei etwa 0,8, dort beginnt auch die Gerade. Das ist vertretbar, weil der Achsenabschnitt 5,395 so sichtbar wird. Dann aber kurz als Abweichung nennen oder `xDomain` ab 0,8 setzen.

**D-N3 · trivial.** „Folien 343“ (Quellzeile Wochentag-Plot) soll „Folie 343“ heißen. `R:372` braucht ein Leerzeichen: „R² = 0,358“. `tips.csv` liegt unter `src/`, wird aber nur vom Prüfskript gelesen und nicht gebündelt. Das ist unkritisch, gehört aber eher nach `docs/` oder `tools/fixtures/`.

---

## Empfehlung

1. **Vor dem Commit (empfohlen, je rund 5 Minuten):** C-M1 (Labels auf Folie 25) und D-M1 (Segmente auf Folie 302). Danach beide Abbildungen neu rendern und `check-cfm-browser.mjs '14'` sowie `check-ds-module.mjs` wiederholen.
2. **Folgecommit:** W-M1 (eigene Aufgabe 10 für Klausur B), danach `check:wirtschaftsrecht`.
3. **Nach Aufwand:** W-N1, I-N1 bis I-N3, D-N1 bis D-N3 und C-N1.

Alle vier Module können auch ohne die Schritte 2 und 3 committet werden. Keiner der offenen Punkte ist ein fachlicher Fehler im Text, eine falsche Zahl oder ein technischer Defekt.

## Grenzen

Nicht geprüft habe ich:
- physische Geräte, Screenreader und den Druck
- den vollständigen WR-Trainingsdurchlauf im Browser (nur Prüfskript und Datenstruktur)
- die Data-Science-Befunde M2 und M5 im Einzelnen
- den geltenden Rechtsstand über die schon markierten Normen hinaus
- die Buchquelle Berk/DeMarzo

Die Koordinatenvorschläge zu C-M1, I-N1 und D-M1 sind berechnet, aber nicht gerendert.
