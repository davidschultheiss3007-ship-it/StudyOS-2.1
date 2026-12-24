import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';
import { R } from './kit.jsx';
import './plan.css';

const ziele = [
  ['Qualität der Reparatur', 40, [['Dauerhaftigkeit der Reparatur',75],['Äußerliche Qualität der Verarbeitung',25]]],
  ['Zeitliche Dauer der Reparatur',15],
  ['Vermeidung von Kundenirritation',25,[['Einheitliches Auftreten gegenüber Kunden',60],['Gesicherter Informationsfluss',40]]],
  ['Koordinationsbedarf',10],
  ['Personalwirtschaftliche Aspekte',10],
];

export function Zielkatalog() {
  return (
    <figure className="v2-ml2 v2-ml2-ziele">
      <figcaption>Abb. 11-24 · Zielkatalog: Stufengewicht / Gewicht am Gesamtziel</figcaption>
      <h5>Zieloptimale Durchführung der Reparatur des Kaffeevollautomaten · 100 %</h5>
      <div className="v2-ml2-zielband" aria-hidden="true">{ziele.map(([name, weight]) =>
        <span key={name} style={{width: weight + '%'}}>{weight}</span>)}</div>
      {ziele.map(([name, weight, parts]) => (
        <section key={name}>
          <div><h5>{name}</h5><b>{weight} % / {weight} %</b></div>
          {parts && <ul>{parts.map(([part,pct]) => (
            <li key={part}><strong>{part}</strong>
              <span>{pct} % von {weight} % = <b>{weight * pct / 100} %</b></span>
              <i style={{width: pct + '%'}} />
            </li>
          ))}</ul>}
        </section>
      ))}
      <p>PDF-Seite 30 · Buch S. 329. Der Balken oben zeigt die Anteile am Gesamtziel, die Linien bei den Unterzielen die Anteile am jeweiligen Oberziel.</p>
    </figure>
  );
}

export function Entscheidungsblatt({ caption, columns, rows, ergebnis, matrix, rang, label }) {
  const values = rows[rows.length-1];
  const [first, ...fields] = columns;
  return (
    <figure className="v2-ml2 v2-ml2-plan" data-matrix={matrix || undefined}>
      <figcaption>{label && <b>{label}</b>}{caption}</figcaption>
      {ergebnis && <div className="v2-ml2-resultat">
        <span>{values[first.key]}</span>
        {fields.map(col => values[col.key] && <strong key={col.key}><small>{col.label}</small>{values[col.key]}</strong>)}
      </div>}
      <ReadingWindow className="overflow-x-auto">
        <table>
          <thead><tr>{columns.map(c => <th key={c.key} scope="col">{c.label}</th>)}</tr></thead>
          <tbody>{rows.map((r,i) => (
            <tr key={i} data-total={(ergebnis && i === rows.length-1) || undefined}>
              <th scope="row"><R>{r[first.key]}</R></th>
              {fields.map(col => <td key={col.key} data-rang={rang && col.key === 'r' || undefined}><R>{r[col.key]}</R></td>)}
            </tr>
          ))}</tbody>
        </table>
      </ReadingWindow>
    </figure>
  );
}

export function Rechenweg({ input, output, children, parallel }) {
  return (
    <div className="v2-ml2 v2-ml2-weg" data-parallel={parallel || undefined}>
      <h5><span>{input}</span><b>→</b>{output}</h5>
      <div>{children}</div>
    </div>
  );
}

export function Budgetmodell({ achsen, title }) {
  return <figure className="v2-ml2 v2-ml2-budget">
    <figcaption>{title}</figcaption>
    <div>{achsen.map(([head, ...steps], i) => <section key={head}>
      <h5>{i ? '→ ' : ''}{head}</h5>
      <ol>{steps.map(step => <li key={step}>{step}</li>)}</ol>
      {i === 1 && <strong>↺ Prozess wiederholen</strong>}
    </section>)}</div>
  </figure>;
}
