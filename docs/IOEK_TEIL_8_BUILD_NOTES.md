# Industrieökonomik Teil 8 – Bau- und Prüfnotizen

## Quelle und Anschluss

Primärquelle: `sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 8.pdf`, 24 PDF-Seiten, gedruckte Folien **200–223**. Alle Seiten vor dem Bau gerendert und als vier Kontaktbögen gesichtet; Diagrammseiten zusätzlich einzeln. Sichtungsdaten unter `tmp/pdfs/ioek8/`. Teil 7 endet ebenfalls auf Folie 200: doppelte Foliennummer, unterschiedliche Inhalte, keine Seite ausgelassen. Kapitel 12d setzt den Preiskampf fort, 12e behandelt Auswege. Keine Vertiefung Teil 8 und keine Teile 9 ff. vorhanden.

## Abbildungsinventar vor dem Bau

| Folie / PDF-Seite | Inhalt | Weg / Umsetzung |
| --- | --- | --- |
| 200–201 / 1–2 | Nachfragegleichung, Fallunterscheidung mit Erklärpfeilen, Monopolisten-Fußnote | A/B: Formula und zugeordnete Karten |
| 202–203 / 3–4 | Preisuntergrenze, Nullgewinn, Bertrand-Paradoxon | A: Formula; DefinitionBox und Callout |
| 204–205 / 5–6 | Drei Preisreaktionen, Fallunterscheidung und Symmetrie | A/B: Formula, drei Karten |
| 206 / 7 | Preisreaktion UN 1, symbolische p₂-/p₁-Achsen, GK, pᴹ, 45° | B: SchematicFigure, Vektorgeometrie |
| 207 / 8 | Beide Preisreaktionen, zusätzliche GK-/pᴹ-Ticks | B: SchematicFigure, Vektorgeometrie |
| 208 / 9 | Gleiche Reaktionen, drei hervorgehobene Abschnitte und ausführliche Erklärungen | B: eigener Nachbau mit Hervorhebungen, begleitenden Erklärungen |
| 209 / 10 | Nachfrage, GK, Monopolpreis/-menge, vier Gewinnflächen, Unterbietungsfolge, Prozessende | B: SchematicFigure, Vektorlinien/-flächen; keine erfundene Grenzerlöskurve |
| 210–211 / 11–12 | Best-Preis-Garantie, Beispiel 100 €/10 Stück/1000 €/2 €, Rückzahlung und Ergebnis | Karten, Timeline, Formula |
| 212–213 / 13–14 | Vertikale/horizontale Differenzierung, BMW-Beispiel, Parameterannahmen | CompareCard und Formula |
| 214–216 / 15–17 | Nachfrageherleitung, Kosten, Gewinn, Ableitung, Preisreaktionen und γ-Interpretation | A: Formula einschließlich Zwischenrechnungen, Quellfehler sichtbar |
| 217 / 18 | Horizontale PD, zwei Preisreaktionen, alte Reaktionen, Steigungswinkel, drei Erläuterungen | B: SchematicFigure; Formeln und sämtliche Annotationen neben dem Nachbau |
| 218 / 19 | Gleiche PD-Reaktionen ohne alte Kurven und Erläuterungen | B: eigener SchematicFigure-Nachbau |
| 219 / 20 | Vertikale PD: größere Achsenabschnitte, alte/neue Kurven | B: SchematicFigure, Vektorgeometrie |
| 220 / 21 | Gleichzeitiges a↑ und γ↓: Achsenabschnitt und Winkel ändern sich | B: SchematicFigure, Vektorgeometrie |
| 221 / 22 | Einsetzen beider Preisreaktionen, Gleichgewicht, Grenzfälle | A: vollständige Formula-Folge |
| 222 / 23 | Quersubventionierung durch zweite Produktlinie | DefinitionBox, zwei Karten |
| 223 / 24 | Quersubventionierter Preis unter GK, Reaktion UN 2, Subventionsspanne, 45° | B: SchematicFigure, Vektorgeometrie |
| Alle Seiten | Logo, Kopf-/Fußdekor | D: entfällt; Quellen- und Folienangaben bleiben |

## Rekonstruktion

Neun Diagramme verwenden die bestehende generische `SchematicFigure`: symbolische, nicht metrisch skalierte Lehrbuchgrafiken. Linien und Flächen aus PyMuPDF `get_drawings()`, keine geschätzten wirtschaftlichen Zahlen. Ursprünge: PDF-Seiten 7–9 (143,240;321,757), 10 (34,693;321,757), 18–19 (143,240;333,370), 20–21 (143,240;332,595), 24 (194,240;329,557). Gleichmäßige Layoutskalierung; Beschriftungen für Lesbarkeit versetzt. Die Quellkurven behalten ihre tatsächliche gezeichnete Form, auch bei schematischer Abweichung von Formeln. Formeln stehen lesbar direkt unter den Diagrammen. Blau/Grün/Grau/Rot auf semantische Tokens abgebildet; alte Reaktionen zusätzlich gestrichelt. Keine neuen Komponenten, Originalcrops oder Dependencies.

