# Data Science · Kapitel 6 und 7 · Quellenkarte und Abbildungsinventar

Stand: 2026-12-11. Lokale fachliche Primärquellen, beide V26-12-10:

| Topic | PDF | PDF-Seiten | Gedruckte Folien |
| --- | --- | --- | --- |
| `10-ds-hypothesentests` | `sources/semester-5/Data Science/Data_Science_WS26_Kapitel_6.pdf` | 1–15 | 275–289 |
| `11-ds-lineare-regression` | `sources/semester-5/Data Science/Data_Science_WS26_Kapitel_7.pdf` | 1–98 | 290–387 |

Alle 113 Seiten wurden vor dem Bau als Bilder auf 15 Kontaktbögen gesichtet. Lokale Renderings und extrahierte Figuren: `tmp/pdfs/ds67/`. Die PDF-Seite ist Folie minus 274 beziehungsweise minus 289. Kapitel 8 liegt nicht vor und wird nicht gebaut.

Die Agenden auf Folien 276 und 291 bestätigen die achtteilige Reihenfolge aus Kapitel 5: 6 Hypothesentests, 7 Lineare Regression, 8 Die Hausarbeit. Die abweichenden frühen Agenden auf Folien 8 und 11 werden dadurch nicht rückwirkend vereinheitlicht. Prüfungsform bleibt Hausarbeit und Präsentation; keine Klausur.

## Vor dem Bau festgelegtes Abbildungsinventar

Weg A: gleicher Diagrammtyp mit zentraler DataChart/Formula/DataTable. Weg B: Struktur mit zentralen Learning-Komponenten. Weg D: Hochschul-Logo, Bildleiste der Titelfolien und Gericht-Clipart entfallen als reine Dekoration. Keine Diagramm-Screenshots und keine PDFs im Build.

