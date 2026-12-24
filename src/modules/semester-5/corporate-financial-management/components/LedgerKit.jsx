// Grundbausteine der „Ledger“-Abbildungen im Modul Corporate Financial Management.
// Herkunftsmarken trennen Quellwerte, Herleitungen und eigene Illustrationen.
import { useId, useMemo } from 'react';
import katex from 'katex';
import './cfm-ledger.css';

const TAGS = { quelle: 'Quellwerte', herleitung: 'Herleitung', illustration: 'Eigene Illustration', interaktiv: 'Interaktiv' };

export function Tex({ expr, display = false }) {
  const html = useMemo(() => katex.renderToString(expr.replace(/(\d),(?=\d)/g, '$1{,}'), { displayMode: display, throwOnError: false, output: 'html' }), [expr, display]);
  return <span dangerouslySetInnerHTML={{ __html: html }} />;
}

export function LedgerFigure({ kicker, title, tags = ['quelle'], lead, summary, source, children, id }) {
  const autoId = useId();
  const titleId = `${id ?? autoId}-t`;
  return (
    <figure className="cfl-fig" aria-labelledby={titleId} data-s5={id ?? title}>
      <div className="cfl-fig__head">
        <div>
          {kicker && <p className="cfl-fig__kicker">{kicker}</p>}
          <h3 className="cfl-fig__title" id={titleId}>{title}</h3>
        </div>
        <div className="cfl-fig__tags">{tags.map((t) => <span key={t} className={`cfl-tag cfl-tag--${t}`}>{TAGS[t]}</span>)}</div>
        {lead && <p className="cfl-fig__lead">{lead}</p>}
      </div>
      <div className="cfl-fig__body">{children}</div>
      {(summary || source) && (
        <figcaption className="cfl-fig__foot">
          {summary && <span><b>Kurz gesagt:</b> {summary}</span>}
          {source && <span>{source}</span>}
        </figcaption>
      )}
    </figure>
  );
}

export function Segmented({ label, options, value, onChange }) {
  return (
    <div role="group" aria-label={label} style={{ display: 'inline-flex', alignItems: 'center', flexWrap: 'wrap' }}>
      {label && <span className="cfl-controls__label">{label}</span>}
      <div className="cfl-seg">
        {options.map((o) => (
          <button key={String(o.value)} type="button" aria-pressed={o.value === value} onClick={() => onChange(o.value)}>{o.label}</button>
        ))}
      </div>
    </div>
  );
}

export function Kpis({ items }) {
  return (
    <dl className="cfl-kpis">
      {items.map((it) => (
        <div key={it.label} className={it.key ? 'is-key' : undefined}><dt>{it.label}</dt><dd>{it.value}</dd></div>
      ))}
    </dl>
  );
}

/**
 * Rechenblatt. rows: [{op?, label, how? (TeX), value, printed?, kind?: 'total'|'minus'}]
 * columns: Überschriften für Bezeichnung, Rechnung, Betrag.
 */
export function Sheet({ rows, columns = ['Position', 'Rechnung', 'Betrag'], caption }) {
  return (
    <div className="cfl-sheet-wrap">
      <table className="cfl-sheet">
        {caption && <caption className="sr-only">{caption}</caption>}
        <thead>
          <tr><th aria-hidden="true" /><th>{columns[0]}</th><th>{columns[1]}</th><th style={{ textAlign: 'right' }}>{columns[2]}</th></tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i} className={r.kind ? `is-${r.kind}` : undefined}>
              <td className="cfl-op">{r.op ?? ''}</td>
              <td>{r.label}</td>
              <td className="cfl-how">{r.how ? <Tex expr={r.how} /> : null}</td>
              <td className="cfl-num">{r.value}{r.printed && <span className="cfl-printed">{r.printed}</span>}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Chain({ items }) {
  return (
    <div className="cfl-chain">
      {items.map((it, i) => (it.op
        ? <span key={i} className="cfl-chain__op" aria-hidden="true">{it.op}</span>
        : <div key={i} className={`cfl-chain__item${it.key ? ' is-key' : ''}`}><small>{it.label}</small><b>{it.value}</b>{it.note && <small>{it.note}</small>}</div>))}
    </div>
  );
}
