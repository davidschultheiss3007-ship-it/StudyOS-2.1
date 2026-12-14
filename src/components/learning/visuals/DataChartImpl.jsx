import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area,
  ScatterChart, Scatter, XAxis, YAxis, ZAxis, CartesianGrid, Tooltip, Legend, ReferenceDot, ReferenceLine, ReferenceArea,
  ComposedChart, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, LabelList,
  PieChart, Pie, Cell, Rectangle,
} from 'recharts';

// Recharts implementation. Loaded lazily via DataChart.jsx so recharts stays
// out of the initial bundle. `series` = [{key,name,color}]; `data` = rows.
// Optional per bar series: `labelKey` prints another row field as value label
// (e.g. the printed amount of a range/waterfall bar), `markerKey` draws a marker tick.
const GRID = 'var(--learning-grid-line)';
const AXIS = 'var(--learning-axis-line)';
const PALETTE = ['var(--color-module-blue)', 'var(--color-module-purple)', 'var(--color-module-teal)', 'var(--color-module-orange)', 'var(--color-module-pink)'];

function IntervalDiamond({ x, y, width, height, fill, stroke }) {
  if (![x, y, width, height].every(Number.isFinite)) return null;
  return <polygon points={`${x},${y + height / 2} ${x + width / 2},${y} ${x + width},${y + height / 2} ${x + width / 2},${y + height}`} fill={fill} stroke={stroke} />;
}

// Opt-in bar marker (`series[].markerKey`): a tick across each bar at the row's
// marker value (e.g. a printed median inside a range bar), with its value printed
// next to it. Position is interpolated within the bar's own value span, so plain
// and range ([low, high]) bars both work. Bars without a finite marker are unchanged.
function markedBarShape(seriesKey, markerKey, horizontalBars) {
  return function MarkedBar(props) {
    const { x, y, width, height, payload } = props;
    const marker = Number(payload?.[markerKey]);
    const raw = payload?.[seriesKey];
    const [low, high] = Array.isArray(raw) ? raw.map(Number) : [0, Number(raw)];
    const bar = <Rectangle {...props} />;
    if (![x, y, width, height, marker, low, high].every(Number.isFinite) || high === low) return bar;
    const share = (marker - low) / (high - low);
    const label = marker.toLocaleString('de-DE');
    const ink = 'var(--color-text-primary)';
    if (horizontalBars) {
      const mx = x + share * width;
      return <g>{bar}<line x1={mx} x2={mx} y1={y - 2} y2={y + height + 2} stroke={ink} strokeWidth={3} /><text x={mx} y={y - 5} textAnchor="middle" fill={ink} fontSize={12}>{label}</text></g>;
    }
    const my = y + height - share * height;
    return <g>{bar}<line x1={x - 2} x2={x + width + 2} y1={my} y2={my} stroke={ink} strokeWidth={3} /><text x={x + width + 5} y={my} dominantBaseline="central" fill={ink} fontSize={12}>{label}</text></g>;
  };
}

// Spread crowded pie labels in two columns while preserving the original slices.
function spreadPieLabels(props, data, valueKey) {
  const values = data.map(row => Math.max(0, Number(row[valueKey]) || 0));
  const before = values.slice(0, props.index).reduce((a, b) => a + b, 0);
  const degreesPerUnit = values[props.index] ? (props.endAngle - props.startAngle) / values[props.index] : 0;
  const start = props.startAngle - before * degreesPerUnit;
  let sum = 0;
  const labels = values.map((value, index) => {
    const angle = (start + (sum + value / 2) * degreesPerUnit) * Math.PI / 180;
    sum += value;
    const right = Math.cos(angle) >= 0;
    return { index, right, x: props.cx + (right ? 1 : -1) * (props.outerRadius + 28),
      y: props.cy - Math.sin(angle) * (props.outerRadius + 20),
      edgeX: props.cx + Math.cos(angle) * props.outerRadius,
      edgeY: props.cy - Math.sin(angle) * props.outerRadius };
  });
  for (const right of [false, true]) {
    const side = labels.filter(label => label.right === right).sort((a, b) => a.y - b.y);
    const top = props.cy - props.outerRadius - 16, bottom = props.cy + props.outerRadius + 16;
    side.forEach((label, index) => { label.y = Math.max(label.y, index ? side[index - 1].y + 18 : top); });
    for (let i = side.length - 1; i >= 0; i--) side[i].y = Math.min(side[i].y, i === side.length - 1 ? bottom : side[i + 1].y - 18);
  }
  return labels[props.index];
}

