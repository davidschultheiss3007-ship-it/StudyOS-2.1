# QM 04 · Builder-Übergabe

## Rolle und Scope

- Builder-Arbeit durch den Koordinator selbst gemäß `studyos-pdf-topic-builder`, auf ausdrückliche Umsteuerung wegen ausgeschöpfter Unteragent-Slots.
- Keine Unteragenten gestartet. Eigenständige Fidelity-, Quality- und Exam-Rollen werden anschließend vom Nutzer organisiert. **Kein unabhängiges Audit behauptet.**
- Geschrieben: `04-qm-prozessmanagement.js`, `04-qm-prozessmanagement.mdx`, `docs/qm/04-abbildungsinventar.md`, `docs/qm/04-component-gaps.md`, dieser Bericht. Temporäre Render-/Kalibrierungs-/Builderdateien ausschließlich unter `tmp/qm/04-*`.
- Keine Registrierungen, gemeinsamen Komponenten oder TASK_LOG geändert; keine Commits/Branches/Pushes. Paralleländerungen anderer Beteiligter unangetastet.

## Ergebnis

- Topic-ID **qm-prozessmanagement**, acht übereinstimmende Section-Anker und Metadaten; geschätzte Lernzeit 75 Minuten als redaktionelle Schätzung.
- Vollständiger inhaltlicher Nachbau von PDF-Seiten **174–193**, gedruckte Folien **193, 194, 196–198, 200, 202–205, 207–209, 211–214, 216–218**.
- Alle 20 Seiten als Bilder angesehen; dauerhaftes vollständiges Inventar angelegt, bevor die MDX-Datei geschrieben wurde.
- Acht SchematicFigure, 13 Diagram und zwei DataChart; dazu Definitionen, Vergleiche, Ziele der sechs Ebenen, Quellbeispiele und genaue Section-Quellen.
- Alle sechs früh gemeldeten COMPONENT-GAPs mit den inzwischen zentral verfügbaren APIs umgesetzt. **Keine offene Library-Lücke, kein verbleibender COMPONENT-GAP-Marker.** Schematische Geometrie ausdrücklich als Layout gekennzeichnet. Kein Screenshot/Bildasset im Inhalt.
- Radar aus kalibriertem Raster auf sichtbare Einerschritte rekonstruiert: **9 / 5 / 7 / 4 / 7 / 7 / 5 / 8 / 9 / 3 / 4 / 7** ab oben im Uhrzeigersinn. Methode, Pixelbefund und Rundung im Inventar dokumentiert.
- SPC-Punktwerte aus Achsen kalibriert: **29,60 / 29,50 / 29,54 / 29,44 / 29,50 / 29,40 / 29,36 / 29,30**; gedruckte Grenzen und abweichende gezeichnete Linienlage getrennt behandelt.

## Prüfungen und ausstehende zentrale QA

- Einmalige erfolgreiche direkte MDX-Kompilierung mit den Projekt-Plugins `remark-gfm`, `remark-math`, `rehype-katex` und dem MDXProvider-Vertrag.
- Metadaten importiert; acht Anker stimmen exakt überein, keine Duplikate. JSON-Geometrie aller acht Schemata parsebar. Ergebnis: **8 Sections / 8 Schemata / 13 Diagramme / 2 Charts / 0 Gap-Marker**.
- Der Nutzer meldet aus isolierter Browser-Vorschau: **8 Sections, keine Laufzeit-/Diagrammfehler, kein Mobile-Seitenoverflow**. Nicht als eigener unabhängiger Browsercheck ausgegeben.
- Konkreter zentraler Browserbefund „Kunde“ rechts im Turtle-Modell: korrigiert auf **x=990, anchor=end**, innerhalb der **1000** breiten ViewBox. Das ist die letzte kleine Änderung nach dem Kompilierungscheck, betrifft nur gültige deklarative Geometrie. Zentral erneut auf Label-Clipping prüfen.
- Umfangreiche Diagramme/Radar/Regelkarte besitzen `minWidth`; SchematicFigure behält standardmäßig `minWidth=width`. Lokales Scrollen erhält lesbare Labels.
- Gemäß letzter Nutzerweisung keine wiederholten Vorabtests, kein globaler Build/Lint und kein zusätzlicher lokaler Browserlauf. Zentrale Integration, Build/Lint, automatische Label-Clipprüfung und Desktop-hell/Mobil-dunkel-Quellenvergleich stehen aus.
- Assessment-JSON bewusst noch nicht erstellt: die frische Exam-Rolle folgt gemäß aktualisiertem Auftrag zentral, zusammen mit separatem Fidelity-/Quality-Durchlauf.

## Quellenprobleme für die frischen Prüfer

1. Nummernsprünge nicht als fehlende selbst zu ergänzende Seiten behandeln.
2. Phase 3/4 im Methodenüberblick anders benannt als auf Detailfolien; beide Begriffe stehen sichtbar im Topic.
3. Phase 5 nur im Überblick, Prozesskettenabsicherung nur auf der Agenda vorhanden; keine erfundenen Erläuterungen ergänzen.
4. Textgrenze des Serviceprozesses endet bei Planung, Bild zeigt zusätzlich Durchführung.
5. Turtle-Feld unten links heißt in der Quelle ebenfalls „Womit?“; erhalten.
6. Radarwerte sind rekonstruiert, nicht gedruckt; besonders die Rundung von Qualitätsnachweis (kalibriert 7,73 → 8) beim unabhängigen Bildabgleich prüfen.
7. UEG-Label **29,264** widerspricht der im Raster gezeichneten Lage **≈29,218**. OEG-Label **29,736**, Raster **≈29,733**. Beide Abweichungen explizit gekennzeichnet; keine still korrigierte Quelle.
8. Unbeschriftete Unterkästen in technischen Schemata bleiben ohne erfundene Tätigkeiten. Bei der Detailprüfung besonders räumliche Pfad-/Zoomzuordnungen von Folien 200, 202, 204, 205 und die Rückkopplungen von 208/217 vergleichen.