| Folien | Informative Inhalte und Figuren | Weg |
| --- | --- | --- |
| 275–276 | Titel, Version, achtteilige Agenda | Text; D für Titelbilder/Logo |
| 277–279 | Gerichtsanalogie, H0/H1, Beweislast, Nichtablehnung | B: CompareCard/DefinitionBox |
| 280–283 | Fünf Testschritte, t-Prüfgröße, vier p-Wert-Schritte | B: Timeline; A: Formula |
| 284 | Zwei überlappende Verteilungen mit α-/β-/Power-Flächen und kritischer Grenze | A: Flächendiagramm aus kalibrierten Quellpixeln; Fehlervergleich |
| 285–287 | Zwei Einstichprobentests, Welch-Test, Apple-Test | Vollständige R-Befehle und gedruckte Ausgaben |
| 288–289 | S&P500-Hausaufgabe, Kurtosis/Korrelation, Kurs-/Renditeverlauf | Exercise; A: zwei Linienplots |
| 290–294 | Titel, Agenda, Abschnittstitel 7.1, Begriffe, Formen/Finanzbeispiele | Definitionen/Vergleich; Titeldeko D |
| 295–297 | Punktwolke vor/nach OLS, Residuenbedeutung, tips-Streudiagramm | A: zwei symbolische Scatter und tips-Scatter |
| 298–299 | Einfache und multiple Modellgleichung samt Symbolen | A: Formula mit Legenden |
| 300–301 | Dummykodierung, vier Marktsegmente und drei Dummies | A: vollständige Kodiertabelle |
| 302–304 | Abweichungszerlegung mit Scatter, SST/SSR/SSE, R² und korrigiertes R² | A: Scatter/Referenzlinien, Formeln |
| 305–310 | Abschnittstitel 7.2, lm, tips-Regression, Gerade, zwei Residuen, summary | A: Scatter mit Gerade und markierten vertikalen Abständen; Code/Ausgabe |
| 311–312 | R²-Übung mit vier Antworten und Lösung | Exercise, Quellenwiderspruch zu Antwort c sichtbar |
| 313 | Vier Anscombe-Streudiagramme mit Geraden | A: vier Scatter, R-Datensatz bereits im Modul vorhanden |
| 314–316 | Steigungsdreieck, t-Test, Prognosegleichung/EK-Rendite | A: Linie/Referenzen und Formeln |
| 317 | Annahmen | Strukturierter Vergleich |
| 318–319 | Vier Punktwolken A–D (linear/quadratisch/exponentiell/logistisch), Übung/Lösung | A: vier Scatter; Exercise |
| 320–321 | Extremer tips-Punkt und Anscombe-3-Ausreißer mit zwei Geraden | A: zwei Scatter mit Geraden |
| 322–325 | Residuenhistogramm, QQ-Plot, Histogramm mit Normalreferenz; Übung/Lösung | A: Histogramm und QQ, Normalreferenz; Exercise |
| 326–327 | Vier Residualplots A–D, Übung/Lösung | A: vier Scatter; Exercise |
| 328–330 | Residuen gegen fitted, Trichtermarkierung, drei Antworten und Lösung | A: Scatter/Trichterlinien; Exercise |
| 331–332 | size vs. total_bill, Jitter, Regressionsgerade und summary | A: drei Scatter; offene Quellfrage |
| 333–336 | CAPM/Betafaktor, Apple-Regression, α gegen 0 und β gegen 1 | A: Formeln; vollständige Befehle/Ausgaben |
| 337–340 | Abschnittstitel 7.3, smoker-Jitter, Mittelwerte/Differenz, zwei Dummytabellen, Regression | A: Scatter, Tabellen, Code/Ausgabe |
| 341–342 | Think–Pair–Share-Übung und Modell-/Nullmodelllösung | Exercise mit Musterlösung/Formula |
| 343–345 | day-Scatter/Regression, Wochentagsübung und Lösung | A: Scatter; Exercise |
| 346–349 | Abschnittstitel 7.4, multiple Gleichung/ceteris paribus, tips+smoker, zwei parallele Geraden | A: Formel und farbgetrennter Scatter; Code/Ausgabe |
| 350–352 | Zwei Ja/Nein-Übungen/Lösungen, vollständiges tips-Modell | Zwei Exercise; vollständige Ausgabe |
| 353–356 | Gold-Datenwörterbuch, Import, sechs Arbeitsaufträge, sechs Linienbefehle | A: DataTable; Exercise mit Quelllösungen |
| 357 | Sechs Zeitreihen in 2×3-Reihenfolge Gold/FX/FX.lag/Infl/MSCI/T.Bill | A: sechs Linienplots aus kalibrierten Quellpixeln |
| 358–359 | Vollständige 9×9-Korrelationsmatrix, corrplot mit Größen-/Vorzeichenkodierung | A: Tabelle und Bubble-Matrix mit neun Kategorien, Größenlegende |
| 360–363 | Gold~FX und Gold~FX.lag mit Scatter/Gerade; drei Einfachregressionen und multiple Regression | A: zwei Scatter; alle gedruckten Ausgaben und Vergleich |
| 364–366 | Abschnittstitel 7.5, zwei Punktwolken und zwei Residualplots (linear/nichtlinear) | A: vier symbolische Scatter mit Quellgeraden |
| 367 | Drei Verlaufstypen, Transformationstabelle für X und Y | A: drei Scatter ohne numerische Ticks und vollständige Vergleichstabelle |
| 368–370 | Fiktiver Sparplan, Scatter/Histogramm, lineares Modell, U-förmiger Residualplot | A: Scatter, Histogramm, Residualscatter; Code/Ausgabe |
| 371–372 | Vierte Wurzel, Scatter/Histogramm, Modell, Residualtrichter | A: zwei Scatter, Histogramm und Trichterreferenzen |
| 373–375 | Polynomformel/I(), Modelle Grad 2/4, je Residualplot und Kurvenanpassung | A: Formeln und vier Scatter/Modellkurven |
| 376–379 | Abschnittstitel 7.6, globaler F-Test/Formel, Gold- und tips-Modellvergleiche | A: Formula; sämtliche gedruckten Ausgaben |
| 380–383 | AIC/Formel, vollständiges tips-Modell/AIC, Overfitting, Vorwärts-/Rückwärtswahl | A: Formula; Vergleich/Timeline, vollständige Ausgabe |
| 384–385 | Fünf Rückwärtsschritte mit allen Df/Sum-of-Sq/RSS/AIC-Werten, Endmodell/Reihenfolge | Vollständige Ausgabe, Formel/Timeline |
| 386–387 | Vollständiges Goldmodell und vier Rückwärtsschritte, finales Modell | Vollständige Ausgabe, Formel |

## Rekonstruktionsnachweis nach Claude-Review

Gedruckte Formeln und R-Ausgaben haben Vorrang. Die tips-Diagramme verwenden den ausdrücklich benannten öffentlichen Originaldatensatz (244 Zeilen), geprüft anhand der gedruckten Koeffizienten 310 und Gruppenmittelwerte 338; lokaler Mirror und Herkunft in `src/modules/semester-5/data-science/data/`. Jitter ist neu erzeugt und gekennzeichnet. Anscombe ist der bereits benannte Originaldatensatz.

Andere Rasterdiagramme werden an gedruckten Ticks kalibriert und nach zusammenhängenden Punktgruppen erfasst. Gold 360/361: korrigierte Kalibrierung, Modelllinien vor der Punkterfassung getrennt, 309/333 sichtbare Marken statt behaupteter Rohbeobachtungen. Sparplan: 100 grafische Beobachtungen aus Plot 370 zurückgerechnet und Folgeplots daraus abgeleitet; kein Originalrohdatensatz. S&P500: Spaltenextrema ohne Glättung. Histogramme: gemessene Balkenoberkanten; Normalreferenz 324 und Trichtermarkierungen 330/372 aus PDF-Vektoren. Unbeschriftete Konzeptgrafiken erhalten keine erfundenen Skalen.

Kalibrierungen und Ableitungen: `DS_KAPITEL_6_7_CALIBRATIONS.json`; Korrekturen und Grenzen: `DS_KAPITEL_6_7_BUILD_NOTES.md`; reproduzierbarer Struktur-/Zahlencheck: `tools/check-ds-module.mjs`. Neue Gegenüberstellungen liegen dauerhaft unter `output/playwright/ds-6-7-review/`.
