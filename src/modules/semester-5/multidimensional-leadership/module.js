import { meta as foundations } from './topics/01-ml-controlling-grundlagen.js';
import { meta as indicators } from './topics/02-ml-kennzahlen-und-wertorientierung.js';
import { meta as organization } from './topics/03-ml-ziele-regelkreise-und-organisation.js';
import { meta as personality } from './topics/04-ml-fuehrungspersoenlichkeit.js';
import { meta as valuation } from './topics/05-ml-wertorientierung-dcf-eva-und-cva.js';
import { meta as reporting } from './topics/06-ml-berichtswesen-und-entscheidungsinformation.js';
import { meta as planning } from './topics/07-ml-operative-planung-und-budgetierung.js';
import { meta as decisions } from './topics/08-ml-operative-entscheidungsinstrumente.js';
import { meta as forecasts } from './topics/09-ml-budgetverfahren-forecasts-und-kontrollanalysen.js';
import { meta as formulas } from './topics/10-ml-rechenwege-und-formeluebersicht.js';
import { meta as playbook } from './topics/11-ml-pruefungs-playbook.js';
import { meta as oralExam } from './topics/12-ml-muendliche-pruefung.js';
import { meta as coordination } from './topics/13-ml-koordinationsbasiertes-controlling.js';
import { meta as practice } from './topics/14-ml-controllingorganisation-in-der-praxis.js';
import { meta as teamwork } from './topics/15-ml-teamarbeiten.js';
import { meta as workStyle } from './topics/16-ml-motivations-und-arbeitsstil.js';

