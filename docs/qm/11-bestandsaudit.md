# QM · Qualitätsprüfung der vorhandenen Blöcke 01, 04 und 05

Stand: 24.11.2026. Eigenständige Gegenprüfung durch den Werkzeug-Builder; nicht der Autor der vorhandenen drei Topics. Maßstab: `TOPIC_BUILD_SPEC.md`, zentrale Learning-Palette sowie Referenzen AM05 und DS01. Prüfung ausschließlich gegen die gelieferten Quellen, keine externen Ergänzungen.

## Tatsächliche Prüftiefe

- **01:** Abbildungsinventar und relevante MDX-Abschnitte gelesen. Quellbilder im Detail bzw. Kontaktbogen geprüft: PDF 11, 13, 15, 16, 17, 18, 21, 22, 23, 25, 37, 38, 39, 41 und 43. Schwerpunkt: alle vier Einsparungsdiagramme, Audi-Auslieferungen, Herstellkosten, Preisakzeptanz, ROS/ROI, Zehnerregel, Erfolgsfaktoren und informative Bildbeispiele.
- **04:** Builderbericht und Rekonstruktionsdokumentation gelesen; Radar PDF 187/Folie 211 und SPC PDF 193/Folie 218 als Quellbilder mit den Diagrammdaten abgeglichen. Prozessbegriff, Service-/Wartungsablauf und SPC-Regelkreis im MDX auf sichtbare Vollständigkeits- und Strukturprobleme geprüft. Keine vollständige erneute Prüfung aller technischen Kanten der 20 Quellseiten.
- **05:** Inventar, Werteherkunft und Quellenprobleme gelesen; Quellbilder PDF 221/Folie 254, 222/Folie 255 und 225/Folie 258 mit ihren MDX-Datensätzen abgeglichen. Qualitätskosten- und Prozesswirkungsgradabschnitte auf Formeln, Datenherkunft, Unterschiede zwischen Übersicht und Details sowie Warnhinweise geprüft. Keine vollständige erneute Bildprüfung der übrigen Seiten.
- Zentrale App-Prüfung des Koordinators laut Übergabe: keine Laufzeit-/Diagramm-/Formelfehler oder Dokumentoverflows. Diese Resultate werden hier nicht als eigene Vollprüfung ausgegeben.

## Bewertung und umgesetzte Korrekturen

1. **P2, behoben – abgeschnittenes SVG-Label in 01:** Rechtes „Erfolgsskala“ in „Veränderung der Qualitätsfokussierung von Unternehmen“ lag mit Startanker außerhalb der ViewBox. Lokal auf x=1030 und Endanker gesetzt. Eigene Prüfung 1440 px hell / 390 px dunkel findet keine abgeschnittenen SVG-Textlabels mehr.
2. **P2, behoben – informatives echtes Foto fehlte in 01:** PDF 21/Folie 22 zeigt die mechanische Shift-Lock-Sperre. Das Foto wurde zuvor nur beschrieben. Originalausschnitt unter `assets/01-shift-lock.png`, Alt-Text, Vergrößerungslink und genaue Quellenangabe ergänzt; sämtliche vorhandenen Aussagen erhalten. Kein Diagramm als Bild verwendet.
3. **P2, behoben – räumliche Kernaussage der Gleisbau-Karikatur:** PDF 18/Folie 19 erhielt zusätzlich zur vollständigen Beschreibung eine native Beziehungsgrafik mit beiden Arbeitsabschnitten, nichtpassendem Übergang, herannahendem Zug und Person.
4. **P2, behoben – vier Begriffe der Haftungs-Karikatur:** PDF 23/Folie 24 erhielt zusätzlich zur vorhandenen CompareCard eine native Begriffsbeziehung zwischen Ursache, Wirkung, Produzent und Haftung. Die Einordnung behauptet keine zusätzliche Rechtsregel.
5. **Kein Änderungsbedarf – Elchtest-Karikatur:** PDF 25/Folie 26 illustriert den folgenden Text, ohne weitere Werte oder fachliche Diagrammstruktur. Nach unabhängiger Bildsicht durch den Normen-/Fidelity-Prüfer bleibt D plus vollständige Textbeschreibung zulässig. Entscheidung im Inventar präzisiert.

## Fachliche Befunde der Stichprobe

- **Kein Zahlen- oder Diagrammtypblocker in den geprüften Beispielen.** Balken bleiben Balken, gruppierte Daten bleiben getrennte Serien, die Audi-Auslieferungen und Zehnerregel bleiben Linien. Die dekorative 3D-Perspektive der Quellbalken enthält keine verlorene quantitative Dimension.
- 01: Einsparungswerte, Preis-/Kosten-/Rentabilitätswerte und Erfolgsfaktoren entsprechen den gedruckten Zahlen. Die drei nicht gedruckten Audi-Werte sind nachvollziehbar kalibriert und sichtbar als Rekonstruktion mit Unsicherheit bezeichnet. Die zusätzliche y-Achse ist ausdrücklich Lesehilfe.
- 04: Radarprofil entspricht der Quellform und Kategorie-Reihenfolge; Werte sind als gerundete Rasterrekonstruktion bezeichnet. SPC-Punktwerte passen zur gezeigten Reihe; der Widerspruch zwischen gedrucktem UEG-Label und gezeichneter Linienlage ist erhalten und benannt.
- 05: Leistungsanteile 66,97/13,09/11,10/8,84 und technische Kosten 1.926,6/997,1/709,8/50,7 stimmen mit den Quellbildern überein. Die rekonstruierten vier Jahresserien der neun Teilprozesse stimmen im Rahmen der angegebenen Raster-/Rundungsunsicherheit mit den sichtbaren Säulenhöhen überein. Die Kostenabweichung zwischen Übersicht und Detail wird sichtbar erklärt.
- Die Inhalte verwenden die zentrale Palette und statisch sichtbare Lernblöcke. Quellenlücken, historische Termine und Quellenwidersprüche werden nicht durch erfundene Inhalte überdeckt.

## Prüfungen nach 01-Korrektur

- MDX-Kompilierung mit den Projektplugins einschließlich des neuen Bildimports erfolgreich.
- Browser 1440 px hell / 390 px dunkel: Bild geladen, keine Laufzeitfehler und keine abgeschnittenen SVG-Labels. Das Foto passt sich der Inhaltsbreite an.
- Die isolierte Topic-Vorschau hat bei 390 px weiterhin breitenbedingten Text-/Formeloverflow im vorhandenen 01-Inhalt; die zentral geprüfte Gesamtansicht meldet keinen Dokumentoverflow. Dieser Unterschied wird nicht als bestandener isolierter Mobiltest verschwiegen. Es wurden keine globalen Layoutänderungen außerhalb des beauftragten Scopes vorgenommen.
- Abschließende Gesamtansicht-/Lint-/Build-Prüfung nach Integration erfolgt durch den Koordinator.
