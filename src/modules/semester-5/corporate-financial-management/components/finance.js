export function fmt(x, digits = 1) {
  if (!Number.isFinite(x)) return '–';
  return x.toLocaleString('de-DE', { minimumFractionDigits: digits, maximumFractionDigits: digits }).replace('-', '−');
}

export function pct(x, digits = 1) { return `${fmt(x * 100, digits)} %`; }

/** Kapitalwert einer Zahlungsreihe cfs[t] (t = 0, 1, …) zum Zins r. */
export function npv(r, cfs) { return cfs.reduce((s, c, t) => s + c / (1 + r) ** t, 0); }

/** Interner Zinsfuß per Bisektion (eine Vorzeichenänderung vorausgesetzt). */
export function irr(cfs, lo = -0.9, hi = 2) {
  let a = lo; let b = hi;
  const fa = npv(a, cfs);
  for (let i = 0; i < 200; i += 1) {
    const m = (a + b) / 2;
    const fm = npv(m, cfs);
    if (Math.sign(fm) === Math.sign(fa)) a = m; else b = m;
  }
  return (a + b) / 2;
}

/** Standardnormalverteilung Φ(x) (Abramowitz/Stegun 26.2.17, Fehler < 7,5e-8). */
export function normCdf(x) {
  const t = 1 / (1 + 0.2316419 * Math.abs(x));
  const d = Math.exp(-x * x / 2) / Math.sqrt(2 * Math.PI);
  const p = d * t * (0.319381530 + t * (-0.356563782 + t * (1.781477937 + t * (-1.821255978 + t * 1.330274429))));
  return x >= 0 ? 1 - p : p;
}
