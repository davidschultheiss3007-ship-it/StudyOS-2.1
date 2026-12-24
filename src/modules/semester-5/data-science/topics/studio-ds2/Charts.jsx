// Rahmenlose Datendiagramme. `DataChart` übernimmt die Datenprops der
// gemeinsamen Komponente, zeichnet aber direkt ins Blatt: Achsen, Marken und
// Legende ohne Karte, Schriftgröße unabhängig von der Breite.
import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';
import { C, useWidth } from './base.js';
import './studio.css';

export function Plot({ h, label, min = 250, className = '', children }) {
  const [ref, width] = useWidth();
  const W = Math.max(min, width);
  const H = typeof h === 'function' ? h(W) : h;
  return (
    <div ref={ref} className={`v2-ds2-plot ${className}`}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={label}>{children(W, H)}</svg>
    </div>
  );
}

const PALETTE = [C.blue, C.orange, C.teal, C.purple];
const finite = v => v !== null && v !== undefined && Number.isFinite(v);

function autoTicks([low, high]) {
  const raw = (high - low) / 4;
  const unit = 10 ** Math.floor(Math.log10(raw));
  const step = unit * ([1, 2, 5, 10].find(f => f * unit >= raw) ?? 10);
  const first = Math.ceil(low / step);
  return Array.from({ length: Math.floor(high / step) - first + 1 }, (_, i) => {
    const value = Number(((first + i) * step).toFixed(6));
    return { value, label: value.toLocaleString('de-DE') };
  });
}

function runs(rows, xKey, key) {
  return rows.reduce((all, row) => {
    if (!finite(row[key])) return [...all, []];
    all[all.length - 1].push(row);
    return all;
  }, [[]]).filter(run => run.length > 0).map(run => run.map(row => [row[xKey], row[key]]));
}

function RefLabel({ line, x, y, W }) {
  const [a, b] = line.segment ?? [];
  const mx = line.segment ? (x(a.x) + x(b.x)) / 2 : line.x !== undefined ? x(line.x) : W - 14;
  const my = line.segment ? (y(a.y) + y(b.y)) / 2 : line.y !== undefined ? y(line.y) : 14;
  const vertical = line.segment ? a.x === b.x && a.y !== b.y : line.x !== undefined;
  const flat = line.segment ? a.y === b.y && a.x !== b.x : line.y !== undefined;
  const above = line.labelPosition === 'top' || flat;
  const end = mx > W - 96;
  return (
    <text x={vertical ? mx + (end ? -7 : 7) : mx} y={above ? my - 7 : line.labelPosition === 'bottom' ? my + 15 : my + 4}
      textAnchor={vertical ? (end ? 'end' : 'start') : line.y !== undefined && !line.segment ? 'end' : 'middle'} className="v2-ds2-halo v2-ds2-strong">
      {line.label}
    </text>
  );
}

