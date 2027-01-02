import { meta as partOne } from './topics/01-ioek-teil-1.js';
import { meta as partTwo } from './topics/02-ioek-teil-2.js';
import { meta as partThree } from './topics/03-ioek-teil-3.js';
import { meta as partFour } from './topics/04-ioek-teil-4.js';
import { meta as partFive } from './topics/05-ioek-teil-5.js';
import { meta as partSix } from './topics/06-ioek-teil-6.js';
import { meta as partSeven } from './topics/07-ioek-teil-7.js';
import { meta as partEight } from './topics/08-ioek-teil-8.js';
import { meta as partNine } from './topics/09-ioek-teil-9.js';
import { meta as overview } from './topics/00-ioek-gesamtansicht.js';

export const module = {
  id: 'industrieoekonomik',
  semesterId: 'semester-5',
  title: 'Industrieökonomik',
  shortTitle: 'Industrieökonomik',
  description: 'Von den Grundlagen über Konkurrenz und Monopol bis zu Oligopol, Spieltheorie, Bertrand-Preiskampf und den praktischen Fragen von Produktwettbewerb, Marktzutritt und zweiseitigen Märkten. Neun Vorlesungsteile; Vertiefungen liegen für Teil 1–8 vor.',
  status: 'in-progress',
  examDate: null,
  accent: 'var(--color-module-pink)',
  sources: [
    { title: 'Vorlesung · Teil 1', detail: 'Originalskript · Folien 1–47 · PDF' },
    { title: 'Vorlesung · Teil 2', detail: 'Originalskript · Folien 48–65 · PDF' },
    { title: 'Vorlesung · Teil 3', detail: 'Originalskript · Folien 66–94 · PDF' },
    { title: 'Vorlesung · Teil 4', detail: 'Originalskript · Folien 95–108 · PDF' },
    { title: 'Vorlesung · Teil 5', detail: 'Originalskript · Folien 109–127 · PDF' },
    { title: 'Vorlesung · Teil 6', detail: 'Originalskript · Folien 128–167 · PDF' },
    { title: 'Vorlesung · Teil 7', detail: 'Originalskript · Folien 168–200 · PDF' },
    { title: 'Vorlesung · Teil 8', detail: 'Originalskript · Kapitel 12d–12e · Folien 200–223 · 24 PDF-Seiten' },
    { title: 'Vorlesung · Teil 9', detail: 'Originalskript · Kapitel 13–14d · Folien 224–239 · 16 PDF-Seiten' },
    { title: 'Vertiefung und Wiederholung · Teil 1', detail: 'Originalmaterial · PDF' },
    { title: 'Vertiefung und Wiederholung · Teil 2', detail: 'Originalmaterial · PDF' },
    { title: 'Vertiefung und Wiederholung · Teil 3', detail: 'Originalmaterial · PDF' },
    { title: 'Vertiefung und Wiederholung · Teil 4', detail: 'Originalmaterial · PDF' },
    { title: 'Vertiefung und Wiederholung · Teil 5', detail: 'Originalmaterial · PDF' },
    { title: 'Vertiefung und Wiederholung · Teil 6', detail: 'Originalmaterial · PDF' },
    { title: 'Vertiefung und Wiederholung · Teil 7', detail: 'Originalmaterial · PDF' },
    { title: 'Vertiefung und Wiederholung · Teil 8', detail: 'Originalmaterial · Aufgaben 1–5 · 1 PDF-Seite' },
  ],
  topics: [partOne, partTwo, partThree, partFour, partFive, partSix, partSeven, partEight, partNine, overview].map(meta => ({
    ...meta, status: 'available', hasContent: true,
  })),
};
