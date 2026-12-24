import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 7 · Lineare Regression: eigene didaktische Visualisierungen.
// Grundlage ist die gedruckte Ausgabe von summary(linreg1), Folie 310.
import { useState } from 'react';
import { LabFigure, Segmented, Readout, Steps } from './LabKit.jsx';
import { de, tQuantile, tTwoSidedP } from './stat.js';

const B0 = 0.920270;
const B1 = 0.105025;
const DF = 242;

/* ------------------------------------------------------------------ */
/* Prognose und Residuum am Beispiel tip ~ total_bill                   */
/* ------------------------------------------------------------------ */
const CASES = {
  a: { x: 10, y: 4, label: 'Tisch A · 10 $ / 4 $' },
  b: { x: 40, y: 3, label: 'Tisch B · 40 $ / 3 $' },
};

export function TipsPrediction() {
  const [key, setKey] = useState('a');
  const [x, setX] = useState(CASES.a.x);
  const c = key ? CASES[key] : null;
  const yhat = B0 + B1 * x;
  const W = 640; const H = 270; const L = 50; const R = 610; const T = 30; const Bm = 230;
  const leftSide = x > 25;
  const sx = (v) => L + (v / 55) * (R - L);
  const sy = (v) => Bm - (v / 8) * (Bm - T);
  const pick = (k) => { setKey(k); setX(CASES[k].x); };
  return (
    <LabFigure
      id="ds-reg-prediction"
      title="Von der Gleichung zur Prognose – und zum Residuum"
      tags={['herleitung', 'interaktiv']}
      lead="Die geschätzte Gerade liefert zu jeder Rechnungshöhe ein erwartetes Trinkgeld. Was der tatsächliche Tisch davon abweicht, ist sein Residuum."
      summary="Je Dollar Rechnung steigt das erwartete Trinkgeld um rund 0,105 $. Bei 10 $ erwartet das Modell 1,97 $; ein Tisch mit 4 $ liegt 2,03 $ darüber. Bei 40 $ erwartet es 5,12 $; ein Tisch mit 3 $ liegt 2,12 $ darunter."
      source="Koeffizienten: summary(linreg1), Folie 310. Die beiden Beispieltische entsprechen den markierten Residuen der Folien 308–310 im Nachbau; Prognosen und Residuen sind eigene Berechnung."
    >
      <div className="dsl-controls">
        <Segmented label="Beispiel" options={Object.entries(CASES).map(([k, v]) => ({ value: k, label: v.label }))} value={key} onChange={pick} />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="dsl-controls__label">total_bill</span>
          <input className="dsl-range" type="range" min="3" max="50" step="0.5" value={x} onChange={(e) => { setKey(null); setX(Number(e.target.value)); }} aria-label="Rechnungshöhe total_bill in Dollar" />
        </label>
      </div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Regressionsgerade tip gleich 0,9203 plus 0,105 mal total_bill. Bei ${de(x, 1)} Dollar erwartet das Modell ${de(yhat, 2)} Dollar Trinkgeld.`}>
        {[0, 2, 4, 6, 8].map((v) => (
          <g key={v}>
            <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} className="dsl-grid" />
            <text x={L - 8} y={sy(v) + 4} textAnchor="end" className="dsl-t-mono">{v}</text>
          </g>
        ))}
        {[0, 10, 20, 30, 40, 50].map((v) => (
          <text key={v} x={sx(v)} y={Bm + 18} textAnchor="middle" className="dsl-t-mono">{v}</text>
        ))}
        <text x={R} y={Bm + 36} textAnchor="end" className="dsl-t-small">total_bill ($)</text>
        <text x={L - 40} y={T - 16} textAnchor="start" className="dsl-t-small">tip ($)</text>
        <line x1={L} x2={R} y1={Bm} y2={Bm} className="dsl-axis" />
        <line x1={sx(0)} y1={sy(B0)} x2={sx(55)} y2={sy(B0 + B1 * 55)} stroke="var(--color-module-orange)" strokeWidth="2.5" />
        <circle cx={sx(0)} cy={sy(B0)} r="4" fill="var(--color-module-orange)" />
        <text x={sx(0) + 8} y={sy(B0) + 16} className="dsl-t-small">{'β̂₀ = 0,920'}</text>
        {/* Steigungsdreieck um 10 $ */}
        <path d={`M${sx(20)},${sy(B0 + B1 * 20)} H${sx(30)} V${sy(B0 + B1 * 30)}`} fill="none" stroke="var(--color-text-muted)" strokeDasharray="4 3" />
        <text x={sx(25)} y={sy(B0 + B1 * 20) + 16} textAnchor="middle" className="dsl-t-small">+10 $</text>
        <text x={sx(30) + 6} y={(sy(B0 + B1 * 20) + sy(B0 + B1 * 30)) / 2 + 4} className="dsl-t-small">+1,05 $</text>
        <line x1={sx(x)} x2={sx(x)} y1={Bm} y2={sy(yhat)} stroke="var(--color-accent)" strokeDasharray="3 3" />
        <circle cx={sx(x)} cy={sy(yhat)} r="6" fill="var(--color-accent)" />
        <text x={sx(x) + (leftSide ? -10 : 10)} y={sy(yhat) + (leftSide ? -12 : 22)} textAnchor={leftSide ? 'end' : 'start'} className="dsl-t-mono dsl-t-strong">{`ŷ = ${de(yhat, 2)}`}</text>
        {c && (
          <g>
            <line x1={sx(c.x)} x2={sx(c.x)} y1={sy(c.y)} y2={sy(yhat)} stroke="var(--color-warning)" strokeWidth="3" />
            <circle cx={sx(c.x)} cy={sy(c.y)} r="6" fill="var(--color-module-orange)" stroke="var(--learning-sheet-bg)" strokeWidth="2" />
            <text x={sx(c.x) + (leftSide ? 10 : -10)} y={(sy(c.y) + sy(yhat)) / 2 + 4} textAnchor={leftSide ? 'start' : 'end'} className="dsl-t-mono">{`û = ${c.y - yhat > 0 ? '+' : '−'}${de(Math.abs(c.y - yhat), 2)}`}</text>
          </g>
        )}
      </ReadingGraphic>
      <Readout items={[
        { label: 'total_bill', value: `${de(x, 2)} $` },
        { label: 'ŷ = 0,920270 + 0,105025 · x', value: `${de(yhat, 5)} $` },
        { label: c ? 'Residuum û = y − ŷ' : 'Residuum', value: c ? `${de(c.y - yhat, 5)} $` : 'nur mit beobachtetem y', decision: true },
      ]} />
      <Steps steps={[
        { label: 'Einsetzen', expr: `\\widehat{tip}=0{,}920270+0{,}105025\\cdot ${de(x, x % 1 ? 1 : 0)}=${de(yhat, 5)}` },
        c
          ? { label: 'Residuum', note: 'Beobachtet minus erwartet. Positiv: Punkt über der Geraden; negativ: darunter.', expr: `\\hat u=${c.y}-${de(yhat, 5)}=${de(c.y - yhat, 5)}` }
          : { label: 'Grenze der Prognose', note: 'Die Gerade wurde aus Rechnungen zwischen rund 3 $ und 51 $ geschätzt; außerhalb davon wäre eine Prognose eine Extrapolation.' },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Quadratsummen aus der gedruckten Ausgabe zurückrechnen               */
/* ------------------------------------------------------------------ */
export function SumOfSquares() {
  const sse = 1.022 ** 2 * DF;
  const sst = sse / (1 - 0.4566);
  const ssr = sst - sse;
  const f = ssr / (sse / DF);
  const W = 640; const L = 20; const R = 620;
  const sx = (v) => (v / sst) * (R - L);
  return (
    <LabFigure
      id="ds-reg-ss"
      title="SST = SSR + SSE: die Varianz von tip in zwei Teilen"
      tags={['herleitung']}
      lead="Aus drei gedruckten Zahlen – Residual standard error 1,022, 242 Freiheitsgrade und R² 0,4566 – lassen sich die Quadratsummen der Zerlegung von Folie 303 zurückrechnen."
      summary="Rund 212 der 465 Quadrateinheiten Variation im Trinkgeld erklärt die Rechnungshöhe (45,66 %), rund 253 bleiben in den Residuen. Die daraus berechnete F-Statistik von rund 203,3 trifft die gedruckten 203,4 bis auf die Rundung des RSE."
      source="Ausgangswerte: summary(linreg1), Folie 310; Zerlegung und F-Formel: Folien 303 und 376–377. Alle Quadratsummen sind Herleitung aus gerundeten Werten, keine R-Ausgabe."
    >
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} 112`} role="img" aria-label={`SST etwa ${de(sst, 1)}, davon SSR etwa ${de(ssr, 1)} erklärt und SSE etwa ${de(sse, 1)} nicht erklärt.`}>
        <text x={L} y="14" className="dsl-t-strong">{`SST ≈ ${de(sst, 1)}  ·  gesamte Variation von tip`}</text>
        <rect x={L} y="22" width={R - L} height="22" rx="4" fill="var(--color-text-muted)" opacity="0.3" />
        <rect x={L} y="56" width={sx(ssr)} height="28" rx="4" fill="var(--color-module-orange)" opacity="0.8" />
        <rect x={L + sx(ssr) + 2} y="56" width={sx(sse) - 2} height="28" rx="4" fill="var(--color-warning)" opacity="0.4" />
        <text x={L + 10} y="75" className="dsl-t-mono dsl-t-strong">{`SSR ≈ ${de(ssr, 1)} (${de(ssr / sst * 100, 2)} %)`}</text>
        <text x={L + sx(ssr) + 12} y="75" className="dsl-t-mono dsl-t-strong">{`SSE ≈ ${de(sse, 1)}`}</text>
        <text x={L} y="104" className="dsl-t-small">erklärt durch total_bill</text>
        <text x={L + sx(ssr) + 12} y="104" className="dsl-t-small">Residuen, durch OLS minimiert</text>
      </ReadingGraphic>
      <Steps steps={[
        { label: 'SSE aus dem Residual standard error', expr: `SSE=\\hat\\sigma^2\\,(n-K-1)=1{,}022^2\\cdot 242\\approx ${de(sse, 1)}` },
        { label: 'SST aus R²', expr: `R^2=1-\\frac{SSE}{SST}\\;\\Rightarrow\\;SST=\\frac{${de(sse, 1)}}{1-0{,}4566}\\approx ${de(sst, 1)}` },
        { label: 'SSR als Differenz', expr: `SSR=SST-SSE\\approx ${de(ssr, 1)}` },
        { label: 'Probe mit der F-Statistik', expr: `F=\\frac{SSR/K}{SSE/(n-K-1)}=\\frac{${de(ssr, 1)}/1}{${de(sse, 1)}/242}\\approx ${de(f, 1)}`, checks: [{ label: 'gedruckt', value: 'F = 203,4 on 1 and 242 DF' }] },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* t-Test je Koeffizient: Schätzwert / Standardfehler                   */
/* ------------------------------------------------------------------ */
const COEFS = {
  b0: { name: '(Intercept)', sym: '\\hat\\beta_0', est: 0.920270, se: 0.159735, t: '5,761', p: '2,53e-08' },
  b1: { name: 'total_bill', sym: '\\hat\\beta_1', est: 0.105025, se: 0.007365, t: '14,260', p: '< 2e-16' },
};

export function CoefficientTests() {
  const [key, setKey] = useState('b1');
  const c = COEFS[key];
  const t = c.est / c.se;
  const crit = tQuantile(0.975, DF);
  const p = tTwoSidedP(t, DF);
  const W = 640; const L = 30; const R = 610; const y = 54;
  const tmax = 16;
  const sx = (v) => L + ((v + 2) / (tmax + 2)) * (R - L);
  return (
    <LabFigure
      id="ds-reg-ttest"
      title="Wie viele Standardfehler liegt der Schätzwert von null entfernt?"
      tags={['herleitung', 'interaktiv']}
      lead="Der t-Wert der Regressionsausgabe ist nichts anderes als Estimate geteilt durch Std. Error. Verglichen wird er mit der t-Verteilung mit n − K − 1 = 242 Freiheitsgraden."
      summary="Beide Koeffizienten liegen weit jenseits der kritischen Grenze ±1,97 (α = 0,05, zweiseitig). Die Steigung ist 14,26 Standardfehler von null entfernt – entsprechend winzig ist der p-Wert."
      source="Estimate, Std. Error, t value und Pr(>|t|): Folie 310; Testaufbau: Folie 315. Kritischer Wert und p-Wert: eigene Berechnung mit der t-Verteilung, stimmt mit der gedruckten Ausgabe überein."
    >
      <div className="dsl-controls">
        <Segmented label="Koeffizient" options={Object.entries(COEFS).map(([k, v]) => ({ value: k, label: v.name }))} value={key} onChange={setKey} />
      </div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} 96`} role="img" aria-label={`t-Wert ${de(t, 3)}; kritischer Bereich ab Betrag ${de(crit, 2)}.`}>
        <rect x={sx(-2)} y={y - 16} width={sx(-crit) - sx(-2)} height="32" fill="var(--color-module-orange)" opacity="0.15" />
        <rect x={sx(crit)} y={y - 16} width={sx(tmax) - sx(crit)} height="32" fill="var(--color-module-orange)" opacity="0.15" />
        <line x1={L} x2={R} y1={y} y2={y} className="dsl-axis" />
        {[0, 2, 4, 6, 8, 10, 12, 14, 16].map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={y - 4} y2={y + 4} className="dsl-axis" />
            <text x={sx(v)} y={y + 20} textAnchor="middle" className="dsl-t-mono dsl-t-small">{v}</text>
          </g>
        ))}
        <line x1={sx(crit)} x2={sx(crit)} y1={y - 22} y2={y + 6} stroke="var(--color-module-orange)" strokeDasharray="3 3" />
        <text x={sx(crit) + 4} y={y - 26} className="dsl-t-small">{`+${de(crit, 2)}`}</text>
        <text x={sx(-crit)} y={y - 26} textAnchor="middle" className="dsl-t-small">{`−${de(crit, 2)}`}</text>
        <text x={(sx(-crit) + sx(crit)) / 2} y={y + 36} textAnchor="middle" className="dsl-t-small">H₀ nicht ablehnen</text>
        <text x={sx(9)} y={y + 36} textAnchor="middle" className="dsl-t-small">Ablehnbereich (|t| &gt; 1,97)</text>
        <path d={`M${sx(0)},${y - 10} H${sx(t)}`} stroke="var(--color-accent)" strokeWidth="3" />
        <circle cx={sx(t)} cy={y} r="7" fill="var(--color-accent)" />
        <text x={sx(t)} y={y - 14} textAnchor={t > 12 ? 'end' : 'middle'} className="dsl-t-mono dsl-t-strong">{`t = ${de(t, 3)}`}</text>
      </ReadingGraphic>
      <Readout items={[
        { label: 'Estimate / Std. Error', value: `${de(c.est, 6)} / ${de(c.se, 6)}` },
        { label: 'kritischer Wert t(0,975; 242)', value: de(crit, 4) },
        { label: 'Entscheidung bei α = 0,05', value: Math.abs(t) > crit ? 'H₀: β = 0 ablehnen' : 'H₀ nicht ablehnen', decision: true },
      ]} />
      <Steps steps={[
        { label: 'Teststatistik', expr: `T=\\frac{${c.sym}}{\\widehat{sd}(${c.sym})}=\\frac{${de(c.est, 6)}}{${de(c.se, 6)}}\\approx ${de(t, 3)}`, checks: [{ label: 't value (Quelle)', value: c.t }] },
        { label: 'p-Wert, zweiseitig', note: 'Fläche jenseits von ±T unter der t-Verteilung mit 242 Freiheitsgraden.', expr: `p=2\\,P(T_{242}>${de(t, 3)})\\approx ${p < 1e-16 ? '\\text{kleiner als }10^{-16}' : `${de(p * 1e8, 2)}\\cdot10^{-8}`}`, checks: [{ label: 'Pr(>|t|) (Quelle)', value: c.p }] },
      ]} />
    </LabFigure>
  );
}
