import { createContext, useContext, useId } from 'react';
import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';
import { hue, col, tint, txt } from './farben.js';
import './kit.css';

// Zeichenbrett der Kapitel 3, 4, 6 und 7: wenige SVG-Grundformen für
// technische Lehrzeichnungen. Koordinaten beschreiben das Layout; Messwerte
// stehen immer als Zahl in der Zeichnung.
const Uid = createContext('v2-qm2');

export function Draw({ w, h, min = w, label, cap, src, children, className = '' }) {
  const uid = `v2-qm2-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <figure className={`v2-qm2-fig ${className}`}>
      <ReadingWindow drawing className="overflow-x-auto v2-qm2-draw" role="region" aria-label={label}>
        <svg viewBox={`0 0 ${w} ${h}`} style={{ minWidth: min }} role="img" aria-label={label}>
          <defs>
            {Object.keys(hue).map(k => (
              <marker key={k} id={`${uid}-${k}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="11" markerHeight="11" markerUnits="userSpaceOnUse" orient="auto-start-reverse">
                <path d="M0 0.6 L10 5 L0 9.4 Z" fill={hue[k]} />
              </marker>
            ))}
          </defs>
          <Uid.Provider value={uid}>{children}</Uid.Provider>
        </svg>
      </ReadingWindow>
      {(cap || src) && <figcaption className="v2-qm2-cap">{cap}{cap && src ? ' ' : ''}{src && <i>{src}</i>}</figcaption>}
    </figure>
  );
}

// Text: „|“ trennt Zeilen, y ist die Mitte des Textblocks.
export function T({ x, y, s = 14, b = 500, a = 'middle', c = 'ink', lh = 1.26, r, children }) {
  const raw = Array.isArray(children) ? children.join('') : String(children ?? '');
  const lines = raw.split('|');
  const y0 = y - ((lines.length - 1) * s * lh) / 2 + s * 0.35;
  return (
    <text x={x} y={y0} fontSize={s} fontWeight={b} textAnchor={a} fill={txt(c)} transform={r ? `rotate(${r} ${x} ${y})` : undefined}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? s * lh : 0}>{l}</tspan>)}
    </text>
  );
}

// Linie oder Pfeil: `to` setzt die Spitze ans Ende, `from` an den Anfang.
export function L({ d, c = 'muted', w = 1.8, to, from, dash, o }) {
  const uid = useContext(Uid);
  return (
    <path
      d={d} fill="none" stroke={col(c)} strokeWidth={w} strokeOpacity={o} strokeLinejoin="round" strokeLinecap="round"
      strokeDasharray={dash ? (dash === true ? '6 5' : dash) : undefined}
      markerEnd={to ? `url(#${uid}-${c})` : undefined} markerStart={from ? `url(#${uid}-${c})` : undefined}
    />
  );
}

export function Box({ x, y, w, h, c = 'ink', f = 0.08, r = 3, dash, sw = 1.5, s = 14, b = 600, tc, children }) {
  return (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={r} fill={tint(c, f)} stroke={col(c)} strokeWidth={sw} strokeDasharray={dash ? '6 5' : undefined} />
      {children && <T x={x + w / 2} y={y + h / 2} s={s} b={b} c={tc ?? c}>{children}</T>}
    </g>
  );
}

export function Dia({ x, y, rx, ry, c = 'orange', f = 0.1, s = 13, children }) {
  return (
    <g>
      <path d={`M${x - rx} ${y} L${x} ${y - ry} L${x + rx} ${y} L${x} ${y + ry} Z`} fill={tint(c, f)} stroke={col(c)} strokeWidth="1.5" />
      <T x={x} y={y} s={s} b={600}>{children}</T>
    </g>
  );
}

export function Circ({ x, y, r, ry, c = 'ink', f = 0.08, s = 14, sw = 1.5, tc, dash, children }) {
  return (
    <g>
      <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={tint(c, f)} stroke={col(c)} strokeWidth={sw} strokeDasharray={dash ? '6 5' : undefined} />
      {children && <T x={x} y={y} s={s} b={600} c={tc ?? c}>{children}</T>}
    </g>
  );
}

// Prozesspfeil mit Kerbe.
export function Chev({ x, y, w, h, k = 16, c = 'accent', f = 0.12, s = 14, first, children }) {
  return (
    <g>
      <path d={`M${x} ${y} H${x + w - k} L${x + w} ${y + h / 2} L${x + w - k} ${y + h} H${x} ${first ? 'Z' : `L${x + k} ${y + h / 2} Z`}`} fill={tint(c, f)} stroke={col(c)} strokeWidth="1.5" strokeLinejoin="round" />
      {children && <T x={x + w / 2 + (first ? -k / 4 : k / 4)} y={y + h / 2} s={s} b={600} c={c}>{children}</T>}
    </g>
  );
}