## Vor dem Bau erkannte Quellauffälligkeiten

- Gedruckte Nummer 200 doppelt zwischen Teil 7 und Teil 8; Inhalte verschieden.
- Folie 201: gedruckte Nachfragefälle priorisieren den Reservationspreis nicht ausdrücklich in allen Zweigen. Die Bedingungen müssen im wirtschaftlich zulässigen Nachfragebereich gelesen werden. Behauptung über gesamten Absatz des anderen Unternehmens auf Folie 200 setzt ebenfalls dessen zulässigen Preis voraus.
- Folie 201 druckt im Nullzweig „und für“, während der Erklärkasten „oder“ sagt. Originalformel mit „und für“ erhalten; der Widerspruch und die richtige Lesart „jede Bedingung genügt“ werden ausdrücklich benannt (nach unabhängiger Review ergänzt).
- Folie 202: Nullgewinn bei Preis gleich GK ist ohne Fixkosten als Überschussgewinn zu lesen; allgemeine positive Fixkosten wären damit nicht gedeckt.
- Folie 203 schreibt im Titel „Betrand“, der Text „Bertrand“.
- Folie 205: mittlerer Zweig schließt p₂ = GK ein und liefert GK − ε; dies widerspricht dem Minimalpreis GK. Gedruckte Formel erhalten, Randproblem ausdrücklich benannt.
- Folien 206–208: schematische Preisreaktionen zeichnen die minimale Unterbietung nicht maßstabsgetreu, keine zusätzliche ε-Skala erfinden.
- Folie 209: „Grenzerlös“ ist beschriftet, eine eigene zugehörige Kurve ist nicht sichtbar; keine ergänzt.
- Folie 215 setzt den Preisabzug in der ersten Einsetzzeile fälschlich innerhalb der mit γb multiplizierten Klammer. Originalzeile und Warnhinweis stehen vor der ausdrücklich als korrigiert markierten Einsetzung; die anschließend gedruckte Nachfrage ist korrekt. Der erste eigene Prüfungsdurchgang hatte diese Abweichung übersehen, der unabhängige Review hat sie aufgedeckt.
- Folie 216: Die vollständige Bildprüfung bestätigt die Klammerung des GK-Terms; das aus dem reinen Textexport scheinbar falsche Vorzeichen ist **kein Quellfehler**. Alle Klammern und Zwischenschritte werden erhalten.
- Folie 217 nennt „Asymmetrische Reaktion“, obwohl die Parameterannahmen symmetrisch sind. Die Folie beschreibt sinkende Preisabhängigkeit, keine Einführung unterschiedlicher Kosten/Parameter. Ihr grafisches „Minimalpreis über GK“ ist eine schematische Aussage, keine für jeden beliebigen gegnerischen Preis bewiesene Schranke.
- Folien 219/220 verwenden im Titel „vertikal“ bzw. „horizontal“, verändern aber im zweiten Fall ausdrücklich **a und γ**. Diese Kombination wird benannt.
- Folie 221 bezeichnet γ = 0 als „komplette Komplemente“. In den angegebenen PAF verschwinden damit die Kreuzmengenterme: unabhängige Produkte; Monopolpreisgrenzfall erhalten. γ = 1 lässt sich nur als Grenzfall der zuvor durch 1 − γ² dividierenden Herleitung lesen.

## Preserve-Map und Pipeline

Builder → Fidelity Audit → Quality Upgrade → Exam Builder werden durch denselben beauftragten Worker nacheinander anhand der vier Rollenregeln durchgeführt; kein unabhängiger Prüfer behauptet. Erhalten werden alle 24 Seiten, alle neun Diagramme, sämtliche Modellannahmen und Rechenschritte, die Beispiele und Fußnote, alle drei Auswege und die sichtbaren Quellgrenzen. Vier Wissenschecks analog zum bestehenden Muster; `exams.js` bleibt mangels belegter Prüfungsform leer. Es gibt keine Quellübungen in dieser PDF.

Prüfergebnisse und konkrete lokale Qualitätskorrekturen werden im Abschlussbericht festgehalten.

## Fidelity- und Quality-Durchgang

