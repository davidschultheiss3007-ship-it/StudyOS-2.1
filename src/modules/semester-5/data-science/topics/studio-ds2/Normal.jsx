// Kapitel 5: Normalverteilung. Kurven aus den gedruckten Parametern berechnet,
// gedruckte R-Ergebnisse unverändert als Beschriftung.
import { useState } from 'react';
import { Plot } from './Charts.jsx';
import { C, de } from './base.js';
import { normCdf, normPdf } from '../../components/stat.js';

const MU = 55;
const SD = 15;
const linear = (a, b, from, to) => v => from + ((v - a) / (b - a)) * (to - from);
const sample = (f, a, b, n = 160) => Array.from({ length: n + 1 }, (_, i) => { const v = a + ((b - a) * i) / n; return [v, f(v)]; });
const line = (f, a, b, x, y) => sample(f, a, b).map(([v, d], i) => `${i ? 'L' : 'M'}${x(v).toFixed(1)},${y(d).toFixed(1)}`).join('');
const area = (f, a, b, x, y) => `${line(f, a, b, x, y)}L${x(b).toFixed(1)},${y(0)}L${x(a).toFixed(1)},${y(0)}Z`;
const phi = v => normPdf(v);
const dens = v => normPdf((v - MU) / SD);

function Regler({ value, onChange, children }) {
  return (
    <label className="v2-ds2-regler">
      <span>Punktwert x</span>
      <input type="range" min="10" max="100" step="0.5" value={value} onChange={e => onChange(Number(e.target.value))} />
      <output>{children}</output>
    </label>
  );
}

export function DichteUndFlaeche() {
  const [v, setV] = useState(60);
  const p = normCdf((v - MU) / SD);
  return (
    <div className="v2-ds2-fluss">
      <Regler value={v} onChange={setV}>x = {de(v, 1)} · F(x) = {de(p, 4)}</Regler>
      <Plot h={430} label={`Oben die Dichte mit Mittelwert 55 und Standardabweichung 15, unten die Verteilungsfunktion auf derselben Punkteachse. Bei ${de(v, 1)} Punkten beträgt die Fläche links ${de(p, 4)}, genau die Höhe der unteren Kurve.`}>
        {W => {
          const x = linear(8, 102, 38, W - 10);
          const y = linear(0, 0.42, 176, 22);
          const F = linear(0, 1, 392, 226);
          return (
            <>
              <text x="0" y="12" className="v2-ds2-strong">Dichtefunktion f(x): Höhe</text>
              <path d={area(dens, 8, v, x, y)} fill={C.orange} opacity="0.28" />
              <path d={line(dens, 8, 102, x, y)} fill="none" stroke={C.blue} strokeWidth="2.2" />
              <line x1="38" x2={W - 10} y1="176" y2="176" stroke={C.axis} />
              <text x="0" y="212" className="v2-ds2-strong">Verteilungsfunktion F(x): Fläche bis x</text>
              {[0, 0.5, 1].map(t => <g key={t}><line x1="38" x2={W - 10} y1={F(t)} y2={F(t)} stroke={C.grid} /><text x="31" y={F(t) + 4} textAnchor="end">{de(t, t % 1 ? 1 : 0)}</text></g>)}
              <path d={line(k => normCdf((k - MU) / SD), 8, 102, x, F)} fill="none" stroke={C.blue} strokeWidth="2.2" />
              <path d={`M${x(v)},${y(dens(v))}V${F(p)}H38`} fill="none" stroke={C.orange} strokeWidth="1.8" strokeDasharray="5 4" />
              <circle cx={x(v)} cy={F(p)} r="5" fill={C.orange} />
              {[10, 25, 40, 55, 70, 85, 100].map(t => <text key={t} x={x(t)} y="411" textAnchor="middle">{t}</text>)}
              <text x={W - 10} y="428" textAnchor="end" className="v2-ds2-axis">Klausurpunkte · μ = 55, σ = 15</text>
            </>
          );
        }}
      </Plot>
    </div>
  );
}

