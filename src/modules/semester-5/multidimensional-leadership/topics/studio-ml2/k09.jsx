import { useId } from 'react';
import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
import { R, Liste } from './kit.jsx';
import './k09.css';

/* 09 · Budgetverfahren, Forecasts, Kontrollanalysen */

export function Beweislast({ term, def, aufgabe }) {
  return (
    <div className="v2-ml2 v2-ml2-beweis">
      <p className="v2-ml2-beweis__def"><b>{term}</b><R>{def}</R></p>
      <p className="v2-ml2-beweis__auf"><R>{aufgabe}</R></p>
    </div>
  );
}

/* Quellfiguren 11-27 und 11-28: aufsteigende Stufen, 1 unten, 9 oben. */
export function Treppe({ title, steps, description, source, randnotiz = {} }) {
  return (
    <figure className="v2-ml2 v2-ml2-treppe">
      <figcaption>{title}</figcaption>
      <ol>
        {steps.map((s, i) => (
          <li key={s} style={{ '--i': i }}>
            <b>{i + 1}</b><span>{s}</span>
            {randnotiz[i + 1] && <small><R>{randnotiz[i + 1]}</R></small>}
          </li>
        ))}
      </ol>
      <p className="v2-ml2-quelle">{description} Quelle: {source}</p>
    </figure>
  );
}

export function Niveaus({ items, schnitt }) {
  return (
    <div className="v2-ml2 v2-ml2-niveaus">
      <ol>{items.map((x, i) => <li key={x.title} style={{ '--n': i + 1 }}><b>{x.title}</b><span>{x.text}</span></li>)}</ol>
      <p><R>{schnitt}</R></p>
    </div>
  );
}

export function Phasen({ rows }) {
  return (
    <ol className="v2-ml2 v2-ml2-phasen">
      {rows.map(r => (
        <li key={r.s} data-abw={r.abb ? '' : undefined}>
          <b>{r.s}</b><p>{r.i}</p>
          {r.abb && <p className="v2-ml2-phasen__abb"><span>Abb. 11-27 an dieser Stelle:</span> {r.abb}</p>}
        </li>
      ))}
    </ol>
  );
}

export function Waage({ a, b }) {
  return (
    <div className="v2-ml2 v2-ml2-waage">
      <div><h4>{a.title}</h4><Liste items={a.points} /></div>
      <div><h4>{b.title}</h4><Liste items={b.points} /></div>
    </div>
  );
}

const num = s => Number(s.replaceAll('.', ''));

/* Abb. 11-29: dieselben 930.000 Dollar, einmal nach Kostenart und einmal nach Aktivität. */
export function BudgetWandel({ alt, neu, quelle, children }) {
  const total = 930000;
  const bar = v => <i aria-hidden="true" style={{ '--w': `${(num(v) / total) * 100}%` }} />;
  return (
    <figure className="v2-ml2 v2-ml2-wandel">
      <figcaption>Überführung in Abb. 11-29: Traditional Budget · 930.000 Dollar → Activity Budget · 930.000 Dollar</figcaption>
      <div className="v2-ml2-wandel__paar">
        <table>
          <caption>Traditional Budget · Expense Category / Budget ($)</caption>
          <thead><tr><th scope="col">Expense Category</th><th scope="col">Budget ($)</th></tr></thead>
          <tbody>{alt.map(r => <tr key={r.a} data-total={r.a === 'Total' ? '' : undefined}><th scope="row">{r.a}{r.a !== 'Total' && bar(r.b)}</th><td>{r.b}</td></tr>)}</tbody>
        </table>
        <table className="v2-ml2-wandel__akt">
          <caption>Activity Budget · Originalwerte aus Abb. 11-29 (Quelle dort: Brimson/Antos 1999)</caption>
          <thead><tr><th scope="col">Activity Description</th><th scope="col">Cost per Output ($)</th><th scope="col">Usage per Output</th><th scope="col">Activity Cost ($)</th></tr></thead>
          <tbody>{neu.map(r => (
            <tr key={r.a} data-total={r.a === 'Total' ? '' : undefined} data-fehler={r.a === 'Initial review' ? '' : undefined}>
              <th scope="row">{r.a}{r.a !== 'Total' && bar(r.d)}</th>
              <td data-l="Cost per Output ($)">{r.b}{r.a === 'Initial review' && <abbr title="Quellfehler, siehe Kontrollrechnung">*</abbr>}</td><td data-l="Usage per Output">{r.c}</td><td data-l="Activity Cost ($)">{r.d}</td>
            </tr>
          ))}</tbody>
        </table>
      </div>
      <p className="v2-ml2-quelle">{quelle} Balken: eigene Ergänzung, in beiden Tabellen maßstäblich zu 930.000 Dollar.</p>
      <div className="v2-ml2-wandel__probe">{children}</div>
    </figure>
  );
}

