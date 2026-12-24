import { useMemo, useState } from 'react';
import { editorial } from './editorial.js';
import './ml-editorial.css';

// Editorial frame for every Multidimensional-Leadership topic. It wraps the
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
    <header className="mlx-lead">
      <div>
        <div className="mlx-kicker">
          <span className="mlx-kicker__chip" aria-hidden="true">{data.chip}</span>
          <span>{data.kicker}</span>
        </div>
        <p className="mlx-thesis">{data.thesis}</p>
        <p className="mlx-lede">{data.lede}</p>
      </div>
      <aside className="mlx-question" aria-label="Leitfrage des Kapitels">
        <span className="mlx-question__label">Leitfrage</span>
        <p className="mlx-question__text">{data.question}</p>
        <p className="mlx-question__facts">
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
    <nav className="mlx-route" aria-label="Lesepfad durch das Kapitel">
      <div className="mlx-route__head">
        <span className="mlx-route__title">Lesepfad</span>
        <span className="mlx-route__hint">{data.routeHint ?? 'Jede Station springt direkt zum Abschnitt.'}</span>
      </div>
      <ol>
        {sections.map((s, i) => (
          <li key={s.id}>
            <button type="button" className="mlx-route__item" onClick={() => scrollToSection(s.id)}>
              <span className="mlx-route__num" aria-hidden="true">{pad(i + 1)}</span>
              <span className="mlx-route__name">{s.title}</span>
              {data.route?.[s.id] && <span className="mlx-route__gist">{data.route[s.id]}</span>}
              {s.pages && <span className="mlx-route__pages">{s.pages}</span>}
            </button>
          </li>
        ))}
      </ol>
    </nav>
  );
}

function RecallCard({ item, index, sectionTitle, open, known, onToggle, onKnown }) {
  return (
    <li className="mlx-card" data-state={known ? 'known' : undefined}>
      <div className="mlx-card__q">
        <span className="mlx-card__n" aria-hidden="true">{pad(index + 1)}</span>
        <p className="mlx-card__qt">{item.q}</p>
      </div>
      <p className={`mlx-card__a${open ? '' : ' mlx-hide-screen'}`}>{item.a}</p>
      <div className="mlx-card__row">
        <button type="button" className="mlx-btn" aria-expanded={open} onClick={onToggle}>
          {open ? 'Antwort verbergen' : 'Antwort zeigen'}
        </button>
        {open && (
          <button type="button" className="mlx-btn" aria-pressed={known} onClick={onKnown}>
            {known ? 'Sicher ✓' : 'Als sicher markieren'}
          </button>
        )}
        {item.ref && (
          <button type="button" className="mlx-btn mlx-btn--quiet" onClick={() => scrollToSection(item.ref)}>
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
    <li className="mlx-claim">
      <p className="mlx-claim__text">„{item.claim}“</p>
      <div className="mlx-card__row" role="group" aria-label="Aussage bewerten">
        <button type="button" className="mlx-btn" aria-pressed={pick === true} onClick={() => setPick(true)}>Stimmt</button>
        <button type="button" className="mlx-btn" aria-pressed={pick === false} onClick={() => setPick(false)}>Stimmt nicht</button>
      </div>
      {answered && (
        <p className="mlx-verdict" data-hit={hit} aria-live="polite">
          <b>{hit ? 'Richtig erkannt.' : 'Noch einmal ansehen.'}</b>{' '}
          Die Aussage {item.true ? 'stimmt' : 'stimmt nicht'}. {item.why}
        </p>
      )}
      <p className="mlx-verdict mlx-print-only">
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
    <aside className="mlx-drill" aria-labelledby={`${meta.id}-drill`}>
      <div className="mlx-drill__head">
        <div>
          <span className="mlx-question__label">Prüfungstraining</span>
          <h3 className="mlx-drill__title" id={`${meta.id}-drill`}>{data.drillTitle ?? 'Erklären, entscheiden, Fallen erkennen'}</h3>
          <p className="mlx-drill__sub">Erst antworten, dann aufdecken. Die Fragen sind eigenes Training, abgeleitet aus Kernaussagen, Prüfungsfokus und typischen Fehlern dieses Kapitels. Sie sind keine Aufgaben aus den Quellen; jede Antwort verweist auf den belegten Abschnitt.</p>
        </div>
        <div className="mlx-drill__tools">
          <span className="mlx-meter" aria-live="polite">
            <span className="mlx-meter__bar" aria-hidden="true"><span style={{ width: `${drill.length ? (known.size / drill.length) * 100 : 0}%` }} /></span>
            {known.size} von {drill.length} sicher
          </span>
          <button type="button" className="mlx-btn" onClick={() => setOpen(allOpen ? new Set() : new Set(drill.map((_, i) => i)))}>
            {allOpen ? 'Alle verbergen' : 'Alle aufdecken'}
          </button>
        </div>
      </div>

      {drill.length > 0 && (
        <div className="mlx-drill__block">
          <div className="mlx-drill__blockhead">
            <span className="mlx-drill__blocktitle">Erklären können</span>
            <span className="mlx-drill__blockhint">Laut formulieren, dann vergleichen</span>
          </div>
          <ol className="mlx-cards" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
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
        <div className="mlx-drill__block">
          <div className="mlx-drill__blockhead">
            <span className="mlx-drill__blocktitle">Stimmt das?</span>
            <span className="mlx-drill__blockhint">Typische Prüfungsfallen und korrekte Aussagen gemischt</span>
          </div>
          <ol className="mlx-cards" style={{ listStyle: 'none', margin: 0, padding: 0 }}>
            {claims.map((item, i) => <Claim key={i} item={item} />)}
          </ol>
        </div>
      )}
      <p className="mlx-drill__note">Fortschritt wird nur in dieser Ansicht gezählt und nicht gespeichert. Im Druck erscheinen alle Antworten.</p>
    </aside>
  );
}

export function MlTopic({ meta, children }) {
  const data = editorial[meta.id] ?? {};
  return (
    <div className="mlx" data-topic={meta.id}>
      {data.thesis && <Lead meta={meta} data={data} />}
      {(meta.sections?.length ?? 0) > 1 && <Route meta={meta} data={data} />}
      <div className="mlx-body">{children}</div>
      <Drill meta={meta} data={data} />
    </div>
  );
}

// Shared chrome for the authored key graphics of this module.
export function MlFigure({ label = 'Schlüsselgrafik', title, note, children }) {
  return (
    <figure className="mlx-fig">
      <figcaption className="mlx-fig__head">
        <span className="mlx-fig__label">{label}</span>
        <p className="mlx-fig__title">{title}</p>
      </figcaption>
      <div className="mlx-fig__body">{children}</div>
      {note && <p className="mlx-fig__note">{note}</p>}
    </figure>
  );
}

export default MlTopic;
