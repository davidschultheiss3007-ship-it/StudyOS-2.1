import { meta as topic1 } from './topics/01-cfm-einfuehrung.js';
import { meta as topic2 } from './topics/02-cfm-finanzberichte-und-kennzahlen.js';
import { meta as topic3 } from './topics/04-cfm-finanzkennzahlen-uebung.js';
import { meta as topic4 } from './topics/03-cfm-shareholder-value-management.js';
import { meta as topic5 } from './topics/05-cfm-shareholder-value-uebung.js';
import { meta as topic6 } from './topics/07-cfm-principal-agent-theorie.js';
import { meta as topic7 } from './topics/08-cfm-eigenkapitalfinanzierung.js';
import { meta as topic8 } from './topics/09-cfm-ipo.js';
import { meta as topic9 } from './topics/10-cfm-fremdkapital-grundlagen.js';
import { meta as topic10 } from './topics/11-cfm-langfristige-fremdfinanzierung.js';
import { meta as topic11 } from './topics/12-cfm-ratings.js';
import { meta as topic12 } from './topics/13-cfm-sonderformen-fremdfinanzierung.js';
import { meta as topic13 } from './topics/14-cfm-kapitalstrukturpolitik.js';
import { meta as topic14 } from './topics/15-cfm-ausschuettungspolitik.js';
import { meta as topic15 } from './topics/16-cfm-risikomanagement.js';
import { meta as overview } from './topics/00-cfm-gesamtansicht.js';

export const module = {
  id: "corporate-financial-management",
  semesterId: "semester-5",
  title: "Corporate Financial Management",
  shortTitle: "Corporate FM",
  description: "Finanzberichte, Unternehmensbewertung und Kapitalkosten, Agency-Theorie, Eigenkapital und IPO, Fremdkapital, Ratings und Sonderformen, Kapitalstruktur- und Ausschüttungspolitik sowie Risikomanagement und Hedging. Alle 15 Quell-PDFs bis Kapitel 6 sind aufbereitet.",
  status: "in-progress",
  examDate: null,
  accent: "var(--color-module-green)",
  assessment: {
    "description": "Klausur: 100 % der Modulnote, 90 Minuten. Wissensfragen, praxisbezogene Fragen und Single Choice; eine Formelsammlung ist laut Skript vorhanden.",
    "source": "Vorlesung 1 · Folie 5 · Stand V26-10-13"
  },
  sources: [
    {
      "title": "1 · Einführung und Organisation",
      "detail": "Originalskript · 16 Folien · V26-10-13"
    },
    {
      "title": "2 · Finanzkennzahlen und Analyse von Finanzberichten",
      "detail": "Originalskript · 47 Folien · V26-10-13"
    },
    {
      "title": "3 · Wiederholung und Übung 2.1",
      "detail": "Originalskript · 7 Folien · V26-11-02"
    },
    {
      "title": "4 · Shareholder Value, WACC und CAPM",
      "detail": "Originalskript · 34 Folien · V26-11-02"
    },
    {
      "title": "5 · Unternehmensbewertung: Kenneth Cole",
      "detail": "Originalskript · 4 Folien · V26-11-04"
    },
    {
      "title": "6 · Kapitalkosten und CAPM",
      "detail": "Originalskript · 20 Folien · V26-11-04 · identisch zu Quelle 4, Folien 15–34"
    },
    {
      "title": "7 · Principal-Agency-Theory",
      "detail": "Originalskript · 19 Folien · V26-11-04"
    },
    {
      "title": "8 · Beschaffung von Eigenkapital / Private Equity",
      "detail": "Originalskript · 40 Folien · V26-11-09"
    },
    {
      "title": "9 · IPO",
      "detail": "Originalskript · 32 Folien · V26-11-15"
    },
    {
      "title": "10 · Fremdkapital: Grundlagen und kurzfristige Finanzierung",
      "detail": "Originalskript · 48 Folien · V26-11-17"
    },
    {
      "title": "11 · Langfristige Fremdkapitalfinanzierung",
      "detail": "Originalskript · 22 Folien · V26-11-24"
    },
    {
      "title": "12 · (Marktimplizite) Ratings",
      "detail": "Originalskript · 23 Folien · Quellenstand V26-01-07"
    },
    {
      "title": "13 · Sonderformen der Fremdfinanzierung",
      "detail": "Originalskript · 56 Folien · V26-11-24"
    },
    {
      "title": "14 · Finanzierungspolitik: Kapitalstruktur und Ausschüttung",
      "detail": "Originalskript · 51 Folien · V26-12-07 · Moodle-Datei 2612015"
    },
    {
      "title": "15 · Risikomanagement",
      "detail": "Originalskript · 21 Folien · V26-12-14"
    }
  ],
  topics: [topic1, topic2, topic3, topic4, topic5, topic6, topic7, topic8, topic9, topic10, topic11, topic12, topic13, topic14, topic15, overview].map(meta => ({
    ...meta, status: 'available', hasContent: true,
  })),
};
