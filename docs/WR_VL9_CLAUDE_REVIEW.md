# Wirtschaftsrecht · Vorlesung 9 · Unabhängiges Review (Claude)

Stand: 11.12.2026. Gegenstand: uncommittete Codex-Arbeit zu VL 9 „Verein, AG und SE“. Maßstab: `Vorlesung_Nr_9_Folien_Verein_AG_und_SE_HDBW.pdf` (58 Folien), `AGENTS.md`, `CLAUDE.md`, `DESIGN.md`, `docs/TOPIC_BUILD_SPEC.md`. Am Code wurde nichts geändert.

## Urteil: PASS mit Auflagen

Der Stoff ist vollständig und mit einer Ausnahme (H2) textgetreu übernommen. Architektur, Token-Disziplin, Punktesummen und technische Prüfungen stimmen. Vor der Abnahme sind drei Punkte zu beheben:

1. Die 13 Fall-Lösungen sind unlesbar aneinandergereihte Tabellenzellen (H1).
2. Eine zusammengezogene Vergleichszeile verfälscht die Aussage zur monistischen SE (H2).
3. Zwei Aussagen der Folien entsprechen nicht dem heutigen Gesetzestext und sind nicht markiert (H3).

Dazu kommen Lücken im Quiz und ein Widerspruch in den Klausurhinweisen (M1, M2).

`T` = `src/modules/semester-5/wirtschaftsrecht/topics/10-wr-verein-ag-und-se.mdx`

## Befunde: hoch

### H1 · Alle 13 Fall-Lösungen sind Tabellen-Rohtext ohne Satzbau

**Wo:** `T`, jeweils der `<p>`-Block im `<Exercise>` ab Zeile 105, 194, 290, 394, 486, 583, 671, 767, 864, 958, 1058, 1157, 1250.

**Beispiel (Station 2, gerendert):** „Vertretungsmacht Leas allein vertretungsberechtigt, aber Satzungsgrenze 2.000 € (§ 26 Abs. 1 S. 3) überschritten Wirkung gegen Technikhandel Beschränkung im Vereinsregister eingetragen (§§ 70, 68) wirkt Kaufvertrag schwebend unwirksam …“

Prüfungspunkt, Subsumtion und Ergebnis laufen ohne Trennzeichen ineinander. Frage A und Frage B werden nicht zugeordnet. Derselbe Inhalt steht weiter unten als saubere Tabelle. Wer die Lösung aufklappt, bekommt also die schlechtere Dublette.

**Einordnung:** VL 1–6 beantworten die Fälle ausformuliert mit „A: … B: …“. Das Muster von VL 9 stammt aus VL 7 und VL 8, dort besteht derselbe Mangel bereits. Textuelle Deckungsproben erkennen ihn nicht, weil alle Wörter vorhanden sind.

**Änderung:** Jeden dieser Blöcke durch zwei Absätze A/B ersetzen. Fertige Texte stehen im Anhang. Außerdem im `question`-Prop Frage A und B trennen; sie laufen derzeit in einer Zeile zusammen. `question` akzeptiert einen Node, und `Exercise.jsx` stylt `p + p` bereits:

```mdx
question={<><p>Frage A: …</p><p>Frage B: …</p></>}
```

### H2 · Folie 56: Zeilenverschmelzung verfälscht das monistische System

**Wo:** `T:1308`

- **Folie (zwei Zeilen):** „Verwaltungsrat leitet und überwacht“ / „geschäftsführende Direktoren führen aus – weisungsgebunden“
- **Umsetzung (ein Punkt):** „Verwaltungsrat leitet und überwacht geschäftsführende Direktoren führen aus – weisungsgebunden“

Das liest sich, als überwache der Verwaltungsrat die Direktoren, danach bricht der Satz. Links ist ebenfalls zusammengezogen: „… bestellt und überwacht wie die deutsche AG“.

**Änderung:**

```js
{ title: "Dualistisches System (Art. 39, 40)",
  points: ["Vorstand leitet – Aufsichtsrat bestellt und überwacht", "wie die deutsche AG"] },
{ title: "Monistisches System (Art. 43; §§ 20 ff. SEAG)",
  points: ["Verwaltungsrat leitet und überwacht", "geschäftsführende Direktoren führen aus – weisungsgebunden"] }
```

