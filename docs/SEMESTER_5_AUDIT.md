# Semester 5 · Quellen- und Bestandsprüfung

Ausgangspunkt ist der Git-Stand `ba7a679` vom 21.12.2026. Die Angaben in den folgenden Tabellen beschreiben den Bestand **vor** dem Umbau. Den jeweils aktuellen Stand ermittelt `node tools/check-semester-5.mjs`.

## Ausgangsstand

| Modul | PDFs | PDF-Seiten | Topics | Anker | Übungen | Fragen | Trainings | Aufgaben |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| Corporate Financial Management | 15 | 440 | 14 | 101 | 13 | 86 | 4 | 30 |
| Data Science | 7 | 387 | 11 | 72 | 53 | 67 | 0 | 0 |
| Industrieökonomik | 17 | 246 | 8 | 61 | 50 | 32 | 0 | 0 |
| Multidimensional Leadership | 14 | 251 | 12 | 90 | 6 | 40 | 3 | 57 |
| Qualitätsmanagement | 5 | 661 | 8 | 70 | 11 | 61 | 2 | 19 |
| Wirtschaftsrecht | 10 | 845 | 11 | 88 | 108 | 97 | 2 | 20 |
| **Summe** | **68** | **2.830** | **64** | **482** | **241** | **383** | **11** | **126** |

PDF-Seiten sind die mit PyMuPDF ermittelten Dateiumfänge einschließlich Auszügen und Doppelungen. Elf Markdown-Dateien dienen zusätzlich als Lesehilfen. Die Topics enthalten die beiden Gesamtansichten und deren eigene Anker. Eingebettete Kapitel zählen einmal. Das ergänzende QM-Heft bleibt außerhalb des Fortschritts. Übungen zählen die direkt eingebetteten `Exercise`-Elemente. Prüfungsaufgaben zählen auch Leseaufträge und alternative Szenarien. Insbesondere bei Leadership ist nur eines der drei Szenarien zu bearbeiten.

## Zuordnung und beim Abgleich gefundene Lücken

Verglichen wurden Dateibestand, Kapitelangaben, Quellenkarten und registrierte Inhalte. Die Untersuchung einzelner auffälliger Dokumente ergänzt diesen Abgleich. Eine Zuordnung bedeutet keine fachliche Einzelabnahme jeder Folie.

- **Corporate Financial Management.** Die ältere [Quellenkarte](CFM_SOURCE_MAP.md) nennt 14 PDFs. Die jetzige Datei 14 zu Kapitel 5 hat 51 Seiten und den dort beschriebenen Stand V26-12-07. Sie gehört zu den Topics 14 und 15. PDF 6 wiederholt laut Quellenkarte PDF 4, Folien 15–34. Neu ist PDF 15 mit Kapitel 6 „Risikomanagement“, V26-12-14, 21 Seiten. Es fehlte im Ausgangsstand.
- **Data Science.** Die sieben PDF-Kapitel entsprechen den Topics 01–11 und Folien 1–387. [Kapitel 8](SEMESTER_5_PREPARATION.md) zur Hausarbeit ist im Quellenordner nicht vorhanden. Die Prüfungsleistung umfasst Hausarbeit und Präsentation.
- **Industrieökonomik.** Die [bisherige Zuordnung](IOEK_SOURCE_MAP.md) umfasste Teil 1–8 mit Vertiefung 1–7. Hinzu kommen die einseitige Vertiefung 8 zum Bertrand-Modell sowie Teil 9 mit 16 Seiten zu Produktwettbewerb, Marktzutritt und zweiseitigen Märkten. Für Teil 9 liegt keine separate Vertiefung vor.
- **Multidimensional Leadership.** Zwei Skripte und fünf Fach- und Pressetexte bilden die Grundlage der Topics 01–09. Die zwei Mini-Cases sind in Topic 10 belegt. Drei Prüfungsdokumente erläutern die Prüfungsformate. Topic 12 verweist auf die Teamarbeiten (6 Seiten), das EM-Handout (40 Seiten, abweichendes Semester) und den Scan `Lit1.pdf` (25 Seiten). Im Ausgangsstand lagen dazu nur Verweise oder Auszüge vor. Der Scan erfordert eine visuelle Gegenprüfung, siehe [Triage](ML_EXTRA_SOURCES_TRIAGE.md).
- **Qualitätsmanagement.** Alle 327 Seiten des Gesamtskripts stimmen im normalisierten extrahierten Text seitenweise mit den drei Auszügen überein. Dazu kommen sieben Arbeitsblätter in einer PDF. Sieben Kapitel und Gesamtansicht sind gemeinsam registriert. Die internen acht [Quellblöcke](QM_SOURCE_MAP.md) fassen die ersten beiden Blöcke im ersten Kapitel zusammen.
- **Wirtschaftsrecht.** Die neun Vorlesungen umfassen 489 PDF-Seiten. Vorlesung 9 liegt als Topic 10 vor. Topic 09 enthält die separate Sammlung mit 356 Seiten. In der Sammlung fehlende Normtexte zu Verein, AG und SE bleiben als Quellenlücke gekennzeichnet. Siehe [Quellenkarte](WR_SOURCE_MAP.md).