export function Charakteristika({ title, items }) {
  return (
    <div className="v2-ml2 v2-ml2-charakter">
      <h4>{title}</h4>
      <ol>{items.map((x, i) => <li key={i}><b>{x.k}</b><p><R>{x.t}</R></p></li>)}</ol>
    </div>
  );
}

export function Achillesferse({ vorteile, aufwand }) {
  return (
    <div className="v2-ml2 v2-ml2-achilles">
      <div className="v2-ml2-achilles__v"><h4>{vorteile.title}</h4><ul>{vorteile.points.map(p => <li key={p}>{p}</li>)}</ul></div>
      <div className="v2-ml2-achilles__a"><h4>{aufwand.title}</h4>{aufwand.points.map(p => <p key={p}>{p}</p>)}</div>
    </div>
  );
}

/* Forecast und Budget: verbunden über die Rückkopplung, getrennt in der Funktion. */
export function Kopplung({ definition, prinzipien, regel }) {
  const [bild, auto, link] = prinzipien;
  return (
    <div className="v2-ml2 v2-ml2-kopplung">
      <div className="v2-ml2-kopplung__pol">
        <h4>{definition.term}</h4>
        <p><R>{definition.text}</R></p>
        <dl><dt>{bild.title}</dt><dd>{bild.text}</dd><dt>{auto.title}</dt><dd>{auto.text}</dd></dl>
      </div>
      <div className="v2-ml2-kopplung__band"><h4>{link.title}</h4><p>{link.text}</p></div>
      <div className="v2-ml2-kopplung__pol v2-ml2-kopplung__pol--budget">
        <h4>Budget</h4>
        <p><R>{regel}</R></p>
      </div>
    </div>
  );
}

/* Eigene schematische Zeichnung: lineare Kostenfunktion, ohne Zahlenwerte. */
export function KostenKurven({ groessen, ueber, unter }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  return (
    <figure className="v2-ml2 v2-ml2-kurven">
      <figcaption>Dieselbe Ist-Beschäftigung, drei Kostenbeträge</figcaption>
      <div className="v2-ml2-kurven__bild">
        <ReadingGraphic viewBox="0 0 720 440" className="v2-ml2-svg" style={{ minWidth: 560 }} role="img" aria-labelledby={`${id}-d`}>
          <desc id={`${id}-d`}>Waagerecht die Beschäftigung, senkrecht die Kosten. Die Soll-Kosten beginnen bei den Fixkosten, die verrechneten Plan-Kosten im Ursprung. Beide Geraden schneiden sich bei der Plan-Beschäftigung in den Plan-Kosten. Links davon liegen die verrechneten Plan-Kosten unter den Soll-Kosten, rechts davon darüber. Der senkrechte Abstand ist die Beschäftigungsabweichung. Ein Ist-Kosten-Punkt liegt über den Soll-Kosten.</desc>
          <rect x="70" y="30" width="310" height="340" className="v2-ml2-kurven__u" />
          <rect x="380" y="30" width="250" height="340" className="v2-ml2-kurven__o" />
          <text x="86" y="52" fontSize="14" fontWeight="650">unter Plan: zu wenige Fixkosten verrechnet</text>
          <text x="392" y="400" fontSize="14" fontWeight="650" textAnchor="start" className="s">über Plan: zu viele</text>
          <path d="M70 24V370H650" className="v2-ml2-kurven__ax" />
          <path d="M70 270H630" className="v2-ml2-kurven__fix" />
          <text x="622" y="290" fontSize="14" textAnchor="end" className="m">Fixkosten</text>
          <path d="M70 270L600 99" className="v2-ml2-kurven__soll" />
          <path d="M70 370L600 28" className="v2-ml2-kurven__verr" />
          <path d="M380 370V170" className="v2-ml2-kurven__plan" />
          <circle cx="380" cy="170" r="6" className="v2-ml2-kurven__pt" />
          <text x="394" y="194" fontSize="14" fontWeight="650">Plan-Kosten</text>
          <path d="M230 267V218M530 122V73" className="v2-ml2-kurven__gap" />
          <path d="M230 218V160" className="v2-ml2-kurven__ist" />
          <circle cx="230" cy="160" r="6" className="v2-ml2-kurven__istpt" />
          <text x="218" y="150" fontSize="14" fontWeight="650" textAnchor="end">Ist-Kosten</text>
          <text x="242" y="186" fontSize="13" className="s">Preis, Verbrauch</text>
          <text x="242" y="252" fontSize="13" className="s">Beschäftigungsabweichung</text>
          <text x="608" y="104" fontSize="14" fontWeight="650">Soll-Kosten</text>
          <text x="604" y="22" fontSize="14" fontWeight="650" textAnchor="middle">verrechnete Plan-Kosten</text>
          <text x="380" y="392" fontSize="13" textAnchor="end" className="s">Plan-Beschäftigung</text>
          <text x="230" y="410" fontSize="13" textAnchor="middle" className="s">Ist-Beschäftigung</text>
          <path d="M230 370V394" className="v2-ml2-kurven__plan" />
          <text x="650" y="430" fontSize="13" textAnchor="end" className="m">Beschäftigung →</text>
          <text x="62" y="22" fontSize="13" textAnchor="start" className="m">Kosten</text>
        </ReadingGraphic>
        <p className="v2-ml2-quelle">Eigene schematische Darstellung der beschriebenen Kostenfunktionen, linear gezeichnet, ohne Quellzahlen.</p>
      </div>
      <div className="v2-ml2-kurven__faelle">
        {[unter, ueber].map(f => <p key={f.title}><strong>{f.title}</strong><R>{f.text}</R></p>)}
      </div>
      <dl>{groessen.map(g => <div key={g.a}><dt>{g.a}</dt><dd>{g.b}</dd></div>)}</dl>
    </figure>
  );
}

