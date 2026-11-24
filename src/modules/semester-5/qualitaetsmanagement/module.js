import sourcePartOne from '../../../../sources/semester-5/Qualitätsmanagement/web/qm-teil-1-seiten-001-120.pdf?url';
import sourcePartTwo from '../../../../sources/semester-5/Qualitätsmanagement/web/qm-teil-2-seiten-121-234.pdf?url';
import sourcePartThree from '../../../../sources/semester-5/Qualitätsmanagement/web/qm-teil-3-seiten-235-327.pdf?url';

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
  sources: [
    { title: 'Gesamtskript · Teil 1 von 3', detail: 'Bedeutung und Eigenschaften der Qualität · Original-PDF-Seiten 1–120 · verlustfreier Auszug', href: sourcePartOne },
    { title: 'Gesamtskript · Teil 2 von 3', detail: 'QM-Prinzipien, Prozesse und Optimierung · Original-PDF-Seiten 121–234 · verlustfreier Auszug', href: sourcePartTwo },
    { title: 'Gesamtskript · Teil 3 von 3', detail: 'Techniken, Werkzeuge und QM-Systeme · Original-PDF-Seiten 235–327 · verlustfreier Auszug', href: sourcePartThree },
    { title: 'Prozessmanagement · Arbeitsblätter', detail: 'Original-PDF · 7 Seiten · Beschaffung, Ablauf, FMEA, Ursachen- und Schnittstellenanalyse, Verbesserungspotenziale', href: processPdf },
  ],
  topics: [{ ...meta, status: 'available', hasContent: true }],
};
