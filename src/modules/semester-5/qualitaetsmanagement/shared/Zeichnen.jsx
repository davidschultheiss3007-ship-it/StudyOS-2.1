// Zeichenbrett des QM-Hefts: gemeinsame SVG-Grundformen für alle Figuren.
// Kleinste Schrift = 12 Einheiten. Mobil bleibt die Zeichnung in Originalgröße
// lokal scrollbar, damit Beschriftungen lesbar bleiben.
import { useId } from 'react';
import './heft.css';

const FARBEN = ['ink', 'ton', 'blau', 'teal', 'pur', 'ok', 'warn', 'err'];

// title darf Belege enthalten und steht als Kopfzeile über der Zeichnung.
export function Fig({ label, title, note, w, h, top = 0, max, children }) {
  const id = 'qmh' + useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <figure className="qmh-fig" style={{ '--vbw': w, maxWidth: max ? `${max}px` : undefined }}>
      {title ? <figcaption className="qmh-fig-titel">{title}</figcaption> : null}
      <div className="qmh-fig-scroll" tabIndex={0} role="group" aria-label="Grafik, auf schmalen Bildschirmen seitlich scrollbar">
        <svg className="qmh-svg" viewBox={`0 ${top} ${w} ${h}`} role="img" aria-labelledby={`${id}-t`}>
          <title id={`${id}-t`}>{label}</title>
          <defs>
            {FARBEN.map(c => (
              <marker key={c} id={`${id}-${c}`} className={`c-${c}`} viewBox="0 0 10 10" refX="8.6" refY="5"
                markerWidth="9" markerHeight="9" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
                <path d="M0 0 L10 5 L0 10 L2.6 5 z" className="arrowhead" />
              </marker>
            ))}
          </defs>
          {typeof children === 'function' ? children(c => `url(#${id}-${c})`) : children}
        </svg>
      </div>
      <span className="qmh-swipe" aria-hidden="true">← Grafik seitlich wischen →</span>
      {note ? <p className="qmh-note">{note}</p> : null}
    </figure>
  );
}

// Text, einzeilig oder als Liste von Zeilen. a = Ausrichtung.
export function T({ x, y, t, c = '', a = 'start', dy = 15 }) {
  const zeilen = Array.isArray(t) ? t : [t];
  return (
    <text x={x} y={y} textAnchor={a} className={c}>
      {zeilen.map((z, i) => <tspan key={i} x={x} dy={i ? dy : 0}>{z}</tspan>)}
    </text>
  );
}

// Kästchen mit zentriertem Text. kopf = erste Zeile fett.
export function Box({ x, y, w, h, t, c = 'box', kopf = false, rund = 3, tc = '' }) {
  const zeilen = Array.isArray(t) ? t : [t];
  const start = y + h / 2 - (zeilen.length - 1) * 7.5 + 4;
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={rund} className={c} />
      <text x={x + w / 2} y={start} textAnchor="middle" className={tc}>
        {zeilen.map((z, i) => (
          <tspan key={i} x={x + w / 2} dy={i ? 15 : 0} className={kopf && i === 0 ? 't-b' : undefined}>{z}</tspan>
        ))}
      </text>
    </g>
  );
}

// Entscheidungsraute um den Mittelpunkt mit halber Breite und Höhe.
export function Raute({ x, y, w, h, t, c = 'box-ton' }) {
  const zeilen = Array.isArray(t) ? t : [t];
  return (
    <g>
      <polygon points={`${x - w},${y} ${x},${y - h} ${x + w},${y} ${x},${y + h}`} className={c} />
      <T x={x} y={y - (zeilen.length - 1) * 7.5 + 4} a="middle" t={zeilen} />
    </g>
  );
}
