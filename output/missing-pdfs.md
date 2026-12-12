# Fehlende PDFs · Quellen-Inventur StudyOS 2.1

Stand der Nur-Lese-Inventur: **2026-12-11**.  
Geprüft wurden alle 10 registrierten Module in `src/modules/semester-4/` (4 Module) und `src/modules/semester-5/` (6 Module) gegen `CONTENT_INDEX.md`, `docs/SEMESTER_5_PREPARATION.md`, alle `docs/*_SOURCE_MAP.md`, `sources/README.md`, die jeweiligen `module.js`/Topic-Listen sowie die Original-PDFs/MDs unter `sources/`.

---

## Gesamtübersicht aller Module

| Semester | Modul (`id`) | Vorhandene PDFs | Gebaute Topics | Sicher fehlende PDFs | Unsichere Lücken | Hinweis (lokal vorhanden, noch ohne Topic) |
| --- | --- | ---: | ---: | --- | --- | --- |
| Semester 4 | `asset-management` | 9 Skripte (Kap. 1–9) | 9 + Crash | **Keine** | Keine | — |
| Semester 4 | `behavioral-finance` | 10 Skripte (Kap. 1–10) | 10 + Gesamt | **Keine** | Keine | — |
| Semester 4 | `human-resources` | 10 Skripte (HR1–HR10) | 10 | **Keine sicher belegt** | Personalfreisetzung (ggf. HR11?) | — |
| Semester 4 | `business-english` | 0 (nur `.gitkeep`) | 0 (`planned`) | **Alle Modul-PDFs** | Genaue Kapitelstruktur unbekannt | — |
| Semester 5 | `data-science` | 5 Skripte (Kap. 1–5) | 9 (Kap. 1–5) | **Kap. 6, 7, 8** (Hypothesentests / Lineare Regression / Die Hausarbeit) | Agenda-Abweichung Folie 8 vs. 11/231 *(zusätzlich fehlt `tips.csv`, kein PDF)* | — |
| Semester 5 | `corporate-financial-management` | 13 Skripte (Kap. 1–4.5; PDF 6 Dublette) | 12 | **Kap. 5 (Finanzierungspolitik), Kap. 6 (Risikomanagement)** | Formelsammlung; weitere Übungs-PDFs (Kap. 3–6) | — |
| Semester 5 | `industrieoekonomik` | 7 Vorlesungen + 7 Vertiefungen (Kap. 1–12c) | 7 | **Teil 8 ff. (Kap. 12d–17) + Vertiefungen Teil 8 ff.** | Musterlösungen zu Vertiefung Teil 1–7; Folien 26 & 30 in Teil 1 | — |
| Semester 5 | `multidimensional-leadership` | 9 PDFs (2 Kernskripte + Prüfung + 6 Literatur/Artikel) | 4 | **Controlling Skript 2 (`SK2`)** | Selbstcheck-Fragebogen; weitere Leadership-Skripte / Themenliste | 7 Begleit-/Prüfungs-PDFs liegen lokal vor, aber noch nicht in `ML_SOURCE_MAP.md`/Topics |
| Semester 5 | `qualitaetsmanagement` | 2 PDFs (Gesamtskript Kap. 0–8 + Prozessmgmt-Blätter) | 7 + Gesamt | **Keine Kapitel-PDFs** | 53 fehlende Foliennummern in `Vorlesung gesamt.pdf` / evtl. WS-26/27-Update | — |
| Semester 5 | `wirtschaftsrecht` | 9 Vorlesungen (Nr. 1–9) + Gesetzessammlung | 8 + Gesetz + Gesamt | **Vorlesung Nr. 10 (Rechnungslegung & Besteuerung)** | Mögliche VL Nr. 11 ff.; aktualisierte Gesetzessammlung für VL 9/10 | **`Vorlesung_Nr_9_Folien_Verein_AG_und_SE_HDBW.pdf` bereits lokal vorhanden**, noch nicht als Topic gebaut |

---

