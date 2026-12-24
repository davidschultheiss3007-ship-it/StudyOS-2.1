import { R, Liste } from './kit.jsx';
import './k10.css';

/* 10 · Rechenwege, Formelübersicht, Führungs-Case */

export function Wann({ children }) {
  return <div className="v2-ml2-wann"><h5>Wann einsetzen</h5>{children}</div>;
}
export function Regel({ title = 'Entscheidungsregel', children }) {
  return <div className="v2-ml2-regel"><h5>{title}</h5>{children}</div>;
}

/* Sieben Kennzahlen im Feld absolut/relativ × Gesamtergebnis/operatives Ergebnis. */
export function Kennzahlenfeld({ caption, rows }) {
  const cell = test => rows.filter(test).map(r => (
    <div key={r.k} className="v2-ml2-kzfeld__k"><b>{r.k}</b><small>{r.b}</small><p>{r.f}</p></div>
  ));
  const ges = r => r.b.startsWith('Gesamt');
  const abs = r => r.b.includes('absolut');
  return (
    <figure className="v2-ml2 v2-ml2-kzfeld">
      <figcaption>{caption}</figcaption>
      <div className="v2-ml2-kzfeld__g">
        <span className="v2-ml2-kzfeld__x">Betrag, absolut</span><span className="v2-ml2-kzfeld__x">Verhältnis, relativ</span>
        <span className="v2-ml2-kzfeld__y">Gesamtergebnis</span>
        <div>{cell(r => ges(r) && abs(r))}</div><div className="v2-ml2-kzfeld__multi">{cell(r => ges(r) && !abs(r))}</div>
        <span className="v2-ml2-kzfeld__y">Operatives Ergebnis</span>
        <div>{cell(r => !ges(r) && abs(r))}</div><div className="v2-ml2-kzfeld__multi">{cell(r => !ges(r) && !abs(r))}</div>
      </div>
    </figure>
  );
}

export function Weiche({ nodes, foot }) {
  const [root] = nodes;
  return (
    <figure className="v2-ml2 v2-ml2-weiche">
      <figcaption>{root.label}<span>{root.detail}</span></figcaption>
      <ol>
        {root.children.map(n => (
          <li key={n.label}>
            <b>{n.label}</b><p>{n.detail}</p>
            {n.children && <ul>{n.children.map(c => <li key={c.label}><b>{c.label}</b><p>{c.detail}</p></li>)}</ul>}
          </li>
        ))}
      </ol>
      <p className="v2-ml2-quelle">{foot}</p>
    </figure>
  );
}

/* Master-Budget: jede Rechenstufe trägt ihre Formel direkt bei sich. */
export function Budgetlauf({ children }) {
  return <ol className="v2-ml2 v2-ml2-lauf">{children}</ol>;
}
export function Stufe({ nr, title, text, children }) {
  return <li><b className="v2-ml2-lauf__n">{nr}</b><div className="v2-ml2-lauf__t"><h5>{title}</h5><p>{text}</p></div><div className="v2-ml2-lauf__f">{children}</div></li>;
}

export function DreiVerfahren({ items }) {
  return (
    <div className="v2-ml2 v2-ml2-drei">
      {items.map(x => <div key={x.title}><h5>{x.title}</h5><p className="v2-ml2-drei__k">{x.points[0]}</p>{x.points.slice(1).map(p => <p key={p}>{p}</p>)}</div>)}
    </div>
  );
}

/* Plan → verrechnet → Soll → Ist mit den Abweichungen an den Übergängen. */
export function Kostenkette({ caption, rows }) {
  const get = a => rows.find(r => r.a === a);
  const seq = ['Plan-Kosten', 'Verrechnete Plan-Kosten', 'Beschäftigungsabweichung', 'Soll-Kosten', 'Ist-Soll-Abweichung', 'Ist-Kosten'];
  return (
    <figure className="v2-ml2 v2-ml2-kette">
      <figcaption>{caption}</figcaption>
      <ol>{seq.map(k => <li key={k} data-gap={k.includes('abweichung') || k.includes('Abweichung') ? '' : undefined}><b>{k}</b><p>{get(k).b}</p></li>)}</ol>
    </figure>
  );
}