export function Cyl({ x, y, w, h, c = 'muted', s = 12, children }) {
  const e = 6;
  return (
    <g>
      <path d={`M${x} ${y + e} V${y + h - e} A${w / 2} ${e} 0 0 0 ${x + w} ${y + h - e} V${y + e}`} fill={tint(c, 0.1)} stroke={col(c)} strokeWidth="1.4" />
      <ellipse cx={x + w / 2} cy={y + e} rx={w / 2} ry={e} fill={tint(c, 0.22)} stroke={col(c)} strokeWidth="1.4" />
      <T x={x + w / 2} y={y + h / 2 + 4} s={s} c={c}>{children}</T>
    </g>
  );
}

// Fischgräte. ribs: { n, x, up, c, l: [], r: [] }; eine Ursache ist ein Text
// oder { t, sub: [] } mit eigenen Unterursachen.
export function Graete({ w = 1000, h = 560, kopf, ribs, label, cap, src, kw = 132, lauf = 112, len = 128 }) {
  const sy = h / 2;
  const hx = w - kw - 6;
  const cause = (rib, item, i, n, side) => {
    const y = rib.up ? 78 + (i + 0.82) * ((sy - 92) / n) : sy + 6 + (i + 0.82) * ((sy - 84) / n);
    const t = rib.up ? (sy - y) / (sy - 40) : (y - sy) / (sy - 40);
    const px = rib.x - lauf * t;
    const ox = side === 'l' ? px - len : px + len;
    const text = typeof item === 'string' ? item : item.t;
    const sub = typeof item === 'string' ? [] : item.sub;
    const rows = text ? text.split('|').length : 0;
    return (
      <g key={`${side}${i}`}>
        <L d={`M${ox} ${y} H${px}`} c={rib.c} to w={1.4} />
        {text && <T x={ox} y={y - 5 - (rows * 13 * 1.2) / 2} s={13} lh={1.2} a={side === 'l' ? 'start' : 'end'}>{text}</T>}
        {sub.map((q, k) => {
          const bx = side === 'l' ? ox + 14 + k * 58 : px + 26 + k * 58;
          return <g key={q}><L d={`M${bx - 8} ${y + 20} L${bx + 4} ${y + 2}`} c={rib.c} w={1.2} /><T x={bx - 10} y={y + 29} s={12.5} a="start" c="muted">{q}</T></g>;
        })}
      </g>
    );
  };
  return (
    <Draw w={w} h={h} label={label} cap={cap} src={src}>
      <L d={`M16 ${sy} H${hx}`} c="ink" w={3.4} to />
      <Box x={hx} y={sy - 48} w={kw} h={96} c="red" f={0.1} s={15}>{kopf}</Box>
      {ribs.map(rib => (
        <g key={rib.n}>
          <L d={`M${rib.x - lauf} ${rib.up ? 40 : h - 40} L${rib.x} ${sy}`} c={rib.c} w={2.6} />
          <rect x={rib.x - lauf - 58} y={rib.up ? 12 : h - 42} width="116" height="30" rx="15" fill={tint(rib.c, 0.16)} />
          <T x={rib.x - lauf} y={rib.up ? 27 : h - 27} b={700} s={15} c={rib.c}>{rib.n}</T>
          {(rib.l ?? []).map((q, i) => cause(rib, q, i, rib.l.length, 'l'))}
          {(rib.r ?? []).map((q, i) => cause(rib, q, i, rib.r.length, 'r'))}
        </g>
      ))}
    </Draw>
  );
}

// Textrollen ohne Kasten: Aussage, Quellbefund, Definition.
export function Satz({ children }) {
  return <p className="v2-qm2-satz">{children}</p>;
}

export function Befund({ titel, children }) {
  return (
    <aside className="v2-qm2-befund">
      <strong>{titel}</strong>
      <div>{children}</div>
    </aside>
  );
}

export function Def({ begriff, src, children, folge }) {
  return (
    <div className="v2-qm2-def">
      <dfn>{begriff}</dfn>
      <div>
        <p>{children}</p>
        {folge && <p className="v2-qm2-def__folge">{folge}</p>}
        {src && <cite>{src}</cite>}
      </div>
    </div>
  );
}
