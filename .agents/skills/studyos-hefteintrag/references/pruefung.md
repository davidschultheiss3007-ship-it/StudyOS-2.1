# Unabhängige Prüfung und Abschluss

## Zuerst ohne frühere Bewertungen

Leite für jedes Quellkapitel aus Lernzielen, Originalaufgaben und Skript eigenständig erwartete Leistungen ab. Versuche repräsentative Aufgaben allein mit dem Abschreibinhalt zu lösen. Prüfe insbesondere Sonderfälle, fehlende Zwischenschritte, Zahlen, Nenner, Grenzen, Formeln, Belege und unzulässige Verallgemeinerungen. Bei QM etwa die Klassen A, AB, B und C und den widersprüchlichen QZ1-Nenner auf PDF S. 114 und 120 prüfen.

Lies das Heft auch am Stück. Wo fehlt der Zusammenhang? Wo wird zweimal dasselbe erklärt? Welche Darstellung würde eine schwierige Beziehung klarer zeigen? Prüfe hochwertige individuelle Entwürfe auf ihren Lernwert. Vergleiche übernommene Abbildungen mit dem Original. Halte den Erstbefund vor dem Abgleich fest.

## Nach dem Erstbefund

Vergleiche danach die Kapitelanalysen mit dem Heft. Kontrolliere A/B auch gegen den Abschreibmodus. Suche besonders nach bereits bei der Auswahl übersehenem Stoff. Zähle pro Kapitel die eindeutigen Pflichtdetails, enthaltene und offene Details sowie bewusste Auslassungen. Modulweit mehrfach zugeordnete IDs einmal zählen.

Der Autor führt vor und nach der Korrektur ab Projektstamm aus (Platzhalter ersetzen).

```sh
node .agents/skills/studyos-hefteintrag/scripts/validate-references.mjs <Modulordner>
node .agents/skills/studyos-hefteintrag/scripts/validate-coverage.mjs <Modulordner> <Laufordner>/coverage.json
npm run lint
npm run build
```

Bei der Bestandsaufnahme alter Hefte erlaubt `--legacy` am Belegprüfer Kapitelangaben nur im Linktitel. Für die Abnahme neuer Hefte den Standard verwenden. Die Skripte prüfen Struktur und Belegzuordnung. Eine Textfundstelle beweist keine fachliche Vollständigkeit. Prüfe im Browser `/module/<moduleId>?ansicht=hefteintrag` in beiden Modi, Desktop 1440 hell, Mobil 390/360 dunkel, Themewechsel und Druck. Prüfe alle Sprungziele, Moduswechsel, Konsolenfehler, KaTeX, Lesbarkeit, Überläufe und Zeitbudgets. Befunde und Screenshots im Laufordner sichern. Vorbestehende Warnungen separat nennen.

## Eine Korrekturrunde

Codex liefert `codex-audit.md`. Jeder Befund nennt ID, Priorität, Datei und Stelle, Quelle, Auswirkung, konkrete Korrektur und prüfbares Abnahmekriterium. P0 = fachlicher Fehler oder fehlender Kern, P1 = wesentliche Verständnis- oder Nutzungslücke, P2 = sinnvolle Verbesserung, P3 = Feinschliff.

Hermes prüft gegen die Quellen. In `revision-plan.md` alle bestätigten P0/P1 und lohnende P2/P3 aufnehmen. Ablehnungen begründen. Der ursprüngliche Autor korrigiert einmal gebündelt, prüft erneut und dokumentiert pro ID Änderung und Ergebnis in `revision-log.md`. Bei leerem Plan nur nachprüfen.

## Abschluss durch frischen Opus

Nach eigenem Erstbefund jede frühere ID als behoben, teilweise behoben, offen oder begründet verworfen bewerten. Neue Befunde und Regressionen ausweisen. In `opus-final-review.md` liefern:

- Kurzurteil und begründete Einzelbewertungen von 1–10 für Vollständigkeit, Detailtiefe, Dichte, Zusammenhang, Redundanzfreiheit, Gestaltung, Abbildungstreue, Belege, Abschreibbarkeit und Technik. Nicht geprüfte Kriterien benennen.
- Kapitelbilanz, Umfang der Quellen, Heftabschnitte, Tabellen, Grafiken, Formeln, Belege, geschätzte Zeiten und Prüfnachweise.
- Korrekturbilanz und direkt ausführbarer Restplan im Befundformat, mit Reihenfolge und Abhängigkeiten.
- Freigabereif bei abgeschlossenen Prüfungen ohne relevante Mängel, eingeschränkt bei kleineren offenen Punkten, Überarbeitung erforderlich bei offenen P0/P1. Wesentliche ungeprüfte Bereiche verhindern eine Freigabeempfehlung.

Vollständigen Bericht verlinken. Keine Änderungen durch den Endprüfer. Auf Nutzerfreigabe warten.
