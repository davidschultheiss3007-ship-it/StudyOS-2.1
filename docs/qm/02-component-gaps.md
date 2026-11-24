# QM 02 · Zentrale Komponentenlücken

Quelle: `sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf`, ausschließlich **PDF-Seiten 44–120 (1-basiert)**. Gedruckte Foliennummern stehen gesondert. Builder verändert keine Library. Marker heißen `qm-qualitaet-und-ihre-eigenschaften-pdf-N`. Dies ist eine frühe Übergabe; nicht gedruckte Werte werden ausdrücklich nicht geschätzt.

## Gemeinsame Erweiterung: horizontale Balkendiagramme

`DataChart`/`DataChartImpl` unterstützt derzeit nur vertikale numerische Y-Achsen. Benötigt: horizontale Balken, Kategorie-Y-Achse in Quellreihenfolge, numerische X-Achse, Wertlabels und optional gruppierte Serien. Tabellen im Topic bewahren die exakten Zahlen bis zur Integration; sie ersetzen die Diagramme nicht.

| PDF / Folie | Gap-ID-Suffix | Daten und Achsen |
|---|---|---|
| 48 / 49 | pdf-48 | Titel „Was ist Qualität?“, n=60. Von oben: Hohe Kundenzufriedenheit 62%; Hohes und konstantes Qualitätsniveau 18%; Fehler verringern 17%; Effizienter Fertigen 15%; Termintreue 13%; Längere Produktlebensdauer 12%. Keine gedruckten numerischen Achsenticks. |
| 63 / 65 | pdf-63 | Titel „Verlorene Arbeitstage“. Kategorien von oben: Mangelnde Planung und Motivation, Mangelnde Führung, Mangelnde Kommunikation, Mangelnde Arbeitsmoral, EDV-Probleme, Mangelnde Qualifikation. Serien Deutschland=[38.3,14.6,10.2,9.4,8.4,4.2], Global=[41.3,21.1,6.7,13.4,7.7,4.8]. Obere Gruppe jeweils Deutschland oberhalb Global. Keine numerischen X-Ticks. Zusatz „In Deutschland bleiben 85 von 220 Arbeitstagen ungenutzt“. |
| 70 / 72 | pdf-70 | „Gründe für Veränderungsprojekte“, X „Anzahl der Nennungen“, 0–70, Ticks alle 10. Gruppen/Kategorien in Quellreihenfolge: Produktbezogene: Schlechte Qualität, Komplexes Produkt-Design, Falsche Sortimentsstruktur; Marktbezogene: Verlust von Marktanteilen, Suboptimaler Kundennutzen; Geschäftsprozessbezogene: Hohe Prozesskosten, Hohe Durchlaufzeiten, Schlechte Produktions-Logistik, Hohe Lagerbestände, Mangelnde EDV-Unterstützung; Mitarbeiterbezogene: Unternehmenskulturelle Probleme, Hoher Fehlzeiten/Krankenstand, Unzureichende Vertrauenskultur, Widerstand gegen Neuerungen, Gegenseitige Schuldzuweisungen, Geringe Identifikation mit Unternehmen; Führungsbezogene: Hoher Zeitdruck, Keine Feedback-Kultur, Mangelnde Autonomie, Geringe Realisierung von Zielen, Hoher Anteil der Mikropolitik; Strukturbezogene: Kooperation mit anderen Unternehmen. Keine Zahlen an Balken gedruckt: kalibrierte Pixelauswertung erforderlich, **keine frei geschätzten Werte**. |
| 83 / 85 | pdf-83 | Titel „Relative Differenz der Faktoren der Finanzperspektive“. Kategorien von oben: Umsatz mit neuen Produkten 79%, Umsatzwachstum 55%, Umsatzrendite 26%, Umsatz pro Kopf 12%. X=0–90%, Ticks alle 10%. |

## Kano-Modell · PDF 58 / gedruckte Folie 60

Gap `qm-qualitaet-und-ihre-eigenschaften-pdf-58`. `EconDiagram` besitzt nur links/unten liegende Achsen, keine inneren Achsen oder gerichteten Trendpfeile. Erweiterung um innere symbolische Achsen und annotierte Kurven oder generisches qualitatives Kurvendiagramm.

- Horizontale Achse: Erfüllungsgrad; links „Erwartungen nicht erfüllt“, rechts „Erwartungen übertroffen“.
- Vertikale Achse durch Ursprung: oben Kundenzufriedenheit, unten Unzufriedenheit.
- Begeisterungsfaktoren: unausgesprochen, noch nicht bewusst; oberhalb horizontaler Achse beginnende, nach rechts zunehmend steile Kurve; Beispiel Sonderausstattung.
- Qualitäts- und Leistungsforderungen: ausgesprochen, bewusst; steigende Gerade links unten nach rechts oben; Beispiel Hohe Lebensdauer, links unten Rost.
- Basisforderungen: unausgesprochen, selbstverständlich; ansteigende, rechts unterhalb der Nulllinie abflachende Kurve.
- Zwei abwärts/rechts gerichtete Pfeile „Zeitliche Tendenz“ zwischen den Forderungsarten. Keine numerischen Skalen oder Werte. Keine erfundene Funktionsgleichung oder Messdaten verwenden.

## Taguchi-Verlustfunktion · PDF 50 / Folie 51