## Detailbefunde je Modul

### Semester 4

#### 1. Asset Management (`asset-management`) — vollständig
- **Quellenordner:** `sources/semester-4/asset-management/`
- **Erwartet:** Kapitel 1–9 laut Agenda (`skript-01-einfuehrung.md`, Folien 6 & 9, Z. 56–65, 89–98).
- **Vorhanden:** `skript-01-einfuehrung.pdf` bis `skript-09-fintechs-im-asset-management.pdf` (Folien 1–305; Folie 305 endet mit „Sie haben es geschafft! Glückwunsch!“) sowie alle 9 Topics + `10-crash-zusammenfassung-kapitel-5-9`.
- **Fehlend:** Keine PDFs fehlend.

#### 2. Behavioral Finance (`behavioral-finance`) — vollständig
- **Quellenordner:** `sources/semester-4/behavioral-finance/`
- **Erwartet:** Kapitel 1–10 laut Agenda (`skript-01-einfuehrung.md`, Folie 5, Z. 52–62).
- **Vorhanden:** `skript-01` bis `skript-09` + `BF10 - Behavioral Corporate Finance.pdf` (Folien 1–364; Folie 364 endet mit „Sie haben es geschafft! Glückwunsch!“) sowie alle 10 Topics + `00-gesamtzusammenfassung`.
- **Fehlend:** Keine PDFs fehlend.

#### 3. Human Resources (`human-resources`) — unsichere Lücke
- **Quellenordner / Zielordner:** `sources/semester-4/human-resources/`
- **Vorhanden:** 10 Skript-PDFs (`skript-01-einfuehrung.pdf` bis `skript-10-arbeitsorganisation-und-personalbeurteilung.pdf`) und 10 gebaute Topics.
- **Unsicher fehlend:**
  - **Eigenes Skript/Kapitel zu „Personalfreisetzung“ (ggf. HR11)**: `skript-01-einfuehrung.md:130-145` und `skript-02-personalpolitik.pdf` S. 18 nennen „Personalfreisetzung“ als eigenes Themenfeld der Vorlesung. In HR1–HR10 existiert dazu kein eigenes Kapitel (nur Randbezüge wie Fluktuation in HR9 S. 5 und Kündigungsschutz des Datenschutzbeauftragten in HR8 S. 41). Da keine nummerierte Kapitelagenda existiert, bleibt unklar, ob ein weiteres Skript in Moodle vorliegt.
- **Suchbegriffe für Moodle:** `Human Resources`, `Personalfreisetzung`, `Kündigung`, `HR11`, `HR 11`.

#### 4. Business English (`business-english`) — komplett fehlend
- **Quellenordner / Zielordner:** `sources/semester-4/business-english/`
- **Vorhanden:** Keine PDFs (nur `.gitkeep`), keine Topics (`module.js`: `status: 'planned'`, `topics: []`; `CONTENT_INDEX.md:10`; `docs/TOPIC_BUILD_SPEC.md:388`).
- **Sicher fehlend:** Alle Vorlesungs- und Skript-PDFs des Moduls (genaue Kapitel-/Skriptnamen im Repo nicht belegt).
- **Suchbegriffe für Moodle:** `Business English`, `English`, `Skript`, `Slides`, `Handout`, `HDBW`.

---

### Semester 5

