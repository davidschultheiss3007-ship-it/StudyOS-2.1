# CFM · Kapitel 5 · Bau- und Quellenprotokoll

Quelle: `sources/semester-5/Corporate Financial Management/2612015_ CorpFM - Vorlesung - Kapital 5.pdf`, 51 lokale Folien, V26-12-07. Vor dem MDX-Bau wurden alle 51 Seiten gerendert und als neun Kontaktbögen gesichtet; informative Abbildungen zusätzlich einzeln. Arbeitsdateien: `tmp/cfm-kap5/` (ignoriert). Zwei Topics: `cfm-kapitalstrukturpolitik` und `cfm-ausschuettungspolitik`. Kapitel 6 liegt nicht vor.

## Abbildungsinventar vor dem Bau

| Folie | Gegenstand | Behandlung |
| --- | --- | --- |
| 1–3 | Titel, Agenda, Kapiteltrenner | Text erhalten; Fotos/Logo D |
| 4–5 | Ziel und MM-Annahmen | Definition, Karten, vollständige Annahmen |
| 6 | Projektzahlungen, Tabelle 14.1 | A: Tabelle, beide gleich wahrscheinlichen Zustände |
| 7–9 | Kapitalwert, Barwert, Renditen | A: Formula; Quellenfragen als Exercise mit Quellenlösung |
| 10 | FK/EK-Zahlungen, Tabelle 14.3 | A: Tabelle und Exercise; unbekanntes E am Quellenort, Auflösung aus Folie 11 |
| 11–12 | Gesetz des einheitlichen Preises | Formel und Begründung |
| 13 | Renditetabelle 14.4 | A: vollständige Anfangswerte, Zahlungen und Renditen; WACC-Quellfehler kennzeichnen |
| 14 | Risiko/Rendite | Vergleich, alle Zustandsrenditen erhalten |
| 15 | MM-Kostenlinien | B: SchematicFigure, symbolische Achsen und drei Linien |
| 16–17 | Jet Sky Airlines und Lösungstabelle | A: Exercise, vollständige Tabelle, faire Emission |
| 18 | Pizza-Analogie, Porträts | Analogie sinngemäß erhalten, Porträts D |
| 19 | Macy’s 2014 mit/ohne Verschuldung | A: Tabelle mit allen fünf Zeilen und 35 % |
| 20 | Steuervorteilsgrenzen / historische Rechtsangaben | Karten; ausdrücklich Quellenstand, keine Aktualitätsbehauptung |
| 21 | Bundesbank-Branchenvergleich 2023 | A: zwei horizontale Balkendiagramme, Quellreihenfolge und Achsen, kalibrierte Rasterwerte; Definitionen und Gesamtlinien erhalten |
| 22–24 | Insolvenzkosten, Unternehmenswert, Optimum | Definitionen, Formel, Karten |
| 25 | Trade-off-Kurven mit zwei Optima | B: symbolisches Koordinatenschema einschließlich Steuergerade, Steuervorteilsverlust, drei Wertkurven, D*-Markierungen |
| 26 | Zwei Puzzles und Determinanten | Karten/Tabelle, alle Einflussrichtungen |
| 27 | Prinzipal/Agent mit Selbstinteressen | B: Diagramm, beide Nutzenmaximierungsschleifen, Beauftragung/Leistung, Informationsasymmetrie |
| 28 | Hidden Information | Definition und vollständige Informationslücken |
| 29 | Akerlof-Artikelabbildung | Bibliografische Angaben und DOI erhalten; Abbildung ist Illustration des Artikels, D |
| 30–33 | Lemons, Lösungen, Pecking Order | Ablauf, Definitionen und vollständige Annahmen |
| 34 | Stufenförmige Finanzierungskosten | B: symbolisches Achsenschema, drei Stufen und Kapazitätsgrenzen |
| 35–36 | Theorievergleich und Quintessenz | Vergleich und Merksatz |
| 37 | Kapiteltrenner | Titel erhalten, D |
| 38–39 | Cashflowverwendung / Pro und Contra | Strukturdiagramm, Vergleich |
| 40 | Historische Dividendenstudie 2022 | A: vollständige Tabelle (inkl. Summenzeile), Aussagen zeitlich zuordnen |
| 41–42 | Rückkaufrahmen und Varianten | Karten/Vergleich, historische Rechtsangaben als Skriptstand |
| 43 | Drei Ausschüttungstheorien | B: SchematicFigure mit originalen Achsenticks und drei Geraden; Linien sind Theorieillustrationen, keine empirischen Daten |
| 44–45 | Bird-in-Hand, Signalling, Homemade Dividends | Definitionen/Vergleich, MM-Voraussetzung erhalten |
| 46–47 | Positive und negative Wertbeiträge | vollständige Karten/Vergleich |
| 48–50 | Substitute, Signale, Prospect Theory, Glättung | Tabelle und Kausalkette |
| 51 | GM-Gewinn und Dividende 1985–2008 | A: zwei Linien, native Rasterspuren kalibriert; Achse −5 bis 3, abgeschnittene Verluste nicht extrapolieren; keine erfundenen Jahresbeobachtungen |

