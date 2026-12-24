import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
import { useEffect, useId, useMemo, useState } from 'react';
import data from './16-ml-em-test-daten.json';
import { Fig } from './13-ml-vertiefung.jsx';
import './13-ml-vertiefung.css';
import './studio-ml2/profil.css';

/*
 * EM-Test-Handout (Motivations- & Arbeitsstil) als Selbsttest.
 * Aussagen, Punkteskala, Auswertungsschlüssel und Typbeschreibungen stammen
 * wörtlich aus dem Handout (Textlayer der PDF, Seiten im Datensatz). Eigene
 * Ergänzungen: automatische Summenbildung, Balken und Füllgrad im Quadrat.
 * Antworten bleiben nur in diesem Browser (localStorage) und werden nicht gesendet.
 */

const SCALE = [
  [0, 'stimme nicht zu/trifft nicht zu'],
  [1, 'stimme wenig zu/trifft wenig zu'],
  [2, 'stimme etwa zur Hälfte zu/trifft etwa zur Hälfte zu'],
  [3, 'stimme überwiegend zu/trifft überwiegend zu'],
  [4, 'stimme absolut zu/trifft absolut zu'],
];
const MAX = 40;
const META = {
  motivation: { title: 'Fragebogen Motivationsstil', pages: 'Handout S. 2–7', model: 'Motivationsquadrat', modelPages: 'S. 10', keyPages: 'S. 8–9' },
  work: { title: 'Fragebogen Arbeitsstil', pages: 'Handout S. 21–26', model: 'Arbeitsstilmodell', modelPages: 'S. 30', keyPages: 'S. 27–29' },
};

function storageKey(kind) { return `studyos-ml-em-test-${kind}`; }

function useAnswers(kind) {
  const [answers, setAnswers] = useState(() => {
    try {
      const raw = window.localStorage.getItem(storageKey(kind));
      const parsed = raw ? JSON.parse(raw) : null;
      if (Array.isArray(parsed) && parsed.length === 80) return parsed;
    } catch { /* ohne Speicher weiter */ }
    return Array(80).fill(null);
  });
  useEffect(() => {
    try { window.localStorage.setItem(storageKey(kind), JSON.stringify(answers)); } catch { /* ignorieren */ }
  }, [kind, answers]);
  return [answers, setAnswers];
}

function scoresOf(kind, answers) {
  return data[kind].groups.map(g => ({
    ...g,
    sum: g.items.reduce((s, n) => s + (answers[n - 1] ?? 0), 0),
    done: g.items.filter(n => answers[n - 1] !== null).length,
  }));
}

/* Achtfelder-Quadrat wie im Handout: acht Dreiecke um den Mittelpunkt, Nummer 1 links oben. */
const SQ = 360;
const C = SQ / 2;
const RIM = [[0, C], [0, 0], [C, 0], [SQ, 0], [SQ, C], [SQ, SQ], [C, SQ], [0, SQ], [0, C]];
const LABEL_POS = [
  { x: 10, y: C - 12, a: 'start' }, { x: C - 10, y: 26, a: 'end' }, { x: C + 10, y: 26, a: 'start' }, { x: SQ - 10, y: C - 12, a: 'end' },
  { x: SQ - 10, y: C + 22, a: 'end' }, { x: C + 10, y: SQ - 30, a: 'start' }, { x: C - 10, y: SQ - 30, a: 'end' }, { x: 10, y: C + 22, a: 'start' },
];
const NUM_POS = [[-58, -22], [-22, -58], [22, -58], [58, -22], [58, 22], [22, 58], [-22, 58], [-58, 22]];

function wrap(label) {
  if (label.length <= 16) return [label];
  // Lange Komposita wie im Handout (S. 10) vor „orientierung“ trennen.
  const parts = label.split(/(?<=[-/ ])/).flatMap(p => {
    const m = p.length > 16 && p.match(/^(.+?)(orientierung.*)$/i);
    return m ? [`${m[1]}-`, m[2]] : [p];
  });
  const lines = [''];
  for (const p of parts) {
    if ((lines[lines.length - 1] + p).length > 16 && lines[lines.length - 1]) lines.push(p.trimStart());
    else lines[lines.length - 1] += p;
  }
  return lines.map(l => l.trim());
}

