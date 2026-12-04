# Wirtschaftsrecht · Gegenprüfung Vorlesungen 1–6

## Quellenabgleich

Vorlesungen 1–3 wurden durch den Builder aus allen 143 gerenderten Quellseiten
aufgebaut und anschließend durch Root gegengeprüft. Erhalten sind 31
Originalstationen, sämtliche Sachverhalte, Originalfragen, Normmerkmale,
Rechtsfolgen, Lösungen, Tabellen, Merksätze und Ausblicke. Die Seiten-/Stations-
und Ankerprüfung ist automatisiert nachvollziehbar. Zusätzlich wurden
Zahlen/Begriffe gegen die PDF-Texte geprüft; die lexikalische Prüfung wurde als
Suchhilfe benutzt, nicht als Ersatz für den fachlichen Abgleich.

Besonders geprüft: § 1 gegenüber § 2 HGB, Landwirtschaft und verselbständigter
Handelsbetrieb, Registerlage nach § 5, persönliche Bürgschaft gegenüber GmbH,
Rechtsschein und Gutgläubigkeit; die drei Publizitätsfälle des § 15;
Firma/Marke/Domain, Rechtsformzusatz, Firmenübertragung, Fortführungshaftung
und der fiktive NorthCloud-Registerauszug einschließlich aller vier Eintragungen,
Personen, Daten und Beträge. Die Quelle widerspricht sich bei VL2 Folien 26/28
hinsichtlich Anmeldung/Gerichtsfehler; der Konflikt bleibt sichtbar.

Vorlesungen 4–6 wurden durch einen anderen Builder unabhängig geprüft. Alle 172
Quellseiten wurden bildlich angesehen; die 169 Inhaltsseiten nach den Titelseiten
wurden zusätzlich pro Folienblock gegen Begriffe und Zahlen geprüft: keine
fehlenden Tokens. 38 Originalstationen bleiben vollständig erhalten. Die
Prüfung umfasst Erteilung/Umfang/Grenzen/Erlöschen von Vollmachten,
Handelsvertreter einschließlich Provision/Ausgleich sowie Handelsgeschäfte
einschließlich Abtretung, gutgläubigem Erwerb, Fixhandelskauf und Rüge.

## Lokale Qualitätskorrekturen

- Rückblicke und Lernziele als echte Listen statt dichtem Fließtext gesetzt.
- Direkt doppelte Quellenangaben entfernt; präzise Folienbezüge erhalten.
- Höchstbetragsrechnung des Handelsvertreterausgleichs (VL5, Folie 40) mit
  zentraler Formula-Komponente statt allein in Fließtext dargestellt.
- Diagramme behalten vollständige Knotenbeschriftungen und Verknüpfungen.
  `minWidth="content"` erhält die intrinsische Schriftgröße; breite Schemata
  bleiben innerhalb ihres Scrollbereichs vollständig erreichbar.
- Ein gemessener Fehler bei reduzierter Bewegung wurde zentral korrigiert:
  universelle Transition-Dauer 0,01 ms verfälschte Mermaids Messung auf etwa
  17.000 × 16.500 statt etwa 1.450 × 286 Einheiten. Mit 0 s bleibt die Geometrie
  korrekt. Der Eingriff deaktiviert Übergänge wie vorgesehen und ändert weder
  Diagrammcode noch fachlichen Inhalt.

## Tatsächliche Browserprüfung

Chrome/Playwright, Desktop 1440 × 1000 hell und Mobil 390 × 844 dunkel.
Vorlesungen 1–3: sämtliche 47 Figure-Blöcke pro Ansicht fotografiert und auf
Kontaktbögen angesehen; Diagrammtexte zusätzlich geometrisch auf mindestens
12 px geprüft. Vorlesungen 4–6: sämtliche Abschnitte und Figure-Blöcke in beiden
Ansichten fotografiert; 32/32/38 Diagramme geladen. Der zentrale Schlusslauf
prüft auch reduzierte Bewegung: keine Diagramm-/Laufzeitfehler, kleinen Labels,+doppelten IDs oder horizontalen Seitenoverflows. Breite Originalschemata und
Tabellen scrollen ausschließlich innerhalb ihres Darstellungsbereichs.

Die Referenzansichten AM Kapitel 5 und Data Science Kapitel 2 wurden in beiden
Themes daneben betrachtet: identische zentrale Typografie, Flächen, Rahmen,
Abstände und Callout-/Tabellenbausteine. Quellenbedingte Unterschiede zwischen
Normschemata, Datencharts und Fließtext wurden beibehalten.

Keine externen fachlichen Ergänzungen, keine geschätzten Diagrammwerte,
keine Rasterbilder von Tabellen/Schemata, keine Topic-Komponenten oder Topic-CSS.
Die eigenen Klausur-/Quizaufgaben liegen ausschließlich in den Assessmentdateien.