#### 5. Analyse von Finanzdaten & Data Science (`data-science`)
- **Quellenordner / Zielordner:** `sources/semester-5/Data Science/`
- **Vorhanden:** 5 Skript-PDFs (Kapitel 1–5, Folien 1–274) und 9 gebaute Topics (`01-ds-einfuehrung` bis `09-ds-normalverteilung`).
- **Sicher fehlende PDFs:**
  1. **Kapitel 6: Hypothesentests** *(laut abweichender Agenda auf Folie 8: „Lineare Regression“)* — Beleg: `5_Data_Science_WS26_Kapitel_5.pdf` S. 2 (Folie 231), `1_Data Science_Einstieg.md:114` (Folie 11) sowie Agenden in Kap. 2–4; vgl. `docs/SEMESTER_5_PREPARATION.md:81-85`.
  2. **Kapitel 7: Lineare Regression** *(laut abweichender Agenda auf Folie 8: „Regressionsdiagnostik“)* — Beleg: `5_Data_Science_WS26_Kapitel_5.pdf` S. 2 (Folie 231), `1_Data Science_Einstieg.md:80,115`.
  3. **Kapitel 8: Die Hausarbeit** — Beleg: `5_Data_Science_WS26_Kapitel_5.pdf` S. 2 (Folie 231), `1_Data Science_Einstieg.md:81,116`, `docs/SEMESTER_5_PREPARATION.md:84-85`.
- **Hinweis (kein PDF):** Laut `docs/SEMESTER_5_PREPARATION.md:89-91` fehlt zudem der Übungsdatensatz `tips.csv` aus Moodle.
- **Suchbegriffe für Moodle:** `Data Science`, `Analyse von Finanzdaten`, `Kapitel 6`, `Kapitel 7`, `Kapitel 8`, `Hypothesentests`, `Lineare Regression`, `Regressionsdiagnostik`, `Die Hausarbeit`, `Schmitt`.

#### 6. Corporate Financial Management (`corporate-financial-management`)
- **Quellenordner / Zielordner:** `sources/semester-5/Corporate Financial Management/`
- **Vorhanden:** 13 PDFs (Kapitel 1 bis 4.5; PDF 6 ist eine vollständige Dublette von PDF 4 S. 15–34) und 12 gebaute Topics.
- **Sicher fehlende PDFs:**
  1. **Kapitel 5: Finanzierungspolitik** (Kapitalstruktur- und Dividendenpolitik) — Beleg: `1.CorpFM - Vorlesung 1.md:39,64,95` (Folien 4, 6, 9), `docs/CFM_SOURCE_MAP.md:27`, `docs/CFM_WORKFLOW.md:51`, `module.js:19`.
  2. **Kapitel 6: Risikomanagement** — Beleg: `1.CorpFM - Vorlesung 1.md:40,65,96` (Folien 4, 6, 9), `docs/CFM_SOURCE_MAP.md:27`, `docs/CFM_WORKFLOW.md:51`, `module.js:19`.
- **Unsicher fehlende PDFs:**
  - **Formelsammlung**: `1.CorpFM - Vorlesung 1.md:56` (Folie 5: „Formelsammlung vorhanden“); unklar, ob als PDF in Moodle verfügbar oder nur in der Klausur ausgeteilt.
  - **Weitere Übungs-PDFs (Kap. 3–6)**: Für Kap. 2.1 und 2.2 existieren separate Übungs-PDFs, für Kap. 3–4.5 bisher nicht.
- **Suchbegriffe für Moodle:** `CorpFM`, `Corporate Financial Management`, `Kapitel 5`, `Finanzierungspolitik`, `Kapitel 6`, `Risikomanagement`, `Formelsammlung`, `Franzen`.

