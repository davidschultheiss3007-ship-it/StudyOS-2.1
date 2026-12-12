# Moodle-Download-Bericht · Fehlende Kurs-PDFs (StudyOS 2.1)

Stand: **2026-12-11**  
Quelle: HDBW Moodle (`https://moodle01.hdbw-hochschule.de/`), gesteuert im bestehenden eingeloggten Chrome-Fenster des Nutzers (nur Lesen/Navigieren/PDF-Download).  
Hinweis zum Umfang: Während des Laufs wurde per Korrekturmeldung auf **Semester-5-Module** eingegrenzt (Semester 4 / Business English abgebrochen, nicht weiterverarbeitet).

---

## 1. Kurzübersicht Semester 5 (Heruntergeladene & kopierte PDFs)

| Modul | Moodle-Kursname (`course/view.php`) | Moodle-Abschnitt | Originaldateiname | Zielpfad (relativ zum Repo) | Dateigröße | Seitenzahl | PDF-Prüfung |
| --- | --- | --- | --- | --- | ---: | ---: | --- |
| Analyse von Finanzdaten & Data Science (`data-science`) | `Analyse von Finanzdaten und Data Science BWL WS 26/27` (`id=4740`) | `Kapitel 6: Hypothesentests` | `Data_Science_WS26_Kapitel_6.pdf` | `sources/semester-5/Data Science/Data_Science_WS26_Kapitel_6.pdf` | 836.789 B | 15 (Folien 275–289) | OK (`%PDF-1.3`, PyMuPDF lesbar) |
| Analyse von Finanzdaten & Data Science (`data-science`) | `Analyse von Finanzdaten und Data Science BWL WS 26/27` (`id=4740`) | `Kapitel 7: Lineare Regression` | `Data_Science_WS26_Kapitel_7.pdf` | `sources/semester-5/Data Science/Data_Science_WS26_Kapitel_7.pdf` | 3.800.604 B | 98 (Folien 290–387) | OK (`%PDF-1.3`, PyMuPDF lesbar) |
| Corporate Financial Management (`corporate-financial-management`) | `Corporate Financial Management WS 26/27` (`id=5006`) | `Vorlesungen` | `2612015_ CorpFM - Vorlesung - Kapital 5.pdf` | `sources/semester-5/Corporate Financial Management/2612015_ CorpFM - Vorlesung - Kapital 5.pdf` | 1.724.806 B | 51 (Folien 1–51) | OK (`%PDF-1.6`, PyMuPDF lesbar) |
| Industrieökonomik (`industrieoekonomik`) | `Industrieökonomie WS 26/27` (`id=5078`) | `Vorlesung` | `Industrieökonomik WS 26-27 Teil 8.pdf` | `sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 8.pdf` | 917.946 B | 24 (Kap. 12d–12e, bis S. 223) | OK (`%PDF-1.7`, PyMuPDF lesbar) |

Alle 4 Dateien wurden zuerst nach `C:/Users/david/Downloads/` heruntergeladen, ohne Kollision oder Überschreiben in den jeweiligen Zielordner kopiert und per Header- und PyMuPDF-Prüfung (`fitz`) als gültige, nicht leere PDFs verifiziert.

---

## 2. Detailbefunde pro Modul (Semester 5)

### 2.1 Analyse von Finanzdaten & Data Science (`data-science`)
- **Moodle-Kurs:** `Analyse von Finanzdaten und Data Science BWL WS 26/27` (`https://moodle01.hdbw-hochschule.de/course/view.php?id=4740`)
- **Gefunden & heruntergeladen:**
  - `Data_Science_WS26_Kapitel_6.pdf` (Abschnitt `Kapitel 6: Hypothesentests`, `mod/resource/view.php?id=76459`) → `sources/semester-5/Data Science/Data_Science_WS26_Kapitel_6.pdf` (**15 Seiten**, V26-12-10, Folien 275–289: *Kapitel 6 · Hypothesentests*).
  - `Data_Science_WS26_Kapitel_7.pdf` (Abschnitt `Kapitel 7: Lineare Regression`, `mod/resource/view.php?id=76460`) → `sources/semester-5/Data Science/Data_Science_WS26_Kapitel_7.pdf` (**98 Seiten**, V26-12-10, Folien 290–387: *Kapitel 7 · Lineare Regression*).
- **Nicht in Moodle auffindbar:**
  - **Kapitel 8: Die Hausarbeit** — der Abschnitt `Kapitel 8: Hausarbeit` (`course/section.php?id=28615`) existiert, enthält aber **keine Dateien** (leere Liste). *(Organisatorische Angaben zu Hausarbeit & Präsentation stehen lediglich als Textblock im Abschnitt `Notenbildung/ Prüfungsmodalitäten in diesem Kurs`.)*