### H3 · Zwei Folienaussagen weichen vom geltenden Gesetzestext ab, ohne Hinweis

Das sind Fehler der Quelle, nicht von Codex. Spec §2.0 verlangt aber, Quellfehler sichtbar zu markieren. Abgeglichen mit gesetze-im-internet.de am 11.12.2026:

| Folie | Wo | Folie sagt | Geltendes Gesetz |
| --- | --- | --- | --- |
| 11 | `T:239` | § 31a BGB: unentgeltlich „oder bis 840 € im Jahr“ | Vergütung bis **3.300 €** jährlich (§ 31a Abs. 1 S. 1) |
| 15 | `T:321` | § 33 BGB: Abwesende stimmen „schriftlich“ zu | Zustimmung in **Textform** (§ 33 Abs. 1 S. 2 Hs. 2) |

**Änderung:** Folientext stehen lassen und direkt unter der jeweiligen Normkarte ergänzen:

```mdx
<Callout type="warn" title="Abweichung vom geltenden Recht">Die Folie nennt 840 €. § 31a Abs. 1 Satz 1 BGB nennt inzwischen 3.300 € jährlich (gesetze-im-internet.de, Abruf 11.12.2026). Für die Klausur mit dem Dozenten klären.</Callout>
```

Für Folie 15 entsprechend mit „Textform“. Das Ergebnis der Fälle 2 und 3 ändert sich nicht: Felix ist unentgeltlich tätig, und die Zustimmung aller 30 Mitglieder fehlt in jeder Form.

Weniger wichtig, gleiche Art: § 67 Abs. 1 AktG verlangt zusätzlich eine elektronische Adresse (Folie 23, `T:517`); die Folie gibt nur eine Auswahl wieder. Die übrigen Normen wurden nur stichprobenartig geprüft (§§ 84, 121, 148 AktG, § 32 BGB, § 40 SEAG, § 35 SEBG: keine Abweichung gefunden). Eine vollständige Rechtsstandsprüfung ist das nicht.

## Befunde: mittel

### M1 · Drei von 13 Stationen kommen in keiner Übung vor

**Wo:** `questions.js:1263–1412`, `exams.js:180` und `:374`

Die zehn Quizfragen decken die Stationen 1, 2, 4, 5, 7, 8, 10, 11, 12 und 13 ab. Die Klausuraufgaben decken 7/8 und 12/13 ab. Damit fehlen **Station 3** (Zweckänderung, Ausschluss), **Station 6** (Gesamtvertretung, Weisung, Abberufung) und **Station 9** (Holzmüller/Gelatine, Einberufungsmängel). Alle drei stehen im `examFocus` des Topics. VL 6–8 haben je zwölf Fragen.

**Änderung:** Drei Fragen ergänzen, `wr9-q11` bis `wr9-q13`:

1. **Station 3 (Folien 14–17):** „16 von 20 Anwesenden stimmen bei 30 Mitgliedern für einen neuen Vereinszweck. Wirksam?“ Richtig: Nein, nötig ist die Zustimmung aller Mitglieder (§ 33 Abs. 1 S. 2 BGB), zudem war der Gegenstand nicht bestimmt angekündigt. Distraktor: „Ja, 80 % übersteigen drei Viertel.“
2. **Station 6 (Folien 26–29):** „Der Aufsichtsrat widerruft Annas Bestellung wegen strategischer Differenzen. Was gilt?“ Richtig: Kein wichtiger Grund, der Widerruf wirkt aber bis zur rechtskräftigen Feststellung des Gegenteils (§ 84 Abs. 4 AktG). Distraktor: „Jederzeit frei widerruflich wie beim GmbH-Geschäftsführer.“
3. **Station 9 (Folien 38–41):** „Einladung per E-Mail ohne Satzungsregel, 14 Tage vorher. Folgen?“ Richtig: Formfehler führt zur Nichtigkeit (§ 241 Nr. 1), Fristfehler zur Anfechtbarkeit. Distraktor: Zuordnung vertauscht.

Danach die Gesamtzahl 94 → 97 in `WR_QA.md`, Baubericht und `TASK_LOG.md` nachführen.

### M2 · Klausurhinweis und Quellenlage widersprechen sich

**Wo:** `exams.js:27`, `:222`, `:380`

