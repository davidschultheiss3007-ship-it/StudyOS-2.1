# Qualitätswerkzeuge · Build und lokaler Quality-Pass

Geschrieben: `07-qm-qualitaetswerkzeuge.js`, `07-qm-qualitaetswerkzeuge.mdx`, dieses Dokument und `07-abbildungsinventar.md`. Keine Registrierung, gemeinsamen Komponenten, anderen Topics oder TASK_LOG geändert.

## Ergebnis

- Acht Sections, alle 34 gelieferten PDF-Seiten 264–297 abgedeckt, Originalfolien 300–349 mit dokumentierten Lücken.
- 39 gerenderte Figuren einschließlich Tabellen/Formeln: 11 Diagram, 8 SchematicFigure und 2 DataChart sowie native Tabellen und KaTeX.
- Keine neuen Dependencies, Farben oder Topic-Komponenten. Keine verbleibenden COMPONENT-GAP-Marker.
- Referenzen AM05 und DS01 für strukturierten Lernhefteintrag und zentrale Komponenten verwendet. Die Mischung folgt dem Inhalt: Erfassungstabellen, Datendiagramme, Auswahl-/Entscheidungsbäume, Fischgräten und Netzplan.
- Alle Primärinhalte sofort sichtbar. Original-Hausarbeit als Exercise ohne erfundene Musterlösung.

## Lokale Prüfung

- Eigene MDX-Kompilierung mit Projektplugins erfolgreich. Alle acht IDs stimmen in Meta und MDX überein, keine Duplikate.
- Browser 1440 px hell und 390 px dunkel nach Ergänzung der QRK-Verteilungsprofile und Matrix-Dimensionsbänder: **0 Laufzeitfehler, 0 KaTeX-Fehler, 0 Diagrammfehler, 0 Dokumentoverflow, 0 außerhalb der SVG liegende Textlabels**. Bericht: `tmp/qm/07/browser-report.json`.
- Alle 39 Figuren auf Desktop aufgenommen und in sieben Kontaktbögen visuell überprüft. Mobile-Figuren ebenfalls aufgenommen; komplexe Schemata bleiben innerhalb lokaler Scrollflächen lesbar.
- Gefundene Probleme behoben: yTicks als Objekte gemäß Komponenten-API, mehrzeilige Formeln auf Mobil, kürzere Section-Überschriften ohne Inhaltskürzung, weiche Trennstelle im langen Definitionsbegriff.
- Globale Lint-/Build- und App-Gesamtansichtprüfung übernimmt der Koordinator, damit Paralleländerungen nicht zu falschen Zwischenbefunden führen.
- Lokaler ESLint-Lauf für die neue Metadatendatei erfolgreich.

## Grenzen des Quality-Passes

Dieser Pass wurde vom Builder durchgeführt, nicht von einem unabhängigen Audit-Agenten. Nichtmetrische Rasterabbildungen sind explizit qualitative native Nachbauten; quantitative Werte werden ausschließlich dort gezeigt, wo sie in der Quelle gedruckt stehen. Einzelne sehr dicht gesetzte Abbildungsbeschriftungen werden zusätzlich unmittelbar daneben als Text erhalten. Die sourcebedingten Rundungs-, Nummerierungs- und Zeitwertabweichungen sind im Topic und Inventar sichtbar.