export function EmQuadrat({ kind, scores, showFill = true }) {
  const id = useId().replace(/[^a-zA-Z0-9]/g, '');
  const groups = scores ?? data[kind].groups.map(g => ({ ...g, sum: 0 }));
  const meta = META[kind];
  return (
    <div className="min-w-0">
      <ReadingGraphic viewBox={`-6 -6 ${SQ + 12} ${SQ + 12}`} className="mlv-svg" style={{ maxWidth: 420, margin: '0 auto' }} role="img" aria-labelledby={`${id}-t ${id}-d`}>
      <title id={`${id}-t`}>{meta.model}</title>
      <desc id={`${id}-d`}>
        {`Quadrat mit acht Dreiecksfeldern um den Mittelpunkt, im Uhrzeigersinn ab links: ${groups.map(g => `${g.nr} ${g.label}${showFill ? ` ${g.sum} von ${MAX} Punkten` : ''}`).join(', ')}.`}
      </desc>
      {groups.map((g, i) => {
        const [a, b] = [RIM[i], RIM[i + 1]];
        const f = showFill ? Math.min(g.sum / MAX, 1) : 0;
        const pa = [C + (a[0] - C) * f, C + (a[1] - C) * f];
        const pb = [C + (b[0] - C) * f, C + (b[1] - C) * f];
        return (
          <g key={g.id}>
            <polygon points={`${C},${C} ${a.join(',')} ${b.join(',')}`} className="mlv-s-tone" strokeWidth="1.5" />
            {f > 0 && <polygon className="mlv-quad__cell" points={`${C},${C} ${pa.join(',')} ${pb.join(',')}`} style={{ fill: 'var(--color-module-purple)', fillOpacity: 0.55 }} />}
          </g>
        );
      })}
      {groups.map((g, i) => {
        const p = LABEL_POS[i];
        const lines = wrap(g.label);
        const up = p.y < C && i !== 1 && i !== 2 ? -(lines.length - 1) * 14 : 0;
        return (
          <g key={`${g.id}-l`}>
            <text x={p.x} y={p.y + up} fontSize="12" fontWeight="650" textAnchor={p.a} className="mlv-s-ink">
              {lines.map((l, j) => <tspan key={j} x={p.x} dy={j ? 14 : 0}>{l}</tspan>)}
            </text>
            <text x={C + NUM_POS[i][0]} y={C + NUM_POS[i][1] + 7} fontSize="20" fontWeight="700" textAnchor="middle" className="mlv-s-ink2">{g.nr}</text>
          </g>
        );
      })}
      </ReadingGraphic>
    </div>
  );
}

