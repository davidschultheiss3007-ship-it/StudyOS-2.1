import { lazyContent } from '../../../../components/learning/lazyContent.js';
import { meta as partOne } from './01-ioek-teil-1.js';
import { meta as partTwo } from './02-ioek-teil-2.js';
import { meta as partThree } from './03-ioek-teil-3.js';
import { meta as partFour } from './04-ioek-teil-4.js';
import { meta as partFive } from './05-ioek-teil-5.js';
import { meta as partSix } from './06-ioek-teil-6.js';
import { meta as partSeven } from './07-ioek-teil-7.js';
import { meta as partEight } from './08-ioek-teil-8.js';
import { meta as partNine } from './09-ioek-teil-9.js';
import { meta as overview } from './00-ioek-gesamtansicht.js';

export const topics = [
  { ...partOne, Content: lazyContent(() => import('./01-ioek-teil-1.mdx')) },
  { ...partTwo, Content: lazyContent(() => import('./02-ioek-teil-2.mdx')) },
  { ...partThree, Content: lazyContent(() => import('./03-ioek-teil-3.mdx')) },
  { ...partFour, Content: lazyContent(() => import('./04-ioek-teil-4.mdx')) },
  { ...partFive, Content: lazyContent(() => import('./05-ioek-teil-5.mdx')) },
  { ...partSix, Content: lazyContent(() => import('./06-ioek-teil-6.mdx')) },
  { ...partSeven, Content: lazyContent(() => import('./07-ioek-teil-7.mdx')) },
  { ...partEight, Content: lazyContent(() => import('./08-ioek-teil-8.mdx')) },
  { ...partNine, Content: lazyContent(() => import('./09-ioek-teil-9.mdx')) },
  { ...overview, Content: lazyContent(() => import('./00-ioek-gesamtansicht.mdx')) },
];
