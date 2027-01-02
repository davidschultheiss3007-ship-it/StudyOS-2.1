import { module } from './module.js';
import { topics } from './topics/index.js';
import { questions } from './questions.js';
import { exams } from './exams.js';
import Summary from './zusammenfassung/index.mdx';

import { meta as overview } from './topics/00-wr-gesamtansicht.js';

const summarySections = [
  ['zf-k1', 'Kaufleute'],
  ['zf-k2', 'Handelsregister'],
  ['zf-k3', 'Firmenrecht'],
  ['zf-k4', 'Prokura und Handlungsvollmacht'],
  ['zf-k5', 'Handelsvertreter'],
  ['zf-k6', 'Handelsgeschäfte und Handelskauf'],
  ['zf-k7', 'Personengesellschaften'],
  ['zf-k8', 'GmbH'],
  ['zf-k9', 'Verein, AG und SE'],
];

export const bundle = { module: { ...module, overviewId: overview.id, Summary, summarySections }, topics, questions, exams };