## Wiederholbarer Vergleich

Mit Node 22.15+ oder 24 aus dem Projektstamm ausführen. Die erste Zeile vor Änderungen einmal mit einem neuen Dateinamen ausführen. Die Vergleichsdatei wird bewusst nicht überschrieben.

```sh
node tools/check-semester-5.mjs --save tmp/s5-baseline.json
node tools/check-semester-5.mjs --compare tmp/s5-baseline.json
```

Der Test lädt das tatsächliche Modulregister und setzt für MDX-Dateien ihre URL ein. Er prüft Kapitelreihenfolge, Metadatenzuordnung, eindeutige Fortschritts-IDs für Semester 5, Sprungmarken, Quellenfelder, Quizzuordnungen, Antwortindizes, Prüfungsaufgaben und das ergänzende Heft. Der Vergleich erkennt entfernte IDs, weniger Übungen je Topic und Änderungen an bestehenden Fragen und Prüfungstrainings einschließlich ihrer Lösungen. Neue Datensätze sind zulässig.

Geänderte Quellenangaben oder weniger `SourceNote`-Elemente lösen einen Prüfhinweis aus. Absichtlich geänderte Quiz- oder Prüfungsdaten erfordern einen manuellen Abgleich. Die gezählten Visuals erfassen nur die im Skript genannten MDX-Tags. Der Test beurteilt weder die Gleichwertigkeit umformulierter Inhalte noch Layout, interaktive Funktionen oder die gerenderte Grafik. Diese Prüfungen erfolgen separat.

## Visueller Vorher-Befund

Die Nummern entsprechen den Dateipräfixen der Bestandskapitel. Die Beobachtungen beziehen sich auf das Ausgangsdesign und dienen als Prüfaufträge für den Vorher-Nachher-Vergleich. Ein angeschnittener Ausschnitt einer breiten Grafik bedeutet zunächst, dass der Rest außerhalb des ersten Blickfeldes liegt. Ob der gesamte Inhalt durch Scrollen oder Umbruch erreichbar ist, muss separat geprüft werden.

### Corporate Financial Management

