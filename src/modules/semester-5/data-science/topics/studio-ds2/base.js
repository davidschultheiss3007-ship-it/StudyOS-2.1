// Gemeinsame Rechen- und Messhelfer der Kapitel 06, 07 und 09–11.
import { useLayoutEffect, useRef, useState } from 'react';
import raw from '../../data/tips.csv?raw';

// Herkunft und Abgleich mit den Folien: ../../data/tips.PROVENANCE.md
export const tips = raw.trim().split(/\r?\n/).slice(1).map(line => {
  const [bill, tip, sex, smoker, day, time, size] = line.replaceAll('"', '').split(',');
  return { bill: Number(bill), tip: Number(tip), sex, smoker, day, time, size: Number(size) };
});

export const C = {
  ink: 'var(--color-text-primary)', soft: 'var(--color-text-secondary)', mute: 'var(--color-text-muted)',
  axis: 'var(--learning-axis-line)', grid: 'var(--learning-grid-line)', sheet: 'var(--learning-sheet-bg)',
  blue: 'var(--color-module-blue)', orange: 'var(--color-module-orange)', teal: 'var(--color-module-teal)',
  purple: 'var(--color-module-purple)', pink: 'var(--color-module-pink)',
};

export const de = (value, digits = 0) => value.toLocaleString('de-DE', {
  minimumFractionDigits: digits, maximumFractionDigits: digits,
}).replace('-', '−');

export const mean = a => a.reduce((s, v) => s + v, 0) / a.length;
export const sdev = a => { const m = mean(a); return Math.sqrt(a.reduce((s, v) => s + (v - m) ** 2, 0) / (a.length - 1)); };

// Quantil wie in R (Typ 7).
export function quantile(values, p) {
  const s = [...values].sort((a, b) => a - b);
  const h = (s.length - 1) * p;
  const k = Math.floor(h);
  return s[k] + (h - k) * ((s[k + 1] ?? s[k]) - s[k]);
}

export function boxStats(values) {
  const q1 = quantile(values, 0.25);
  const q3 = quantile(values, 0.75);
  const reach = 1.5 * (q3 - q1);
  const inside = values.filter(v => v >= q1 - reach && v <= q3 + reach);
  return { q1, median: quantile(values, 0.5), q3, low: Math.min(...inside), high: Math.max(...inside), out: values.filter(v => v < q1 - reach || v > q3 + reach) };
}

// Klassen (a, b], Grenzen wie bei ggplot2: ohne center liegt eine Grenze bei width / 2.
export function classes(values, { width, center, bins }) {
  const min = Math.min(...values);
  const max = Math.max(...values);
  const w = width ?? (max - min) / (bins - 1);
  const edge = center === undefined ? w / 2 : center - w / 2;
  const from = edge + Math.floor((min - edge) / w + 1e-9) * w;
  const n = Math.max(1, Math.ceil((max - from) / w - 1e-9));
  return Array.from({ length: n }, (_, i) => {
    const a = from + i * w;
    const b = a + w;
    return { a, b, n: values.filter(v => (v > a + 1e-9 || (i === 0 && v >= a - 1e-9)) && v <= b + 1e-9).length };
  });
}

// Zeichenbreite = dargestellte Breite: Beschriftungen bleiben auch bei 360 px lesbar.
export function useWidth(initial = 640) {
  const ref = useRef(null);
  const [width, setWidth] = useState(initial);
  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || typeof ResizeObserver === 'undefined') return undefined;
    const observer = new ResizeObserver(([entry]) => {
      const next = Math.round(entry.contentRect.width);
      if (next > 0) setWidth(next);
    });
    observer.observe(node);
    return () => observer.disconnect();
  }, []);
  return [ref, width];
}
