// Lokale Lernbausteine für das Modul Wirtschaftsrecht.
// Sie ersetzen die frühere Karten- und Mermaid-Flut durch wenige, juristisch
// lesbare Formen: Akte (Sachverhalt), Normkarte (Tatbestand → Rechtsfolge),
// Subsumtion (Prüfung → Ergebnis), Fallweg, Merkzettel und Rückblick.
// Alle Farben laufen über tokens.css; Bedeutung wird nie nur über Farbe
// transportiert (Ergebnis-Chips tragen Text + Symbol).
import { useState } from 'react';
import { Check as CheckIcon, X, Minus, ArrowRight, Plus, Scale, FileText, BookmarkCheck } from 'lucide-react';
import './recht.css';

/* ------------------------------------------------------------------ */
/* Hilfen                                                              */
/* ------------------------------------------------------------------ */

// A word like "kein" can negate an exclusion. Only mark an explicit
// yes/no answer unless the author has supplied a verdict for the row.
function verdictTone(text) {
  if (typeof text !== 'string') return 'neutral';
  if (/^ja[.!]?$/i.test(text.trim())) return 'positive';
  if (/^nein[.!]?$/i.test(text.trim())) return 'negative';
  return 'neutral';
}

function splitItem(item) {
  if (typeof item !== 'string') return [item, null];
  const i = item.indexOf(' · ');
  if (i < 0) return [item, null];
  return [item.slice(0, i), item.slice(i + 3)];
}

/* ------------------------------------------------------------------ */
/* Akte: Sachverhalt der Quelle                                       */
/* ------------------------------------------------------------------ */

