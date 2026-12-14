# ML_T06 · Build Notes

## Dateien und Ergebnis

- `src/modules/semester-5/multidimensional-leadership/topics/06-ml-berichtswesen-und-entscheidungsinformation.js`
- `src/modules/semester-5/multidimensional-leadership/topics/06-ml-berichtswesen-und-entscheidungsinformation.mdx`
- `docs/ML_T06_INVENTORY.md`
- `docs/ML_T06_BUILD_NOTES.md`

Topic-ID: `ml-berichtswesen-und-entscheidungsinformation`. 8 Sections, 110 geschätzte Lernminuten, vollständige Metadatenfelder. Informationsauswahl, alle sieben Gestaltungsdimensionen, Berichtstypen, Quellenstatistiken, sieben Hichert-Regeln, Post-/Alpha-/Continental-Praxis und nutzungsabhängige Gestaltung sind enthalten. Keine Fragen/Exams, neuen Dependencies oder zentralen Änderungen. Registrierung und TASK_LOG bleiben laut Parallelbau-Scope beim Integrator.

## Sections und Seitenabdeckung

- `ml-report-zweck` – Berichtswesen, Zweck und Gestaltungsdimensionen · PDF-Seiten 1–4 · Buch S. 237–238
- `ml-report-typen` – Berichtstypen und Berichtsfrequenz · PDF-Seiten 5–6 · Buch S. 239–240
- `ml-report-inhalt` – Informationsstruktur, Kennzahlen und Vergleichsbezug · PDF-Seiten 6–7 · Buch S. 240–241
- `ml-report-form` – Berichtsform und Monatsbericht eines Chemie-Unternehmens · PDF-Seiten 7–9 · Buch S. 241–243
- `ml-report-regeln` – Sieben Regeln der visuellen Berichtsgestaltung · PDF-Seiten 9–12 · Buch S. 243–246
- `ml-report-praxis` – Wertbeitrag und Ergebnisentwicklung verständlich berichten · PDF-Seiten 13–14 · Buch S. 247–248
- `ml-report-continental` – Termin, Verantwortung und Konzernreporting bei Continental · PDF-Seiten 14–18 · Buch S. 248–252
- `ml-report-nutzung` – Nutzung, Gestaltungsmatrix und Ergebnisbericht · PDF-Seiten 18–21 · Buch S. 252–255

PDF 1–2 bibliografisch berücksichtigt; Fachtext PDF 3–21 / Buch S. 237–255 lückenlos thematisch abgedeckt. Kein vollständiges Kapitel 9 behauptet: Der Auszug endet innerhalb 9.3; die in der Einleitung angekündigten späteren Themen liegen nicht vor. Historische Praxisdaten (2013, 2015, 2012 und 2009/2010) sind als solche erkennbar.

## Abbildungsinventar

Alle 21 Quellseiten vor dem Bauen bildlich geprüft, dichte Berichtsmuster vergrößert. Alle Abbildungen separat in `ML_T06_INVENTORY.md`. 34 gerenderte Visuals/Tabellen/Formeln, darunter Kreisdiagramm, horizontale Balken, 100%-Balken, vollständige Berichtstabellen und native Schemata. Acht non-metrische Abbildungen sind mit den tatsächlichen PDF-Vektorpfaden und Textpositionen als zentrale SchematicFigure-Elemente rekonstruiert: 9-1, Praxis-Abb. 2/3/4/5/7 und Continental-Abb. 2/3. Keine Screenshots von Diagrammen, keine Topic-UI, kein CSS, keine eigenen SVG-Komponenten. Gestaltungssymbole, Schraffuren und Ausschnitt-Fortsetzungszellen sind erhalten.

## Abgeleitete Werte

