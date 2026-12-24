import { R, Liste } from './kit.jsx';
import './seminar.css';

const teamLinks = ['koordination', 'planung', 'berichtswesen', 'kennzahlen'];

export function Arbeitsdaten({ layout, caption, columns, rows, highlight }) {
  const [head, ...fields] = columns;
  return (
    <figure className="v2-ml2 v2-ml2-daten" data-layout={layout}>
      <figcaption>{caption}</figcaption>
      {layout === 'kalender' ? (
        <div className="v2-ml2-kalender">
          {fields.map(col => <section key={col.key}>
            <h5>{col.label}</h5>
            <dl>{rows.map(row => <div key={row[head.key]}><dt>{row[head.key]}</dt><dd>{row[col.key]}</dd></div>)}</dl>
          </section>)}
        </div>
      ) : (
        <div className="v2-ml2-register">
          {rows.map((row, i) => <section key={i} data-focus={highlight?.(row) || undefined}>
            <h5>
              <small>{head.label}</small>
              {layout === 'teams'
                ? <a href={'#ml-ta-' + teamLinks[i]}>{row[head.key]} ↘</a>
                : <R>{row[head.key]}</R>}
            </h5>
            <dl>{fields.map(col => <div key={col.key}>
              <dt>{col.label}</dt>
              <dd><R>{row[col.key]}</R></dd>
            </div>)}</dl>
          </section>)}
        </div>
      )}
    </figure>
  );
}

export function Massstab({ items }) {
  return <dl className="v2-ml2 v2-ml2-massstab">{items.map(({ value, label }) => (
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>
  ))}</dl>;
}

export function Gegenueber({ items, variant }) {
  return (
    <div className="v2-ml2 v2-ml2-position" data-variant={variant}>
      {items.map(({ tag, title, points }) => (
        <section key={title}>
          <div>{tag}</div><h5>{title}</h5>
          <Liste items={points} />
        </section>
      ))}
    </div>
  );
}

export function Ablauf({ events, variant }) {
  return (
    <ol className="v2-ml2 v2-ml2-etappen" data-variant={variant}>
      {events.map(({ label, title, text }, i) => (
        <li key={i}><span>{label}</span><div><h5>{title}</h5><R>{text}</R></div></li>
      ))}
    </ol>
  );
}

export function These({ term, source, children }) {
  return (
    <section className="v2-ml2 v2-ml2-these">
      <h5>{term}</h5>
      <div>{children}{source && <small>{source}</small>}</div>
    </section>
  );
}

export function Spalten({ variant, children }) {
  return <div className="v2-ml2 v2-ml2-spalten" data-variant={variant}>{children}</div>;
}

export function Lesestueck({ title, children, tone, exam }) {
  return (
    <section className="v2-ml2 v2-ml2-lesestueck" data-tone={tone}>
      <h5>{exam && <small>Prüfungsfokus</small>}{title}</h5>
      {children}
    </section>
  );
}

export function Firmenblatt({ name, url, rows, foot, frage }) {
  return (
    <article className="v2-ml2 v2-ml2-firma">
      <header><h4>{name}</h4>
        <a href={url} target="_blank" rel="noreferrer">{url}</a>
        <p>{frage}</p>
      </header>
      <dl>{rows.map(([key, value]) => <div key={key}><dt>{key}</dt><dd>{value}</dd></div>)}</dl>
      <footer>{foot}</footer>
    </article>
  );
}

export function Auftrag({ nr, title, read, status, statusTone, children }) {
  return (
    <div className="v2-ml2 v2-ml2-auftrag">
      <h4><b>{nr}</b>{title}</h4>
      <div><p>{read}</p><aside data-gap={statusTone === 'gap'}><strong>{statusTone === 'gap' ? 'Quellenlücke' : 'Quelle im Modul'}</strong> {status}</aside>{children}</div>
    </div>
  );
}

export function Werkgruppe({ title, start, end, children }) {
  return (
    <section className="v2-ml2 v2-ml2-werkgruppe">
      <header>
        <small>{start === end ? 'Frage ' + start : 'Fragen ' + start + '–' + end}</small>
        <h5>{title}</h5>
        <label><input type="checkbox" /> Besprochen</label>
      </header>
      <div>{children}</div>
    </section>
  );
}