export function Falleinstieg({ title, zitat, fokus, ablauf, empfehlungTitel, empfehlungen, bewertung }) {
  return (
    <div className="v2-ml2 v2-ml2-einstieg">
      <h4>{title}</h4>
      <p className="v2-ml2-einstieg__z">{zitat}</p>
      <p className="v2-ml2-einstieg__f">{fokus}</p>
      <dl>{ablauf.map(a => <div key={a.label}><dt>{a.label}</dt><dd><b>{a.title}</b> {a.text}</dd></div>)}</dl>
      <div className="v2-ml2-einstieg__e"><h5>{empfehlungTitel}</h5>{empfehlungen.map(e => <p key={e}>{e}</p>)}</div>
      <p className="v2-ml2-einstieg__b"><R>{bewertung}</R></p>
    </div>
  );
}

/* Reihenfolge der Zeilen wie in der Vorlage; g eröffnet einen neuen Fragenkreis. */
export function Fragenkarte({ caption, rows }) {
  const groups = [];
  rows.forEach(r => { if (r.g) groups.push({ g: r.g, rows: [] }); groups[groups.length - 1].rows.push(r); });
  return (
    <figure className="v2-ml2 v2-ml2-fragen">
      <figcaption>{caption}</figcaption>
      {groups.map(g => (
        <div key={g.g} className="v2-ml2-fragen__g">
          <h5>{g.g}</h5>
          <ul>{g.rows.map(r => <li key={r.q}><p className="v2-ml2-fragen__q">{r.q}</p><div><b>{r.i}</b><p>{r.a}</p><small>{r.s}</small></div></li>)}</ul>
        </div>
      ))}
    </figure>
  );
}

export function BaeckereiFall({ title, betrieb, lukas, karl, druckTitel, druck, vorschlag, skepsis, zitat, belegschaft, hoffen, fuerchten }) {
  return (
    <div className="v2-ml2 v2-ml2-baeck">
      <h4>{title}</h4>
      <p className="v2-ml2-baeck__b">{betrieb}</p>
      <div className="v2-ml2-baeck__druck"><p>{druckTitel}</p><ul>{druck.map(d => <li key={d}>{d}</li>)}</ul></div>
      <div className="v2-ml2-baeck__l">{lukas.map(x => <p key={x}>{x}</p>)}<p className="v2-ml2-baeck__v">{vorschlag}</p></div>
      <div className="v2-ml2-baeck__k"><p>{karl}</p><p>{skepsis}</p><blockquote>{zitat}</blockquote></div>
      <div className="v2-ml2-baeck__m"><p>{belegschaft}</p><p><span>{hoffen}</span> <span>{fuerchten}</span></p></div>
    </div>
  );
}

export function PflegeFall({ title, haus, groesse, leitung, ruf, druckTitel, druck, angebotTitel, angebot, stimmen, frage }) {
  return (
    <div className="v2-ml2 v2-ml2-pflege">
      <h4>{title}</h4>
      <div className="v2-ml2-pflege__h"><p>{haus}</p><Liste items={groesse} /></div>
      <div className="v2-ml2-pflege__d"><p>{druckTitel}</p><Liste items={druck} /></div>
      <div className="v2-ml2-pflege__s"><p>{leitung}</p><p>{ruf}</p><p className="v2-ml2-pflege__frage">{frage}</p></div>
      <div className="v2-ml2-pflege__a"><p>{angebotTitel}</p><Liste items={angebot} /></div>
      <div className="v2-ml2-pflege__st">{stimmen.map(s => <div key={s.t}><p>{s.t}</p>{s.z && <blockquote>{s.z}</blockquote>}</div>)}</div>
    </div>
  );
}
