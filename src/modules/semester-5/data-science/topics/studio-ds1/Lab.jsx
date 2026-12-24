// Gemeinsame Bausteine der Kapitel 01–05 und 08: R-Code, Ausgabe und die
// Verbindung beider zu einem Arbeitsgang.
import './studio.css';

const TOKENS = /("[^"]*"|%>%|<-|~|\||#.*$)/g;

function codeLine(line) {
  return line.split(TOKENS).map((part, i) => {
    if (part.startsWith('#')) return <span key={i} className="v2-ds1-c-note">{part}</span>;
    if (/^(%>%|<-|~|\|)$/.test(part)) return <span key={i} className="v2-ds1-c-op">{part}</span>;
    if (part.startsWith('"')) return <span key={i} className="v2-ds1-c-str">{part}</span>;
    return part;
  });
}

/** R-Code. Kommentare treten zurück, Formelzeichen und Pipe treten hervor. */
export function R({ code, label = 'R-Code' }) {
  const lines = code.replace(/^\n|\n\s*$/g, '').split('\n');
  return (
    <pre className="v2-ds1-code" tabIndex={0} aria-label={label}>
      <code>{lines.map((line, i) => <span key={i}>{codeLine(line)}{i < lines.length - 1 ? '\n' : ''}</span>)}</code>
    </pre>
  );
}

/** R-Ausgabe im Originalformat, Spalten bleiben ausgerichtet. */
export function Out({ text, label = 'R-Ausgabe' }) {
  return <pre className="v2-ds1-out" tabIndex={0} aria-label={label}><code>{text.replace(/^\n|\n\s*$/g, '')}</code></pre>;
}

/** Ein Arbeitsgang: links die Eingabe, rechts das, was R daraus macht. */
export function Run({ code, out, children, stacked = false }) {
  return (
    <div className={`v2-ds1-run${stacked ? ' v2-ds1-run--stacked' : ''}`}>
      <div className="v2-ds1-run-in"><R code={code} /></div>
      <div className="v2-ds1-run-out">
        {out && <Out text={out} />}
        {children}
      </div>
    </div>
  );
}
