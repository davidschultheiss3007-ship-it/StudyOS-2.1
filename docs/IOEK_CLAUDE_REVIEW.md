# Review: Gesamtansicht Industrieökonomik

Stand 01.01.2027, geprüft am uncommitteten Arbeitsbaum. Nur gelesen, kein Code geändert.

**Urteil:** Kein hoher Befund. Alle neun Teile sind vollständig, in richtiger Reihenfolge und importiert statt kopiert. Zwei mittlere Befunde sollten vor dem Commit behoben werden.

## Befunde

### Hoch

Keine.

### Mittel

**M1 · „Kapitel N“ widerspricht der Kapitelzählung des Skripts.**
`src/modules/semester-5/industrieoekonomik/topics/00-ioek-gesamtansicht.mdx:26` (ebenso 36, 46 … 106), Ursache `src/components/learning/visuals/ChapterDivider.jsx:8`.
Der Trenner schreibt fest „Kapitel“. Das Modul zählt aber Teile, und das Skript hat eigene Kapitelnummern. Unter „KAPITEL 6“ steht direkt „Teil 6 führt Kapitel 9 · Oligopole … fort“. Teil 8 behandelt Kapitel 12, Teil 9 die Kapitel 13 und 14.
Fix: `ChapterDivider` bekommt eine Prop `label = 'Kapitel'` und zeigt `{label} {number}`. In der IÖK-MDX an allen neun Stellen `label="Teil"` setzen. Andere Module bleiben durch den Standardwert gleich.

**M2 · Das Prüfskript übersieht falsche Rückblicke, Trenner und ausgelassene Teile.**
`tools/check-ioek-overview.mjs`, Mutationstest unten. Das Skript ist nicht tautologisch, prüft bei Rückblicken aber nur die Anzahl und bei Trennern nichts. Ein in `{/* … */}` auskommentierter Teil gilt weiter als eingebunden. Der aktuelle Inhalt ist korrekt, es geht um spätere Änderungen.
Fix: MDX-Kommentare vor der Auswertung entfernen. Dann je Abschnitt `ioek-gesamt-teil-N` prüfen: `number={N}`, `meta.sections[N-1].title`, `source` und `ChapterReview` verweisen auf die Meta-Datei desselben Teils wie der MDX-Import. Zusätzlich `sections[].title` gegen die Teiltitel vergleichen und für `keyTakeaways`, `examFocus` und `pitfalls` je Teil einen Eintrag verlangen.

### Niedrig

**N1 · Fehlender Scrollhinweis in Einzeltopics (Altbestand, nicht durch diesen Auftrag).**
`src/components/learning/visuals/ReadingWindow.jsx:29`. Bei 390 px sind in `ioek-teil-5`, Abschnitt `ioek-5-gleichgewicht`, zwei Formeln breiter als ihr Fenster (311/284 und 363/319 px), ohne „Seitlich scrollen“. In der Gesamtansicht erscheint der Hinweis richtig. In Teil 8 zeigt die Gesamtansicht ebenfalls einen Hinweis mehr (313/294 px). Vermutete Ursache: Die Messung läuft vor dem Laden der Schrift, und der ResizeObserver sieht wachsenden Inhalt in einem gleich breiten Block nicht.
Fix: nach `document.fonts.ready` erneut `measure()` aufrufen. Gemeinsame Datei, daher als eigener Auftrag.

**N2 · Fortschritt zählt die Gesamtansicht mit (bestehendes Muster).**
`src/pages/Module.jsx`, `totalTopics`/`doneCount`. Das Modul zeigt jetzt „0 / 10 Themen“. Wer alle neun Teile erledigt, steht bei 90 %. CFM und QM verhalten sich gleich.
Fix, falls gewünscht: `mod.overviewId` für alle Module aus der Zählung nehmen.

## Ergebnis je Prüfpunkt

