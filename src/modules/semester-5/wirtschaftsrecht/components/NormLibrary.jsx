// Relevante Gesetzestexte als durchsuchbares Nachschlagewerk.
// Daten: normen.data.js (textgetreu aus der Sammlung; Seitenangabe je Norm).
// Eine gemeinsame Suche (NormSearch) filtert alle Abschnitte (NormSection);
// ohne Suchbegriff und Filter ist jede Norm vollständig sichtbar.
import { Fragment, useDeferredValue, useEffect, useId, useMemo, useSyncExternalStore } from 'react';
import { Search, X } from 'lucide-react';
import { NORM_SECTIONS } from './normen.data.js';
import './recht.css';
import './normen.css';

const LECTURES = {
  1: ['wr-kaufleute', 'Kaufleute'],
  2: ['wr-handelsregister', 'Handelsregister'],
  3: ['wr-firmenrecht', 'Firmenrecht'],
  4: ['wr-prokura-und-handlungsvollmacht', 'Prokura und Handlungsvollmacht'],
  5: ['wr-handelsvertreter', 'Handelsvertreter'],
  6: ['wr-handelsgeschaefte-und-handelskauf', 'Handelsgeschäfte und Handelskauf'],
  7: ['wr-personengesellschaften', 'Personengesellschaften'],
  8: ['wr-gmbh', 'GmbH'],
  9: ['wr-verein-ag-und-se', 'Verein, AG und SE'],
};

const SCOPES = [
  ['all', 'Alles'],
  ['text', 'Wortlaut'],
  ['defs', 'Definitionen'],
  ['meta', 'Verweise und Hinweise'],
];

/* ------------------------------------------------------------ Index */

const fold = s => String(s || '')
  .toLowerCase()
  .replace(/ß/g, 'ss')
  .normalize('NFD').replace(/[̀-ͯ]/g, '')
  .replace(/§\s*/g, '§')
  .replace(/\s+/g, ' ');

const slug = s => fold(s).replace(/§/g, 'p').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');

const ALL = [];
for (const section of NORM_SECTIONS) {
  for (const n of section.norms) {
    const entry = {
      ...n,
      section: section.id,
      anchor: `norm-${slug(n.norm)}`,
      hay: {
        text: fold([n.norm, n.heading, ...n.text].join(' ')),
        defs: fold(n.defs.map(d => d.join(' ')).join(' ')),
        meta: fold([n.refs, n.purpose, n.used, ...(n.notes || []).map(x => `${x.title} ${x.text}`)].join(' ')),
      },
    };
    entry.hay.all = `${entry.hay.text} ${entry.hay.defs} ${entry.hay.meta}`;
    ALL.push(entry);
  }
}
// Doppelte Anker (gleiche Norm mehrfach) eindeutig machen.
const seen = new Map();
for (const e of ALL) {
  const k = seen.get(e.anchor) || 0;
  seen.set(e.anchor, k + 1);
  if (k) e.anchor = `${e.anchor}-${k + 1}`;
}

const LAWS = [...ALL.reduce((m, e) => m.set(e.law, (m.get(e.law) || 0) + 1), new Map())]
  .sort((a, b) => b[1] - a[1]);
const LECTURE_COUNTS = Object.keys(LECTURES).map(Number)
  .map(l => [l, ALL.filter(e => e.lectures.includes(l)).length])
  .filter(([, c]) => c > 0);
const NO_LECTURE = ALL.filter(e => e.lectures.length === 0).length;

/* ------------------------------------------------------------ Store */

const INITIAL = { q: '', law: null, lecture: null, scope: 'all' };
let state = INITIAL;
const listeners = new Set();
const setState = patch => {
  state = { ...state, ...patch };
  listeners.forEach(l => l());
};
const subscribe = l => {
  listeners.add(l);
  return () => listeners.delete(l);
};
const useNormState = () => useSyncExternalStore(subscribe, () => state, () => INITIAL);

const termsOf = q => fold(q).split(' ').filter(Boolean);

function matches(e, { law, lecture, scope }, terms) {
  if (law && e.law !== law) return false;
  if (lecture === 0 && e.lectures.length) return false;
  if (lecture && !e.lectures.includes(lecture)) return false;
  if (!terms.length) return true;
  return hasAll(e.hay[scope] || e.hay.all, terms);
}

// "§15" soll § 15, nicht § 150 oder § 15a treffen; sonstige Begriffe als Teilwort.
const NORM_TERM = /^§\d+[a-z]?$/;
const termRe = new Map();
function hasTerm(hay, t) {
  if (!NORM_TERM.test(t)) return hay.includes(t);
  if (!termRe.has(t)) termRe.set(t, new RegExp(`${esc(t)}(?![0-9a-z])`));
  return termRe.get(t).test(hay);
}
const hasAll = (hay, terms) => terms.every(t => hasTerm(hay, t));

function useFiltered() {
  const s = useNormState();
  const q = useDeferredValue(s.q);
  const terms = useMemo(() => termsOf(q), [q]);
  const list = useMemo(() => ALL.filter(e => matches(e, s, terms)), [s, terms]);
  const active = terms.length > 0 || s.law !== null || s.lecture !== null;
  return { s, terms, list, active };
}