export function Verantwortung({ rows }) {
  return (
    <ol className="v2-ml2 v2-ml2-verantw">
      {rows.map(r => <li key={r.a}><span>{r.term}</span><h4>{r.a}</h4><p>{r.b}</p></li>)}
    </ol>
  );
}

export function Detailgrad({ mehr, grenze }) {
  return (
    <div className="v2-ml2 v2-ml2-detail">
      <div><h4>{mehr.title}</h4>{mehr.points.map(p => <p key={p}>{p}</p>)}</div>
      <div><h4>{grenze.title}</h4>{grenze.points.map(p => <p key={p}>{p}</p>)}</div>
    </div>
  );
}

export function Stichprobenwege({ kopf, zeilen, schluss }) {
  return (
    <div className="v2-ml2 v2-ml2-probe" role="table" aria-label="Urteilsstichprobe und statistische Stichprobe im Vergleich">
      <div role="row" className="v2-ml2-probe__kopf"><span role="columnheader">Kriterium</span>{kopf.map(k => <span role="columnheader" key={k}>{k}</span>)}</div>
      {zeilen.map(z => (
        <div role="row" key={z.f}><b role="rowheader">{z.f}</b><p role="cell" data-l={kopf[0]}>{z.a}</p><p role="cell" data-l={kopf[1]}>{z.b}</p></div>
      ))}
      <div role="row" className="v2-ml2-probe__fuss"><p role="cell"><R>{schluss}</R></p></div>
    </div>
  );
}

export function Kernfeld({ kern, funktionen, spannung, ausblick }) {
  return (
    <div className="v2-ml2 v2-ml2-kernfeld">
      <div className="v2-ml2-kernfeld__k"><h4>{kern.title}</h4><p><R>{kern.text}</R></p></div>
      <dl>{funktionen.map(f => <div key={f.t}><dt>{f.t}</dt><dd>{f.d}</dd></div>)}</dl>
      <div className="v2-ml2-kernfeld__s">
        <h4>{spannung.title}</h4>
        <ol>{spannung.kette.map(x => <li key={x}><R>{x}</R></li>)}</ol>
      </div>
      <div className="v2-ml2-kernfeld__a"><h4>{ausblick.title}</h4><p>{ausblick.text}</p></div>
    </div>
  );
}

export function Literatur({ caption, rows }) {
  return (
    <div className="v2-ml2 v2-ml2-literatur">
      <p className="v2-ml2-cap">{caption}</p>
      <dl>{rows.map(r => <div key={r.a}><dt>{r.a}</dt><dd>{r.b.split('; ').map((x, i, all) => <span key={x}>{x}{i < all.length - 1 ? '; ' : ''}</span>)}</dd></div>)}</dl>
    </div>
  );
}
