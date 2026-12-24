# Übergaben

Verwende lokale Sitzungen im selben Projekt. Wer den Gesamtauftrag außerhalb von Hermes erhält, übergibt ihn einmal an Hermes. Eine bereits laufende passende Hermes-Sitzung koordiniert selbst. Mit Orca den installierten Skill `orchestration` laden und dessen aktuelle Anleitung für lokale Worker, Rückmeldungen und Wiederaufnahme beachten. Alternativ eine vorhandene lokale Sitzungssteuerung mit getrennten Kontexten verwenden.

Vor dem Start die tatsächlich verfügbaren Modellkennungen und Arbeitsverzeichnisse prüfen. Hermes verwendet sein konfiguriertes Modell. Bei Claude Opus 5.5 explizit auswählen und die Sitzungsangabe prüfen. Bei fehlender Verbindung, nicht bestätigtem Modell oder fehlender Sitzung den Auftrag mit Pfaden und letztem Stand zur Fortsetzung bereitstellen. Keine anderen Modelle still einsetzen oder fehlende Prüfungen simulieren.

## Spielraum bei der Übergabe

Gib Lernziel, Nutzerwünsche und Quellenbindung weiter. Übernimm aus früheren Läufen keine pauschalen Kürzungsverbote, Layoutvorgaben oder Mengenlimits ohne aktuellen Auftrag. Eine vollständige fachliche Aussage kann in einer Grafik, Rechnung, Tabelle oder in Worten bestehen. Bei gefordertem Inhaltserhalt prüfe die Aussagen einschließlich Ausnahmen und Zahlen. Beachte ausdrücklich verlangte Worttreue.

Der Autor darf die geplante Darstellung ändern und die Nachweise in `coverage.json` entsprechend aktualisieren. Bei einer Korrektur zählt das Lernproblem als Abnahmekriterium. Eine vorgeschlagene Lösung bleibt austauschbar.

## Arbeitsstand

Unter `tmp/hefteintrag/<moduleId>/` je Lauf einen eigenen Ordner verwenden. Hermes hält in `stand.md` Quellenstand, Aufwandsschätzung und etwaige Nutzerlimits, Rollen und Sitzungskennungen, Phase, betroffene Dateien und nächste Übergabe fest. Vorhandene Läufe nur für eine Fortsetzung verwenden. Projektdateien bearbeitet ausschließlich der Autor. Prüfer schreiben nur ihre Berichte in den Laufordner. Der Autor aktualisiert das Task-Log nach der Umsetzung.

| Übergabe | Unterlagen |
| --- | --- |
| Hermes → Kapitelanalyse | Quellenpfade, Prüfungsformat, Aufwandsrahmen, stoff.md (Konzept-Granularität) |
| Hermes → Autor | Modulpfad, Zielbudget, Originalquellen, Kapitelanalysen, konsolidierte coverage.json, structure.md, Abbildungsinventar, gestaltung.md |
| Hermes → Codex, frisch | Quellenpfade, Prüfungsformat, Zielbudget, gerendertes Heft, pruefung.md. Nach eigenem Erstbefund zusätzlich Analysen und Abdeckung |
| Hermes → bisheriger Autor | revision-plan.md mit Befund-IDs, Abwägung zum Aufwand und Abnahmebedingungen. Antwort in revision-log.md |
| Hermes → Opus, frisch | Zuerst dieselben unabhängigen Prüfgrundlagen wie für Codex. Erst nach Erstbefund zusätzlich Audit, Plan, Änderungslog und Abdeckung |

Jeder Auftrag benennt Rolle, erlaubte Dateien, Eingaben, Ausgabe und Endpunkt. Den ersten Autor für die Überarbeitung über seine Sitzungskennung fortsetzen. Für die Schlussprüfung eine **neue** Sitzung ohne übernommene Diskussion starten. Unabhängige Erstbefunde vor Offenlegung der früheren Bewertungen sichern. Auf bestätigte Übergaben warten und beim Fortsetzen bestehende Aufträge prüfen, damit keine doppelten Läufe entstehen.