- Chemiebericht Abb. 9-4: Ist-Anteil = gedruckter Ist-Wert / gedruckter Jahreswert × 100; Restperiode ergänzt auf 100. Im Topic ausdrücklich als abgeleitet markiert. Nicht durch Augenmaß aus Rasterbalken geschätzt.
- Kontrollnachrechnungen: Konzern-Savings 563/852 ≈ 66,1 % und Einmalkosten 233/566 ≈ 41,2 %. Dies sind Prüfungen der gedruckten Zahlen, kein Ersatz der Quellkommentare.
- Post-Rechenstruktur aus den gedruckten Werten: 8582−7692=890; 890−28=862; 862−554=308. Der gerundete WACC liefert keine exakte Rückrechnung der gedruckten Kapitalkosten.
- Schematische Layoutkoordinaten sind keine Messdaten; aus dem PDF übernommene Pfade tragen keine neu geschätzten Werte. Projektschrift und Tokenfarben ersetzen die Quelltypografie/-farben.

## Sichtbar benannte Quellprobleme

1. PDF 8 / S. 242: 89 % ergebniswirksamer EBIT-Beitrag im Kommentar passt nicht zu 563/852 ≈ 66,1 % im Konzern-Savings-Balken; 40 % Einmalkosten stehen gegen 233/566 ≈ 41,2 %. Segment- und Konzernwerte sind nicht überall aufaddierbar.
2. PDF 14 / S. 248: Ertragsteuern 62 → 33, gedruckte Abweichung −33 / −50 %; rechnerische Differenz aus den gedruckten Jahreszellen −29. Weitere Summen sind aus gerundeten Zellen nicht durchgängig unmittelbar reproduzierbar. Originalwerte erhalten. Kommentar verwendet „Vorträge mit Gamma“; Quellwortlaut markiert.
3. PDF 14 / S. 248: sprachlich doppelte Automatisierungserklärung benannt; eindeutiger Kern übernommen.
4. PDF 19 / S. 253: Signalmatrix definiert kleiner bzw. größer 5 %, nicht exakt 5 %. Keine erfundene Grenzfallregel. Am unteren Quellausschnitt angeschnittene Zeilen separat gekennzeichnet.
5. PDF 20 / S. 254: Untere Zeilengruppe des Ergebnisberichts wirkt verschoben: 0,35/0,27 stehen bei Net Debt, 331,0/335,4 und −2,4/−1,1 bei EPS. Wie gedruckt erhalten, nicht in vermeintlich richtige Zeilen versetzt. Arbeitstagsabweichungen sind absolut; deren Werte bleiben vollständig erhalten.

## COMPONENT-GAPs für zentrale Integration

### ML_T06_POST_BARS

- PDF 13 / Buch S. 247, Praxis-Abb. 8.
- Typ: Werttreiberbaum mit elf eingebetteten metrischen Balken, Vorjahresabweichungen und gefalteten/übergroßen Balken für Betriebsertrag und Betriebsaufwand.
- Vollständige Werte/Einheiten/Abweichungen stehen im Topic in der Tabelle unmittelbar vor dem Marker. Rechenbezüge stehen zusätzlich als Diagram und Formula; Kapital-/WACC-Fußnoten sind erhalten.
- Rung 1 reicht für den integrierten Diagrammtyp nicht: Diagram kennt keine gemessenen Balken, DataChart keine in einem Baum eingebetteten, gefalteten Balken mit unterschiedlichen Einheiten.
- Vorschlag: generische zentrale Erweiterung für embedded quantitative bars / Werttreiberstruktur. Keine Screenshot-Lösung. Marker durch Originaltyp ersetzen, Tabelle kann zur zugänglichen Zahlenlektüre bleiben.

### ML_T06_REPORT_PANELS

- PDF 14 / Buch S. 248, Praxis-Abb. 9.
- Typ: integrierter GuV-Balkenbericht mit 19 synchronen Positionen, 2009/2010, ΔVJ, ΔVJ %, versetzten Balkenbasen bei Aufwand, Summenlinien und Aufwandklammer 585/835/+250; vier Annotationen.
- Alle 19 × 4 gedruckten Zellen stehen vollständig im Topic (einschließlich Quellabweichungen), dazu drei horizontale DataCharts, Aufwandformel und alle vier Kommentare.
- Rung 1 reicht für den integrierten Originaltyp nicht: DataChart kann die Messreihen zeigen, aber die verschobenen Basislinien/verbundenen GuV-Rechenwege und synchron ausgerichteten Berichtsspalten nicht als eine Figur.
- Vorschlag: generische zentrale Report-/Waterfall-Panel-Erweiterung mit synchroner Zeilenachse und frei gesetzten Baselines. Keine neue Library erforderlich. Marker samt Ersatzcharts nach Quellvergleich ersetzen.

