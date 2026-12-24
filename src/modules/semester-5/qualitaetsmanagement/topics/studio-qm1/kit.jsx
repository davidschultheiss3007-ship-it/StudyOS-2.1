import { useId } from 'react';
import './qm1.css';

// Werkzeugkasten der QM-Lehrzeichnungen für Kapitel 1, 2, 5 und Gesamtansicht.
// Fig ist nur die gemeinsame Beschriftung; Net zeichnet von Hand gesetzte
// Beziehungsbilder (Koordinaten = Layout, keine Messwerte) und liefert unter
// 860 px denselben Inhalt als lesbare Folge mit ausgeschriebenen Beziehungen.

export function Fig({ title, source, note, className = '', children }) {
  return (
    <figure className={`v2-qm1-fig ${className}`}>
      {title && <figcaption className="v2-qm1-fig__title">{title}</figcaption>}
      {children}
      {note && <p className="v2-qm1-fig__note">{note}</p>}
      {source && <p className="v2-qm1-fig__source">Quelle: {source}</p>}
    </figure>
  );
}

export function Lines({ x, y, text, step = 17, ...rest }) {
  return (
    <text x={x} y={y} {...rest}>
      {String(text).split('\n').map((line, i) => <tspan key={i} x={x} dy={i ? step : 0}>{line}</tspan>)}
    </text>
  );
}

function route(a, b, pts) {
  if (pts) return pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  const ac = [a.x + a.w / 2, a.y + a.h / 2];
  const bc = [b.x + b.w / 2, b.y + b.h / 2];
  const near = (p, q) => Math.abs(p - q) < 4;
  if (b.y >= a.y + a.h || a.y >= b.y + b.h) {
    const down = b.y >= a.y + a.h;
    const y1 = down ? a.y + a.h : a.y;
    const y2 = down ? b.y : b.y + b.h;
    if (near(ac[0], bc[0])) return `M${ac[0]} ${y1} L${bc[0]} ${y2}`;
    const m = (y1 + y2) / 2;
    return `M${ac[0]} ${y1} L${ac[0]} ${m} L${bc[0]} ${m} L${bc[0]} ${y2}`;
  }
  const right = b.x >= a.x + a.w;
  const x1 = right ? a.x + a.w : a.x;
  const x2 = right ? b.x : b.x + b.w;
  if (near(ac[1], bc[1])) return `M${x1} ${ac[1]} L${x2} ${bc[1]}`;
  const m = (x1 + x2) / 2;
  return `M${x1} ${ac[1]} L${m} ${ac[1]} L${m} ${bc[1]} L${x2} ${bc[1]}`;
}

export function Net({ title, source, note, w = 1000, h, nodes, edges = [], children }) {
  const uid = `v2qm1${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const by = Object.fromEntries(nodes.map(n => [n.id, n]));
  return (
    <Fig title={title} source={source} note={note}>
      <svg className="v2-qm1-net v2-qm1-wide" viewBox={`0 0 ${w} ${h}`} role="group" aria-label={title}>
        <defs>
          <marker id={uid} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0L10 5L0 10Z" className="v2-qm1-head" />
          </marker>
        </defs>
        {children}
        {edges.map((e, i) => (
          <g key={i}>
            <path d={route(by[e.a], by[e.b], e.p)} className="v2-qm1-edge" data-soft={e.soft || undefined} markerEnd={e.plain ? undefined : `url(#${uid})`} markerStart={e.both ? `url(#${uid})` : undefined} />
            {e.l && <text x={e.lx} y={e.ly} className="v2-qm1-edgelabel" textAnchor="middle">{e.l}</text>}
          </g>
        ))}
        {nodes.map(n => (
          <foreignObject key={n.id} x={n.x} y={n.y} width={n.w} height={n.h}>
            <div className="v2-qm1-node" data-kind={n.k}>
              <b>{n.t}</b>
              {n.s && <span>{n.s}</span>}
            </div>
          </foreignObject>
        ))}
      </svg>
      <ol className="v2-qm1-netlist v2-qm1-narrow">
        {nodes.map(n => {
          const out = edges.filter(e => e.a === n.id || (e.both && e.b === n.id));
          return (
            <li key={n.id} data-kind={n.k}>
              <b>{n.t}</b>
              {n.s && <span>{n.s}</span>}
              {out.length > 0 && (
                <small>{out.map(e => `${e.plain ? '–' : e.both ? '↔' : '→'} ${by[e.a === n.id ? e.b : e.a].t}${e.l ? ` (${e.l})` : ''}`).join('  ')}</small>
              )}
            </li>
          );
        })}
      </ol>
    </Fig>
  );
}
