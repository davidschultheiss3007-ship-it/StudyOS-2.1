import sourcePdf from '../../../../sources/semester-5/Qualitätsmanagement/Vorlesung gesamt.pdf?url';

import { meta } from './topics/00-qm-gesamtansicht.js';
import processPdf from '../../../../sources/semester-5/Qualitätsmanagement/202411 HDBW WS2425 Vorlesung Qualitätsmanagement _ Gesamte Unterlagen Prozessmanagement (1).pdf?url';

export const module = {
  id: 'qualitaetsmanagement',
  semesterId: 'semester-5',
  title: 'Qualitätsmanagement',
  shortTitle: 'Qualitätsmanagement',
  description: 'Qualität verstehen, Prozesse absichern und verbessern: sieben Hauptkapitel von den Grundlagen über Qualitätstechniken und Werkzeuge bis zu QM-Systemen und Business Excellence.',
  status: 'done',
  examDate: null,
  accent: 'var(--color-module-teal)',
  assessment: {
    description: 'Laut Skript: Klausur, 90 Minuten, Freitext, keine Hilfsmittel; 100 % der Modulnote. Der Terminverweis im Skript gilt für das WS 25/26.',
    source: 'Qualitätsmanagement · V 2.0 · Oktober 2025 · Folie 5',
  },
  sources: [{ title: 'Qualitätsmanagement · Gesamtskript', detail: 'Original-PDF · 327 PDF-Seiten · V 2.0, Oktober 2025; gedruckte Foliennummern mit Lücken', href: sourcePdf }, { title: 'Prozessmanagement · Arbeitsblätter', detail: 'Original-PDF · 7 Seiten · Beschaffung, Ablauf, FMEA, Ursachen- und Schnittstellenanalyse, Verbesserungspotenziale', href: processPdf }],
  topics: [{ ...meta, status: 'available', hasContent: true }],
};
