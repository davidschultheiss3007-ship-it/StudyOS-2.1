import { meta as foundations } from './01-ml-controlling-grundlagen.js';
import Foundations from './01-ml-controlling-grundlagen.mdx';
import { meta as indicators } from './02-ml-kennzahlen-und-wertorientierung.js';
import Indicators from './02-ml-kennzahlen-und-wertorientierung.mdx';
import { meta as organization } from './03-ml-ziele-regelkreise-und-organisation.js';
import Organization from './03-ml-ziele-regelkreise-und-organisation.mdx';
import { meta as personality } from './04-ml-fuehrungspersoenlichkeit.js';
import Personality from './04-ml-fuehrungspersoenlichkeit.mdx';

export const topics = [
  { ...foundations, Content: Foundations },
  { ...indicators, Content: Indicators },
  { ...organization, Content: Organization },
  { ...personality, Content: Personality },
];
