# Unabhängige Prüfung und Abschluss

## Zuerst ohne frühere Bewertungen

Leite für jedes Quellkapitel aus Lernzielen, Originalaufgaben und Skript eigenständig erwartete Leistungen ab. Versuche repräsentative **Prüfungsaufgaben** allein mit dem Abschreibinhalt zu lösen – nicht jede Nebenfolie nachzuschlagen. Prüfe insbesondere Sonderfälle, fehlende Zwischenschritte, Zahlen, Nenner, Grenzen, Formeln, Belege und unzulässige Verallgemeinerungen. Bei QM etwa die Klassen A, AB, B und C und den widersprüchlichen QZ1-Nenner auf PDF S. 114 und 120 prüfen.

## Visuell-didaktische Prüfung am gerenderten Heft

Lies das Heft am Stück und löse typische Aufgaben im Abschreibmodus. Prüfe bei dichten Stellen, ob man die entscheidende Beziehung direkt erkennt. Kann man etwa beide Zweige eines Falls verfolgen, zwei Varianten nach denselben Kriterien vergleichen oder einen Rechenweg selbst skizzieren? Achte auf Textboxen, die eine Beziehung aufteilen, und auf Grafiken, die der Begleittext bloß wiederholt. Auch eine überladene Grafik kann durch einen Satz gewinnen.

Vergleiche relevante Darstellungen mit dem Skript. Prüfe Richtung, Gruppierung, Skalen, Ausnahmen und Informationsverluste. Halte den Erstbefund vor dem Abgleich fest. Formuliere Verbesserungsvorschläge mit Stelle, konkreter Lernhürde und erwartetem Gewinn. Keine Mindestzahl an Grafiken oder Befunden.

## Nach dem Erstbefund

Gleiche danach Kapitelanalysen und Abbildungsinventar mit dem Heft ab. Prüfe bei visuellen Nachweisen am gerenderten Element, ob das jeweilige `detail` tatsächlich erkennbar ist. Eine vorhandene Komponente oder ein Texttreffer allein beweist das nicht. Bei einer korrekten Grafik mit veraltetem Textnachweis aktualisiere im Korrekturauftrag den Nachweis, ohne eine Abschrift zu verlangen. Kontrolliere A/B auch gegen den Abschreibmodus. Suche gezielt nach zwei Fehlern: übersehener prüfungsrelevanter Kernstoff **und** aufgeblähte A/B-Einstufungen (Mikro-Details, Nebenbeispiele, Doppelerklärungen). Zähle pro Kapitel die eindeutigen Pflichtkonzepte, enthaltene und offene Punkte sowie bewusste Auslassungen. Modulweit mehrfach zugeordnete IDs einmal zählen.

Der Autor führt vor und nach der Korrektur ab Projektstamm aus (Platzhalter ersetzen).

```sh
node .agents/skills/studyos-hefteintrag/scripts/validate-references.mjs <Modulordner>
node .agents/skills/studyos-hefteintrag/scripts/validate-coverage.mjs <Modulordner> <Laufordner>/coverage.json
npm run lint
npm run build
```

Bei der Bestandsaufnahme alter Hefte erlaubt `--legacy` am Belegprüfer Kapitelangaben nur im Linktitel. Für die Abnahme neuer Hefte den Standard verwenden. `validate-coverage.mjs` prüft Struktur, Quellen und Fundstellen gemäß [Stoffauswahl](stoff.md). Die statische Prüfung erkennt MDX-Elemente und eingebettetes JSX, aber keine dynamisch erzeugten Inhalte innerhalb importierter Komponenten. Verwende dann die einbindende Komponente als Fundstelle und prüfe das Ergebnis visuell.

Über 6.500 geschätzten Wörtern, 390 angegebenen Minuten oder 200 A/B-Konzepten gibt es Hinweise. Prüfe den tatsächlichen Aufwand einschließlich Zeichnungen und Tabellen. Die Zählung erfasst externe Komponenten nur teilweise. Nur bei ausdrücklich verbindlichen Grenzen passende Flags setzen (`--max-words`, `--max-minutes`, `--max-items`). Sie machen den jeweiligen Grenzwert zum Fehlerkriterium. `--no-budget` deaktiviert die Umfangsprüfung.

Prüfe im Browser `/module/<moduleId>?ansicht=hefteintrag` in beiden Modi, Desktop 1440 hell, Mobil 390/360 dunkel, Themewechsel und Druck. Prüfe alle Sprungziele, Moduswechsel, Konsolenfehler, KaTeX, Lesbarkeit, Überläufe und Zeitbudgets. Befunde und Screenshots im Laufordner sichern. Vorbestehende Warnungen separat nennen.

## Eine Korrekturrunde

Codex liefert `codex-audit.md`. Jeder Befund nennt ID, Priorität, Datei und Stelle, Quelle, Auswirkung, konkrete Korrektur und prüfbares Abnahmekriterium. P0 = fachlicher Fehler oder fehlender prüfungskritischer Kern, P1 = wesentliche Verständnis- oder Nutzungslücke (etwa eine unlesbare Verzweigung oder praktisch fehlende Abschreibbarkeit), P2 = sinnvolle Verbesserung, P3 = Feinschliff. Eine Zahl oder persönliche Stilpräferenz allein begründet keinen Mangel.

Bei zusätzlichem Stoff den Prüfungsnutzen gegen den Aufwand abwägen. Prüfe, ob sich Wiederholungen einsparen lassen. Bei einem Konflikt mit verbindlichen Nutzerlimits die offenen Alternativen ausweisen.

Hermes prüft gegen die Quellen. In `revision-plan.md` alle bestätigten P0/P1 und lohnende P2/P3 aufnehmen. Ablehnungen begründen. Der ursprüngliche Autor korrigiert einmal gebündelt, prüft erneut und dokumentiert pro ID Änderung und Ergebnis in `revision-log.md`. Bei leerem Plan nur nachprüfen.

## Abschluss durch frischen Opus

Nach eigenem Erstbefund jede frühere ID als behoben, teilweise behoben, offen oder begründet verworfen bewerten. Neue Befunde und Regressionen ausweisen. In `opus-final-review.md` liefern:

- Kurzurteil und begründete Einzelbewertungen von 1–10 für Vollständigkeit, Detailtiefe, Dichte, Zusammenhang, Redundanzfreiheit, Gestaltung, Abbildungstreue, Belege, Abschreibbarkeit und Technik. Nicht geprüfte Kriterien benennen.
- Kapitelbilanz, Umfang der Quellen, Heftabschnitte, Tabellen, Grafiken, Formeln, Belege, geschätzte Zeiten und Prüfnachweise.
- Korrekturbilanz und direkt ausführbarer Restplan im Befundformat, mit Reihenfolge und Abhängigkeiten.
- Freigabereif bei abgeschlossenen Prüfungen ohne relevante Mängel, eingeschränkt bei kleineren offenen Punkten, Überarbeitung erforderlich bei offenen P0/P1. Wesentliche ungeprüfte Bereiche verhindern eine Freigabeempfehlung.

Vollständigen Bericht verlinken. Keine Änderungen durch den Endprüfer. Auf Nutzerfreigabe warten.
