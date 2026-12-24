import { createContext, useContext, useMemo, useState } from 'react';
import { editorial } from './editorial.js';
import './qm-editorial.css';

// Editorial frame for every Qualitätsmanagement topic. It wraps the
// unchanged source-faithful MDX body and adds three layers around it:
// an Aufmacher (thesis, lede, Leitfrage), a Lesepfad over meta.sections and an
// active Prüfungstraining. All section references resolve through meta, so
// IDs can never drift from the registered topic contract.

function scrollToSection(id) {
  const el = document.getElementById(id);
  if (!el) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' });
}

function pad(n) {
  return String(n).padStart(2, '0');
}

function Lead({ meta, data }) {
  const sections = meta.sections ?? [];
  return (
    <header className="qmx-lead">
      <div>
        <div className="qmx-kicker">
          <span className="qmx-kicker__chip" aria-hidden="true">{data.chip}</span>
          <span>{data.kicker}</span>
        </div>
        <p className="qmx-thesis">{data.thesis}</p>
        <p className="qmx-lede">{data.lede}</p>
      </div>
      <aside className="qmx-question" aria-label="Leitfrage des Kapitels">
        <span className="qmx-question__label">Leitfrage</span>
        <p className="qmx-question__text">{data.question}</p>
        <p className="qmx-question__facts">
          <span><b>{sections.length}</b> Stationen</span>
          <span>ca. <b>{meta.estimatedMinutes}</b> min</span>
          <span><b>{data.drill?.length ?? 0}</b> Trainingsfragen</span>
        </p>
      </aside>
    </header>
  );
}

