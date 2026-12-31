// Belege der Zusammenfassung. Schlüssel = 'PDF.Folie' als Text, denn die Foliennummern beginnen in jeder
// PDF bei 1 und als Zahl würde aus 2.10 eine 2.1. PDF 6 fehlt: Sie wiederholt PDF 4, Folien 15–34.
import { module } from '../module.js';

// PDF → [Anzahl der Folien, [Topic, ab Folie], …]
const PDFS = {
  1: [16, ['cfm-einfuehrung', 1]],
  2: [47, ['cfm-finanzberichte-und-kennzahlen', 1]],
  3: [7, ['cfm-finanzkennzahlen-uebung', 1]],
  4: [34, ['cfm-shareholder-value-management', 1]],
  5: [4, ['cfm-shareholder-value-uebung', 1]],
  7: [19, ['cfm-principal-agent-theorie', 1]],
  8: [40, ['cfm-eigenkapitalfinanzierung', 1]],
  9: [32, ['cfm-ipo', 1]],
  10: [48, ['cfm-fremdkapital-grundlagen', 1]],
  11: [22, ['cfm-langfristige-fremdfinanzierung', 1]],
  12: [23, ['cfm-ratings', 1]],
  13: [56, ['cfm-sonderformen-fremdfinanzierung', 1]],
  14: [51, ['cfm-kapitalstrukturpolitik', 1], ['cfm-ausschuettungspolitik', 37]],
  15: [21, ['cfm-risikomanagement', 1]],
};

export const references = {};
for (const [pdf, [anzahl, ...teile]] of Object.entries(PDFS)) {
  for (let folie = 1; folie <= anzahl; folie++) {
    const [id] = teile.findLast(([, ab]) => folie >= ab);
    const topic = module.topics.find(t => t.id === id);
    const section = topic.sections.find(s => bereiche(s.pages).some(([a, b]) => folie >= a && folie <= b)) ?? topic.sections[0];
    references[`${pdf}.${folie}`] = {
      pdf, folie,
      href: `/topic/${module.id}/${topic.id}#${section.id}`,
      title: `PDF ${pdf}, Folie ${folie} · ${section.title}`,
    };
  }
}

// 'Folien 12–14' → [[12, 14]]
function bereiche(pages) {
  return [...pages.matchAll(/(\d+)(?:[–-](\d+))?/g)].map(([, a, b]) => [Number(a), Number(b ?? a)]);
}