#### 7. Industrieökonomik (`industrieoekonomik`)
- **Quellenordner / Zielordner:** `sources/semester-5/Industrieökonomik/` (Vorlesungen) und `sources/semester-5/Industrieökonomik/Übungsvertiefung/` (Vertiefungsblätter)
- **Vorhanden:** `Teil 1.pdf` bis `Teil 7.pdf` (Folien 1–200, decken Kap. 1 bis Kap. 12c ab) + 7 `Übungsvertiefung`-PDFs (`Teil 1` bis `Teil 7`); alle 7 Teile als Topics gebaut.
- **Sicher fehlende PDFs (laut Gesamtinhaltsverzeichnis in `Teil 1.md:5-136`, Folien 2–5):**
  1. **Vorlesung Teil 8 ff. – Fortsetzung Kapitel 12 (Oligopol und Preiskampf)**: 12.d Formale Darstellung / Bertrand-Paradoxon und 12.e Auswege aus dem Bertrand-Paradoxon (Teil 7 endet auf Folie 200 nach 12.c; `docs/IOEK_TEIL_7_BUILD_NOTES.md:24`).
  2. **Vorlesung Teil 8 ff. – Abschnitt II „Praktische Fragen der Industrieökonomik“**: Kapitel 13 (Produktwettbewerb und Marktzutritt), Kapitel 14 (Zweiseitige Märkte), Kapitel 15 (Forschung und Entwicklung).
  3. **Vorlesung Teil 8 ff. – Abschnitt III „Wettbewerbsbeschränkungen und -politik“**: Kapitel 16 (Wettbewerbsbeschränkungen), Kapitel 17 (Wettbewerbspolitik).
  4. **Übungsvertiefung ab Teil 8 ff.** (`IÖK Vertiefung und Wiederholung Teil 8.pdf` ff.) analog zu Teil 1–7 (`docs/IOEK_SOURCE_MAP.md:7-17`).
- **Unsicher fehlende PDFs:**
  - **Musterlösungen zu `IÖK Vertiefung und Wiederholung Teil 1–7`** (`docs/IOEK_SOURCE_MAP.md:35,53,66`; unklar, ob als PDF in Moodle hochgeladen).
  - *Exportlücke (vermutlich kein eigenes PDF):* Gedruckte Folien 26 und 30 fehlen in `Teil 1.pdf` (`docs/IOEK_SOURCE_MAP.md:19,53`).
- **Suchbegriffe für Moodle:** `Industrieökonomik`, `WS 26-27`, `Teil 8`, `Teil 9`, `Teil 10`, `IÖK`, `Vertiefung und Wiederholung`, `Preiskampf`, `Zweiseitige Märkte`, `Wettbewerbspolitik`, `Schlick`.

#### 8. Multidimensional Leadership (`multidimensional-leadership`)
- **Quellenordner / Zielordner:** `sources/semester-5/Multidimensional Leadership/`
- **Vorhanden (9 PDFs):**
  - Bereits als Topics gebaut (4 Topics): `SK1-Grundlagen-Controlling-Leadership-HDBW-München-WS2026-2027.pdf` (48 S.) und `SK-Führungspersönlichkeit-HDBW-M-WS-2026-2027.pdf` (30 S.).
  - Lokal bereits vorhanden (noch nicht in `ML_SOURCE_MAP.md` / Topics): `Prüfungsleistung-Leadership-HDBW-München-WS2026-2027.pdf` (5 S.), drei Weber/Schäffer-Kapitel (`Cash Flow/EVA/Shareholder Value`, `Berichtswesen`, `Operative Planung und Kontrolle`), `Lit1.pdf` (Horváth/Gleich/Seiter), `1.2_Fuehrung_FAZ_10_2021 DE.pdf`, `2.2c_Elon Musk DE.pdf`.
- **Sicher fehlendes PDF:**
  1. **Controlling-Skript 2 (`SK2`)** — Beleg: `SK1-Grundlagen-Controlling-Leadership-HDBW-München-WS2026-2027.pdf` S. 46 (gedruckte S. 45: „Ende Skript 1 (Fortsetzung in Skript 2)“); bestätigt in `CONTENT_INDEX.md:23`, `docs/ML_SOURCE_MAP.md:22-23`, `docs/ML_QA.md:5-6,83`.
- **Unsicher fehlende PDFs:**
  - **Selbstcheck-Fragebogen („Wer bin ich?“)** — referenziert in `SK-Führungspersönlichkeit-HDBW-M-WS-2026-2027.pdf` S. 28 ohne Fragen/Auswertung (`docs/ML_SOURCE_MAP.md:26-27`, `docs/ML_QA.md:83`).
  - **Weitere Leadership-Skripte / Begleitartikel & Themenvergabe-Liste** — `Prüfungsleistung-Leadership-HDBW-München-WS2026-2027.pdf` S. 5 nennt 4 Cluster (u. a. „Motivation & Kommunikation“, „Leadership & Zukunft“) und „Konkrete Themen & Vergabe folgen“; die Artikelnummerierung `1.2` / `2.2c` deutet auf weitere mögliche Kursdateien hin, konkrete Titel fehlen jedoch.
