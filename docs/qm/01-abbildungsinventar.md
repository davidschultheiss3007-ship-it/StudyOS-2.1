# QM 01 – vollständiges Abbildungsinventar vor dem MDX-Bau

## Quellenbasis und Verfahren

- Maßgeblich: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, **PDF-Seiten 1–43, 1-basiert**, V 2.0 / Oktober 2025, Prof. Dr. Markus Kleinschwärzer, HDBW.
- Jede der 43 Seiten wurde mit PyMuPDF gerendert und einzeln als Bild angesehen (`tmp/qm/01/page-01.png` bis `page-43.png`). Textebenen sind nur Hilfsmittel; zahlreiche Sachinhalte sind eingebettete Rasterabbildungen.
- Inventar vor Erstellung der MDX-Datei angelegt. Diagramme und Schemata sind native Nachbauten. Ein echtes informatives Bauteilfoto (PDF 21 / Folie 22, Shift-Lock-Sperre) wird gemäß Weg C als Originalausschnitt mit Alt-Text und Vergrößerungslink gezeigt. Ständig wiederkehrende HDBW-Logos und Gestaltungsbalken sind Weg D auf sämtlichen Seiten.
- A = natives Datendiagramm/Tabelle/Formel; B = natives Schema mit gleicher Struktur; D = Deko weggelassen. Informative Karikaturen werden ausdrücklich textlich erklärt. Qualitative geometrische Nachbauten mit `SchematicFigure` sind als **schematisch, nicht maßstäblich** gekennzeichnet. Nur Layoutkoordinaten, keine erfundenen Messwerte.
- Neue zentrale API des Koordinators wird genutzt: DataChart `valueLabels`, `curve`, `minWidth`; `SchematicFigure`. Keine Änderungen an zentralen Komponenten.

## Vollständige Seitenliste

