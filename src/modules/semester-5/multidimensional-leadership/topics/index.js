import { meta as foundations } from './01-ml-controlling-grundlagen.js';
import Foundations from './01-ml-controlling-grundlagen.mdx';
import { meta as indicators } from './02-ml-kennzahlen-und-wertorientierung.js';
import Indicators from './02-ml-kennzahlen-und-wertorientierung.mdx';
import { meta as organization } from './03-ml-ziele-regelkreise-und-organisation.js';
import Organization from './03-ml-ziele-regelkreise-und-organisation.mdx';
import { meta as personality } from './04-ml-fuehrungspersoenlichkeit.js';
import Personality from './04-ml-fuehrungspersoenlichkeit.mdx';
import { meta as valuation } from './05-ml-wertorientierung-dcf-eva-und-cva.js';
import Valuation from './05-ml-wertorientierung-dcf-eva-und-cva.mdx';
import { meta as reporting } from './06-ml-berichtswesen-und-entscheidungsinformation.js';
import Reporting from './06-ml-berichtswesen-und-entscheidungsinformation.mdx';
import { meta as planning } from './07-ml-operative-planung-und-budgetierung.js';
import Planning from './07-ml-operative-planung-und-budgetierung.mdx';
import { meta as decisions } from './08-ml-operative-entscheidungsinstrumente.js';
import Decisions from './08-ml-operative-entscheidungsinstrumente.mdx';
import { meta as forecasts } from './09-ml-budgetverfahren-forecasts-und-kontrollanalysen.js';
import Forecasts from './09-ml-budgetverfahren-forecasts-und-kontrollanalysen.mdx';
import { meta as formulas } from './10-ml-rechenwege-und-formeluebersicht.js';
import Formulas from './10-ml-rechenwege-und-formeluebersicht.mdx';
import { meta as playbook } from './11-ml-pruefungs-playbook.js';
import Playbook from './11-ml-pruefungs-playbook.mdx';
import { meta as oralExam } from './12-ml-muendliche-pruefung.js';
import OralExam from './12-ml-muendliche-pruefung.mdx';

export const topics = [
  { ...foundations, Content: Foundations },
  { ...indicators, Content: Indicators },
  { ...organization, Content: Organization },
  { ...personality, Content: Personality },
  { ...valuation, Content: Valuation },
  { ...reporting, Content: Reporting },
  { ...planning, Content: Planning },
  { ...decisions, Content: Decisions },
  { ...forecasts, Content: Forecasts },
  { ...formulas, Content: Formulas },
  { ...playbook, Content: Playbook },
  { ...oralExam, Content: OralExam },
];