export function EmSelbsttest({ kind }) {
  const meta = META[kind];
  const items = data[kind].items;
  const [answers, setAnswers] = useAnswers(kind);
  const [showResult, setShowResult] = useState(true);
  const answered = answers.filter(a => a !== null).length;
  const scores = useMemo(() => scoresOf(kind, answers), [kind, answers]);
  const ranked = [...scores].sort((a, b) => b.sum - a.sum);
  const top = new Set(answered ? ranked.slice(0, kind === 'work' ? 3 : 1).filter(g => g.sum > 0).map(g => g.id) : []);
  const set = (i, value) => setAnswers(prev => prev.map((v, index) => index === i ? value : v));
  const test = useId();
  const next = answers.indexOf(null);
  function jump(index) {
    const row = document.getElementById(test + '-' + index);
    row?.scrollIntoView({ block: 'center' });
    row?.querySelector('[role="radio"][tabindex="0"]')?.focus({ preventScroll: true });
  }
  function step(event, i, index) {
    const n = SCALE.length;
    const target = {
      ArrowRight: (index + 1) % n, ArrowDown: (index + 1) % n,
      ArrowLeft: (index + n - 1) % n, ArrowUp: (index + n - 1) % n,
      Home: 0, End: n - 1,
    }[event.key];
    if (target === undefined) return;
    event.preventDefault();
    event.currentTarget.parentElement.querySelectorAll('[role="radio"]')[target].focus();
    set(i, SCALE[target][0]);
  }

  return (
    <Fig kicker="Selbsttest" title={`${meta.title} · 80 Aussagen`} foot={<>Aussagen und Skala: EM-Test-Handout, {meta.pages}. Summen nach dem Auswertungsschlüssel {meta.keyPages}. Automatische Addition, Balken und Füllgrad (Summe ÷ 40 mögliche Punkte) sind <b>eigene Ergänzungen</b>; das Handout trägt die Summen von Hand ein. Antworten werden nur lokal in diesem Browser gespeichert.</>}>
      <div className="mlv" style={{ margin: '-1rem' }}>
        <div className="mlv-test__bar">
          <span className="mlv-test__progress">
            <span className="mlv-test__meter" aria-hidden="true"><span style={{ width: `${(answered / 80) * 100}%` }} /></span>
            {answered} von 80 bewertet
          </span>
          <span style={{ display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            <button type="button" className="mlv-btn" aria-pressed={showResult} onClick={() => setShowResult(s => !s)}>{showResult ? 'Auswertung ausblenden' : 'Auswertung zeigen'}</button>
            <button type="button" className="mlv-btn" onClick={() => setAnswers(Array(80).fill(null))} disabled={!answered}>Zurücksetzen</button>
          </span>
        </div>
        <div className="mlv-test__scale" aria-label="Punkteskala">
          {SCALE.map(([v, l]) => <span key={v}><b>{v}</b> {v === 1 ? 'Punkt' : 'Punkte'} – {l}</span>)}
        </div>
        {showResult && (
          <div className="mlv-result" style={{ borderBottom: '1px solid var(--mlv-line)' }}>
            <EmQuadrat kind={kind} scores={scores} />
            <div style={{ display: 'grid', gap: '0.75rem', alignContent: 'start' }}>
              <ol className="mlv-bars" aria-label="Summen je Richtung">
                {scores.map(g => (
                  <li key={g.id} className="mlv-bar" data-top={top.has(g.id)}>
                    <span className="mlv-bar__n">{g.nr}</span>
                    <span className="mlv-bar__l">
                      <span>{g.label}{g.done < 10 && <span style={{ color: 'var(--mlv-ink-3)' }}> · {g.done}/10</span>}</span>
                      <span className="mlv-bar__track" aria-hidden="true"><span className="mlv-bar__fill" style={{ display: 'block', width: `${(g.sum / MAX) * 100}%` }} /></span>
                    </span>
                    <span className="mlv-bar__v">{g.sum}<small> /40</small></span>
                  </li>
                ))}
              </ol>
              <p style={{ margin: 0, fontSize: '0.8125rem', color: 'var(--mlv-ink-2)', lineHeight: 1.5 }}>
                {answered < 80
                  ? 'Zwischenstand: Unbewertete Aussagen zählen mit 0 Punkten. Erst nach allen 80 Aussagen ist die Summe mit dem Handout vergleichbar.'
                  : kind === 'work'
                    ? 'Laut Handout S. 27 sind in der Regel die zwei oder drei „Typen“ mit der höchsten Punktzahl für das tägliche Arbeitsverhalten wichtig; sie sind hervorgehoben.'
                    : 'Laut Handout S. 8 ist festzustellen, in welcher Motivationsrichtung die meisten Punkte erreicht wurden; sie ist hervorgehoben.'}
                {' '}Das Ergebnis sagt laut Handout nichts über die Eignung zur Führungskraft aus.
              </p>
            </div>
          </div>
        )}
        <nav className="v2-ml2-sprung mlv-screen-only" aria-label={meta.title + ' · Aussagen auswählen'}>
          <button type="button" disabled={next < 0} onClick={() => jump(next)}>
            {next < 0 ? 'Alle Aussagen bewertet' : 'Zur ersten offenen Aussage · ' + (next + 1)}
          </button>
          <div>
            {Array.from({ length: 8 }, (_, j) => {
              const start = j * 10;
              const done = answers.slice(start, start + 10).filter(a => a !== null).length;
              return (
                <button type="button" key={j} onClick={() => jump(start)}>
                  {start + 1}–{start + 10}
                  <span>{done}/10</span>
                  <i style={{ width: done * 10 + '%' }} />
                </button>
              );
            })}
          </div>
        </nav>
        {Array.from({ length: 8 }, (_, j) => (
          <section className="v2-ml2-testblock" key={j}>
            <h5>Aussagen {j * 10 + 1}–{j * 10 + 10}</h5>
            <ol className="mlv-items" start={j * 10 + 1}>
              {items.slice(j * 10, j * 10 + 10).map(it => {
                const i = it.n - 1;
                return (
                  <li key={it.n} id={test + '-' + i} data-done={answers[i] !== null} className="mlv-item">
                    <span className="mlv-item__n">{it.n}.</span>
                    <p className="mlv-item__t">{it.text}</p>
                    <span className="mlv-item__pts" role="radiogroup" aria-label={`Punkte für Aussage ${it.n}`}>
                      {SCALE.map(([v, l], index) => (
                        <button key={v} type="button" role="radio"
                          tabIndex={(answers[i] ?? SCALE[0][0]) === v ? 0 : -1}
                          onKeyDown={event => step(event, i, index)}
                          aria-checked={answers[i] === v} aria-label={`${v} – ${l}`} title={l} className="mlv-pt mlv-screen-only" onClick={() => set(i, answers[i] === v ? null : v)}>{v}</button>
                      ))}
                      <span className="mlv-print-only" style={{ fontSize: '0.8125rem' }}>Punkte: ____</span>
                    </span>
                  </li>
                );
              })}
            </ol>
          </section>
        ))}
      </div>
    </Fig>
  );
}

export function EmSchluessel({ kind }) {
  const meta = META[kind];
  return (
    <Fig kicker="Auswertungsschlüssel" title={kind === 'work' ? 'Arbeitsstilprofil · Aussagen je Typenbereich' : 'Motivationsprofil · Aussagen je Motivationsrichtung'}
      foot={<>EM-Test-Handout, {meta.keyPages}. Je Zeile zehn Aussagen; Summe 0–40 Punkte (Herleitung: 10 × höchstens 4 Punkte). Jede der 80 Aussagen gehört genau einer Zeile an.</>}>
      <dl className="v2-ml2-schluessel">
        {data[kind].groups.map(g => (
          <div key={g.id}>
            <dt><a href={'#em-' + kind + '-' + g.id}>{g.nr}. {g.label}</a></dt>
            <dd>{g.items.map(n => <span key={n}>{n}</span>)}</dd>
          </div>
        ))}
      </dl>
    </Fig>
  );
}

export function EmTypen({ kind }) {
  return (
    <div className="v2-ml2 v2-ml2-typen">
      <nav aria-label={META[kind].title + ' · Beschreibungen'}>
        {data[kind].groups.map(g => <a key={g.id} href={'#em-' + kind + '-' + g.id}>{g.nr} · {g.label}</a>)}
      </nav>
      {data[kind].groups.map(g => (
        <article key={g.id} aria-labelledby={'em-' + kind + '-' + g.id}>
          <header>
            <h4 id={'em-' + kind + '-' + g.id}>{g.nr}. {g.label}</h4>
            <p>Handout {g.pages}</p>
            <p>Aussagen {g.items.join(', ')}</p>
          </header>
          <div>{g.text.map((p, i) => <p key={i}>{p}</p>)}</div>
        </article>
      ))}
    </div>
  );
}
