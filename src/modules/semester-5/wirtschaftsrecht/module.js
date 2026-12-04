import merchantsPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_1_Folien_Kaufleute_HDBW.pdf?url';
import registerPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_2_Folien_Handelsregister_HDBW.pdf?url';
import firmPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_3_Folien_Firmenrecht_HDBW.pdf?url';
import authorityPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_4_Folien_Prokura_etc_HDBW.pdf?url';
import agentsPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_5_Folien_Handelsvertreter_HDBW.pdf?url';
import transactionsPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_6_Folien_Handelsgeschaefte_Handelskauf_HDBW.pdf?url';
import partnershipsPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_7_Folien_Personengesellschaften_stille_Gesellschaft_HDBW.pdf?url';
import gmbhPdf from '../../../../sources/semester-5/Wirtschaftsrecht/Vorlesung_Nr_8_Folien_Die_GmbH_HDBW.pdf?url';
import referencePdf from '../../../../sources/semester-5/Wirtschaftsrecht/Wirtschaftsrecht_2_Relevante_Gesetzestexte_Definitionen.pdf?url';
import { meta as overall } from './topics/00-wr-gesamtansicht.js';
import { meta as merchants } from './topics/01-wr-kaufleute.js';
import { meta as register } from './topics/02-wr-handelsregister.js';
import { meta as firm } from './topics/03-wr-firmenrecht.js';
import { meta as authority } from './topics/04-wr-prokura-und-handlungsvollmacht.js';
import { meta as agents } from './topics/05-wr-handelsvertreter.js';
import { meta as transactions } from './topics/06-wr-handelsgeschaefte-und-handelskauf.js';
import { meta as partnerships } from './topics/07-wr-personengesellschaften.js';
import { meta as gmbh } from './topics/08-wr-gmbh.js';
import { meta as reference } from './topics/09-wr-gesetzestexte-und-definitionen.js';

export const module = {
  id: 'wirtschaftsrecht',
  semesterId: 'semester-5',
  title: 'Wirtschaftsrecht',
  shortTitle: 'Wirtschaftsrecht',
  description: 'Handels- und Gesellschaftsrecht entlang von Annas Fällen: alle acht Vorlesungen, eine vereinte Gesamtansicht und die vollständige ergänzende Gesetzes- und Definitionssammlung.',
  status: 'done',
  examDate: null,
  accent: 'var(--color-module-orange)',
  assessment: {
    description: 'Die Unterlagen nennen kein verbindliches Prüfungsformat. Quiz und Probeklausuren sind quellenbasierte Trainingsangebote; Bearbeitungszeit und Punkte der Probeklausuren sind Übungsvorgaben. Rechtsstand und Prüfvorbehalte der Quellen bleiben maßgeblich.',
    source: 'Wirtschaftsrecht 2 · Vorlesungen 1–8 · Wintersemester 2026/2027; ergänzende Gesetzessammlung, Seite 9',
  },
  sources: [
    { title: '1 · Kaufleute im Handelsrecht', detail: 'Originalskript · 57 PDF-Seiten', href: merchantsPdf },
    { title: '2 · Handelsregister', detail: 'Originalskript · 31 PDF-Seiten', href: registerPdf },
    { title: '3 · Firmenrecht', detail: 'Originalskript · 55 PDF-Seiten', href: firmPdf },
    { title: '4 · Prokura und Handlungsvollmacht', detail: 'Originalskript · 59 PDF-Seiten', href: authorityPdf },
    { title: '5 · Handelsvertreter', detail: 'Originalskript · 55 PDF-Seiten', href: agentsPdf },
    { title: '6 · Handelsgeschäfte und Handelskauf', detail: 'Originalskript · 58 PDF-Seiten', href: transactionsPdf },
    { title: '7 · Personengesellschaften und stille Gesellschaft', detail: 'Originalskript · 58 PDF-Seiten', href: partnershipsPdf },
    { title: '8 · Die GmbH', detail: 'Originalskript · 58 PDF-Seiten', href: gmbhPdf },
    { title: 'Gesetzestexte und Definitionen', detail: 'Begleitdokument · 356 PDF-Seiten · Prüfvorbehalte der Quelle beachten', href: referencePdf },
  ],
  topics: [overall, merchants, register, firm, authority, agents, transactions, partnerships, gmbh, reference].map(meta => ({
    ...meta, status: 'available', hasContent: true,
  })),
};
