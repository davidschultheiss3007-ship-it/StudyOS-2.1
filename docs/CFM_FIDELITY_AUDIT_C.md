# CorpFM Fidelity Audit C — Topics 11–13

Abschlussvermerk Root, 2026-12-09: Die unten zur zentralen Nachprüfung gemeldeten Punkte sind geschlossen. Fixed-Income-Pie 11/F20 mit kollisionsfreien Kategorien-/Wertlabels gerendert; Subprime-Achsenlabel vollständig sichtbar. Alle Topics auf Desktop hell und Mobil dunkel nachgerendert. Die zusätzlich korrigierten Absatzgrenzen in 12/13 bestehen den finalen DOM-Nachlauf ohne Befund. Nachweise: `CFM_WORKFLOW.md` und `output/playwright/cfm-workflow/report-final.json`. Die ursprünglichen Befunde bleiben als Prüfverlauf erhalten.

Stand: 09.12.2026. Scope: JS/MDX der Topics 11, 12 und 13. Keine Registrierung, Assessment-Dateien, Shared-Komponenten oder anderen Topics geändert.

## Prüfgrundlage und Umfang

- `AGENTS.md` und `docs/TOPIC_BUILD_SPEC.md`, insbesondere §2.0 und MDX-Vertrag.
- PDF 11: langfristige Fremdfinanzierung, sämtliche 22 Folien.
- PDF 12: Ratings, sämtliche 23 Folien.
- PDF 13: Sonderformen der Fremdfinanzierung, sämtliche 56 Folien.
- Vollständige Topic-Bundles einschließlich `meta.sections`, `keyTakeaways`, `examFocus` und `pitfalls`.
- Abbildungsinventar: `docs/CFM_BUILD_C.md`. Alle **101 Folien bildlich angesehen**, mit Textextraktion als Suchhilfe; Zahlen und Abbildungen anhand der PDF geprüft.
- Gerenderte 81 Abbildungen/Formeln/Tabellen je Desktop hell und Mobil dunkel: `output/playwright/cfm-workflow/desktop-11-*` bis `mobile-13-*`. Auch die rechten inneren Scrollenden der mobilen Abbildungen wurden angesehen. Kontaktbögen unter `tmp/cfm-workflow/audit-*` dienen nur als Arbeitsbelege.

Die folgenden Ergebnisse unterscheiden Text/Formeln und Abbildungen. Korrekturen waren im Auftrag ausdrücklich erlaubt und wurden lokal gehalten.

## Text, Formeln, Beispiele und Metadaten

**Kein offener P1-Inhaltsbefund nach dem Quellenabgleich.** Definitionen und zentrale Aussagen werden mit ihren Quellgrenzen wiedergegeben; keine externe fachliche Erweiterung vorgenommen.

| Topic / Quelle | Systematisch geprüfter Inhalt | Ergebnis |
| --- | --- | --- |
| 11 / F3–6 | Disagio, exakter interner Zinsfuß und Näherung; Holzwurm 100.000/95.000/8.000 EUR; 2-Jahres-Beispiel 950/50/1.050 EUR, quadratische Lösung und 7,80 % | Zahlen und Rechenschritte stimmen. Die beiden Skriptübungen stehen als `Exercise` mit sichtbarer Musterlösung. Der widersprüchliche Disagio-Vorzeichenwortlaut ist benannt. |
| 11 / F7–19 | SSD-Merkmale, Anleihenrechte und -arten, Aktie/Anleihe-Vergleich, BASF-Tabelle mit allen Ausstattungsdaten, Floater, Zerobond und Mittelstandsanleihen | Quellenwerte einschließlich Laufzeiten, Volumina, Stückelung, Ratings und Kosten vorhanden. Historische Angaben werden nicht als aktuell geprüft ausgegeben. |
| 11 / F20–22 | Marktanteile, unterschiedliche Finanzierungsnenner, Green-Bond-Klassen | Gedruckte Anteile erhalten; SSD-Länderanteile summieren sich in der Quelle nur auf 99 %, ausdrücklich markiert. Nicht beschriftete Einheit der Green-Bond-Achse nicht erfunden. |
| 12 / F3–9 | Interne/externe Ratings, Hard-/Softfacts, vier Covenants, Ratingkritik und marktimplizite Verfahren | Definitionen, Tabellen und Vergleichsmerkmale vollständig. Doppelte Covenant-Folie inhaltlich zusammengeführt. |
| 12 / F11–17 | Merton-Annahmen, Zahlungsfälle, Eigen-/Fremdkapital-Payoff, E0, d1/d2, N(−d2), KMV und Bondspread-Beispiel | Formeln mit Quelle abgeglichen. Fehlerhafter zusätzlicher Fremdkapitalausdruck und uneinheitliche Symbole D/F, UW/V und r/R werden benannt. KMV 120/90/15 → DD 2; 2,5 % und 16 % als Quellenannäherungen; Bondwerte 95,1229/94,8854 → 0,2497 % korrekt. |
| 12 / F18–23 | Kreditderivate, CDS-Definition/Settlement, sechs ISDA-Ereignisse und Marktaktivität | Sachverhalte und gedruckte Daten erhalten. Quellrundungen bei CDS-Summen sind dokumentiert. |
| 13 / F4–21 | Mezzanine-Merkmale, vier Einordnungsklassen, Instrumententabelle, Wandel-/Optionsanleihe, Leasingformen und Vor-/Nachteile | Definitionen, Renditespannen und historische Rechtsverweise erhalten. Wandlung und Optionsausübung klar unterschieden. |
| 13 / F23–28 | Factoringdefinitionen, Prozess, Funktionen, Voraussetzungen/Kosten/Nutzen und vollständige Holzmüller-Bilanzen | Alle Bilanzpositionen und Summen geprüft: 12 Mio. → 12 Mio. → 9,3 Mio. EUR; Eigenkapitalquote 12,5 % → 16,1 %. Zinsvernachlässigung ausdrücklich erhalten. |
| 13 / F30–40 | ABS, SPV, Assetklassen, Transaktion, Tranchen, Private Credit | ABS-Tabelle 20/2/2/1 Mio. EUR, Ratings AAA/A/BB/CCC und 5/6/8/15 % stimmen. Quellbezeichnungen „Asset Based“ und RMBS „Retail“/„Residential“ kenntlich gemacht. Datenstände und Rekonstruktionshinweise vorhanden. |
| 13 / F42–56 | MBS, Immobilienboom, Subprime-Entstehung, Deka-Zahlen, Bankfolgen und Quellenlinks | 105 %, 2,4/13,6/20/70 %, geringe Eigenkapitalanteile, historische Ereignisse und Kurer-Zitat abgeglichen. Composite-20/zehn-Städte-Widerspruch ausdrücklich erhalten. |