| PDF | Gedruckte Folie | Inhalt/Abbildung, vollständiger Datensatz bzw. Struktur | Weg / Umsetzung |
| --- | --- | --- | --- |
| 1 | 1 | Titel QM; HDBW; Prof. Dr. Markus Kleinschwärzer; V 2.0 / Oktober 2025. Campus-/Personenfotos und Logo ohne Sachstruktur. | Text; Fotos/Logo D |
| 2 | 2 | Vorlesungsstruktur 0 Überblick; 1 Bedeutung: Erfolgsfaktor, Entwicklungstendenzen, Erfolgsfaktoren Unternehmensführung; 2 Eigenschaften: Eigenschaften, Einflussfaktoren, Bewertungsprinzip; 3 Prinzip: Elemente, Ebenen, Aufgaben, Qualitätslenkung; 4 Prozesse: Basis, definieren/bewerten/lenken, Prozesskettenabsicherung. | B, gegliederte Kapitelkarten |
| 3 | 3 | Fortsetzung: 5 Strategien: Ziele/Abhängigkeit, KVP, Six Sigma; 6 Techniken: FMEA, QFD, Benchmarking, Poka Yoke, BSC; 7 Werkzeuge: Q7, M7, Zusammenwirken QT/QW; 8 Normen/Systeme: Aufgaben/Arten, Gründe/Aufbau/Einführung, normative Grundlagen, integrierte Systeme, TQM/Business Excellence. | B, Kapitelkarten |
| 4 | 4 | Kapiteltrenner Überblick / Informationen zur Veranstaltung, keine weitere Abbildung. | Text, mit Überblick zusammengeführt |
| 5 | 5 | Tabelle Prüfung: Klausur, 90 Minuten, HDBW Prüfungsplan WS 25/26, Freitext, keine Hilfsmittel, Prüfung 100 %. | A, DataTable |
| 6 | 6 | Drei Kompetenzblöcke: QM-Grundlagen/praxisbezogene Anwendung/Systemdurchführung; umfassende Systeme/TQM-Konzepte, Strategien, Instrumente, Prozesse, Qualitätspreise/Bewertungsmodelle; globale Systeme/Umsetzung/Bedeutung/Konzepte/Lösungsvarianten. | Text, drei Cards |
| 7 | 7 | Zehn Literaturpositionen; vollständig im Topic, einschließlich historischer DIN-Angabe und bibliografischer Schreibweisen. | Text, Liste; keine Bildabbildung |
| 8 | 8 | Kapiteltrenner Bedeutung der Qualität, Titelfotos wie PDF 1. | Text; D Fotos |
| 9 | 9 | Kapitelagenda: Qualität als Erfolgsfaktor; Entwicklungstendenzen; Erfolgsfaktoren Unternehmensführung. | B, drei Gruppen |
| 10 | 10 | Qualität / Faktor der Wettbewerbsfähigkeit im Zentrum mit vier auswärts gerichteten Armen: oben Gewinn, rechts Markterfolg, unten Kunde, links Image. | B, Diagram |
| 11 | 11 | Umfeld-/Unternehmensziel-Wolken, zwei Input-/Output-Waagen und Erfolgsskalen. Vollständige Labels/Topologie in 01-component-gaps.md. | B, SchematicFigure; vorheriger Gap pdf-11 |
| 12 | 12 | QTK-Dreieck: Q oben, T unten links, C unten rechts; drei Pfeile ins Zentrum Flexibilität = Erfolg. Qualitäts-/Zeit-/Kosten-Leitsätze; Formel T × C × Q. | B SchematicFigure + A Formula; vorheriger Gap pdf-12 |
| 13 | 13 | Säulen: Verringerung der Fehlerverhütungskosten. Kategorien Ja/Nein/unbekannt = **29/42/29 %**; y 0–60 in 10er-Schritten; x Kosteneinsparung. Quelle BeVo1.0. | A, DataChart bar, Datenlabels |
| 14 | 14 | Exakte inhaltliche Wiederholung von PDF 13, nur Fußnummer anders. | A, dieselbe einmalige Abbildung mit Doppelbeleg |
| 15 | 15 | Säulen: Verringerung der Prüfkosten; Ja/Nein/unbekannt **24/57/19 %**, gleiche Achsen. | A, DataChart bar |
| 16 | 16 | Säulen: Verringerung der Fehlerkosten; Ja/Nein/unbekannt **51/26/23 %**, gleiche Achsen. | A, DataChart bar |
| 17 | 17 | Säulen: Verringerung Durchlauf-/Auftragsabwicklungszeiten; Ja/Nein/unbekannt **32/52/16 %**. Original x-Achse heißt dennoch Kosteneinsparung. | A, DataChart bar; Quellbesonderheit sichtbar |
| 18 | 19 | Karikatur: getrennte Gleisbautrupps, nicht zusammenpassende Schienen, herannahender Zug, ratlose Person im Übergang; Nichtqualität als Unternehmensrisiko. Quelle Benes, Groh 2012. | B: native Beziehungsdarstellung zweier Arbeitsabschnitte und ihres nichtpassenden Anschlusses; vollständige textliche Bildbeschreibung erhalten. Keine Cartoon-Dekoration nachgebaut. |
| 19 | 20 | Baum vom F&E-Erfolg (Leistung, Entwicklungszeit, Kosten, Qualität) zu fünf Herstellern: Audi (3 Probleme), Mercedes (4), Opel (Astra Brandgefahr, Reklamationsverlust 1996 DM 700 Mio.), VW (Golf; Verpuffung 5-Zylinder, B-Säulen, Heizung), Mikro-Compact-Car (Smart Fahrverhalten). Vier Pressebelege. | B, Diagram + vollständige Herstellerdetails |
| 20 | 21 | Audi USA 1985–86: Qualitätsproblem unerklärliches Anfahren Automatik → tödlicher Unfall → Analyse kein technischer Defekt, Verwechslung Brems-/Gaspedal; Fußnote Audi AG/Virginia Polytechnic/Institut des US-Verkehrsministeriums. | B, Diagram |
| 21 | 22 | Konstruktiv Entwicklung Sperre Shift Lock → marktbezogen 130.000 Nachrüstungen, 80 Mio. Dollar Werbung, hohe Neuwagenrabatte; zusätzlicher Pfeil zur Fotoabbildung der Sperre. | B, Diagram; C, echtes Bauteilfoto als `assets/01-shift-lock.png` mit Alt-Text, Vergrößerungslink und Erklärung. Maßstab unverändert, keine Maßwerte abgeleitet. |
| 22 | 23 | Misstrauen/Unterstellung, Imageverlust, Absatzeinbruch. Liniengrafik Audi-Auslieferungen USA: x **1985,86,88,90,91,92,93,94,95,96,2002**, gleichabständige Kategorien; keine sichtbare y-Achse/-Ticks. Gedruckt: **74.000;58.000;22.900;21.100;[nicht beschriftet];14.800;[nicht beschriftet];12.600;[nicht beschriftet];27.400;85.700**. Mitte März 1986 US-TV-Berichte Audi 5000. | A, DataChart line; drei fehlende Werte kalibriert rekonstruiert, siehe unten; zusätzliche numerische y-Achse als Lesehilfe gekennzeichnet |
| 23 | 24 | Informative Karikatur: Wirkung Unfall, Ursache defektes Teil, Produzent, Haftung/Gericht. Quelle Benes, Groh 2011. | B: vier Bildfunktionen in CompareCard und nativer Begriffsbeziehung erhalten; keine über die Quellabbildung hinausgehende rechtliche Behauptung. |
| 24 | 25 | Haftung USA, 8 Tabellenzeilen: 1,2 Mrd. Dollar März 2014 Justizministerium/Toyota; 1,2 Mrd. Aug 1999 Anderson/GM; 262,5 Mio. Okt 1997 Jimenetz/Chrysler; 173,9 Mio. Juli 1998 White/Ford; 150 Mio. Jan 1993 Hardy/GM; 106,8 Mio. Nov 1983 Durill/Ford; 105,2 Mio. Feb 1993 Moseley/GM; 100 Mio. Sept 1998 Kiefer/Chrysler; alle Vorwürfe vollständig im Topic. Dollarfoto D. Quelle auto-motor-sport 19/99 trotz 2014-Zeile. | A, DataTable; Quelleninkonsistenz markiert |
| 25 | 26 | Karikatur A-Klasse kippt beim Ausweichversuch zwischen Pylonen. | D: illustrative Zeichnung ohne zusätzliche Daten oder fachliche Struktur; vollständige textliche Bildbeschreibung erhalten (Fidelity-Entscheidung nach unabhängiger Bildsicht). |
| 26 | 27 | A-Klasse: Entwicklung/Änderung/Umrüstung; ESP geschätzt 100 Mio./Jahr (keine Währung an dieser Zahl); Marketing; entgangener Gewinn Extra; Aktie vorübergehend bis −14 %; geschätzter Absatzverlust 1998 −20 %; Gesamtschaden geschätzt 600–800 Mio. Euro und Imageverlust. Kontext 1,3 Mrd. Euro Investitionen, Tausende Arbeitsplätze; Modellpolitik, ESP alle Modelle, 700.000 Fahrzeuge/Jahr; fragliche Zusatzwirkungen durch Fragezeichen. | B, Diagram + Details/Fragezeichen |
| 27 | 28 | Ursachenstruktur: keine Erfahrung Frontantrieb, fehlender Elch-Ausweichtest Lastenheft, verkürzte Entwicklungszeit, Kostenvorgabe, Simulationsunsicherheit, Simulator, verkürzte Erprobung, veraltete Hinterachse, Kippen; 3 Fußnoten. Darunter zwei Achsschemata mit Federweg/Federbein/Fahrtrichtung/Achsträger/Lenkbewegung. | B, Diagram + SchematicFigure; vorheriger Gap pdf-27-achse |
| 28 | 29 | Lufthansa: Updatefehler 23.09.04 4.30 Uhr; Qualitäts-Einflüsse → Ursache → Auswirkungen und Beeinträchtigungen; 8 Stunden, 6.000 Gäste, 60 gestrichene Flüge, 46 Gesellschaften; sämtliche weiteren Folgen und acht genannte Gesellschaften im Topic. | B, Diagram + gegliederte Listen |
| 29 | 30 | Codex Hammurabi ca. 3.700 Jahre: Lohn 2 Shekel/Sar; **1 Shekel = 360 Weizenkörner = 9,1 g; 1 Sar = 14,88 qm**; vier historische Vorschriften inkl. Todesfolge/Sohn/Sklave/Eigentum. | Text + A Formula; historische Regeln, keine heutige Rechtsauskunft |
| 30 | 31 | Zünfte Gold-/Silberschmiede: Stadtzeichen, Bestellung zweier Meister alle 6 Monate, unangemeldete Feingehaltskontrolle, Zerbrechen/Strafe, Sanktionen Verfälschung und Edelmetallbetrug. | Text, vollständig gegliederte Card |
| 31 | 32 | General Regulativ Friedrich Krupp 1879: oberstes Qualitätsziel, beste Roh-/Hilfsstoffe, zweckmäßige Maschinen, vollkommene Methode, Voraussicht/Ausführung/Kontrolle ohne Stockung/Überraschung, vorbereitete Bedürfnisbefriedigung. | Text, drei Blöcke |
| 32 | 33 | Fabrikanten Bosch/Krupp/Daimler/Siemens/Rolls; vollständiger Robert-Bosch-Leitsatz zu Willen/Überlegung/Versuchen/Technik/Rohstoffen/Name. | Text, Card |
| 33 | 34 | Gesellschaftliche Ziele: vier Stufen Versorgung/Wachstum/Qualität/Globalisierung mit allen Labels, zwei Zielpfeilen, Jahresmarken 1945/1960/2010. | B, SchematicFigure; vorheriger Gap pdf-33 |
| 34 | 35 | Hersteller- vs Kundenmarkt: vier Zeilen Kennzeichen/Kaufentscheid/Strategie/Vorrang, alle Inhalte; Zeitpfeil 1960 → 1980. | A, DataTable + Zeitpfeil |
| 35 | 36 | Gruppenarbeit Industrie 4.0: Marktorientierung und QM-Auswirkung, Kennzeichen/Kaufentscheid/Strategie/Vorrang; visualisieren/präsentieren; **45 min**. Keine Musterlösung vorhanden. Gruppen-Clipart D. | Exercise ohne erfundene Lösung; Aufgabenhinweise statisch sichtbar |
| 36 | 37 | Einzelinteresse ↔ Gesamtinteresse; Kunde ↔ Allgemeinheit, Kunde ↔ Produzent, Produzent ↔ Allgemeinheit; Kunde ↔ qualitätsrelevante Interessen; Produzent → qualitätsrelevante Interessen. Alle Interessenslisten übernommen. | B, Diagram + drei Cards |
| 37 | 38 | Gruppierte Säulen: x Marktanteil niedrig bis 25 % / 25–60 % / hoch über 60 %; Serien relative Qualität niedrig bis 33 % / 33–67 % / hoch über 67 %. Je x Werte **104/104/104;102/102/103;100/100/101**. y rel. Kosten **98–104** Schritt 1. Quelltitel sagt Material, Achse aber Marktanteil. | A, DataChart bar, Legende als dritte Kategorieachse, keine dekorative Perspektive; Warnhinweis |
| 38 | 39 | Säulen Preisakzeptanz: x rel. Qualität **5,4,3,2,1**; y rel. Preis % **94–110** Schritt 2; Werte **100,101,103,106,109**. 5=niedrig,1=hoch. | A, DataChart bar |
| 39 | 40 | Gruppierte Säulen: x niedrig,20,40,60,80,hoch; Daten **leer;7/13;7/13;9/21;9/23;12/31**, ROS/ROI %. y **0–35** Schritt 5. „niedrig“ ist Achsenmarke ohne Paar, **kein Nullwert**. | A, DataChart bar; erster Datensatz null |
| 40 | 41 | Tabelle kurzfristig: Reklamation/Garantie/Nacharbeit-Verschrottung/Rückruf/Prozesseffizienz; mittelfristig: Produkthaftung/Rentabilität/Preisniveau/Kundenzufriedenheit; langfristig Image/Marktanteil/Wettbewerbsfähigkeit/Kundenloyalität. | A, DataTable, leere Quellzellen bleiben leer |
| 41 | 42 | Zehnerregel, fünf Prozess- und Folgenkästen; Kurve Werte **0,1;1;10;100;1.000**, lineare y-Ticks **0,200,…,1.000**, Referenz 1.000, genaue Labels siehe Gap-Datei. | A DataChart line mit monotone als schematischer Verbindung + zwei ausgerichtete native Bänder; vorheriger Gap pdf-41 |
| 42 | 43 | Globale Sichtweise: Qualität in Mitte, wechselseitig globale Sicherheit oben, Klima/Umwelt links, Ressourcen rechts, Lebensniveau unten. Quelle Benes, Groh 2014. | B, Diagram |
| 43 | 44 | Säulen eingeschätzte Erfolgsfaktoren: Produktqualität **24,41**, Mitarbeiterqualität **19,11**, Kundenorientierung **16,18**, Flexibilität **10,32**, Innovation **7,11**, Führung **6,14**, Marketing **5,86**, effektive Prozesse **5,72**, Unternehmenspolitik **5,16**; Prozent y **0–25** Schritt 5; Quelle BeSu04. | A, DataChart bar, breite vollständig beschriftete Kategorien + Datentabelle |