Beide Klausuren sagen: „Nutze zum Training die bereitgestellten Gesetzestexte“. Für Aufgabe 9 fehlen diese Texte fast vollständig. Für Klausur A liegt nur § 93 AktG vor, für Klausur B nichts. Der einzige Hinweis steht bei Klausur B am Ende der **Musterlösung**, also zu spät und an der falschen Stelle. Klausur A enthält keinen.

**Änderung:** In beiden `instructions` ergänzen: „Für Aufgabe 9 (Verein, AG, SE) enthält die Gesetzessammlung nur einzelne Normen; arbeite dort mit den Normschemata aus Vorlesung 9.“ In `exams.js:380` den letzten Satz „Vollständige SE-Normtexte fehlen …“ streichen.

### M3 · Schemata passen nicht einmal auf den Desktop; Zeilenumbrüche der Kästen fehlen

**Wo:** `T:162, 452, 543, 1018, 1115, 1216`

Gemessen im Build: Alle sechs Schemata sind breiter als ihr Bereich. Bei 1440 px sind 1004 px sichtbar, nötig sind 1125–1648 px. Folie 20 ist am breitesten. Bei Folie 48 sind dadurch der Beschluss halb und die Dividende gar nicht sichtbar. Bei 390 px ist etwa ein Kasten sichtbar (274 px). Einen sichtbaren Scrollhinweis gibt es nicht.

Beim Zusammenziehen der Kastenzeilen gingen außerdem Sinngrenzen verloren: „Satzung Zweck, Name, Sitz (§ 57)“, „Vorstand meldet an beglaubigt“, „Übernahme der Aktien errichtet (§ 29)“. VL 8 verwendet bereits `<br/>`.

**Änderung:** Umbrüche wie auf der Folie setzen. Das macht die Kästen zugleich schmaler:

```text
N0["Satzung<br/>Zweck, Name, Sitz (§ 57)"]
N2["Vorstand meldet an<br/>beglaubigt (§§ 59, 77)"]
N1["Übernahme der Aktien<br/>errichtet (§ 29)"]
N0["Jahresüberschuss<br/>1.000.000 €"]
N4["Dividende<br/>z. B. 200.000 €"]
```

Danach neu messen. Was bei 1440 px weiter übersteht, auf `flowchart TB` umstellen, wie in VL 1–3 üblich. Reihenfolge und Pfeile bleiben gleich, und das Schema ist dann auch mobil ohne Querscrollen lesbar.

### M4 · Zwischenüberschriften als „Ergänzung der Folie“ ausgegeben

**Wo:** `T:252, 256, 348, 352, 924`

„Der Drucker:“, „Das Kabel:“, „Zweckänderung:“, „Ausschluss Bernds:“ und „Einberufung:“ sind auf den Folien 12, 16 und 40 Gruppentitel der Tabellen. Im Topic stehen sie als eigene blaue Info-Boxen mit dem Titel „Ergänzung der Folie“ und fast leerem Inhalt.

**Änderung:** Die fünf Callouts löschen und den Titel in die `caption` der folgenden Tabelle übernehmen, z. B. `caption="Der Drucker · Folie 12"`.

## Befunde: niedrig