/** Punkte- und z-Achse unter derselben Fläche; gedruckt: R-Ergebnis der Quelle. */
export function Doppelskala({ wert, links, rechts, kopf, regler = false }) {
  const [own, setOwn] = useState(wert);
  const v = regler ? own : wert;
  const z = (v - MU) / SD;
  const p = normCdf(z);
  return (
    <div className="v2-ds2-fluss">
      {regler && <Regler value={v} onChange={setOwn}>z = ({de(v, 1)} − 55) / 15 = {de(z, 2)}</Regler>}
      <Plot h={270} label={`Fläche links von ${de(v, 2)} Punkten: ${links ?? de(p, 4)}; rechts ${rechts ?? de(1 - p, 4)}. z beträgt ${de(z, 2)}.`}>
        {W => {
          const x = linear(5, 105, 12, W - 12);
          const y = linear(0, 0.42, 182, 34);
          return (
            <>
              <path d={area(dens, 5, v, x, y)} fill={C.orange} opacity="0.3" />
              <path d={area(dens, v, 105, x, y)} fill={C.blue} opacity="0.13" />
              <path d={line(dens, 5, 105, x, y)} fill="none" stroke={C.ink} strokeWidth="2" />
              <line x1={x(v)} x2={x(v)} y1="24" y2="236" stroke={C.orange} strokeWidth="2" />
              <text x={x(v)} y="15" textAnchor={v > 70 ? 'end' : 'middle'} className="v2-ds2-strong">{kopf ?? `x = ${de(v, v % 1 ? 1 : 0)}`}</text>
              <text x={x(v) - 9} y="172" textAnchor="end" className="v2-ds2-strong v2-ds2-mono v2-ds2-halo">{links ?? de(p, 4)}</text>
              <text x={x(v) + 9} y="172" className="v2-ds2-mono v2-ds2-halo">{rechts ?? de(1 - p, 4)}</text>
              <line x1="12" x2={W - 12} y1="182" y2="182" stroke={C.axis} />
              {[10, 25, 40, 55, 70, 85, 100].map(t => <g key={t}><line x1={x(t)} x2={x(t)} y1="182" y2="187" stroke={C.axis} /><text x={x(t)} y="202" textAnchor="middle" className="v2-ds2-halo">{t}</text></g>)}
              <line x1="12" x2={W - 12} y1="232" y2="232" stroke={C.axis} />
              {[-3, -2, -1, 0, 1, 2, 3].map(k => <g key={k}><line x1={x(MU + k * SD)} x2={x(MU + k * SD)} y1="227" y2="237" stroke={C.axis} /><text x={x(MU + k * SD)} y="252" textAnchor="middle">{k > 0 ? '+' : ''}{de(k)}</text></g>)}
              <circle cx={x(v)} cy="232" r="5.5" fill={C.orange} />
              <text x="12" y="222" className="v2-ds2-axis">Punkte ↑ · z ↓</text>
              <text x={W - 12} y="268" textAnchor="end" className="v2-ds2-strong v2-ds2-mono">z = {de(z, Math.abs(z * 10 % 1) < 1e-9 ? 1 : 2)}</text>
            </>
          );
        }}
      </Plot>
    </div>
  );
}

/* Zwei Skalen, gleiche z-Werte: zscore(c(0,1,2)) und zscore(c(200,300,400)) */
export function GleicheZ() {
  const rows = [['0', '1', '2'], ['200', '300', '400']];
  return (
    <Plot h={176} label="Die Werte 0, 1, 2 und die Werte 200, 300, 400 landen auf denselben z-Werten −1, 0 und 1.">
      {W => {
        const x = i => W * (0.2 + i * 0.3);
        return (
          <>
            {rows.map((r, k) => (
              <g key={k}>
                <line x1="8" x2={W - 8} y1={k ? 146 : 30} y2={k ? 146 : 30} stroke={C.axis} />
                {r.map((t, i) => <g key={t}><circle cx={x(i)} cy={k ? 146 : 30} r="5" fill={k ? C.orange : C.blue} /><text x={x(i)} y={k ? 168 : 18} textAnchor="middle" className="v2-ds2-mono">{t}</text><line x1={x(i)} x2={x(i)} y1={k ? 139 : 37} y2={k ? 102 : 74} stroke={k ? C.orange : C.blue} strokeDasharray="4 4" /></g>)}
              </g>
            ))}
            {['−1', '0', '1'].map((t, i) => <text key={t} x={x(i)} y="93" textAnchor="middle" className="v2-ds2-strong" style={{ fontSize: 17 }}>{t}</text>)}
            <text x="2" y="93" className="v2-ds2-axis">z</text>
          </>
        );
      }}
    </Plot>
  );
}

