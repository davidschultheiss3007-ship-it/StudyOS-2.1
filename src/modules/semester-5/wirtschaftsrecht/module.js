import { meta as overall } from './topics/00-wr-gesamtansicht.js';
import { meta as merchants } from './topics/01-wr-kaufleute.js';
import { meta as register } from './topics/02-wr-handelsregister.js';
import { meta as firm } from './topics/03-wr-firmenrecht.js';
import { meta as authority } from './topics/04-wr-prokura-und-handlungsvollmacht.js';
import { meta as agents } from './topics/05-wr-handelsvertreter.js';
import { meta as transactions } from './topics/06-wr-handelsgeschaefte-und-handelskauf.js';
import { meta as partnerships } from './topics/07-wr-personengesellschaften.js';
import { meta as gmbh } from './topics/08-wr-gmbh.js';
import { meta as corporations } from './topics/10-wr-verein-ag-und-se.js';
import { meta as reference } from './topics/09-wr-gesetzestexte-und-definitionen.js';

export const module = {
  id: 'wirtschaftsrecht',
  semesterId: 'semester-5',
  title: 'Wirtschaftsrecht',
  shortTitle: 'Wirtschaftsrecht',
  description: 'Handels- und Gesellschaftsrecht entlang von Annas Fällen: alle neun Vorlesungen, eine vereinte Gesamtansicht und die vollständige ergänzende Gesetzes- und Definitionssammlung.',
  status: 'done',
  examDate: null,
  accent: 'var(--color-module-orange)',
  assessment: {
    description: 'Die Unterlagen nennen kein verbindliches Prüfungsformat. Quiz und Probeklausuren sind quellenbasierte Trainingsangebote; Bearbeitungszeit und Punkte der Probeklausuren sind Übungsvorgaben. Rechtsstand und Prüfvorbehalte der Quellen bleiben maßgeblich.',
    source: 'Wirtschaftsrecht 2 · Vorlesungen 1–9 · Wintersemester 2026/2027; ergänzende Gesetzessammlung, Seite 9',
  },
  sources: [
    { title: '1 · Kaufleute im Handelsrecht', detail: 'Originalskript · 57 PDF-Seiten' },
    { title: '2 · Handelsregister', detail: 'Originalskript · 31 PDF-Seiten' },
    { title: '3 · Firmenrecht', detail: 'Originalskript · 55 PDF-Seiten' },
    { title: '4 · Prokura und Handlungsvollmacht', detail: 'Originalskript · 59 PDF-Seiten' },
    { title: '5 · Handelsvertreter', detail: 'Originalskript · 55 PDF-Seiten' },
    { title: '6 · Handelsgeschäfte und Handelskauf', detail: 'Originalskript · 58 PDF-Seiten' },
    { title: '7 · Personengesellschaften und stille Gesellschaft', detail: 'Originalskript · 58 PDF-Seiten' },
    { title: '8 · Die GmbH', detail: 'Originalskript · 58 PDF-Seiten' },
    { title: '9 · Verein, AG und SE', detail: 'Originalskript · 58 PDF-Seiten · ergänzende Normtexte teilweise nicht vorhanden' },
    { title: 'Gesetzestexte und Definitionen', detail: 'Begleitdokument · 356 PDF-Seiten · Prüfvorbehalte der Quelle beachten' },
  ],
  topics: [overall, merchants, register, firm, authority, agents, transactions, partnerships, gmbh, corporations, reference].map(meta => ({
    ...meta, status: 'available', hasContent: true,
  })),
};