Alle wiederkehrenden Logos, Seitenkopfgestaltung, Dekofotos und Copyright-Fußzeilen werden ausgelassen; Quellenangaben bleiben erhalten. Keine Originaldiagramme werden als Bild gebündelt. Die strengere zentrale Spec hat Vorrang vor abweichenden älteren Rollenformulierungen zu Originalausschnitten.

## Pipeline: Quellenabgleich und Qualitätsprüfung

Die vier Rollen wurden beim Erstbau vom beauftragten Worker selbst nacheinander angewendet. Anschließend erfolgte der unabhängige Claude-Review `CFM_KAPITEL_5_CLAUDE_REVIEW.md`; dessen Auflagen sind im unten dokumentierten Korrekturdurchgang bearbeitet. Preserve-Map: vollständige Folienabdeckung 1–36 und 37–51, Originalrechenfälle und Tabellen, Quellenhinweise, alle MM-/Pecking-Order-Annahmen und Einflussrichtungen, alle Ausschüttungsargumente und Signalmechanismen. Metadaten/Anker und Registrierung sind konsistent.

Korrigierte Befunde im Fidelity-/Quality-Durchgang:

- Folie 13: Wortlaut „durchschnittliche Eigenkapitalkosten unverändert“ widerspricht der Tabelle (15 % → 25 %); WACC bleibt 15 %. Im Topic als Quellfehler markiert.
- Folie 20: zusammengefasste Angabe „Zins- und EBITDA-Vortrag 5 Jahre“ nicht als aktuelles differenziertes Steuerrecht ausgegeben; Quellenverkürzung markiert. Auch § 71 AktG und Rückkaufgrenzen werden als Skriptstand behandelt.
- Folie 40: Quellsummen 69.664 / 46.658 Mio. EUR erhalten, obwohl die sichtbaren Zeilen 69.662 / 46.657 ergeben. Warnhinweis nennt die Differenz; kein stilles Umrechnen.
- Folie 43: Die symbolischen Tickabstände sind nicht gleichmäßig; tatsächliche PDF-Vektorgeometrie übernommen. Keine aus der Zeichnung geschätzten Aktienkursprognosen.
- Visuelle Formelprüfung: doppelt escapte Befehle in JSX-Attributen auf JavaScript-String-Props umgestellt; KaTeX-Bilder erneut gesichtet. Ein reiner `.katex-error`-Check hätte diesen Darstellungsfehler nicht erkannt.
- GM-Raster: Rot-Antialiasing hatte die Dividenden-Erkennung gestört. Farbfilter plus horizontale Nachbarschaft entfernt diese Kontamination. Beide Linien erneut mit Original verglichen.
- Cashflow-Übersicht aus Textfolie 38 für Mobilgeräte als kompakter zentraler DecisionTree statt sehr breitem Mermaid-Baum. Quellabbildungen bleiben im ursprünglichen Typ; breite Quellschemata/Tabellen sind vollständig intern scrollbar.

## Reproduzierbare Rasterkalibrierung

