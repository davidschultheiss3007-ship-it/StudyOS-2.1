import { lazyContent } from '../../../../components/learning/lazyContent.js';
import { meta as overall } from './00-wr-gesamtansicht.js';
import { meta as merchants } from './01-wr-kaufleute.js';
import { meta as register } from './02-wr-handelsregister.js';
import { meta as firm } from './03-wr-firmenrecht.js';
import { meta as authority } from './04-wr-prokura-und-handlungsvollmacht.js';
import { meta as agents } from './05-wr-handelsvertreter.js';
import { meta as transactions } from './06-wr-handelsgeschaefte-und-handelskauf.js';
import { meta as partnerships } from './07-wr-personengesellschaften.js';
import { meta as gmbh } from './08-wr-gmbh.js';
import { meta as corporations } from './10-wr-verein-ag-und-se.js';
import { meta as reference } from './09-wr-gesetzestexte-und-definitionen.js';

export const topics = [
  { ...overall, Content: lazyContent(() => import('./00-wr-gesamtansicht.mdx')) },
  { ...merchants, Content: lazyContent(() => import('./01-wr-kaufleute.mdx')) },
  { ...register, Content: lazyContent(() => import('./02-wr-handelsregister.mdx')) },
  { ...firm, Content: lazyContent(() => import('./03-wr-firmenrecht.mdx')) },
  { ...authority, Content: lazyContent(() => import('./04-wr-prokura-und-handlungsvollmacht.mdx')) },
  { ...agents, Content: lazyContent(() => import('./05-wr-handelsvertreter.mdx')) },
  { ...transactions, Content: lazyContent(() => import('./06-wr-handelsgeschaefte-und-handelskauf.mdx')) },
  { ...partnerships, Content: lazyContent(() => import('./07-wr-personengesellschaften.mdx')) },
  { ...gmbh, Content: lazyContent(() => import('./08-wr-gmbh.mdx')) },
  { ...corporations, Content: lazyContent(() => import('./10-wr-verein-ag-und-se.mdx')) },
  { ...reference, Content: lazyContent(() => import('./09-wr-gesetzestexte-und-definitionen.mdx')) },
];
