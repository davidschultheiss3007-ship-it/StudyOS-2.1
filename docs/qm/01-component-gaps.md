# QM 01 – zentrale COMPONENT-GAPs

Quelle: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, PDF-Seiten **1–43 (1-basiert)**. Alle Seiten als Bild geprüft. Ab PDF-Seite 18 gilt gedruckte Folie = PDF-Seite + 1. Keine Originalbilder verwenden. Diese Datei ist eine frühe Übergabe an die zentrale Library-Koordination; Builder verändert keine Komponenten.

## qm-bedeutung-der-qualitaet-pdf-11 – Input-/Output-Waagen

- **PDF 11 / Folie 11**, Titel: Veränderung der Qualitätsfokussierung von Unternehmen. Quelle im Bild: Benes, Groh 2011.
- Typ: zwei gegenübergestellte Waagen mit Fertigungs-/Marktumfeld, keine quantitative Skala.
- Linke Waage: Input unten links (große Menge Kugeln), Output oben rechts (kleinere Menge); rechts: Output unten links (große Menge), Input oben rechts (kleinere Menge). Kugelzahlen sind Illustration, **keine Messwerte**. Neben beiden Waagen vertikale „Erfolgsskala“, unten nach oben; keine numerischen Ticks. Jeweils Zuführung vom Input zum Fabrikgebäude; aus Fabrik fällt Output auf die andere Waagschale.
- Gemeinsame äußere Wolke: links „Konkurrenz“, „Zulieferer“, „Bedarf“, „Marktanteil“; oben „Markt / Markterfolg“; rechts „Kunde“ mit „Bedürfnisse“, „Forderungen“, „Erfahrung“, „Zufriedenheit“, „Kaufkraft“, „Image“, darunter „Allgemeinheit“.
- Innere Wolke „Unternehmensziel“: drei Spalten Produkt / Preis / Innovation; Strategie / Management / Marketing; Service / Qualität / U-Kultur. Gedankliche Verbindung zu beiden Fabriken.
- Geprüft: Diagram kann Knoten und Kanten, aber keine Waagen mit gegensätzlicher Input-/Output-Lage und Erfolgsskalen darstellen. Card/CompareCard würden den Abbildungstyp ersetzen.
- Vorschlag: generische `BalanceDiagram` oder Erweiterung einer zentralen Schema-Komponente mit Waagschalen, qualitativen Lasten und Umfeldgruppen. Keine erfundenen Zahlen.

## qm-bedeutung-der-qualitaet-pdf-12 – QTK-Dreieck

- **PDF 12 / Folie 12**, Titel „Das QTK-Dreieck“.
- Gefülltes Dreieck: oben Q = Quality / Qualität → „So gut wie möglich!“; unten links T = Time / Zeit → „So schnell wie möglich!“; unten rechts C = Costs / Kosten → „So günstig wie möglich!“.
- Drei Pfeile von den Ecken nach innen. Zentrum „Flexibilität = Erfolg“. Formel daneben exakt „Flexibilität / Erfolg = T x C x Q“; nativ über Formula gesetzt. Keine Achsen, Skalen oder Messwerte.
- Diagram zeigt die Drei-zu-eins-Beziehung, aber keine drei Eckdimensionen eines Dreiecks. QuadrantMatrix hat vier Felder, nicht drei.
- Vorschlag: generische `TriangleDiagram` mit cornerLabels, centerLabel und inwardArrows. Die Bezeichnung QTK und das verwendete Symbol C unverändert lassen.

## qm-bedeutung-der-qualitaet-pdf-27-achse – technische Achsschemata

- **PDF 27 / Folie 28**, untere Abbildung. Obere Ursachenstruktur wird bereits mit Diagram gebaut.
- Zwei technische Zeichnungen: links starre Längslenker-Konstruktion, rechts Querlenkerprinzip. Beide mit Rad/Federbein/Achsverbindung; links Labels „Federbein“, „Fahrtrichtung“ (Pfeil), „Achsträger“, „Federweg“ (vertikaler Pfeil am Rad). Rechts „Federweg“ (vertikal am Rad) und „Lenkbewegung“ (gebogener Pfeil am Rad). Keine Maße oder Zahlen.
- Links: starre Längslenker-Konstruktion ist platzsparend, erlaubt aber kein Einlenken der Hinterräder bei Kurvenfahrt; Wagenheck kann leichter ausbrechen. Rechts: Beim aufwendigeren Querlenkerprinzip werden Hinterräder in Kurven zum Mitlenken gezwungen.
- Die räumliche Gelenk-/Rad-/Achsträger-Struktur ist hier informativer Inhalt, kein Foto. Diagram/DecisionTree bilden keine mechanische Anordnung oder Bewegungsrichtungen ab. Scene3D/Surface3D sind fachlich festgelegte Finanz-/Funktionsdiagramme und passen nicht.
- Vorschlag: generische technische Schema-Komponente mit Rad/Achse/Gelenk-Knoten, Verbindern und Bewegungs-Pfeilen; alternativ zentrales annotierbares Schema-Primitiv. Nichts aus dem Original ausschneiden.