## Rekonstruktion der drei nicht gedruckten Audi-Werte (PDF 22 / Folie 23)

Keine Vektordaten vorhanden: Die Kurve ist Bestandteil einer Rasterabbildung. Kalibrierte Pixelauswertung des gerenderten Bildes bei Faktor 1,3 (1095 × 774 Pixel): rote Rautenmittelpunkte, Farbbedingung R > 90 sowie R > 1,25G und R > 1,25B, lokale Fenster um die jeweiligen Punkte. Regressionskalibrierung an **allen acht gedruckten Zahlen**:

`Auslieferungen = −216,96602393041684 × Pixel-y + 145311,7979896632`.

| Jahr | Pixel-x/y (Raute) | rekonstruierter Wert, auf 100 gerundet |
| --- | --- | --- |
| 1991 | 702 / 619,8421 | ca. 10.800 |
| 1993 | 760,6316 / 602,4737 | ca. 14.600 |
| 1995 | 819,8 / 594,65 | ca. 16.300 |

Gegenprobe: größte Abweichung der Kalibrierung an einem gedruckten Referenzwert etwa **435 Fahrzeuge** (Raster-/Zeichnungsungenauigkeit). Daher nur Verlaufshilfe, **keine exakten historischen Absatzdaten**, Unsicherheit grob ±500. Gedruckte Werte werden niemals durch Regression ersetzt. Die Quell-x-Achse ist kategorial trotz ungleicher Jahresabstände. Die Darstellung bleibt kategorial.

