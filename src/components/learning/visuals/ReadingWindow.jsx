import { useEffect, useRef, useState } from 'react';
import { ArrowLeftRight, Minimize2, Maximize2 } from 'lucide-react';

// Retain the source scale for details. Keep an optional whole-figure view
// available even after the drawing has been fitted to the reading column.
export function ReadingWindow({ children, drawing = false, ...props }) {
  const box = useRef(null);
  const [wide, setWide] = useState(false);
  const [preference, setPreference] = useState(null);
  const [overview, setOverview] = useState(false);
  const fit = preference ?? overview;
  useEffect(() => {
    const node = box.current;
    if (!node.closest('.s5-reader')) return;
    const measure = () => {
      const content = drawing ? node.firstElementChild : null;
      const svg = content?.matches('svg') ? content : content?.querySelector('svg');
      const scale = svg?.viewBox?.baseVal?.width;
      if (scale && content.style.minWidth.endsWith('px')) {
        const styles = getComputedStyle(node);
        const available = node.clientWidth - parseFloat(styles.paddingLeft) - parseFloat(styles.paddingRight);
        const original = parseFloat(content.style.minWidth);
        setWide(original > available + 2);
        setOverview(original > available + 2 && available >= scale * (content === svg ? 0.75 : 0.66));
      } else if (!fit) {
        setWide(node.scrollWidth > node.clientWidth + 2);
      }
    };
    const observer = new ResizeObserver(measure);
    observer.observe(node);
    if (node.firstElementChild) observer.observe(node.firstElementChild);
    return () => observer.disconnect();
  }, [fit, drawing]);

  return <>
    {wide && <div className="flex flex-wrap items-center justify-between gap-2 px-3 pt-2 text-xs text-muted-foreground print:hidden">
      {!fit && <span className="inline-flex items-center gap-1"><ArrowLeftRight size={14} aria-hidden="true" /> Seitlich scrollen</span>}
      {drawing && <button type="button" className="inline-flex items-center gap-1 rounded-lg bg-muted px-3 py-2 font-medium text-foreground"
        onClick={() => setPreference(!fit)} aria-pressed={fit}>
        {fit ? <Maximize2 size={14} aria-hidden="true" /> : <Minimize2 size={14} aria-hidden="true" />}
        {fit ? 'Details vergrößern' : 'Ganze Grafik'}
      </button>}
    </div>}
    <div ref={box} {...props} tabIndex={wide && !fit ? 0 : props.tabIndex} data-fit={fit || undefined}>
      {children}
    </div>
  </>;
}
// Keep axis labels at their authored scale when the reading column is narrow.
export function ReadingGraphic({ viewBox, style, ...props }) {
  const width = Number(viewBox.split(/\s+/)[2]);
  return (
    <ReadingWindow drawing className="min-w-0 overflow-x-auto">
      <svg {...props} viewBox={viewBox} style={{ minWidth: width, ...style }} />
    </ReadingWindow>
  );
}
