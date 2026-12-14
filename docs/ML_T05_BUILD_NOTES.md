# ML T05 · Build-Bericht

## Dateien und Umfang

- `src/modules/semester-5/multidimensional-leadership/topics/05-ml-wertorientierung-dcf-eva-und-cva.js`
- `src/modules/semester-5/multidimensional-leadership/topics/05-ml-wertorientierung-dcf-eva-und-cva.mdx`
- `docs/ML_T05_INVENTORY.md`
- `docs/ML_T05_BUILD_NOTES.md`

Topic-ID: `ml-wertorientierung-dcf-eva-und-cva`. Ausschließlich diese vier
Repo-Dateien angelegt. Keine Registrierung, keine gemeinsamen Komponenten,
keine Assets, keine Quiz-/Klausurinhalte und keine Dependencies geändert.
`TASK_LOG.md` bleibt gemäß Parallelbauvorgabe dem zentralen Integrator vorbehalten.

Quelle vollständig berücksichtigt: PDF 1–2 bibliografisch, PDF 3–15 fachlich
(Buch S. 183–195). Der Einstieg des Auszugs und die nicht enthaltene spätere
Fortsetzung werden als solche kenntlich. Historische Lufthansa-Zahlen bleiben
explizit historische Angaben. Quellenübungsbuchverweise ohne enthaltene
Aufgabenstellungen werden dokumentiert, aber nicht zu Übungen erfunden.

## Sections

| ID | Titel | Quelle |
| --- | --- | --- |
| `ml-vertiefung-wertorientierung` | Wertorientierung konstruktiv-kritisch einordnen | PDF 1–4 / Titelei, S. 183–184 |
| `ml-wacc-und-capm` | Kapitalkosten: WACC, CAPM und Beta | PDF 4–5 / S. 184–185 |
| `ml-dcf-planung-und-restwert` | DCF: Zahlungsströme, Planung und Restwert | PDF 5–8 / S. 185–188 |
| `ml-eva-spread-und-reality` | EVA: Spread und Economic Reality | PDF 8–9 / S. 188–189 |
| `ml-cfroi-und-cva` | CFROI, ökonomische Abschreibung und CVA | PDF 9–11 / S. 189–191 |
| `ml-lufthansa-cva-kapitalbasis` | Lufthansa: CVA, EBITDAplus und Kapitalbasis | PDF 11–12 / S. 191–192 |
| `ml-lufthansa-risiko-kapitalkosten` | Lufthansa: Risiko und geschäftsfeldbezogene Kapitalkosten | PDF 13–14 / S. 193–194 |
| `ml-lufthansa-mindest-ebitdaplus` | Lufthansa: Kapitalwiedergewinnung und Mindest-EBITDAplus | PDF 14–15 / S. 194–195 |

## Inhalt und Abbildungen

- 21 Formula-Blöcke: WACC/CAPM/Beta, FCF/DCF/Restwert, vollständige EVA-
  Umformung, CFROI, ökonomische Abschreibung, CVA, Lufthansa-Rechenfolgen,
  KWF, Kapitalbasis und Mindest-EBITDAplus. Zusätzliche mathematische
  Schreibweisen der Textaussagen sind als solche bzw. als Ableitung markiert.
- Rückbezüge auf Topic 02 sind ausdrücklich ausgewiesen. Keine Wiederholung
  der Lizenz-GmbH-Übung oder des EVA-Treiberbaums; Conversions nur mit den
  hier zusätzlich belegten Details und dem Hinweis auf 164 mögliche Anpassungen.
- Sechs informative Quellabbildungen nativ rekonstruiert: Kennzahlenhierarchie,
  DCF-Schema, CVA-Wasserfallschema, Kapitalkosten-Wasserfall, Beta-Wertpapierlinie,
  Kapitalbasis-/Mindest-EBITDAplus-Schema. Keine Diagramm-Screenshots verwendet.
- Alle Lufthansa-Druckwerte erhalten: 3,2 %, 5,1 %, 8,3 %, 0,5 %, 8,8 %,
  9,3 %; Beta 1,0 / 1,1 / 1,2 und Geschäftsfeldgruppen; 85 % variable
  Finanzierung, Sechs-Monats-Euribor, Zielkapitalstruktur 50:50, Steuerzuschlag
  0,6 Prozentpunkte und Aufgabe der Nettomethode nach 2006.
- Der im Auftrag genannte „Kapitalbasis-Balken“ steht als unskalierte Säule
  auf PDF 15. PDF 13 enthält den Eigenkapitalkosten-Wasserfall; beide sind gebaut.
- COMPONENT-GAPs: **keine**. Die vorhandene DataChart-Bar-Darstellung akzeptiert
  Bereichswerte und bildet die schwebenden Wasserfallbalken ab. Die beiden
  unskalierten technischen Schemata verwenden SchematicFigure.

## Ableitungen, Rundungen und Quellbesonderheiten

