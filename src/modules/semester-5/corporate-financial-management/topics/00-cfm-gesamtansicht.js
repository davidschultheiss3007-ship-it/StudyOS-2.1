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

const chapters = [
  topic1, topic2, topic3, topic4, topic5, topic6, topic7, topic8,
  topic9, topic10, topic11, topic12, topic13, topic14, topic15,
];

export const meta = {
  id: 'cfm-gesamtansicht',
  title: 'Gesamtansicht · Corporate Financial Management',
  source: '15 PDFs · 440 PDF-Seiten · 420 Seiten ohne die Dublette PDF 6',
  estimatedMinutes: chapters.reduce((sum, chapter) => sum + chapter.estimatedMinutes, 0),
  sections: chapters.map((chapter, i) => ({
    id: `cfm-gesamt-kapitel-${i + 1}`,
    title: chapter.title.replace(/^Kapitel .*? · /, ''),
    pages: chapter.source,
  })),
  keyTakeaways: [topic1, topic2, topic4, topic7, topic9, topic13, topic15].map(t => t.keyTakeaways[0]),
  examFocus: [topic3, topic5, topic8, topic11, topic14].map(t => t.examFocus[0]),
  pitfalls: [topic4, topic6, topic10, topic12, topic15].map(t => t.pitfalls[0]),
};
