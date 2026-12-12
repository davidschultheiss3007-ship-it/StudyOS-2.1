import { meta as overall } from './00-wr-gesamtansicht.js';
import Overall from './00-wr-gesamtansicht.mdx';
import { meta as merchants } from './01-wr-kaufleute.js';
import Merchants from './01-wr-kaufleute.mdx';
import { meta as register } from './02-wr-handelsregister.js';
import Register from './02-wr-handelsregister.mdx';
import { meta as firm } from './03-wr-firmenrecht.js';
import Firm from './03-wr-firmenrecht.mdx';
import { meta as authority } from './04-wr-prokura-und-handlungsvollmacht.js';
import Authority from './04-wr-prokura-und-handlungsvollmacht.mdx';
import { meta as agents } from './05-wr-handelsvertreter.js';
import Agents from './05-wr-handelsvertreter.mdx';
import { meta as transactions } from './06-wr-handelsgeschaefte-und-handelskauf.js';
import Transactions from './06-wr-handelsgeschaefte-und-handelskauf.mdx';
import { meta as partnerships } from './07-wr-personengesellschaften.js';
import Partnerships from './07-wr-personengesellschaften.mdx';
import { meta as gmbh } from './08-wr-gmbh.js';
import Gmbh from './08-wr-gmbh.mdx';
import { meta as corporations } from './10-wr-verein-ag-und-se.js';
import Corporations from './10-wr-verein-ag-und-se.mdx';
import { meta as reference } from './09-wr-gesetzestexte-und-definitionen.js';
import Reference from './09-wr-gesetzestexte-und-definitionen.mdx';

export const topics = [
  { ...overall, Content: Overall },
  { ...merchants, Content: Merchants },
  { ...register, Content: Register },
  { ...firm, Content: Firm },
  { ...authority, Content: Authority },
  { ...agents, Content: Agents },
  { ...transactions, Content: Transactions },
  { ...partnerships, Content: Partnerships },
  { ...gmbh, Content: Gmbh },
  { ...corporations, Content: Corporations },
  { ...reference, Content: Reference },
];
