// Gemeinsame Kleinstteile der Kapitel 01–05, 07 und 08. Jede Komposition liegt in
// der jeweiligen Kapiteldatei; hier stehen nur Wurzel, Formelsatz und Pfeilspitze.
import { useMemo } from 'react';
import katex from 'katex';
import './kit.css';

export function T({ e, d = false }) {
  const html = useMemo(() => katex.renderToString(e, { displayMode: d, throwOnError: false, output: 'html' }), [e, d]);
  return <span className={d ? 'v2-cf1-tex v2-cf1-tex--d' : 'v2-cf1-tex'} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Box({ k, as: As = 'div', children, ...rest }) {
  return <As className={`v2-cf1 v2-cf1-${k}`} {...rest}>{children}</As>;
}

// Zeichenlegende zu einer Formel: [[TeX, Bedeutung], …]
export function Sym({ items }) {
  return (
    <dl className="v2-cf1-sym">
      {items.map(([s, d]) => <div key={s}><dt><T e={s} /></dt><dd>{d}</dd></div>)}
    </dl>
  );
}

// Pfeilspitzen je SVG mit eigener id, damit mehrere Topics gemeinsam rendern können.
export function Tip({ id, c = 'var(--ink)' }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 10 5 0 10z" fill={c} />
    </marker>
  );
}
