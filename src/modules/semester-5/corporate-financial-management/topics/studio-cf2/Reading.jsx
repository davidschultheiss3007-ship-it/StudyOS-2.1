import './reading.css';

export function Entry({ term, source, children }) {
  return (
    <div className="cf-entry">
      <div><b>{term}</b>{source && <small>{source}</small>}</div>
      <div>{children}</div>
    </div>
  );
}

export function Record({ title, children }) {
  return <div className="cf-record">{title && <h4>{title}</h4>}{children}</div>;
}

export function Foot({ title, children, type }) {
  return <aside className="cf-foot" data-tone={type}>{title && <strong>{title}</strong>}<div>{children}</div></aside>;
}

export function Scenarios({ items }) {
  return (
    <div className="cf-scenarios">
      {items.map(({ tag, title, subtitle, points, accent }) => (
        <div key={title} data-tone={accent}>
          <div>{tag && <small>{tag}</small>}<h4>{title}</h4>{subtitle && <strong>{subtitle}</strong>}</div>
          <ul>{points.map(point => <li key={point}>{point}</li>)}</ul>
        </div>
      ))}
    </div>
  );
}

export function Figures({ items }) {
  return <dl className="cf-figures">{items.map(({ value, label }) => <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}

export function Milestones({ events }) {
  return (
    <ol className="cf-events">
      {events.map(({ label, title, text }, i) => <li key={i}>
        <strong>{label || String(i+1).padStart(2, '0')}</strong>
        <div><b>{title}</b>{text && <p>{text}</p>}</div>
      </li>)}
    </ol>
  );
}