import { module } from './module.js';
import { topics } from './topics/index.js';
import { questions } from './questions.js';
import { exams } from './exams.js';
import Summary from './zusammenfassung/index.mdx';
import { meta as overview } from './topics/00-ioek-gesamtansicht.js';

const summarySections = [
  ['zf-k1', 'Grundlagen'],
  ['zf-k2', 'Konkurrenz'],
  ['zf-k3', 'Monopol'],
  ['zf-k4', 'Monopolistische Konkurrenz'],
  ['zf-k5', 'Cournot'],
  ['zf-k6', 'Spieltheorie'],
  ['zf-k7', 'Differenzierung und Stackelberg'],
  ['zf-k8', 'Preiskampf'],
  ['zf-k9', 'Preispolitik und Plattformen'],
];

export const bundle = { module: { ...module, overviewId: overview.id, Summary, summarySections }, topics, questions, exams };
