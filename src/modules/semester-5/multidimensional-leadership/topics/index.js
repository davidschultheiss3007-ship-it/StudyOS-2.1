import { lazyContent } from '../../../../components/learning/lazyContent.js';
import { meta as foundations } from './01-ml-controlling-grundlagen.js';
import { meta as indicators } from './02-ml-kennzahlen-und-wertorientierung.js';
import { meta as organization } from './03-ml-ziele-regelkreise-und-organisation.js';
import { meta as personality } from './04-ml-fuehrungspersoenlichkeit.js';
import { meta as valuation } from './05-ml-wertorientierung-dcf-eva-und-cva.js';
import { meta as reporting } from './06-ml-berichtswesen-und-entscheidungsinformation.js';
import { meta as planning } from './07-ml-operative-planung-und-budgetierung.js';
import { meta as decisions } from './08-ml-operative-entscheidungsinstrumente.js';
import { meta as forecasts } from './09-ml-budgetverfahren-forecasts-und-kontrollanalysen.js';
import { meta as formulas } from './10-ml-rechenwege-und-formeluebersicht.js';
import { meta as playbook } from './11-ml-pruefungs-playbook.js';
import { meta as oralExam } from './12-ml-muendliche-pruefung.js';
import { meta as coordination } from './13-ml-koordinationsbasiertes-controlling.js';
import { meta as practice } from './14-ml-controllingorganisation-in-der-praxis.js';
import { meta as teamwork } from './15-ml-teamarbeiten.js';
import { meta as workStyle } from './16-ml-motivations-und-arbeitsstil.js';

export const topics = [
  { ...foundations, Content: lazyContent(() => import('./01-ml-controlling-grundlagen.mdx')) },
  { ...indicators, Content: lazyContent(() => import('./02-ml-kennzahlen-und-wertorientierung.mdx')) },
  { ...organization, Content: lazyContent(() => import('./03-ml-ziele-regelkreise-und-organisation.mdx')) },
  { ...personality, Content: lazyContent(() => import('./04-ml-fuehrungspersoenlichkeit.mdx')) },
  { ...valuation, Content: lazyContent(() => import('./05-ml-wertorientierung-dcf-eva-und-cva.mdx')) },
  { ...reporting, Content: lazyContent(() => import('./06-ml-berichtswesen-und-entscheidungsinformation.mdx')) },
  { ...planning, Content: lazyContent(() => import('./07-ml-operative-planung-und-budgetierung.mdx')) },
  { ...decisions, Content: lazyContent(() => import('./08-ml-operative-entscheidungsinstrumente.mdx')) },
  { ...forecasts, Content: lazyContent(() => import('./09-ml-budgetverfahren-forecasts-und-kontrollanalysen.mdx')) },
  { ...formulas, Content: lazyContent(() => import('./10-ml-rechenwege-und-formeluebersicht.mdx')) },
  { ...playbook, Content: lazyContent(() => import('./11-ml-pruefungs-playbook.mdx')) },
  { ...oralExam, Content: lazyContent(() => import('./12-ml-muendliche-pruefung.mdx')) },
  { ...coordination, Content: lazyContent(() => import('./13-ml-koordinationsbasiertes-controlling.mdx')) },
  { ...practice, Content: lazyContent(() => import('./14-ml-controllingorganisation-in-der-praxis.mdx')) },
  { ...teamwork, Content: lazyContent(() => import('./15-ml-teamarbeiten.mdx')) },
  { ...workStyle, Content: lazyContent(() => import('./16-ml-motivations-und-arbeitsstil.mdx')) },
];