- **N1 · Listen aufgelöst.** Die Stichpunkte der 13 Sachverhalte sind als nackte Absätze ohne Aufzählung gesetzt (`T`, Cards „Sachverhalt aus dem Skript“). VL 8 nutzt Listen. Deutlich schlimmer bei Folie 58 (`T:1330`): Fünf Punkte stehen mit eingestreuten „–“ in einem Absatz. Ebenso Folie 1 (`T:7`): Titel, Leitfrage und „Annas Weg“ in einer Wurst. → Markdown-Listen; Folie 1 in „Leitfrage“ und „Annas Weg“ trennen.
- **N2 · Titel der Lösungsfolien fehlen.** 13-mal steht nur „Musterlösung“. VL 8 führt den Folientitel mit. → z. B. `#### Station 2 · Vertretung und Haftung im Verein · Musterlösung`.
- **N3 · Ungenauer Distraktor.** `questions.js:1406`: „Die Geschäftsführer sind stets weisungsfrei.“ Die SE hat geschäftsführende Direktoren. → „Die geschäftsführenden Direktoren sind weisungsfrei.“
- **N4 · Antwortmuster vorhersagbar.** Die richtige Position läuft im ganzen Modul 0, 1, 2, 3, 0, 1 …, und der Quiz-Code mischt nicht. In VL 9 ist die richtige Antwort zudem in 7 von 10 Fragen die längste. VL 1–8 haben dasselbe Problem. → Positionen unregelmäßig verteilen und Distraktoren angleichen.
- **N5 · Formatierung.** Die neuen Objekte in `questions.js:1263–1412` sind nicht wie der Bestand eingerückt. → zwei Leerzeichen ergänzen.
- **N6 · Prüfskript verspricht zu viel.** `tools/check-wr-module.mjs` meldet „inventory includes every source page“, sucht aber nur die Zeichenfolge `| 58 |`. → Über 1 bis 58 iterieren. Sinnvoll wäre zusätzlich: In jedem `<Exercise>` von VL 9 müssen „A:“ und „B:“ vorkommen. Das hätte H1 gefunden.
- **N7 · Inventar zu pauschal.** `WR_INVENTORY_9.md` nennt für alle 13 Lösungsfolien „DataTable, Diagram, CompareCard“. Tatsächlich haben die Folien 12, 16, 28, 36 und 40 nur Tabellen, 32 und 56 Vergleich plus Tabelle, 8, 20, 24, 44, 48 und 52 Schema plus Tabelle. → Je Folie die tatsächliche Umsetzung eintragen.
- **N8 · Seitenlänge.** 39 Normkarten stehen einzeln in voller Breite; das Topic ist am Desktop rund 41.000 px hoch. Die Folien zeigen die Merkmale nebeneinander. → Optional die drei Normkarten je Station in `<Columns count={3}>` setzen. Auch das ist ein Erbe aus VL 7/8.

## Bewertung nach Auftragspunkten

**1. Quellentreue: gut.** Alle 58 Folien sind abgedeckt. Ich habe den Text aller Folien maschinell gegen das MDX verglichen; es fehlen nur Folientitel und Untertitel. Als Bild gegen die Umsetzung geprüft: 1, 5, 7, 8, 12, 15, 16, 19, 20, 24, 27, 28, 32, 35, 36, 39, 40, 44, 47, 48, 52, 55, 56, 58. Beträge, Fristen, Quoten und Paragrafen stimmen mit den Folien überein. Erfundene Aussagen habe ich nicht gefunden. Die einzige Sinnverfälschung ist H2. Folie 58 bleibt korrekt reiner Ausblick.

**2. Abbildungstreue: erfüllt, mit Darstellungsmängeln.** Keine Ausschnitte. Sechs Ketten als gerichtete Schemata, 17 Tabellen und zwei Vergleiche mit gleicher Reihenfolge und gleichen Werten. Die Normschemata sind als Karten mit Merkmalen und Rechtsfolge vertretbar umgesetzt. Mängel: H2, M3, M4.

**3. Architekturvertrag: erfüllt.** `meta.id`, Dateiname und `module.js` stimmen überein, die acht Section-IDs passen exakt. Die Gesamtansicht bindet alle zehn Inhalte ein. `build-wr-overview.mjs` erzeugt in einer Kopie exakt den vorliegenden Stand. Dateinummer 10 für VL 9 ist begründet, da 09 das Nachschlagewerk ist.

**4. Design: erfüllt.** Keine hartcodierten Farben, keine Topic-spezifische UI, keine Änderungen an Komponenten oder Styles. Kein Seitenüberlauf bei 1440 und 390 px, keine Konsolenfehler. Die mobile Lesbarkeit leidet unter H1 und M3.

**5. Quiz und Klausuren: inhaltlich richtig, Abdeckung lückenhaft.** Alle zehn Lösungen und beide Klausurlösungen stimmen mit den Folien überein. Beide Klausuren ergeben 90 Punkte, die Teilpunkte der neuen Aufgaben je 10. 135 Minuten setzen das Verhältnis von 1,5 Minuten je Punkt aus VL 1–8 fort. Offen: M1, M2, N3, N4.

**6. Ehrlichkeit der Berichte: überwiegend gut.**