- **Suchbegriffe für Moodle:** `SK2`, `Skript 2`, `Controlling`, `Multidimensional Leadership`, `Selbstcheck`, `Fragebogen`, `Motivation`, `Kommunikation`, `Themenvergabe`, `Armbruster`.

#### 9. Qualitätsmanagement (`qualitaetsmanagement`) — keine Kapitel-PDFs fehlend (unsichere Folienlücken)
- **Quellenordner / Zielordner:** `sources/semester-5/Qualitätsmanagement/`
- **Vorhanden:** `Vorlesung gesamt.pdf` (327 S., V 2.0, Okt 2025, deckt alle Kapitel 0–8 bis Folie 380 ab, inkl. Web-Splits) + `202411 HDBW WS2425 Vorlesung Qualitätsmanagement _ Gesamte Unterlagen Prozessmanagement (1).pdf` (7 S.); alle 7 Hauptkapitel + Gesamtansicht gebaut (`module.js`: `status: 'done'`).
- **Sicher fehlend:** Keine ganzen Skripte oder Kapitel.
- **Unsicher:** In `Vorlesung gesamt.pdf` fehlen 53 gedruckte Foliennummern zwischen 1 und 380 (`docs/QM_SOURCE_MAP.md:42`). Unklar, ob bewusst ausgeblendet oder ob in Moodle eine vollständigere/neuere WS-26/27-Version existiert.
- **Suchbegriffe für Moodle:** `Qualitätsmanagement`, `Vorlesung gesamt`, `WS 26/27`, `Kleinschwärzer`.

#### 10. Wirtschaftsrecht (`wirtschaftsrecht`)
- **Quellenordner / Zielordner:** `sources/semester-5/Wirtschaftsrecht/`
- **Vorhanden:** `Vorlesung_Nr_1` bis `Vorlesung_Nr_8` (gebaut), **`Vorlesung_Nr_9_Folien_Verein_AG_und_SE_HDBW.pdf` (58 S., lokal vorhanden, aber noch nicht in `WR_SOURCE_MAP.md` / als Topic gebaut!)** sowie `Wirtschaftsrecht_2_Relevante_Gesetzestexte_Definitionen.pdf` (356 S., Stand bis VL 8).
- **Sicher fehlendes PDF:**
  1. **Vorlesung Nr. 10: Rechnungslegung und Besteuerung der Gesellschaften** — Beleg: `Vorlesung_Nr_9_Folien_Verein_AG_und_SE_HDBW.pdf` S. 58 („Ausblick · Rechnungslegung und Besteuerung der Gesellschaften (Vorlesung 10)“: Jahresabschluss/GoB, Bewertung/Offenlegung, KSt, GewSt, Abgeltungsteuer, Teileinkünfteverfahren, UStG).
- **Unsicher fehlende PDFs:**
  - **Mögliche Vorlesungen ab Nr. 11 ff.** — keine Gesamtsemesteragenda in VL 1 oder VL 9 abgedruckt; Ausblick stets nur auf die nächste Vorlesung.
  - **Aktualisierte Gesetzessammlung (`Wirtschaftsrecht_2_Relevante_Gesetzestexte_Definitionen.pdf`) für VL 9/10 ff.** — aktuelle Datei endet laut S. 9 bei Stand VL 8 (ohne SE-VO, SEAG, SEBG, § 264 HGB, KStG, GewStG, UStG).
- **Suchbegriffe für Moodle:** `Wirtschaftsrecht`, `Vorlesung_Nr_10`, `Vorlesung 10`, `Rechnungslegung`, `Besteuerung`, `Vorlesung_Nr_11`, `Gesetzestexte`, `Köster`.
