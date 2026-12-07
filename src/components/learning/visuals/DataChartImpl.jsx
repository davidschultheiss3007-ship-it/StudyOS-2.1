import {
  ResponsiveContainer, LineChart, Line, BarChart, Bar, AreaChart, Area,
  ScatterChart, Scatter, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ReferenceDot, ReferenceLine,
  ComposedChart, RadarChart, Radar, PolarGrid, PolarAngleAxis, PolarRadiusAxis, LabelList,
} from 'recharts';

// Recharts implementation. Loaded lazily via DataChart.jsx so recharts stays
// out of the initial bundle. `series` = [{key,name,color}]; `data` = rows.
const GRID = 'var(--learning-grid-line)';
const AXIS = 'var(--learning-axis-line)';
const PALETTE = ['var(--color-module-blue)', 'var(--color-module-purple)', 'var(--color-module-teal)', 'var(--color-module-orange)', 'var(--color-module-pink)'];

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

  if (type === 'scatter') {
    const groups = series.length > 0 ? series : [{ key: yKey, name: yLabel ?? 'Serie', color: PALETTE[0] }];
    return (
      <ResponsiveContainer width="100%" height={height}>
        <ScatterChart margin={{ top: 16, right: 24, bottom: 24, left: 12 }}>
          {common}
          <XAxis type="number" dataKey={xKey} domain={xDomain} {...tickProps} {...axisProps(xLabel, 'x')} />
          <YAxis type="number" dataKey={yKey} domain={yDomain} width={yAxisWidth} {...yTickProps} {...axisProps(yLabel, 'y')} />
          {tooltip && <Tooltip {...tooltipStyle} cursor={{ strokeDasharray: '3 3' }} />}
          {groups.length > 1 && <Legend {...legendProps(xLabel, preserveSeriesOrder ? groups : undefined)} />}
          {groups.map((s, i) => (
            <Scatter key={s.key ?? i} name={s.name} data={s.data ?? data} fill={s.color ?? PALETTE[i % PALETTE.length]} line={s.line ? { stroke: s.color ?? PALETTE[i % PALETTE.length] } : false} isAnimationActive={animate} />
          ))}
          {renderReferenceLines(referenceLines)}
          {markers.map((m, i) => (
            <ReferenceDot key={i} x={m.x} y={m.y} r={5} fill={m.color ?? 'var(--color-error)'} stroke="var(--color-bg-card)" strokeWidth={2} label={{ value: m.label, position: 'top', fontSize: 11, fill: 'var(--color-text-primary)' }} />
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
        {tooltip && <Tooltip {...tooltipStyle} cursor={{ fill: 'var(--color-accent-subtle)' }} />}
        {series.length > 1 && <Legend {...legendProps(xLabel, preserveSeriesOrder ? series : undefined)} />}
        {series.map((s, i) => {
          const color = s.color ?? PALETTE[i % PALETTE.length];
          const seriesType = type === 'composed' ? s.type ?? 'line' : type;
          const labels = (s.valueLabels ?? valueLabels) && <LabelList dataKey={s.key} position={s.labelPosition ?? (horizontalBars ? 'right' : 'top')} fill="var(--color-text-primary)" fontSize={12} formatter={value => typeof value === 'number' ? value.toLocaleString('de-DE') : value} />;
          if (seriesType === 'bar') return <Bar key={s.key} dataKey={s.key} name={s.name} fill={color} stackId={stacked ? 'stack' : undefined} radius={stacked ? 0 : horizontalBars ? [0, 4, 4, 0] : [4, 4, 0, 0]} isAnimationActive={animate}>{labels}</Bar>;
          if (seriesType === 'area') return <Area key={s.key} type={curve} dataKey={s.key} name={s.name} stroke={color} fill={color} fillOpacity={0.18} strokeWidth={2} isAnimationActive={animate}>{labels}</Area>;
          return <Line key={s.key} type={curve} dataKey={s.key} name={s.name} stroke={color} strokeWidth={2} dot={s.dot ?? false} isAnimationActive={animate}>{labels}</Line>;
        })}
        {renderReferenceLines(referenceLines)}
      </Chart>
    </ResponsiveContainer>
  );
}
