// Belege der Zusammenfassung. Schlüssel = gedruckte Foliennummer. Teil 7 endet und Teil 8 beginnt mit
// Nummer 200, deshalb heißt die erste Folie aus Teil 8 hier '200b'. Linkziele stehen in den Topic-Metadaten.
import { module } from '../module.js';

// [erste Folie, letzte Folie, im PDF fehlende Folien]
const TEILE = [[1, 47, [26, 30]], [48, 65], [66, 94], [95, 108], [109, 127], [128, 167], [168, 200], [200, 223], [224, 239]];

export const references = {};
TEILE.forEach(([von, bis, fehlt = []], i) => {
  const teil = i + 1;
  const topic = module.topics[i];
  let pdf = 0;
  for (let folie = von; folie <= bis; folie++) {
    if (fehlt.includes(folie)) continue;
    pdf++;
    const section = topic.sections.find(s => bereiche(s.pages).some(([a, b]) => folie >= a && folie <= b)) ?? topic.sections[0];
    references[teil === 8 && folie === 200 ? '200b' : String(folie)] = {
      teil, pdf, folie,
      href: `/topic/${module.id}/${topic.id}#${section.id}`,
      title: `Teil ${teil}, PDF-Seite ${pdf} · ${section.title}`,
    };
  }
});

// 'Folien 115, 121 · Vertiefung S. 1' → [[115, 115], [121, 121]]
function bereiche(pages) {
  return [...pages.split(/Vertiefung/)[0].matchAll(/(\d+)(?:[–-](\d+))?/g)].map(([, a, b]) => [Number(a), Number(b ?? a)]);
}