## Quellprobleme und bewusste Grenzen

1. Gedruckte Folie 18 fehlt im zugewiesenen PDF-Bereich; keine Seite ergänzen oder umnummerieren.
2. PDF 13/14 identisch; einmalige Wiedergabe, beide Seiten belegt.
3. PDF 17 nennt bei Zeitverkürzung auf der x-Achse weiterhin „Kosteneinsparung“.
4. PDF 24 nennt auto-motor-sport 19/99, enthält aber einen Fall März 2014. Nicht extern auflösen.
5. PDF 26 verwendet historische Schätzungen; „100 Mio./Jahr“ ohne Währung, während andere Zahlen explizit Euro haben.
6. PDF 35 enthält keine Lösung; nicht erfinden.
7. PDF 37: Überschrift „Material“, Diagrammachse „Marktanteil“. Letztere wird originalgetreu übernommen.
8. PDF 39: „niedrig“ trägt keine Messwerte, nicht mit 0 auffüllen.
9. Literaturangaben und historische Fallbeschreibungen sind Angaben der Quelle, nicht aktualisiert/verifiziert. Keine externen Fakten.

## Übergabe

Die ursprünglich fünf Grafik-Gaps sind mit der nachträglich zentral bereitgestellten API lösbar; Stand der Umsetzung und verbleibende Grenzen werden in `01-component-gaps.md` / `01-builder-bericht.md` fortgeschrieben. Separate Fidelity-, Quality- und Exam-Teamrollen sind laut Koordinator später auszuführen. Keine Assessment-Datei durch diesen Builder.