- **Nur notiert (nicht heruntergeladen):**
  - `tips` (`mod/resource/view.php?id=68421`, im Abschnitt `Kapitel 4: Explorative Datenanalyse`) — **sichtbar/vorhanden**.
  - Zusätzlich sichtbar im Abschnitt `Kapitel 7: Lineare Regression`: `Gold` (`id=68425`) und `Sparplan` (`id=68426`) sowie im Abschnitt `Literatur`: `MOSAIC-StudentGuide` (`id=68414`) und zwei `Cheatsheet mosaic` (`id=68415`, `id=68416`).

### 2.2 Corporate Financial Management (`corporate-financial-management`)
- **Moodle-Kurs:** `Corporate Financial Management WS 26/27` (`https://moodle01.hdbw-hochschule.de/course/view.php?id=5006`)
- **Gefunden & heruntergeladen:**
  - `2612015_ CorpFM - Vorlesung - Kapital 5.pdf` (Abschnitt `Vorlesungen`, Linktitel `2612015 CorpFM - Vorlesung - Kapital 5`, `mod/resource/view.php?id=76391`) → `sources/semester-5/Corporate Financial Management/2612015_ CorpFM - Vorlesung - Kapital 5.pdf` (**51 Seiten**, V26-12-07, Folien 1–51: *Kapitel 5 · Finanzierungspolitik*).
- **Nicht in Moodle auffindbar:**
  - **Kapitel 6: Risikomanagement** — noch nicht in Moodle hochgeladen (Abschnitt `Vorlesungen` endet mit Kapitel 5).
- **Nur notiert (nicht heruntergeladen):**
  - **Formelsammlung CorpFM:** im Moodle-Kurs **nicht vorhanden/nicht sichtbar**.
  - **Weitere Übungs-PDFs (Kap. 3–6):** im Moodle-Kurs **nicht vorhanden/nicht sichtbar** (nur Kap. 2.1-Übung und Kap. 2.2-Übung vorhanden, beide bereits lokal im Repo).

### 2.3 Industrieökonomik (`industrieoekonomik`)
- **Moodle-Kurs:** `Industrieökonomie WS 26/27` (`https://moodle01.hdbw-hochschule.de/course/view.php?id=5078`)
- **Gefunden & heruntergeladen:**
  - `Industrieökonomik WS 26-27 Teil 8.pdf` (Abschnitt `Vorlesung`, `mod/resource/view.php?id=76402`) → `sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 8.pdf` (**24 Seiten**, Fortsetzung Kapitel 12: *12.d Formale Darstellung* bis *12.e (3) Quersubventionierung*, gedruckte Folie bis 223).
- **Nicht in Moodle auffindbar:**
  - **Vorlesung Teil 9 ff.** (Kapitel 13–17: Produktwettbewerb/Marktzutritt, Zweiseitige Märkte, F&E, Wettbewerbsbeschränkungen, Wettbewerbspolitik) — noch nicht hochgeladen.
  - **Übungsvertiefung ab Teil 8 ff.** (`IÖK Vertiefung und Wiederholung Teil 8.pdf` ff.) — Abschnitt `Vertiefung und Wiederholung` endet aktuell bei `Teil 7` (`id=76396`, bereits lokal vorhanden).
- **Nur notiert (nicht heruntergeladen):**
  - **Musterlösungen IÖK:** im Moodle-Kurs **nicht vorhanden/nicht sichtbar**.

### 2.4 Multidimensional Leadership (`multidimensional-leadership`)
- **Moodle-Kurs:** `Multi-Dimensional Leadership WS 26/27` (`https://moodle01.hdbw-hochschule.de/course/view.php?id=4765`)
- **Gefunden & heruntergeladen:** **Keine neuen Dateien.**
- **Wichtiger Befund zu `SK2` (nicht in Moodle als Controlling-Skript 2 vorhanden):**
  - Im Abschnitt `Skripte` gibt es genau zwei Dateien:
    1. `SK1 Skript 1` (`id=69042`, Untertitel `Controlling`) — entspricht dem bereits lokal vorhandenen `SK1-Grundlagen-Controlling-Leadership-HDBW-München-WS2026-2027.pdf`.
    2. `SK2 Skript 2` (`id=69043`, Untertitel `Führungspersönlichkeit`) — verweist direkt auf `SK-Führungspersönlichkeit-HDBW-M-WS-2026-2027.pdf` (30 Seiten), das **bereits lokal im Zielordner liegt** (daher nicht erneut heruntergeladen/überschrieben).
  - Ein separates **Controlling-Skript 2** existiert im Moodle-Kurs **nicht**.
