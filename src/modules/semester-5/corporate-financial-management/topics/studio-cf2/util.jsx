const C = {
  blue: 'var(--color-module-blue)', purple: 'var(--color-module-purple)', teal: 'var(--color-module-teal)',
  orange: 'var(--color-module-orange)', pink: 'var(--color-module-pink)', green: 'var(--color-module-green)',
  mute: 'var(--color-text-muted)', ink: 'var(--color-text-primary)', red: 'var(--color-error)', line: 'var(--learning-axis-line)',
};

export const tone = (name) => C[name] ?? name ?? C.ink;
export const de = (v) => (typeof v === 'number' ? v.toLocaleString('de-DE').replace('-', '−') : v);
