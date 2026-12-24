import { lazyContent } from '../../../../components/learning/lazyContent.js';
import { meta as meta01 } from './01-qm-bedeutung-und-eigenschaften-der-qualitaet.js';
import { meta as meta02 } from './02-qm-prinzip-des-qualitaetsmanagements.js';
import { meta as meta03 } from './03-qm-prozessmanagement.js';
import { meta as meta04 } from './04-qm-qualitaets-und-prozessoptimierung.js';
import { meta as meta05 } from './05-qm-qualitaetstechniken.js';
import { meta as meta06 } from './06-qm-qualitaetswerkzeuge.js';
import { meta as meta07 } from './07-qm-normen-und-qm-systeme.js';
import { meta as metaOverview } from './00-qm-gesamtansicht.js';

// Seven chapter topics are the single source of truth. The overview topic
// imports their MDX bodies and renders all chapters on one page.
export const topics = [
  { ...meta01, Content: lazyContent(() => import('./01-qm-bedeutung-und-eigenschaften-der-qualitaet.mdx')) },
  { ...meta02, Content: lazyContent(() => import('./02-qm-prinzip-des-qualitaetsmanagements.mdx')) },
  { ...meta03, Content: lazyContent(() => import('./03-qm-prozessmanagement.mdx')) },
  { ...meta04, Content: lazyContent(() => import('./04-qm-qualitaets-und-prozessoptimierung.mdx')) },
  { ...meta05, Content: lazyContent(() => import('./05-qm-qualitaetstechniken.mdx')) },
  { ...meta06, Content: lazyContent(() => import('./06-qm-qualitaetswerkzeuge.mdx')) },
  { ...meta07, Content: lazyContent(() => import('./07-qm-normen-und-qm-systeme.mdx')) },
  { ...metaOverview, Content: lazyContent(() => import('./00-qm-gesamtansicht.mdx')) },
];