export const module = {
  id: 'multidimensional-leadership',
  semesterId: 'semester-5',
  title: 'Multidimensional Leadership',
  shortTitle: 'Leadership',
  description: 'Controlling als Führungsunterstützung, Kennzahlen und wertorientierte Steuerung, Unternehmensziele und Organisation sowie die Führungspersönlichkeit. Vertiefungen zu DCF, EVA und CVA, Berichtswesen, operativer Planung, Entscheidungsinstrumenten, Budgetierung, Forecasts und Kontrolle sowie zwei journalistische Führungsfälle. Ergänzend: koordinationsbasiertes Controlling und Controllingorganisation in der Praxis nach Horváth/Gleich/Seiter, die vier Teamarbeiten und der Selbsttest zu Motivations- und Arbeitsstil.',
  status: 'in-progress',
  examDate: '2026-12-18',
  accent: 'var(--color-module-purple)',
  assessment: {
    description: 'Schriftlich (50 %) · Live Decision mit KI am 18.12.2026 im Hörsaal (Datum laut Case-Teaser S. 1; die Tabelle der Gesamtprüfung S. 1 nennt als Zeitraum noch „Mitte des Semesters“ – Widerspruch der Quellen). Voraussetzung ist die Moodle-Anmeldung („Ich nehme teil“ auswählen und speichern). Laut Moodle-Hinweis (nicht in den PDFs) veröffentlicht Moodle um 13:00 Uhr den Case, anschließend Aufgabe und Szenarien A–C. Laut Case-Teaser S. 2 30 Minuten Einlesen in die Papierfassung, dann 60 Minuten Bearbeitung eines von drei Szenarien und handschriftliche Abgabe vor Ort zum Bearbeitungsschluss. Eigene Notizen und KI-Tools sind erlaubt. KI-Nutzung offenlegen, Prompts und Grenzen kritisch reflektieren und selbst entscheiden. Bewertung laut Case-Teaser S. 2: Analyse · Entscheidung · Werte · Controlling · KI-Reflexion; die Gesamtprüfung S. 2 nennt stattdessen Analyse, Werte, Controlling, Argumentation, KI-Reflexion. Empfehlung des Dozenten (Case-Teaser S. 2, §6): KI offenlegen und kritisch bewerten, die Antwort klar strukturieren „(Analyse → Entscheidung → Werte → Reflexion)“ und mit einem persönlichen Satz schließen: „Ich entscheide mich für … weil …“. Kompetenzziele (§4): Analyse, Entscheidung, Verantwortung, Medienkompetenz, Selbstführung. Widerspruch bei der Punktzahl – redaktionelle Annahme: Der neuere Stand 01.12.2026 gilt als Orientierung mit 50 von 100 Punkten ohne Seitenangabe. Der Stand vom 16.10.2026 nennt 60 Punkte und 2 bis maximal 3 Seiten für Wertorientierte Unternehmensführung/Controlling. Seitenumfang und Zusammenspiel von Papier und Moodle bleiben offen. Mündlich (50 % · 50 Punkte): Leadership – Kommunikation/Soft Skills, Präsentation in 2er-Gruppen mit 20 Minuten Vortrag und 10 Minuten Diskussion sowie Beteiligung an anderen Präsentationen; Bewertung laut Gesamtprüfung S. 2 nach Inhalt, Haltung, Struktur, Wirkung und Medienkompetenz. Handout 3–5 Seiten, mindestens zwei Medien, theoretische Fundierung mit Literatur und Praxistransfer zum schriftlichen Case. Termine: 08.01., 15.01. und 22.01.2027; Themenvergabe in den ersten Vorlesungen. Cluster: Führung & Persönlichkeit, Motivation & Kommunikation, Controlling & Verantwortung, Leadership & Zukunft.',
    source: 'Gesamtprüfung (01.12.2026, S. 1–3) und schriftliche Prüfung (Case-Teaser, S. 1–2), Moodle-Hinweis und Teilnahmeabstimmung. Ältere Angaben aus Prüfungsleistung-Leadership-HDBW-München-WS2026-2027.pdf · PDF-Seiten 1–5 (Deckblatt und S 1–4) · Stand 16.10.2026 · Frank Armbruster M.A. Quellfehler: Fußzeilen WS 2025/2026, Deckblatt/Dateiname/Termine WS 2026/27. Laptop-Freigabe laut Nutzerangabe. Die ältere PDF empfiehlt KI zur Ideenfindung, Strukturierung und Formulierung vor und während der Prüfung ohne Vollautomatisation (S. 3 der PDF).',
  },
  sources: [
    { title: 'Skript 1 · Grundlagen Controlling', detail: '48 PDF-Seiten · gedruckte Seiten S 1–47 nach dem Deckblatt' },
    { title: 'Workshop · Führungspersönlichkeit', detail: '30 PDF-Seiten · WS 2026/27; abweichende Jahresangabe auf Seite 4' },
    { title: 'Prüfungsleistungen · Multidimensional Leadership', detail: '5 PDF-Seiten: Deckblatt und 4 Inhaltsseiten · Stand 16.10.2026 · WS 2026/27; Fußzeilen abweichend WS 2025/2026' },
    { title: 'Gesamtprüfung · Überblick und Orientierung', detail: '3 PDF-Seiten · Stand 01.12.2026 · 50 Punkte je Prüfungsteil' },
    { title: 'Schriftliche Prüfung · Case-Teaser', detail: '2 PDF-Seiten · Ablauf, Hilfsmittel und Bewertung des Live-Case' },
    { title: 'Warum Führung neu gelernt werden muss', detail: '2 PDF-Seiten · FAZ 10/2021 laut Dateiname · Topic 04' },
    { title: 'Der Ausserirdische · Elon Musk', detail: '3 PDF-Seiten · DER SPIEGEL 41/2021 · Topic 04' },
    { title: 'Weber/Schäffer · Cashflow-Verfahren, EVA und Shareholder Value', detail: '15 PDF-Seiten · 2016, S. 183–195 · Topic 05' },
    { title: 'Weber/Schäffer · Berichtswesen', detail: '21 PDF-Seiten · 2016, S. 237–255 · Topic 06' },
    { title: 'Weber/Schäffer · Operative Planung und Kontrolle', detail: '46 PDF-Seiten · 2016, S. 302–343 und Kapitelauftakt · Topics 07–09' },
    { title: 'Übungsfälle · KV Mini-Case', detail: '5 PDF-Seiten · Stand 12.12.2025 · zwei Kurzfälle mit Szenarien A/B, ohne Musterlösung · Topic 10' },
    { title: 'Teamarbeiten · Leadership', detail: '6 PDF-Seiten · vier Aufträge TA I–IV · Topic 15 (Reichmann-Text zu TA IV fehlt im Quellordner)' },
    { title: 'EM-Test · Fragebogen zu Motivation und Arbeitsstil', detail: '40 PDF-Seiten · WS 2025/26 · zwei Selbsttests mit Auswertung · Topic 16' },
    { title: 'Horváth/Gleich/Seiter · Controlling (Lit1.pdf)', detail: '25 PDF-Seiten · Scan der 13. Auflage (2015), Buch-S. 43–64 und Kapitel-3-Auftakt, visuell gelesen · Topics 13–14' },
  ],
  topics: [foundations, indicators, organization, personality, valuation, reporting, planning, decisions, forecasts, formulas, playbook, oralExam, coordination, practice, teamwork, workStyle].map(meta => ({
    ...meta, status: 'available', hasContent: true,
  })),
};