export function SigmaBaender() {
  const bands = [[3, '99,7 %', C.blue, 0.12, 252], [2, '95 %', C.blue, 0.2, 226], [1, '68 %', C.blue, 0.3, 200]];
  return (
    <Plot h={276} label="Standardnormalverteilung: 68 Prozent innerhalb einer, 95 Prozent innerhalb von zwei, 99,7 Prozent innerhalb von drei Standardabweichungen. Zwischen −2 und 2 liegen genau 0,9545, an jedem Rand 0,0228.">
      {W => {
        const x = linear(-3.7, 3.7, 8, W - 8);
        const y = linear(0, 0.42, 160, 14);
        return (
          <>
            {bands.map(([k, , color, o]) => <path key={k} d={area(phi, -k, k, x, y)} fill={color} opacity={o} />)}
            <path d={area(phi, -3.7, -2, x, y)} fill={C.orange} opacity="0.55" /><path d={area(phi, 2, 3.7, x, y)} fill={C.orange} opacity="0.55" />
            <path d={line(phi, -3.7, 3.7, x, y)} fill="none" stroke={C.ink} strokeWidth="2" />
            <text x={x(0)} y="112" textAnchor="middle" className="v2-ds2-strong v2-ds2-mono">0,9545</text>
            <text x={x(-2.35)} y="126" textAnchor="middle" className="v2-ds2-mono v2-ds2-halo">0,0228</text><text x={x(2.35)} y="126" textAnchor="middle" className="v2-ds2-mono v2-ds2-halo">0,0228</text>
            <line x1="8" x2={W - 8} y1="160" y2="160" stroke={C.axis} />
            {[-3, -2, -1, 0, 1, 2, 3].map(k => <text key={k} x={x(k)} y="178" textAnchor="middle">{k ? `${de(k)}σ` : 'μ'}</text>)}
            {bands.map(([k, t, color, , h]) => <g key={k}><path d={`M${x(-k)},${h - 5}V${h + 5}M${x(-k)},${h}H${x(k)}M${x(k)},${h - 5}V${h + 5}`} stroke={color} strokeWidth="2" fill="none" /><text x={x(0)} y={h + 4} textAnchor="middle" className="v2-ds2-strong v2-ds2-halo">{t}</text></g>)}
          </>
        );
      }}
    </Plot>
  );
}

export function QuantilPaar() {
  const F = v => normCdf((v - MU) / SD);
  const q = 74.22327;
  const draw = (inverse, W) => {
    const u = linear(0, 100, inverse ? 212 : 42, inverse ? 16 : W - 10);
    const p = linear(0, 1, inverse ? 42 : 212, inverse ? W - 10 : 16);
    const pts = sample(F, 0, 100).map(([a, b], i) => `${i ? 'L' : 'M'}${(inverse ? p(b) : u(a)).toFixed(1)},${(inverse ? u(a) : p(b)).toFixed(1)}`).join('');
    const ticksU = [0, 25, 50, 75, 100];
    const ticksP = [0, 0.5, 0.9];
    return (
      <>
        {(inverse ? ticksU : ticksP).map(t => { const yy = inverse ? u(t) : p(t); return <g key={t}><line x1="42" x2={W - 10} y1={yy} y2={yy} stroke={C.grid} /><text x="35" y={yy + 4} textAnchor="end">{de(t, t % 1 ? 1 : 0)}</text></g>; })}
        {(inverse ? ticksP : ticksU).map(t => <text key={t} x={inverse ? p(t) : u(t)} y="230" textAnchor="middle">{de(t, t % 1 ? 1 : 0)}</text>)}
        <path d={pts} fill="none" stroke={C.blue} strokeWidth="2.2" />
        <path d={inverse ? `M${p(0.9)},212V${u(q)}H42` : `M${u(q)},212V${p(0.9)}H42`} fill="none" stroke={C.orange} strokeWidth="2" strokeDasharray="5 4" />
        <circle cx={inverse ? p(0.9) : u(q)} cy={inverse ? u(q) : p(0.9)} r="5" fill={C.orange} />
        <text x={inverse ? p(0.9) - 12 : u(q) - 12} y={inverse ? u(q) - 12 : p(0.9) - 10} textAnchor="end" className="v2-ds2-strong v2-ds2-halo">{inverse ? '0,9 → 74,22' : '74,22 → 0,9'}</text>
        <text x={W - 10} y="250" textAnchor="end" className="v2-ds2-axis">{inverse ? 'Wahrscheinlichkeit p' : 'Wert q'}</text>
      </>
    );
  };
  return (
    <div className="v2-ds2-multi">
      {[[false, 'Verteilungsfunktion: q wird zu p'], [true, 'Quantilsfunktion: p wird zu q']].map(([inv, t]) => (
        <figure key={t} className="v2-ds2-chart"><figcaption>{t}</figcaption><Plot h={254} label={`${t}, Mittelwert 55, Standardabweichung 15`}>{W => draw(inv, W)}</Plot></figure>
      ))}
    </div>
  );
}