## qm-bedeutung-der-qualitaet-pdf-33 – gesellschaftliche Phasen mit Zielebenen

- **PDF 33 / Folie 34**, Quelle Benes, Groh 2011.
- Typ: vier von links nach rechts steigende Stufen/Spalten auf Zeitachse; y-Achse „Ziele“ ohne Zahlen, x-Achse mit **1945, 1960, 2010** (keine exakten Phasengrenzen ableiten).
- Spalten in Reihenfolge: Versorgungsphase: Grundbedürfnisse / Sicherheit / Entfaltung; Wachstumsphase: Wohlstand / Luxus / Macht; Qualitätsphase: Umwelt / Beschäftigung; Globalisierungsphase: Klima / Information / Wissen.
- Eigene untere Streifen je Spalte: Weltweite Anerkennung / Weltraum / Weltmarkt / Ressourcen.
- Zwei ansteigende überlagerte Pfeile: „Persönliche Ziele“ über den unteren Streifen; „Globale Ziele“ darunter. Keine numerischen Höhenwerte.
- Timeline verliert die steigenden Zielebenen und die zwei überlagerten Zielpfeile; DataChart würde fiktive Werte benötigen. EconDiagram kann Polygone, hat aber fixe Achsen und nicht ausreichend responsive mehrzeilige Gruppenlabels/Blockbeschriftungen.
- Vorschlag: generisches `PhaseDiagram` mit ordinalen Stufen, oberen/unteren Textgruppen, symbolischen Zeit-Ticks und zwei beschrifteten Trendpfeilen.

## qm-bedeutung-der-qualitaet-pdf-41 – Zehnerregel mit Prozess-/Folgenbändern

- **PDF 41 / Folie 42**, Titel „Zehnerregel“.
- Integrierte Kurve, linear skalierte y-Achse „Kostenfaktor / Fehler“, Ticks **0, 200, 400, 600, 800, 1.000**; horizontale Referenzlinie **1.000**.
- x-Achse „Ausprägung des Fehler“ (Quellwortlaut), darunter „Wertschöpfungsstufe“. Fünf aufeinanderfolgende qualitative Stufen, Kurvenlabels **0,1 / 1 / 10 / 100 / 1.000**. Keine Zwischenwerte erfinden oder aus einer theoretischen Funktion ergänzen; die Kurve ist schematisch.
- Oberes Band „Prozess“, fünf Kästen mit Pfeilen auf den Plot: (1) Kundenberatung / Auftragserteilung, (2) Auftragsmanagement / Ressourcenprüfung / Design, (3) Abstimmung / Realisierung, (4) Bereitstellung / Übergabe, (5) Betrieb beim Kunden.
- Unteres Band mit nach oben zeigenden Pfeilen: (1) Mehrfache Vertragsprüfung, (2) Vervollständigung Auftrag/Laufzeiten / Recherchezeiten, (3) Personal- u. Technikaufwand, (4) Reparatur / Austausch / Lieferverzug, (5) Reklamation / Rückruf / Marktanteile.
- DataChart kann die fünf Werte + Referenzlinie, jedoch keine kurvengebundenen Zahlenlabels, keine schematische glatte Kurve und keine ober-/unterhalb ausgerichteten mehrzeiligen Bänder. Getrennte Timeline und Tabelle wären kein Nachbau der integrierten Abbildung. EconDiagram hat ebenfalls keine Bänder und würde für eine Kurve zusätzliche Stützpunkte erfordern.
- Vorschlag: DataChart um `curve`, `labels` und gekoppelte obere/untere Annotation-Bänder erweitern oder generisches `AnnotatedProcessChart`. Lineare Originalskala erhalten; **nicht logarithmieren**.

## Weitere Grenzen vorhandener DataChart-API

Bei normalen Balkendiagrammen bleiben alle Zahlen statisch in unmittelbar zugeordneten nativen Datentabellen sichtbar. Die API besitzt derzeit keine `LabelList` und keine Kategorie-Rotation/Zeilenumbrüche. Das ist insbesondere für PDF 43 mit neun langen Kategorien relevant. Falls zentral bereits `valueLabels`/responsive Achsenlabels ergänzt werden, können diese in QM 01 genutzt werden. Kein eigener neuer Diagrammtyp nötig.
