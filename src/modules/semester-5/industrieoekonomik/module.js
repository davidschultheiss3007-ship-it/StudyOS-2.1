import partOnePdf from '../../../../sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 1.pdf?url';
import partTwoPdf from '../../../../sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 2.pdf?url';
import partThreePdf from '../../../../sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 3.pdf?url';
import practiceOnePdf from '../../../../sources/semester-5/Industrieökonomik/Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 1.pdf?url';
import practiceTwoPdf from '../../../../sources/semester-5/Industrieökonomik/Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 2.pdf?url';
import practiceThreePdf from '../../../../sources/semester-5/Industrieökonomik/Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 3.pdf?url';
import { meta as partOne } from './topics/01-ioek-teil-1.js';
import { meta as partTwo } from './topics/02-ioek-teil-2.js';
import { meta as partThree } from './topics/03-ioek-teil-3.js';
import { meta as partFour } from './topics/04-ioek-teil-4.js';
import { meta as partFive } from './topics/05-ioek-teil-5.js';
import { meta as partSix } from './topics/06-ioek-teil-6.js';
import { meta as partSeven } from './topics/07-ioek-teil-7.js';
import partFourPdf from '../../../../sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 4.pdf?url';
import partFivePdf from '../../../../sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 5.pdf?url';
import partSixPdf from '../../../../sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 6.pdf?url';
import partSevenPdf from '../../../../sources/semester-5/Industrieökonomik/Industrieökonomik WS 26-27 Teil 7.pdf?url';
import practiceFourPdf from '../../../../sources/semester-5/Industrieökonomik/Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 4.pdf?url';
import practiceFivePdf from '../../../../sources/semester-5/Industrieökonomik/Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 5.pdf?url';
import practiceSixPdf from '../../../../sources/semester-5/Industrieökonomik/Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 6.pdf?url';
import practiceSevenPdf from '../../../../sources/semester-5/Industrieökonomik/Übungsvertiefung/IÖK Vertiefung und Wiederholung Teil 7.pdf?url';

export const module = {
  id: 'industrieoekonomik',
  semesterId: 'semester-5',
  title: 'Industrieökonomik',
  shortTitle: 'Industrieökonomik',
  description: 'Von den Grundlagen über Konkurrenz und Monopol bis zu Oligopol, Spieltheorie und Produktdifferenzierung. Alle sieben vorliegenden Vorlesungsteile mit zugehöriger Vertiefung sind als Topics verfügbar.',
  status: 'in-progress',
  examDate: null,
  accent: 'var(--color-module-pink)',
  sources: [
    { title: 'Vorlesung · Teil 1', detail: 'Originalskript · Folien 1–47 · PDF', href: partOnePdf },
    { title: 'Vorlesung · Teil 2', detail: 'Originalskript · Folien 48–65 · PDF', href: partTwoPdf },
    { title: 'Vorlesung · Teil 3', detail: 'Originalskript · Folien 66–94 · PDF', href: partThreePdf },
    { title: 'Vorlesung · Teil 4', detail: 'Originalskript · Folien 95–108 · PDF', href: partFourPdf },
    { title: 'Vorlesung · Teil 5', detail: 'Originalskript · Folien 109–127 · PDF', href: partFivePdf },
    { title: 'Vorlesung · Teil 6', detail: 'Originalskript · Folien 128–167 · PDF', href: partSixPdf },
    { title: 'Vorlesung · Teil 7', detail: 'Originalskript · Folien 168–200 · PDF', href: partSevenPdf },
    { title: 'Vertiefung und Wiederholung · Teil 1', detail: 'Originalmaterial · PDF', href: practiceOnePdf },
    { title: 'Vertiefung und Wiederholung · Teil 2', detail: 'Originalmaterial · PDF', href: practiceTwoPdf },
    { title: 'Vertiefung und Wiederholung · Teil 3', detail: 'Originalmaterial · PDF', href: practiceThreePdf },
    { title: 'Vertiefung und Wiederholung · Teil 4', detail: 'Originalmaterial · PDF', href: practiceFourPdf },
    { title: 'Vertiefung und Wiederholung · Teil 5', detail: 'Originalmaterial · PDF', href: practiceFivePdf },
    { title: 'Vertiefung und Wiederholung · Teil 6', detail: 'Originalmaterial · PDF', href: practiceSixPdf },
    { title: 'Vertiefung und Wiederholung · Teil 7', detail: 'Originalmaterial · PDF', href: practiceSevenPdf },
  ],
  topics: [partOne, partTwo, partThree, partFour, partFive, partSix, partSeven].map(meta => ({
    ...meta, status: 'available', hasContent: true,
  })),
};