/* ------------------------------------------------------------ Text */

const esc = t => t.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Gefaltete Suchbegriffe wieder auf Originalschreibung abbilden (ä/ö/ü/ß, § mit Leerzeichen).
const toPattern = t => esc(t)
  .replace(/ss/g, '(?:ss|ß)')
  .replace(/a/g, '[aä]').replace(/o/g, '[oö]').replace(/u/g, '[uü]')
  .replace(/§/g, '§\\s*') + (NORM_TERM.test(t) ? '(?![0-9a-z])' : '');

function Hl({ text, terms }) {
  if (!text) return null;
  if (!terms.length) return <Bold text={text} />;
  const re = new RegExp(`(${terms.map(toPattern).join('|')})`, 'gi');
  const parts = text.split(re);
  return parts.map((p, i) => (i % 2 ? <mark key={i} className="wr-norm__hit">{p}</mark> : <Bold key={i} text={p} />));
}

// Die Sammlung markiert Hinweise wie „**Amtlicher Hinweis:**“; als Hervorhebung ausgeben.
function Bold({ text }) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  if (parts.length === 1) return text;
  return parts.map((p, i) => (i % 2 ? <strong key={i}>{p}</strong> : <Fragment key={i}>{p}</Fragment>));
}

function Absatz({ text, terms }) {
  const m = text.match(/^\((\d+[a-z]?)\)\s+(.*)$/s);
  const item = !m && text.match(/^(\d+[a-z]?\.|[a-z]\))\s+(.*)$/s);
  if (item) {
    return (
      <p className="wr-norm__item">
        <span className="wr-norm__itemno">{item[1]}</span>
        <span><Hl text={item[2]} terms={terms} /></span>
      </p>
    );
  }
  if (!m) return <p><Hl text={text} terms={terms} /></p>;
  return (
    <p className="wr-norm__abs">
      <span className="wr-norm__absno" aria-hidden="true">{m[1]}</span>
      <span><span className="wr-sr">Absatz {m[1]}: </span><Hl text={m[2]} terms={terms} /></span>
    </p>
  );
}

/* ------------------------------------------------------------ Suche */

export function NormSearch() {
  const { s, terms, list, active } = useFiltered();
  const inputId = useId();
  useEffect(() => () => setState(INITIAL), []);
  const defsHit = terms.length > 0 && (s.scope === 'defs' || s.scope === 'all')
    ? list.reduce((n, e) => n + e.defs.filter(d => hasAll(fold(d.join(' ')), terms)).length, 0)
    : null;
  // Gesuchte Normbezeichnung (z. B. "§ 15 HGB") als Sprungziel anbieten.
  const direct = terms.some(t => NORM_TERM.test(t))
    ? list.filter(e => hasAll(fold(e.norm), terms)).slice(0, 6)
    : [];

  return (
    <div className="wr-nsearch" role="search">
      <div className="wr-nsearch__bar">
        <label htmlFor={inputId} className="wr-sr">Normen, Begriffe und Definitionen durchsuchen</label>
        <Search className="wr-nsearch__icon" aria-hidden="true" />
        <input
          id={inputId}
          type="search"
          className="wr-nsearch__input"
          placeholder="Suche: § 15 HGB, unverzüglich, Prokura …"
          value={s.q}
          onChange={e => setState({ q: e.target.value })}
          autoComplete="off"
          spellCheck="false"
        />
        {active && (
          <button type="button" className="wr-nsearch__reset" onClick={() => setState(INITIAL)}>
            <X aria-hidden="true" />Zurücksetzen
          </button>
        )}
      </div>

      <div className="wr-nsearch__rows">
        <div className="wr-nsearch__row" role="group" aria-label="Suchbereich">
          <span className="wr-nsearch__label">Suchen in</span>
          {SCOPES.map(([k, label]) => (
            <button key={k} type="button" className="wr-chip" aria-pressed={s.scope === k} onClick={() => setState({ scope: k })}>{label}</button>
          ))}
        </div>
        <div className="wr-nsearch__row" role="group" aria-label="Gesetz">
          <span className="wr-nsearch__label">Gesetz</span>
          <button type="button" className="wr-chip" aria-pressed={s.law === null} onClick={() => setState({ law: null })}>alle</button>
          {LAWS.map(([law, n]) => (
            <button key={law} type="button" className="wr-chip" aria-pressed={s.law === law} onClick={() => setState({ law: s.law === law ? null : law })}>
              {law}<span className="wr-chip__count">{n}</span>
            </button>
          ))}
        </div>
        <div className="wr-nsearch__row" role="group" aria-label="Gebraucht in Vorlesung">
          <span className="wr-nsearch__label">Vorlesung</span>
          <button type="button" className="wr-chip" aria-pressed={s.lecture === null} onClick={() => setState({ lecture: null })}>alle</button>
          {LECTURE_COUNTS.map(([l, n]) => (
            <button key={l} type="button" className="wr-chip" aria-pressed={s.lecture === l} title={LECTURES[l][1]} onClick={() => setState({ lecture: s.lecture === l ? null : l })}>
              VL {l}<span className="wr-chip__count">{n}</span>
            </button>
          ))}
          <button type="button" className="wr-chip" aria-pressed={s.lecture === 0} onClick={() => setState({ lecture: s.lecture === 0 ? null : 0 })}>
            ohne Stationsbezug<span className="wr-chip__count">{NO_LECTURE}</span>
          </button>
        </div>
      </div>

      {direct.length > 0 && (
        <p className="wr-nsearch__direct">
          Direkt zur Norm:{' '}
          {direct.map(e => <a key={e.anchor} href={`#${e.anchor}`}>{e.norm}</a>)}
        </p>
      )}
      <p className="wr-nsearch__status" aria-live="polite">
        {active
          ? <><strong>{list.length}</strong> von {ALL.length} Normen{defsHit > 0 && <> · Suchbegriff in {defsHit} {defsHit === 1 ? 'Definition' : 'Definitionen'}</>}</>
          : <>{ALL.length} Normen in {NORM_SECTIONS.length} Abschnitten, alle vollständig sichtbar. Die Filter grenzen nur die Anzeige ein.</>}
      </p>
    </div>
  );
}