/** Gleiche absolute Grenzen; bei stufe 6 ist σ halbiert. */
export function Toleranz({ stufe = 3 }) {
  const s = 3 / stufe;
  return (
    <Plot h={210} label={`Toleranzgrenzen bei ${stufe} Standardabweichungen, Ausschuss außerhalb: ${stufe === 3 ? '2699,796' : '0,0019732'} je Million.`}>
      {W => {
        const x = linear(-4.2, 4.2, 8, W - 8);
        const y = linear(0, 0.84, 160, 12);
        const f = v => normPdf(v / s) / s;
        return (
          <>
            <rect x={x(-3)} y="12" width={x(3) - x(-3)} height="148" fill={C.teal} opacity="0.09" />
            {stufe === 6 && <path d={line(phi, -4.2, 4.2, x, y)} fill="none" stroke={C.mute} strokeDasharray="5 4" />}
            <path d={area(f, -3, 3, x, y)} fill={C.blue} opacity="0.25" />
            <path d={area(f, -4.2, -3, x, y)} fill={C.orange} /><path d={area(f, 3, 4.2, x, y)} fill={C.orange} />
            <path d={line(f, -4.2, 4.2, x, y)} fill="none" stroke={C.blue} strokeWidth="2.2" />
            {[-3, 3].map(k => <g key={k}><line x1={x(k)} x2={x(k)} y1="12" y2="166" stroke={C.ink} strokeWidth="1.8" /><text x={x(k)} y="183" textAnchor="middle" className="v2-ds2-strong">{k < 0 ? '−' : '+'}{stufe}σ</text></g>)}
            <line x1="8" x2={W - 8} y1="160" y2="160" stroke={C.axis} />
            <text x={x(0)} y="183" textAnchor="middle">μ</text>
            <text x={x(0)} y="204" textAnchor="middle" className="v2-ds2-strong">Ausschuss je Million: {stufe === 3 ? '2699,796' : '0,0019732'}</text>
          </>
        );
      }}
    </Plot>
  );
}

const TESTS = [['Gabi · Test A', 50, 10, 65, C.blue], ['Max · Test B', 200, 30, 230, C.orange]];
export function ScoreSchienen() {
  return (
    <Plot h={200} label="Gabi, Test A: μ = 50, σ = 10, 65 Punkte. Max, Test B: μ = 200, σ = 30, 230 Punkte. Jede Schiene hat ihre eigene Punkteskala.">
      {W => TESTS.map(([name, mu, sd, pts, color], i) => {
        const x = linear(mu - 3 * sd, mu + 3 * sd, 18, W - 18);
        const y = 58 + i * 96;
        return (
          <g key={name}>
            <text x="0" y={y - 34} className="v2-ds2-strong">{name}</text>
            <text x={W} y={y - 34} textAnchor="end">μ = {mu} · σ = {sd}</text>
            <line x1="18" x2={W - 18} y1={y} y2={y} stroke={C.axis} />
            {[-3, -2, -1, 0, 1, 2, 3].map(k => <g key={k}><line x1={x(mu + k * sd)} x2={x(mu + k * sd)} y1={y - 5} y2={y + 5} stroke={C.axis} strokeWidth={k ? 1 : 3} /><text x={x(mu + k * sd)} y={y + 21} textAnchor="middle">{mu + k * sd}</text></g>)}
            <circle cx={x(pts)} cy={y} r="7" fill={color} />
            <text x={x(pts)} y={y - 13} textAnchor="middle" className="v2-ds2-strong">{pts} Punkte</text>
          </g>
        );
      })}
    </Plot>
  );
}

