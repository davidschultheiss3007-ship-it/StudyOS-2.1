// Studio-Bausteine für die Kapitel 07, 08 und 10 im Wirtschaftsrecht.
// Jede Form zeigt eine Beziehung (wer schuldet wem, was galt wann, welcher
// Betrag gehört wohin). Die Inhalte stehen im MDX. Text in *Sternchen* wird fett.
import { useId, useState } from 'react';
import '../../components/recht.css';
import './studio.css';

const cl = (...x) => x.filter(Boolean).join(' ');
const ton = t => `v2-wr1-tone-${t || 'n'}`;
const R = t => (typeof t !== 'string' ? t : t.split(/\*(.+?)\*/g).map((x, i) => (i % 2 ? <strong key={i}>{x}</strong> : x)));

function Fig({ k, cap, vl, f, note, noteKey = 'Ergänzung der Folie', label, children }) {
  return (
    <figure className={cl('v2-wr1', `v2-wr1-${k}`)} aria-label={label}>
      {cap && <figcaption className="v2-wr1-cap">{cap}</figcaption>}
      {children}
      {note && <p className="v2-wr1-note"><strong>{noteKey}</strong><span>{R(note)}</span></p>}
      {f && <p className="v2-wr1-src">Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung {vl} · Folie {f}</p>}
    </figure>
  );
}

/* ---------------------------------------------------------- Anordnung */

export function Buehne({ r = '1-1', children }) {
  return <div className="v2-wr1"><div className={`v2-wr1-buehne v2-wr1-buehne--${r}`}>{children}</div></div>;
}

export function Spalte({ children }) {
  return <div className="v2-wr1-spalte">{children}</div>;
}

export function Hinweis({ k = 'Ergänzung der Folie', children }) {
  return <div className="v2-wr1"><p className="v2-wr1-note"><strong>{k}</strong><span>{R(children)}</span></p></div>;
}

/* --------------------------------------------------------- Sachverhalt */

// items: 'Satz' oder ['Stichwort', 'Satz']
export function Fakten({ items, cap = 'Sachverhalt', form = 'text' }) {
  return (
    <Fig k="fakten" cap={cap}>
      <ul className={`v2-wr1-fakten__l v2-wr1-fakten__l--${form}`}>
        {items.map((it, i) => (Array.isArray(it)
          ? <li key={i} className={ton(it[2])}><b>{it[0]}</b><span>{R(it[1])}</span></li>
          : <li key={i}><span>{R(it)}</span></li>))}
      </ul>
    </Fig>
  );
}

// items: [Zeitpunkt, Text, Ton?]
export function Verlauf({ items, cap = 'Sachverhalt', note, vl, f }) {
  return (
    <Fig k="verlauf" cap={cap} note={note} vl={vl} f={f}>
      <ol className="v2-wr1-verlauf__l" style={{ '--n': items.length }}>
        {items.map(([w, t, c], i) => (
          <li key={i} className={ton(c)}><b>{w}</b><span>{R(t)}</span></li>
        ))}
      </ol>
    </Fig>
  );
}

// items: [Name, Aussage, Ton?, 'r'?]
export function Wortwechsel({ items, cap }) {
  return (
    <Fig k="wort" cap={cap}>
      <ul className="v2-wr1-wort__l">
        {items.map(([n, t, c, r], i) => (
          <li key={i} className={cl(ton(c), r && 'v2-wr1-wort--r')}><b>{n}</b><span>{R(t)}</span></li>
        ))}
      </ul>
    </Fig>
  );
}

/* ------------------------------------------------------ Beziehungsnetz */

function exit(n, ox, oy, dx, dy, pad) {
  const hw = n.w / 2 + pad;
  const hh = n.h / 2 + pad;
  const tx = dx ? ((dx > 0 ? hw : -hw) - ox) / dx : Infinity;
  const ty = dy ? ((dy > 0 ? hh : -hh) - oy) / dy : Infinity;
  const t = Math.min(tx, ty);
  return [n.x + ox + dx * t, n.y + oy + dy * t];
}