| Topic | Beobachtung im Bestand | Nachher prüfen |
| --- | --- | --- |
| 01 Einführung | Mobil sind in der Anspruchsgruppen-Grafik zunächst nur Eigentümer und Gläubiger zu sehen. | Zusammenführung der Zielgruppen auch auf schmalen Displays nachvollziehen. |
| 02 Finanzberichte und Kennzahlen | GuV und Kapitalflussrechnung haben lange, dicht gesetzte Zahlenkolonnen. | Zeilenbezug sowie Zuordnung von Jahr, Währung und Vorzeichen beim Lesen erhalten. |
| 03 Shareholder Value | Der Werttreiberbaum verzweigt weit über die mobile Lesebreite. | Alle Pfade vom operativen Ergebnis zum Unternehmenswert und die Beta-Grafik überprüfen. |
| 04 Finanzkennzahlen-Übung | Die Global-Bilanz trägt den Fall, Eingaben und Liquiditätsformeln liegen in getrennten Abschnitten. | Werte für die jeweilige Teilaufgabe schnell auffindbar machen und die Jahresbezüge prüfen. |
| 05 Shareholder-Value-Übung | Viele Planjahre stehen nebeneinander, der Fortführungswert folgt als eigener Rechenschritt. | Letzten Planwert, Diskontierung und Übergang vom Unternehmens- zum Aktienwert verfolgen. |
| 07 Principal-Agent-Theorie | Das Prinzipal-Agent-Schema und das Lemons-Modell enthalten viel horizontale Distanz zwischen den Akteuren. | Pfeilrichtung und Unterschied von Hidden Information und Hidden Action auch ohne Farbcodes erkennbar halten. |
| 08 Eigenkapital | Der lange Pfeil zum PE-Beteiligungsprozess zeigt mobil zuerst nur die frühen Phasen. | Verlauf von Vorprüfung bis Exit sowie Zuordnung der Renditekennzahlen abgleichen. |
| 09 IPO | Die Schritte der Emissionsplanung folgen einer ansteigenden Kurve mit schmalen Textspalten. | Reihenfolge, Phasenüberschriften, vollständige Wörter und Kostenbezug in kleiner Breite kontrollieren. |
| 10 Fremdkapital | Kreditprozess, Rating und Sicherheiten verwenden dicht beschriftete Matrizen. | Kopfzeilen und Bedeutung der Spalten beim Vergleich von Sicherheiten erhalten. |
| 11 Langfristige Finanzierung | Die weltweiten Anteile verteilen sich auf viele kleine Kreissegmente mit langer Legende. | Jedes Segment seiner Kategorie zuordnen und Alternativdaten lesbar halten. |
| 12 Ratings | Die Merton-Kurve liegt weit rechts im Diagramm, die linke Achse allein erklärt wenig. | Kritischen Bereich und Legende mobil erreichen, anschließend Distance-to-Default-Rechnung prüfen. |
| 13 Sonderformen | Wandelanleihe und ABS nutzen sehr unterschiedliche Diagrammtypen mit ähnlich kleinen Legenden. | Referenzlinien, Zahlungsströme und Rollen der Beteiligten in der richtigen Reihenfolge lesen. |
| 14 Kapitalstruktur | Im MM-Kostenbild sind die Endbeschriftungen der Linien entscheidend. | Eigenkapitalkosten, WACC und Fremdkapitalkosten sauber unterscheiden, auch im Druck. |
| 15 Ausschüttung | Der Vergleich dreier Theorien funktioniert durch die direkte Linienbeschriftung besonders gut. | Beschriftung am rechten Rand und Vergleich von Dividende und Rückkauf auf Mobil erhalten. |

### Data Science

