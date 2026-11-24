# Qualitätsmanagement · abschließender Qualitätschecker

Stand: 24.11.2026. **PASS im nachfolgend dokumentierten Prüfumfang.** Das Modul erreicht für die geprüfte Gesamtansicht das Struktur-, Darstellungs- und Quellenkennzeichnungsniveau der Referenzen AM05 und Data Science. Keine offenen P1-/P2-Befunde aus diesem Pass.

## Rolle und tatsächliche Prüftiefe

Dieser Prüfer hat den Block 08 selbst gebaut. Die Bewertung dieses Blocks ist daher ein eigener Quality-Pass; die übergreifende Gegenprüfung der anderen Blöcke erfolgt aus der Rolle eines dort nicht beteiligten Autors. Ein vollständig unabhängiges zweites Lesen sämtlicher 334 Quellseiten wird ausdrücklich **nicht** behauptet.

- Verbindliche Spec, Referenzen AM05/DS01, Quellenkarte, Inventare 01–09, Rekonstruktionsnotizen und Abschlussberichte gelesen. Die acht internen Quellblöcke sind in genau sieben Hauptkapitel zusammengeführt; sämtliche sieben Zusatzarbeitsblätter sind Kapitel 3 zugeordnet. Keine externen Sachinformationen hinzugefügt.
- Eigene Sichtung aller 30 Quellseiten des letzten Kapitels als Bilder, anschließend der dortigen nativen Schemata und Tabellen im Render. Zeilenumbrüche, Auditprozess, EFQM-Verbindungen und ISO-Seitenbeschriftung im lokalen Quality-Pass nachgebessert. Daten und Strukturen bleiben auf den gelieferten historischen Modellstand bezogen.
- Übergreifendes Render-Screening der Gesamtansicht anhand einzeln aufgenommener Figuren/Kontaktbögen unter `tmp/qm/checker/`: Tabellen, Formeln, Charts und technische Schemata der ersten fünf Hauptkapitel. Aufnahmen entstanden teilweise vor den abschließenden kleinen Ergänzungen; deshalb sind sie kein lückenloses Abbild genau eines finalen Git-Zustands.
- Kapitel 6 zusätzlich mit allen 39 Figuren über `tmp/qm/07/render-sheet-0.png` bis `render-sheet-6.png` geprüft; Kapitel 7 über die eigenen Desktop- und Mobilaufnahmen unter `output/playwright/qm/08/`. Die besonders kritischen Quellrekonstruktionen PDF 134, 160 und 165 zusätzlich groß anhand der abschließenden Desktopaufnahmen unter `tmp/qm/rendered/techniken-03-*.png` geprüft.
- Abschließende Aufnahme an der stabilen App beendet: `tmp/qm/checker/figures.json` erfasst **326 Figuren**. Kontakte 0–39 wurden gesichtet; die letzten sechs Figuren sind zusätzlich durch den eigenen Kapitel-7-Einzelbildpass abgedeckt. Zwischen früheren und finalen Aufnahmen verschobene Indizes bedeuten keine zusätzlichen Quellfiguren. Der vollautomatische finale App-Check prüft den einheitlichen Endzustand.
- Eigene Bildentscheidung für die informativen Karikaturen PDF 18/23/25. Die ersten beiden benötigen Beziehung/Struktur; entsprechende native Ergänzungen sind erfolgt. Die Elchtestkarikatur auf PDF 25 illustriert den begleitenden Sachtext ohne zusätzliche Werte oder Diagrammstruktur und darf mit dokumentierter Textbehandlung entfallen.
- Der unabhängige Zahlen-/Quellenstichprobenpass für Bestandsblöcke 01/04/05 ist in `11-bestandsaudit.md` konkret dokumentiert. Die dort genannten Prüftiefengrenzen gelten weiter. Für die übrigen Quellseiten stützt sich das Urteil auf Builderinventare und deren Bildprüfungen, nicht auf eine behauptete zweite Vollprüfung.

## Bewertung gegen die Referenzen