/* ------------------------------------------------------------ Abschnitt */

function Norm({ e, terms, scope }) {
  const defTerms = scope === 'all' || scope === 'defs' ? terms : [];
  const textTerms = scope === 'all' || scope === 'text' ? terms : [];
  const metaTerms = scope === 'all' || scope === 'meta' ? terms : [];
  const no = e.norm.slice(0, e.norm.length - e.law.length).trim();
  return (
    <article id={e.anchor} className="wr-norm">
      <header className="wr-norm__head">
        <p className="wr-norm__id">
          <span className="wr-norm__no"><Hl text={no} terms={textTerms} /></span>
          <span className="wr-norm__law">{e.law}</span>
        </p>
        <h3 className="wr-norm__title"><Hl text={e.heading} terms={textTerms} /></h3>
      </header>

      <div className="wr-norm__text">
        {e.text.map((t, i) => <Absatz key={i} text={t} terms={textTerms} />)}
      </div>

      {(e.notes || []).map((n, i) => (
        <aside key={i} className={`wr-norm__note wr-norm__note--${n.type}`}>
          {n.title && <p className="wr-norm__notetitle">{n.title}</p>}
          <p><Hl text={n.text} terms={metaTerms} /></p>
        </aside>
      ))}

      {e.defs.length > 0 && (
        <section className="wr-norm__defs" aria-label={`Tatbestandsmerkmale und Definitionen zu ${e.norm}`}>
          <p className="wr-norm__kicker">Tatbestandsmerkmale und Definitionen</p>
          <dl>
            {e.defs.map(([term, def], i) => (
              <div key={i} className="wr-norm__def">
                <dt><Hl text={term} terms={defTerms} /></dt>
                {def && <dd><Hl text={def} terms={defTerms} /></dd>}
              </div>
            ))}
          </dl>
        </section>
      )}

      <dl className="wr-norm__meta">
        {e.refs && (
          <div><dt>Wichtige Verweise</dt><dd><Hl text={e.refs} terms={metaTerms} /></dd></div>
        )}
        {e.purpose && (
          <div><dt>Sinn und Zweck, Wissenswertes</dt><dd><Hl text={e.purpose} terms={metaTerms} /></dd></div>
        )}
        {e.used && (
          <div>
            <dt>Gebraucht in</dt>
            <dd>
              <Hl text={e.used} terms={metaTerms} />
              {e.lectures.length > 0 && (
                <span className="wr-norm__links">
                  {e.lectures.filter(l => LECTURES[l]).map(l => (
                    <a key={l} href={`/topic/wirtschaftsrecht/${LECTURES[l][0]}`} className="wr-norm__lec" title={`Vorlesung ${l} · ${LECTURES[l][1]} öffnen`}>VL {l}</a>
                  ))}
                </span>
              )}
            </dd>
          </div>
        )}
      </dl>
      <p className="wr-source">Wirtschaftsrecht 2 · Relevante Gesetzestexte · {e.page}</p>
    </article>
  );
}

export function NormSection({ id }) {
  const { s, terms, list, active } = useFiltered();
  const mine = list.filter(e => e.section === id);
  const total = ALL.filter(e => e.section === id).length;

  return (
    <div className="wr-nsec">
      <nav className="wr-nsec__rail" aria-label="Normen dieses Abschnitts">
        <p className="wr-nsec__count">{active ? `${mine.length} von ${total}` : `${total} Normen`}</p>
        <ol>
          {mine.map(e => (
            <li key={e.anchor}><a href={`#${e.anchor}`}>{e.norm}</a></li>
          ))}
        </ol>
      </nav>
      {mine.length === 0
        ? <p className="wr-nsec__empty">Keine Treffer in diesem Abschnitt.</p>
        : mine.map(e => <Norm key={e.anchor} e={e} terms={terms} scope={s.scope} />)}
    </div>
  );
}
