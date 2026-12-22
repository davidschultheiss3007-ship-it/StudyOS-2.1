# Gestaltung und Integration

## Entwirf für die konkrete Erkenntnis

Was soll auf einen Blick verständlich werden? Welche Beziehung übersieht man beim Lesen? Entwirf bei komplexen Stellen mehrere plausible Lösungen und wähle nach Lernwert, Quellentreue und Aufwand beim Abschreiben. Keine Pflicht zur Variation. Gleiche Anordnungen können Vergleiche erleichtern. Prüfe den Rhythmus der gesamten Seite.

- **Original** · Übernommene informative Abbildungen gemäß `docs/TOPIC_BUILD_SPEC.md` §2.0 rekonstruieren. Achsen, Werte, Beziehungen und Ausnahmen prüfen. Für eine Handskizze nur fachlich unerhebliche Details vereinfachen und die Vereinfachung kenntlich machen.
- **Weiterentwicklung** · Eine Erläuterung direkt dort platzieren, wo die Entscheidung fällt. Ergänzungen eindeutig von Quelldaten trennen.
- **Freier Entwurf** · Gerade bei verstreuten Textinformationen eigene Diagramme, räumliche Modelle oder illustrierte Herleitungen entwickeln. Beispiel QM · Die zwei Gewichtungsstufen der Lieferantenbewertung können in einem selbst gezeichneten Bewertungsbogen zusammenlaufen. Alle vier Qualitätszahlen fließen zuerst in Qualität ein, Logistik erst in die Gesamtwertung. Eine Skizze darf keine unbelegten Größenverhältnisse suggerieren.

Nutze nach Bedarf freie Komposition, lokale React-Komponenten, SVG oder vorhandene Lernbausteine. Kein festes Raster. Beschriftungen, Kontraste, Textalternative und IDs auch im gemeinsamen Renderkontext prüfen. Erzeuge Grafiken lokal beim Bauen. Vermeide Laufzeitdienste. Formeln mit Variablen, Voraussetzungen, Einheiten und Interpretation. Pro Verfahren **eine** vollständige Musterrechnung vom gegebenen Wert bis zur fachlichen Entscheidung; weitere Skriptbeispiele bleiben im Topic und werden nur verlinkt. Formuliere knapp in Stichpunkten, kurzen Sätzen oder kompakten Tabellen statt in Fließtextwänden und vermeide eine zweite Erklärung derselben Grafik oder Tabelle.

## Integration

Orientiere dich am Modul `qualitaetsmanagement`. Arbeite in `hefteintrag.mdx` und `heftquellen.js`. Binde den MDX-Default-Export als `module.Notebook` im vorhandenen Bundle ein, außerhalb der abschließbaren Topics. Setze `overviewId` nur bei registrierter Übersicht. Falls nötig in `src/pages/Module.jsx` den Gesamtansicht-Link an eine gültige Übersicht binden. Bestehende Navigation und Fortschritt testen.

Verwende `NotebookParts.jsx`. Jede Leitfrage bekommt eine stabile `<section id="…">`. Halte das vorab festgelegte Abschreib-Budget als verbindliche Leitplanke ein (Standard für ein volles Modul: **4–6 Stunden** bzw. ca. **4.000–6.000 Wörter** im Abschreibmodus, ohne `NurLesen`). Schätze nach dem Rendern die reale Abschreibzeit anhand von Text, Formeln, Zeichnungen und Tabellen, dokumentiere die Schätzgrundlage und gleiche `Zeitbudget` je Abschnitt sowie die Gesamtsumme nach der Korrektur gegen das Zielbudget ab. Wächst das Heft über das Budget hinaus, straffe Formulierungen oder verschiebe Nebenstoff in `NurLesen` bzw. zurück ins Topic, statt das Budget still zu erhöhen.

## Belege

- Verwende den QM-Helfer `cite(key)` mit statischen Schlüsseln. Bei mehreren Dokumenten Schlüssel wie `cite('skript2-58')` verwenden. Exportiere `references` als Objekt aus `heftquellen.js`. Sichtbares Label etwa „Kap. 1 · PDF S. 58 · F. 60“, Titel mit Topic und Abschnitt. Originalkapitel und StudyOS-Kapitel bei Abweichung unterscheiden.
- `href` führt zu `/topic/<moduleId>/<topicId>#<sectionId>`. IDs aus vorhandenen Metadaten ableiten. Fehlt ein sachlich passendes Ziel, in der lokalen cite-Funktion bei fehlendem href das vollständige Label im Lesemodus ausgeben. Dafür `useCopyMode` in einer kleinen React-Komponente verwenden. Das zentrale `Cite` blendet Einträge ohne href aus. Fehlende Ziele im Bericht ausweisen.
- Belege an die Aussage, Grafik, Formel oder Rechnung setzen. Ein gemeinsamer Beleg genügt bei gleicher Grundlage, sonst zeilenweise zuordnen. Eigene Herleitungen über `Abgeleitet` markieren. Quellfehler mit Originalwert, Kontrolle und Auswirkung erklären.
- `NurLesen` für Kontext. Im Abschreibmodus müssen Definitionen, Anwendungen, notwendige Beispiele, Annahmen und Warnungen erhalten bleiben, auch wenn Belege und Herleitungslabel wegfallen. Keine Lösung hinter Interaktionen verstecken.