Native Raster aus PDF, ohne Resampling: Bundesbank 919 × 609 px (Folie 21), GM 1199 × 608 px (Folie 51). Arbeitsprogramm `tmp/cfm-kap5/build.py`; Ergebniswerte in den MDX-Props, Kalibrierungsausgaben `bars.json` / `gm.json`.

- Bundesbank links: 0 bei x=267,5; 1 Prozentpunkt ≈ 56,5 px; 13 Balkenmitten y≈137 + 29,35·i. Gesamtlinie x≈333 → +1,16 Prozentpunkte. Rechts: 0 bei x=864; 2 Prozentpunkte ≈37 px; Gesamtlinie x≈803,5 → −3,27 Prozentpunkte. Enden durch Blauklassifikation, Vergleich mit gedruckten Tickpositionen −1/0/+1/+2/+3 und −14 bis +2. Ableseunsicherheit links ca. 0,1, rechts ca. 0,2 Prozentpunkte; Werte sind ausdrücklich rekonstruiert, keine gedruckten Einzelbeobachtungen.
- GM: x=293 entspricht 1985, Jahresabstand ca. 28,3 px; y=184 entspricht 0 Dollar, ca. 57,75 px pro Dollar. Gegenprobe: 1990 bei x≈435, 2000 bei x≈718, 2008 bei x≈944; +3 bei y≈11 und −5 bei y≈473. Die zunächst verwendeten roten Spaltenmediane waren an steilen Spitzen falsch und sind ersetzt: 68 Gewinn-Knickpunkte aus lokalen oberen/unteren Rasterkanten, um einen Pixel (halbe Strichstärke) korrigiert, linear verbunden. Der Legendenkasten bei x=304–579/y ab 440 bleibt von der Pixelsuche ausgeschlossen. Vier sichtbare Kurvenstücke enden am Quellrand bei −5; die unsichtbaren Verbindungen unterhalb der Achse werden nicht extrapoliert. Auch die sehr schmale letzte Spitze 2008 bleibt erhalten. Dividenden weiterhin über horizontale Nachbarpixel erkannt. Ableseunsicherheit rund ±0,05 Dollar/±0,04 Jahre; die Zeitwerte sind Bildpositionen, keine exakten Jahresdaten. Verfahren/Pixelknoten unter `tmp/cfm-kap5/review-gm.py`, `gm-knots-pixels.json`; diagnostischer Pfad-Overlay `gm-review-overlay.png`. Finale Werte stehen in den MDX-Props.
- Symbolische Diagramme 15, 25, 34 tragen keine numerische Messskala. Ihre Koordinaten dienen allein dem Nachbau von Linienstruktur, Beschriftungen und Optima. Diagramm 43 stammt aus tatsächlichen PDF-Vektorlinien und bewahrt die symbolische Achsenanordnung.

Keine offenen COMPONENT-GAPs, keine Erweiterung zentraler Komponenten, keine neuen Abhängigkeiten. Quiz-/Trainingsaufgaben nutzen ausschließlich gedruckte Originalzahlen und theoretische Aussagen; keine rekonstruierten Rasterwerte als Rechenvorgaben.

## Korrekturdurchgang zum unabhängigen Claude-Review

