import { meta as foundations } from './topics/01-ml-controlling-grundlagen.js';
import { meta as indicators } from './topics/02-ml-kennzahlen-und-wertorientierung.js';
import { meta as organization } from './topics/03-ml-ziele-regelkreise-und-organisation.js';
import { meta as personality } from './topics/04-ml-fuehrungspersoenlichkeit.js';

export const module = {
  id: 'multidimensional-leadership',
  semesterId: 'semester-5',
  title: 'Multidimensional Leadership',
  shortTitle: 'Leadership',
  description: 'Controlling als Führungsunterstützung, Kennzahlen und wertorientierte Steuerung, Unternehmensziele und Organisation sowie die Führungspersönlichkeit. Auf Grundlage der beiden vorliegenden Skripte.',
  status: 'in-progress',
  examDate: null,
  accent: 'var(--color-module-purple)',
  assessment: {
    description: 'Das Workshop-Skript bezeichnet alle Inhalte als prüfungsrelevant. Ein verbindliches Prüfungsformat, eine Dauer oder Gewichtung sind in den vorliegenden PDFs nicht angegeben.',
    source: 'Führungspersönlichkeit · PDF-Seite 2 · WS 2026/27',
  },
  sources: [
    { title: 'Skript 1 · Grundlagen Controlling', detail: '48 PDF-Seiten · gedruckte Seiten S 1–47 nach dem Deckblatt' },
    { title: 'Workshop · Führungspersönlichkeit', detail: '30 PDF-Seiten · WS 2026/27; abweichende Jahresangabe auf Seite 4' },
  ],
  topics: [foundations, indicators, organization, personality].map(meta => ({
    ...meta, status: 'available', hasContent: true,
  })),
};
