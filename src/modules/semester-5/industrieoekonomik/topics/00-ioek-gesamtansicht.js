import { meta as partOne } from './01-ioek-teil-1.js';
import { meta as partTwo } from './02-ioek-teil-2.js';
import { meta as partThree } from './03-ioek-teil-3.js';
import { meta as partFour } from './04-ioek-teil-4.js';
import { meta as partFive } from './05-ioek-teil-5.js';
import { meta as partSix } from './06-ioek-teil-6.js';
import { meta as partSeven } from './07-ioek-teil-7.js';
import { meta as partEight } from './08-ioek-teil-8.js';
import { meta as partNine } from './09-ioek-teil-9.js';

const chapters = [partOne, partTwo, partThree, partFour, partFive, partSix, partSeven, partEight, partNine];

export const meta = {
  id: 'ioek-gesamtansicht',
  title: 'Gesamtansicht · Industrieökonomik',
  source: 'Industrieökonomik · WS 26/27 · Teile 1–9 · Vertiefungen 1–8',
  estimatedMinutes: chapters.reduce((sum, chapter) => sum + chapter.estimatedMinutes, 0),
  sections: chapters.map((chapter, i) => ({
    id: `ioek-gesamt-teil-${i + 1}`,
    title: chapter.title.replace(/^Teil \d+ · /, ''),
    pages: chapter.source,
  })),
  keyTakeaways: chapters.map(t => t.keyTakeaways[0]),
  examFocus: chapters.map(t => t.examFocus[0]),
  pitfalls: chapters.map(t => t.pitfalls[0]),
};