| Angabe | Eigene Prüfung |
| --- | --- |
| `npm run check:wirtschaftsrecht` PASS, 11 Topics, 94 Fragen | bestätigt |
| `npm run lint` 0 Fehler, 4 Bestandswarnungen | bestätigt, alle vier außerhalb des Scopes |
| `npm run build` PASS, keine PDFs in dist | bestätigt, Chunk-Hinweise wie berichtet |
| Quellencheck: 489 Seiten, 108 Stationen, 346 Normen | bestätigt |
| 8 Sections, 6 Diagramme, 17 Tabellen, kein Overflow | im eigenen Browserlauf bestätigt |
| 39 Normblöcke, 13 Exercises, 9 Aufgaben/90 P. | bestätigt |
| „94/94 Quizantworten korrekt und gespeichert“ | Zahl belegt (`flow/report.json`), aber **missverständlich** |
| Quellenlücken (§ 31 BGB, §§ 93, 241, 243 AktG vorhanden) | bestätigt |
| „Kein offener inhaltlicher Auslassungsbefund“ | vertretbar; H1 und H2 hat der Audit aber übersehen |

Zu 94/94: `check-wr-browser.mjs` klickt die in `questions.js` hinterlegten Lösungen an. Belegt ist damit, dass Quiz und Speicherung funktionieren, nicht dass die Antworten fachlich stimmen. → Im Baubericht (Zeile 42), in `WR_QA.md:9` und in `TASK_LOG.md:21` umformulieren: „94/94 Fragen mit hinterlegtem Antwortschlüssel durchlaufen und gespeichert (Funktionstest, keine fachliche Prüfung)“.

Positiv: Der Bericht benennt offen, dass alle Rollen vom selben Worker stammen und keine externe Rechtsstandsprüfung erfolgte.

Den vollständigen Trainingsdurchlauf (94 Fragen im Browser) habe ich nicht wiederholt, sondern Skript und Rohbericht geprüft.

## Empfohlene Reihenfolge

1. H1, H2, H3 sowie M4 in `T`.
2. M3 in `T`, danach bei 1440 und 390 px neu messen.
3. M1, M2, N3, N5 in `questions.js` und `exams.js`.
4. N6, N7 und die 94/94-Formulierung.
5. Als eigener Auftrag: H1 auch in VL 7 und VL 8 (26 Fälle) sowie N4 im ganzen Modul.

## Anhang · Lösungstexte für H1

Nur aus den Folien 8–56 formuliert. Je Station zwei Absätze `<p>` im `<Exercise>`.

**Station 1 (Folie 8)**
A: Die Gründer einigen sich auf eine Satzung mit Zweck, Name und Sitz (§ 57 BGB) und wählen einen Vorstand; das ist formfrei und braucht kein Kapital. Es müssen sieben Mitglieder sein (§ 56). Der Vorstand meldet den Verein öffentlich beglaubigt an (§§ 59, 77). Mit der Eintragung wird er als e. V. juristische Person; den Gläubigern haftet nur das Vereinsvermögen (§§ 21, 65).
B: Nein. Der Laptopverkauf ist zwar planmäßig, entgeltlich und am Markt. Hauptzweck ist aber die Jugendbildung, der Verkauf dient ihr und ist untergeordnet (Nebenzweckprivileg). Gemeinnützigkeit ist ein Indiz (BGH II ZB 7/16).

**Station 2 (Folie 12)**
A: Nein. Lea ist zwar allein vertretungsberechtigt, hat aber die Satzungsgrenze von 2.000 € überschritten (§ 26 Abs. 1 S. 3 BGB). Die Grenze ist im Vereinsregister eingetragen und wirkt deshalb gegen die Technikhandel GmbH (§§ 70, 68). Der Kaufvertrag ist schwebend unwirksam (§ 177), solange die Mitgliederversammlung ihn nicht genehmigt.
B: Beide. Der Verein haftet, weil Felix als Vorstand in Ausführung seiner Verrichtungen handelte (§ 31). Felix haftet aus § 823 Abs. 1; § 31a schützt ihn nicht gegenüber Dritten. Im Innenverhältnis muss der Verein ihn bei einfacher Fahrlässigkeit freistellen (§ 31a Abs. 2).

**Station 3 (Folie 16)**
A: Nein. „Satzungsänderung“ ohne Angabe des Inhalts bezeichnet den Gegenstand nicht bestimmt genug (§ 32 Abs. 1 S. 2 BGB). Außerdem genügen 16 von 20 Stimmen (80 %) nicht, weil alle 30 Mitglieder zustimmen müssen (§ 33 Abs. 1 S. 2). Eine Satzungsänderung wirkt zudem erst mit Eintragung (§ 71).
B: Nein. Zuständig war nach der Satzung der Vorstand, nicht die Versammlung. Der Ausschluss lief unter „Verschiedenes“, Bernd war nicht eingeladen und wurde nicht angehört. Austreten könnte er jederzeit (§ 39).