| Topic | Beobachtung im Bestand | Nachher prüfen |
| --- | --- | --- |
| 01 Einführung | Der 75/25-Balken macht die Gewichtung sofort verständlich. | Beide Leistungsnachweise und die separate Bestehensbedingung zusammen sichtbar halten. |
| 02 Grundlagen | Die Gesamtquoten beim Simpson-Paradoxon stehen vor den gruppierten Balken. | Aggregierte und bedingte Häufigkeiten eindeutig verbinden, auch bei gestapelten Kennzahlen. |
| 03 Einführung in R | Lange Paketbefehle und die Syntaxbeispiele reichen über die mobile Spaltenbreite hinaus. | Code bis zur letzten Klammer erreichen und kopieren, Kommentare klar absetzen. |
| 04 Datenimport | CSV-Rohdaten, Tabelle und Variablenliste bilden einen direkten Vergleich. | Trennzeichen, Spaltennamen und deren Zuordnung nach dem Umbruch beibehalten. |
| 05 Kategoriale Daten | Gestapelte Balken und Mosaikplot wirken auf den ersten Blick ähnlich. | Die im Mosaik zusätzlich bedeutungsvolle Spaltenbreite sowie den jeweiligen Nenner zeigen. |
| 06 Numerische Daten | Die Liste der Verteilungsformen ist textlastig, während Histogramme den Unterschied schnell zeigen. | Verteilungsform, Klassen und Achsenbeschriftung bei kleinen Breiten abgleichen. |
| 07 Zusammenhänge | Das Anscombe-Quartett ist am Desktop als vergleichbare Vierergruppe lesbar. | Achsenskalierung und Reihenfolge nach dem Umbruch erhalten, einzelne Ausreißer erkennen. |
| 08 EDA-Zusammenfassung | Die zwei kompakten Nachschlagetabellen bündeln viele Zuordnungen. | Verfahren, Skalenniveau und R-Befehl zeilenweise ohne Verwechslung nachschlagen. |
| 09 Normalverteilung | Schattierte Flächen und markierte Grenzen verbinden Quantile und Wahrscheinlichkeiten. | Grenzwerte, Prozentangaben und Kurvenspitzen in beiden Themes unterscheiden. |
| 10 Hypothesentests | Die überlagerten Verteilungen erklären Fehlerarten, die Erläuterungen stehen oberhalb der Grafik. | Entscheidungsgrenze und beide Fehlerflächen auch ohne Farberkennung eindeutig benennen. |
| 11 Lineare Regression | Die paarweise Gegenüberstellung von Diagnostikplots unterstützt den Modellvergleich. | Residuen, ursprüngliche Daten und transformierte Größen eindeutig beschriften, Modelloutput und Code lesbar halten. |

### Industrieökonomik

| Topic | Beobachtung im Bestand | Nachher prüfen |
| --- | --- | --- |
| 01 Grundlagen | Die eingefügten Bilder zur Herleitung der Kostenfunktion haben in der mobilen Vorschau winzige Achsentexte und einen weißen Hintergrund. | Inversion und Achsentausch bei den drei Diagrammen in beiden Themes verfolgen. |
| 02 Konkurrenz | Die Gewinn- und Verlustbilder nutzen dieselben Kurven und zwei verschiedenfarbige Rahmen. | Erlös, Kosten und Flächen auch nach dem mobilen Stapeln aufeinander beziehen. |
| 03 Monopol | In der Rentengrafik stehen mehrere farbige Erläuterungen seitlich neben den Kurven. | Schraffur und Beschriftung der Konsumenten- und Produzentenrente bei kleiner Breite getrennt erkennen. |
| 04 Monopolistische Konkurrenz | Beim Übergang vom ersten Anbieter zum langfristigen Gleichgewicht liegen mehrere Schnittpunkte eng beieinander. | Tangentialpunkt, Hilfslinien und Gewinnfläche mit dem jeweiligen Marktzustand verbinden. |
| 05 Cournot | Das Reaktionsdiagramm zeigt das Gleichgewicht rechts von der ersten mobilen Bildschirmhälfte. | Achsen, beide Reaktionsfunktionen und Gleichgewicht gemeinsam erfassen oder per erkennbarer Binnen-Navigation erreichen. |
| 06 Spieltheorie | Diagonal geteilte Zellen der Auszahlungsmatrizen sind auf dem Smartphone nur ausschnittweise sichtbar. | Zeilen- und Spaltenspieler, beide Auszahlungen sowie markierte beste Antworten eindeutig zuordnen. |
| 07 Differenzierung und Stackelberg | Die Folge ähnlich gesetzter Formeln macht den Wechsel von Mengenführer zu Mengenfolger schwer auffindbar. | Rollen, Reaktionsfolge und Grenzfälle von γ zwischen Formel und Beispiel verfolgen. |
| 08 Bertrand | Die drei Auswege sind klar nummeriert. Der Eröffnungshinweis verneint noch die inzwischen vorhandene Vertiefung. | Veralteten Hinweis ersetzen, Aufgabenzuordnung und Richtung der Preisreaktionen nachprüfen. |

