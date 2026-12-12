# Industrieökonomik Teil 8 – unabhängiges Review (Claude)

Stand: 11.12.2026. Nur gelesen und ausgeführt, kein Code geändert. Bewertet wurde ausschließlich Industrieökonomik.

## Urteil: PASS mit Auflagen

Das Kapitel ist vollständig, rechnerisch korrekt und technisch sauber eingebunden. Vor der Abnahme sind drei Punkte zu beheben:

1. Zwei Formeln weichen unmarkiert von der Quelle ab (H1, H2).
2. In den Diagrammen fehlen Bezugslinien und Zuordnungspfeile der Quelle (M1 bis M4).
3. Die Formeltitel erscheinen in Großbuchstaben und verfälschen dadurch Symbole (M5).

Kürzel: `MDX` = `src/modules/semester-5/industrieoekonomik/topics/08-ioek-teil-8.mdx`, `Q` = `src/modules/semester-5/industrieoekonomik/questions.js`.

## Was geprüft wurde

| Prüfung | Ergebnis |
| --- | --- |
| Quellenabgleich | Alle 24 PDF-Seiten als Bild gerendert und mit dem MDX verglichen; keine Folie ausgelassen |
| Formeln | Folien 200–202, 205, 213–217 und 219–221 verglichen; Nachfrage (Folie 215) und Gleichgewicht (Folie 221) zusätzlich mit Zahlen nachgerechnet |
| Diagramme | Neun Nachbauten anhand von Folie und Elementdaten geprüft. Gerendert angesehen: 206, 208, 209, 217–220, 223; Folie 207 nur anhand von Folie und Elementdaten |
| Struktur (eigenes Skript) | 8 Topics, 61 Sections, 32 Fragen mit eindeutigen IDs; `meta.id`, Dateiname, `module.js` und Section-Anker stimmen überein |
| `npm run lint` | 0 Fehler, 4 Warnungen in zentralen Komponenten, keine in Industrieökonomik |
| `npm run build` | Erfolgreich; Assetcheck ohne PDFs. Keine Fehler anderer Module |
| Eigener Browserlauf gegen den Produktionsbuild | 1440 px hell und 390 px dunkel: kein Seitenüberlauf, keine KaTeX-Fehler, keine Konsolenfehler |

Nicht selbst wiederholt: Quizdurchlauf 32/32, Fortschritt nach Reload, Inhaltsnavigation.

## Befunde

### Hoch

**H1 · Klammerfehler der Quelle still korrigiert (Folie 215, MDX:154).**
Gedruckt ist `x₁ = 1/b · (a − γb · (1/b · (a − γb·x₁ − p₂) − p₁))`; `−p₁` steht also innerhalb der mit γb multiplizierten Klammer. Das ist falsch und passt nicht zur nächsten Zeile der Folie. Das MDX zeigt die richtige Form unter dem Titel „x₂ in x₁ einsetzen · Folie 215“, ohne die Abweichung zu nennen. Die Spezifikation (§2.0, „Keep source quirks visible“) verlangt das ausdrücklich. Auch Build-Notes und Bericht führen den Fehler nicht auf.

*Vorschlag:* Titel in MDX:154 ändern zu „x₂ in x₁ einsetzen · Folie 215, Klammerung korrigiert“. Direkt darunter einfügen:

```mdx
<Callout type="warn" title="Klammerfehler auf Folie 215">Gedruckt steht −p₁ innerhalb der mit γb multiplizierten Klammer: <Formula inline expr="x_1=\frac1b\left(a-\gamma b\left(\frac1b(a-\gamma bx_1-p_2)-p_1\right)\right)" />. Aus (6.1.a) folgt, dass −p₁ außerhalb dieser Klammer stehen muss. Nur so ergibt sich die auf der Folie anschließend korrekt gedruckte Nachfrage.</Callout>
```

Den Punkt außerdem in die Quellauffälligkeiten von `docs/IOEK_TEIL_8_BUILD_NOTES.md` und des Berichts aufnehmen.

**H2 · „Gedruckte“ Formel ist nicht die gedruckte (Folie 201, MDX:11).**
Die Folie schreibt im Nullzweig „für p₁ > p₂ **und** für p₁ > a“. Das MDX schreibt „**oder**“, trägt aber den Titel „Gedruckte Nachfragefälle“. Inhaltlich ist „oder“ richtig, denn auch der Erklärkasten der Folie sagt „oder“. Die Änderung muss aber erkennbar sein.