const MOMENTE = [
  ['1', 'Lage', 'Erwartungswert: erwartete Rendite beziehungsweise Mean.', [v => phi(v + 1), v => phi(v - 1)]],
  ['2', 'Streuung', 'Standardabweichung: in der Finanzwissenschaft auch Volatilität.', [v => phi(v / 1.6) / 1.6, v => phi(v / 0.7) / 0.7 * 0.7]],
  ['3', 'Form: Schiefe', 'Schiefe (Skewness): Symmetrie / Asymmetrie.', [phi, v => 2 * phi(v + 0.8) * normCdf(-3 * (v - 0.2)) * 0.62]],
  ['4', 'Form: Wölbung', 'Wölbung (Kurtosis): Masse in den Rändern gegenüber der Normalverteilung.', [phi, v => 0.5 * Math.exp(-1.25 * Math.abs(v))]],
];
export function Momentbilder() {
  const x = linear(-4, 4, 0, 200);
  const y = linear(0, 0.52, 92, 6);
  return (
    <div className="v2-ds2-multi" style={{ '--n': 4 }}>
      {MOMENTE.map(([nr, name, text, [a, b]]) => (
        <div key={nr} className="v2-ds2-chart">
          <svg viewBox="0 0 200 96" role="img" aria-label={`Schematisch, ${nr}. Moment: ${text}`}>
            <path d={line(a, -4, 4, x, y)} fill="none" stroke={C.mute} strokeWidth="1.8" strokeDasharray="4 3" />
            <path d={line(b, -4, 4, x, y)} fill="none" stroke={C.blue} strokeWidth="2.4" />
            <line x1="0" x2="200" y1="92" y2="92" stroke={C.axis} />
          </svg>
          <b>{nr} · {name}</b><p className="v2-ds2-source">{text}</p>
        </div>
      ))}
    </div>
  );
}

const VERGLEICH = [
  ['mean()', '0.006759995', '0.00112333', 'Lage'], ['sd()', '1.00032', '0.02026788', 'Streuung je Tag'],
  ['sd() * sqrt(250)', '', '0.3204634', 'annualisiert'], ['skewness()', '0.004636246', '−0.4247179', 'Normalreferenz 0'],
  ['kurtosis()', '2.989827', '9.987998', 'Normalreferenz 3'],
];
export function MomentVergleich() {
  return (
    <figure className="v2-ds2-tabelle">
      <figcaption>Gedruckte Ausgaben im Vergleich <span>10.000 standardnormalverteilte Zufallszahlen x · Folie 260; Apple-Aktienkurs-Renditen AAPL.return · Folie 262</span></figcaption>
      <div className="v2-ds2-rollen" role="region" aria-label="Momente im Vergleich" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Befehl</th><th scope="col">x (Simulation)</th><th scope="col">AAPL.return</th><th scope="col">Lesart</th></tr></thead>
          <tbody>{VERGLEICH.map(([c, a, b, t]) => <tr key={c}><th scope="row"><code>{c}</code></th><td>{a || '–'}</td><td><strong>{b}</strong></td><td>{t}</td></tr>)}</tbody>
        </table>
      </div>
    </figure>
  );
}