### Multidimensional Leadership

| Topic | Beobachtung im Bestand | Nachher prüfen |
| --- | --- | --- |
| 01 Grundlagen | Die Schnittmenge im Venn-Diagramm ist die Kernaussage, mobil sieht man anfangs nur die Managerseite. | Geteilte Aufgaben und getrennte Verantwortlichkeiten gemeinsam auffindbar machen. |
| 02 Kennzahlen | Der Kennzahlenbaum erstreckt sich über mehrere Bildschirmbreiten. | Vom Gesamtwert zu den Einzelgrößen navigieren, ohne den Elternknoten zu verlieren. |
| 03 Ziele und Organisation | Die beiden Regelkreise stehen direkt untereinander, ihre Verbindungslinien sind sehr fein. | Feedbackrichtung, strategische und operative Ebene auch im dunklen Theme unterscheiden. |
| 04 Führungspersönlichkeit | Körpersprache wird mit einer Fotoreihe konkret. Der anschließende journalistische Fall hat deutlich mehr Text. | Bildbeschriftung, historische Einordnung und Trennung zwischen Beobachtung und Auslegung erhalten. |
| 05 Wertorientierung | WACC, DCF und EVA erscheinen in ähnlich gestalteten Formelblöcken. | Eingangsgrößen, Bezug zur Lufthansa-Rechnung und Ergebnisinterpretation zusammenhalten. |
| 06 Berichtswesen | Beim Monatsbericht konkurrieren zahlreiche Zeilenbezeichnungen mit dem gestapelten Balkendiagramm. | Referenzlinie und Vergleichsgruppe je Zeile lesen sowie Einheit und Berichtszeitraum prüfen. |
| 07 Operative Planung | Die X-press-Tabellen folgen auf breite Budgetschemata. | Mengen und Geldbeträge von Absatz über Produktion bis Erfolg verfolgen. |
| 08 Entscheidungsinstrumente | Kapazitätswerte sind gut sichtbar, die Rechnung zum Engpass folgt unterhalb. | Minuszeichen, Zeiteinheit und Auswahl des maßgeblichen Deckungsbeitrags sicher zuordnen. |
| 09 Budgetverfahren | Zwei gestufte Prozessgrafiken haben sehr ähnliche Silhouetten. | Schritte des Zero-Base- und Activity-based Budgeting auseinanderhalten, Bezugsperioden im Forecast ablesen. |
| 10 Rechenwege | Allein der erste Formelabschnitt beansprucht bei 390 px Breite im hellen Theme über 11.600 CSS-Pixel Höhe. | Einzelne Verfahren schnell anspringen und beide Mini-Cases mit ihrem Bearbeitungsauftrag finden. |
| 11 Prüfungs-Playbook | Die farbige Zeitleiste fasst die 60 Minuten Bearbeitung gut zusammen. | Einlesezeit getrennt ausweisen und alle Zeitanteile auch gestapelt und im Druck identifizieren. |
| 12 Mündliche Prüfung | Die sechs Kennzahlen erzeugen mehrere Umbrüche bei den Terminen. Der animierte Kreis war in der frühen Aufnahme unvollständig, nach 2,4 Sekunden stimmte die Halbierung. | Zeitbudget, drei Termine und Gewichtung bereits bei reduzierter Bewegung zuverlässig anzeigen. |

### Qualitätsmanagement

