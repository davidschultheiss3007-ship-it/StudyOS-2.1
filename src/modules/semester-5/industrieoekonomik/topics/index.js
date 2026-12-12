import { meta as partOne } from './01-ioek-teil-1.js';
import PartOneContent from './01-ioek-teil-1.mdx';
import { meta as partTwo } from './02-ioek-teil-2.js';
import PartTwoContent from './02-ioek-teil-2.mdx';
import { meta as partThree } from './03-ioek-teil-3.js';
import PartThreeContent from './03-ioek-teil-3.mdx';
import { meta as partFour } from './04-ioek-teil-4.js';
import PartFourContent from './04-ioek-teil-4.mdx';
import { meta as partFive } from './05-ioek-teil-5.js';
import PartFiveContent from './05-ioek-teil-5.mdx';
import { meta as partSix } from './06-ioek-teil-6.js';
import PartSixContent from './06-ioek-teil-6.mdx';
import { meta as partSeven } from './07-ioek-teil-7.js';
import PartSevenContent from './07-ioek-teil-7.mdx';
import { meta as partEight } from './08-ioek-teil-8.js';
import PartEightContent from './08-ioek-teil-8.mdx';

export const topics = [
  { ...partOne, Content: PartOneContent },
  { ...partTwo, Content: PartTwoContent },
  { ...partThree, Content: PartThreeContent },
  { ...partFour, Content: PartFourContent },
  { ...partFive, Content: PartFiveContent },
  { ...partSix, Content: PartSixContent },
  { ...partSeven, Content: PartSevenContent },
  { ...partEight, Content: PartEightContent },
];
