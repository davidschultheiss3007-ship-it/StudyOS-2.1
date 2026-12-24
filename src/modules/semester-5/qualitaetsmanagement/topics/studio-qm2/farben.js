// Farbrollen der Lehrzeichnungen. Alle Werte lösen über tokens.css auf und
// wechseln deshalb mit dem Theme.
export const hue = {
  ink: 'var(--color-text-primary)',
  muted: 'var(--color-text-muted)',
  line: 'var(--color-border-strong)',
  accent: 'var(--color-accent)',
  teal: 'var(--color-module-teal)',
  purple: 'var(--color-module-purple)',
  orange: 'var(--color-module-orange)',
  green: 'var(--color-success)',
  red: 'var(--color-error)',
  amber: 'var(--color-warning)',
};

export const col = c => hue[c] ?? hue.ink;

// Deckende Tönung, damit Linien hinter einem Feld verschwinden.
export const tint = (c, f = 0.1) => `color-mix(in srgb, ${col(c)} ${Math.round(f * 100)}%, var(--learning-sheet-bg))`;

// Lesbare Textfarbe zur jeweiligen Rolle.
export const txt = c => (c === 'ink' || !c ? hue.ink : c === 'muted' ? 'var(--color-text-secondary)' : `color-mix(in srgb, ${col(c)} 62%, var(--color-text-primary))`);
