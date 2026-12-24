// Farbrollen und Kurvenberechnung für die Grafiken der Teile 1–5.
// Flächen und Linien nutzen FARBE, Beschriftungen die kontraststärkeren Töne aus SCHRIFT.
const FARBE = {
  ink: 'var(--color-text-primary)',
  grau: 'var(--color-text-muted)',
  blau: 'var(--color-accent)',
  teal: 'var(--color-module-teal)',
  rot: 'var(--color-error)',
  gruen: 'var(--color-success)',
  orange: 'var(--color-warning)',
  lila: 'var(--color-module-purple)',
};

const SCHRIFT = {
  ink: 'var(--color-text-primary)',
  grau: 'var(--color-text-secondary)',
  blau: 'var(--color-on-accent-subtle)',
  teal: 'color-mix(in srgb, var(--color-module-teal) 72%, var(--color-text-primary))',
  rot: 'var(--color-on-error-subtle)',
  gruen: 'var(--color-on-success-subtle)',
  orange: 'var(--color-on-warning-subtle)',
  lila: 'var(--learning-purple-text)',
};

export const farbe = name => FARBE[name] ?? FARBE.ink;
export const schrift = name => SCHRIFT[name] ?? SCHRIFT.ink;

// Monotone kubische Interpolation: läuft durch alle Stützpunkte, ohne zu überschwingen.
export function kurve(p) {
  const n = p.length;
  if (n < 3) return `M${p.map(q => q.join(' ')).join('L')}`;
  const h = [];
  const s = [];
  for (let i = 0; i < n - 1; i++) {
    h[i] = p[i + 1][0] - p[i][0];
    s[i] = (p[i + 1][1] - p[i][1]) / h[i];
  }
  const t = [];
  for (let i = 1; i < n - 1; i++) {
    const mittel = (s[i - 1] * h[i] + s[i] * h[i - 1]) / (h[i - 1] + h[i]);
    t[i] = s[i - 1] * s[i] <= 0 ? 0
      : 2 * Math.sign(s[i]) * Math.min(Math.abs(s[i - 1]), Math.abs(s[i]), 0.5 * Math.abs(mittel));
  }
  t[0] = (3 * s[0] - t[1]) / 2;
  t[n - 1] = (3 * s[n - 2] - t[n - 2]) / 2;
  let d = `M${p[0][0]} ${p[0][1]}`;
  for (let i = 0; i < n - 1; i++) {
    const k = h[i] / 3;
    const c = [p[i][0] + k, p[i][1] + k * t[i], p[i + 1][0] - k, p[i + 1][1] - k * t[i + 1], ...p[i + 1]];
    d += `C${c.map(v => Math.round(v * 100) / 100).join(' ')}`;
  }
  return d;
}