const ASSETS = [
  ['EURO-Staatsanleihen 5–7J.', '5,94', '3,71', '−0,43', '3,46'], ['MSCI Europe', '5,74', '17,43', '−0,76', '3,77'], ['DAX', '6,08', '23,99', '−0,83', '5,23'],
  ['MDAX', '7,07', '20,36', '−0,88', '6,46'], ['MSCI North America', '5,44', '18,63', '−0,51', '3,16'], ['Dow Jones China Offshore', '7,90', '43,11', '0,01', '5,05'],
  ['MSCI Latin America', '13,32', '31,20', '−1,24', '6,63'], ['XETRA GOLD', '8,56', '15,25', '0,54', '4,27'], ['RICI Rogers Metals', '10,04', '17,07', '−0,35', '4,37'],
  ['Crude Oil DJ-AIGCI', '9,97', '34,87', '−0,71', '5,36'], ['Agriculture DJ-AIGCI', '1,60', '18,67', '−0,18', '3,21'],
];
const num = t => Number(t.replace('−', '-').replace(',', '.'));
function Marke({ value, from, to, zero }) {
  const x = linear(from, to, 2, 98);
  return (
    <svg viewBox="0 0 100 12" preserveAspectRatio="none" aria-hidden="true" style={{ height: '.75rem' }}>
      <rect x={Math.min(x(zero), x(value))} y="4" width={Math.abs(x(value) - x(zero))} height="5" fill={value < zero ? C.orange : C.blue} opacity="0.7" />
      <line x1={x(zero)} x2={x(zero)} y1="0" y2="12" stroke={C.ink} strokeWidth="1" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}
export function AssetFeld() {
  const cols = [[0, 14, 0], [0, 44, 0], [-1.3, 0.6, 0], [2.8, 6.8, 3]];
  return (
    <figure className="v2-ds2-tabelle">
      <figcaption>Rendite- und Risikokennzahlen · Folie 263 · Monatliche Renditen Januar 1996 bis Juni 2010
        <span>Balken beginnen bei der Referenz: 0, bei der Kurtosis bei 3 (Normalverteilung)</span></figcaption>
      <div className="v2-ds2-rollen" role="region" aria-label="Assetklassenvergleich" tabIndex={0}>
        <table>
          <thead><tr>{['Assetklasse', 'Rendite % p.a.', 'Volatilität % p.a.', 'Schiefe', 'Kurtosis'].map(t => <th key={t} scope="col">{t}</th>)}</tr></thead>
          <tbody>{ASSETS.map(([name, ...vals]) => <tr key={name}><th scope="row">{name}</th>{vals.map((t, i) => <td key={i}>{t}<Marke value={num(t)} from={cols[i][0]} to={cols[i][1]} zero={cols[i][2]} /></td>)}</tr>)}</tbody>
        </table>
      </div>
    </figure>
  );
}

export function JbSkala() {
  return (
    <Plot h={150} label="Logarithmische Achse der Jarque-Bera-Statistik: Zufallszahlen 2,3117 unterhalb der Faustregelgrenze 4,6; Apple-Renditen 7794,4 weit darüber.">
      {W => {
        const x = v => 14 + (Math.log10(v) / 4) * (W - 28);
        return (
          <>
            <rect x={x(4.6)} y="50" width={W - 14 - x(4.6)} height="34" fill={C.orange} opacity="0.13" />
            <line x1="14" x2={W - 14} y1="84" y2="84" stroke={C.axis} />
            {[1, 10, 100, 1000, 10000].map(t => <g key={t}><line x1={x(t)} x2={x(t)} y1="84" y2="89" stroke={C.axis} /><text x={x(t)} y="104" textAnchor={t === 10000 ? 'end' : 'middle'}>{t.toLocaleString('de-DE')}</text></g>)}
            <line x1={x(4.6)} x2={x(4.6)} y1="44" y2="118" stroke={C.ink} strokeWidth="2" />
            <text x={x(4.6)} y="132" textAnchor="middle" className="v2-ds2-strong">4,6</text>
            <text x={x(4.6) + 10} y="71">H0 ablehnen (ca. 10 % Signifikanzniveau)</text>
            <circle cx={x(2.3117)} cy="84" r="6.5" fill={C.blue} /><text x={x(2.3117)} y="22" textAnchor="middle" className="v2-ds2-strong">2,3117</text><text x={x(2.3117)} y="37" textAnchor="middle">Zufallszahlen</text>
            <circle cx={x(7794.4)} cy="84" r="6.5" fill={C.orange} /><text x={W - 14} y="22" textAnchor="end" className="v2-ds2-strong">7794,4</text><text x={W - 14} y="37" textAnchor="end">Apple-Renditen</text>
            <text x={W - 14} y="146" textAnchor="end" className="v2-ds2-axis">JB, logarithmische Skala</text>
          </>
        );
      }}
    </Plot>
  );
}
