// Grundbausteine der „Labor“-Abbildungen im Modul Data Science.
// Jede Abbildung trägt eine Herkunftsmarke (Quelle, Herleitung, Illustration,
// Interaktiv), damit rekonstruierte Quellwerte von eigenen Herleitungen und
// Illustrationen unterscheidbar bleiben.
import { useId, useMemo } from 'react';
import katex from 'katex';
import './ds-lab.css';

const TAGS = {
  quelle: 'Quelle',
  herleitung: 'Herleitung',
  illustration: 'Eigene Illustration',
  interaktiv: 'Interaktiv',
};

export function Tag({ kind = 'quelle', children }) {
  return <span className={`dsl-tag dsl-tag--${kind}`}>{children ?? TAGS[kind]}</span>;
}

/**
 * Rahmen einer Abbildung.
 * tags: Liste der Herkunftsmarken; summary: Textäquivalent (sichtbar im Fuß);
 * source: Quellenverortung.
 */
export function LabFigure({ title, tags = ['quelle'], lead, summary, source, children, id }) {
  const autoId = useId();
  const titleId = `${id ?? autoId}-t`;
  return (
    <figure className="dsl-fig" aria-labelledby={titleId} data-s5={id ?? title}>
      <div className="dsl-fig__head">
        {tags.map((t) => <Tag key={t} kind={t} />)}
        <h3 className="dsl-fig__title" id={titleId}>{title}</h3>
      </div>
      {lead && <p className="dsl-fig__lead">{lead}</p>}
      <div className="dsl-fig__body">{children}</div>
      {(summary || source) && (
        <figcaption className="dsl-fig__foot">
          {summary && <span><b>Kurz gesagt:</b> {summary}</span>}
          {source && <span>{source}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export function Tex({ expr, display = false }) {
  const html = useMemo(
    // Deutsches Dezimalkomma ohne Zusatzabstand setzen: 0,24 → 0{,}24.
    () => katex.renderToString(expr.replace(/(\d),(?=\d)/g, '$1{,}'), { displayMode: display, throwOnError: false, output: 'html' }),
    [expr, display],
  );
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

/** Rechenweg: steps = [{label, note?, expr?, checks?: [{label, value}]}] */
export function Steps({ steps }) {
  return (
    <ol className="dsl-steps">
      {steps.map((s, i) => (
        <li className="dsl-step" key={i}>
          <div>
            <div className="dsl-step__label">{s.label}</div>
            {s.note && <div className="dsl-step__note">{s.note}</div>}
            {s.expr && <div className="dsl-step__math"><Tex expr={s.expr} display /></div>}
            {s.checks?.length > 0 && (
              <div className="dsl-check">
                {s.checks.map((c) => (
                  <span className="dsl-chip" key={c.label}>{c.label} <b>{c.value}</b></span>
                ))}
              </div>
            )}
          </div>
        </li>
      ))}
    </ol>
  );
}

/**
 * R-Konsole mit nummerierten Markierungen.
 * lines: Array von Strings oder {cmd: string}; Markierungen als [[Text|n]].
 */
export function Console({ title = 'R-Konsole', meta, lines, notes }) {
  const render = (line) => {
    const parts = [];
    const re = /\[\[([^|\]]+)\|(\d+)\]\]/g;
    let last = 0;
    let m;
    while ((m = re.exec(line))) {
      if (m.index > last) parts.push(line.slice(last, m.index));
      parts.push(<mark className="dsl-mark" key={m.index}>{m[1]}<sup>{m[2]}</sup></mark>);
      last = m.index + m[0].length;
    }
    parts.push(line.slice(last));
    return parts;
  };
  return (
    <div>
      <div className="dsl-console" role="group" aria-label={title}>
        <div className="dsl-console__bar"><span>{title}</span>{meta && <span>{meta}</span>}</div>
        <div className="dsl-console__body">
          {lines.map((l, i) => (typeof l === 'string'
            ? <div key={i}>{render(l) }{l === '' ? ' ' : null}</div>
            : <div key={i} className="dsl-console__cmd">{render(l.cmd)}</div>))}
        </div>
      </div>
      {notes?.length > 0 && (
        <ul className="dsl-legend">
          {notes.map((n, i) => (
            <li key={i}><span>{i + 1}</span><span>{n}</span></li>
          ))}
        </ul>
      )}
    </div>
  );
}

/** Segmentierte Auswahl. options: [{value, label}] */
export function Segmented({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} style={{ display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap' }}>
      {label && <span className="dsl-controls__label">{label}</span>}
      <div className="dsl-seg">
        {options.map((o) => (
          <button key={o.value} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>
            {o.label}
          </button>
        ))}
      </div>
    </div>
  );
}

export function Readout({ items }) {
  return (
    <dl className="dsl-readout">
      {items.map((it) => (
        <div key={it.label} className={it.decision ? 'is-decision' : undefined}>
          <dt>{it.label}</dt>
          <dd>{it.value}</dd>
        </div>
      ))}
    </dl>
  );
}