function axisProps(label, key) {
  return {
    stroke: AXIS,
    tick: { fill: 'var(--color-text-muted)', fontSize: 12 },
    label: label ? { value: label, position: key === 'x' ? 'insideBottom' : 'insideLeft', offset: key === 'x' ? -4 : 10, fill: 'var(--color-text-muted)', fontSize: 12, angle: key === 'y' ? -90 : 0 } : undefined,
  };
}

// Legend below the plot: keep clear of an x-axis label and use neutral text so
// series colours never carry small text on their own (contrast).
function legendProps(xLabel, orderedSeries) {
  return {
    wrapperStyle: { fontSize: 12, paddingTop: xLabel ? 18 : 0 },
    formatter: value => <span style={{ color: 'var(--color-text-secondary)' }}>{value}</span>,
    ...(orderedSeries ? { itemSorter: item => orderedSeries.findIndex(series => series.key === item.dataKey) } : {}),
  };
}

const tooltipStyle = {
  contentStyle: { background: 'var(--color-bg-card)', border: '1px solid var(--color-border)', borderRadius: 10, fontSize: 12, color: 'var(--color-text-primary)' },
  labelStyle: { color: 'var(--color-text-primary)' },
};

// `referenceLines` = [{ x | y | segment, label, position, labelPosition, color, dashed }].
// `position` places a line on a category axis at the band 'start' | 'middle' | 'end'
// (e.g. a class boundary between two histogram bars).
function renderReferenceLines(lines) {
  return lines.map((l, i) => {
    const color = l.color ?? 'var(--color-text-primary)';
    return (
      <ReferenceLine
        key={`ref-${i}`}
        x={l.x}
        y={l.y}
        segment={l.segment}
        yAxisId={l.yAxisId ?? 0}
        position={l.position}
        stroke={color}
        strokeWidth={l.strokeWidth ?? 2}
        strokeDasharray={l.dashed === false ? undefined : '6 4'}
        ifOverflow="extendDomain"
        label={l.label ? { value: l.label, position: l.labelPosition ?? 'insideTopRight', fontSize: 12, fill: 'var(--color-text-primary)' } : undefined}
      />
    );
  });
}

