# ML Prüfungstraining – Build Notes (2026-12-13)

## Was gebaut wurde und welche Befunde es löst

- **Topic 10 `ml-rechenwege-und-formeluebersicht`** – erledigt Befund **M2** (Formelindex) und **H1** (Mini-Case).
  - Sechs Sections: Wertorientierung, operative Entscheidungen, Planung & Kontrolle, Controlling im Führungs-Case, Mini-Case Bäckerei, Mini-Case Pflegezentrum.
  - Jede Formel hat drei Angaben: „Wann einsetzen“, „Entscheidungsregel“ und eine Fundstelle mit Link auf den Quellabschnitt (Anker plus Seite).
  - Eine Tabelle zeigt in 17 Zeilen, welche Kennzahl welche Case-Frage beantwortet. Sie ist als eigene Transferhilfe gekennzeichnet.
- **Formelprüfung:** 37 von 38 Formeln stimmen Zeichen für Zeichen mit den Topics 01–09 überein (Skriptprüfung). Die übrige Formel ist die Schreibweise der Diagrammbeschriftungen aus Topic 03 (Skript 1, S 35) und ist so gekennzeichnet.
- **ROI und Residualgewinn** kommen in den Quellen nicht als eigene Formeln vor. Zerlegt wird nur Kapital-Rentabilität = Kapitalumsatz × Umsatzgewinn (Topic 03). Den Residualgewinn decken EVA und CVA ab. Das steht als Hinweis im Topic.
- **Mini-Case-PDF:**
  - Fallsachverhalte und die vier Aufgaben (Szenarien A/B je Fall) sind wortgetreu übernommen, einschließlich der Originalschreibfehler.
  - Das PDF hat keine Musterlösung. Deshalb steht in jeder `<Exercise>` „Strukturvorschlag, keine Musterlösung der Dozentur“, gefolgt von der Struktur Analyse → Entscheidung → Werte → Controlling → Kommunikation → KI-Reflexion.
- **`questions.js`:**
  - 40 selbst erstellte Lernchecks zu den Topics 01–09. Jede Frage hat eine Quellangabe (Topic, Section, Seite).
  - Verteilung der richtigen Antwort auf die Positionen A–D: 9/10/11/10.
  - Die richtige Antwort ist nur 6-mal die längste Option und 7-mal die kürzeste.
  - Vier Fragen rechnen mit Übungszahlen. Sie sind als „Übungsbeispiel, nicht aus dem Skript“ markiert.
- **`exams.js`** – Befund **M1**: drei selbst erstellte Probe-Cases im Live-Case-Format.
  - Fälle: Metallbau Brandl, Feinkost Albrecht, Kessler Medientechnik.
  - Aufbau: 30 Minuten Einlesen, danach Szenarien A–C mit je 50 Punkten.
  - Raster: Analyse 10 · Controlling 12 · Entscheidung 8 · Werte 8 · Argumentation 6 · KI-Reflexion 6. Die Punkteaufteilung ist eine eigene Annahme; die Dozentur nennt nur die Kriterien.
  - Firmen, Personen und Zahlen sind fiktiv. Die Rechenwege verweisen auf die Topics 02, 05, 07, 08 und 09.
  - Alle Zahlen wurden mit Node nachgerechnet. IDs sind eindeutig, jede Aufgabe ergibt mit ihren Bewertungshinweisen genau ihre Punkte, jedes Szenario genau 50.
- **Registrierung:** `module.js` und `topics/index.js` sind gezielt ergänzt (Reihenfolge `forecasts, formulas, playbook, oralExam`). Die Einträge der Parallelworker zu Topic 11 und 12 sind erhalten.
- **Mini-Case-Quelle:** Die Detailangabe in `module.js` nennt jetzt „ohne Musterlösung · Topic 10“.

## QA

| Prüfung | Ergebnis |
| --- | --- |
| `node tools/check-ml-module.mjs` | PASS (12 Topics, 90 Sections, 170 Figures, 14 Quellen) |
| `npm run lint` | 0 Fehler, 4 bekannte Warnungen |
| `npm run build` | PASS, Assetcheck ohne PDFs |

**Browser** (Produktionsbuild, Chrome headless): geprüft wurden Topic 10, Quiz, Prüfungsliste und die geöffnete Probe-Case 1 samt aufgeklappter Lösung, jeweils bei 1440 px hell und 390 px dunkel.
- 0 Konsolenfehler, kein Seiten- oder Element-Overflow.
- 68 KaTeX-Formeln werden gerendert.
- Hash-Links springen zum Ziel-Anker (Ziel 112 px unter dem oberen Rand).

## Risiken und Hinweise

- **Badge entfernt:** Die generische `ExamCard` bricht Titel und Badge nicht um. Auf 390 px wurde dadurch „Prüfung öffnen“ abgeschnitten. Ich habe deshalb das `label`-Badge der Probe-Cases entfernt; die Kennzeichnung steht weiter in Titel („selbst erstellt“), Beschreibung und Bearbeitungshinweisen. Eine Komponentenkorrektur (`flex-wrap`/`shrink-0`) lag außerhalb meines Auftrags.
- **Fallbeschreibung als 0-Punkte-Aufgabe:** Das Exam-Schema hat kein eigenes Feld für den Falltext. Er steht deshalb als Aufgabe mit „0 P.“-Badge im Abschnitt „Fall zum Einlesen“; die Absätze bleiben über das Text-Array erhalten.
- **Fundstellen-Links:** Sie laden die Seite neu, scrollen aber zum richtigen Anker.
- Keine Commits, Pushes, Dependencies oder Komponentenänderungen.
