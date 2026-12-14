# ML T05 · Abbildungsinventar

Quelle: Weber/Schäffer, *Einführung in das Controlling*, 15. Auflage, 2016,
`1_Cash_Flow-Verfahren__EVA__amp__Shareholder_Value-Ermittlung.pdf`.
Alle 15 PDF-Seiten wurden vor dem Bau einzeln gerendert und als Bild angesehen.
PDF 3–15 entsprechen Buch S. 183–195. Render-/Extraktionsdateien liegen nur im
systemeigenen temporären Verzeichnis `ml-t05`, nicht im Repository.

| PDF / Buch | Abbildung / Information | Weg und Umsetzung |
| --- | --- | --- |
| 1 / Titel | Titel, Autoren, 15. Auflage; dekoratives Titelbild/Verlagslogo | Bibliografie im Einstieg; D für Titelbild/Logo |
| 2 / Impressum | Verlag, 2016, ISBN Print 978-3-7910-3574-1 / EPDF 978-3-7910-3573-4 | Bibliografisch erfasst; D für FSC-/Verlagsdeko |
| 3 / 183 | Abb. 7-3: Finanzkennzahlen → Gesamtergebnis/operatives Ergebnis → absolut/relativ → Jahresüberschuss, ROS, ROE, ROA, EBIT, EBITDA, ROCE; sieben Deutungsfragen | B: Diagram mit vollständiger Hierarchie und Fragen; ausdrücklicher Rückbezug auf Topic 02 |
| 4 / 184 | WACC-Formel, Gewichtung EK/FK | A: Formula, ohne zusätzlichen Steuerschild in dieser Quellformel |
| 5 / 185 | CAPM-Formel und Beta-Definition im Text | A: Formula; Beta als Formelschreibweise der Textdefinition |
| 6 / 186 | Indirekte Free-Cashflow-Rechnung | A: DataTable mit allen Plus-/Minus-/Gleichheitszeilen; Formula |
| 7 / 187 | Abb. 7-4: DCF-Schema, Betrachtungszeitpunkt, Planungsperiode Jahr 1/2/n, Restperiode, Perpetuierung, Abzinsung, Gesamt-/Fremd-/Eigenkapitalwert | B: Diagram, gleiche Zahlungs- und Bewertungsbezüge; keine erfundenen Zeitreihenwerte |
| 8 / 188 | EVA-Konzept/Conversions als Text, keine eigene informative Grafik | Text/Definition und Verweis Topic 02; spezifische Ergänzungen erhalten |
| 9 / 189 | Vollständige EVA-Umformung; CFROI-Formel; Preinreich-Kasten (1939) | A: Formula; historischer Gedanke paraphrasiert, nicht als neue Methode ausgegeben |
| 10 / 190 | Ökonomische Abschreibung, Beispiel 17 %, 900 TEUR, 10 Jahre, 90 vs. gedruckte 40 TEUR; Alternativen A/B mit 15 %/11 %, 10.000/30.000 €, 1.500/3.300 €; CVA-Formel | A: Formula und DataTable. Formel-Nachrechnung 40,19 TEUR ausdrücklich abgeleitet; gedruckte 40 TEUR als korrekte Rundung erhalten |
| 11 / 191 | Lufthansa Abb. 1: Ist-Cashflow, schwebender CVA-Balken, Mindest-Cashflow; ohne Zahlen/Skala | B: SchematicFigure als unskaliertes Wasserfallschema; Größen sind Layout, keine Messwerte |
| 12 / 192 | EBITDAplus und Kapitalbasis-Regeln als Text | Formeln/Tabelle/Cards, sämtliche Definitions- und Ausnahmeregeln berücksichtigt |
| 13 / 193 | Lufthansa Abb. 2: Kapitalkosten-Wasserfall, fünf Balken in Originalreihenfolge: 3,2 %; +5,1 %; 8,3 %; +0,5 %; 8,8 % | A: DataChart mit Bereichsbalken [0;3,2], [3,2;8,3], [0;8,3], [8,3;8,8], [0;8,8]; alle gedruckten Werte direkt in Kategorien und zusätzlicher Tabelle. Keine Kapitalbasiszahlen auf dieser Seite |
| 14 / 194 | Lufthansa Abb. 3: Wertpapierlinie, Achsen Kapitalkosten / Risiko (Beta-Faktor); 3,2/8,3/8,8/9,3 %, Beta 1,0/1,1/1,2; Technik/IT, Airlines/Catering, Cargo; gestrichelte Hilfslinien | A: DataChart scatter + Linie und Referenzsegmente, exakte gedruckte Werte, keine geschätzten Stützpunkte; Tabelle für Gruppenzuordnung. Rundung zum CAPM benannt |
| 15 / 195 | Lufthansa Abb. 4: gestapelte Kapitalbasis-Säule aus abschreibbarem / nicht abschreibbarem Vermögen / Finanzanlagen, Abzug zinslosen FK; zwei Klammern zu verzinsender/wiederzugewinnender Basis; WACC+T / KWF; Addition zum Mindest-EBITDAplus | B: SchematicFigure mit Säule, Abzug, Klammerbezügen, Faktoren und Ergebnisbox; ohne Größen/Skala, daher ausschließlich Layoutkoordinaten |