export default function DataChartImpl({
  type = 'line', data = [], series = [], xKey = 'x', yKey = 'y',
  xLabel, yLabel, height = 320, markers = [], xDomain, yDomain,
  referenceLines = [], xTicks, yTicks, stacked = false, barCategoryGap, tooltip = true,
  xType = 'category', showGrid = true,
  layout = 'horizontal', valueLabels = false, categoryWidth = 180, curve = 'linear', yAxisWidth,
  preserveSeriesOrder = false,
  rightYAxis, pieLabelKey, pieLabelLayout,
  sizeKey, sizeRange, sizeDomain,
  intervalDiamonds = [],
}) {
  // Recharts enter-animations are JS-driven, so the global CSS reduced-motion
  // rule does not reach them — gate them explicitly.
  const animate = !(typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches);
  const common = showGrid && <CartesianGrid stroke={GRID} strokeDasharray="3 3" />;
  // Symbolic ticks also support numeric line axes, without exposing the internal
  // coordinates reconstructed from a source figure. Existing charts stay categorical.
  const tickProps = xTicks
    ? { ticks: xTicks.map(t => t.value), tickFormatter: v => xTicks.find(t => t.value === v)?.label ?? v, allowDecimals: true, interval: 0 }
    : {};
  const yTickProps = yTicks
    ? { ticks: yTicks.map(t => t.value), tickFormatter: v => yTicks.find(t => t.value === v)?.label ?? v, allowDecimals: true, interval: 0 }
    : {};

  if (type === 'pie') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <PieChart margin={{ top: 24, right: 32, bottom: 12, left: 32 }}>
          <Pie data={data} dataKey={yKey} nameKey={xKey} outerRadius="65%" isAnimationActive={animate}
            labelLine={pieLabelLayout === 'spread' ? false : { stroke: AXIS }}
            label={props => {
              const label = pieLabelLayout === 'spread' ? spreadPieLabels(props, data, yKey) : null;
              return label ? <g><polyline points={`${label.edgeX},${label.edgeY} ${label.x + (label.right ? -8 : 8)},${label.y}`} fill="none" stroke={AXIS} /><text x={label.x} y={label.y} textAnchor={label.right ? 'start' : 'end'} dominantBaseline="central" fill="var(--color-text-primary)" fontSize={12}>{props.payload[xKey]}: {props.payload[pieLabelKey ?? yKey]}</text></g>
                : <text x={props.x} y={props.y} textAnchor={props.textAnchor} dominantBaseline="central" fill="var(--color-text-primary)" fontSize={12}>{props.payload[pieLabelKey ?? yKey]}</text>;
            }}>
            {data.map((row, i) => <Cell key={row[xKey] ?? i} fill={row.color ?? PALETTE[i % PALETTE.length]} stroke="var(--color-bg-card)" />)}
          </Pie>
          {tooltip && <Tooltip {...tooltipStyle} />}
          <Legend {...legendProps()} itemSorter={item => data.findIndex(row => row[xKey] === item.value)}
            formatter={value => <span style={{ color: 'var(--color-text-secondary)' }}>{value} · {data.find(row => row[xKey] === value)?.[pieLabelKey ?? yKey]}</span>} />
        </PieChart>
      </ResponsiveContainer>
    );
  }

  if (type === 'scatter') {
    const groups = series.length > 0 ? series : [{ key: yKey, name: yLabel ?? 'Serie', color: PALETTE[0] }];
    return (
      <ResponsiveContainer width="100%" height={height}>
        <ScatterChart margin={{ top: 16, right: 24, bottom: 24, left: 12 }}>
          {common}
          <XAxis type="number" dataKey={xKey} domain={xDomain} {...tickProps} {...axisProps(xLabel, 'x')} />
          <YAxis type="number" dataKey={yKey} domain={yDomain} width={yAxisWidth} {...yTickProps} {...axisProps(yLabel, 'y')} />
          {sizeKey && <ZAxis dataKey={sizeKey} range={sizeRange ?? [16, 100]} domain={sizeDomain} />}
          {tooltip && <Tooltip {...tooltipStyle} cursor={{ strokeDasharray: '3 3' }} />}
          {groups.length > 1 && <Legend {...legendProps(xLabel, preserveSeriesOrder ? groups : undefined)} />}
          {/* Recharts sizes symbols by area; radius is an opt-in for dense plots. */}
          {groups.map((s, i) => (
            <Scatter key={s.key ?? i} name={s.name} data={s.data ?? data} fill={s.color ?? PALETTE[i % PALETTE.length]} line={s.line ? { stroke: s.color ?? PALETTE[i % PALETTE.length] } : false} shape={Number.isFinite(s.pointRadius) && s.pointRadius > 0 ? { type: s.pointShape ?? 'circle', size: Math.PI * s.pointRadius ** 2 } : s.pointShape} isAnimationActive={animate} />
          ))}
          {renderReferenceLines(referenceLines)}
          {intervalDiamonds.map((d, i) => <ReferenceArea key={`diamond-${i}`} x1={d.low} x2={d.high} y1={d.y - (d.halfHeight ?? 0.4)} y2={d.y + (d.halfHeight ?? 0.4)} fill={d.color ?? PALETTE[0]} stroke={d.color ?? PALETTE[0]} shape={IntervalDiamond} />)}
          {markers.map((m, i) => (
            <ReferenceDot key={i} x={m.x} y={m.y} r={5} fill={m.color ?? 'var(--color-error)'} stroke="var(--color-bg-card)" strokeWidth={2} label={{ value: m.label, position: 'top', fontSize: 12, fill: 'var(--color-text-primary)' }} />
          ))}
        </ScatterChart>
      </ResponsiveContainer>
    );
  }

  if (type === 'radar') {
    return (
      <ResponsiveContainer width="100%" height={height}>
        <RadarChart data={data} outerRadius="65%" startAngle={90} endAngle={-270}>
          <PolarGrid stroke={GRID} />
          <PolarAngleAxis dataKey={xKey} tick={{ fill: 'var(--color-text-primary)', fontSize: 12 }} />
          <PolarRadiusAxis domain={yDomain} ticks={yTicks?.map(t => t.value)} tickFormatter={v => yTicks?.find(t => t.value === v)?.label ?? v} tick={{ fill: 'var(--color-text-muted)', fontSize: 12 }} />
          {series.map((s, i) => <Radar key={s.key} dataKey={s.key} name={s.name} stroke={s.color ?? PALETTE[i % PALETTE.length]} fill={s.color ?? PALETTE[i % PALETTE.length]} fillOpacity={series.length === 1 ? 0.18 : 0.04} dot isAnimationActive={animate} />)}
          {tooltip && <Tooltip {...tooltipStyle} />}
          <Legend {...legendProps(undefined, preserveSeriesOrder ? series : undefined)} />
        </RadarChart>
      </ResponsiveContainer>
    );
  }

  const horizontalBars = type === 'bar' && layout === 'vertical';
  const Chart = type === 'composed' ? ComposedChart : type === 'bar' ? BarChart : type === 'area' ? AreaChart : LineChart;
  return (
    <ResponsiveContainer width="100%" height={height}>
      <Chart data={data} layout={horizontalBars ? 'vertical' : 'horizontal'} margin={{ top: valueLabels ? 24 : 16, right: valueLabels ? 52 : 24, bottom: 24, left: 12 }} {...(barCategoryGap !== undefined ? { barCategoryGap } : {})}>
        {common}
        <XAxis type={horizontalBars ? 'number' : xType} dataKey={horizontalBars ? undefined : xKey} domain={xDomain} {...tickProps} {...axisProps(xLabel, 'x')} />
        <YAxis type={horizontalBars ? 'category' : 'number'} dataKey={horizontalBars ? xKey : undefined} width={horizontalBars ? categoryWidth : yAxisWidth} interval={horizontalBars ? 0 : undefined} domain={yDomain} {...yTickProps} {...axisProps(yLabel, 'y')} />
        {rightYAxis && <YAxis yAxisId="right" orientation="right" type="number" domain={rightYAxis.domain} width={rightYAxis.width ?? 60}
          {...(rightYAxis.ticks ? { ticks: rightYAxis.ticks.map(t => t.value), tickFormatter: v => rightYAxis.ticks.find(t => t.value === v)?.label ?? v, interval: 0 } : {})}
          {...axisProps(rightYAxis.label, 'y')} />}
        {tooltip && <Tooltip {...tooltipStyle} cursor={{ fill: 'var(--color-accent-subtle)' }} />}
        {series.length > 1 && <Legend {...legendProps(xLabel, preserveSeriesOrder ? series : undefined)} />}
        {series.map((s, i) => {
          const color = s.color ?? PALETTE[i % PALETTE.length];
          const seriesType = type === 'composed' ? s.type ?? 'line' : type;
          const labels = (s.valueLabels ?? valueLabels) && <LabelList dataKey={s.labelKey ?? s.key} position={s.labelPosition ?? (horizontalBars ? 'right' : 'top')} fill="var(--color-text-primary)" fontSize={12} formatter={value => typeof value === 'number' ? value.toLocaleString('de-DE') : value} />;
          if (seriesType === 'bar') return <Bar key={s.key} yAxisId={s.yAxisId ?? 0} dataKey={s.key} name={s.name} fill={color} stackId={stacked ? 'stack' : undefined} radius={stacked ? 0 : horizontalBars ? [0, 4, 4, 0] : [4, 4, 0, 0]} isAnimationActive={animate} {...(s.markerKey ? { shape: markedBarShape(s.key, s.markerKey, horizontalBars) } : {})}>{labels}</Bar>;
          if (seriesType === 'area') return <Area key={s.key} yAxisId={s.yAxisId ?? 0} stackId={stacked ? 'stack' : undefined} type={curve} dataKey={s.key} name={s.name} stroke={color} fill={color} fillOpacity={0.18} strokeWidth={2} isAnimationActive={animate}>{labels}</Area>;
          return <Line key={s.key} yAxisId={s.yAxisId ?? 0} type={curve} dataKey={s.key} name={s.name} stroke={color} strokeWidth={2} dot={s.dot ?? false} isAnimationActive={animate}>{labels}</Line>;
        })}
        {renderReferenceLines(referenceLines)}
      </Chart>
    </ResponsiveContainer>
  );
}