*Vorschlag:* In der Formel `\text{und für}` setzen. Im Callout MDX:36 ergänzen: „Das gedruckte ‚und‘ im Nullzweig ist als ‚oder‘ zu lesen: Jede der beiden Bedingungen genügt. So steht es auch im Erklärkasten der Folie.“

### Mittel

**M1 · Winkel γ/2 ohne Bezugslinien (Folien 217/218, MDX:179 und 194).**
In der Quelle hat jeder Winkel einen zweiten Schenkel: eine waagerechte blaue Linie auf Höhe des Achsenabschnitts und eine senkrechte grüne Linie am unteren Achsenabschnitt. Beide sind als PDF-Vektoren vorhanden, fehlen aber im Nachbau. Die Bögen schweben dadurch frei. Beim grünen Winkel ist nicht erkennbar, dass er gegen die **Senkrechte** gemessen wird, obwohl der Callout MDX:189 genau das erklären will. Zudem liegt der Text „γ/2“ auf der grünen Geraden.

*Vorschlag:* In beiden `elements`-Listen ergänzen (Koordinaten mit der Skalierung des Nachbaus aus den PDF-Vektoren umgerechnet):

```js
{"kind":"line","x1":118,"y1":295.4,"x2":236,"y2":295.4,"tone":"accent","strokeWidth":1},
{"kind":"line","x1":247.3,"y1":343.7,"x2":247.3,"y2":417.3,"tone":"positive","strokeWidth":1}
```

Danach die Lage der Beschriftung „A“ prüfen und das grüne „γ/2“ um etwa 8 px nach links und unten verschieben.

**M2 · Fallbeschriftungen ohne Zuordnung zum Kurvenabschnitt (Folien 206–208 und 223; MDX:74, 79, 84, 260).**
In der Quelle zeigen Pfeile von „pᴹ, für p₂ > pᴹ“, „p₂ − ε …“ und „GK, für p₂ < GK“ auf den jeweiligen Abschnitt (auf Folie 223 nur die ersten beiden). Im Nachbau stehen sie als Liste rechts ohne Pfeile. Damit fehlt die Kernaussage der Grafik. Auf Folie 208 sind die Ovale ebenfalls keinem Text zugeordnet.

*Vorschlag:* Die Fälle direkt an die Abschnitte setzen: „pᴹ, für p₂ > pᴹ“ rechts neben das obere Kurvenende (etwa x = 475, y = 147), „p₂ − ε …“ mit Pfeil auf die Diagonale, „GK, für p₂ < GK“ mit Pfeil auf den unteren Abschnitt. Alternativ Ziffern ①②③ an Abschnitte und Textzeilen; das funktioniert auch mobil (M6) und passt zur Tabelle MDX:86.

**M3 · Folie 209: Beschriftung „Grenzerlös“ verschoben, Preisniveaus nicht verbunden (MDX:102).**
Die Quelle druckt „Grenzerlös“ **im** Diagramm, oberhalb der Mengenachse nahe x*. Im Nachbau steht es unter der Achse und wirkt wie eine Achsenbeschriftung. Außerdem fehlen die gepunkteten Verbindungen von den drei Preisniveaus zu ihren Erklärungen. Die Zuordnung hängt dadurch allein an der Farbe, und die vierte Fläche ist von der orangen kaum zu unterscheiden.

*Vorschlag:* Text auf etwa x = 335, y = 385 setzen. Drei gepunktete Linien von den Niveaus y = 195,8, 216,8 und 233 zu den Textblöcken ergänzen. „Weitere Schritte: dto., dto.“ als „3. und 4. Fläche: dto.“ ausweisen.

**M4 · Irreführende Pfeile in zwei Diagrammen.**
- Folie 219 (MDX:201): Der Pfeil „Reaktionsfunktion UN 1“ endet bei (444,8; 122,4), wo sich beide Geraden treffen. Er könnte auch UN 2 meinen. *Vorschlag:* Ziel auf die Geradenmitte setzen, etwa `x2: 340, y2: 169`.
- Folie 223 (MDX:260): Ein roter Pfeil läuft quer durch das Diagramm und kreuzt die Reaktionsfunktion von UN 2. Er beginnt zwischen den Texten zu Preis und Subventionsbedarf, sodass beide Aussagen verschwimmen. Die Quelle trennt sie: Blau zeigt auf den abgesenkten Preis, Rot auf die Spanne. *Vorschlag:* Den langen Pfeil entfernen. „In dieser Höhe muss subventioniert werden“ rot in die freie Fläche links oben (etwa x = 145, y = 200) mit kurzem Pfeil zur Spanne setzen und „Quersubventionierter Preis“ blau links an den unteren Abschnitt.

