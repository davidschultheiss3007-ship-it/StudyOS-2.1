import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx'
import { useId, useMemo } from 'react';
import katex from 'katex';
import { farbe, kurve, schrift } from './geo.js';
import './io2.css';

/* ---------- Satz und Layout ---------- */

// Block mit Container-Query; g wählt das Spaltenverhältnis.
export function B({ g, className = '', children }) {
  return (
    <div className={`v2-io2 ${className}`}>
      <div className={g ? `v2-io2-g v2-io2-g${g}` : 'v2-io2-s'}>{children}</div>
    </div>
  );
}

export function Gl({ expr, inline = false }) {
  const html = useMemo(
    () => katex.renderToString(expr, { displayMode: !inline, throwOnError: false, output: 'html' }),
    [expr, inline],
  );
  return inline
    ? <span className="v2-io2-gli" dangerouslySetInnerHTML={{ __html: html }} />
    : <div className="v2-io2-gl" dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Lesart({ items }) {
  return (
    <dl className="v2-io2-lesart">
      {items.map(([sym, text]) => <div key={sym}><dt><Gl inline expr={sym} /></dt><dd>{text}</dd></div>)}
    </dl>
  );
}

export function Herleitung({ children }) {
  return <ol className="v2-io2-herleitung">{children}</ol>;
}

export function Schritt({ nr, titel, children }) {
  return (
    <li>
      <span className="v2-io2-nr">{nr}</span>
      <div>
        <p className="v2-io2-schritt-t">{titel}</p>
        {children}
      </div>
    </li>
  );
}

// art: merke (Kernsatz) · achtung (Denkfehler) · quelle (Befund zur Vorlage)
export function Hinweis({ art = 'achtung', titel, children }) {
  return (
    <aside className={`v2-io2-hinweis v2-io2-hinweis-${art}`}>
      {titel && <p className="v2-io2-hinweis-t">{titel}</p>}
      <div>{children}</div>
    </aside>
  );
}

// Vergleichstabelle; auf schmalen Flächen steht jede Zelle mit ihrer Spaltenüberschrift.
export function Matrix({ ecke = '', spalten, zeilen, stark, dicht = false, cap }) {
  return (
    <div className="v2-io2">
      <table className={`v2-io2-matrix${dicht ? ' v2-io2-matrix-dicht' : ''}`}>
        {cap && <caption>{cap}</caption>}
        <thead>
          <tr>
            <th scope="col">{ecke}</th>
            {spalten.map((s, i) => <th key={i} scope="col" data-stark={i === stark || undefined}>{s.kopf ?? s}</th>)}
          </tr>
        </thead>
        <tbody>
          {zeilen.map((r, i) => r.gruppe ? (
            <tr key={i} className="v2-io2-matrix-gruppe"><th colSpan={spalten.length + 1} scope="colgroup">{r.gruppe}</th></tr>
          ) : (
            <tr key={i}>
              <th scope="row">{r.k}</th>
              {r.z.map((z, j) => <td key={j} data-l={spalten[j].name ?? spalten[j]} data-stark={j === stark || undefined}><span>{z}</span></td>)}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

/* ---------- Grafik ---------- */

// „p_m“ oder „x_{neu}“ wird mit echter Tiefstellung gesetzt.
export function Tief({ t }) {
  return String(t).split(/_(\{[^}]+\}|.)/).map((teil, i) => {
    if (!teil) return null;
    return i % 2
      ? <tspan key={i} dy="3.5" fontSize="0.74em">{teil.replace(/[{}]/g, '')}</tspan>
      : <tspan key={i} dy={i ? -3.5 : 0}>{teil}</tspan>;
  });
}

export function Pfeil({ von, nach, ton = 'grau', beide = false, w = 1.5 }) {
  const [x1, y1] = von;
  const [x2, y2] = nach;
  const winkel = Math.atan2(y2 - y1, x2 - x1);
  const spitze = (x, y, a) => {
    const e = (r, d) => `${x - r * Math.cos(a + d)},${y - r * Math.sin(a + d)}`;
    return <polygon points={`${x},${y} ${e(8, 0.42)} ${e(8, -0.42)}`} fill={farbe(ton)} />;
  };
  return (
    <g>
      <line x1={x1} y1={y1} x2={x2 - 4 * Math.cos(winkel)} y2={y2 - 4 * Math.sin(winkel)} stroke={farbe(ton)} strokeWidth={w} />
      {spitze(x2, y2, winkel)}
      {beide && spitze(x1, y1, winkel + Math.PI)}
    </g>
  );
}

export function Text({ x, y, t, ton = 'ink', anker = 'start', fett = false, mathe = false, gr = 13 }) {
  return String(t).split('\n').map((zeile, i) => (
    <text key={i} x={x} y={y + i * gr * 1.28} fontSize={gr} textAnchor={anker} fontWeight={fett ? 650 : 450}
      fill={schrift(ton)} className={mathe ? 'v2-io2-t v2-io2-mathe' : 'v2-io2-t'}><Tief t={zeile} /></text>
  ));
}

/* Koordinatendiagramm. Alle Punkte in Datenkoordinaten, Ursprung unten links.
   flaechen {p,ton,art:'schraffur'|'kreuz'|'voll'|'umriss'} · linien {p,ton,w,strich,glatt}
   lote [[x,y]…] · pfeile {von,nach,ton,beide} · punkte {at,t,dx,dy,ton,leer} · texte {at,t,ton,anker,fett,mathe,gr} */
export function Plot({
  w = 420, h = 300, rand = [28, 18, 36, 40], xMax, yMax, xName = 'x', yName = 'p', alt, titel, notiz,
  xt = [], yt = [], flaechen = [], linien = [], lote = [], pfeile = [], punkte = [], texte = [], className = '',
}) {
  const id = `io2${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const [o, r, u, l] = rand;
  const X = x => Math.round((l + (x / xMax) * (w - l - r)) * 100) / 100;
  const Y = y => Math.round((h - u - (y / yMax) * (h - o - u)) * 100) / 100;
  const px = p => p.map(([x, y]) => [X(x), Y(y)]);
  const poly = p => px(p).map(q => q.join(',')).join(' ');
  return (
    <figure className={`v2-io2-fig ${className}`}>
      {titel && <figcaption>{titel}</figcaption>}
      <ReadingGraphic viewBox={`0 0 ${w} ${h}`} role="img" aria-label={alt}>
        <defs>
          {flaechen.map((f, i) => (f.art === 'schraffur' || f.art === 'kreuz') && (
            <pattern key={i} id={`${id}${i}`} width="7" height="7" patternUnits="userSpaceOnUse" patternTransform={`rotate(${f.dreh ?? 45})`}>
              <path d={f.art === 'kreuz' ? 'M0 0V7M0 0H7' : 'M0 0V7'} stroke={farbe(f.ton)} strokeWidth="1.5" />
            </pattern>
          ))}
        </defs>
        {flaechen.map((f, i) => (
          <g key={i}>
            {f.art !== 'umriss' && <polygon points={poly(f.p)} fill={farbe(f.ton)} fillOpacity={f.art === 'voll' ? 0.32 : 0.1} />}
            {(f.art === 'schraffur' || f.art === 'kreuz') && <polygon points={poly(f.p)} fill={`url(#${id}${i})`} fillOpacity="0.75" />}
            <polygon points={poly(f.p)} fill="none" stroke={farbe(f.ton)} strokeWidth={f.art === 'umriss' ? 2.2 : 1.2} strokeDasharray={f.art === 'umriss' ? '7 5' : undefined} />
          </g>
        ))}
        {lote.map((p, i) => <polyline key={i} points={poly(p)} fill="none" stroke={farbe('grau')} strokeWidth="1.1" strokeDasharray="3 4" />)}
        <Pfeil von={[l, h - u]} nach={[w - r + 10, h - u]} ton="ink" />
        <Pfeil von={[l, h - u]} nach={[l, o - 14]} ton="ink" />
        <Text x={w - r + 10} y={h - u + 20} t={xName} anker="end" mathe={xName.length < 4} gr={xName.length < 4 ? 16 : 12.5} />
        <Text x={l + 9} y={o - 8} t={yName} mathe={yName.length < 6} gr={yName.length < 6 ? 16 : 12.5} />
        {linien.map((k, i) => k.glatt
          ? <path key={i} d={kurve(px(k.p))} fill="none" stroke={farbe(k.ton)} strokeWidth={k.w ?? 2.6} strokeDasharray={k.strich ? '7 5' : undefined} strokeLinecap="round" />
          : <polyline key={i} points={poly(k.p)} fill="none" stroke={farbe(k.ton)} strokeWidth={k.w ?? 2.6} strokeDasharray={k.strich ? '7 5' : undefined} strokeLinecap="round" strokeLinejoin="round" />)}
        {pfeile.map((p, i) => <Pfeil key={i} von={px([p.von])[0]} nach={px([p.nach])[0]} ton={p.ton} beide={p.beide} w={p.w} />)}
        {xt.map(([at, t], i) => <g key={i}><path d={`M${X(at)} ${h - u}v5`} stroke={farbe('ink')} /><Text x={X(at)} y={h - u + 20} t={t} anker="middle" mathe gr={15} /></g>)}
        {yt.map(([at, t], i) => <g key={i}><path d={`M${l - 5} ${Y(at)}h5`} stroke={farbe('ink')} /><Text x={l - 9} y={Y(at) + 5} t={t} anker="end" mathe gr={15} /></g>)}
        {punkte.map((p, i) => (
          <g key={i}>
            <circle cx={X(p.at[0])} cy={Y(p.at[1])} r="4.2" fill={p.leer ? 'var(--learning-sheet-bg)' : farbe(p.ton)} stroke={farbe(p.ton)} strokeWidth="1.8" />
            {p.t && <Text x={X(p.at[0]) + (p.dx ?? 9)} y={Y(p.at[1]) + (p.dy ?? -8)} t={p.t} ton={p.ton} fett anker={p.anker} />}
          </g>
        ))}
        {texte.map((t, i) => <Text key={i} {...t} x={X(t.at[0])} y={Y(t.at[1])} />)}
      </ReadingGraphic>
      {notiz && <p className="v2-io2-notiz">{notiz}</p>}
    </figure>
  );
}

// Leeres Achsenkreuz für Aufgaben, die eine Zeichnung verlangen (auch im Druck nutzbar).
export function Zeichenfeld({ x, y, zwei = false }) {
  const felder = zwei ? [0, 1] : [0];
  const B0 = zwei ? 250 : 420;
  return (
    <figure className="v2-io2-fig">
      <ReadingGraphic viewBox={`0 0 ${B0 * felder.length} 220`} role="img" aria-label={`Leeres Achsenkreuz zum Zeichnen: horizontal ${x}, vertikal ${y}.`}>
        {felder.map(f => (
          <g key={f} transform={`translate(${f * B0} 0)`}>
            {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M30 ${182 - i * 20}H${B0 - 18}`} stroke="var(--learning-grid-line)" strokeDasharray="1 7" strokeWidth="2" />)}
            <Pfeil von={[30, 190]} nach={[B0 - 10, 190]} ton="ink" />
            <Pfeil von={[30, 190]} nach={[30, 12]} ton="ink" />
            <Text x={B0 - 12} y={211} t={x} anker="end" gr={12.5} />
            <Text x={40} y={20} t={y} gr={12.5} />
          </g>
        ))}
      </ReadingGraphic>
    </figure>
  );
}
