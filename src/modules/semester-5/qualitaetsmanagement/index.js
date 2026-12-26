import { module } from './module.js';
import { topics } from './topics/index.js';
import { questions } from './questions.js';
import { exams } from './exams.js';

import Notebook from './hefteintrag/index.mdx';
import Summary from './zusammenfassung/index.mdx';
import { meta as overview } from './topics/00-qm-gesamtansicht.js';

// The third field keeps existing notebook bookmarks usable.
const notebookSections = [
  ['bedeutung', 'Qualität und Erfolg'],
  ['qualitaetsbegriff', 'Kundenzufriedenheit', ['anforderungen']],
  ['einflussfaktoren', 'Einflussfaktoren'],
  ['lieferantenbewertung', 'Lieferantenbewertung'],
  ['qm-prinzip', 'Qualitätsplanung', ['planung']],
  ['prozesse', 'Prozesse', ['regelung', 'kennzahlen']],
  ['optimierung', 'Optimierung', ['verbesserung']],
  ['techniken', 'Qualitätstechniken', ['risiken']],
  ['werkzeuge', 'Qualitätswerkzeuge'],
  ['systeme', 'QM-Systeme', ['system']],
];

const summarySections = [
  ['zf-k1', 'Bedeutung und Eigenschaften'],
  ['zf-k2', 'Prinzip des QM'],
  ['zf-k3', 'Prozesse'],
  ['zf-k4', 'Optimierung'],
  ['zf-k5', 'Techniken'],
  ['zf-k6', 'Werkzeuge'],
  ['zf-k7', 'Normen und Systeme'],
];

// Supplementary reading stays outside the list of completable topics.
export const bundle = { module: { ...module, Notebook, notebookSections, Summary, summarySections, overviewId: overview.id }, topics, questions, exams };
