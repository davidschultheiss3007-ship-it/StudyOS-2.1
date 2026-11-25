import { meta as meta01 } from './01-qm-bedeutung-und-eigenschaften-der-qualitaet.js';
import Content01 from './01-qm-bedeutung-und-eigenschaften-der-qualitaet.mdx';
import { meta as meta02 } from './02-qm-prinzip-des-qualitaetsmanagements.js';
import Content02 from './02-qm-prinzip-des-qualitaetsmanagements.mdx';
import { meta as meta03 } from './03-qm-prozessmanagement.js';
import Content03 from './03-qm-prozessmanagement.mdx';
import { meta as meta04 } from './04-qm-qualitaets-und-prozessoptimierung.js';
import Content04 from './04-qm-qualitaets-und-prozessoptimierung.mdx';
import { meta as meta05 } from './05-qm-qualitaetstechniken.js';
import Content05 from './05-qm-qualitaetstechniken.mdx';
import { meta as meta06 } from './06-qm-qualitaetswerkzeuge.js';
import Content06 from './06-qm-qualitaetswerkzeuge.mdx';
import { meta as meta07 } from './07-qm-normen-und-qm-systeme.js';
import Content07 from './07-qm-normen-und-qm-systeme.mdx';
import { meta as metaOverview } from './00-qm-gesamtansicht.js';
import ContentOverview from './00-qm-gesamtansicht.mdx';

// Seven chapter topics are the single source of truth. The overview topic
// imports their MDX bodies and renders all chapters on one page.
export const topics = [
  { ...meta01, Content: Content01 },
  { ...meta02, Content: Content02 },
  { ...meta03, Content: Content03 },
  { ...meta04, Content: Content04 },
  { ...meta05, Content: Content05 },
  { ...meta06, Content: Content06 },
  { ...meta07, Content: Content07 },
  { ...metaOverview, Content: ContentOverview },
];
