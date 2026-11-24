# QM 05 · zentrale Komponentenlücken

Quelle: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, PDF-Seiten **194–234 (1-basiert)**. Die IDs unten verwenden ausdrücklich die PDF-Seite, nicht die gedruckte Folie. Keine Originalbilder in das Topic übernehmen. Temporäre Referenzen: `tmp/qm/05/p207.png`, `p209.png`, `p214.png`, `p232.png`.

## qm-qualitaets-und-prozessoptimierung-pdf-207

- PDF 207 · gedruckte Folie 240 · „Methodik von Six Sigma“ · Quelle in Abbildung: Benes, Groh 2011.
- Typ: Prozesspfeil mit beidseitigen Streuungsprofilen und Rückwirkung einer Methodik auf die Streuung.
- Mitte: großer Pfeil **Prozess** nach rechts, Ausgang **Ergebnis**, darunter **Verminderung der Streuung**. Vor dem Prozess oben **6M-Lenkungsfaktoren**, unten **6M-Störfaktoren**; jeweils vertikale Beschriftung **Streuung**, je ein breites und ein schmales, rein qualitatives Streuungsprofil vor gestrichelten vertikalen Begrenzungen. Am Ausgang ebenfalls breite und schmale qualitative Schwankungskurve in gestricheltem Rechteck.
- Rechts Kasten **Six Sigma** mit genau: **Kunde; DMAIC; Statistik – 6σ; Toolbox; Qualifizierung und Rollen**.
- Zwei große Rückpfeile vom Six-Sigma-Kasten nach links zu den oberen und unteren Eingangsprofilen, beide **Verminderung der Streuung**.
- Keine numerischen Kurvenwerte oder Skalen gedruckt; keine Werte erfinden. Die Profile sind schematisch.
- Geprüft: `Diagram` kann die Knoten/Kanten, aber nicht die eingebetteten Streuungsprofile zeigen; `DataChart` setzt Daten voraus, `EconDiagram` erzwingt unpassende Achsen. Vorschlag: generische zentrale `ProcessVariationDiagram` oder kompatible Erweiterung einer zentralen Prozessdarstellung mit schematischen Profilen. Rein textliche Topologie steht zusätzlich im MDX.

## qm-qualitaets-und-prozessoptimierung-pdf-209

- PDF 209 · gedruckte Folie 242 · statistischer Six-Sigma-Ansatz · Quelle: Ren03.
- Typ: drei überlagerte Normalverteilungsprofile; keine y-Skala. x-Ticks genau **−6σ, −5σ, −4σ, −3σ, −2σ, −1σ, 0, 1σ, 2σ, 3σ, 4σ, 5σ, 6σ**.
- Zentrum bei 0: **Sollwert**, schmale zentrale Linie, mittlere Glocke **kurzfristig**. Weitere Glocken nach links/rechts um **−1,5σ / +1,5σ** verschoben, jeweils **Langfristig 1,5σ Shift**. Oben Doppelmaßlinien vom Sollwert zu den verschobenen Mittelwerten mit **Shift −1,5σ** bzw. **Shift +1,5σ**.
- Vertikale Grenzen bei −6σ (**Untere Grenze**) und +6σ (**Obere Grenze**); unten Maßlinie **±6σ**, an BEIDEN Rändern steht **3,4 ppm**.
- Begleittext genau: Mittelwerte streuen im Laufe der Zeit um ±1,5σ vom Sollwert; statt ±6σ nur ±4,5σ vom Grenzmittelwert; Fehleranteil für diesen Grenzfall 3,4 ppm.
- Quellunklarheit: Randbeschriftung zweimal 3,4 ppm neben einem einzelnen Fehleranteil im Text. Nicht still zu 6,8 ppm addieren, nicht eigenmächtig umbeschriften.
- Keine y-Werte gedruckt, nur schematische Glocken. `DataChart` hat keine schematische Verteilungsfunktion und würde erfundene Stützstellen erfordern; `EconDiagram` hat Ursprung unten links und keine negativen x-Domänen. Vorschlag: generische zentrale `DistributionShiftDiagram` mit symbolischen Sigma-Ticks und Grenzen; schematisch kennzeichnen.

## qm-qualitaets-und-prozessoptimierung-pdf-214