function Zeilen({ x, y, text, lh, className }) {
  const z = String(text).split('|');
  return (
    <text x={x} y={y - ((z.length - 1) * lh) / 2} className={className} textAnchor="middle" dominantBaseline="central">
      {z.map((s, i) => <tspan key={i} x={x} dy={i ? lh : 0}>{s}</tspan>)}
    </text>
  );
}

// nodes: {id,x,y,w,h,l,s,tone,rund}; edges: {a,b,l,off,at,tone,dash,stumm}
export function Netz({ w = 360, h = 260, nodes, edges = [], zonen = [], alt, cap, note, innen, vl, f }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const by = Object.fromEntries(nodes.map(n => [n.id, { w: 108, h: 46, ...n }]));
  return (
    <Fig k="netz" cap={cap} note={note} vl={vl} f={f}>
      <svg viewBox={`0 0 ${w} ${h}`} role="img" aria-label={alt} className={cl('v2-wr1-netz__s', innen && 'v2-wr1-netz--innen')} style={{ maxWidth: `${w * 1.45}px` }}>
        <defs>
          <marker id={`v2wr1${id}`} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M1 1 9 5 1 9" fill="none" stroke="var(--color-text-secondary)" strokeWidth="1.8" />
          </marker>
        </defs>
        {zonen.map((z, i) => (
          <g key={i} className={ton(z.tone)}>
            <rect x={z.x} y={z.y} width={z.w} height={z.h} rx="10" className="v2-wr1-netz__z" />
            <text x={z.x + 10} y={z.y + 16} className="v2-wr1-netz__zt">{z.l}</text>
          </g>
        ))}
        {edges.map((e, i) => {
          const a = by[e.a];
          const b = by[e.b];
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const len = Math.hypot(dx, dy) || 1;
          const o = e.off || 0;
          const ox = (-dy / len) * o;
          const oy = (dx / len) * o;
          const [x1, y1] = exit(a, ox, oy, dx, dy, 2);
          const [x2, y2] = exit(b, ox, oy, -dx, -dy, 4);
          const at = e.at ?? 0.5;
          return (
            <g key={i} className={ton(e.tone)}>
              <line x1={x1} y1={y1} x2={x2} y2={y2} className={cl('v2-wr1-netz__e', e.dash && 'v2-wr1-netz__e--d')} markerEnd={e.stumm ? undefined : `url(#v2wr1${id})`} />
              {e.l && <Zeilen x={x1 + (x2 - x1) * at + (e.dx || 0)} y={y1 + (y2 - y1) * at + (e.dy || 0)} text={e.l} lh={14} className="v2-wr1-netz__el" />}
            </g>
          );
        })}
        {Object.values(by).map(n => (
          <g key={n.id} className={ton(n.tone)}>
            <rect x={n.x - n.w / 2} y={n.y - n.h / 2} width={n.w} height={n.h} rx={n.rund ? n.h / 2 : 5} className="v2-wr1-netz__n" />
            <Zeilen x={n.x} y={n.s ? n.y - 8 * String(n.s).split('|').length : n.y} text={n.l} lh={15} className="v2-wr1-netz__nl" />
            {n.s && <Zeilen x={n.x} y={n.y + 9} text={n.s} lh={13} className="v2-wr1-netz__ns" />}
          </g>
        ))}
      </svg>
      <p className="v2-wr1-netz__lesehilfe" aria-hidden="true">{alt}</p>
    </Fig>
  );
}

/* ---------------------------------------------------------------- Zeit */