export function CaseFile({ station, title = 'Sachverhalt', slide, children }) {
  return (
    <figure className="wr-case">
      <div className="wr-case__tab" aria-hidden="true" />
      <figcaption className="wr-case__head">
        <FileText className="wr-case__icon" aria-hidden="true" />
        <span className="wr-case__label">{title}</span>
        {station && <span className="wr-case__meta">Station {station}</span>}
        {slide && <span className="wr-case__meta">{slide}</span>}
      </figcaption>
      <div className="wr-case__body">{children}</div>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Normkarte: Tatbestand → Rechtsfolge                                 */
/* ------------------------------------------------------------------ */

export function Rule({ norm, label, items = [], result, children }) {
  return (
    <article className="wr-rule" aria-label={`${norm}: Tatbestand und Rechtsfolge`}>
      <header className="wr-rule__head">
        <span className="wr-rule__norm">{norm}</span>
        {label && <span className="wr-rule__label">{label}</span>}
      </header>
      {items.length > 0 && (
        <ol className="wr-rule__items">
          {items.map((item, i) => {
            const [head, note] = splitItem(item);
            return (
              <li key={i} className="wr-rule__item">
                <span className="wr-rule__term">{head}</span>
                {note && <span className="wr-rule__note">{note}</span>}
              </li>
            );
          })}
        </ol>
      )}
      {children && <div className="wr-rule__extra">{children}</div>}
      {result && (
        <div className="wr-rule__result">
          <span className="wr-rule__result-label"><ArrowRight aria-hidden="true" />Rechtsfolge</span>
          <span className="wr-rule__result-text">{result}</span>
        </div>
      )}
    </article>
  );
}

export function Rules({ title, source, children }) {
  return (
    <section className="wr-rules" aria-label={title ?? 'Normen'}>
      {title && (
        <p className="wr-rules__title"><Scale aria-hidden="true" />{title}</p>
      )}
      <div className="wr-rules__grid">{children}</div>
      {source && <p className="wr-source">{source}</p>}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Subsumtion: Sachverhalt · Prüfung · Ergebnis                        */
/* ------------------------------------------------------------------ */

function Verdict({ children, tone }) {
  const t = tone ?? verdictTone(children);
  const Icon = t === 'positive' ? CheckIcon : t === 'negative' ? X : Minus;
  return (
    <span className={`wr-verdict wr-verdict--${t}`}>
      <Icon aria-hidden="true" />
      <span>{children}</span>
    </span>
  );
}

export { Verdict };

export function Check({ caption, heads = ['Sachverhalt', 'Prüfung', 'Ergebnis'], rows = [], note }) {
  return (
    <figure className="wr-check">
      {caption && <figcaption className="wr-check__cap">{caption}</figcaption>}
      <div className="wr-check__head" aria-hidden="true">
        <span>{heads[0]}</span><span>{heads[1]}</span><span>{heads[2]}</span>
      </div>
      <ol className="wr-check__rows">
        {rows.map((r, i) => (
          <li key={i} className="wr-check__row">
            <span className="wr-check__fact"><span className="wr-sr">{heads[0]}: </span>{r[0]}</span>
            <span className="wr-check__test"><span className="wr-sr">{heads[1]}: </span>{r[1]}</span>
            <span className="wr-check__res"><span className="wr-sr">{heads[2]}: </span><Verdict tone={r[3]}>{r[2]}</Verdict></span>
          </li>
        ))}
      </ol>
      {note && <p className="wr-check__note">{note}</p>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Fallweg: Schritte mit „+“ (kumulativ) oder „→“ (Folge)              */
/* ------------------------------------------------------------------ */

export function Path({ title, source, steps = [], joins = [], resultLast = true }) {
  return (
    <figure className="wr-path">
      {title && <figcaption className="wr-path__title">{title}</figcaption>}
      <ol className="wr-path__steps">
        {steps.map((s, i) => {
          const join = i > 0 ? (joins[i - 1] ?? '→') : null;
          const isResult = resultLast && i === steps.length - 1 && join === '→';
          return (
            <li key={i} className={`wr-path__step${isResult ? ' wr-path__step--result' : ''}`}>
              {join && (
                <span className={`wr-path__join wr-path__join--${join === '+' ? 'and' : 'then'}`} aria-label={join === '+' ? 'und' : 'daraus folgt'}>
                  {join === '+' ? <Plus aria-hidden="true" /> : <ArrowRight aria-hidden="true" />}
                </span>
              )}
              {Array.isArray(s) ? (
                <span className="wr-path__group">
                  {s.map((g, k) => <span key={k} className="wr-path__box">{g}</span>)}
                </span>
              ) : (
                <span className="wr-path__box">{s}</span>
              )}
            </li>
          );
        })}
      </ol>
      {source && <p className="wr-source">{source}</p>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Merkzettel: Merksätze einer Station                                  */
/* ------------------------------------------------------------------ */

export function Merk({ title = 'Merksätze', items = [], exam = [], source }) {
  const examSet = new Set(exam);
  return (
    <aside className="wr-merk" aria-label={title}>
      <p className="wr-merk__title"><BookmarkCheck aria-hidden="true" />{title}</p>
      <ol className="wr-merk__list">
        {items.map((m, i) => (
          <li key={i} className={`wr-merk__item${examSet.has(i) ? ' wr-merk__item--exam' : ''}`}>
            <span className="wr-merk__n" aria-hidden="true">{i + 1}</span>
            <span className="wr-merk__text">
              {examSet.has(i) && <span className="wr-merk__badge">Prüfungskern</span>}
              {m}
            </span>
          </li>
        ))}
      </ol>
      {source && <p className="wr-source">{source}</p>}
    </aside>
  );
}

/* ------------------------------------------------------------------ */
/* Rückblick: Learnings der Vorlesung davor                             */
/* ------------------------------------------------------------------ */

const REF_AT_END = /\s*\(([^()]*(?:\([^()]*\)[^()]*)*)\)\s*\.?\s*$/;

export function Recap({ title, items = [], source }) {
  return (
    <section className="wr-recap" aria-label={title}>
      {title && <p className="wr-recap__title">{title}</p>}
      <ol className="wr-recap__list">
        {items.map((raw, i) => {
          const m = String(raw).match(/^(\d+)\.\s*(.*)$/s);
          const n = m ? m[1] : String(i + 1);
          let text = m ? m[2] : String(raw);
          let ref = null;
          const r = text.match(REF_AT_END);
          if (r && /§|Art\.|BGB|HGB|GmbHG|AktG|InsO/.test(r[1])) {
            ref = r[1];
            text = text.slice(0, r.index).trim();
          }
          return (
            <li key={i} className="wr-recap__item">
              <span className="wr-recap__n">{n}</span>
              <span className="wr-recap__text">{text}</span>
              {ref && <span className="wr-recap__ref">{ref}</span>}
            </li>
          );
        })}
      </ol>
      {source && <p className="wr-source">{source}</p>}
    </section>
  );
}

/* ------------------------------------------------------------------ */
/* Leitfrage + Normweg                                                   */
/* ------------------------------------------------------------------ */

export function Leitfrage({ question, route = [], children }) {
  return (
    <div className="wr-lead">
      <p className="wr-lead__kicker">Leitfrage</p>
      <p className="wr-lead__q">{question}</p>
      {route.length > 0 && (
        <ol className="wr-lead__route" aria-label="Normweg der Vorlesung">
          {route.map((r, i) => (
            <li key={i}><span>{r}</span></li>
          ))}
        </ol>
      )}
      {children && <div className="wr-lead__extra">{children}</div>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Punkte: kurze Gegenüberstellungen ohne Kartenrahmen                   */
/* ------------------------------------------------------------------ */

export function Points({ title, items = [], source }) {
  return (
    <figure className="wr-points">
      {title && <figcaption className="wr-points__title">{title}</figcaption>}
      <ul className="wr-points__list">
        {items.map((it, i) => <li key={i}>{it}</li>)}
      </ul>
      {source && <p className="wr-source">{source}</p>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Auftakt: Fall der Vorlesung + Lernziele                               */
/* ------------------------------------------------------------------ */

export function Auftakt({ caseTitle = 'Annas Fall heute', goalsTitle = 'Heute lernen Sie …', goals = [], source, children }) {
  return (
    <div className="wr-auftakt">
      <div className="wr-auftakt__case">
        <p className="wr-auftakt__kicker">{caseTitle}</p>
        <div className="wr-auftakt__story">{children}</div>
      </div>
      <div className="wr-auftakt__goals">
        <p className="wr-auftakt__kicker">{goalsTitle}</p>
        <ol>
          {goals.map((g, i) => <li key={i}>{g}</li>)}
        </ol>
      </div>
      {source && <p className="wr-source wr-auftakt__src">{source}</p>}
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* Merkhilfe: kurze Ja/Nein-Reihe                                        */
/* ------------------------------------------------------------------ */

export function Merkhilfe({ title = 'Merkhilfe', items = [], source }) {
  return (
    <figure className="wr-fig wr-mh">
      <figcaption className="wr-mh__title">{title}</figcaption>
      <ul className="wr-mh__list">
        {items.map(([what, verdict, tone], i) => (
          <li key={i} className="wr-mh__item">
            <span className="wr-mh__what">{what}</span>
            <Verdict tone={tone}>{verdict}</Verdict>
          </li>
        ))}
      </ul>
      {source && <p className="wr-source">{source}</p>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Sortierer: Selbsttest über Fälle der Quelle                          */
/* ------------------------------------------------------------------ */

export function Sortierer({ title, lede, options = [], items = [], source }) {
  const [picks, setPicks] = useState({});
  const [showAll, setShowAll] = useState(false);
  const done = Object.keys(picks).length;
  const right = items.filter((it, i) => picks[i] === it.answer).length;
  return (
    <figure className="wr-fig wr-sort">
      <figcaption>
        <p className="wr-fig__title">{title}</p>
        {lede && <p className="wr-fig__lede">{lede}</p>}
      </figcaption>
      <ol className="wr-sort__list">
        {items.map((it, i) => {
          const pick = picks[i];
          const revealed = showAll || pick !== undefined;
          const ok = pick === it.answer;
          return (
            <li key={i} className="wr-sort__item">
              <div className="wr-sort__fact">
                <span className="wr-sort__n">{i + 1}</span>
                <span>{it.fact}</span>
              </div>
              <div className="wr-sort__choices wr-noprint" role="group" aria-label={`Einordnung Fall ${i + 1}`}>
                {options.map(o => (
                  <button
                    key={o}
                    type="button"
                    className="wr-chip"
                    aria-pressed={pick === o}
                    onClick={() => setPicks(p => ({ ...p, [i]: o }))}
                  >
                    {o}
                  </button>
                ))}
              </div>
              <div className={`wr-sort__answer${revealed ? '' : ' wr-sort__answer--hidden'}`} aria-live="polite">
                {pick !== undefined && (
                  <span className={`wr-sort__mark wr-sort__mark--${ok ? 'ok' : 'miss'}`}>
                    {ok ? 'Richtig eingeordnet' : `Ihre Wahl: ${pick}`}
                  </span>
                )}
                <Verdict>{it.answer}</Verdict>
                <span className="wr-sort__reason">{it.reason}</span>
                {it.source && <span className="wr-sort__src">{it.source}</span>}
              </div>
            </li>
          );
        })}
      </ol>
      <div className="wr-sort__foot wr-noprint">
        <span>{done} von {items.length} eingeordnet{done > 0 ? ` · ${right} richtig` : ''}</span>
        <button type="button" className="wr-chip" aria-pressed={showAll} onClick={() => setShowAll(s => !s)}>
          {showAll ? 'Lösungen nur nach Wahl zeigen' : 'Alle Lösungen zeigen'}
        </button>
        {done > 0 && (
          <button type="button" className="wr-chip" onClick={() => setPicks({})}>Zurücksetzen</button>
        )}
      </div>
      {source && <p className="wr-source">{source}</p>}
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Vergleichstabelle mit fester erster Spalte                           */
/* ------------------------------------------------------------------ */

export function Compare({ caption, columns = [], rows = [], source, verdicts = false }) {
  const showVerdict = j => (Array.isArray(verdicts) ? verdicts.includes(j) : verdicts);
  return (
    <figure className="wr-compare">
      {caption && <figcaption className="wr-compare__cap">{caption}</figcaption>}
      <div className="wr-compare__scroll" tabIndex={0} role="region" aria-label={caption ?? 'Vergleich'}>
        <table className="wr-compare__table">
          <thead>
            <tr>{columns.map((c, i) => <th key={i} scope="col">{c}</th>)}</tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                {r.map((cell, j) => (j === 0
                  ? <th key={j} scope="row">{cell}</th>
                  : <td key={j}>{showVerdict(j) ? <Verdict>{cell}</Verdict> : cell}</td>))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {source && <p className="wr-source">{source}</p>}
    </figure>
  );
}