| Topic | Beobachtung im Bestand | Nachher prüfen |
| --- | --- | --- |
| 00 Gesamtansicht | Die sieben Kapitelanfänge stehen direkt hinter dem jeweiligen Prüfungsfokus. Später geladene Diagramme verschieben die Position der folgenden Kapitel. | Alle sieben Hauptanker auch nach dem Laden anspringen und Kapiteltrenner von den Unterüberschriften abheben. |
| 01 Bedeutung und Eigenschaften | Das umfangreiche Kapitel enthält 16 Abschnitte. Beim Kano-Modell müssen Kurven und Erläuterungen gemeinsam erfasst werden. | Kurvenzuordnung und Leserichtung erhalten, die beiden Gewichtungsstufen der Lieferantenbewertung gesondert nachvollziehen. |
| 02 Prinzip des QM | Die Einteilung der Prüfungen verzweigt horizontal, mobil fehlt zunächst der Gesamtüberblick. | Zentrale Entscheidung, Vollprüfung und Stichprobe samt Anwendungsfall verfolgen. |
| 03 Prozessmanagement | Wechsel zwischen Zuständigkeiten werden bei den Schwimmbahnen durch viele sich kreuzende Verbindungen dargestellt. | Pfeilspitzen und Zuständigkeitswechsel auch beim horizontalen Lesen verfolgen. |
| 04 Optimierung | Die 7M-Checkliste und die Tabelle der Qualitätskosten enthalten lange Erläuterungen und mehrere Vergleichsspalten. | Aussagekräftige Zeilenzuordnung, Prozesswirkungsgrad und Kostenarten in schmaler Breite kontrollieren. |
| 05 Techniken | Das QFD-Haus zeigt Fragen und Zusammenhänge räumlich. Die Maus-Matrix enthält sehr kleine Symbole und Gewichte. | Dach, Anforderungen und technische Merkmale mit den jeweiligen Matrixwerten vergleichen. |
| 06 Werkzeuge | Die Abgrenzung von Toleranz-, Eingriffs- und Warngrenzen ist für die Regelkarten zentral. | Linienarten und Legenden in beiden Themes sowie die kumulierte Kurve der Pareto-Analyse prüfen. |
| 07 Normen und Systeme | Die Normtabellen stehen neben sehr anders aufgebauten Modellen wie Dokumentationspyramide und Auditablauf. | Ausgabestand, Zuordnung der Normen und Abfolge der Zertifizierung ohne abgeschnittene Bezeichnungen lesen. |

### Wirtschaftsrecht