**M5 · Großschreibung der Formeltitel verfälscht Symbole (MDX:154, 164, 203, 212).**
`Formula` stellt Titel in Großbuchstaben dar. Aus „Δa und Δγ“ wird „ΔA UND ΔΓ“, aus „x₂ in x₁“ wird „X₂ IN X₁“ und aus „Nach p₁“ wird „NACH P₁“. Besonders ungünstig: „A“ bezeichnet in den Diagrammen daneben den Achsenabschnitt, nicht den Parameter a.

*Vorschlag (ohne Eingriff in die zentrale Komponente):* Symbole aus den Titeln nehmen, zum Beispiel „Vertikale Veränderung · Folie 219“, „Kombinierte Veränderung · Folie 220“, „Zweite Menge in erste einsetzen · Folie 215“, „Ableiten und nullsetzen · (6.4)“.

**M6 · Diagramme auf dem Handy schwer lesbar (alle neun, `width`/`minWidth` 850).**
Bei 390 px sind nur 306 von 882 px sichtbar. Achsen und Kurvenanfang liegen links, sämtliche Legenden rechts; beides ist nie gleichzeitig zu sehen. Das ist kein Seitenüberlauf und im Bericht offengelegt, erschwert aber das Lernen.

*Vorschlag:* Mit den direkten Beschriftungen aus M2 entfällt der Großteil der rechten Textspalte. Danach `width` und `minWidth` auf etwa 560 senken. Hinweise wie „Preisreaktionen: Formeln unten.“ und „Die drei Quellhinweise stehen vollständig unter der Grafik.“ (MDX:179) ersatzlos streichen.

**M7 · Quiz: richtige Antwort ist an der Länge erkennbar (Q:423–480).**
Bei allen vier neuen Fragen ist die richtige Option die längste (113, 128, 91 und 107 Zeichen). Im ganzen Modul gilt das für 22 von 32 Fragen. Fachlich sind alle vier Lösungen und Erklärungen richtig und quellengestützt.

*Vorschlag:*
- q1, richtige Option kürzen: „Trotz Oligopol führt der Preiskampf zu Preis gleich Grenzkosten und null Überschussgewinn.“
- q2 kürzen: „Weil der Konkurrent die Differenz erstattet und am Ende beide weniger verdienen.“
- q3 und q4: je einen falschen, aber plausiblen Distraktor auf ähnliche Länge bringen. Für q4 etwa: „Der niedrige Preis steigert die Menge so stark, dass die Linie selbst ihre Grenzkosten deckt.“

### Niedrig

