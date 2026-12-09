# CorpFM · Fidelity Audit B

Stand: 2026-12-09. Unabhängiger Quellenabgleich der vollständigen Bundles `08-cfm-eigenkapitalfinanzierung`, `09-cfm-ipo` und `10-cfm-fremdkapital-grundlagen`. Fachlich für die nachfolgende Examphase freigegeben; Produktdateien eingefroren. Die abschließende technische Browserabnahme sowie Gesamtlint/-build erfolgen durch den Workflow-Koordinator.

## Prüfbasis und Umfang

Gelesen wurden `AGENTS.md`, die vollständige `docs/TOPIC_BUILD_SPEC.md`, das Abbildungsinventar `docs/CFM_BUILD_B.md`, beide Dateien jedes Topic-Bundles einschließlich `keyTakeaways`, `examFocus` und `pitfalls` sowie die drei Primärquellen:

| Quelle | Unabhängig als Bild geprüft | Topic / Sections |
| --- | --- | --- |
| PDF 8 · Kapitel 3–3.1 · V26-11-09 | Folien 1–40, vollständig | 08 / acht |
| PDF 9 · Kapitel 3.2 · V26-11-15 | Folien 1–32, vollständig | 09 / acht |
| PDF 10 · Kapitel 4–4.2 · V26-11-17 | Folien 1–48, vollständig | 10 / acht |

Die 120 Folien wurden über die vollständigen Einzelrenderings/Kontaktblätter unter `tmp/cfm-workflow/b/{8,9,10}/` gesichtet. Dichte Tabellen und Kurven wurden zusätzlich vergrößert geprüft. Der Builderbericht wurde dabei nicht als Ersatz für die Quellenprüfung verwendet. Die vorhandenen Desktop-Abbildungsrenderings aller drei Topics wurden gegen diese Quellen geprüft; einige stammen aus einem älteren Stand vor den letzten Korrekturen. Der vollständige aktuelle Desktop-hell-/Mobil-dunkel-Vergleich bleibt deshalb eine ausdrücklich offene technische Schlussprüfung, kein hier behaupteter PASS.

## Fachliche Befunde

Nach den unten dokumentierten lokalen Korrekturen bestehen keine offenen fachlichen P1-/P2-Befunde.

| Priorität | Datei / Quelle | Befund und Auswirkung | Minimale Korrektur / Status |
| --- | --- | --- | --- |
| P3 | `09-cfm-ipo.js`, Greenshoe; PDF 9/F21; `08/09/10` MDX | Zusammengeschobene Wort-/Zahlabstände erschwerten das Lesen, z.B. `meist15% und4–6Wochen`, `Vintage2015–2017`, `ca.1Woche`, `mindestens20Mitarbeiter`. Zahlen und Aussagen waren richtig. | Belegte Stellen lokal mit Wortabständen berichtigt; keine Werte, Inhalte oder IDs geändert. Weitere kompakte Datums-/Quellenstrings sind keine fachlichen Fehler. |

Systematisch bestätigt:

