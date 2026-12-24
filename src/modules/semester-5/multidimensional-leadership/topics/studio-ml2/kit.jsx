import './kit.css';

/* Kleine Satzbausteine der Kapitel 09–16. Die Kompositionen selbst liegen je Kapitel in kNN.jsx. */

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;

/* Zeichenketten aus den MDX-Daten mit **fett**, *kursiv* und `code`. */
export function R({ children }) {
  if (typeof children !== 'string') return children ?? null;
  return children.split(TOKEN).map((part, i) => {
    if (part.startsWith('**') && part.length > 4) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith('`') && part.length > 2) return <code key={i} className="v2-ml2-code">{part.slice(1, -1)}</code>;
    if (part.startsWith('*') && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return part;
  });
}

/* Randnotiz: Überschrift links, Aussage rechts, nur durch Linien gehalten. */
export function Notiz({ title, ton = 'info', children }) {
  return (
    <aside className="v2-ml2 v2-ml2-notiz" data-ton={ton}>
      <p className="v2-ml2-notiz__t">{title}</p>
      <div className="v2-ml2-notiz__b">{children}</div>
    </aside>
  );
}

/* Trägt fertige MDX-Bausteine in einem benannten Raster (Formeln, Originalfiguren). */
export function Feld({ as: Tag = 'div', name, children, ...rest }) {
  return <Tag className={`v2-ml2 v2-ml2-${name}`} {...rest}>{children}</Tag>;
}

export function Liste({ items, className = '' }) {
  return <ul className={`v2-ml2-liste ${className}`}>{items.map((x, i) => <li key={i}><R>{x}</R></li>)}</ul>;
}
