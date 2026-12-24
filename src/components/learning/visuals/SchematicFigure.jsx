import { ReadingWindow } from './ReadingWindow.jsx';
import { useId } from 'react';

const tones = {
  ink: 'var(--color-text-primary)', muted: 'var(--color-text-muted)',
  accent: 'var(--color-accent)', positive: 'var(--color-success)',
  negative: 'var(--color-error)', warning: 'var(--color-warning)',
  purple: 'var(--color-module-purple)', teal: 'var(--color-module-teal)',
  orange: 'var(--color-module-orange)', surface: 'var(--color-bg-card)',
};
const color = name => tones[name] ?? tones.ink;

// Declarative, non-metric source schematics. Coordinates describe layout only,
// never measured data. Use DataChart for quantitative series and Diagram for
// ordinary node/edge graphs. This renderer supports the remaining technical
// drawings, overlapping regions, multi-axis sketches and annotated geometry.
// elements: {kind:'rect|ellipse|circle|path|line|polyline|polygon|text',
// x,y,width,height,cx,cy,rx,ry,r,x1,y1,x2,y2,d,points,text, tone,fill,
// opacity,dashed,arrowStart,arrowEnd,fontSize,weight,anchor,rotate}.
// Text accepts a newline-separated string; every line remains actual SVG text.
export function SchematicFigure({ title, source, description, width = 900, height = 500, minWidth = width, elements = [] }) {
  const uid = `schema-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const labelId = `${uid}-label`;
  const descId = `${uid}-description`;
  return (
    <figure className="my-2 min-w-0 overflow-hidden rounded-xl border border-border bg-card">
      {title && <figcaption id={labelId} className="border-b border-border px-4 py-2.5 text-sm font-medium text-foreground">{title}</figcaption>}
      <ReadingWindow drawing className="overflow-x-auto p-4" role="region" aria-labelledby={title ? labelId : undefined} aria-label={title ? undefined : 'Schematische Abbildung'} tabIndex={0}>
        <svg viewBox={`0 0 ${width} ${height}`} className="block h-auto w-full" style={{ minWidth }} role="img" aria-labelledby={title ? labelId : undefined} aria-label={title ? undefined : 'Schematische Abbildung'} aria-describedby={description ? descId : undefined}>
          {description && <desc id={descId}>{description}</desc>}
          <defs>
            {Object.keys(tones).map(t => <marker key={t} id={`${uid}-${t}`} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse"><path d="M0 0 L10 5 L0 10 Z" fill={color(t)} /></marker>)}
          </defs>
          {elements.map((el, i) => {
            const stroke = color(el.tone);
            const common = {
              stroke, strokeWidth: el.strokeWidth ?? 1.8,
              fill: el.fill ? color(el.fill === true ? el.tone : el.fill) : 'none',
              fillOpacity: el.opacity ?? (el.fill ? 0.12 : undefined),
              strokeDasharray: el.dashed ? '6 4' : undefined,
              markerStart: el.arrowStart ? `url(#${uid}-${el.tone in tones ? el.tone : 'ink'})` : undefined,
              markerEnd: el.arrowEnd ? `url(#${uid}-${el.tone in tones ? el.tone : 'ink'})` : undefined,
              transform: el.rotate ? `rotate(${el.rotate} ${el.x ?? el.cx ?? 0} ${el.y ?? el.cy ?? 0})` : undefined,
            };
            switch (el.kind) {
              case 'rect': return <rect key={i} {...common} x={el.x} y={el.y} width={el.width} height={el.height} rx={el.rx ?? 4} />;
              case 'ellipse': return <ellipse key={i} {...common} cx={el.cx} cy={el.cy} rx={el.rx} ry={el.ry} />;
              case 'circle': return <circle key={i} {...common} cx={el.cx} cy={el.cy} r={el.r} />;
              case 'line': return <line key={i} {...common} x1={el.x1} y1={el.y1} x2={el.x2} y2={el.y2} />;
              case 'path': return <path key={i} {...common} d={el.d} />;
              case 'polyline': return <polyline key={i} {...common} points={el.points.map(p => p.join(',')).join(' ')} />;
              case 'polygon': return <polygon key={i} {...common} points={el.points.map(p => p.join(',')).join(' ')} />;
              case 'text': return <text key={i} x={el.x} y={el.y} fill={stroke} fontSize={el.fontSize ?? 14} fontWeight={el.weight ?? 400} textAnchor={el.anchor ?? 'start'} transform={common.transform}>{String(el.text).split(/\\n|\n/).map((line, j) => <tspan key={j} x={el.x} dy={j ? (el.fontSize ?? 14) * 1.35 : 0}>{line}</tspan>)}</text>;
              default: return null;
            }
          })}
        </svg>
      </ReadingWindow>
      {description && <p className="px-4 pb-3 text-xs text-muted-foreground">{description}</p>}
      {source && <p className="border-t border-border px-4 py-2 text-xs italic text-muted-foreground">Quelle: {source}</p>}
    </figure>
  );
}
