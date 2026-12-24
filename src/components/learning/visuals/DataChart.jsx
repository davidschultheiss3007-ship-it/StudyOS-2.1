import { ReadingWindow } from './ReadingWindow.jsx';
import { lazy } from 'react';
import { VisualFrame } from './VisualFrame.jsx';

const DataChartImpl = lazy(() => import('./DataChartImpl.jsx'));

// Public palette component. Keeps recharts out of the initial bundle.
export function DataChart({ title, source, height = 320, minWidth, ...props }) {
  return (
    <VisualFrame title={title} source={source} height={height}>
      {minWidth ? <ReadingWindow className="overflow-x-auto" role="region" aria-label={title ?? 'Diagramm'} tabIndex={0}><div style={{ minWidth }}><DataChartImpl height={height} {...props} /></div></ReadingWindow> : <DataChartImpl height={height} {...props} />}
    </VisualFrame>
  );
}

export default DataChart;