function Route({ meta, data }) {
  const sections = meta.sections ?? [];
  return (
    <nav className="qmx-route" aria-label="Lesepfad durch das Kapitel">
      <div className="qmx-route__head">
        <span className="qmx-route__title">Lesepfad</span>
        <span className="qmx-route__hint">{data.routeHint ?? 'Jede Station springt direkt zum Abschnitt.'}</span>
      </div>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <button type="button" className="qmx-route__item" onClick={() => scrollToSection(s.id)}>
              <span className="qmx-route__num" aria-hidden="true">{pad(i + 1)}</span>
              <span className="qmx-route__name">{s.title}</span>
              {data.route?.[s.id] && <span className="qmx-route__gist">{data.route[s.id]}</span>}
              {s.pages && <span className="qmx-route__pages">{s.pages}</span>}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function RecallCard({ item, index, sectionTitle, open, known, onToggle, onKnown }) {
  return (
    <li className="qmx-card" data-state={known ? 'known' : undefined}>
      <div className="qmx-card__q">
        <span className="qmx-card__n" aria-hidden="true">{pad(index + 1)}</span>
        <p className="qmx-card__qt">{item.q}</p>
      </div>
      <p className={`qmx-card__a${open ? '' : ' qmx-hide-screen'}`}>{item.a}</p>
      <div className="qmx-card__row">
        <button type="button" className="qmx-btn" aria-expanded={open} onClick={onToggle}>
          {open ? 'Antwort verbergen' : 'Antwort zeigen'}
        </button>
        {open && (
          <button type="button" className="qmx-btn" aria-pressed={known} onClick={onKnown}>
            {known ? 'Sicher ✓' : 'Als sicher markieren'}
          </button>
        )}
        {item.ref && (
          <button type="button" className="qmx-btn qmx-btn--quiet" onClick={() => scrollToSection(item.ref)}>
            → {sectionTitle ?? 'Zum Abschnitt'}
          </button>
        )}
      </div>
    </li>
  );
}

function Claim({ item }) {
  const [pick, setPick] = useState(null);
  const answered = pick !== null;
  const hit = answered && pick === item.true;
  return (
    <li className="qmx-claim">
      <p className="qmx-claim__text">„{item.claim}“</p>
      <div className="qmx-card__row" role="group" aria-label="Aussage bewerten">
        <button type="button" className="qmx-btn" aria-pressed={pick === true} onClick={() => setPick(true)}>Stimmt</button>
        <button type="button" className="qmx-btn" aria-pressed={pick === false} onClick={() => setPick(false)}>Stimmt nicht</button>
      </div>
      {answered && (
        <p className="qmx-verdict" data-hit={hit} aria-live="polite">
          <b>{hit ? 'Richtig erkannt.' : 'Noch einmal ansehen.'}</b>{' '}
          Die Aussage {item.true ? 'stimmt' : 'stimmt nicht'}. {item.why}
        </p>
      )}
      <p className="qmx-verdict qmx-print-only">
        <b>Lösung:</b> Die Aussage {item.true ? 'stimmt' : 'stimmt nicht'}. {item.why}
      </p>
    </li>
  );
}

function Drill({ meta, data }) {
  const drill = data.drill ?? [];
  const claims = data.claims ?? [];
  const [open, setOpen] = useState(() => new Set());
  const [known, setKnown] = useState(() => new Set());
  const titles = useMemo(() => Object.fromEntries((meta.sections ?? []).map(s => [s.id, s.title])), [meta.sections]);
  if (!drill.length && !claims.length) return null;

  const allOpen = open.size === drill.length;
  const toggle = (set, setter, i) => {
    const next = new Set(set);
    if (next.has(i)) next.delete(i); else next.add(i);
    setter(next);
  };

  return (
    <aside className="qmx-drill" aria-labelledby={`${meta.id}-drill`}>
      <div className="qmx-drill__head">
        <div>
          <span className="qmx-question__label">Prüfungstraining</span>
          <h3 className="qmx-drill__title" id={`${meta.id}-drill`}>{data.drillTitle ?? 'Erklären, entscheiden, Fallen erkennen'}</h3>
          <p className="qmx-drill__sub">Erst antworten, dann aufdecken. Die Fragen sind eigenes Training, abgeleitet aus Kernaussagen, Prüfungsfokus und typischen Fehlern dieses Kapitels. Sie sind keine Aufgaben aus den Quellen; jede Antwort verweist auf den belegten Abschnitt.</p>
        </div>
        <div className="qmx-drill__tools">
          <span className="qmx-meter" aria-live="polite">
            <span className="qmx-meter__bar" aria-hidden="true"><span style={{ width: `${drill.length ? (known.size / drill.length) * 100 : 0}%` }} /></span>
            {known.size} von {drill.length} sicher
          </span>
          <button type="button" className="qmx-btn" onClick={() => setOpen(allOpen ? new Set() : new Set(drill.map((_, i) => i)))}>
            {allOpen ? 'Alle verbergen' : 'Alle aufdecken'}
          </button>
        </div>
      </div>

      {drill.length > 0 && (
        <div className="qmx-drill__block">
          <div className="qmx-drill__blockhead">
            <span className="qmx-drill__blocktitle">Erklären können</span>
            <span className="qmx-drill__blockhint">Laut formulieren, dann vergleichen</span>
          </div>
          <ol className="qmx-cards" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {drill.map((item, i) => (
              <RecallCard
                key={i}
                item={item}
                index={i}
                sectionTitle={item.ref ? titles[item.ref] : undefined}
                open={open.has(i)}
                known={known.has(i)}
                onToggle={() => toggle(open, setOpen, i)}
                onKnown={() => toggle(known, setKnown, i)}
              />
            ))}
          </ol>
        </div>
      )}

      {claims.length > 0 && (
        <div className="qmx-drill__block">
          <div className="qmx-drill__blockhead">
            <span className="qmx-drill__blocktitle">Stimmt das?</span>
            <span className="qmx-drill__blockhint">Typische Prüfungsfallen und korrekte Aussagen gemischt</span>
          </div>
          <ol className="qmx-cards" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {claims.map((item, i) => <Claim key={i} item={item} />)}
          </ol>
        </div>
      )}
      <p className="qmx-drill__note">Fortschritt wird nur in dieser Ansicht gezählt und nicht gespeichert. Im Druck erscheinen alle Antworten.</p>
    </aside>
  );
}

// Inside the Gesamtansicht every chapter already opens with a ChapterDivider;
// nested chapter frames therefore drop their Aufmacher and keep Lesepfad and
// Prüfungstraining.
const NestedContext = createContext(false);

export function QmOverviewScope({ children }) {
  return <NestedContext.Provider value={true}>{children}</NestedContext.Provider>;
}

export function QmTopic({ meta, children }) {
  const data = editorial[meta.id] ?? {};
  const nested = useContext(NestedContext);
  return (
    <div className={`qmx${nested ? ' qmx--nested' : ''}`} data-topic={meta.id}>
      {data.thesis && !nested && <Lead meta={meta} data={data} />}
      {(meta.sections?.length ?? 0) > 1 && <Route meta={meta} data={data} />}
      <div className="qmx-body">{children}</div>
      <Drill meta={meta} data={data} />
    </div>
  );
}

// Shared chrome for the authored key graphics of this module.
export function QmFigure({ label = 'Schlüsselgrafik', title, note, children }) {
  return (
    <figure className="qmx-fig">
      <figcaption className="qmx-fig__head">
        <span className="qmx-fig__label">{label}</span>
        <p className="qmx-fig__title">{title}</p>
      </figcaption>
      <div className="qmx-fig__body">{children}</div>
      {note && <p className="qmx-fig__note">{note}</p>}
    </figure>
  );
}

export default QmTopic;