**Station 4 (Folie 20)**
A: Notarielle Satzung (§ 23 AktG), Übernahme aller Aktien und damit Errichtung (§ 29), Bestellung von Aufsichtsrat und Vorstand (§ 30), Gründungsbericht und Prüfung (§§ 32, 33), Einzahlung von mindestens einem Viertel der Bareinlage und des ganzen Agios (§ 36a), Eintragung. Erst mit ihr entsteht die AG (§ 41). Grundkapital und Stückaktien sind zulässig (§§ 7, 8), Annas Viertel genügt vor der Anmeldung.
B: Beide Klauseln sind unzulässig. Der Vorstand ist weisungsfrei (§§ 76 Abs. 1, 119 Abs. 2) und wird vom Aufsichtsrat bestellt (§ 84 Abs. 1); davon darf die Satzung nicht abweichen (§ 23 Abs. 5). Möglich sind ein Entsendungsrecht in den Aufsichtsrat (§ 101 Abs. 2) und Zustimmungsvorbehalte (§ 111 Abs. 4 S. 2).

**Station 5 (Folie 24)**
A: Nein. Ohne Zustimmung gehen vinkulierte Namensaktien nicht über (§ 68 Abs. 2 AktG). Der Vorstand durfte sie verweigern, um eine Wettbewerberin fernzuhalten. Die AG behandelt weiter Bernd als Aktionär, weil er im Aktienregister steht (§ 67 Abs. 2). Der Kaufvertrag bleibt wirksam; Bernd schuldet Rückzahlung und Schadensersatz.
B: Nein. Aktionäre können nicht befreit werden und nicht aufrechnen (§ 66 Abs. 1). Nordlicht zahlt 112.500 €.

**Station 6 (Folie 28)**
A: Zunächst nicht. Schweigt die Satzung, vertreten die Vorstandsmitglieder gemeinschaftlich (§ 78 Abs. 2 S. 1 AktG). Der Vertrag ist schwebend unwirksam; Sophie Lang kann ihn genehmigen.
B: Der Weisung musste Anna nicht folgen: Der Vorstand leitet eigenverantwortlich (§ 76 Abs. 1), der Aufsichtsrat führt nicht (§ 111 Abs. 4 S. 1). Strategische Differenzen sind kein wichtiger Grund, die Abberufung ist unberechtigt (§ 84 Abs. 4). Sie wirkt trotzdem, bis das Gegenteil rechtskräftig festgestellt ist; Anna muss klagen.

**Station 7 (Folie 32)**
A: Nach außen ist der Kauf wirksam, weil die Vertretungsmacht unbeschränkbar ist (§ 82 Abs. 1 AktG). Intern handelte der Vorstand pflichtwidrig: Er missachtete den Zustimmungsvorbehalt und rief auch die Hauptversammlung nicht an (§§ 82 Abs. 2, 111 Abs. 4). Auch Marianne Weber handelte pflichtwidrig, weil sie den Verstoß kannte und schwieg (§§ 116, 93).
B: Nein, er ist schwebend unwirksam. Gegenüber Vorstandsmitgliedern vertritt der Aufsichtsrat die AG (§ 112); nur er kann durch Beschluss genehmigen (§ 108).

**Station 8 (Folie 36)**
A: Ja, als Gesamtschuldner auf 2 Mio. €. Sie missachteten den Zustimmungsvorbehalt; dafür gibt es kein Ermessen. Ohne Prüfung fehlte zudem eine angemessene Informationsgrundlage, die Business Judgment Rule schützt nicht (§ 93 Abs. 1 S. 2 AktG). Ihre Sorgfalt müssen sie selbst beweisen (§ 93 Abs. 2 S. 2).
B: Nein. Aussichtsreiche Ansprüche muss er verfolgen (ARAG/Garmenbeck), sonst haftet er selbst (§ 116). Die Entlastung ist kein Verzicht (§ 120 Abs. 2 S. 2); verzichten kann die AG erst nach drei Jahren (§ 93 Abs. 4 S. 3). Aktionäre können über §§ 147, 148 vorgehen.

