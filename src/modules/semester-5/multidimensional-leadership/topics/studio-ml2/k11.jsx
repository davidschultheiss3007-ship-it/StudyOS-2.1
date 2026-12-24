import { useState } from 'react';
import { R, Liste } from './kit.jsx';
import './k11.css';

/* 11 · Prüfungs-Playbook */

export function Pruefungskarte({ tag, zeit, wahl, punkte, caption, rahmen, bewertung }) {
  return (
    <figure className="v2-ml2 v2-ml2-pkarte">
      <div className="v2-ml2-pkarte__top">
        <p><b>{tag.value}</b>{tag.label}</p>
        <p><b>{wahl.value}</b>{wahl.label}</p>
        <p><b>{punkte.value}</b>{punkte.label}</p>
      </div>
      <figcaption><b>{zeit.value}</b> {zeit.label}</figcaption>
      <ol>{rahmen.map(r => <li key={r.k}><b>{r.k}</b><span>{r.v}</span></li>)}</ol>
      <p className="v2-ml2-pkarte__bew"><b>Bewertung</b> {bewertung}</p>
      <p className="v2-ml2-quelle">{caption}</p>
    </figure>
  );
}

export function Fallprofil({ fall, fokus, ziele }) {
  return (
    <div className="v2-ml2 v2-ml2-fallprofil">
      <div className="v2-ml2-fallprofil__fall"><h4>{fall.title}</h4>{fall.points.map(p => <p key={p}><R>{p}</R></p>)}</div>
      <div><h4>{fokus.title}</h4><Liste items={fokus.points} /></div>
      <div className="v2-ml2-fallprofil__ziele"><h4>{ziele.title}</h4><dl>{ziele.items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
    </div>
  );
}

/* Zeilenhöhe folgt der Dauer: ein durchgehender Plan statt Balken plus Tabelle. */
export function Minutenplan({ bloecke, foot }) {
  return (
    <figure className="v2-ml2 v2-ml2-minuten">
      <figcaption className="v2-ml2-minuten__kopf">
        90 Minuten für den Live-Case
        <small>Case-Teaser S. 1–2 (§ 6) und Gesamtprüfung S. 2 · Stand 01.12.2026</small>
      </figcaption>
      {bloecke.map(b => (
        <div key={b.title} className="v2-ml2-minuten__b">
          <h5>{b.title}<span>{b.sub}</span></h5>
          <ol>{b.rows.map(r => (
            <li key={r.t} style={{ '--m': r.min }}><time>{r.t}</time><div><b>{r.a}</b><small>{r.min} Min · {Math.round(100 * r.min / b.minuten)} % des Blocks</small></div><p>{r.o}</p></li>
          ))}</ol>
        </div>
      ))}
      <p className="v2-ml2-quelle">{foot}</p>
    </figure>
  );
}

const SZ = ['A', 'B', 'C'];

export function Szenarienwahl({ fragen, gut, warnung, hinweis }) {
  const [on, setOn] = useState({});
  const flip = k => setOn(s => ({ ...s, [k]: !s[k] }));
  return (
    <div className="v2-ml2 v2-ml2-szwahl">
      <div className="v2-ml2-szwahl__tab" role="group" aria-label="Fünf Prüffragen je Szenario abhaken">
        <div className="v2-ml2-szwahl__kopf"><span>{hinweis}</span>{SZ.map(s => <b key={s}>{s}</b>)}</div>
        {fragen.map((f, i) => (
          <div key={f.label} className="v2-ml2-szwahl__z">
            <div><b>{i + 1}. {f.label}</b><p>{f.detail}</p></div>
            {SZ.map(s => {
              const k = `${s}${i}`;
              return <button key={k} type="button" aria-pressed={Boolean(on[k])} aria-label={`Szenario ${s}: ${f.label}`} onClick={() => flip(k)}><span aria-hidden="true">{on[k] ? '✓' : ''}</span></button>;
            })}
          </div>
        ))}
        <div className="v2-ml2-szwahl__sum" aria-live="polite"><span>Mit Ja beantwortet, von {fragen.length}</span>{SZ.map(s => <b key={s}>{fragen.filter((_, i) => on[`${s}${i}`]).length || '–'}</b>)}</div>
      </div>
      <div className="v2-ml2-szwahl__zeichen">
        <div><h4>{gut.title}</h4><Liste items={gut.points} /></div>
        <div><h4>{warnung.title}</h4><Liste items={warnung.points} /></div>
      </div>
    </div>
  );
}

export function Empfehlung({ title, items }) {
  return <div className="v2-ml2 v2-ml2-empf"><h4>{title}</h4>{items.map(i => <p key={i}><R>{i}</R></p>)}</div>;
}

/* Gliederung, Kriterien beider Unterlagen, Übungspunkte und Satzanfang in einer Zeile. */
export function Antwortbogen({ caption, zeilen, summe, schluss, quelle }) {
  return (
    <figure className="v2-ml2 v2-ml2-bogen">
      <figcaption>{caption}</figcaption>
      <div className="v2-ml2-bogen__kopf" aria-hidden="true"><span>Teil der Antwort</span><span>Einstiegssatz</span><span>Case-Teaser S. 2</span><span>Gesamt&shy;prüfung S. 2</span><span>Übungs&shy;raster</span></div>
      <ol>{zeilen.map((z, i) => (
        <li key={z.k}>
          <div className="v2-ml2-bogen__k"><b>{i + 1} · {z.k}</b><span>{z.was}</span></div>
          <p className="v2-ml2-bogen__satz">{z.satz}</p>
          <span data-l="Case-Teaser S. 2">{z.t}</span><span data-l="Gesamtprüfung S. 2">{z.g}</span><span data-l="Übungsraster Probe-Cases (eigene Annahme)" className="v2-ml2-bogen__p">{z.p}</span>
        </li>
      ))}</ol>
      <div className="v2-ml2-bogen__sum"><b>Summe</b><span data-l="Case-Teaser S. 2">{summe.t}</span><span data-l="Gesamtprüfung S. 2">{summe.g}</span><span data-l="Übungsraster">{summe.p}</span></div>
      <div className="v2-ml2-bogen__ende"><p>{schluss.satz}</p><p><R>{schluss.hinweis}</R></p></div>
      <p className="v2-ml2-quelle">{quelle}</p>
    </figure>
  );
}

export function Werkzeugwand({ caption, gruppen }) {
  return (
    <figure className="v2-ml2 v2-ml2-wand">
      <figcaption>{caption}</figcaption>
      <div>{gruppen.map(g => (
        <div key={g.g} className="v2-ml2-wand__g"><h4>{g.g}</h4>{g.rows.map(r => <div key={r.f} className="v2-ml2-wand__w"><p>{r.f}</p><b>{r.i}</b><small>{r.w}</small></div>)}</div>
      ))}</div>
    </figure>
  );
}

export function Rechenzettel({ title, schritte, steuern }) {
  return (
    <div className="v2-ml2 v2-ml2-zettel">
      <div className="v2-ml2-zettel__blatt"><h4>{title}</h4><ol>{schritte.map(s => <li key={s}><R>{s}</R></li>)}</ol></div>
      <div className="v2-ml2-zettel__st"><h4>{steuern.title}</h4><dl>{steuern.items.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl></div>
    </div>
  );
}

export function Fokuskreuz({ title, intro, felder, quelle }) {
  return (
    <figure className="v2-ml2 v2-ml2-fokus">
      <figcaption>{title}<span>{intro}</span></figcaption>
      <ul>{felder.map(f => <li key={f}>{f}</li>)}</ul>
      <p className="v2-ml2-quelle">{quelle}</p>
    </figure>
  );
}

export function Wirkkette({ title, stationen, enden, text, quelle }) {
  return (
    <figure className="v2-ml2 v2-ml2-wirk">
      <figcaption>{title}</figcaption>
      <div className="v2-ml2-wirk__w">
        <div className="v2-ml2-wirk__q">{stationen.slice(0, 2).map(s => <span key={s}>{s}</span>)}</div>
        <i aria-hidden="true">→</i><b>{stationen[2]}</b><i aria-hidden="true">→</i><b>{stationen[3]}</b>
        <ul>{enden.map(e => <li key={e}><R>{e}</R></li>)}</ul>
      </div>
      <p><R>{text}</R></p>
      <p className="v2-ml2-quelle">{quelle}</p>
    </figure>
  );
}

export function Begruendung({ items }) {
  return (
    <ol className="v2-ml2 v2-ml2-begr">{items.map(x => <li key={x.title}><div><small>{x.tag}</small><h4>{x.title}</h4></div><div>{x.points.map(p => <p key={p}>{p}</p>)}</div></li>)}</ol>
  );
}

export function Werteprobe({ items }) {
  return (
    <div className="v2-ml2 v2-ml2-probe3">{items.map(x => <div key={x.t}><h4>{x.t}</h4><p><R>{x.p}</R></p><small>{x.q}</small></div>)}</div>
  );
}

export function Grenzlinie({ ja, nein, pflicht }) {
  return (
    <div className="v2-ml2 v2-ml2-grenze">
      <div><small>{ja.tag}</small><h4>{ja.title}</h4>{ja.points.map(p => <p key={p}>{p}</p>)}</div>
      <div><small>{nein.tag}</small><h4>{nein.title}</h4>{nein.points.map(p => <p key={p}>{p}</p>)}</div>
      <div className="v2-ml2-grenze__pfl"><h4>{pflicht.title}</h4><p>{pflicht.text}</p></div>
    </div>
  );
}

export function KiProtokoll({ caption, columns, rows }) {
  return (
    <figure className="v2-ml2 v2-ml2-protokoll">
      <figcaption>{caption}</figcaption>
      {rows.map(r => <dl key={r.n}><b aria-label={`Prompt ${r.n}`}>{r.n}</b>{columns.map(c => <div key={c.key}><dt>{c.label}</dt><dd>{r[c.key]}</dd></div>)}</dl>)}
    </figure>
  );
}

export function StattBesser({ links, rechts, paare }) {
  return (
    <div className="v2-ml2 v2-ml2-statt">
      <div className="v2-ml2-statt__k"><h4>{links}</h4><h4>{rechts}</h4></div>
      {paare.map(([a, b]) => <div key={a}><p>{a}</p><p><R>{b}</R></p></div>)}
    </div>
  );
}

export function Countdown({ zuerst, events }) {
  return (
    <div className="v2-ml2 v2-ml2-count">
      <div className="v2-ml2-count__z"><h4>{zuerst.title}</h4><p><R>{zuerst.text}</R></p></div>
      <ol>{events.map(e => <li key={e.label}><time>{e.label}</time><b>{e.title}</b><p>{e.text}</p></li>)}</ol>
    </div>
  );
}

export function Standvergleich({ caption, rows, fragenTitel, fragen }) {
  return (
    <figure className="v2-ml2 v2-ml2-stand">
      <figcaption>{caption}</figcaption>
      <div className="v2-ml2-stand__t" role="table" aria-label={caption}>
        <div role="row" className="v2-ml2-stand__k"><span role="columnheader">Punkt</span><span role="columnheader">Stand 16.10.2026</span><span role="columnheader">Stand 01.12.2026 / Moodle</span></div>
        {rows.map(r => <div role="row" key={r.p}><b role="rowheader">{r.p}{r.r && <small>Rückfrage {r.r}</small>}</b><span role="cell" data-l="Stand 16.10.2026">{r.a}</span><span role="cell" data-l="Stand 01.12.2026 / Moodle">{r.n}</span></div>)}
      </div>
      <h4>{fragenTitel}</h4>
      <ol>{fragen.map(f => <li key={f}><R>{f}</R></li>)}</ol>
    </figure>
  );
}