Die drei Metadatensätze passen zu den Quellen und dem jeweiligen Topic. Keine selbst verfassten Quizfragen im MDX. Alle 24 Section-IDs stimmen in Reihenfolge und Schreibweise mit `meta.sections` überein. Kein echter Ersetzungszeichen-/Fragezeichen-Encodingdefekt in den geprüften Topic-Texten festgestellt; PowerShell-Ausgabe ohne UTF-8 kann Umlaute irreführend anzeigen.

## Abbildungsbefunde und minimale Korrekturen

| Priorität | Datei / Quelle | Befund und Auswirkung | Korrektur / Status |
| --- | --- | --- | --- |
| P1 | `13-cfm-sonderformen-fremdfinanzierung.mdx`, F10, Wandelanleihen-Chart | Die ursprüngliche Pink-Pixelmaske erfasste Fremdelemente. Unmotivierte Spitzen bis ca. 2.000 EUR und ein Absturz am rechten Rand verfälschten die Kurve. | Farbmaske präzisiert und auf sichtbaren Kurvenbereich begrenzt; obere Kurve erneut aus Quellpixeln extrahiert. 1.000-EUR-Referenz und 15-Aktien-Gerade unverändert aus gedruckten Angaben. Overlay `tmp/cfm-workflow/c/13/audit-convertible.png`. |
| P1 | dieselbe Datei, F47, MBS / Leitzins | Ursprüngliche Maskierung erfasste Legende/Linie als Balkenhöhe und Legendentext als Zinswert: besonders 1993, 1997 und 1998 falsch. | Balkenfüllung und kontinuierliche Kurvenzüge getrennt aus dem Originalraster neu extrahiert. Beide Achsen unverändert (0–3.500 Mrd. USD, 0–9 %), gleiche 18 Jahre, Säulen plus Linie. Overlay `audit-mbs.png`. |
| P1 | dieselbe Datei, F52, RMBS-Ratingtranchen | Automatische Pfadverfolgung wechselte zwischen Kurven und ließ ganze Abschnitte aus. A- und AA-Verläufe waren teilweise verwechselt; AAA/A hatten Lücken. | Alle vier Originalzüge in kontrollierten Pixelkorridoren verfolgt; visuell abgelesene Leitpunkte halten die Zuordnung auch bei gestrichelten Lücken. Achsen, Reihenfolge und vier Ratings erhalten. Overlay `audit-rmbs.png`. |
| P1 | dieselbe Datei, F34, Weiterverbriefung | Letzte CDO-Tranche war BBB statt gedrucktem BB. | Nur Endknoten auf **BB** geändert. Erste MBS-Stufe bleibt AAA/A/BBB. |
| P2 | dieselbe Datei, F50 | Vollständiges y-Achsenlabel ragte im Desktop- und Mobil-Render aus dem SVG. | Lokale Chart-Höhe 320 → 440; Label vollständig beibehalten. Browser-Nachprüfung durch zentralen Lauf erforderlich. |
| P2 | `11-cfm-langfristige-fremdfinanzierung.mdx`, F20, Fixed-Income-Pie | Kleine Prozentlabels am rechten Kreisrand liegen eng übereinander (0,2/0,6/0,6/1,6). Die Werte sind richtig, aber einzeln schwer lesbar. | An Root gemeldet. Zentrale Pie-Label-Kollisionsbehandlung liegt außerhalb dieses Audit-Scopes. Befund bleibt bis deren Nachprüfung offen. |