function Drawing({
  type = 'line', data = [], series = [], xKey = 'x', yKey = 'y', xLabel, yLabel, height = 280, title,
  xDomain, yDomain, xTicks = autoTicks(xDomain), yTicks = autoTicks(yDomain), referenceLines = [], markers = [], sizeKey, sizeRange = [16, 100], tilt = false,
}) {
  const list = series.length ? series : [{ key: yKey, name: title }];
  const typeOf = s => (type === 'composed' ? s.type ?? 'line' : type);
  const left = yTicks.length ? 16 + 6.6 * Math.max(...yTicks.map(t => String(t.label).length)) : 14;
  const bottom = (xTicks.length ? 24 : 8) + (xLabel ? 18 : 0) + (tilt ? 28 : 0);
  const top = yLabel ? 26 : 10;
  return (
    <Plot h={height} label={`${title ?? 'Diagramm'}. x-Achse ${xLabel ?? ''}, y-Achse ${yLabel ?? ''}.`}>
      {(W, H) => {
        const x = v => left + ((v - xDomain[0]) / (xDomain[1] - xDomain[0])) * (W - left - 12);
        const y = v => H - bottom - ((v - yDomain[0]) / (yDomain[1] - yDomain[0])) * (H - bottom - top);
        const base = y(Math.max(yDomain[0], Math.min(0, yDomain[1])));
        const crowded = xTicks.length > 1 && Math.abs(x(xTicks[1].value) - x(xTicks[0].value)) < 6.6 * Math.max(...xTicks.map(t => String(t.label).length));
        return (
          <>
            {yTicks.map(t => (
              <g key={`y${t.value}`}>
                <line x1={left} x2={W - 12} y1={y(t.value)} y2={y(t.value)} stroke={C.grid} />
                <text x={left - 7} y={y(t.value) + 4} textAnchor="end">{String(t.label).replace('-', '−')}</text>
              </g>
            ))}
            {xTicks.map((t, i) => (crowded && !tilt && i % 2 ? null : (
              <g key={`x${t.value}`}>
                <line x1={x(t.value)} x2={x(t.value)} y1={H - bottom} y2={H - bottom + 4} stroke={C.axis} />
                <text x={tilt ? x(t.value) : Math.min(x(t.value), W - 4 - 3.65 * String(t.label).length)} y={H - bottom + 18} textAnchor={tilt ? 'end' : 'middle'}
                  transform={tilt ? `rotate(-38 ${x(t.value)} ${H - bottom + 14})` : undefined}>{String(t.label).replace('-', '−')}</text>
              </g>
            )))}
            <path d={`M${left},${top} V${H - bottom} H${W - 12}`} fill="none" stroke={C.axis} />
            {yLabel && <text x="2" y="13" className="v2-ds2-axis">{yLabel}</text>}
            {xLabel && <text x={W - 12} y={H - 3} textAnchor="end" className="v2-ds2-axis">{xLabel}</text>}
            {list.map((s, i) => {
              const color = s.color ?? PALETTE[i % PALETTE.length];
              const rows = s.data ?? data;
              const kind = typeOf(s);
              const key = s.data && !finite(rows[0]?.[s.key]) ? yKey : s.key;
              if (kind === 'scatter') {
                return (
                  <g key={s.key} fill={color} fillOpacity={sizeKey ? 0.85 : 0.6}>
                    {rows.map((r, k) => (finite(r[key]) ? (
                      <circle key={k} cx={x(r[xKey])} cy={y(r[key])} r={sizeKey ? Math.sqrt((sizeRange[0] + r[sizeKey] * (sizeRange[1] - sizeRange[0])) / Math.PI) : s.pointRadius ?? 3} />
                    ) : null))}
                  </g>
                );
              }
              if (kind === 'bar') {
                const xs = rows.map(r => r[xKey]);
                const step = Math.min(...xs.slice(1).map((v, k) => v - xs[k]).filter(v => v > 0));
                const bw = Math.max(1.5, x(xDomain[0] + step) - x(xDomain[0]) - 1);
                return (
                  <g key={s.key} fill={color} fillOpacity="0.5">
                    {rows.map((r, k) => (finite(r[key]) && r[key] > 0
                      ? <rect key={k} x={x(r[xKey]) - bw / 2} y={y(r[key])} width={bw} height={Math.max(0, base - y(r[key]))} /> : null))}
                  </g>
                );
              }
              return runs(rows, xKey, key).map((run, k) => {
                const d = run.map(([a, b], j) => `${j ? 'L' : 'M'}${x(a).toFixed(1)},${y(b).toFixed(1)}`).join('');
                return (
                  <g key={`${s.key}${k}`}>
                    {kind === 'area' && <path d={`${d}L${x(run.at(-1)[0]).toFixed(1)},${base}L${x(run[0][0]).toFixed(1)},${base}Z`} fill={color} fillOpacity="0.2" />}
                    <path d={d} fill="none" stroke={color} strokeWidth={rows.length > 400 ? 1 : 2} strokeLinejoin="round" />
                  </g>
                );
              });
            })}
            {referenceLines.map((l, i) => {
              const [a, b] = l.segment ?? [];
              const pos = l.segment ? { x1: x(a.x), y1: y(a.y), x2: x(b.x), y2: y(b.y) }
                : l.x !== undefined ? { x1: x(l.x), x2: x(l.x), y1: top, y2: H - bottom }
                  : { x1: left, x2: W - 12, y1: y(l.y), y2: y(l.y) };
              return (
                <g key={`r${i}`}>
                  <line {...pos} stroke={l.color ?? C.ink} strokeWidth={l.strokeWidth ?? 2} strokeDasharray={l.dashed === false ? undefined : '6 4'} />
                  {l.label && <RefLabel line={l} x={x} y={y} W={W} />}
                </g>
              );
            })}
            {markers.map((m, i) => (
              <g key={`m${i}`}>
                <circle cx={x(m.x)} cy={y(m.y)} r="6" fill={m.color ?? C.orange} stroke={C.sheet} strokeWidth="2" />
                {m.label && <text x={x(m.x) - 10} y={y(m.y) + 4} textAnchor="end" className="v2-ds2-halo v2-ds2-strong">{m.label}</text>}
              </g>
            ))}
          </>
        );
      }}
    </Plot>
  );
}

/** quiet: Quelle steht gesammelt unter der Bildgruppe; tag: Kennbuchstabe vor dem Titel. */
export function DataChart({ title, source, minWidth, quiet = false, tag, ...props }) {
  const body = <Drawing title={title} {...props} />;
  const legend = (props.series ?? []).length > 1;
  return (
    <figure className="v2-ds2-chart" title={quiet ? `Quelle: ${source}` : undefined}>
      <figcaption>
        {tag && <b className="v2-ds2-tag">{tag}</b>}
        <span>{title}</span>
        {legend && (
          <span className="v2-ds2-legend">
            {props.series.map((s, i) => <span key={s.key}><i style={{ background: s.color ?? PALETTE[i % PALETTE.length] }} />{s.name}</span>)}
          </span>
        )}
      </figcaption>
      {minWidth ? <ReadingWindow className="overflow-x-auto" role="region" aria-label={title}><div style={{ minWidth }}>{body}</div></ReadingWindow> : body}
      {source && !quiet && <p className="v2-ds2-source">{source}</p>}
    </figure>
  );
}
