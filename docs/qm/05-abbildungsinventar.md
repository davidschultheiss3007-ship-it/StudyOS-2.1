# QM 05 · vollständiges Abbildungsinventar

Erstellt **vor dem MDX-Aufbau** nach visueller Prüfung aller 41 PDF-Seiten. Primärquelle ausschließlich `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, V2.0, Oktober 2025, Prof. Dr. Markus Kleinschwärzer. Markdown wurde nicht als Fachquelle benötigt. PDF-Seiten sind 1-basiert. Temporäre vollständige Renderings: `tmp/qm/05/p194.png` bis `p234.png`; 11 Bildtafeln `sheet-194.jpg` bis `sheet-234.jpg`.

## Seitendeckung und Rekonstruktionsentscheidungen

Weg A = native Tabelle/Datengrafik/Formel; B = natives Strukturschema; D = ausschließlich dekorative Elemente entfallen. Globale HDBW-Logos, Rahmen und Copyrightzeilen werden nicht als Lernabbildungen übernommen. Originalbilder/Bildassets werden überhaupt nicht eingebaut.

| PDF | gedruckte Folie | vollständiger Inhalt / Abbildung | Weg und Umsetzung |
|---|---|---|---|
| 194 | 224 | Titel Kapitel 5, Dozent/Hochschule; Fotoleiste mit Personen/Gebäude/Tablet ist reine Titeldekoration | Titel und Herkunft textlich; Fotoleiste D |
| 195 | 225 | Kapitelagenda: Ziele/Abhängigkeiten, KVP, Six Sigma, Prozesswirkungsgrad, sonstige Strategien | Text/Gliederung erhalten |
| 196 | 226 | Gesamtheitlicher Fokus – Prozessgestaltung; prozessinterner Fokus | Text erhalten |
| 197 | 227 | Ziele verzweigen in gesamtheitlichen/prozessinternen Fokus; beide führen in gemeinsame Gruppe Strategien und Methoden mit zwei Listen: KVP, Six Sigma, P-Wirkungsgrad, Just in Time, usw.; Q7-Werkzeuge, 3-Mu-Checkliste, 5S-Bewegung, Qualitätszirkel, usw. (Benes/Groh 2014) | B · Diagram mit gemeinsamer Gruppe und beiden Listen |
| 198 | 228 | Forderungen (Kunde, Allgemeinheit, Hersteller/Anbieter), Produkte/Produktqualität, Prozesse/Prozessqualität, 6M-Einflussfaktoren (Mensch, Maschine, Material, Management, Methode, Messbarkeit). Gegenseitige Beziehungen: Forderungen↔Produktqualität, Forderungen↔Prozessqualität, Forderungen↔6M, Produktqualität↔Prozessqualität, Produktqualität↔6M, Prozessqualität↔6M (Benes/Groh 2011) | B · Diagram mit allen sechs bidirektionalen Beziehungen |
| 199 | 232 | KVP-Agenda: Verbesserung/Eigenverantwortung, Grundlagen, Standardisierung, 3Mu, 5S, 7M, 7W, Qualitätszirkel | Vollständig textlich; nicht vorhandene Detailfolien nicht ergänzen |
| 200 | 233 | Standardisierungsdefinition [Lei96], Ziel; SDCA-Ring: Standardisieren/Arbeitsablauf festlegen → Do/Ablauf ausführen → Check/Ablauf überprüfen → Act/Ablauf festschreiben → Standardisieren (nach Deming) | B · Diagram-Zyklus, DefinitionBox |
| 201 | 234 | 3Mu-Ursachenschema: Mura=Abweichung, Muri=Überlastung, Muda=Verschwendung; außen Mitarbeiter, Vorrichtungen und Werkzeuge, Produktionsvolumen, Zeit, Material, Art zu denken, Umlauf, Möglichkeit, Methode, Technik (Benes/Groh 2011); Bombe dekorativ | B · Schema mit allen Kategorien; Bombe D; Definitionen im Text mit Unregelmäßigkeit der Prozesse für Mura |
| 202 | 235 | 5S-Ring: Sortieren/seiri (selten Benutztes entfernen/markieren, rote Aufkleber), Ordnungsliebe/seiton (Aufenthaltsort organisieren/beschriften), Sauberkeit/seido (regelmäßig saubermachen), Standardisieren/Regeln schaffen/seiketsu (erste drei S stabilisieren), Disziplin/shitsuke (regelmäßige Überprüfung); Zentrum Beseitigung von Verschwendung (BrFr08) | B · Diagram als geschlossener Zyklus mit zentralem Ziel; Quellschreibweise seido beibehalten |
| 203 | 236 | Rüstvorgang: 12 Schritte, WS/NWS, Zeitanteile, Probleme, Lösungen; Summen 24%/76%/100% (Baz03) | A · DataTable, alle 12 Zeilen und Summen; keine neue Dauer berechnen |
| 204 | 237 | 7M-Tabelle: Mensch, Maschine, Material, Methode mit sämtlichen Prüfaspekten; Erweiterung Management, Messbarkeit bzw. Mitwelt (Benes/Groh 2012) | A · DataTable; leerer Aufzählungspunkt im Materialfeld ist keine fehlende Aussage |
| 205 | 238 | 6W-Tabelle 6 Gruppen × 6 Fragen; siebte Frage „Wieso wird es nicht anders gemacht?“ (BrFr08) | A · zwei native 3-Spalten-Tabellen mit jeweils 6 Zeilen; 7W/6W-Benennung erklären |
| 206 | 239 | Six-Sigma-Agenda und DMAIC-Phasennamen | Vollständig erhalten |
| 207 | 240 | Prozess, 6M-Lenkungs-/Störfaktoren, breite/schmale Streuungsprofile, Ergebnis, zweimal Rückpfeil Verminderung der Streuung, Six-Sigma-Kasten (Benes/Groh 2011) | B · ursprünglich GAP, mit zentraler SchematicFigure qualitativ rekonstruierbar; keine Kurvenmesswerte |
| 208 | 241 | DMAIC-Ring Define/Measure/Analyze/Improve/Control; Messphase integriert, gegliederter Projektmanagementansatz (Pfei04) | B · Diagram-Zyklus plus Begleittext |
| 209 | 242 | Drei Glocken, Sollwert 0, Verschiebungen ±1,5σ, Grenzen ±6σ, x-Ticks −6σ bis +6σ, Randlabels je 3,4ppm, langfristig/kurzfristig (Ren03) | B · SchematicFigure, rein schematische Glocken ohne erfundene Daten; Quellunklarheit beider Randlabels kennzeichnen |
| 210 | 243 | Sigma-Tabelle 1–7 mit Fehleranteil/Mio und fehlerfreien Einheiten, alle gedruckten Dezimalstellen (Ren03) | A · DataTable, Quellzahlen wörtlich; Rundungsdifferenzen nicht korrigieren |
| 211 | 244 | Fehlerquotenvergleich 3,8σ/1% vs 6σ/0,00034%: Postsendungen, Trinkwasser, Rezepte, Operationen (Top04) | A · DataTable; Trinkwasserzeiträume Tag/Jahr erhalten |
| 212 | 245 | CTQ-Treiberbaum: aktuelle Prozesssteuerung → fünf Treiber → acht CTQ-Merkmale → Messgrößen → Ziele (Benes/Groh 2014) | B · Diagram mit acht kompletten Endpfaden, in mehrere lesbare Teilbäume aufgeteilt, gemeinsame Wurzel jeweils ausdrücklich erhalten |
| 213 | 246 | Prozesslandkarte Leiterplattenfertigung: sieben Prozessschritte mit sämtlichen Eingängen, Störgrößen, Parametern, Arbeitsanweisungen und Ausgängen; Legendensymbole; Lötpastendruck 150/180/120 (Pea02) | B · Diagram Prozesskette plus native begleitende DataTable mit allen kategorisierten Ein-/Ausgängen und Wertschöpfungsstatus; keine fehlenden Fehlermengen erfinden |
| 214 | 247 | Fischgräte mit fünf Hauptgräten, Nebenästen und Wirkung „zu geringe Ausbeute bei der Leiterplatten-Produktion“ (Benes/Groh 2011) | B · ursprünglich GAP, mit SchematicFigure samt allen Unterästen rekonstruierbar |
| 215 | 248 | Agenda Methodik und Prozesswirkungsgradanalyse | Einordnung erhalten |
| 216 | 249 | Wirkungsgrad als abgeführte/zugeführte Leistung, Nutzen/Aufwand und monetäre Bewertung | A · Formula; Text erhalten |
| 217 | 250 | Leistungskriterienbaum: geplant→werterhöhend→Nutzleistung bzw. nicht werterhöhend→Stützleistung; nicht geplant→nicht werterhöhend→Blind-/Fehlleistung; Klammern optimierbar/vermeidbar (Benes/Groh 2014) | B · Diagram mit zwei Gruppierungen |
| 218 | 251 | Vier Leistungsartendefinitionen samt Beispielen; drei gedruckte L=t×K-Formeln und Einheiten | A · Formula, Definitionen; keine ungedruckte vierte Formel ergänzen |
| 219 | 252 | Prozess-, Maschinen-, Teilprozess- und Gesamtprozesswirkungsgrad; Kettenabhängigkeit | A · vier Formula-Blöcke, exakte Multiplikationsstruktur |
| 220 | 253 | Babynahrungsbeispiel mit vollständiger Kosten-/Zeitentabelle nach Nutz-, Stütz-, Blind-, Fehlleistung und Summe (BESC05) | A · vier Detailtabellen und Gesamtzeile; alle Werte wörtlich übernehmen, Summenkonflikte ausdrücklich benennen |
| 221 | 254 | Säulendiagramm Leistungsanteil (%), Skala 0–80 in Zehnerschritten: Nutz 66,97; Stütz 13,09; Blind 11,10; Fehl 8,84; ηp=0,67 (BESC05) | A · DataChart bar; 3D-Dekorperspektive entfallen, gleicher Säulentyp und gleiche Werte/Skala |
| 222 | 255 | Säulendiagramm Kosten (€), Skala 0–2500/500: Transnova 1926,6; Kartonierer 997,1; Pagomat 709,8; Rovema 50,7 (BESC05) | A · DataChart bar; gleiche Reihenfolge, Daten gedruckt |
| 223 | 256 | Vertikale Prozessfolge Rovema→Kartonierer→Transnova→Pagomat mit Zeit-/Kostenzeilen; Abzug 820min/1385,80€ hervorgehoben (BeSc05) | B/A · Diagram plus vollständige DataTable, Kategorie „Abzug“ hervorgehoben |
| 224 | 257 | Ursachen mangelhafter Abzug: Kartonpositionierung, unsaubere Stanzung; drei Kosten-Nutzen-Aspekte | Vollständig textlich in zwei Cards |
| 225 | 258 | Gruppierte Säulen: neun Teilprozesse, je 2000–2003, ηpl (%) Skala 35–80/5 (BESC05) | A · DataChart bar gruppiert; Werte aus kalibrierter Rastergrafik, ausdrücklich rekonstruiert auf ganze Prozentpunkte |
| 226 | 259 | Niedrigerer Wirkungsgrad bei Umstellungen/Kleinserien, höherer Stützanteil, Kombination von Aufträgen, Komplexitätsabschätzung | Vollständig textlich mit Ursache/Folge-Gruppierung |
| 227 | 260 | Acht Vorteile der Prozesswirkungsgradanalyse | Vollständig in Cards erhalten |
| 228 | 261 | Sechs Einführungshürden | Vollständig in Card erhalten |
| 229 | 262 | Agenda JIT, Lean Management, Kanban, Simultaneous Engineering | Alle vier nennen; keine unbelegte JIT-/Lean-Definition hinzufügen |
| 230 | 263 | PPS: zentrale Produktionssteuerung über Rohmaterial→Rohbearbeitung→Feinbearbeitung→Vormontage→Endmontage→Fertiglager; Zwischenlager, Meldungen nach oben und Eingriffe nach unten; drei Merksätze (GiKa07) | B · Diagram mit Lagern, Materialfluss und zentralen Informationsbeziehungen |
| 231 | 264 | Kanban: gleiche Kette, Zwischenlager; Rückinformation von Lagern zu jeweiligem vorangehenden Arbeitsschritt; Zentrale→Endmontage, Fertiglager→Zentrale; drei Merksätze (GiKa07) | B · Diagram, Material-/Informationsrichtung ausdrücklich getrennt beschriftet |
| 232 | 265 | Konventioneller Entwicklungsverlauf vs überlappende fünf Phasen, Korrekturschleifen, Projektstart, Markteinführungen, Zeitgewinn (Benes/Groh 2011) | B · ursprünglich GAP, SchematicFigure qualitativ, keine erfundenen Zeitdauern |
| 233 | 266 | Gruppenarbeit nachhaltiges PM/QM im großen mittelständischen Produktionsunternehmen, technisch/kaufmännisch, Mitarbeiterintegration, diskutieren/visualisieren/präsentieren, 45min; Gruppenclipart | Exercise ohne erfundene Musterlösung; Clipart D |
| 234 | 267 | Shortpaper/Hausarbeit 4, Abgabe 08.01.26, mindestens 4 Seiten, Systeme/Methoden, japanische Konzepte, Lean, Ansatzwahl, Recherche online/offline/Primärliteratur, Gruppendiskussion, wissenschaftliche Word-Struktur mit Vorlesungsbezug | Vollständiger Quellenauftrag als Card; Datum als Skriptangabe, keine aktuelle Terminbehauptung |

## Datenherkunft und Rekonstruktionen

- Sämtliche Tabellen und Zahlen außer PDF 225: gedruckte Werte aus dem Seitenbild, keine geschätzten Ergänzungen.
- PDF 225 enthält die Grafik als Rasterbild (keine verwertbaren Vektor-Säulen). Die vier gedruckten Serienfarben wurden in der gerenderten Grafik bei 1,5-facher PDF-Auflösung als zusammenhängende Frontflächen getrennt: RGB (153,153,255), (153,51,102), (255,255,204), (204,255,255). Diese RGB-Werte dienen **nur der Auswertung**, nicht als UI-Farben.
- Kalibrierung auf die vordere Achsenebene: 35% bei ungefähr y=715px, 80% bei y=431px. Gegenprüfung der dazwischen liegenden 5-Prozentpunkt-Ticks und der sichtbaren Frontkanten. Formel für die Rekonstruktion: `35 + (715 − y) × 45 / 284`. Werte auf ganze Prozentpunkte gerundet; Raster-/Linienstärke verhindert höhere Genauigkeit. Abweichung etwa ein Prozentpunkt möglich; keine gedruckten exakten Werte behaupten.
- Ergebnis Reihenfolge 2000/2001/2002/2003: Hesser A 60/65/66/72; Hesser B 66/65/68/71; Hesser C 48/54/58/61; Hesser 4 38/48/52/55; Rovema A+B 70/65/68/67; MKA 60/67/68/65; Rundo 48/47/54/54; Höller 1 63/60/67/66; Höller 3 63/60/67/68. Die Quelle schreibt die vierte Hesser-Kategorie tatsächlich „Hesser 4“.
- Qualitative Geometrien in SchematicFigure sind **schematisch**, keine metrischen Werte. Die Sigma-Glocken in PDF 209 werden nicht als berechnete Wahrscheinlichkeitsdichten ausgegeben.

## Quellenprobleme (offen kennzeichnen, nicht still korrigieren)

1. PDF 198→199: gedruckte Folien springen 228→232; die Folien 229–231 sind nicht Teil der übergebenen PDF-Seitenfolge. KVP-Grundlagen, Eigenverantwortung und Qualitätszirkel erscheinen im Bereich nur als Agenda, ohne ausgeführte Detailfolien.
2. PDF 199 nennt 7W, PDF 205 heißt 6W und ergänzt die siebte Frage separat. Das Topic erhält beide Bezeichnungen und erklärt den Zusammenhang.
3. PDF 202 schreibt Sauberkeit „seido“; keine stillschweigende sprachliche Korrektur.
4. PDF 209 setzt „3,4ppm“ an beide Ränder, der Text nennt 3,4ppm für den Grenzfall. Beide Randlabels erhalten, Interpretation nicht addieren.
5. PDF 210: Tabellenwerte sind teils gerundet und die Prozentspalte stimmt nicht in allen letzten Stellen exakt mit der Fehlerspalte überein. Originalwerte erhalten.
6. PDF 220: Blindleistungskosten 101,25+0,00+6361,88=6463,13 passen zur gedruckten Zwischensumme; Stützleistungs-Zeitanteile sind gerundet. Gedruckte Gesamtkosten 58078,15 weichen um 0,01 von der Summe der vier gedruckten Zwischensummen 58078,15? Prüfung: 38988,00+7480,14+6463,13+5146,88=58078,15, also kein Gesamtsummenfehler. Hingegen Stütz-Detailkosten summieren sich zu 7480,14 (konsistent). Keine unbelegten Fehler melden.
7. PDF 220 vs 222/223: technische Störung 2180min/3678,75€ versus Detailaggregate 2180min/3684,20€. Unterschied 5,45€ sichtbar halten; keine Harmonisierung.
8. PDF 233 hat keine Musterlösung. Nur die Originalaufgabe wird abgebildet, keine erfundene Lösung.
9. PDF 234: Abgabetermin 08.01.26 ist historische Skriptangabe.

## Komponentenstatus

Vier frühe Meldungen in `05-component-gaps.md` (PDF 207, 209, 214, 232). Durch die inzwischen zentral bereitgestellte `SchematicFigure` im eigenen Topic lösbar; zentrale Dateien werden nicht verändert. Abschließender Prüfstatus wird nach dem Aufbau ergänzt. Separate Fidelity-/Quality-/Exam-Rollen folgen gemäß Koordinatorauftrag später.