Weitere informative Quellabbildungen wurden mit dem Inventar abgeglichen: 11/F8, F9 (beide Pies), F12, F20 (beide Pies), F21 (beide Stacks), F22; 12/F3, F4, F10, F20 (beide Schemata), F23; 13/F4–8, F17, F24, F28, F30, F32–35, F38–40, F44, F50–52. Tabellenwerte, Kategorien und Pfeilrichtungen wurden anhand der jeweiligen Folie kontrolliert.

Die US-Negative-Equity-Karte 13/F51 bleibt als zulässiges Original eingebunden; gedruckte Bundesstaatenwerte und Legende bleiben über den Vergrößerungslink zugänglich. Diagramme, Formeln und Tabellen sind keine Screenshots. Wiederholte Häuser und technische Rohre der ABS-Illustration F34 sind im vorhandenen Nachbau topologisch zusammengefasst und direkt als solche beschrieben; die Priorisierungs- und Weiterverbriefungsstufen bleiben sichtbar.

## Technischer Befund und Korrektur

P2: In Topics 12/13 erzeugten einzeilige MDX-Blockkomponenten mit unmittelbar angrenzender Prosa ungültige `<p>`-Verschachtelungen. In den drei zugewiesenen MDX-Dateien wurden ausschließlich leere Blockgrenzen nach den betroffenen Komponenten ergänzt. Keine fachlichen Änderungen dabei. Der unabhängige Browserbefund stammt aus `report-11-12-13.json`; die Bereinigung muss nach Freeze im zentralen Browserlauf bestätigt werden.

## Quellen- und Genauigkeitsgrenzen

- Gedruckte Zahlen haben Vorrang. Rasterdiagramme liefern keine zugrunde liegenden Rohdaten: 11/F8, F12, F22; 12/F10; 13/F10, F38–40, F44, F47, F50 und F52 sind ausdrücklich als rekonstruiert/kalibriert bezeichnet.
- Quellpixel begrenzen die Genauigkeit auf Linienstärke, Antialiasing, sichtbare Auflösung und Stichprobenabstand. Mehrere Dezimalstellen in internen Koordinaten dienen der Geometrie, nicht dem Anspruch wirtschaftlicher Messgenauigkeit.
- F52 enthält eine gestrichelte AA-Linie. Weiße Strichlücken wurden zwischen kontrollierten Quellleitpunkten geometrisch überbrückt; keine fehlenden Wirtschaftsdaten behauptet.
- Merton: fehlerhafter Fremdkapital-Term und wechselnde Symbolik bleiben als Quellprobleme kenntlich. Keine eigenständige vermeintliche „Korrektur“ der schlecht gesetzten erweiterten Insolvenzformel.
- Historische Gesetzes-/Steuerangaben, Marktstände und Renditespannen wurden nicht extern aktualisiert. Quellenwidersprüche bleiben benannt; keine Aussage über heutige Gültigkeit.

## Prüfung und Freeze

- `node tmp/cfm-workflow/c/check.mjs`: alle drei MDX-Dateien kompiliert; je acht Sections; sämtliche 24 IDs konsistent. 22 DataCharts, neun Mermaid-Diagramme, zwei SchematicFigures und zwei Skriptübungen.
- Desktop/Mobil-Screenshots und mobile Scrollenden vollständig visuell gesichtet; kritische Befunde oben gezielt korrigiert und Root zur Nachrenderung gemeldet.
- Finaler Inhalt eingefroren. Zentrale Lint-/Build-/Browserprüfung erfolgt durch Root nach diesem Freeze; dieser Bericht behauptet deren Ergebnis nicht vorab.
- Technischer Nachlauf durch Root: Zusätzlich leere Grenzen **vor** Blockkomponenten in 12/13 ergänzt. Der erste Produktions-DOM-Check fand noch zwei verschachtelte Absätze vor SourceNote-Blöcken (Friedman und ABS-Text); die Fachinhalte bleiben unverändert. Die finale Nachprüfung wird im Workflowbericht dokumentiert.
- Geändert: drei MDX-Dateien, dieser Bericht. JS-Metadaten unverändert. Arbeitsbelege/Skripte ausschließlich unter `tmp/cfm-workflow/`.