| Topic | Beobachtung im Bestand | Nachher prüfen |
| --- | --- | --- |
| 00 Gesamtansicht | Das Nachschlagewerk folgt als zehnter Block auf Vorlesung 9 und nimmt auf Mobil annähernd die Hälfte der Gesamthöhe ein. | Direkt zum Nachschlagewerk und zurück zum Fall springen, ohne sich durch die Normen zu scrollen. |
| 01 Kaufleute | Mit jedem neuen Fall folgen mehrere fast gleich gewichtete Blöcke zu Sachverhalt, Frage und Tatbestand. | Den Wechsel vom Kleingewerbe zum wachsenden Betrieb und die jeweilige Registerlage unmittelbar erkennen. |
| 02 Handelsregister | Die drei Überschriften „schweigt“, „spricht richtig“ und „spricht falsch“ bilden bereits eine gute Vergleichsfolge. | In der Risikomatrix jeden Fall nach dem mobilen Umbruch noch dem passenden Absatz von § 15 zuordnen. |
| 03 Firmenrecht | Auf die Begriffsabgrenzung folgen viele visuell ähnliche Fallstationen. Das erschwert den Sprung zum Haftungsfall. | Übertragung, Fortführung und Haftung für Altschulden getrennt auffinden und im Gesamtfall verbinden. |
| 04 Vollmachten | Mehrere identische Rückblicküberschriften unterbrechen Annas Fall. Der Bestand zählt 81 Karten und Hinweise. | Erteilung, Umfang, Grenzen und Erlöschen entlang des Falls durchgehen und mit der Handlungsvollmacht vergleichen. |
| 05 Handelsvertreter | Lange Falltexte und Normschemata trennen die Pflichten der Beteiligten voneinander. | Unternehmer und Handelsvertreter in derselben Konstellation erkennen und Provision von Ausgleich unterscheiden. |
| 06 Handelsgeschäfte | Die Entscheidungsschemata verteilen sich über breite Flächen. Mobil sind zuweilen nur einzelne Verzweigungen sichtbar. | Weg von der Lieferung über die Untersuchung zur Rüge mit Zeitbezug und Rechtsfolge verfolgen. |
| 07 Personengesellschaften | Die Abschnitte zu GbR, OHG und KG verwenden ähnliche Fallblöcke. Der Schluss zur stillen Gesellschaft ist besonders lang. | Rechtsformen schnell unterscheiden und Geschäftsführung, Vertretung und Haftung direkt vergleichen. |
| 08 GmbH | Der Einstieg zur Gründung sieht den späteren Abschnitten zu Geschäftsführung und Krise sehr ähnlich. | Vorgründung, Gründung und Eintragung mit den jeweils handelnden Personen und Haftungsfragen verbinden. |
| 09 Gesetzestexte | Im Nachschlagewerk stehen 350 Karten und Hinweise. Allein der BGB-Abschnitt misst bei 390 px Breite im hellen Theme über 116.000 CSS-Pixel. | Einzelne Norm per Nummer und Begriff finden, Filter zurücksetzen, Fundstelle und Quellenlücken auch im Druck erhalten. |
| 10 Verein, AG und SE | Die Normenliste dominiert den Einstieg. Bei den anschließenden Organfragen wiederholt sich die Gliederung für jeden Fall. | Vorstand, Aufsichtsrat und Hauptversammlung am Fall zuordnen und fehlende Normtexte zur SE klar kennzeichnen. |

### Technische Einordnung der Ausgangsaufnahmen

- **288 Browserfälle** decken die Semesterübersicht, sechs Modulansichten, das QM-Heft und 64 Topics jeweils bei 1.440 und 390 Pixeln in beiden Themes ab. Die Messprotokolle melden keinen Seitenüberlauf, keine Browserausnahme, keine KaTeX-Fehlermarkierung und kein beim Messzeitpunkt als defekt erkanntes Bild.
- **482 Abschnittspaare** wurden als Desktopaufnahme in Hell und Mobilaufnahme in Dunkel gesichtet. Von den 623 gerenderten Topic-Abschnitten je Kombination sind 141 zusätzlich eingebettete Kapitelabschnitte in den Gesamtansichten. Die 17 eigenen Kapitelanker der Gesamtansichten bleiben in der Auswertung. Die Aufnahmen zeigen Ausschnitte. Sie ersetzen keine Prüfung jedes Pixels der teilweise sehr langen Abschnitte.
- **18 Hinweise zu langen Codezeilen** stammen aus neun Data-Science-Topics in beiden mobilen Themes. In einer gesonderten Stichprobe von acht Topics aller sechs Module ließen sich alle 162 gemessenen inneren Scrollbereiche mit mehr als 20 Pixeln Überbreite bis zum rechten Rand bewegen. Die Erkennbarkeit der Scrollmöglichkeit und das gemeinsame Lesen zusammengehöriger Daten bleiben eigene Prüfpunkte.
- **Nachgeladene Diagramme** verschoben bei einigen Aufnahmen den sichtbaren Ausschnitt. Für die 17 Übersichtssprünge sowie bei auffälligen Abweichungen und Animationen wurden 245 Bilder direkt am Zielanker neu aufgenommen. Der lokale Sichtungsindex unter `tmp/before-audit/index.html` bietet die 964 Bildverweise nach Kapitel und Anker gefiltert an. Er gehört wie die Screenshots zu den temporären Prüfdaten.