**Inhalt und Quellensicherheit:** Definitionen, Tabellen, Formeln, Beispiele und Originalübungen bleiben sichtbar. Rasterkalibrierte Werte sind von gedruckten Originalzahlen getrennt und mit Unsicherheit bezeichnet. Quellenlücken, historische Termine, QFD-Widersprüche, SPC-Grenzabweichung, Normausgaben und auffällige Regelwerkszuordnungen werden sichtbar erhalten. Unbeantwortete Quellaufgaben erhalten keine erfundene Musterlösung. Die ursprünglich synthetische Zylinderoberfläche wurde durch echte Quelldigitalisierung ersetzt; die Messform wird nicht aus fünf Tabellenwerten interpoliert.

**Visuelle Qualität:** Wiederverwendung der zentralen Learning-Palette, konsistente Typografie, Themenfarben und helle/dunkle Oberflächen. Unterschiedliche Stofftypen erhalten unterschiedliche dominante Formen. Datentabellen und Formeln bleiben auswählbar; Diagramme und technische Zeichnungen sind nativ umgesetzt. Originalbilder sind auf echte Fotografien und einen Software-Screenshot beschränkt. Dichte technische Abbildungen bleiben in lokalen Scrollflächen lesbar. Das entspricht dem Referenzprinzip und erhält mehr fachliche Struktur als eine vereinfachte Ersatzgrafik.

**Navigation und Integration:** Nur die Gesamtansicht ist registriert. Das Inhaltsverzeichnis besitzt exakt die sieben gewünschten Hauptkapitel; die interne feinere Gliederung erzeugt keine zusätzlichen TOC-Hauptpunkte. Beide Original-PDFs sind erreichbar. Die Lernanker der Gesamtansicht wurden fachlich ausgewogen überarbeitet; die zuvor mehrfach wiederholten technischen Quellenzählungsfallen sind ersetzt.

## Befunde und Abschlussnachweise

Im Prüflauf gefunden und behoben: abgeschnittene Erfolgsskala, fehlendes Shift-Lock-Foto, Strukturbehandlung zweier Karikaturen, Zeilenumbrüche in Schema-Labels, zu kleine Auditprozessdarstellung, störende EFQM-Verbindungsbänder sowie ein echter TOC-Fokussprung. Der TOC-Fix verhindert automatisches Zurückscrollen beim Wiederherstellen des Fokus und berücksichtigt reduzierte Bewegung.

Zentrale Abschlussnachweise des Koordinators, als solche übernommen:

- `tools/check-qm-overview.mjs`: sieben Hauptkapitel, vollständige Erhaltung der acht Quellblöcke, keine offenen Komponentenmarker.
- `tmp/qm/rendered/browser-report.json`: **326 Figuren**, 1440 px hell und 390 px dunkel; jeweils **0 Laufzeitfehler, 0 Diagrammfehler, 0 KaTeX-Fehler, 0 Dokumentoverflow, 0 SVG-Randclips und 0 zu kleine SVG-Textlabels**. Alle vier Originalbildausschnitte geladen.
- `tmp/qm/rendered/flow-report.json`: beide Quellen HTTP 200 mit PDF-Inhalt; sämtliche sieben TOC-Ziele nach dem Fix bei etwa **111,59–112,45 px**, einschließlich Kapitel 2; Erledigt-Umschaltung erfolgreich, keine Laufzeitfehler.
- Globaler Lint ohne Fehler, vier bestehende Warnungen; Production-Build erfolgreich. Build-Hinweise zu Chunkgröße/MDX-Plugin-Timing sind keine inhaltlichen Fehler.

## Verbleibende Grenzen

Das Ausgangsmaterial enthält Foliennummernlücken und historische bzw. widersprüchliche Angaben. Diese Grenzen bleiben Bestandteil der sichtbaren Quelleneinordnung. Komplexe Originalzeichnungen werden auf schmalen Displays lokal gescrollt; ihre Genauigkeit bleibt durch die Rasterquelle begrenzt. Die isolierten alten Topic-Preview-Wrapper besitzen teilweise Mobiloverflow; für die beauftragte, tatsächlich registrierte Gesamtansicht ist der finale App-Test maßgeblich und bestanden. Ein späterer vollständig unabhängiger Folie-für-Folie-Abgleich wäre eine weitergehende Prüfung und wird durch dieses Urteil nicht vorgetäuscht.