- **N1 · Pfeilformel fehlt (Folie 216, MDX:167).** Die Formel mit γ↓ wird nur beschrieben. *Vorschlag:* Vor dem Callout ergänzen: `<Formula title="Wirkung der Differenzierung · Folie 216" expr="p_1=\frac{(1-\gamma\downarrow)a+GK}{2}+\frac{\gamma\downarrow p_2}{2}\downarrow" />`.
- **N2 · Kartellaussage abgeschwächt (Folie 211, MDX:130).** Die Folie sagt, die Ergebnisse **sind** denen eines Kartells gleich; das MDX schreibt „können … gleichen“. *Vorschlag:* „Ohne Absprache sind die Ergebnisse laut Skript denen eines Kartells gleich.“ Das „kann“ beim Stoppen des Preiskampfs ist korrekt.
- **N3 · Skriptbegriffe fehlen (Folie 204, MDX:60–61).** Die Folie nennt „Minimalpreis“ und „Maximalpreis“; die Karten heißen „Untergrenze“ und „Obergrenze“. *Vorschlag:* „1 · Minimalpreis = Grenzkosten“ und „2 · Maximalpreis = Monopolpreis“.
- **N4 · Unbenannter Quellwiderspruch auf Folie 223 (MDX:262).** Die Diagonale von UN 1 reicht bis unter GK, die Beschriftung gilt aber nur für GK ≤ p₂ ≤ pᴹ. *Vorschlag:* Im Merksatz einen Satz ergänzen. Außerdem steht an der p₁-Achse nur „GK₁“, nicht „GK₁ = GK₂“.
- **N5 · Schreibweise des Monopolpreises (z. B. MDX:65).** Die Quelle druckt p_M und x_M tiefgestellt, das MDX setzt pᴹ und xᴹ. Im Modul ist das bereits uneinheitlich: Teil 5 nutzt `p_M`, Teil 7 pᴹ. *Vorschlag:* Einen Halbsatz in die Legende oder in den Formeln `p_M`.
- **N6 · Gedrängte Brüche (MDX:11, 165, 181, 203, 212).** Zähler und Nenner benachbarter Zeilen berühren sich fast. *Vorschlag:* Zeilenumbrüche als `\\[6pt]` setzen.
- **N7 · Schwach lesbare Etiketten (MDX:139).** „VERTIKAL“ und „HORIZONTAL“ sind kaum zu erkennen, weil `CompareCard` ohne `accent` die Rahmenfarbe für Text verwendet. *Vorschlag:* Beiden Einträgen `accent:'accent'` beziehungsweise `accent:'purple'` geben. Die Ursache in der zentralen Komponente separat behandeln.
- **N8 · Alte Winkelmarken fehlen (Folien 219/220, MDX:201 und 210).** Die Quelle zeigt blassgrau die bisherigen Winkel γ/2. *Vorschlag:* In `muted` ergänzen; auf Folie 220 ist so erkennbar, dass sich der Winkel ändert.

## Bewertung nach Auftragspunkten

1. **Quellentreue und Vollständigkeit: gut, mit H1 und H2.** Keine erfundenen Zahlen oder Aussagen. Eigene Ergänzungen (Fixkosten, gekürzte Gleichgewichtsform, γ = 0 als unabhängige Produkte) sind fachlich richtig und überwiegend gekennzeichnet.
2. **Abbildungstreue: Typ und Geometrie stimmen, Annotationen nicht vollständig.** Kurven, Achsen, Schnittpunkte und Flächen entsprechen der Quelle. Es fehlen Bezugslinien und Zuordnungspfeile (M1 bis M4, N8).
3. **Architekturvertrag: erfüllt.** IDs, Registrierung, `docs/IOEK_SOURCE_MAP.md`, `CONTENT_INDEX.md` und `TASK_LOG.md` sind konsistent. `exams.js` ist mit Begründung leer.
4. **Design und Mobil: Tokens eingehalten.** Keine festen Farben, kein Inline-SVG, keine neuen Komponenten. Schwächen: M5, M6, N6, N7.
5. **Quiz: fachlich richtig, didaktisch nachzubessern (M7).** Nicht abgefragt werden Gleichgewichtspreis und Grafiken; eine fünfte Frage zu γ gegen 1 und γ = 0 wäre sinnvoll.
6. **Ehrlichkeit des Berichts: im Wesentlichen belastbar.** Strukturwerte, Lint und Build sind reproduzierbar, und die fehlende unabhängige Prüfung ist offen benannt. Drei Einschränkungen:
   - Die Aufzählung der Quellauffälligkeiten ist unvollständig (H1, H2). Die Build-Notes behaupten einen Abgleich aller Formelblöcke.
   - „Produktionsbrowser“ ist durch die Nachweise nicht belegt: `verification.json` und `supplement.json` enthalten Meldungen des Vite-Entwicklungsservers („hot updated“). Möglich ist ein Rest aus einer früheren Sitzung desselben Tabs. Mein eigener Lauf gegen den Produktionsbuild bestätigt das Ergebnis für Überlauf, KaTeX und Konsole.
   - Die Aussage, alle neun Diagramme seien neben der Quelle geprüft, ist durch Bilder belegt; die Abweichungen M1 bis M4 wurden dabei aber nicht berichtet.

## Empfohlene Reihenfolge

1. H1 und H2 samt Build-Notes und Bericht korrigieren.
2. M1 bis M4 in einem Durchgang an den Diagrammen umsetzen, danach M6.
3. M5 und M7 (kleine Textänderungen).
4. N1 bis N8 nach Aufwand.
5. Anschließend alle neun Diagramme erneut neben den Folien prüfen, 1440 px hell und 390 px dunkel, sowie Lint und Build wiederholen.