- **Nur notiert (nicht heruntergeladen, da nicht auf der Download-Liste):**
  - Abschnitt `Ihr "Tarif" - Prüfungsleistungen`: `1. Erläuterung der Gesamtprüfung` (`id=69271`), `2. Erläuterung zur schriftlichen Prüfung` (`id=69272`), `Prüfungsleistungen` (`id=69040`).
  - Abschnitt `Arbeitsunterlagen`: `Prüfungsvorbereitung: Übungscase und Szenarien` (`id=69865`), `TA Team-Arbeiten` (`id=69041`), `EM Test Motivation` (`id=69044`).
  - Abschnitt `Digitale Literaturpakete`: alle 6 dort gelisteten Literatur-/Artikel-PDFs liegen bereits lokal im Zielordner vor.
  - Abschnitt `Prüfungsleistung am 18.12.2026`: Hinweis auf Veröffentlichung des Cases am 18.12.2026 um 13:00 Uhr sowie eine Abstimmung (`mod/choice`, nicht berührt).

### 2.5 Wirtschaftsrecht (`wirtschaftsrecht`)
- **Moodle-Kurs:** `Wirtschaftsrecht 2 BWL WS 26/27` (`https://moodle01.hdbw-hochschule.de/course/view.php?id=5104`)
- **Gefunden & heruntergeladen:** **Keine neuen Dateien.**
- **Nicht in Moodle auffindbar:**
  - **Vorlesung Nr. 10 (Rechnungslegung und Besteuerung der Gesellschaften)** — noch nicht in Moodle hochgeladen. Abschnitt `Allgemeines` enthält nur `Vorlesung Nr 1` bis `Vorlesung Nr 9` (alle bereits lokal im Zielordner).
- **Nur notiert (nicht heruntergeladen):**
  - `Wirtschaftsrecht 2 Relevante Gesetzestexte Definitionen` (`id=76378`, im Abschnitt `Allgemeines` unmittelbar nach `Vorlesung Nr 9` `id=76377` angelegt) — bereits gleichnamige Datei lokal vorhanden, daher nicht überschrieben/heruntergeladen; ggf. manuell prüfen, ob die Moodle-Datei gegenüber dem lokalen Stand (VL 8) aktualisiert wurde.

---

## 3. Zusammenfassung: In Moodle nicht auffindbare Semester-5-Unterlagen

1. **Data Science:** `Kapitel 8: Hausarbeit` (Abschnitt in Moodle vorhanden, aber leer).
2. **Corporate Financial Management:** `Kapitel 6: Risikomanagement` (noch nicht hochgeladen); außerdem keine `Formelsammlung` und keine weiteren Übungs-PDFs zu Kap. 3–6 sichtbar.
3. **Industrieökonomik:** Vorlesungen `Teil 9 ff.` (Kap. 13–17), `IÖK Vertiefung und Wiederholung Teil 8 ff.` sowie `Musterlösungen` (nicht hochgeladen).
4. **Multidimensional Leadership:** Ein eigenes `Controlling-Skript 2` existiert in Moodle nicht (der Eintrag `SK2 Skript 2` verweist auf das bereits lokal vorhandene `SK-Führungspersönlichkeit-HDBW-M-WS-2026-2027.pdf`).
5. **Wirtschaftsrecht:** `Vorlesung Nr. 10` (und etwaige VL 11 ff.) noch nicht hochgeladen.

---

## 4. Hinweis zu Semester 4 (nach Korrektur abgebrochen / ausgelassen)

### 4.1 Business English (`Wirtschaftsenglisch 2 (Gruppe 2) SoSe 26`, `id=4945`)
Aufgrund der Korrekturanweisung des Koordinators (nur Semester-5-Module; Business English nicht laden und bereits geladene Dateien nicht weiterverarbeiten) wurde der Download sofort abgebrochen. Der Zielordner `sources/semester-4/business-english/` blieb **vollständig unverändert** (enthält weiterhin nur `.gitkeep`).

Folgende **10 PDFs** wurden vor Eingang der Korrekturmeldung bereits in `C:/Users/david/Downloads/` gespeichert und **nicht** ins Repository kopiert (können vom Nutzer bei Bedarf dort gelöscht oder behalten werden):
1. `Corporate Culture – Leader’s Secret Asset.pdf` (50.007 B)
2. `Course Description - Business English_SoSe.pdf` (246.050 B)
3. `Presentations - HDBW Business English SoSe 2026.pdf` (110.678 B)
4. `Evaluation Criteria for Presentations HDBW.pdf` (122.848 B)
5. `Checklist for Presentations.pdf` (1.509.473 B)
6. `Signposting Language.pdf` (55.828 B)
7. `How to take charge of your own vocabulary learning (1).pdf` (83.474 B)
8. `Why Workplace Culture Matters.pdf` (109.256 B)
9. `Meetings - Discussions.pdf` (626.407 B)
10. `business idioms updated.pdf` (359.448 B)

### 4.2 Human Resources (`Human Ressources SoSe 26`, `id=4903`)
Nach der Eingrenzung auf Semester 5 wurde der Semester-4-Kurs `Human Ressources SoSe 26` nicht mehr geöffnet; das optionale Prüfen auf `Personalfreisetzung / HR11` entfiel daher.