- Alle Definitions-, Formel-, Beispiel- und Fußnotenblöcke der PDF gegen das vollständige Bundle einschließlich Metadaten geprüft; keine Quellübungen vorhanden. Gewinnfunktion auf Folie 216 einschließlich aller Klammern am Einzelbild geprüft: korrekt, kein vermeintlicher OCR-Fehler als Quellfehler ausgegeben.
- Neun Diagramme ohne Typwechsel und ohne numerisch erfundene Skalen aufgebaut. Die unterschiedlichen GK-Hilfslinienlagen der Folien 217/218 jeweils aus ihrer eigenen Folie übernommen. Alle drei Hervorhebungsovale von Folie 208 bleiben als Vektorpfade erhalten.
- Nachbau des Angebots-Nachfrage-Diagramms: Nachfrage/GK, xᴹ/x*, vier überlagerte Gewinnbereiche und Prozessende erhalten. Keine zusätzliche Grenzerlöskurve erfunden.
- Qualitätskorrekturen: lange Herleitungen in vollständigen, mehrzeiligen Formula-Blöcken; Quellformeln zusätzlich unmittelbar unter den PD-Diagrammen; die drei Erklärungen von Folie 217 als dauerhaft sichtbare Karten. Bedingte Trennstellen an drei langen Mobilüberschriften; Escape-Korrektur in der ε-Legende.
- Im finalen Inhalt keine COMPONENT-GAP-Marker, keine Topic-Komponenten oder Topic-Styles, keine Click-Walls und keine fachlichen Ergänzungen aus externen Quellen. Einzig zusätzliche gekürzte Gleichgewichtsform ist ausdrücklich als algebraische Ableitung markiert.
- Exam-Durchgang: vier Single-Choice-Fragen mit eindeutigen IDs, Zuordnung `ioek-teil-8`, quellenbelegten Erklärungen und Antworten ergänzt. Bestehende 28 Fragen unverändert; keine unbelegte Prüfungsform angenommen.

## Nachbearbeitung des unabhängigen Claude-Reviews

Maßgeblich für den überarbeiteten Stand ist der ergänzte [Abschlussbericht](IOEK_TEIL_8_BUILD_REPORT.md). Der erste eigene Abgleich übersah H1/H2 und mehrere fehlende grafische Bezüge; seine pauschale Vollständigkeitsbehauptung ist damit eingeschränkt.

- **H1/H2:** gedruckte Fehler auf Folien 215/201 erhalten und sichtbar erklärt; korrekte Einsetzung getrennt ausgewiesen.
- **M1/M2:** waagerechte und senkrechte Winkelschenkel aus den PDF-Vektoren auf Folien 217/218 ergänzt; grüne Winkelbeschriftung von der Reaktionsgeraden weggerückt. Fälle auf 206–208/223 über ①/②/③ und Pfeile den tatsächlichen Abschnitten zugeordnet; vollständige Falltexte direkt unter jeder Grafik.
- **M3/M4:** Grenzerlös-Beschriftung wieder oberhalb der Mengenachse nahe x*, Preisniveaus mit gestrichelten Zuordnungswegen, alle vier Gewinnflächen nummeriert. Reaktionspfeile enden in der jeweiligen Geradenmitte. Quersubventionierter Preis und Subventionsspanne erhalten getrennte blaue/rote Pfeile.
- **M5/M6:** Formeltitel als ungestylte, natürliche Schrift unmittelbar vor der jeweiligen Formel statt im zentralen Großbuchstaben-Titel. Kein Eingriff in die zentrale Komponente. Diagramme von 850 auf **560 px** Mindestbreite verdichtet, Geometrie unverändert gleichmäßig aus PDF-Vektoren skaliert; abgesetzte Textspalte entfernt, kurze RF₁/RF₂-Beschriftungen mit vollständiger Auflösung im Begleittext. Keine Inhalte still gekürzt; doppelte technische Hinweise auf unterhalb stehende Formeln entfallen.
- **M7:** alle vier Optionen je neuer Frage überarbeitet; richtige Antwort bei keiner der vier Fragen die längste. Längen, Lösungen und quellenbelegte Erklärungen geprüft, ursprüngliche 28 Fragen unverändert.
- **N1–N8:** Pfeilformel mit sinkendem γ ergänzt; Kartellaussage als Aussage der Quelle erhalten; Minimal-/Maximalpreis benannt; Quellwiderspruch unterhalb GK auf Folie 223 benannt und Achse GK₁ quellentreu; Formeln mit tiefgestelltem Monopolindex und erläuternder Legende; Bruchzeilen mit zusätzlichem Abstand; kontrastierende CompareCard-Tags über vorhandene Akzente; bisherige Winkel und Bezugslinien auf Folien 219/220 in `muted` ergänzt.

Eine zusätzliche fünfte Quizfrage war eine optionale Empfehlung, kein Befund; bei den vier beauftragten Fragen und insgesamt 32 bleibt es. Der bereits vorhandene Headless-Playwright-Zugang prüft den Produktionsbuild in frischen isolierten Kontexten und protokolliert URL, Assetressourcen und das Fehlen des Vite-Dev-Clients. Neue Nachweise unter `output/playwright/ioek-8/review-revision/` ersetzen für diesen Stand die ursprünglichen Browserbilder und den unklaren Konsolenverlauf.
