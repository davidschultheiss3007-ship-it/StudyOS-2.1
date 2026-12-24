// Zeichenbausteine der CFM-Kapitel 09–16. Beschriftungen liegen als HTML über
// gestreckten SVG-Flächen: Schrift bleibt auf jeder Breite gleich groß, Achsen
// und Geometrie passen sich ohne Seitwärtsscrollen an.
import { useMemo } from 'react';
import katex from 'katex';
import { de, tone } from './util.jsx';
import './studio.css';

const ORDER = ['blue', 'purple', 'teal', 'orange', 'pink', 'green', 'red', 'mute'];
const DASH = [undefined, '7 4', '2 3', '10 3 2 3', '4 2'];

export function M({ x, inline = false }) {
  const html = useMemo(() => katex.renderToString(x, { displayMode: !inline, throwOnError: false, output: 'html' }), [x, inline]);
  return inline
    ? <span className="v2-cf2-tex-i" dangerouslySetInnerHTML={{ __html: html }} />
    : <div className="v2-cf2-tex" tabIndex={0} role="math" aria-label={x} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function Src({ children }) {
  return children ? <p className="v2-cf2-src">Quelle: {children}</p> : null;
}

/** Symbolische Kurven. Koordinaten in vb=[Breite, Höhe]; Beschriftungen als HTML. */
export function Sketch({ vb, h = 240, paths = [], labels = [], dots = [], alt }) {
  const [w, hh] = vb;
  return (
    <div className="v2-cf2-sketch" style={{ height: h }} role="img" aria-label={alt}>
      <svg viewBox={`0 0 ${w} ${hh}`} preserveAspectRatio="none" aria-hidden="true">
        {paths.map((p, i) => (
          <path key={i} d={p.d} fill={p.fill ? tone(p.fill) : 'none'} fillOpacity={p.fill ? p.o ?? 0.16 : undefined}
            stroke={p.fill && !p.c ? 'none' : tone(p.c)} strokeWidth={p.w ?? 2.2} strokeDasharray={p.dash ? '6 4' : undefined} vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {dots.map((d, i) => <i key={i} className="v2-cf2-sketch__dot" style={{ left: `${(d.x / w) * 100}%`, top: `${(d.y / hh) * 100}%`, background: tone(d.c) }} />)}
      {labels.map((l, i) => (
        <span key={i} className={`v2-cf2-sketch__t is-${l.a ?? 'l'}${l.b ? ' is-b' : ''}`} style={{ left: `${(l.x / w) * 100}%`, top: `${(l.y / hh) * 100}%`, maxWidth: l.mw }}>{l.t}</span>
      ))}
    </div>
  );
}

function linePath(points) {
  let open = false;
  return points.map(([x, y]) => {
    if (y === null || y === undefined || Number.isNaN(y)) { open = false; return ''; }
    const cmd = `${open ? 'L' : 'M'}${x.toFixed(3)} ${y.toFixed(3)}`;
    open = true;
    return cmd;
  }).join(' ');
}

function Panel({ data, series, palette, type, xKey, numeric, xDomain, dom, ticks, h, unit, stacked, refs, title, clip }) {
  const n = data.length;
  const [y0, y1] = dom;
  const sx = (row, i) => (numeric ? ((row[xKey] - xDomain[0]) / (xDomain[1] - xDomain[0])) * 100 : ((i + 0.5) / n) * 100);
  const sy = (v) => ((y1 - v) / (y1 - y0)) * 100;
  const kind = (s) => (type === 'composed' ? s.type ?? 'line' : type);
  const bars = series.filter((s) => kind(s) === 'bar');
  const base = data.map(() => 0);
  const areaBase = data.map(() => 0);
  const values = [];
  const marks = [];
  series.forEach((s) => {
    const col = palette[s.key];
    const k = kind(s);
    if (k === 'bar') {
      const bi = bars.indexOf(s);
      const bw = (100 / n) * 0.72;
      data.forEach((row, i) => {
        const v = row[s.key];
        if (v === null || v === undefined) return;
        const from = stacked ? base[i] : 0;
        const w = stacked ? bw : bw / bars.length;
        const x = sx(row, i) - bw / 2 + (stacked ? 0 : bi * w);
        marks.push(<rect key={`${s.key}${i}`} x={x} y={sy(from + v)} width={w} height={Math.abs(sy(from) - sy(from + v))} fill={col} />);
        if (stacked) base[i] += v;
        if (s.valueLabels) {
          const inside = s.labelPosition === 'center' && Math.abs(sy(from) - sy(from + v)) * h / 100 > 17;
          values.push({ key: `${s.key}${i}`, x: x + w / 2, y: inside ? sy(from + v / 2) : sy(from + v), t: de(v), inside });
        }
      });
    } else if (k === 'area') {
      const top = data.map((row, i) => [sx(row, i), sy((stacked ? areaBase[i] : y0) + (row[s.key] ?? 0) - (stacked ? 0 : y0))]);
      const bot = data.map((row, i) => [sx(row, i), sy(stacked ? areaBase[i] : y0)]).reverse();
      if (stacked) data.forEach((row, i) => { areaBase[i] += row[s.key] ?? 0; });
      marks.push(<path key={s.key} d={`${linePath(top)} ${linePath(bot).replace('M', 'L')} Z`} fill={col} fillOpacity="0.28" />);
      marks.push(<path key={`${s.key}l`} d={linePath(top)} fill="none" stroke={col} strokeWidth="2" vectorEffect="non-scaling-stroke" />);
    } else {
      const li = series.filter((x) => kind(x) === 'line').indexOf(s);
      marks.push(<path key={s.key} d={linePath(data.map((row, i) => [sx(row, i), row[s.key] === null || row[s.key] === undefined ? null : sy(row[s.key])]))} fill="none" stroke={col} strokeWidth="2.2" strokeDasharray={DASH[li % DASH.length]} vectorEffect="non-scaling-stroke" />);
      if (s.valueLabels) data.forEach((row, i) => values.push({ key: `${s.key}${i}`, x: sx(row, i), y: sy(row[s.key]), t: de(row[s.key]) }));
    }
  });
  return (
    <div className="v2-cf2-panel">
      {(title || unit) && <p className="v2-cf2-panel__u">{title}{title && unit ? ' · ' : ''}{unit}</p>}
      <div className="v2-cf2-panel__p" style={{ height: h }}>
        {ticks.map((t) => <span key={t.value} className="v2-cf2-panel__y" style={{ top: `${sy(t.value)}%` }}>{t.label}</span>)}
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true" style={clip ? { overflow: 'hidden' } : undefined}>
          {ticks.map((t) => <line key={t.value} x1="0" x2="100" y1={sy(t.value)} y2={sy(t.value)} stroke={t.value === 0 ? tone('line') :'var(--learning-grid-line)'} strokeWidth="1" vectorEffect="non-scaling-stroke" />)}
          {marks}
          {refs.map((r, i) => (r.x !== undefined
            ? <line key={i} x1={((r.x - xDomain[0]) / (xDomain[1] - xDomain[0])) * 100} x2={((r.x - xDomain[0]) / (xDomain[1] - xDomain[0])) * 100} y1="0" y2="100" stroke={tone('ink')} strokeWidth="1.4" strokeDasharray="5 4" vectorEffect="non-scaling-stroke" />
            : null))}
        </svg>
        <div className="v2-cf2-panel__v">
          {values.map((v) => <span key={v.key} className={v.inside ? 'is-in' : undefined} style={{ left: `${v.x}%`, top: `${v.y}%` }}>{v.t}</span>)}
          {refs.map((r, i) => r.label && r.x !== undefined && <b key={i} style={{ left: `${((r.x - xDomain[0]) / (xDomain[1] - xDomain[0])) * 100}%` }}>{r.label}</b>)}
        </div>
      </div>
    </div>
  );
}

/** Zeichnet die Daten eines DataChart-Aufrufs ohne Scrollrahmen. Eine zweite
 *  Achse wird als eigenes Feld unter derselben Zeitachse gezeigt. */
export function Chart({ title, source, data, series, type = 'line', xKey = 'x', xType = 'category', xDomain, yDomain, xTicks, yTicks = [], yLabel, xLabel, stacked = false, rightYAxis, referenceLines = [], h = 250, h2 = 150, clip, children, colors }) {
  const numeric = xType === 'number';
  const left = series.filter((s) => s.yAxisId !== 'right');
  const right = series.filter((s) => s.yAxisId === 'right');
  const palette = Object.fromEntries(series.map((s, i) => [s.key, s.color ?? tone(colors?.[i] ?? ORDER[i % ORDER.length])]));
  const n = data.length;
  const labels = numeric
    ? xTicks.map((t) => ({ key: t.value, x: ((t.value - xDomain[0]) / (xDomain[1] - xDomain[0])) * 100, t: t.label }))
    : data.map((row, i) => ({ key: i, x: ((i + 0.5) / n) * 100, t: String(row[xKey]) }));
  const shared = { data, palette, type, xKey, numeric, xDomain, stacked, clip };
  return (
    <figure className="v2-cf2 v2-cf2-chart" aria-label={title}>
      <figcaption>{title}</figcaption>
      {children}
      {series.length > 1 && (
        <ul className="v2-cf2-legend">
          {series.map((s) => <li key={s.key}><i style={{ background: palette[s.key] }} />{s.name}</li>)}
        </ul>
      )}
      <Panel {...shared} series={left} dom={yDomain ?? [0, 100]} ticks={yTicks} h={h} unit={yLabel} title={right.length && left.length === 1 ? left[0].name : undefined} refs={referenceLines} />
      {right.length > 0 && <Panel {...shared} series={right} dom={rightYAxis.domain} ticks={rightYAxis.ticks} h={h2} unit={right.length === 1 ? undefined : rightYAxis.label} title={right.length === 1 ? right[0].name : right.map((s) => s.name.replace(' (rechts)', '')).join(', ')} refs={[]} />}
      <div className={`v2-cf2-xaxis${labels.length > 11 ? ' is-dense' : ''}`} aria-hidden="true">
        {labels.map((l, i) => <span key={l.key} data-i={i % 4} style={{ left: `${l.x}%` }}>{l.t}</span>)}
      </div>
      {xLabel && <p className="v2-cf2-panel__u is-x">{xLabel}</p>}
      <Src>{source}</Src>
    </figure>
  );
}

/** Rangbalken. Klammerzusätze der Beschriftung (Jahr, Datum) werden abgesetzt. */
export function Rank({ title, source, data, xKey, yKey, series, pieLabelKey, max, color = 'blue', dense = false, unit, pick }) {
  const key = yKey ?? series[0].key;
  const top = max ?? Math.max(...data.map((r) => r[key]));
  return (
    <figure className={`v2-cf2 v2-cf2-rank${dense ? ' is-dense' : ''}`}>
      <figcaption>{title}{unit && <small>{unit}</small>}</figcaption>
      <ol>
        {data.map((r) => {
          const [, name, extra] = String(r[xKey]).match(/^(.*?)(?:\s\(([^()]*)\))?$/);
          return (
            <li key={r[xKey]} className={pick?.includes(name) ? 'is-pick' : undefined}>
              <span>{name}{extra && <small>{extra}</small>}</span>
              <i><b style={{ width: `${(r[key] / top) * 100}%`, background: tone(color) }} /></i>
              <strong>{r[pieLabelKey] ?? de(r[key])}</strong>
            </li>
          );
        })}
      </ol>
      <Src>{source}</Src>
    </figure>
  );
}

/** Tabelle im Satz eines Geschäftsberichts; auf schmalen Ansichten je Zeile ein Block. */
export function Ledger({ columns, rows, caption, total = false, stack = columns.length > 2, num = [], mark }) {
  return (
    <figure className={`v2-cf2 v2-cf2-led${stack ? ' is-stack' : ''}${total ? ' has-total' : ''}`}>
      {caption && <figcaption>{caption}</figcaption>}
      <table>
        <thead><tr>{columns.map((c, i) => <th key={c.key} scope="col" className={num.includes(i) ? 'is-num' : undefined}>{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.map((r, ri) => (
            <tr key={ri}>
              {columns.map((c, i) => (i === 0
                ? <th key={c.key} scope="row">{r[c.key]}</th>
                : <td key={c.key} data-l={c.label} className={`${num.includes(i) ? 'is-num' : ''}${mark === i ? ' is-mark' : ''}`}>{r[c.key] === '' ? '—' : r[c.key]}</td>))}
            </tr>
          ))}
        </tbody>
      </table>
    </figure>
  );
}

/** Beteiligte als Spalten, Vorgänge als gerichtete Linien in ihrer Reihenfolge. */
export function Sequence({ title, source, actors, steps }) {
  const n = actors.length;
  return (
    <figure className="v2-cf2 v2-cf2-seq">
      {title && <figcaption>{title}</figcaption>}
      <div className="v2-cf2-seq__a" style={{ gridTemplateColumns: `repeat(${n}, minmax(0, 1fr))` }}>
        {actors.map((a) => <div key={a.t}><b>{a.t}</b>{a.s && <small>{a.s}</small>}</div>)}
      </div>
      <ol>
        {actors.map((a, i) => <i key={a.t} aria-hidden="true" className="v2-cf2-seq__l" style={{ left: `${((i + 0.5) / n) * 100}%` }} />)}
        {steps.map((s, i) => (s.phase
          ? <li key={i} className="v2-cf2-seq__ph"><span>{s.phase}</span></li>
          : (
            <li key={i} style={{ marginLeft: `${((Math.min(s.f, s.t) + 0.5) / n) * 100}%`, width: `${(Math.abs(s.f - s.t) / n) * 100}%` }}>
              <span className="v2-cf2-sr">{actors[s.f].t} an {actors[s.t].t}: </span>
              <span className="v2-cf2-seq__x">{s.n && <b>{s.n}</b>} {s.x}</span>
              <i aria-hidden="true" className={`${s.t > s.f ? 'is-r' : 'is-l'}${s.dash ? ' is-dash' : ''}`} style={{ color: tone(s.c ?? 'blue') }} />
            </li>
          )))}
      </ol>
      <Src>{source}</Src>
    </figure>
  );
}
