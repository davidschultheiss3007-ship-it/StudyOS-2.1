# Block 03 – zentrale Komponentenlücken

Quelle: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`. PDF-Seiten sind 1-basiert. Alle 53 Seiten 121–173 wurden als Bild gesichtet; Detailbilder liegen temporär unter `tmp/qm/03/`. Keine Screenshots in den Lerninhalt übernehmen.

## qm-prinzip-des-qualitaetsmanagements-pdf-126
- PDF 126, gedruckte Folie 133: zwei überlagerte gefüllte Kurven, Fehlerentstehung und Kostenentstehung im Produktlebenslauf.
- Achsen: y „Kostenanteile / Fehlerquote“, Prozentticks 10, 20, 30, 40, 50, 60; x „Phasen im Produktionsverlauf“: Definition, Entwicklung, Ablaufplanung, Fertigung, Prüfung, Einsatz (in dieser Reihenfolge).
- Beschriftungen: „Fehlerentstehung“, „Kostenentstehung“, „Entstehung von 75% der Fehler“, „Behebung von 80% der Fehler“. Breite frühe grüne Kurve, schmale späte blaue Kurve; Überlappung erhalten.
- DataChart area kann Kurven zeichnen, aber Quelle liefert keine Stützwerte. Keine erfundenen Kurvenpunkte verwenden. Native Rekonstruktion benötigt kalibrierte Rasterauswertung der eingebetteten Grafik (nicht bloße Schätzung); dann DataChart-Erweiterung für unabhängige Flächen und direkte Annotationslabels oder generische SchematicCurve-Komponente. EconDiagram könnte kalibrierte Polylinien/Flächen darstellen, aber derzeit keine glatten Kurven.
- Offen: kalibrierte Koordinatenextraktion, keine abgeleiteten Werte bisher.

## qm-prinzip-des-qualitaetsmanagements-pdf-134
- PDF 134, Folie 144: konzentrischer Qualität-Termin-Kosten-Kreis, kein gewöhnlicher linearer Prozess.
- Außenrahmen: oben „Phasen der Nutzung der Leistung“, unten „Phasen der Leistungserstellung“.
- Rechts: Produktforderung → Abnehmer/Lieferant (gegenseitige Pfeile) → Angebot; links: Zahlung ← Abnehmer/Lieferant (gegenseitige Pfeile), „Gefahrübergang“.
- Untere Kreisbahnen rechts→links: „Ablauf der Planungsphasen“, Q-Planung², T-Planung², K-Planung² bis „Realisierungsbeginn“ unten; danach Q-Lenkung³, T-Lenkung³, K-Lenkung³ und „Ablauf der Realisierungsphasen“ bis links.
- Obere Bahnen links→rechts: Q, T, K; „Tätigkeiten / Zeitablauf“, „Ablauf der Nutzungsphasen¹“, „Erfahrung aus Nutzung“ rechts; „Nutzungsbeginn“ links, „Gewährleistungsdauer“ links oben, „Planungsbeginn“ rechts unten.
- Legende K=Kosten, T=Termin, Q=Qualität. Fußnoten 1: bei einem materiellen oder immateriellen Endprodukt; 2: mit Planungsqualität; 3: mit Lenkungsqualität.
- Diagram/Mermaid erhält Knoten und Kanten, aber verliert hier die drei konzentrischen Bahnen, Phasenteilung und Ereignisgrenzen. Vorschlag: generisches ConcentricCycle mit Spuren, Phasensegmenten, Ereignismarkern und seitlichen Austauschpaaren. Keine Zahlenwerte erforderlich.

## qm-prinzip-des-qualitaetsmanagements-pdf-137
- PDF 137, Folie 147: überlappende Kreise: Prozesse oben, Verfahren links unten, Tätigkeiten rechts unten; großer QM-System-Kreis zentral überlappend, QM-Elemente als kleiner zentraler Kreis.
- Vier Zuordnungspfeile: Lieferantenbeurteilung → QM-Elemente; schriftliche Vergabe des Auftrags → Verfahren; Vorgehensweise bei Auftragsvergabe → Prozesse; Eingabe der Daten → Tätigkeiten.
- Kein Venn-/Überlagerungsdiagramm in Palette. Diagram-Flowchart verliert Schnittmengen; QuadrantMatrix passt nicht. Vorschlag: generisches OverlapDiagram mit Kreisen und externen annotierten Pfeilen. Keine Mengenanteile aus Kreisflächen ableiten.

## qm-prinzip-des-qualitaetsmanagements-pdf-138
- PDF 138, Folie 148: Pareto-Kombinationsdiagramm aus absteigenden Balken + kumulierter Linie, gemeinsame y-Achse „Fehlerkosten [%]“ von 0 bis 110, Tickschritt 10; x „Fehlerart“.
- Reihenfolge und gedruckte kumulierte Werte: Kratzer auf Zierblende 33,4; Montagefehler 57,2; Drehknopf schwergängig 75,3; Taste klemmt 84; Klebstoffreste 90,3; Verschmutzung 94,6; Verschraubung locker 97,6; Sonstige 100.
- Balkenhöhen aus Differenzen der gedruckten kumulierten Werte, ausdrücklich als abgeleitet markieren: 33,4; 23,8; 18,1; 8,7; 6,3; 4,3; 3,0; 2,4.
- ABC-Markierungen oben: A erste drei Kategorien, B Kategorien vier bis sechs, C letzte zwei. Vertikale Grenzlinien nach Kategorie 3 und 6.
- Quelle widerspricht sich: Fließtext nennt Fehlerhäufigkeit (erstes Drittel ca. 75 %), Achse Fehlerkosten; nicht still korrigieren.
- DataChartImpl unterstützt ausschließlich einheitliche Bar/Line/Area-Charts; kein ComposedChart, keine per-series type und keine Bereichsannotation. Vorschlag: type="composed", series[].type="bar|line", Datenlabels und category ranges; keine neue Library nötig.

## qm-prinzip-des-qualitaetsmanagements-pdf-145
- PDF 145, Folie 155: Badewannenkurve, y „Ausfallrate λ(t)“, x „Zeit t“, ohne numerische Ticks. Fallender Frühausfallbereich, flacher Zufallsausfallbereich, steigender Altersausfallbereich; zwei gestrichelte vertikale Phasengrenzen, „λ=f(t)“ innerhalb der Kurve (so in Quelle).
- Formel getrennt nativ: λ(t)=f(t)/(1−F(t)); Quelle bezeichnet f und F als Dichte/Verteilungsfunktion der Normalverteilung.
- DataChart benötigt erfundene numerische Stützwerte oder kalibrierte Rasterkoordinaten. Vorschlag: generische SchematicCurve mit explizit nichtmetrischer x-Achse und glatten Quellpfaden, alternativ kalibrierte Bildkoordinaten (als rekonstruiert kennzeichnen) in EconDiagram. Keine quantitative Interpretation der Form.

## qm-prinzip-des-qualitaetsmanagements-pdf-160
- PDF 160, Folie 170: technische bemaßte Relaisgehäusezeichnung im Prüfplan; Tabellen werden bereits mit DataTable rekonstruiert.
- Zeichnung: zwei Ansichten mit Maß- und Hilfslinien, Positionskreise 1–4 und gestrichelte Verweislinien. Gedruckte Maße u.a. 21,5; 61,2; 89; 33,8; 30,7; 45; 88,8 (vollständige Geometrie am Detailbild prüfen).
- Palette hat keine technische Zeichnung mit Maßpfeilen/Ansichten. Diagram ist kein gleichwertiger Ersatz. Vorschlag: generische DimensionedDrawing (Pfade, Ansichten, Maßketten, Positionsmarkierungen). Exakte Quellgeometrie aus Raster kalibrieren; keine mechanischen Maße ergänzen. Tabellenwerte im Topic sind davon unabhängig.

## qm-prinzip-des-qualitaetsmanagements-pdf-165
- PDF 165, Folie 175: Messvisualisierung Zylinderform (kein Foto/Software-Bedienelement): orange deformierte zylindrische Gitteroberfläche, fünf Ringprofile daneben und zwei Skalen.
- Gedruckte Paare Höhe mm / Profilabweichung μm: 480,0 / 0,63; 400,0 / 0,06; 300,0 / 0,58; 200,0 / 0,60; 20,0 / 0,60.
- Labels: „Zylinder zentriert“, „Zylinderform = 4.1 μm“, „Koaxialität = 2.4 μm“, „Gedreht: 0°“, „Gekippt: 15°“, „Gitter: 5°“. Maßstabsbalken links 5 μm / 5 μm; rechts 1 μm / 1 μm.
- Surface3D hat nur parametrisierte Standardflächen; Scene3D nur Punktwolken. Keine Messfläche aus fünf gedruckten Werten erfinden. Vorschlag: generische CylindricalMeasurement mit kalibrierter Oberflächengeometrie und Profilringen, gedruckten Labels. Daten im Topic zusätzlich als native Tabelle vollständig verfügbar.

## qm-prinzip-des-qualitaetsmanagements-pdf-168 und -169
- PDF 168/Folie 187: zwei Zeitdiagramme, y „rel. Qualität“, x „Zeit“, einzige y-Referenz 1. Links „keine Q-Lenkung“: stetiger Abfall von 1 bis null. Rechts „Q-Lenkung“: wiederholtes Absinken und Rücksprünge auf 1.
- PDF 169/Folie 188: links „Q-Lenkung und KVP“ mit ansteigender roter stufiger Qualitätskurve und zwei blauen ansteigenden Begrenzungen, „KVP“ zwischen ihnen. Rechts „Q-Lenkung, KVP und Innovation“: wie links, zusätzlicher deutlicher Sprung der roten Kurve und weiterer Anstieg; senkrechter Pfeil „Innovation“.
- Keine Zeit-/Qualitätswerte außer Referenz 1 gedruckt. DataChart darf keine erfundenen Zahlenreihen bekommen. Vorschlag: gleiche SchematicCurve wie PDF 145, mit nichtmetrischen Achsen, Sprüngen, Referenzlinie, mehreren Kurven und Pfeilannotation. Koordinaten aus Originalgrafik kalibrieren.

## Stand
Frühmeldung vor MDX-Bau. Marker-IDs entsprechen den Überschriften (bei 168 und 169 jeweils ein eigener Marker). Normale Topologien einschließlich Prüfmittelkreislauf und Ebenenmodell werden mit Diagram rekonstruiert; dafür keine neue Komponente nötig. Die Dynamisierungsstrategie wird als Zustandsgraph mit sämtlichen Wechselregeln nachgebaut.


## Abschließender Fidelity-/Quality-Pass · 24.11.2026

Ownership dieses Passes: PDF126,134,160,163,165. Sämtliche betreffenden Folien als Bilder erneut geprüft.

- PDF126/Folie133: kontinuierliche kalibrierte DataChart-Flächen des Koordinators erhalten. Y-Kurzlabel auf % reduziert, vollständiger Quellachsentitel im Source-Text erhalten; keine Kurvendaten geändert.
- PDF134/Folie144: geschätzte Bezierbögen durch direkte Rasterlinien-Digitalisierung der echten konzentrischen Kreisbögen, Pfeile, Ereignisgrenzen und Austauschschleifen ersetzt. Kleine isolierte Rasterzeichen entfernt, sämtliche Texte und Legenden nativ neu gesetzt, Kreislabels als einzelne auswählbare Zeichen entlang der Bahnen. Keine Messdaten; Layoutkoordinaten entsprechen dem Originalraster.
- PDF160/Folie170: beide technischen Ansichten einschließlich Bohrungen, Rastkonturen, gestrichelten Verweisen, Maß-/Hilfslinien aus Detailraster digitalisiert. Maße 21,5;61,2;89;83,8;45;33,8;30,7 und Positionsnummern1–4 als nativer Text; echte Positionskreise wiederhergestellt. 83,8 ist der Druckwert, die frühere Gap-Notiz 88,8 war ein Übertragungsfehler.
- PDF163/Folie173: zulässiger echter Software-Screenshot als vergrößerbarer Originalcrop assets/03-messsoftware-sinnbilder.png mit Alt-Text; Aufnahme enthält Symbolpalette, Taster und Dialogfelder. Kein Diagrammscreenshot als Ersatz.
- PDF165/Folie175: synthetische Zylinderform und generierte Ellipsen vollständig entfernt. Silhouette, reale gelbe Bandflächen, tatsächliches Gitter und fünf Ringprofile pixelweise in native semantische Pfade digitalisiert. warning-Token für gelbe Oberfläche mit Tonabstufungen, ink für Grid. Beschriftungen, Höhen/Profilwerte und Maßstäbe nativ. Keine neue Funktion, keine aus fünf Zahlen interpolierte Messoberfläche.

Visuelle Nachprüfung am isolierten Topic-Wrapper bei1440px hell und390px dunkel: keine Pageerrors, keine Seitenoverflows, keine SVG-Labelclips, Screenshot geladen. Abbildungen134/160/165 jeweils als Desktop-/Mobilscreenshot geprüft; dichte Originalzeichnungen besitzen bewusst einen lokalen horizontalen Scrollbereich, um alle Details lesbar zu halten. Dateien: tmp/qm/rendered/techniken-03-{134,160,165}-{1440,390}.png. Primäre Quellstrukturen im Vergleich erhalten; Rasterkonturen bleiben durch die Quellauflösung begrenzt. MDX separat erfolgreich kompiliert, Section-Anker stimmen. Der komplette App-Build verbleibt beim Koordinator.
