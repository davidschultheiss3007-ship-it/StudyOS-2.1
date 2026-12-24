import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 6 · Hypothesentests: eigene didaktische Visualisierungen.
// Alle Testwerte stammen aus den gedruckten R-Ausgaben der Folien 285–287.
// Nachgerechnete Größen (kritische Werte, p-Werte, Standardfehler) sind als
// Herleitung gekennzeichnet und reproduzieren die gedruckten Werte.
import { useMemo, useState } from 'react';
import { LabFigure, Segmented, Readout, Steps, Tex } from './LabKit.jsx';
import { tPdf, tQuantile, tTwoSidedP, normPdf, normCdf, de, deSig } from './stat.js';

const T_CASES = {
  nv1: { label: 'nv1', long: 'Stichprobe nv1 · Folie 285', t: 0.33219, df: 99, p: 0.7404, pText: '0,7404', est: 0.03127271, estLabel: 'mean of x', ci: [-0.1555232, 0.2180686], h0: 'H_0:\\mu=0' },
  nv2: { label: 'nv2', long: 'Stichprobe nv2 · Folie 285', t: -0.77014, df: 99, p: 0.443, pText: '0,443', est: -0.07307165, estLabel: 'mean of x', ci: [-0.2613355, 0.1151922], h0: 'H_0:\\mu=0' },
  welch: { label: 'Welch', long: 'nv1 gegen nv2 · Folie 286', t: 0.78067, df: 197.99, p: 0.4359, pText: '0,4359', est: 0.03127271 + 0.07307165, estLabel: 'Differenz der Mittelwerte (aus den gedruckten Mittelwerten)', ci: [-0.1592345, 0.3679232], h0: 'H_0:\\mu_{NV1}=\\mu_{NV2}' },
  aapl: { label: 'Apple', long: 'AAPL.return · Folie 287', t: 3.4053, df: 3774, p: 0.0006678, pText: '0,0006678', est: 0.00112333, estLabel: 'mean of x', ci: [0.0004765784, 0.0017700808], h0: 'H_0:\\mu_{Apple}=0' },
};

const CASE_OPTIONS = Object.entries(T_CASES).map(([value, c]) => ({ value, label: c.label }));

/* ------------------------------------------------------------------ */
/* Gericht ↔ Hypothesentest                                            */
/* ------------------------------------------------------------------ */
const COURT_ROWS = [
  { court: 'Unschuldsvermutung', courtText: 'Der Angeklagte ist unschuldig.', test: 'Nullhypothese H0', testText: 'Übliche Aussage bzw. Status quo; Ausgangspunkt der Bewertung der gesammelten Daten.' },
  { court: 'Anklage', courtText: 'Der Angeklagte ist schuldig. Die Beweislast liegt bei der Anklage.', test: 'Alternativhypothese H1', testText: 'Unübliche Aussage, für die Belege gesammelt werden.' },
  { court: 'Beweise präsentieren', courtText: 'Belege vor Gericht vorlegen.', test: 'Daten sammeln', testText: 'Leitfrage: Können diese Daten plausibel zufällig entstanden sein, wenn H0 stimmt?' },
  { court: 'Urteil „schuldig“', courtText: 'Die Beweise reichen aus.', test: 'H0 verwerfen', testText: 'Sehr unwahrscheinliche Daten sprechen gegen H0 – die Schwelle wird vorher festgelegt.', id: true },
  { court: 'Urteil „nicht schuldig“', courtText: 'Kein Beweis der Unschuld.', test: 'H0 nicht verwerfen', testText: 'Kein Beweis von H0. Folie 278: nicht von „Annahme der Nullhypothese“ sprechen.', id: true },
];