- **08/F3–13:** alle acht EK/FK-Vergleichsmerkmale, Eigenfinanzierung/Nachrangigkeit/Haftung/Ziele, nicht emissionsfähige Unternehmensformen und Nachteile, stille Beteiligung/OHG/KG/GmbH/Alternativen, PE/VC/BA/Crowdfunding, VC-Fondsstruktur sowie Management Fee 1,5–2,5 % und Carry 20–30 %.
- **08/F17–26:** fünf Dimensionen des Investmentspektrums, Unternehmensphasen und Finanzierungsquellen, alle 16 Investmentkriterien mit fehlenden 2007-Werten als fehlend, LP/GP/Intermediäre, direkte/indirekte Finanzierung, Renditeforderung 25 % und sechs Gründe, fünf Beteiligungsphasen, Dealtrichter 100→30→13→7→1–2, vollständige DD-Spalten und sechs Exit-Alternativen. Der Quellgraph hat vier Eingänge zum EXIT; Pfeilrichtungen entsprechen dem Nachbau.
- **08/F27–39:** J-Curve/Illiquidität/zeitgewichtete Messprobleme, drei IRR-Begriffe, IRR-Formel und Timing, DPI/RVPI/TVPI samt Identität, PME und Grenzen, Indexzwecke/-typen, Fundraising/Exit-Daten und Vintage-Ergebnisse. Alle gedruckten Zahlen der Tabellen/Diagramme bleiben vorrangig vor Rasterwerten erhalten.
- **09/F3–13:** IPO/SPO/Underwriter/Underpricing, drei Motivgruppen und sämtliche Unterpunkte, Kosten/Bedenken, Kostenbeispiel 100 Mio. EUR mit 0,2–0,4 / 4,8–8 / 0,4–0,6 / 5,4–9 Mio. EUR, vier Emissionskostenreihen, fünf IPO-Phasen und vollständiger Gantt-Inhalt.
- **09/F14–17:** 24 deutsche Jahresvolumina, sechs EY-Volumen-/Anzahlpaare einschließlich eigenem rechten Maßstab, Veränderungs-/IPO-Tabelle, sieben größte deutsche IPOs und drei Telekom-Platzierungen, alle 25 US-Rankingzeilen. Unterschiedliche Datenstände und unbelegte Randnotizen werden getrennt erhalten.
- **09/F18–32:** Emissionsvolumenformel; Festpreis/Auktion/Bookbuilding mit sechs Schritten; Greenshoe 15 % und 4–6 Wochen samt Grenze; Marktsegmentbaum und vollständige elf Kriterien; Prime-Pflichten mit g/b; Financial-Community-Baum, IR-Wertbeitrag; ordentliche/genehmigte Kapitalerhöhung, maximal fünf Jahre, Bezugsverhältnis und Bezugsrechtswert einschließlich Preisgrenzen/10–20-%-Abschlag.
- **10/F3–21:** alle ESG-Kategorien und Themen, Historie, Normenhierarchie, beide Risikowirkungsketten, Forestplot mit 31 Studien und Overall; Fremdfinanzierung/Ziele/Vor-/Nachteile, Gläubigertypen, Kreditprozess, Ratingarten/-varianten/-matrix, Hard-/Softfacts und Kreditwürdigkeitsprüfung, Zusage/Kontrolle sowie vier Ratingkritikpunkte.
- **10/F22–48:** beide Sicherheitenklassifikationen, Bürgschaftsarten und Zahlungsrichtungen, Garantie/Patronat, Eigentumsvorbehalt/Pfand/Sicherungsübereignung/Zession/Grundpfandrechte einschließlich Richtungen, Fristen und Quellverweisen; Covenants mit allen vier Tabellenzeilen und drei Formeln; kurzfristiger Finanzierungsbaum, Lieferanten-/Kunden-/Kontokorrent-/Avalkredit einschließlich sämtlicher Vor-/Nachteile und Beispiele.

Die Metadatenzusammenfassungen und Prüfungsfallen sind durch diese Inhalte gedeckt. Es wurden keine externen fachlichen Ergänzungen eingeführt.

## Abbildungsbefunde und Korrekturen