- **H1/Folie 25:** Quellproportionen neu aufgebaut. Maxima und D*-Linien liegen exakt bei (337, 229) und (495, 146); an beiden Bézier-Übergängen ist die Tangente horizontal. Sämtliche Kontrollpunkte liegen auf oder unter Vᵁ + τ*D, also auch sämtliche Kurvenstücke (Konvexhülleneigenschaft). Steuerverlust-Pfeil und senkrechter BW-Abstand korrigiert, Ticks/Achsenbruch ergänzt. Die anfänglich nur in freie Flächen gesetzten Labels wurden nach dem Nachreview zusätzlich eindeutig an die zugehörigen Quellkurven gerückt (siehe unten).
- **H2/Folie 51:** Rasterextrema statt Mediane; Kontrollwerte: Anfang 2006 +0,883 statt −0,50, 2007 vor Absturz +1,385, kurzes Tief 2007 −0,069, Ende 2007 −2,684; letzte Spitze 2008 −4,433, jeweils geometrisch abgelesen. Gekappte Verläufe reichen bis −5; Grenzen werden als Darstellungsgrenzen erklärt.
- **M1:** Die zwei Original-CFM-Prüfskripte sind ausdrücklich freigegeben auf 14 Topics und 14 Quellen angepasst; keine temporären Zählerkorrekturen mehr nötig.
- **M2–M4:** Dividende blau als Stufenlinie, Gewinn rot als Zickzacklinie; Kurvenform und Legendentext ergänzen die Farbdifferenz. 2022e einschließlich Schätzungshinweis wiederhergestellt. Begriff und Risikobegründung des unverschuldeten Eigenkapitals ergänzt.
- **N1–N5, N7, N9:** Insolvenzkostenfolge aus der Unterkategorie verschoben; unklarer MM-Satz präzisiert; Originaldiskussionsfrage wiederhergestellt; CapitalQ-Schreibweise erhalten und als vermutlich Capital IQ eingeordnet; Pecking-Order-Verweis zu 5.1; Wiederholungsvermerke zu Folie 5/27–31; Singular „Folie“ für 42/44.
- **N8:** Nur zwölf neue Fragen überarbeitet: plausible Verwechslungen, ähnlich lange Optionen, Antwortpositionen 2/0/3/1/1/3/0/2/3/1/2/0 (je drei pro Position, keine periodische Abfolge). Die 74 Bestandsfragen bleiben unverändert.
- **N10:** Acht Formeln in mehrzeilige Rechenschritte zerlegt; beide Topics erhalten einen sichtbaren Hinweis auf interne horizontale Navigation breiter Quelltabellen/-schemata.
- **Begründete Grenzen:** N6s vorgeschlagene neue Rechtsauskunft wird nicht ergänzt: Sie liegt außerhalb der PDF-Quellenbasis und wurde im Review selbst nicht als aktuell geprüft abgenommen. Stattdessen ist die undifferenzierte Fristaussage der Folie ausdrücklich als unbelegt markiert. Serienweise Strichelung (optionaler M2-Vorschlag) unterstützt die vorhandene DataChart-API nicht; wegen des auf CorpFM begrenzten Auftrags keine zentrale API-Erweiterung. Die deutlich unterscheidbaren Farben, natürlichen Kurvenformen und expliziten Namen lösen die Unterscheidbarkeit lokal.

## Verbleibende Punkte des Semester-5-Nachreviews

Quelle: `NACHREVIEW_SEMESTER5_CLAUDE.md`, ausschließlich C-M1 und C-N1 bearbeitet.

- **C-M1:** Am Originalbild Folie 25 gegengeprüft: Das Label für hohe Notlagekosten gehört unter den orangen Bogen zwischen die D*-Linien, das für geringe Kosten rechts von D* gering unter die blaue Kurve. Finale Anker: hoch (345, 300), dreizeilig, `tone="warning"`; gering (560, 235), vierzeilig, `tone="accent"`. Der Vorschlag y=200 wurde nach Sichtprüfung auf 235 verschoben und in kürzere Zeilen geteilt, damit keine Textzeile den fallenden blauen Ast berührt. Der vollständige Quellenwortlaut ist wiederhergestellt. Kurven, Optima und andere Aussagen bleiben unverändert. Hell/Dunkel neu neben der Quellfolie gesichtet, einschließlich der internen Mobilscrollbereiche.
- **C-N1:** Beide CFM-Browserprüfer melden bei fehlendem Playwright-Pflichtargument eine Usage-Zeile und Exitcode 2 anstelle eines TypeError. Optionales Ausgabeverzeichnis: Browser als viertes Nutzargument (`process.argv[5]`), Assessment als drittes (`process.argv[4]`); ohne Angabe bleibt der bisherige Pfad kompatibel. Neuer QA-Lauf nutzt `output/playwright/cfm-nachreview/` und überschreibt die älteren Workflow-Nachweise nicht.
