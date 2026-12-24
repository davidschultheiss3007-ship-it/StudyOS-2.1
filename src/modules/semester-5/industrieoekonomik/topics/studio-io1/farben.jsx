// Gemeinsame Farbrollen und Geometriehelfer für die Teile 6 bis 9.
// Unternehmen 1 bzw. Zeilenspieler: Blau. Unternehmen 2 bzw. Spaltenspieler: Grün.
export const C = {
  ink: 'var(--color-text-primary)',
  soft: 'var(--color-text-secondary)',
  muted: 'var(--color-text-muted)',
  line: 'var(--color-border-strong)',
  sheet: 'var(--learning-sheet-bg)',
  inset: 'var(--learning-inset-bg)',
  u1: 'var(--color-accent)',
  u2: 'var(--color-success)',
  t1: 'var(--color-on-accent-subtle)',
  t2: 'var(--color-on-success-subtle)',
  warn: 'var(--color-warning)',
  tw: 'var(--color-on-warning-subtle)',
  bad: 'var(--color-error)',
  tb: 'var(--color-on-error-subtle)',
  purple: 'var(--color-module-purple)',
  tp: 'var(--learning-purple-text)',
  teal: 'var(--color-module-teal)',
  orange: 'var(--color-module-orange)',
};

export const pts = list => list.map(p => p.join(',')).join(' ');