## Abgeleitete Werte und Besonderheiten

- 900 × 0,17 / (1,17^10 − 1) = rund 40,19 TEUR; 900/10 = 90 TEUR.
- 3,2 % + 1,1 × 5,1 % = 8,81 %; der Druck rundet auf 8,8 % bzw.
  einen zusätzlichen Risikobetrag von 0,5 Prozentpunkten. Für Beta 1,2 ergeben
  sich 9,32 %, gedruckt 9,3 %. Die Abbildungen nutzen die Druckwerte.
- Wertepaare für Bereichsbalken entstehen nur aus den gedruckten Summanden
  und Summen. Es werden keine unbeschrifteten Balkenhöhen als Daten abgelesen.
- Der Auftrag nennt „Kapitalbasis-Balken“; PDF 13 zeigt tatsächlich einen
  Eigenkapitalkosten-Wasserfall. Die Kapitalbasis-Säule steht auf PDF 15.
  Beide Darstellungen werden abgedeckt.
- Beta als Kovarianz/Marktvarianz (S. 185) ist präziser als die spätere
  vereinfachte Aussage „10 % volatiler“ (S. 193); diese Unschärfe wird benannt.
- S. 186 druckt einmal „DCV“ statt DCF. S. 184 kündigt ein weiteres Konzept
  mit risikofreien Kapitalkosten an, dessen Behandlung im Auszug fehlt.
- Übungsbuchverweise A.8/B.5/D.4 (S. 183), D.5 (S. 189), A.9/B.6 (S. 191)
  enthalten keine Aufgabenstellungen; deshalb keine erfundenen Exercises.

## Komponenten und Prüfumfang

Keine COMPONENT-GAPs: Bereichsbalken werden von der bestehenden Recharts-
Bar-Komponente über Arraywerte unterstützt; unskalierte technische Schemata
passen zur zentralen SchematicFigure. Keine Originalausschnitte erforderlich.
Alle sechs Quellabbildungen wurden im isolierten Topic-Rendering auf Desktop
hell (1440 × 1000) und mobil dunkel (390 × 844) mit ihren Quellseiten
verglichen. Breite Visuals wurden zusätzlich vollständig im internen
Scrollbereich gesichtet: Hierarchie/Fragen, DCF-Flüsse, unskaliertes CVA-Schema,
fünf schwebende/volle Kostenbalken, Beta-Linie samt Hilfslinien und
Kapitalbasis-Säule samt Rechenbezügen. Die Bilder und das JSON-Messprotokoll
liegen im temporären Verzeichnis `ml-t05`; Integrationsschritte stehen im
Build-Bericht.
