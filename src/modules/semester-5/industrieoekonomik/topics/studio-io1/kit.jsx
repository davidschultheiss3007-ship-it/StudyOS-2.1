import { useId, useMemo } from 'react';
import katex from 'katex';
import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';
import { C, pts } from './farben.jsx';
import './studio.css';

const cx = (...names) => names.filter(Boolean).join(' ');

/* ---------- Mathematik ohne Kasten ---------- */

export function M({ x }) {
  const html = useMemo(() => katex.renderToString(x, { throwOnError: false, output: 'html' }), [x]);
  return <span className="v2-io1-m" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Eq({ x, gross, links }) {
  const html = useMemo(() => katex.renderToString(x, { displayMode: true, throwOnError: false, output: 'html' }), [x]);
  return (
    <div className={cx('v2-io1-eq', gross && 'is-gross', links && 'is-links')}>
      <ReadingWindow className="v2-io1-eq__scroll overflow-x-auto">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </ReadingWindow>
    </div>
  );
}

/* ---------- Seitenaufbau ---------- */

// art: gleich | links (linke Spalte breiter) | rechts | drei
export function Feld({ art = 'gleich', mitte, className, children }) {
  return <div className={cx('v2-io1 v2-io1-feld', `is-${art}`, mitte && 'is-mitte', className)}>{children}</div>;
}

export function Lead({ children }) {
  return <div className="v2-io1 v2-io1-lead">{children}</div>;
}

export function Kernsatz({ von, children }) {
  return (
    <div className="v2-io1 v2-io1-kern">
      {von && <p className="v2-io1-kern__von">{von}</p>}
      <div>{children}</div>
    </div>
  );
}

// Quellenkritik und Lesehinweise laufen als Randnotiz mit, nicht als Warnkasten.
export function Rand({ titel, children }) {
  return (
    <aside className="v2-io1 v2-io1-rand">
      {titel && <p className="v2-io1-rand__titel">{titel}</p>}
      <div className="v2-io1-rand__text">{children}</div>
    </aside>
  );
}

export function Abb({ titel, folie, breite, notiz, children }) {
  return (
    <figure className="v2-io1 v2-io1-abb" style={breite ? { '--v2-io1-breite': breite } : undefined}>
      {titel && (
        <figcaption className="v2-io1-abb__titel">
          {titel}{folie && <span className="v2-io1-folie">{folie}</span>}
        </figcaption>
      )}
      <div className="v2-io1-abb__bild">{children}</div>
      {notiz && <p className="v2-io1-abb__notiz">{notiz}</p>}
    </figure>
  );
}

// Größen und Operatoren als lesbare Gleichung: ['Wert', 'Bezeichnung'] oder '×'
export function Rechnung({ glieder }) {
  return (
    <div className="v2-io1 v2-io1-rechnung">
      {glieder.map((g, i) => (typeof g === 'string'
        ? <span key={i} className="op">{g}</span>
        : <div key={i}><span className="wert">{g[0]}</span><span className="was">{g[1]}</span></div>))}
    </div>
  );
}

// Vergleichstafel; auf schmalen Ansichten wird jede Zeile zu einem beschrifteten Absatz.
export function Tafel({ titel, kopf, zeilen, an }) {
  return (
    <table className="v2-io1 v2-io1-tafel is-stapel">
      {titel && <caption>{titel}</caption>}
      <thead><tr>{kopf.map((k, i) => <th key={k} scope="col" className={i === an ? 'is-an' : undefined}>{k}</th>)}</tr></thead>
      <tbody>
        {zeilen.map(([name, ...zellen], z) => (
          <tr key={z}>
            <th scope="row">{name}</th>
            {zellen.map((zelle, i) => <td key={i} data-k={kopf[i + 1]} className={i + 1 === an ? 'is-an' : undefined}>{zelle}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------- Rechenweg: Operation links, Zeile rechts ---------- */

export function Weg({ children }) {
  return <ol className="v2-io1 v2-io1-weg">{children}</ol>;
}

export function Schritt({ nr, tun, folie, x, ziel, bruch, children }) {
  return (
    <li className={cx('v2-io1-schritt', ziel && 'is-ziel', bruch && 'is-bruch')}>
      <div className="v2-io1-schritt__tun">
        {nr && <span className="v2-io1-schritt__nr">({nr})</span>}
        <span>{tun}</span>
        {folie && <span className="v2-io1-folie">{folie}</span>}
      </div>
      <div className="v2-io1-schritt__zeile">
        {x && [].concat(x).map(line => <Eq key={line} x={line} links />)}
        {children && <div className="v2-io1-schritt__text">{children}</div>}
      </div>
    </li>
  );
}

/* ---------- SVG-Bausteine ---------- */

// Zeichnungen sind für rund 300 px Breite lesbar angelegt; min nur bei Bedarf setzen.
export function Bild({ box, label, desc, min = Number(box.split(" ")[2]), children }) {
  const uid = `v2-io1-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const svg = (
    <svg viewBox={box} className="v2-io1-svg" style={min ? { minWidth: min } : undefined} role="img" aria-label={label} aria-describedby={desc ? uid : undefined}>
      {desc && <desc id={uid}>{desc}</desc>}
      {children}
    </svg>
  );

  return <ReadingWindow drawing className="overflow-x-auto" role="region" aria-label={label} tabIndex={0}>{svg}</ReadingWindow>;
}

export function T({ x, y, c = C.ink, s = 17, w = 400, a = 'start', r, i, children }) {
  return (
    <text x={x} y={y} fill={c} fontSize={s} fontWeight={w} textAnchor={a} fontStyle={i ? 'italic' : undefined}
      transform={r ? `rotate(${r} ${x} ${y})` : undefined} stroke={C.sheet} strokeWidth={4} strokeLinejoin="round" paintOrder="stroke">{children}</text>
  );
}

export function L({ p, c = C.ink, w = 1.6, d, o }) {
  return <polyline points={pts(p)} fill="none" stroke={c} strokeWidth={w} strokeDasharray={d === true ? '6 5' : d} strokeLinecap="round" strokeLinejoin="round" opacity={o} />;
}

export function F({ p, c = C.u1, o = 0.16, rand = 0 }) {
  return <polygon points={pts(p)} fill={c} fillOpacity={o} stroke={rand ? c : 'none'} strokeWidth={rand} />;
}

// Pfeil ohne Marker-ID, damit mehrere Kapitel gleichzeitig gerendert werden können.
export function Pfeil({ p, c = C.ink, w = 1.6, d, k = 9, beide }) {
  const spitze = (von, bis) => {
    const winkel = Math.atan2(bis[1] - von[1], bis[0] - von[0]);
    const ecke = delta => [bis[0] - k * Math.cos(winkel + delta), bis[1] - k * Math.sin(winkel + delta)];
    return <polygon points={pts([bis, ecke(0.42), ecke(-0.42)])} fill={c} />;
  };
  return (
    <g>
      <L p={p} c={c} w={w} d={d} />
      {spitze(p[p.length - 2], p[p.length - 1])}
      {beide && spitze(p[1], p[0])}
    </g>
  );
}

export function Bogen({ d, spitze, von, c = C.ink, w = 1.8, dash }) {
  const winkel = Math.atan2(spitze[1] - von[1], spitze[0] - von[0]);
  const ecke = delta => [spitze[0] - 10 * Math.cos(winkel + delta), spitze[1] - 10 * Math.sin(winkel + delta)];
  return (
    <g>
      <path d={d} fill="none" stroke={c} strokeWidth={w} strokeDasharray={dash} />
      <polygon points={pts([spitze, ecke(0.42), ecke(-0.42)])} fill={c} />
    </g>
  );
}

export function Punkt({ x, y, c = C.ink, r = 5, offen }) {
  return <circle cx={x} cy={y} r={r} fill={offen ? C.sheet : c} stroke={c} strokeWidth={2} />;
}