| Priorität | Datei / Quelle | Befund und Auswirkung | Minimale Korrektur / Status |
| --- | --- | --- | --- |
| P2 | `08-cfm-eigenkapitalfinanzierung.mdx`, PDF 8/F38 | Die ursprüngliche Digitalisierung verwendete nur die obere 1054×960-Kachel. Das 2022-Tal liegt teilweise darunter; die Suche am Kachelrand sowie Farbüberlagerungen lieferten zu hohe Tiefpunkte, besonders S&P −16,9 und MSCI −15,4. Der Top-quartile-Peak 2021 wurde durch Abtastung neben der Spitze abgeflacht. | Vollständiges 1341×1152-Mosaik aus den Quellbildern 391/393/392 aufgebaut; Kalibrierung x77=2010/x1056=2025, y794=0 %/y218=60 %. Top 2021 auf digitalisierte 55,0; 2022 auf Top 18,9 / Average −1,3 / S&P −17,9 / Ex-Mag7 −10,0 / Bottom −8,9 / MSCI −18,6 berichtigt. Der überlagerte MSCI-Knoten wird ausdrücklich als geometrisch aus sichtbarem Nachbarsegment rekonstruiert bezeichnet. Keine Behauptung gedruckter oder originaler Renditedaten. Sechs Linien, Kategorien, Zeitachse und %-Skala erhalten. |
| P2 | `08/09/10` MDX, PDF 8/F18/20/21, PDF 9/F2/12, PDF 10/F19 | Aus PDF-Schriften übernommene Aufzählungszeichen U+0083 bzw. U+F0A7 erschienen im SVG als leere Kästchen. Dies war in den vorhandenen Browserbildern sichtbar. | Ausschließlich diese Zeichen in den lokalen SchematicFigure-Texten durch das unterstützte Zeichen `•` ersetzt. Positionen, Kurven, Pfeile, Wortlaut und Werte unverändert. Kontroll-/Privatbereichzeichen anschließend maschinell ausgeschlossen. |
| P2, technische Nachprüfung | `09-cfm-ipo.mdx`, PDF 9/F13 | Vorlaufbild `desktop-09-figure-006.png` zeigt überlagerte horizontale Phasenbeschriftungen. Builder meldet eine nachträgliche Textlaufrichtungsreparatur; der Vorlauf ist für deren Endabnahme nicht ausreichend. | Root um aktuellen Rendervergleich der Phasenlabels und vertikalen Quelle gebeten. Keine Inhaltsänderung durch den Auditor erforderlich; finalen Stand prüfen. |
| P2, technische Nachprüfung | `10-cfm-fremdkapital-grundlagen.mdx`, PDF 10/F8 | Ältere Browserbilder zeigen die vorherige Markerimplementierung. Die aktuelle MDX nutzt bereits gewichtete Quadrate und `intervalDiamonds`. | Numerische Parameter bestätigt: 31 Studien, vollständige ES/CI/Gewichte, Overall 0,06 und CI [0,04;0,08]. Root bestätigt im finalen Browserlauf tatsächliche Quadrate und metrische Diamantbreite. |

Besonders geprüfte Rekonstruktionen:

- **08/F14:** gleicher fünfteiliger Stapel und gleiche Reihenfolge. Gedruckte Gesamtsummen/Familienzahlen/Prozentlinien stimmen. Vier unbeschriftete Segmente sind aus Farbflächenhöhen auf die gedruckte Restsumme kalibriert und als abgeleitet bezeichnet. Keine scheinbaren zusätzlichen Originalbeobachtungen.
- **08/F27–28:** kombinierter Balken-/Linientyp mit Capital Calls, Distributions, Open Commitment, kumuliertem Cashflow und NAV, x0–12 / y−120…120 Mio. NAV-Spitze, negatives Tal, Nullüberschreitung und spätere Ausschüttungen stimmen strukturell. Rasterstützstellen tragen einen Rekonstruktionshinweis.
- **08/F35–39:** gedruckte Segmentwerte/Gesamtsummen/Prozentanteile/Vintagewerte separat kontrolliert. Source-Rundungen bleiben erhalten. Der unbeschriftete Management-Rest F36 ist ausdrücklich als 100 minus gedruckte Anteile abgeleitet. F38 besitzt nach Korrektur die vollständige untere Datenfläche.
- **09/F11:** neun Größenklassen einschließlich `≥500`, vier Reihen in Quellreihenfolge und Prozentachse 0–20. Die Quelle selbst beschriftet die letzte Klasse mit `≥500`. Alle Höhen wurden gegen die kalibrierten Rasterbalken geprüft; Herkunft als Rasterdigitalisierung sichtbar.
- **10/F8:** alle 31 Zeilen plus Overall anhand des vergrößerten Originaltabellenausschnitts kontrolliert; Effektwerte, Intervallenden, Gewichte und Studienreihenfolge stimmen. Die numerische Tabelle ergänzt die Punkt-/Intervallgrafik, ersetzt sie nicht.