**Station 9 (Folie 40)**
A: Nein. Ausgliedern ist zwar an sich Geschäftsführung (§ 119 Abs. 2 AktG). Bei 80 % des Vermögens verlagert sich der Einfluss der Aktionäre aber auf den Vorstand; nötig ist ein Beschluss der Hauptversammlung mit Dreiviertelmehrheit (Holzmüller, Gelatine). Nach außen bleibt die Vertretungsmacht unberührt (§ 82 Abs. 1), Aktionäre können auf Unterlassung klagen.
B: Nein. Die E-Mail ohne Satzungsregel verfehlt die Form (§ 121 Abs. 4); Beschlüsse sind nichtig (§ 241 Nr. 1). 14 statt 30 Tage verfehlen die Frist (§ 123 Abs. 1); das macht sie anfechtbar. Eine Heilung durch Vollversammlung scheidet aus, weil Tim Hofer fehlt (§ 121 Abs. 6).

**Station 10 (Folie 44)**
A: Nur teilweise. Kaufpreis und Prüfung der Studio Milano sind für die Entlastung erforderlich und schaden der AG nicht; hier besteht Auskunftspflicht (§ 131 Abs. 1, 3 AktG). Die Margen beim größten Kunden darf der Vorstand wegen erheblichen Nachteils verweigern (§ 131 Abs. 3 Nr. 1). Auskunft erzwingt Tim Hofer binnen zwei Wochen beim Landgericht (§ 132).
B: Ja. Annas Stimmen zählen bei ihrer eigenen Entlastung nicht (§ 136 Abs. 1). Tim Hofer ist erschienen und hat Widerspruch erklärt (§ 245 Nr. 1). Klagt er binnen eines Monats (§ 246), wird der Beschluss für nichtig erklärt (§ 248); sonst wird er bestandskräftig.

**Station 11 (Folie 48)**
A: Höchstens 500.000 €. Von 1 Mio. € Jahresüberschuss gehen 500.000 € in die Rücklagen (§ 58 Abs. 2 AktG); die Hauptversammlung beschließt nur über den Bilanzgewinn (§ 174). Die Beratungsvergütung ohne Leistung ist verbotene Einlagenrückgewähr (§ 57 Abs. 1, 3) und wäre zurückzugewähren (§ 62).
B: Nein. Der Vorstand kann das Kapital nicht allein erhöhen; nötig ist ein Beschluss der Hauptversammlung mit drei Vierteln des vertretenen Kapitals (§ 182). Der Ausschluss des Bezugsrechts verlangt Bericht und sachlichen Grund (§ 186 Abs. 3, 4; Kali + Salz). Wegen der Ausgabe unter Wert ist er anfechtbar.

**Station 12 (Folie 52)**
A: Nur die Verschmelzung. Privatpersonen können keine SE gründen (Art. 2 SE-VO). Für die Umwandlung müsste die Tochter in einem anderen Mitgliedstaat seit zwei Jahren bestehen, hier sind es 14 Monate. Zwei AG aus verschiedenen Mitgliedstaaten können dagegen ohne Wartefrist verschmelzen.
B: Der Reihe nach gelten die SE-Verordnung, die Satzung, soweit die Verordnung es zulässt, das SE-Ausführungsgesetz, Aktiengesetz und HGB des Sitzstaats und die Satzung nach Aktienrecht. Die Hauptverwaltung muss im Sitzstaat liegen (Art. 7); Sitz München mit Hauptverwaltung Wien ist unzulässig.

**Station 13 (Folie 56)**
A: Beides ist zulässig. Die Satzung kann das monistische System mit Verwaltungsrat wählen (Art. 38 SE-VO). Anna darf Vorsitzende und geschäftsführende Direktorin sein, solange die Mehrheit des Verwaltungsrats nicht geschäftsführend ist (§ 40 Abs. 1 S. 2 SEAG).
B: Nein. Das Drittelbeteiligungsgesetz gilt nicht für die SE; die Beteiligung wird verhandelt (§ 21 SEBG). Ohne Vereinbarung gilt der höchste Stand der Gründungsgesellschaften (§ 35 SEBG). Bisher gab es keine Mitbestimmung, also null Sitze. Ohne Beteiligungsverfahren wird die SE nicht eingetragen (Art. 12 Abs. 2 SE-VO).