export function CourtMap() {
  return (
    <LabFigure
      title="Gerichtsverfahren und Hypothesentest folgen derselben Logik"
      tags={['quelle']}
      lead="Die Quelle erklärt den Test über eine Gerichtsverhandlung. Lies jede Zeile von links nach rechts: Was im Gericht gilt, hat im Test eine genaue Entsprechung."
      summary="H0 gilt, bis die Daten sie unplausibel machen. „Nicht verwerfen“ ist wie „nicht schuldig“ – kein Beweis der Unschuld."
      source="Folien 277–278 · V26-12-10"
    >
      <div className="dsl-map" role="table" aria-label="Zuordnung Gericht zu Hypothesentest">
        <div className="dsl-map__h" role="columnheader">Gerichtsverfahren</div>
        <div aria-hidden="true" />
        <div className="dsl-map__h" role="columnheader">Hypothesentest</div>
        {COURT_ROWS.map((r) => (
          <div key={r.court} role="row" style={{ display: 'contents' }}>
            <div className="dsl-map__cell" role="cell"><b>{r.court}</b>{r.courtText}</div>
            <div className="dsl-map__arrow" aria-hidden="true">→</div>
            <div className={`dsl-map__cell${r.id ? ' is-id' : ''}`} role="cell"><b>{r.test}</b>{r.testText}</div>
          </div>
        ))}
      </div>
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Zwei Entscheidungswege                                              */
/* ------------------------------------------------------------------ */
export function TestRoutes() {
  return (
    <LabFigure
      title="Zwei Wege zur selben Testentscheidung"
      tags={['quelle']}
      lead="Folie 280 entscheidet über den kritischen Wert, Folie 283 über den p-Wert. Die ersten beiden Schritte sind identisch; beide Wege führen bei gleichem α zur gleichen Entscheidung."
      summary="Kritischer Wert: Prüfgröße mit Grenze vergleichen. p-Wert: Wahrscheinlichkeit mit α vergleichen."
      source="Folien 280 und 283 · V26-12-10"
    >
      <div className="dsl-routes">
        <div className="dsl-route">
          <h4>Weg A · kritischer Wert (Folie 280)</h4>
          <ol>
            <li className="is-shared"><span>1</span><span><b>Hypothesen</b> H0 und H1 formulieren.</span></li>
            <li className="is-shared"><span>2</span><span><b>Testniveau α</b> bestimmen: zulässige Fehlerwahrscheinlichkeit vor dem Test wählen, z. B. 0,05 oder 0,01.</span></li>
            <li><span>3</span><span><b>Prüfgröße</b> (Teststatistik) aus der Stichprobe berechnen und ihre Verteilung ermitteln.</span></li>
            <li><span>4</span><span><b>Kritischen Wert</b> aus der Verteilung und α bestimmen: die Grenze, deren Unter- oder Überschreiten zur Ablehnung führt. Zweiseitiger t-Test bei α = 0,05: 97,5%-Quantil mit n − 1 Freiheitsgraden (Folie 281).</span></li>
            <li><span>5</span><span><b>Vergleichen und entscheiden:</b> Prüfgröße mit kritischem Wert vergleichen; jenseits der Grenze wird H0 verworfen.</span></li>
          </ol>
        </div>
        <div className="dsl-route">
          <h4>Weg B · p-Wert (Folie 283)</h4>
          <ol>
            <li className="is-shared"><span>1</span><span><b>Hypothesen</b> H0 und H1 formulieren.</span></li>
            <li className="is-shared"><span>2</span><span><b>Testniveau α</b> festlegen, z. B. 0,05 oder 0,01.</span></li>
            <li><span>3</span><span><b>p-Wert</b> berechnen – Statistiksoftware liefert ihn aus der Stichprobe.</span></li>
            <li><span>4</span><span><b>Vergleichen:</b> <Tex expr="p<\alpha\Rightarrow H_0" /> ablehnen; sonst H0 nicht verwerfen.</span></li>
          </ol>
        </div>
        <div className="dsl-routes__join">Gleiche Daten, gleiches α ⇒ gleiche Entscheidung. Der p-Wert zeigt zusätzlich, <b>wie knapp</b> sie ausfällt.</div>
      </div>
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Interaktives t-Test-Labor                                           */
/* ------------------------------------------------------------------ */
const W = 720;
const H = 290;
const PAD = { l: 28, r: 28, t: 26, b: 44 };
const XMIN = -4.5;
const XMAX = 4.5;
const sx = (x) => PAD.l + ((x - XMIN) / (XMAX - XMIN)) * (W - PAD.l - PAD.r);

function areaPath(fn, a, b, ymax, sy) {
  const n = 80;
  const lo = Math.max(a, XMIN);
  const hi = Math.min(b, XMAX);
  if (hi <= lo) return '';
  let d = `M${sx(lo).toFixed(1)},${sy(0).toFixed(1)}`;
  for (let i = 0; i <= n; i += 1) {
    const x = lo + ((hi - lo) * i) / n;
    d += ` L${sx(x).toFixed(1)},${sy(fn(x)).toFixed(1)}`;
  }
  return `${d} L${sx(hi).toFixed(1)},${sy(0).toFixed(1)} Z`;
}

export function TTestLab({ initial = 'nv1' }) {
  const [key, setKey] = useState(initial);
  const [alpha, setAlpha] = useState(0.05);
  const c = T_CASES[key];
  const q = useMemo(() => tQuantile(1 - alpha / 2, c.df), [alpha, c.df]);
  const pCalc = useMemo(() => tTwoSidedP(c.t, c.df), [c]);
  const fn = (x) => tPdf(x, c.df);
  const ymax = fn(0) * 1.12;
  const sy = (y) => H - PAD.b - (y / ymax) * (H - PAD.t - PAD.b);
  const reject = Math.abs(c.t) > q;
  const tAbs = Math.abs(c.t);
  const tClamped = Math.max(XMIN + 0.05, Math.min(XMAX - 0.05, c.t));

  let curve = '';
  for (let i = 0; i <= 240; i += 1) {
    const x = XMIN + ((XMAX - XMIN) * i) / 240;
    curve += `${i ? 'L' : 'M'}${sx(x).toFixed(1)},${sy(fn(x)).toFixed(1)} `;
  }
  const ticks = [-4, -3, -2, -1, 0, 1, 2, 3, 4];
  const alphaLabel = alpha === 0.05 ? '0,05' : '0,01';

  return (
    <LabFigure
      title="t-Test-Labor: Prüfgröße, kritischer Wert und p-Wert in einem Bild"
      tags={['interaktiv', 'herleitung']}
      lead="Wähle einen der vier Tests aus den Folien 285–287 und ein Testniveau. Orange: Ablehnbereich bei α (Weg A). Blau schraffiert: p-Wert, also die Fläche mindestens so extremer Prüfgrößen unter H0 (Weg B)."
      summary={`${c.long}: t = ${de(c.t, 5).replace(/0+$/, '')}, df = ${de(c.df, c.df % 1 ? 2 : 0)}. |t| ${reject ? 'liegt jenseits' : 'liegt innerhalb'} von ±${de(q, 3)}; p = ${c.pText} ${c.p < alpha ? 'kleiner' : 'größer'} als α = ${alphaLabel} ⇒ H0 ${reject ? 'verwerfen' : 'nicht verwerfen'}.`}
      source="t, df und p: gedruckte R-Ausgaben, Folien 285–287. Kritischer Wert und nachgerechneter p-Wert: Herleitung aus der t-Verteilung."
    >
      <div className="dsl-controls">
        <Segmented label="Test" options={CASE_OPTIONS} value={key} onChange={setKey} />
        <Segmented label="Testniveau" options={[{ value: 0.05, label: '0,05' }, { value: 0.01, label: '0,01' }]} value={alpha} onChange={setAlpha} />
      </div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`t-Verteilung mit ${c.df} Freiheitsgraden, kritische Werte plus minus ${de(q, 3)}, beobachtete Prüfgröße ${de(c.t, 3)}`}>
        <defs>
          <pattern id="dsl-hatch-p" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
            <rect width="6" height="6" fill="var(--color-accent)" opacity="0.14" />
            <line x1="0" y1="0" x2="0" y2="6" stroke="var(--color-accent)" strokeWidth="2" opacity="0.55" />
          </pattern>
        </defs>
        <line className="dsl-axis" x1={PAD.l} x2={W - PAD.r} y1={sy(0)} y2={sy(0)} />
        {ticks.map((t) => (
          <g key={t}>
            <line className="dsl-axis" x1={sx(t)} x2={sx(t)} y1={sy(0)} y2={sy(0) + 5} />
            <text x={sx(t)} y={sy(0) + 19} textAnchor="middle" className="dsl-t-mono">{t.toString().replace('-', '−')}</text>
          </g>
        ))}
        <text x={W - PAD.r} y={H - 6} textAnchor="end">Prüfgröße t</text>
        {/* Ablehnbereiche */}
        <path d={areaPath(fn, XMIN, -q, ymax, sy)} fill="var(--color-module-orange)" opacity="0.32" />
        <path d={areaPath(fn, q, XMAX, ymax, sy)} fill="var(--color-module-orange)" opacity="0.32" />
        {/* p-Wert */}
        <path d={areaPath(fn, XMIN, -tAbs, ymax, sy)} fill="url(#dsl-hatch-p)" />
        <path d={areaPath(fn, tAbs, XMAX, ymax, sy)} fill="url(#dsl-hatch-p)" />
        <path d={curve} fill="none" stroke="var(--color-text-primary)" strokeWidth="2" />
        {/* kritische Werte */}
        {[-q, q].map((v, i) => (
          <g key={i}>
            <line x1={sx(v)} x2={sx(v)} y1={sy(0)} y2={PAD.t + 18} stroke="var(--color-module-orange)" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x={sx(v)} y={PAD.t + 12} textAnchor="middle" className="dsl-t-mono dsl-t-strong">{`${i ? '+' : '−'}${de(q, 3)}`}</text>
          </g>
        ))}
        {/* beobachtete Prüfgröße */}
        <line x1={sx(tClamped)} x2={sx(tClamped)} y1={sy(0)} y2={sy(fn(c.t)) - 30} stroke="var(--color-accent)" strokeWidth="2.5" />
        <circle cx={sx(tClamped)} cy={sy(0)} r="5" fill="var(--color-accent)" />
        <text x={sx(tClamped) + (c.t > 3 ? -8 : 8)} y={sy(fn(c.t)) - 34} textAnchor={c.t > 3 ? 'end' : 'start'} className="dsl-t-strong">
          {`t = ${de(c.t, 5).replace(/0+$/, '')}`}
        </text>
        <text x={sx(XMIN)} y={PAD.t + 12} textAnchor="start" className="dsl-t-strong">H0-Verteilung</text>
        <text x={sx(XMIN)} y={PAD.t + 28} textAnchor="start">{`t mit ${de(c.df, c.df % 1 ? 2 : 0)} Freiheitsgraden`}</text>
      </ReadingGraphic>
      <Readout items={[
        { label: 'Hypothese', value: <Tex expr={c.h0} /> },
        { label: `kritischer Wert t(1−α/2) · berechnet`, value: `±${de(q, 4)}` },
        { label: 'p-Wert · gedruckt', value: c.pText },
        { label: 'p-Wert · nachgerechnet', value: deSig(pCalc, 4) },
        { label: 'Entscheidung', value: reject ? `H0 verwerfen (p kleiner α = ${alphaLabel})` : `H0 nicht verwerfen (p größer α = ${alphaLabel})`, decision: true },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Konfidenzintervalle gegen null                                     */
/* ------------------------------------------------------------------ */
function CiRow({ c }) {
  const [lo, hi] = c.ci;
  const m = Math.max(Math.abs(lo), Math.abs(hi)) * 1.18;
  const w = 380;
  const x = (v) => 34 + ((v + m) / (2 * m)) * (w - 68);
  const contains = lo <= 0 && hi >= 0;
  const digits = Math.abs(hi) < 0.01 ? 7 : 4;
  return (
    <div className="dsl-ci-row">
      <div className="dsl-ci-row__name">{c.long}<small>{contains ? 'enthält 0 → H0 nicht verwerfen' : 'enthält 0 nicht → H0 verwerfen'}</small></div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 -8 ${w} 64`} role="img" aria-label={`95-Prozent-Konfidenzintervall von ${de(lo, digits)} bis ${de(hi, digits)}, ${contains ? 'enthält null' : 'enthält null nicht'}`}>
        <line className="dsl-axis" x1="34" x2={w - 34} y1="30" y2="30" />
        <line x1={x(0)} x2={x(0)} y1="10" y2="46" stroke="var(--color-text-primary)" strokeWidth="1.5" strokeDasharray="3 3" />
        <text x={x(0)} y="8" textAnchor="middle" className="dsl-t-strong">0</text>
        <line x1={x(lo)} x2={x(hi)} y1="30" y2="30" stroke={contains ? 'var(--color-text-muted)' : 'var(--color-module-orange)'} strokeWidth="6" strokeLinecap="round" />
        <circle cx={x(c.est)} cy="30" r="5.5" fill="var(--color-bg-card)" stroke="var(--color-text-primary)" strokeWidth="2" />
        <text x={x(lo)} y="50" textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 11 }}>{de(lo, digits)}</text>
        <text x={x(hi)} y="50" textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 11 }}>{de(hi, digits)}</text>
      </ReadingGraphic>
    </div>
  );
}

export function CiStrip() {
  return (
    <LabFigure
      title="Die vier gedruckten 95%-Konfidenzintervalle – liegt die Null darin?"
      tags={['quelle']}
      lead="Jede Zeile hat ihre eigene, um null zentrierte Skala, weil sich Simulation (Größenordnung 0,1) und Tagesrenditen (Größenordnung 0,001) stark unterscheiden. Punkt = Schätzwert, Balken = Intervall."
      summary="Nur das Apple-Intervall schließt die Null aus – passend zum einzigen p-Wert unter 0,05."
      source="Gedruckte Intervalle, Folien 285–287. Welch-Schätzwert = Differenz der gedruckten Mittelwerte (Herleitung)."
    >
      {Object.values(T_CASES).map((c) => <CiRow key={c.label} c={c} />)}
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Rechenweg: vom Output zum Intervall                                 */
/* ------------------------------------------------------------------ */
function f(x, d) { return de(x, d).replace('-', '−'); }

export function TTestRechenweg({ initial = 'nv1' }) {
  const [key, setKey] = useState(initial);
  const c = T_CASES[key];
  const q = tQuantile(0.975, c.df);
  const se = c.est / c.t;
  const d = key === 'aapl' ? 8 : 6;
  const dfTxt = de(c.df, c.df % 1 ? 2 : 0);
  const steps = [
    { label: 'Gedruckte Werte ablesen', note: `Aus der Ausgabe: Schätzwert (${c.estLabel}), Prüfgröße t und Freiheitsgrade df.`, expr: `\\bar x=${f(c.est, d)},\\quad t=${f(c.t, 5)},\\quad df=${dfTxt}` },
    { label: 'Standardfehler zurückrechnen', note: 'Unter H0 ist der Vergleichswert null, also gilt t = Schätzwert / Standardfehler. Umgestellt nach dem Standardfehler (Herleitung, nicht gedruckt):', expr: `\\widehat{se}=\\frac{\\bar x}{t}=\\frac{${f(c.est, d)}}{${f(c.t, 5)}}=${f(se, d)}` },
    { label: 'Kritischen Wert der t-Verteilung bestimmen', note: 'Zweiseitig bei α = 0,05: das 97,5%-Quantil – in R qt(0.975, df).', expr: `t_{0{,}975;\\,${dfTxt}}=${f(q, 5)}` },
    {
      label: 'Konfidenzintervall nachbauen',
      expr: `${f(c.est, d)}\\pm${f(q, 4)}\\cdot${f(se, d)}=[${f(c.est - q * se, 7)};\\;${f(c.est + q * se, 7)}]`,
      checks: [{ label: 'gedruckt:', value: `[${f(c.ci[0], 7)}; ${f(c.ci[1], 7)}]` }],
      note: 'Die Rechnung trifft die gedruckten Grenzen bis auf Rundung in der siebten Stelle – der R-Output ist in sich stimmig.',
    },
    {
      label: 'Entscheiden – beide Wege',
      expr: `|t|=${f(Math.abs(c.t), 5)}\\;${Math.abs(c.t) > q ? '>' : '<'}\\;${f(q, 4)}\\qquad p=${c.pText.replace(',', '{,}')}\\;${c.p < 0.05 ? '<' : '>'}\\;0{,}05`,
      note: Math.abs(c.t) > q ? 'Prüfgröße im Ablehnbereich und p kleiner α: H0 wird verworfen; das Intervall enthält null nicht.' : 'Prüfgröße innerhalb der kritischen Grenzen und p größer α: H0 wird nicht verworfen; das Intervall enthält null.',
    },
  ];
  return (
    <LabFigure
      title="Rechenweg: Was in einer t.test-Ausgabe zusammenhängt"
      tags={['herleitung', 'interaktiv']}
      lead="Schätzwert, t, Intervall und p-Wert sind keine vier unabhängigen Zahlen. Aus zwei gedruckten Werten lässt sich der Rest rekonstruieren."
      summary="t = Schätzwert / Standardfehler; Intervall = Schätzwert ± kritischer Wert · Standardfehler."
      source="Ausgangswerte: Folien 285–287. Rechenschritte 2–4 sind Herleitungen zur Kontrolle."
    >
      <div className="dsl-controls">
        <Segmented label="Ausgabe" options={CASE_OPTIONS} value={key} onChange={setKey} />
      </div>
      <Steps steps={steps} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Fehlerarten: Matrix und Zielkonflikt                                */
/* ------------------------------------------------------------------ */
export function ErrorMatrix() {
  return (
    <LabFigure
      title="Vier mögliche Ausgänge einer Testentscheidung"
      tags={['quelle']}
      lead="Spalten: was in der Grundgesamtheit wirklich gilt. Zeilen: was der Test entscheidet. Zwei Felder sind richtig, zwei sind Fehler."
      summary="α-Fehler: H0 verwerfen, obwohl H0 gilt. β-Fehler: H0 nicht verwerfen, obwohl H1 gilt. Power = 1 − β."
      source="Folie 284 · Benennung α, β und 1 − β laut Quelle; 1 − α als Ergänzung."
    >
      <div className="dsl-matrix" role="table" aria-label="Entscheidungsmatrix">
        <div className="dsl-matrix__corner" />
        <div className="dsl-matrix__col" role="columnheader">In Wahrheit gilt H0</div>
        <div className="dsl-matrix__col" role="columnheader">In Wahrheit gilt H1</div>
        <div className="dsl-matrix__row" role="rowheader">H0 verwerfen</div>
        <div className="dsl-matrix__cell is-err" role="cell"><span className="dsl-matrix__sym">α</span><strong>α-Fehler · Typ I</strong>H0 wird verworfen, obwohl H0 gilt. Die Quelle schreibt „H1 annehmen, obwohl H0 gilt“.</div>
        <div className="dsl-matrix__cell is-ok" role="cell"><span className="dsl-matrix__sym">1−β</span><strong>Richtig · Power</strong>H1 gilt und der Test erkennt es. Originallegende: 1 − β.</div>
        <div className="dsl-matrix__row" role="rowheader">H0 nicht verwerfen</div>
        <div className="dsl-matrix__cell is-ok" role="cell"><span className="dsl-matrix__sym">1−α</span><strong>Richtig</strong>H0 gilt und wird nicht verworfen. (1 − α: Ergänzung, nicht auf der Folie.)</div>
        <div className="dsl-matrix__cell is-err" role="cell"><span className="dsl-matrix__sym">β</span><strong>β-Fehler · Typ II</strong>H0 wird nicht verworfen, obwohl H1 gilt. Folie 284 schreibt „H0 annehmen“ – im Widerspruch zur Sprachregel auf Folie 278.</div>
      </div>
    </LabFigure>
  );
}

const EW = 720;
const EH = 250;
const EP = { l: 24, r: 24, t: 20, b: 40 };
const EXMIN = -3.5;
const EXMAX = 5.5;
const ex = (x) => EP.l + ((x - EXMIN) / (EXMAX - EXMIN)) * (EW - EP.l - EP.r);

export function ErrorTradeoff() {
  const [c, setC] = useState(1.64);
  const delta = 2;
  const ymax = normPdf(0) * 1.15;
  const ey = (y) => EH - EP.b - (y / ymax) * (EH - EP.t - EP.b);
  const alpha = 1 - normCdf(c);
  const beta = normCdf(c - delta);
  const f0 = (x) => normPdf(x);
  const f1 = (x) => normPdf(x, delta);
  const path = (fn) => {
    let d = '';
    for (let i = 0; i <= 200; i += 1) {
      const x = EXMIN + ((EXMAX - EXMIN) * i) / 200;
      d += `${i ? 'L' : 'M'}${ex(x).toFixed(1)},${ey(fn(x)).toFixed(1)} `;
    }
    return d;
  };
  const area = (fn, a, b) => {
    let d = `M${ex(a).toFixed(1)},${ey(0)}`;
    for (let i = 0; i <= 80; i += 1) {
      const x = a + ((b - a) * i) / 80;
      d += ` L${ex(x).toFixed(1)},${ey(fn(x)).toFixed(1)}`;
    }
    return `${d} L${ex(b).toFixed(1)},${ey(0)} Z`;
  };
  return (
    <LabFigure
      title="Zielkonflikt: Wer die Grenze verschiebt, tauscht α gegen β"
      tags={['illustration', 'interaktiv']}
      lead="Modell wie auf Folie 284: links die Verteilung der Prüfgröße unter H0, rechts unter H1, dazwischen die kritische Grenze. H0 bei 0, H1 bei 2, Startgrenze ≈ 1,64 wie in der rekonstruierten Quellgeometrie; die Kurvenform ist als Normalverteilung angenommen, die Prozentwerte gelten nur für diese Illustration."
      summary="Eine strengere Grenze senkt α, erhöht aber β und senkt damit die Power 1 − β. Beide Fehler lassen sich bei gegebener Stichprobe nicht gleichzeitig verkleinern."
      source="Eigene Illustration nach der Geometrie von Folie 284; die Flächenwerte sind keine Quellenwerte."
    >
      <div className="dsl-controls">
        <label htmlFor="dsl-crit" className="dsl-controls__label">Kritische Grenze</label>
        <input id="dsl-crit" className="dsl-range" type="range" min="0.5" max="3.5" step="0.005" value={c} onChange={(e) => setC(Number(e.target.value))} />
        <span className="dsl-chip">Grenze <b>{de(c, 2)}</b></span>
      </div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${EW} ${EH}`} role="img" aria-label={`H0- und H1-Verteilung mit Grenze ${de(c, 2)}: alpha ${de(alpha * 100, 1)} Prozent, beta ${de(beta * 100, 1)} Prozent`}>
        <line className="dsl-axis" x1={EP.l} x2={EW - EP.r} y1={ey(0)} y2={ey(0)} />
        <path d={area(f1, EXMIN, c)} fill="var(--color-module-teal)" opacity="0.3" />
        <path d={area(f0, c, EXMAX)} fill="var(--color-module-purple)" opacity="0.5" />
        <path d={path(f0)} fill="none" stroke="var(--color-text-primary)" strokeWidth="2" />
        <path d={path(f1)} fill="none" stroke="var(--color-module-teal)" strokeWidth="2" />
        <line x1={ex(c)} x2={ex(c)} y1={ey(0)} y2={EP.t + 14} stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="6 4" />
        <text x={ex(0)} y={ey(f0(0)) - 8} textAnchor="middle" className="dsl-t-strong">H0</text>
        <text x={ex(delta)} y={ey(f1(delta)) - 8} textAnchor="middle" className="dsl-t-strong" style={{ fill: 'var(--color-module-teal)' }}>H1</text>
        <text x={ex(c)} y={ey(0) + 16} textAnchor="middle" className="dsl-t-strong" style={{ fill: 'var(--color-accent)' }}>Grenze</text>
        <text x={EP.l} y={EH - 10}>← H0 nicht verwerfen</text>
        <text x={EW - EP.r} y={EH - 10} textAnchor="end">H0 verwerfen →</text>
      </ReadingGraphic>
      <Readout items={[
        { label: 'α · violette Fläche', value: `${de(alpha * 100, 1)} %` },
        { label: 'β · türkise Fläche', value: `${de(beta * 100, 1)} %` },
        { label: 'Power 1 − β', value: `${de((1 - beta) * 100, 1)} %` },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Hausaufgabe S&P500                                                   */
/* ------------------------------------------------------------------ */
export function Sp500Plan() {
  const kx = (v) => 24 + (v / 17) * 236;
  const rx = (v) => 24 + ((v + 1) / 2) * 472;
  return (
    <LabFigure
      title="Hausaufgabe: dieselbe Analyse, anderes Symbol"
      tags={['quelle', 'herleitung']}
      lead="Die Quelle ersetzt nur den Ticker. Alle Schritte der Apple-Analyse lassen sich danach unverändert auf GSPC anwenden."
      summary="Die S&P500-Kurtosis von 16,17 liegt weit über der Normalreferenz 3 und sogar über Apple (9,99): ausgeprägte Fat Tails. Die Korrelation 0,655 zeigt einen deutlich positiven Gleichlauf von Apple und Index."
      source="Code und Ergebnisse: Folie 288. Vergleichswerte aus Kapitel 5: kurtosis(x) = 2,989827 für 10.000 Normal-Zufallszahlen (Folie 260), Apple 9,987998 (Folie 262). Die Einordnung ist eine Herleitung."
    >
      <div className="dsl-routes">
        <div className="dsl-route">
          <h4>Apple-Analyse (Kapitel 4–6)</h4>
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>getSymbols(&quot;<mark className="dsl-mark">AAPL</mark>&quot;, …)</code>
          <p style={{ margin: '0.5rem 0 0', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>xts-Objekt <code>AAPL</code>, Renditen <code>AAPL.return</code></p>
        </div>
        <div className="dsl-route">
          <h4>S&amp;P500 (Folie 288)</h4>
          <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem' }}>getSymbols(&quot;<mark className="dsl-mark">^GSPC</mark>&quot;, from = &quot;2007-01-01&quot;, to = &quot;2021-12-31&quot;)</code>
          <p style={{ margin: '0.5rem 0 0', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>xts-Objekt <code>GSPC</code>, Renditen <code>GSPC.return</code></p>
        </div>
      </div>
      <ReadingGraphic className="dsl-svg" viewBox="0 0 520 196" role="img" aria-label="Kurtosis: Normalverteilung 2,99, Apple 9,99, S&P500 16,17. Korrelation 0,655 auf der Skala von minus 1 bis plus 1" style={{ marginTop: 'var(--space-5)', maxWidth: 640 }}>
        <text x="24" y="14" className="dsl-t-strong">Kurtosis der Tagesrenditen (rohe Kurtosis, Normalverteilung ≈ 3)</text>
        {[
          { y: 34, v: 2.989827, label: 'Normal-Zufallszahlen · Folie 260', txt: '2,99', tone: 'var(--color-text-muted)' },
          { y: 58, v: 9.987998, label: 'Apple · Folie 262', txt: '9,99', tone: 'var(--color-module-purple)' },
          { y: 82, v: 16.17165, label: 'S&P500 · Folie 288', txt: '16,17', tone: 'var(--color-module-orange)' },
        ].map((r) => (
          <g key={r.label}>
            <rect x="24" y={r.y - 8} width={kx(r.v) - 24} height="14" rx="3" fill={r.tone} opacity="0.8" />
            <text x={kx(r.v) + 6} y={r.y + 3} className="dsl-t-mono dsl-t-strong">{r.txt}</text>
            <text x={kx(r.v) + 48} y={r.y + 3}>{r.label}</text>
          </g>
        ))}
        <line x1={kx(3)} x2={kx(3)} y1="22" y2="94" stroke="var(--color-text-primary)" strokeWidth="1.25" strokeDasharray="3 3" />
        <text x="24" y="132" className="dsl-t-strong">cor(GSPC.return, AAPL.return) = 0,6549755</text>
        <line className="dsl-axis" x1="24" x2="496" y1="160" y2="160" />
        {[-1, -0.5, 0, 0.5, 1].map((v) => (
          <g key={v}>
            <line className="dsl-axis" x1={rx(v)} x2={rx(v)} y1="155" y2="165" />
            <text x={rx(v)} y="184" textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 10.5 }}>{de(v, v % 1 ? 1 : 0).replace('-', '−')}</text>
          </g>
        ))}
        <circle cx={rx(0.6549755)} cy="160" r="7" fill="var(--color-module-orange)" />
      </ReadingGraphic>
    </LabFigure>
  );
}