## Validierung und Grenzen

- Eigene Metadatendatei mit `npx eslint <Topicdatei.js>`: bestanden.
- MDX mit vorhandenem `@mdx-js/mdx` kompiliert: bestanden; alle acht Section-IDs entsprechen exakt den Metadaten; Topic-ID entspricht dem Dateislug.
- Isolierte Vite-Vorschau mit Projektkonfiguration und originalem TopicContent/MDXProvider: erfolgreich, ohne Registrierung oder Änderungen an verbotenen Dateien. Acht Sections und 34 Visuals laden.
- Headless Chrome/Playwright: Desktop 1440 × 1000 hell, Mobil 390 × 844 dunkel, reduzierte Bewegung. Kein Seitenoverflow, keine Mermaidfehler, keine Laufzeitfehler und keine SVG-Texte außerhalb des ViewBox. Breite Schemata, Charts, Formeln und Tabellen scrollen intern; vollständige breite Aufnahmen zusätzlich gesichtet. Kein physisches Mobilgerät geprüft.
- Der isolierte Prüf-HTML-Endpunkt hat kein Favicon: ein 404 für diesen Vorschau-Ressourcentyp, kein Content-/Importfehler. Keine Datei deshalb im Projekt ergänzt.
- Alle 34 Visuals beider Ansichten als Bilder gesichtet und mit den Quellabbildungen verglichen; die zwei verbleibenden Diagrammtyp-Lücken sind ausdrücklich nicht als fertiger Originalnachbau freigegeben.
- Quellenabgleich und anschließende lokale Qualitätsverbesserung selbst als getrennte Phasen ausgeführt; keine Helfer oder Subagenten.
- Kein vollständiger registrierter Production-Build durch diesen Worker: Registrierung und zwei Komponentenlücken müssen zentral ergänzt werden. Dann Gesamt-Lint/Build und echte Topic-Route/Navigation prüfen. `TASK_LOG.md`/`CONTENT_INDEX.md` zentral aktualisieren.
- Keine fremden Dateien, Registrierungen, Questions/Exams, Tools oder Komponenten geändert; kein Commit/Push.

## Integration 13.12.2026 · Auflösung der COMPONENT-GAPs

- **ML_T06_POST_BARS → Stufe 1 (bestehende Komponenten).** Der Werttreiberbaum bleibt als `Diagram` mit allen Werten, Abweichungen und Rechenoperatoren; dazu zwei horizontale `DataChart`s mit den Balken des Baums (Mio. CHF bzw. %/Prozentpunkte, je Wert 2012 und Abweichung, Knotenreihenfolge wie im Baum, gedruckte Werte). Die Einbettung der Balken in die Knoten und das Falten der übergroßen Balken sind Layoutmittel ohne zusätzliche Information; Hinweis-Callout im Topic. Marker entfernt.
- **ML_T06_REPORT_PANELS → Stufe 2 (abwärtskompatible DataChart-Erweiterung `series[].labelKey`).** Das Jahrespanel 2009/2010 ist jetzt ein Range-Bar-Wasserfall: die fünf Aufwandspositionen hängen wie in der Quelle zwischen Erlösen und operativem Ergebnis (2009: 857 → 272, 2010: 1069 → 234). Start-/Endpunkte sind aus gedruckten Werten berechnet und als abgeleitet gekennzeichnet; beschriftet wird über `labelKey` der gedruckte Betrag. ΔVJ- und ΔVJ-%-Panel bleiben mit identischer Zeilenfolge untereinander. Summenlinien/Fettdruck nicht nachgebildet (kosmetisch). Marker entfernt.
- Achsenticks der drei betroffenen Charts gesetzt (0er-Raster statt Zufallsticks).