- PDF 214 · gedruckte Folie 247 · „Ursachen-Wirkungs-Diagramm eines Lötvorgangs“ · Quelle: Benes, Groh 2011.
- Typ: Ishikawa/Fischgräte, Hauptpfeil links → rechts, Überschriften **Ursachen** und rechts **Wirkung**; Wirkung **zu geringe Ausbeute bei der Leiterplatten-Produktion**.
- Obere Gräten links → rechts: **Methode**, **Mensch**. Untere Gräten links → rechts: **Mitwelt**, **Material**, **Maschine** (nicht zu Umwelt oder 6M umbenennen).
- Methode: Unterast **Löten** mit Unter-Unterästen **Schwall**, **Reflow**; zweiter unbeschrifteter Unterast mit **Automatisch**, **Hand**. Beide münden in Methode.
- Mensch: **Abteilung Löten**, **Gruppenarbeit**, **Abteilung Testen**, **Abteilung Training**.
- Mitwelt: **Temperatur**, **Feiertag**, **Luftfeuchte**, **Kurzarbeit**.
- Material: Unterast **Bauelemente** mit **fehlen**, **falsch**; weiterer Unterast **Leiterplatten**.
- Maschine: Unterast **Tester** mit **Aufnahme**, **Programm**; weitere Unteräste **Reflowofen**, **Siebdrucker**.
- Geprüft: `Diagram`/`DecisionTree` können Hierarchie, aber kein Fischgrätenlayout mit Nebenästen; ein Baum wäre ein Wechsel des Abbildungstyps. Vorschlag: generische `FishboneDiagram` mit `effect`, `branches[{label,side,causes:[{label,causes?}]}]`. Alle Labels stehen zusätzlich im Topic als explizit textliche Begleitung, die Gräte bleibt markiert.

## qm-qualitaets-und-prozessoptimierung-pdf-232

- PDF 232 · gedruckte Folie 265 · „Zeitverkürzung durch Simultaneous Engineering“ · Quelle: Benes, Groh 2011.
- Typ: Vergleich zweier Projektzeitpläne mit überlappenden Phasen, Rückkopplungspfeilen und gemeinsamer Start-/Endreferenz. Keine Zeitwerte oder Einheiten gedruckt; relative Längen sind rein schematisch.
- Oben **Konventioneller Entwicklungsverlauf**: direkt nacheinander **Produktfindung → Produktplanung → Produktentwicklung → Produktionsplanung & Produktion → Marketing- und Vertriebsplanung**. Darüber **Korrekturschleifen**: rückwärts führende Sammellinie vom rechten Bereich mit Pfeilen auf Produktfindung, Produktplanung, Produktentwicklung und Produktionsplanung & Produktion. Start links **Projektstart**, Ende rechts **Markteinführung**.
- Unten **Simultaneous Engineering**: Produktfindung oben links; Produktplanung darunter beginnt vor deren Ende; Produktentwicklung eine weitere Zeile tiefer beginnt vor Ende Produktplanung; Produktionsplanung & Produktion wieder in mittlerer Zeile startet vor Ende Produktentwicklung; Marketing- und Vertriebsplanung oben rechts beginnt vor Ende Produktionsplanung. Alle fünf Phasen tragen dieselben Namen wie oben.
- Gegenseitige vertikale **Korrekturschleifen** (drei Doppelpfeile pro Überlappungsbereich) zwischen Produktfindung/Produktplanung, Produktplanung/Produktentwicklung, Produktentwicklung/Produktionsplanung & Produktion sowie Produktionsplanung & Produktion/Marketing- und Vertriebsplanung.
- Ende unten deutlich früher als oben; gemeinsame linke Startlinie; vertikale gestrichelte **Markteinführung** am früheren unteren Ende und am späteren oberen Ende. Horizontale Maßlinie **Zeitgewinn** zwischen beiden Enden.
- Geprüft: `Timeline` hat weder Überlappung noch Rückkopplung, `Diagram` kann Phasen/Kanten, aber keine relative Dauer-/Zeitgewinngeometrie ohne Typverlust; Mermaid-Gantt würde erfundene Daten/Dauern verlangen. Vorschlag: generische zentrale `OverlappingProcessComparison`, relative schematische Layoutkoordinaten ohne numerische Zeitlabels. Textlicher Vergleich wird vollständig im MDX erhalten.

## Übergabe

Diese vier Marker sind zentrale Bauaufträge; Registrierung und Library bleiben unberührt. Weitere Quellabbildungen werden mit vorhandenen `Diagram`, `DataTable`, `DataChart` und `Formula` umgesetzt. Nach zentraler Umsetzung Marker/Callout im Topic ersetzen und Desktop hell/Mobil dunkel gegen die genannten Originalseiten prüfen.
