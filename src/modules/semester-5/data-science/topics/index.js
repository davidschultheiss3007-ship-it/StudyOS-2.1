import { lazyContent } from '../../../../components/learning/lazyContent.js';
import { meta as einfuehrung } from './01-ds-einfuehrung.js';
import { meta as grundlagen } from './02-ds-grundlagen-quantitativer-datenanalyse.js';
import { meta as einfuehrungR } from './03-ds-einfuehrung-in-r.js';
import { meta as edaImport } from './04-ds-eda-datenimport.js';
import { meta as edaKategorial } from './05-ds-eda-kategoriale-daten.js';
import { meta as edaNumerisch } from './06-ds-eda-numerische-daten.js';
import { meta as edaZusammenhang } from './07-ds-eda-zusammenhaenge.js';
import { meta as edaZusammenfassung } from './08-ds-eda-zusammenfassung.js';
import { meta as normalverteilung } from './09-ds-normalverteilung.js';
import { meta as hypothesentests } from './10-ds-hypothesentests.js';
import { meta as regression } from './11-ds-lineare-regression.js';

export const topics = [
  { ...einfuehrung, Content: lazyContent(() => import('./01-ds-einfuehrung.mdx')) },
  { ...grundlagen, Content: lazyContent(() => import('./02-ds-grundlagen-quantitativer-datenanalyse.mdx')) },
  { ...einfuehrungR, Content: lazyContent(() => import('./03-ds-einfuehrung-in-r.mdx')) },
  { ...edaImport, Content: lazyContent(() => import('./04-ds-eda-datenimport.mdx')) },
  { ...edaKategorial, Content: lazyContent(() => import('./05-ds-eda-kategoriale-daten.mdx')) },
  { ...edaNumerisch, Content: lazyContent(() => import('./06-ds-eda-numerische-daten.mdx')) },
  { ...edaZusammenhang, Content: lazyContent(() => import('./07-ds-eda-zusammenhaenge.mdx')) },
  { ...edaZusammenfassung, Content: lazyContent(() => import('./08-ds-eda-zusammenfassung.mdx')) },
  { ...normalverteilung, Content: lazyContent(() => import('./09-ds-normalverteilung.mdx')) },
  { ...hypothesentests, Content: lazyContent(() => import('./10-ds-hypothesentests.mdx')) },
  { ...regression, Content: lazyContent(() => import('./11-ds-lineare-regression.mdx')) },
];