- Maschinenbeispiel: 900 / 10 = 90 TEUR; 900 × 0,17 / (1,17^10 − 1) =
  **40,190937… TEUR**, im Topic 40,19 TEUR. Gedruckte **40 TEUR sind korrekt
  auf volle TEUR gerundet**, kein Quellfehler. Eine fehlerhafte anfängliche
  Nachrechnung im Arbeitsentwurf wurde vor Abschluss korrigiert.
- CAPM: 3,2 % + 1,1 × 5,1 % = 8,81 %, gerundet 8,8 %; zusätzlicher
  Beitrag 0,51 Prozentpunkte, gerundet 0,5. Bei Beta 1,2: 9,32 %, gedruckt
  9,3 %. Die Diagramme verwenden die gedruckten Werte.
- Bereichsbalkengrenzen sind nur aus den gedruckten Summanden/Summen
  zusammengesetzt; keine Höhen aus unbeschrifteten Charts geschätzt.
- Die unskalierten CVA-/Kapitalbasis-Abbildungen enthalten keine erfundenen
  Geldwerte; sämtliche Koordinaten dienen allein dem Layout.
- S. 186: „DCV“ als offensichtliche Schreibabweichung zu DCF benannt.
- S. 193: Beta 1,1 als „10 % volatiler“ ist eine Quellvereinfachung. Die
  Kovarianz/Varianz-Definition aus S. 185 bleibt maßgeblich; die Unschärfe wird
  sichtbar erläutert, ohne die Quelle still zu korrigieren.
- S. 194 nennt die Ordinate allgemein „Kapitalkosten“. Der CAPM-Kontext
  betrifft Eigenkapitalkosten, nicht bereits gewichtete Gesamtkapitalkosten.
- S. 184 kündigt ein weiteres Konzept mit risikofreien Kapitalkosten an,
  dessen Behandlung im Auszug nicht vorliegt.

## Qualitätsprüfung

Die Rollen Builder → Fidelity Audit → Quality Upgrade wurden entsprechend
Auftrag selbst nacheinander angewendet; kein unabhängiger Zweitprüfer und
keine Hilfsagenten eingesetzt.

Preserve-Map für das lokale Upgrade: alle 15 Quellseiten, sechs Abbildungen,
gedruckten Zahlen, Rechenwege, Definitionen und Ausnahmen, acht IDs, Quellen-
angaben, Grenzen sowie Abgrenzung zu Topic 02 bleiben erhalten. Konkrete
Prüfbefunde wurden lokal behoben: JavaScript-Escapes in Formellegenden,
sichtbare Benennung der Wertpapierlinie, vollständiger Klammerbezug der
verzinsenden Kapitalbasis einschließlich Finanzanlagen und Abzug zinslosen FK.

| Prüfung | Ergebnis |
| --- | --- |
| ESLint nur Topic-Metadaten (`npm exec eslint -- …05….js`) | PASS, keine Fehler/Warnungen |
| MDX-Kompilierung mit vorhandenem `@mdx-js/mdx` | PASS |
| Section-IDs gegen Metadaten, Eindeutigkeit, Seitenangaben | PASS, acht Sections |
| KaTeX aller 21 Formeln und gerenderter Legenden | PASS |
| Komponenten gegen zentrale Visuals-Registry | PASS, ausschließlich vorhandene injizierte Komponenten |
| Isoliertes Topic-Rendering mit Vite + Headless Chrome/Playwright | PASS, 1440 × 1000 hell / 390 × 844 dunkel, reduzierte Bewegung |
| Laufzeit/Konsole, Mermaid, KaTeX, doppelte DOM-IDs, Seitenoverflow | Keine Befunde in beiden Ansichten |
| SVG-Beschriftungen außerhalb des ViewBox, kleine Mermaid-Schrift, überlappende Beta-Punktlabels | Keine Befunde in beiden Ansichten |
| Wasserfall | Fünf echte Bereichs-/Vollbalken gerendert, Werte und Reihenfolge visuell gegengeprüft |
| Abbildungsvergleich | Alle sechs Darstellungen in beiden Ansichten einschließlich vollständiger interner Scrollinhalte gegen Quellseiten gesichtet |

Prüfharness, Renderbilder, Formelextrakt und JSON-Protokoll nur im systemeigenen
temporären Verzeichnis `ml-t05`. Der Harness importiert das MDX direkt und
verwendet das bestehende TopicContent samt Visuals und App-Styles. Er verändert
keine Registrierung. Das ist noch kein Test des endgültigen Navigationswegs.

## Noch zentral auszuführen

Registrierung über `topics/index.js` und Modulvertrag, Gesamtlint/-build,
Modul-Strukturprüfung sowie Browsercheck der endgültigen Topicroute und
Inhaltsnavigation. Keine vollständige App-Build-Freigabe behauptet: Ohne
Registrierung würde ein regulärer Build dieses Topic nicht abdecken.
