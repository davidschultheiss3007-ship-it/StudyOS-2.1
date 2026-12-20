import { module } from './module.js';
import { topics } from './topics/index.js';
import { questions } from './questions.js';
import { exams } from './exams.js';

import Notebook from './hefteintrag.mdx';
import { meta as overview } from './topics/00-qm-gesamtansicht.js';

// Supplementary reading stays outside the list of completable topics.
export const bundle = { module: { ...module, Notebook, overviewId: overview.id }, topics, questions, exams };
