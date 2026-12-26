# Gestaltung und Integration

## Entwirf für die konkrete Erkenntnis

Beginne mit der Aufgabe, die der Lernende lösen soll. Nutze das Skript als visuellen Ausgangspunkt. Wenn eine Darstellung dort bereits gut funktioniert, behalte ihre Logik. Andernfalls entwickle eine passendere Form. Diese Fragen sind Anregungen und lassen sich kombinieren oder überspringen.

- Lassen sich mehrere Fälle nach denselben Kriterien vergleichen? Richte sie in einer Tabelle oder Matrix an gemeinsamen Merkmalen aus.
- Ändert eine Bedingung den nächsten Schritt? Zeige Verzweigungen, Rückwege und Endpunkte etwa in einem Entscheidungsbaum. Für eine einzige kurze Regel kann ein Satz genügen.
- Geht es um Reihenfolge, Wechselwirkung oder Größenverhältnisse? Probiere einen Ablauf, Regelkreis, Zeitstrahl oder eine beschriftete Kurve.
- Erklärt eine Definition oder ein kurzer Absatz die Sache bereits klar? Lass ihn stehen. Eine Box kann eine wichtige Ausnahme hervorheben. Prüfe bei Serien ähnlicher Boxen, ob der Leser die Zusammenhänge selbst zusammensuchen muss.

Lass die gewählte Darstellung die Erklärung tragen. Ergänze Text dort, wo er beim Lesen, Anwenden oder Vermeiden eines Fehlers hilft. Erhalte zugängliche Textalternativen. Ein Nachweis in `coverage.json` rechtfertigt keine sichtbare Doppelung.

- **Original** · Übernommene informative Abbildungen gemäß `docs/TOPIC_BUILD_SPEC.md` §2.0 rekonstruieren. Achsen, Werte, Beziehungen und Ausnahmen prüfen. Für eine Handskizze nur fachlich unerhebliche Details vereinfachen und die Vereinfachung kenntlich machen.
- **Weiterentwicklung** · Eine Erläuterung direkt dort platzieren, wo die Entscheidung fällt. Ergänzungen eindeutig von Quelldaten trennen.
- **Freier Entwurf** · Gerade bei verstreuten Textinformationen eigene Diagramme, räumliche Modelle oder illustrierte Herleitungen entwickeln. Beispiel QM · Die zwei Gewichtungsstufen der Lieferantenbewertung können in einem selbst gezeichneten Bewertungsbogen zusammenlaufen. Alle vier Qualitätszahlen fließen zuerst in Qualität ein, Logistik erst in die Gesamtwertung. Eine Skizze darf keine unbelegten Größenverhältnisse suggerieren.

Nutze nach Bedarf freie Komposition, lokale React-Komponenten, SVG oder vorhandene Lernbausteine. Kein festes Raster. Beschriftungen, Kontraste, Textalternative und IDs auch im gemeinsamen Renderkontext prüfen. Erzeuge Grafiken lokal beim Bauen. Vermeide Laufzeitdienste. Formeln mit Variablen, Voraussetzungen, Einheiten und Interpretation. Zeige bei Rechenverfahren einen nachvollziehbaren Weg bis zur Entscheidung. Weitere Beispiele lohnen sich, wenn sie einen anderen Lösungsweg oder Grenzfall vermitteln.

## Integration

Orientiere dich am Modul `qualitaetsmanagement`. Arbeite in `hefteintrag/index.mdx` und `shared/quellen.js`. Binde den MDX-Default-Export als `module.Notebook` im vorhandenen Bundle ein, außerhalb der abschließbaren Topics. Setze `overviewId` nur bei registrierter Übersicht. Falls nötig in `src/pages/Module.jsx` den Gesamtansicht-Link an eine gültige Übersicht binden. Bestehende Navigation und Fortschritt testen.

Ordnerstruktur für weitere Module: Modulspezifisches liegt im Modul (`hefteintrag/index.mdx` mit `hefteintrag/figuren/`, ggf. `zusammenfassung/index.mdx` mit `zusammenfassung/figuren/`), von Hefteintrag und Zusammenfassung gemeinsam Genutztes in `shared/` (u. a. `shared/quellen.js`, `shared/figuren/`), modulübergreifend Genutztes in `src/components/learning/notebook/`. `shared/` importiert nichts aus `hefteintrag/` oder `zusammenfassung/`, und beide importieren nichts voneinander.

Verwende `NotebookParts.jsx`. Jede Leitfrage bekommt eine stabile `<section id="…">`. Schätze nach dem Rendern den Aufwand für Text, Formeln, Zeichnungen und Tabellen. Gleiche die Abschnittsangaben in `Zeitbudget` mit der Gesamtschätzung ab. Bei hohem Aufwand prüfe zuerst Redundanzen, schwer nachzuzeichnende Details und Nebenstoff. Erhalte die fachliche Aussage und aktualisiere die Schätzung bei Bedarf.

## Belege

- Verwende den QM-Helfer `cite(key)` mit statischen Schlüsseln. Bei mehreren Dokumenten Schlüssel wie `cite('skript2-58')` verwenden. Exportiere `references` als Objekt aus `shared/quellen.js`. Sichtbares Label etwa „Kap. 1 · PDF S. 58 · F. 60“, Titel mit Topic und Abschnitt. Originalkapitel und StudyOS-Kapitel bei Abweichung unterscheiden.
- `href` führt zu `/topic/<moduleId>/<topicId>#<sectionId>`. IDs aus vorhandenen Metadaten ableiten. Fehlt ein sachlich passendes Ziel, in der lokalen cite-Funktion bei fehlendem href das vollständige Label im Lesemodus ausgeben. Dafür `useCopyMode` in einer kleinen React-Komponente verwenden. Das zentrale `Cite` blendet Einträge ohne href aus. Fehlende Ziele im Bericht ausweisen.
- Belege an die Aussage, Grafik, Formel oder Rechnung setzen. Ein gemeinsamer Beleg genügt bei gleicher Grundlage, sonst zeilenweise zuordnen. Eigene Herleitungen über `Abgeleitet` markieren. Quellfehler mit Originalwert, Kontrolle und Auswirkung erklären.
- `NurLesen` für Kontext. Im Abschreibmodus müssen Definitionen, Anwendungen, notwendige Beispiele, Annahmen und Warnungen erhalten bleiben, auch wenn Belege und Herleitungslabel wegfallen. Keine Lösung hinter Interaktionen verstecken.
