import { lazyContent } from '../../../../components/learning/lazyContent.js';
import { meta as topic1 } from './01-cfm-einfuehrung.js';
import { meta as topic2 } from './02-cfm-finanzberichte-und-kennzahlen.js';
import { meta as topic3 } from './04-cfm-finanzkennzahlen-uebung.js';
import { meta as topic4 } from './03-cfm-shareholder-value-management.js';
import { meta as topic5 } from './05-cfm-shareholder-value-uebung.js';
import { meta as topic6 } from './07-cfm-principal-agent-theorie.js';
import { meta as topic7 } from './08-cfm-eigenkapitalfinanzierung.js';
import { meta as topic8 } from './09-cfm-ipo.js';
import { meta as topic9 } from './10-cfm-fremdkapital-grundlagen.js';
import { meta as topic10 } from './11-cfm-langfristige-fremdfinanzierung.js';
import { meta as topic11 } from './12-cfm-ratings.js';
import { meta as topic12 } from './13-cfm-sonderformen-fremdfinanzierung.js';
import { meta as topic13 } from './14-cfm-kapitalstrukturpolitik.js';
import { meta as topic14 } from './15-cfm-ausschuettungspolitik.js';
import { meta as topic15 } from './16-cfm-risikomanagement.js';
import { meta as overview } from './00-cfm-gesamtansicht.js';

export const topics = [
  { ...topic1, Content: lazyContent(() => import('./01-cfm-einfuehrung.mdx')) },
  { ...topic2, Content: lazyContent(() => import('./02-cfm-finanzberichte-und-kennzahlen.mdx')) },
  { ...topic3, Content: lazyContent(() => import('./04-cfm-finanzkennzahlen-uebung.mdx')) },
  { ...topic4, Content: lazyContent(() => import('./03-cfm-shareholder-value-management.mdx')) },
  { ...topic5, Content: lazyContent(() => import('./05-cfm-shareholder-value-uebung.mdx')) },
  { ...topic6, Content: lazyContent(() => import('./07-cfm-principal-agent-theorie.mdx')) },
  { ...topic7, Content: lazyContent(() => import('./08-cfm-eigenkapitalfinanzierung.mdx')) },
  { ...topic8, Content: lazyContent(() => import('./09-cfm-ipo.mdx')) },
  { ...topic9, Content: lazyContent(() => import('./10-cfm-fremdkapital-grundlagen.mdx')) },
  { ...topic10, Content: lazyContent(() => import('./11-cfm-langfristige-fremdfinanzierung.mdx')) },
  { ...topic11, Content: lazyContent(() => import('./12-cfm-ratings.mdx')) },
  { ...topic12, Content: lazyContent(() => import('./13-cfm-sonderformen-fremdfinanzierung.mdx')) },
  { ...topic13, Content: lazyContent(() => import('./14-cfm-kapitalstrukturpolitik.mdx')) },
  { ...topic14, Content: lazyContent(() => import('./15-cfm-ausschuettungspolitik.mdx')) },
  { ...topic15, Content: lazyContent(() => import('./16-cfm-risikomanagement.mdx')) },
  { ...overview, Content: lazyContent(() => import('./00-cfm-gesamtansicht.mdx')) },
];