Das vollständige folienweise Abbildungsinventar einschließlich Fotos und Deko-Auslassungen bleibt `docs/CFM_BUILD_B.md`. Keine informative Abbildung fehlt im Inventar. Das reale Microsoft-Gruppenfoto gehört zu Weg C. Logos/Hochschulbilder sowie der rein ortsbezogene Deutschlandumriss ohne räumliche Datencodierung sind dokumentierte Deko; die fünf Zahlen der Deutschland-Infografik bleiben vollständig erhalten.

## Quellübungen und sichtbare Quellenauffälligkeiten

- **08/F8 und F40:** historische Investitionsfrage samt Originalfoto und Quellenauflösung Microsoft 1978 als `Exercise` erhalten. Keine selbst verfasste Quizfrage im MDX.
- **10/F43:** Holzwurm-Übung mit 60.000 EUR, 2 %, 5/30 Tagen, Skontobetrag 1.200 EUR und Quelle-Musterlösung 29,8 % vorhanden. Die Formel wurde nachgerechnet: 1.200×365 / (58.800×25) = 0,297959… . Kein Quellrechenfehler an dieser Stelle.
- Benannte Quellauffälligkeiten stimmen: **08/F31** unklare RVPI-Prosa gegenüber NAV/PIC; **08/F32** oberes Drittel vs. Top Quartile; **08/F35** Titelreichweite vs. gezeichnete 2016–2025 sowie Rundungen; **09/F14–15** unterschiedliche Markt-/Zeitabgrenzung/YTD; **09/F17** Vor-2000-Ranking trotz äußerem Titel und unbelegte 2026-Randnotizen; **09/F23–24** unterschiedliche Scale-Zusammenfassungen; **10/F6–7** angeschnittene untere Pfeile; **10/F17** Gläubiger/Schuldner-Wortlaut; **10/F23/35** abstrakte Sicherheit nur zusammen mit Sicherungsabrede; **10/F29** Abtretung vs. Pfandübergabe. Diese Stellen werden nicht still fachlich umgeschrieben.

## Prüfungen, Freeze und Restgrenzen

- Alle drei MDX-Dateien nach Korrektur mit vorhandenem `@mdx-js/mdx` und `remark-math` kompiliert: **PASS**.
- Je acht Section-IDs, exakt gleiche Reihenfolge wie `meta.sections`: **PASS**. Topic-IDs/Dateinamen unverändert. `keyTakeaways`, `examFocus`, `pitfalls` vollständig vorhanden.
- U+0080–009F und U+E000–F8FF im endgültigen B-MDX: **keine**.
- Keine Registry-, Komponenten-, Fragen-/Klausur-, Style- oder fremden Topic-Dateien durch diesen Audit geändert. Keine Dependencies hinzugefügt.
- Gesamtlint/-build und aktueller Browservergleich durch Root; insbesondere IRR-F38, korrigierte SVG-Aufzählungen, IPO-Gantt und Forestplot-Symbole nachrendern. Innere horizontale Scrollbereiche dichter Figuren sind vorgesehen; sie dürfen keinen Seitenoverflow verursachen.
- Rasterdigitalisierte Werte bleiben Näherungsrekonstruktionen. Insbesondere der überlagerte MSCI-2022-Knoten hat keine gedruckte Genauigkeit; daraus keine Aufgaben mit scheinbar exakter numerischer Rendite ableiten. Die freigegebene Examphase kann alle gedruckten Zahlen, Definitionen und Formeln verwenden.

Fachlicher Freeze für 08/09/10 ist an Root gemeldet. Weitere Produktänderungen erfolgen nur bei konkretem Fehler der technischen Schlussprüfung. Der Workflow-Koordinator aktualisiert `TASK_LOG.md` gesammelt.
