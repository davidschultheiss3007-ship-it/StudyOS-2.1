import { meta as introduction } from './topics/01-ds-einfuehrung.js';
import { meta as grundlagen } from './topics/02-ds-grundlagen-quantitativer-datenanalyse.js';
import { meta as einfuehrungR } from './topics/03-ds-einfuehrung-in-r.js';
import { meta as edaImport } from './topics/04-ds-eda-datenimport.js';
import { meta as edaKategorial } from './topics/05-ds-eda-kategoriale-daten.js';
import { meta as edaNumerisch } from './topics/06-ds-eda-numerische-daten.js';
import { meta as edaZusammenhang } from './topics/07-ds-eda-zusammenhaenge.js';
import { meta as edaZusammenfassung } from './topics/08-ds-eda-zusammenfassung.js';
import { meta as normalverteilung } from './topics/09-ds-normalverteilung.js';

export const module = {
  id: 'data-science',
  semesterId: 'semester-5',
  title: 'Analyse von Finanzdaten & Data Science',
  shortTitle: 'Data Science',
  description: 'Quantitative Datenanalyse mit R: Methoden verstehen, Ergebnisse interpretieren und Finanzdaten wissenschaftlich untersuchen. Kapitel 1–5 sind verfügbar, einschließlich Normalverteilung und Normalitätsprüfung; weitere Kapitel folgen mit den Quellen.',
  status: 'in-progress',
  examDate: null,
  accent: 'var(--color-module-orange)',
  assessment: {
    description: 'Hausarbeit (Datenanalyse): 75 % der Modulnote, ca. 1.500–2.500 Wörter. Präsentation: 25 %, 15 Minuten. Beide Teilleistungen müssen mindestens mit 4,0 bewertet werden.',
    source: 'Einstieg · Folie 7 · Stand V26-10-07',
  },
  sources: [
    { title: 'Einstieg', detail: 'Originalskript · Folien 1–21 · PDF' },
    { title: 'Grundlagen quantitativer Datenanalyse', detail: 'Originalskript · Folien 22–66 · PDF' },
    { title: 'Einführung in R', detail: 'Originalskript · Folien 67–101 · PDF' },
    { title: 'Explorative Datenanalyse', detail: 'Originalskript · Folien 102–229 · PDF' },
    { title: 'Die Normalverteilung', detail: 'Originalskript · Folien 230–274 · PDF · V26-10-25' },
  ],
  topics: [
    { ...introduction, status: 'available', hasContent: true },
    { ...grundlagen, status: 'available', hasContent: true },
    { ...einfuehrungR, status: 'available', hasContent: true },
    { ...edaImport, status: 'available', hasContent: true },
    { ...edaKategorial, status: 'available', hasContent: true },
    { ...edaNumerisch, status: 'available', hasContent: true },
    { ...edaZusammenhang, status: 'available', hasContent: true },
    { ...edaZusammenfassung, status: 'available', hasContent: true },
    { ...normalverteilung, status: 'available', hasContent: true },
  ],
};
