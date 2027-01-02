// Belege der Zusammenfassung. Schlüssel = 'Vorlesung.Folie' als Text, denn die Foliennummern beginnen in jeder
// Vorlesung bei 1 und als Zahl würde aus 6.20 eine 6.2.
import { module } from '../module.js';

// Vorlesung → [Anzahl der Folien, Topic, erste Folie jeder Station des Skripts]
const ab = (erste, anzahl, sprung = 99) => Array.from({ length: anzahl }, (_, i) => erste + 4 * i + (i >= sprung ? 1 : 0));
export const VORLESUNGEN = {
  1: [57, 'wr-kaufleute', ab(5, 13)],
  2: [31, 'wr-handelsregister', ab(6, 6)],
  3: [55, 'wr-firmenrecht', ab(5, 12, 10)], // 3.45 Firmengrundsätze steht zwischen Station 10 und 11
  4: [59, 'wr-prokura-und-handlungsvollmacht', ab(6, 13, 10)], // 4.46 Vergleich
  5: [55, 'wr-handelsvertreter', ab(6, 12, 11)], // 5.50 Vergleich
  6: [58, 'wr-handelsgeschaefte-und-handelskauf', ab(6, 13)],
  7: [58, 'wr-personengesellschaften', ab(6, 13)],
  8: [58, 'wr-gmbh', ab(6, 13)],
  9: [58, 'wr-verein-ag-und-se', ab(6, 13)],
};

export const references = {};
for (const [vorlesung, [anzahl, id, starts]] of Object.entries(VORLESUNGEN)) {
  const topic = module.topics.find(t => t.id === id);
  for (let folie = 1; folie <= anzahl; folie++) {
    const section = topic.sections.find(s => bereiche(s.pages).some(([a, b]) => folie >= a && folie <= b)) ?? topic.sections[0];
    references[`${vorlesung}.${folie}`] = {
      vorlesung, folie,
      station: starts.indexOf(folie) + 1, // 0 = hier beginnt keine Station
      href: `/topic/${module.id}/${topic.id}#${section.id}`,
      title: `Vorlesung ${vorlesung}, Folie ${folie} · ${section.title}`,
    };
  }
}

// 'Folien 12–14' → [[12, 14]]
function bereiche(pages) {
  return [...pages.matchAll(/(\d+)(?:[–-](\d+))?/g)].map(([, a, b]) => [Number(a), Number(b ?? a)]);
}