1. **Inhalt:** Alle neun MDX-Dateien importiert und je einmal gerendert, Reihenfolge wie `module.js`. Die Einzeldateien sind gegenüber HEAD unverändert. Minuten 890 = 110+65+110+80+100+120+130+115+60. Quellen und Titel werden aus den Metadaten abgeleitet. Die drei Listen am Ende enthalten je den ersten Eintrag jedes Teils, die vollständigen Listen stehen in den neun Rückblicken.
2. **Registrierung:** Letztes Topic, `overviewId` stimmt, Knopf „Gesamtansicht“ vorhanden. „Lernen starten“ führt zu `ioek-teil-1`, auch wenn zuletzt die Gesamtansicht offen war.
3. **Kollisionen:** 362 DOM-IDs, keine doppelt. Keine toten `url(#…)`, `aria-labelledby`, `aria-describedby`, `aria-controls` oder `href="#…"`. Keine Mermaid-Diagramme auf der Seite. Nummerierung beginnt je Teil bei 01. Positionsanzeige stimmte an den Sprungzielen Teil 1, 6, 9 und `ioek-6-gefangenendilemma`. Zehn Rückblicke (neun Teile plus Gesamt). Kein Seitenüberlauf bei 1440 und 390 px.
4. **CSS-Leaks:** Jedes Element jedes Teils wurde einzeln und eingebettet verglichen (Tag, Klasse, Text, 22 berechnete Stile). Bei 1440 hell keine Abweichung in allen neun Teilen. Bei 390 dunkel sieben Teile ohne Abweichung. Teil 5 hat 14 und Teil 8 sieben zusätzliche Elemente, erklärt durch die Scrollhinweise aus N1. In diesen beiden Teilen verschiebt das den Positionsvergleich, dahinter ist er bei 390 nicht aussagekräftig.
5. **Gemeinsame Dateien:** `src/components`, `src/styles`, `src/app`, QM und CFM unverändert gegenüber HEAD. `src/pages/Topic.jsx` ist geändert, laut `TASK_LOG.md` durch die WR-Arbeit. Die Änderung erlaubt Sprünge zu eingebetteten Abschnitten und ist auf die Gesamtansicht begrenzt. Die IÖK-Ansicht braucht sie für Links wie `#ioek-6-gefangenendilemma`, beide Änderungen gehören also zusammen in den Commit. IÖK Teil 6, QM Kapitel 1 und CFM Kapitel 1 bei 1440 hell angesehen, unauffällig.

## Mutationstest des Prüfskripts

Fehler nur im Speicher eingebaut, keine Repo-Datei verändert.

| Eingebauter Fehler | Ergebnis |
| --- | --- |
| Zwei Teile in der MDX vertauscht | erkannt |
| Teil fehlt | erkannt |
| Doppelte MDX-ID | erkannt |
| Falsche Minuten | erkannt |
| `overviewId` fehlt | erkannt |
| Reihenfolge in `module.js` geändert | erkannt |
| Reihenfolge überall gleich geändert | erkannt |
| Teil auskommentiert | **nicht erkannt** |
| Rückblick von Teil 1 unter Teil 3 | **nicht erkannt** |
| Falscher Trennertitel | **nicht erkannt** |
| Falsche Trennerquelle | **nicht erkannt** |
| Falsche Trennernummer | **nicht erkannt** |
| Alle Abschnittstitel durch „x“ ersetzt | **nicht erkannt** |
| `keyTakeaways` nur aus Teil 1 | **nicht erkannt** |
| CSS-Import fehlt | **nicht erkannt** |

## Ausgaben der Prüfungen

```text
node tools/check-ioek-overview.mjs   Exit 0
  { result: 'PASS', parts: 9, anchors: 77, minutes: 890 }

node tools/check-semester-5.mjs      1. Lauf Exit 1
  AssertionError: wirtschaftsrecht · Navigation der Zusammenfassung
  actual: [ 'zf-k1' ], expected: [ 'zf-k1', 'zf-k2', 'zf-k3', 'zf-k4' ]
                                     spätere Läufe: Exit 0
  industrieoekonomik: 10 Topics, 77 Anker, 56 Übungen, 38 Fragen

node tools/check-cfm-module.mjs      Exit 0   PASS, 16 Topics, 109 Abschnitte
node tools/check-qm-overview.mjs     Exit 0   PASS, 7 Kapitel, 1 Gesamtansicht
npm run lint                         Exit 0   0 Fehler, 3 Warnungen
  (Surface3DImpl.jsx:58, visuals/index.jsx:47, Button.jsx:34, alle außerhalb der Änderung)
npm run build                        Exit 0   built in 48.80s, Asset-Prüfung bestanden
git diff --check                     Exit 0   nur Hinweise zu LF/CRLF
```

Der erste Fehllauf lag an der parallel laufenden WR-Zusammenfassung, nicht an IÖK. Der Build stammt von einem Zwischenstand dieser WR-Arbeit.

## Nicht geprüft

- Keine inhaltliche Prüfung gegen die PDFs.
- Mit den Augen nur die Anfänge von Teil 1, 6 und 9, das Gefangenendilemma und bei 1440 der Rückblick zu Teil 6. Die übrigen Teile nur automatisch.
- Screenshots bei 1440 × 700, weil der Browser bei 1000 px Höhe kein Bild lieferte. Die Messungen liefen bei 1440 × 1000.
- 1440 dunkel, 390 hell, Druckansicht, Tastaturbedienung und die Interaktionen in den Grafiken.
- QM- und CFM-Topics nicht bei 390 px. Kein Bildvergleich mit einem HEAD-Build, der Beleg ist der leere Diff.

Der Vorschauserver auf Port 5193 und beide Browser-Tabs sind geschlossen.