// cols: Zeitabschnitte; lanes: {name, sub, cells:[{v,b,t,tone}]}
export function Spuren({ cols, lanes, cap, note, vl, f, phasen = false }) {
  const [phase, setPhase] = useState(null);
  return (
    <Fig k="spuren" cap={cap} note={note} vl={vl} f={f}>
      {phasen && (
        <div className="wr-chipset" role="group" aria-label="Zeitpunkt hervorheben">
          <button type="button" className="wr-chip" aria-pressed={phase === null} onClick={() => setPhase(null)}>Alle Phasen</button>
          {cols.map((label, index) => (
            <button type="button" key={label} className="wr-chip" aria-pressed={phase === index + 1}
              onClick={() => setPhase(prev => prev === index + 1 ? null : index + 1)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <div className="v2-wr1-spuren__g" style={{ '--n': cols.length }}>
        <div className="v2-wr1-spuren__h" aria-hidden="true">
          <span />
          <div>{cols.map((c, i) => <span key={i}>{c}</span>)}</div>
        </div>
        {lanes.map((l, i) => (
          <div key={i} className="v2-wr1-spuren__r">
            <p><b>{l.name}</b>{l.sub && <span>{l.sub}</span>}</p>
            <div>
              {l.cells.map((c, k) => (
                <div key={k} className={cl('v2-wr1-spuren__c', ton(c.tone), c.leer && 'v2-wr1-spuren__c--leer', phase !== null && c.v <= phase && c.b >= phase && 'v2-wr1-spuren__c--aktiv')} style={{ gridColumn: `${c.v} / ${c.b + 1}` }}>
                  <i>{c.v === c.b ? cols[c.v - 1] : `${cols[c.v - 1]} – ${cols[c.b - 1]}`}</i>
                  <span>{R(c.t)}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Fig>
  );
}

/* ------------------------------------------------------------- Beträge */

// segs: {v, w, l, tone, h}; marken: {at, l}
export function Balken({ titel, segs, total, marken = [], cap, note, vl, f }) {
  const sum = total ?? segs.reduce((n, s) => n + s.v, 0);
  return (
    <Fig k="balken" cap={cap} note={note} vl={vl} f={f}>
      {titel && <p className="v2-wr1-balken__t">{R(titel)}</p>}
      <div className={cl('v2-wr1-balken__w', marken.length > 0 && 'v2-wr1-balken__w--m')}>
        <div className="v2-wr1-balken__b" aria-hidden="true">
          {segs.map((s, i) => (
            <span key={i} className={cl(ton(s.tone), s.h && 'v2-wr1-hatch')} style={{ width: `${(s.v / sum) * 100}%` }}>
              {s.v / sum > 0.16 && <b>{s.w}</b>}
            </span>
          ))}
        </div>
        {marken.map((m, i) => {
          const p = (m.at / sum) * 100;
          return <span key={i} className={cl('v2-wr1-balken__m', p > 60 && 'v2-wr1-balken__m--l')} style={p > 60 ? { right: `${100 - p}%` } : { left: `${p}%` }}>{m.l}</span>;
        })}
      </div>
      <ul className="v2-wr1-balken__l">
        {segs.map((s, i) => (
          <li key={i} className={ton(s.tone)}><i className={cl(s.h && 'v2-wr1-hatch')} aria-hidden="true" /><b>{s.w}</b><span>{R(s.l)}</span></li>
        ))}
      </ul>
    </Fig>
  );
}

// rows: {z, l, von, bis, tone, sum}; max = Skalenende
export function Rechnung({ rows, max, cap, note, vl, f }) {
  return (
    <Fig k="rechnung" cap={cap} note={note} vl={vl} f={f}>
      <ol className="v2-wr1-rechnung__l">
        {rows.map((r, i) => (
          <li key={i} className={cl(ton(r.tone), r.sum && 'v2-wr1-rechnung--sum')}>
            <b>{r.z}</b>
            <span>{R(r.l)}</span>
            <i aria-hidden="true"><i className={cl(r.h && 'v2-wr1-hatch')} style={{ left: `${(r.von / max) * 100}%`, width: `${((r.bis - r.von) / max) * 100}%` }} /></i>
          </li>
        ))}
      </ol>
    </Fig>
  );
}

/* ---------------------------------------------------------------- Norm */

// form: buch | saeulen | formel | stufen | fliess
export function Normblatt({ titel, form = 'buch', vl, f, children }) {
  return (
    <Fig k="normen" vl={vl} f={f}>
      {titel && <p className="v2-wr1-normen__t">{titel}</p>}
      <div className={`v2-wr1-normen__g v2-wr1-normen--${form}`}>{children}</div>
    </Fig>
  );
}

// w: [[Merkmal, Erläuterung?], …]; d: Rechtsfolge; b: Bezug zum Fall
export function Norm({ p, n, w = [], d, b, tone }) {
  return (
    <article className={cl('v2-wr1-norm', ton(tone || 'a'))} aria-label={`${p}: Tatbestand und Rechtsfolge`}>
      <header><strong>{p}</strong>{n && <span>{n}</span>}{b && <em>{b}</em>}</header>
      <ol>
        {w.map((x, i) => (Array.isArray(x)
          ? <li key={i}><b>{x[0]}</b>{x[1] && <span> {x[1]}</span>}</li>
          : <li key={i}><b>{x}</b></li>))}
      </ol>
      <p className="v2-wr1-norm__d"><span className="v2-wr1-sr">Rechtsfolge: </span>{d}</p>
    </article>
  );
}

/* --------------------------------------------------------- Subsumtion */

// rows: [Prüfungspunkt, Anwendung, Rechtsfolge, Ton?]
// form: einwand | ergebnis | spalten | baum
export function Urteile({ rows, form = 'ergebnis', cap, note, noteKey, vl, f }) {
  return (
    <Fig k="urteile" cap={cap} note={note} noteKey={noteKey} vl={vl} f={f}>
      <ol className={`v2-wr1-urteile__l v2-wr1-urteile--${form}`} style={{ '--n': rows.length }}>
        {rows.map(([p, t, r, c], i) => (
          <li key={i} className={ton(c || 'a')}>
            <p className="v2-wr1-urteile__p"><span className="v2-wr1-sr">Prüfungspunkt: </span>{R(p)}</p>
            <p className="v2-wr1-urteile__t"><span className="v2-wr1-sr">Voraussetzungen und Anwendung: </span>{R(t)}</p>
            <p className="v2-wr1-urteile__r"><span className="v2-wr1-sr">Rechtsfolge: </span>{R(r)}</p>
          </li>
        ))}
      </ol>
    </Fig>
  );
}

// steps: [Haupttext, Zusatz?, Zeichen davor?]; form: quer | treppe
export function Kette({ steps, form = 'quer', cap, note, noteKey, src }) {
  return (
    <Fig k="kette" cap={cap} note={note} noteKey={noteKey}>
      <ol className={`v2-wr1-kette__l v2-wr1-kette--${form}`} style={{ '--n': steps.length }}>
        {steps.map(([t, s, o = '→'], i) => (
          <li key={i} style={{ '--i': i }} className={cl(i === steps.length - 1 && 'v2-wr1-kette--end')}>
            {i > 0 && <i aria-label={o === '+' ? 'und' : o === '→' ? 'daraus folgt' : o}>{o}</i>}
            <p><b>{R(t)}</b>{s && <span>{R(s)}</span>}</p>
          </li>
        ))}
      </ol>
      {src && <p className="v2-wr1-src">{src}</p>}
    </Fig>
  );
}

// lanes: {name, sub, steps:[[Text, Zusatz, 'ok'|'halt'|'offen']], ende, tone}
export function Wege({ lanes, cap, note, noteKey, vl, f }) {
  const Z = { ok: '✓', halt: '✕', offen: '?', '': '' };
  return (
    <Fig k="wege" cap={cap} note={note} noteKey={noteKey} vl={vl} f={f}>
      {lanes.map((l, i) => (
        <div key={i} className={cl('v2-wr1-weg', ton(l.tone))}>
          <p className="v2-wr1-weg__n"><b>{l.name}</b>{l.sub && <span>{l.sub}</span>}</p>
          <ol style={{ '--n': l.steps.length }}>
            {l.steps.map(([t, s, z = ''], k) => (
              <li key={k} className={z ? `v2-wr1-weg--${z}` : undefined}>
                <i aria-label={z === 'ok' ? 'erfüllt' : z === 'halt' ? 'gescheitert' : z === 'offen' ? 'zweifelhaft' : undefined} aria-hidden={z ? undefined : 'true'}>{Z[z]}</i>
                <b>{R(t)}</b>{s && <span>{R(s)}</span>}
              </li>
            ))}
          </ol>
          {l.ende && <p className="v2-wr1-weg__e">{R(l.ende)}</p>}
        </div>
      ))}
    </Fig>
  );
}

/* ------------------------------------------------------ Gegenüberstellung */

export function Kontrast({ mitte, children, cap, note }) {
  return (
    <Fig k="kontrast" cap={cap} note={note}>
      <div className="v2-wr1-kontrast__g">{children}</div>
      {mitte && <p className="v2-wr1-kontrast__m">{R(mitte)}</p>}
    </Fig>
  );
}

export function Seite({ t, sub, tone, gross, children }) {
  return (
    <div className={cl('v2-wr1-seite', ton(tone))}>
      <p className="v2-wr1-seite__t"><b>{t}</b>{sub && <span>{R(sub)}</span>}</p>
      {gross && <p className="v2-wr1-seite__g">{gross}</p>}
      {typeof children === 'string' ? <p>{R(children)}</p> : children}
    </div>
  );
}

// zeilen: {k, sub, tone, z:[Text | {t, r, tone}]}
export function Matrix({ spalten, zeilen, ecke = '', cap, note, noteKey, vl, f, src }) {
  return (
    <Fig k="matrix" cap={cap} note={note} noteKey={noteKey} vl={vl} f={f}>
      <table>
        <thead><tr><th scope="col">{ecke}</th>{spalten.map((s, i) => <th key={i} scope="col">{s}</th>)}</tr></thead>
        <tbody>
          {zeilen.map((z, i) => (
            <tr key={i} className={ton(z.tone)}>
              <th scope="row">{z.k}{z.sub && <span>{z.sub}</span>}</th>
              {z.z.map((c, k) => {
                const o = c && typeof c === 'object' && !c.type ? c : { t: c };
                return (
                  <td key={k} data-l={spalten[k]} className={cl(o.tone && ton(o.tone), !o.t && !o.r && 'v2-wr1-matrix--leer')}>
                    {o.t && <span>{R(o.t)}</span>}
                    {o.r && <b>{R(o.r)}</b>}
                  </td>
                );
              })}
            </tr>
          ))}
        </tbody>
      </table>
      {src && <p className="v2-wr1-src">{src}</p>}
    </Fig>
  );
}

/* --------------------------------------------------------- Schriftstück */

// kopf: [[Feld, Wert, Nr?]]; anm: [[Stelle, Prüfung, Folge, Ton?]]
export function Schreiben({ titel, kopf = [], text = [], anm = [], fuss, cap, note, vl, f }) {
  return (
    <Fig k="brief" cap={cap} note={note} vl={vl} f={f}>
      <div className={cl('v2-wr1-brief__g', anm.length === 0 && 'v2-wr1-brief__g--solo')}>
        <div className="v2-wr1-brief__b">
          {titel && <p className="v2-wr1-brief__t">{titel}</p>}
          {kopf.length > 0 && (
            <dl>{kopf.map(([k, v, n], i) => <div key={i}><dt>{k}</dt><dd>{R(v)}{n && <sup>{n}</sup>}</dd></div>)}</dl>
          )}
          {text.map((t, i) => <p key={i}>{R(t)}</p>)}
          {fuss && <p className="v2-wr1-brief__f">{R(fuss)}</p>}
        </div>
        {anm.length > 0 && (
          <ol className="v2-wr1-brief__a">
            {anm.map(([s, t, r, c], i) => (
              <li key={i} className={ton(c || 'r')}><i aria-hidden="true">{i + 1}</i><p><b>{s}</b><span>{R(t)}</span><strong>{r}</strong></p></li>
            ))}
          </ol>
        )}
      </div>
    </Fig>
  );
}

/* --------------------------------------------------------- Abstimmung */

// gruppen: {n, l, tone, art:'voll'|'kreuz'|'leer'}
export function Abstimmung({ gruppen, cap, note, vl, f }) {
  return (
    <Fig k="stimmen" cap={cap} note={note} vl={vl} f={f}>
      <ul>
        {gruppen.map((g, i) => (
          <li key={i} className={ton(g.tone)} style={{ '--g': g.n }}>
            <span className="v2-wr1-stimmen__d" aria-hidden="true">
              {Array.from({ length: g.n }, (_, k) => <i key={k} className={`v2-wr1-stimmen--${g.art || 'voll'}`} />)}
            </span>
            <p><b>{g.n}</b> {R(g.l)}</p>
          </li>
        ))}
      </ul>
    </Fig>
  );
}

/* ----------------------------------------------- Einstieg und Merksätze */

// gruppen: {t, sub, stops:[[Nr, Normen, Thema, id]]}; form: bogen | reihen
export function Fallkarte({ frage, gruppen, form = 'bogen', children }) {
  return (
    <figure className="v2-wr1 v2-wr1-karte">
      <p className="v2-wr1-karte__q"><span className="v2-wr1-sr">Leitfrage: </span>{frage}</p>
      <ol className={`v2-wr1-karte__g v2-wr1-karte--${form}`} aria-label="Normweg der Vorlesung">
        {gruppen.map((g, i) => (
          <li key={i} className={ton(g.tone)}>
            <p className="v2-wr1-karte__t"><b>{g.t}</b>{g.sub && <span>{g.sub}</span>}</p>
            <ol>
              {g.stops.map(([n, norm, thema, id]) => (
                <li key={n}><a href={`#${id}`}><i>{n}</i><span><b>{norm}</b>{thema}</span></a></li>
              ))}
            </ol>
          </li>
        ))}
      </ol>
      {children && <div className="v2-wr1-karte__x">{children}</div>}
    </figure>
  );
}

// groups: {t, items:[[Nr, Text, Normen]]}; form: spalten | register
export function Rueckblick({ titel, groups, src, form = 'register' }) {
  return (
    <figure className="v2-wr1 v2-wr1-rueck">
      <figcaption className="v2-wr1-cap">{titel}</figcaption>
      <div className={`v2-wr1-rueck__g v2-wr1-rueck--${form}`} style={{ '--n': groups.length }}>
        {groups.map((g, i) => (
          <div key={i} className={ton(g.tone)}>
            <p className="v2-wr1-rueck__t">{g.t}</p>
            <ol>
              {g.items.map(([n, t, r]) => <li key={n} value={n}><i>{n}</i><p>{t} <span>{r}</span></p></li>)}
            </ol>
          </div>
        ))}
      </div>
      <p className="v2-wr1-src">{src}</p>
    </figure>
  );
}

// ziele: [Text, Stationen]
export function Auftakt({ ziele, form = 'unten', src, children }) {
  return (
    <figure className="v2-wr1 v2-wr1-auftakt">
      <div className={`v2-wr1-auftakt__g v2-wr1-auftakt--${form}`}>
        <div className="v2-wr1-auftakt__s"><p className="v2-wr1-cap">Annas Fall heute</p>{children}</div>
        <div className="v2-wr1-auftakt__z">
          <p className="v2-wr1-cap">Heute lernen Sie …</p>
          <ol>{ziele.map(([t, s], i) => <li key={i}><span>{t}</span><b>Station {s}</b></li>)}</ol>
        </div>
      </div>
      {src && <p className="v2-wr1-src">{src}</p>}
    </figure>
  );
}

// items: drei Merksätze; der erste ist der Prüfungskern
export function Merksatz({ items, vl, f }) {
  return (
    <figure className="v2-wr1 v2-wr1-merk" aria-label="Merksätze">
      <div className="v2-wr1-merk__g">
        <p className="v2-wr1-merk__k"><b>Merksatz · Prüfungskern</b>{items[0]}</p>
        <ul>{items.slice(1).map((t, i) => <li key={i}>{t}</li>)}</ul>
      </div>
      <p className="v2-wr1-src">Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung {vl} · Folie {f}</p>
    </figure>
  );
}

// items: [Stichwort, Text]
export function Ausblick({ titel, items }) {
  return (
    <Fig k="ausblick" cap={titel}>
      <dl>{items.map(([k, t], i) => <div key={i}><dt>{k}</dt><dd>{t}</dd></div>)}</dl>
    </Fig>
  );
}
