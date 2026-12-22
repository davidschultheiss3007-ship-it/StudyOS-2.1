# Unabhängige Prüfung und Abschluss

## Zuerst ohne frühere Bewertungen

Leite für jedes Quellkapitel aus Lernzielen, Originalaufgaben und Skript eigenständig erwartete Leistungen ab. Versuche repräsentative **Prüfungsaufgaben** allein mit dem Abschreibinhalt zu lösen – nicht jede Nebenfolie nachzuschlagen. Prüfe insbesondere Sonderfälle, fehlende Zwischenschritte, Zahlen, Nenner, Grenzen, Formeln, Belege und unzulässige Verallgemeinerungen. Bei QM etwa die Klassen A, AB, B und C und den widersprüchlichen QZ1-Nenner auf PDF S. 114 und 120 prüfen.

Lies das Heft auch am Stück. Wo fehlt der Zusammenhang? Wo wird zweimal dasselbe erklärt? Wo entstehen Fließtextwände oder überladene Abschreibblöcke, die ins Topic oder in `NurLesen` gehören? Welche Darstellung würde eine schwierige Beziehung klarer zeigen? Prüfe hochwertige individuelle Entwürfe auf ihren Lernwert. Vergleiche übernommene Abbildungen mit dem Original. Prüfe das reale Abschreib-Budget gegen das Zielbudget (Standard: 4–6 h / 4.000–6.000 Wörter im Abschreibmodus). Halte den Erstbefund vor dem Abgleich fest.

## Nach dem Erstbefund

Vergleiche danach die Kapitelanalysen mit dem Heft. Kontrolliere A/B auch gegen den Abschreibmodus. Suche gezielt nach zwei Fehlern: übersehener prüfungsrelevanter Kernstoff **und** aufgeblähte A/B-Einstufungen (Mikro-Details, Nebenbeispiele, Doppelerklärungen). Zähle pro Kapitel die eindeutigen Pflichtkonzepte, enthaltene und offene Punkte sowie bewusste Auslassungen. Modulweit mehrfach zugeordnete IDs einmal zählen.

Der Autor führt vor und nach der Korrektur ab Projektstamm aus (Platzhalter ersetzen; optionale Budget-Flags `--max-words`, `--max-minutes`, `--max-items` bei kleineren oder abweichenden Modulen anpassen).

```sh
node .agents/skills/studyos-hefteintrag/scripts/validate-references.mjs <Modulordner>
node .agents/skills/studyos-hefteintrag/scripts/validate-coverage.mjs <Modulordner> <Laufordner>/coverage.json
npm run lint
npm run build
```

Bei der Bestandsaufnahme alter Hefte erlaubt `--legacy` am Belegprüfer Kapitelangaben nur im Linktitel. Für die Abnahme neuer Hefte den Standard verwenden. `validate-coverage.mjs` prüft Struktur, Belegzuordnung und die Kern-Umfangsleitplanken (Standard-Deckel: 6.500 Wörter im Abschreibmodus, 390 min `Zeitbudget`-Summe, 200 Pflichtkonzepte). Eine Textfundstelle beweist keine fachliche Vollständigkeit. Prüfe im Browser `/module/<moduleId>?ansicht=hefteintrag` in beiden Modi, Desktop 1440 hell, Mobil 390/360 dunkel, Themewechsel und Druck. Prüfe alle Sprungziele, Moduswechsel, Konsolenfehler, KaTeX, Lesbarkeit, Überläufe und Zeitbudgets. Befunde und Screenshots im Laufordner sichern. Vorbestehende Warnungen separat nennen.

## Eine Korrekturrunde

Codex liefert `codex-audit.md`. Jeder Befund nennt ID, Priorität, Datei und Stelle, Quelle, Auswirkung, konkrete Korrektur und prüfbares Abnahmekriterium. P0 = fachlicher Fehler oder fehlender prüfungskritischer Kern, P1 = wesentliche Verständnis- oder Nutzungslücke **oder deutliche Überschreitung des Abschreib-Budgets / Verlust der Abschreibbarkeit** (z. B. > +25 % über dem Zielbudget bzw. > 6.500 Wörter im Abschreibmodus), P2 = sinnvolle Verbesserung, P3 = Feinschliff.

**Rein-Raus-Regel:** Fordert ein Befund zusätzlichen Stoff für den Abschreibmodus, muss er die Klausurrelevanz belegen. Ist das Zielbudget bereits ausgeschöpft, benennt der Befund bzw. `revision-plan.md` konkret, was im Gegenzug gekürzt oder in `NurLesen` bzw. ins Topic (`D`) verschoben wird.

Hermes prüft gegen die Quellen. In `revision-plan.md` alle bestätigten P0/P1 und lohnende P2/P3 aufnehmen, ohne das Zielbudget zu sprengen. Ablehnungen begründen. Der ursprüngliche Autor korrigiert einmal gebündelt, prüft erneut und dokumentiert pro ID Änderung und Ergebnis in `revision-log.md`. Bei leerem Plan nur nachprüfen.

## Abschluss durch frischen Opus

Nach eigenem Erstbefund jede frühere ID als behoben, teilweise behoben, offen oder begründet verworfen bewerten. Neue Befunde und Regressionen ausweisen. In `opus-final-review.md` liefern:

- Kurzurteil und begründete Einzelbewertungen von 1–10 für Vollständigkeit, Detailtiefe, Dichte, Zusammenhang, Redundanzfreiheit, Gestaltung, Abbildungstreue, Belege, Abschreibbarkeit und Technik. Nicht geprüfte Kriterien benennen.
- Kapitelbilanz, Umfang der Quellen, Heftabschnitte, Tabellen, Grafiken, Formeln, Belege, geschätzte Zeiten und Prüfnachweise.
- Korrekturbilanz und direkt ausführbarer Restplan im Befundformat, mit Reihenfolge und Abhängigkeiten.
- Freigabereif bei abgeschlossenen Prüfungen ohne relevante Mängel, eingeschränkt bei kleineren offenen Punkten, Überarbeitung erforderlich bei offenen P0/P1. Wesentliche ungeprüfte Bereiche verhindern eine Freigabeempfehlung.

Vollständigen Bericht verlinken. Keine Änderungen durch den Endprüfer. Auf Nutzerfreigabe warten.
