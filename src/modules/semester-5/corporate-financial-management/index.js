import { module } from './module.js';
import { topics } from './topics/index.js';
import { questions } from './questions.js';
import { exams } from './exams.js';
import Summary from './zusammenfassung/index.mdx';

import { meta as overview } from './topics/00-cfm-gesamtansicht.js';

const summarySections = [
  ['zf-k1', 'Einführung'],
  ['zf-k2', 'Finanzberichte und Kennzahlen'],
  ['zf-k3', 'Shareholder Value und CAPM'],
  ['zf-k4', 'Principal-Agency-Theorie'],
  ['zf-k5', 'Eigenkapital und Private Equity'],
  ['zf-k6', 'IPO und Kapitalerhöhung'],
  ['zf-k7', 'Kredite und kurzfristige Finanzierung'],
  ['zf-k8', 'Langfristige Finanzierung und Ratings'],
  ['zf-k9', 'Sonderformen der Fremdfinanzierung'],
  ['zf-k10', 'Kapitalstruktur und Ausschüttung'],
  ['zf-k11', 'Risikomanagement'],
];

export const bundle = { module: { ...module, overviewId: overview.id, Summary, summarySections }, topics, questions, exams };
