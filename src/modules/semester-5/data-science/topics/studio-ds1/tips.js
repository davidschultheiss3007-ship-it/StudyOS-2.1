// Trinkgeld-Datensatz für die gezeichneten Diagramme. Herkunft und Abgleich
// mit den Folien: ../../data/tips.PROVENANCE.md
import raw from '../../data/tips.csv?raw';

export const tips = raw.trim().split(/\r?\n/).slice(1).map(line => {
  const [bill, tip, sex, smoker, day, time, size] = line.replaceAll('"', '').split(',');
  return { bill: Number(bill), tip: Number(tip), sex, smoker, day, time, size: Number(size) };
});

export const DAYS = ['Fri', 'Sat', 'Sun', 'Thur'];

// Tische je Wochentag und Raucherstatus (Kapitel 4.2, aus Folie 129 zurückgerechnet).
export const DAY_SMOKER = [
  { day: 'Fri', no: 4, yes: 15 },
  { day: 'Sat', no: 45, yes: 42 },
  { day: 'Sun', no: 57, yes: 19 },
  { day: 'Thur', no: 45, yes: 17 },
];

export const de = (value, digits = 0) => value.toLocaleString('de-DE', {
  minimumFractionDigits: digits, maximumFractionDigits: digits,
});