Gap `qm-qualitaet-und-ihre-eigenschaften-pdf-50`. Symbolisches Kurvendiagramm: X „Qualitätsmerkmal“, Y in der Quelle „Zielwert (€)“; Titel „Verlustfunktion“. U-förmige Kurve mit Minimum auf X-Achse am „Zielwert“. Gestrichelte Senkrechten links „Unterer Grenzwert“, rechts „Oberer Grenzwert“. Keine Zahlen, keine gedruckte Gleichung. `EconDiagram` kann Kurve darstellen, aber sichere zentrale Unterstützung symbolischer Kurven ohne frei erfundene Werte/kurveninterne Annotationen gewünscht. Y-Beschriftung der Quelle nicht still zu „Verlust“ korrigieren.

## Radarprofile · PDF 81/83 und PDF 82/84

Gaps `qm-qualitaet-und-ihre-eigenschaften-pdf-81` und `...-pdf-82`. `DataChart` hat keinen Radar-Typ; nicht durch Balken ersetzen. Vorschlag `DataChart type="radar"` mit radialer Skala, Serienpolygonen, Datenpunktsymbolen, lesbaren langen Achsenlabels. Zahlen sind **nicht an Datenpunkten gedruckt**: vor Integration kalibrierte Rasterauswertung, abgeleitete Werte kennzeichnen. Quelldatei enthält eingebettete Rasterbilder, keine Datenvektoren dieser Profile.

- PDF 81: Skala 0–0,6, Ticks 0,1. Achsen ab oben im Uhrzeigersinn: Individuelle Arbeitsproduktivität; Arbeitsmotivation; Verantwortungsbewusstsein; Informationsfluss; Team-Klima; Innovation. Serien: Auftragsabwicklungsdauer (Diamant), Fehlerquote (Quadrat), Produktqualität (Diamant). Titel „Korrelationen der Mitarbeiter- und Prozessmerkmale mit den Qualitätsmerkmalen“.
- PDF 82: Skala 0–0,5, Ticks 0,1. Achsen ab oben im Uhrzeigersinn: Wertschätzung & Anerkennung durch den Vorgesetzten; Fairness bei der Mitarbeiterführung; Gutes Teamklima; Ausgewogene Anforderungen (weder monoton, noch überfordernd); Sinnvolle Tätigkeit & sichtbare Beiträge zur Unternehmensleistung; Berufliches Lernen; Gesunde physikalische Arbeitsbedingungen. Serien: Indiv. Arbeitsproduktivität; Arbeitsmotivation; Verantwortung. Keine Kausalität aus Korrelation ableiten.

## Systematische Messabweichung · PDF 98 / Folie 104

Gap `qm-qualitaet-und-ihre-eigenschaften-pdf-98`. Glockenkurve, Peak beim gemessenen Mittelwert x̄; X-Ticks −4s, −3s, −2s, −s, x̄, s, 2s, 3s, 4s. Wahrer Wert X_wahr/X_w links von x̄, in der Zeichnung zwischen −3s und −2s (Position nicht als exakten Messwert behaupten). Doppelpfeil von wahrem Wert zu x̄ „Systematische Messabweichung“, weiterer Doppelpfeil −s bis x̄ „s“, Fuß „s = Standardabweichung“. Y ohne Zahlenskala. Keine in der Quelle nicht angegebene Dichteformel erfinden. Benötigt symbolische Kurve mit Pfeilannotation/überlagerten X-Labels, Vorschlag Erweiterung `EconDiagram`.

## Integrationsstand

Frühe Meldung während Builder-Arbeit. Gemeinsame Registrierungen, `TASK_LOG.md` und Komponenten bleiben beim Koordinator. Weitere präzise Lücken/Extraktionsdaten werden hier ergänzt. Native Tabellen/Schemata und komplette Texte entstehen im Topic; offene Abbildungen bleiben ausdrücklich als Marker sichtbar.


## Abschluss der letzten vier Gaps · 24.11.2026

PDF72: Merger-Knoten und sichtbare lange Rückkopplungs-/Pfeilkonturen als native SchematicFigure geschlossen. PDF76/77: farbcodierte Originalrasterlinien pixelgenau in horizontale Pfadläufe digitalisiert; keine einzelnen Kanten geraten. Solide rote Korrelationen → negativer semantischer Ton; punktierte blaue Nichtkorrelationen → muted; native Boxen/Labels darüber. Methode: pro Pixelzeile zusammenhängende Farbläufe ermitteln, Mx y hL-Pfade erzeugen; Nodebereiche aussparen. Fachliche Linienrelationen werden weder interpoliert noch ergänzt.

PDF84: verbundenes vertikales Führungsprofil mit Scatter-Linien, exakten gedruckten Werten, 0–3-Skala und 0,5-Ticks. Bestehende Tabelle hatte die Serienbezeichnungen gegenüber der Originallegende vertauscht: rot = sehr erfolgreich (2,7;2,2;2,2;2;1,9;1,8;2,2;2;1,9), blau = wenig erfolgreich (2,5;1,6;1,7;1,4;1,1;1,1;1,3;1,4;1,5). Tabelle und Chart gemeinsam korrigiert. Kein Quellfehler, sondern Fehler des unfertigen Aufbaus. Keine COMPONENT-GAP-Marker mehr. MDX separat kompiliert und Anker gegen Metadaten geprüft. Gerenderte Desktop-/Mobile-Prüfung folgt zentral.
