// Kapitel 7: Regression. Schätzwerte und Standardfehler aus den gedruckten
// summary()-Ausgaben; Intervalle (±1,96 Standardfehler) sind eigene Berechnung.
import { Plot } from './Charts.jsx';
import { C, de } from './base.js';

const linear = (a, b, from, to) => v => from + ((v - a) / (b - a)) * (to - from);

export function Rollen() {
  return (
    <div className="v2-ds2-rollenbild">
      <div><strong>Abhängige Variable Y</strong>Zielgröße, Regressand, endogene Variable, erklärte Variable. Die Quelle verlangt eine metrische Zielgröße.</div>
      <i aria-label="wird erklärt durch">~</i>
      <div><strong>Unabhängige Variable X</strong>Einflussgröße, Determinante, Regressor, exogene Variable, erklärende Variable, Prädiktor. Einfach: ein Regressor. Multipel: mehrere Regressoren.</div>
    </div>
  );
}

const KODES = {
  segment: ['Marktsegment', ['Dummy1', 'Dummy2', 'Dummy3'], ['DAX', 'MDAX', 'SDAX', 'Sonst. Aktien'], 'Folie 301 · vollständige Dummykodierung', 'DAX'],
  smoker: ['smoker', ['Yes-Dummy'], ['No', 'Yes'], 'Folie 339 · Referenz: Nichtraucher', 'No'],
  day: ['day', ['Sat', 'Sun', 'Thur'], ['Fri', 'Sat', 'Sun', 'Thur'], 'Folie 339 · Referenz: Freitag', 'Fri'],
};
export function Dummies({ art }) {
  const [head, cols, rows, caption, ref] = KODES[art];
  return (
    <table className="v2-ds2-dummy">
      <caption>{caption}</caption>
      <thead><tr><th scope="col">{head}</th>{cols.map(c => <th key={c} scope="col">{c}</th>)}</tr></thead>
      <tbody>{rows.map((r, i) => <tr key={r}><th scope="row">{r}{r === ref && ' · Referenz'}</th>{cols.map((c, k) => <td key={c} className={i === k + 1 ? 'is-eins' : ''}>{i === k + 1 ? 1 : 0}</td>)}</tr>)}</tbody>
    </table>
  );
}

const KOEF = {
  alpha: { rows: [['α̂ Apple', 0.0007911, 0.0002494, C.blue]], domain: [-0.0002, 0.0014], refs: [[0, 'H0: α = 0']], digits: 7, note: 'p = 0,001524485' },
  beta: { rows: [['β̂ Apple', 1.0314156, 0.0193725, C.blue]], domain: [-0.08, 1.16], refs: [[0, 'H0: β = 0'], [1, 'H0: β = 1']], digits: 7, note: 'gegen 0: p < 2e−16 · gegen 1: p = 0,1049602' },
  raucher: { rows: [['tip ~ smoker', 0.01686, 0.18276, C.mute], ['tip ~ total_bill + smoker', -0.148924, 0.135159, C.orange]], domain: [-0.5, 0.45], refs: [[0, '0']], digits: 5, note: 'Koeffizient smokerYes: p = 0,927 allein, p = 0,272 mit Rechnungshöhe' },
};
export function KoefAchse({ art }) {
  const { rows, domain, refs, digits, note } = KOEF[art];
  return (
    <figure className="v2-ds2-chart">
    <Plot h={62 + rows.length * 56} label={`${rows.map(([n, e, s]) => `${n}: ${de(e, digits)}, Standardfehler ${de(s, digits)}`).join('; ')}. ${note}`}>
      {(W, H) => {
        const x = linear(domain[0], domain[1], 8, W - 8);
        return (
          <>
            {refs.map(([v, t]) => <g key={t}><line x1={x(v)} x2={x(v)} y1="20" y2={H - 28} stroke={C.ink} strokeDasharray="5 4" strokeWidth="1.8" /><text x={x(v)} y="13" textAnchor={x(v) > W - 60 ? 'end' : x(v) < 50 ? 'start' : 'middle'} className="v2-ds2-strong">{t}</text></g>)}
            {rows.map(([name, e, s, color], i) => {
              const y = 60 + i * 56;
              return <g key={name}><text x="0" y={y - 18} className="v2-ds2-halo">{name}</text><line x1={x(e - 1.96 * s)} x2={x(e + 1.96 * s)} y1={y} y2={y} stroke={color} strokeWidth="4" /><circle cx={x(e)} cy={y} r="6.5" fill={color} stroke={C.sheet} strokeWidth="2" /><text x={x(e)} y={y + 22} textAnchor={x(e) > W - 60 ? 'end' : 'middle'} className="v2-ds2-strong v2-ds2-mono v2-ds2-halo">{de(e, digits)}</text></g>;
            })}

          </>
        );
      }}
    </Plot>
    <figcaption className="v2-ds2-source">{note} · Eigene Näherung der Intervalle mit ±1,96 Standardfehlern.</figcaption>
    </figure>
  );
}

const GOLD = [
  ['FX', -0.8674, 0.1466, '6,41e−09', -0.71601, 0.14715, '1,57e−06'], ['Infl', 0.8115, 0.22, '0,000252', 1.02441, 0.22765, '8,64e−06'],
  ['MSCI', 0.18852, 0.05789, '0,00121', 0.12654, 0.05629, '0,0251'], ['T.Bill', -0.4494, 0.2289, '0,0502', -0.72623, 0.23479, '0,0021'],
];
export function GoldKoeffizienten() {
  return (
    <figure className="v2-ds2-chart">
      <figcaption>Steigungen für Gold <span className="v2-ds2-legend"><span><i style={{ background: C.mute }} />einzeln geschätzt</span><span><i style={{ background: C.orange }} />gemeinsam geschätzt</span></span></figcaption>
      <Plot h={360} label={GOLD.map(r => `${r[0]}: einzeln ${de(r[1], 4)}, p ${r[3]}; gemeinsam ${de(r[4], 4)}, p ${r[6]}`).join('. ')}>
        {W => {
          const x = linear(-1.25, 1.55, 52, W - 8);
          return (
            <>
              <line x1={x(0)} x2={x(0)} y1="6" y2="326" stroke={C.ink} strokeDasharray="5 4" />
              {GOLD.map(([name, a, sa, pa, b, sb, pb], i) => (
                <g key={name}>
                  <text x="0" y={48 + i * 80} className="v2-ds2-strong">{name}</text>
                  {[[a, sa, pa, C.mute], [b, sb, pb, C.orange]].map(([e, s, p, color], k) => {
                    const y = 34 + i * 80 + k * 28;
                    return <g key={k}><line x1={x(e - 1.96 * s)} x2={x(e + 1.96 * s)} y1={y} y2={y} stroke={color} strokeWidth="4" /><circle cx={x(e)} cy={y} r="5.5" fill={color} /><text x={e < 0 ? x(0) + 8 : x(0) - 8} y={y + 4} textAnchor={e < 0 ? 'start' : 'end'} className="v2-ds2-mono">{W > 420 ? `${de(e, 3)} · ` : ''}p={p}</text></g>;
                  })}
                </g>
              ))}
              {[-1, 0, 1].map(v => <text key={v} x={x(v)} y="344" textAnchor="middle">{de(v)}</text>)}
            </>
          );
        }}
      </Plot>
      <p className="v2-ds2-source">Schätzwerte, Standardfehler und p-Werte: Folien 360–363. Striche: ±1,96 Standardfehler, eigene Berechnung.</p>
    </figure>
  );
}

const TAGE = [['Fri', 2.73474, 'Referenz'], ['Sat', 2.99311, '+0,25837'], ['Sun', 3.25513, '+0,52039'], ['Thur', 2.77145, '+0,03671']];
export function Tagesmittel() {
  return (
    <figure className="v2-ds2-chart">
    <Plot h={210} label="Freitag als Referenz 2,73474; Samstag plus 0,25837, Sonntag plus 0,52039, Donnerstag plus 0,03671.">
      {W => {
        const x = linear(2.65, 3.35, 46, W - 12);
        return (
          <>
            <line x1={x(2.73474)} x2={x(2.73474)} y1="18" y2="182" stroke={C.ink} strokeDasharray="5 4" />
            <text x={x(2.73474)} y="12" className="v2-ds2-strong">Intercept 2,73474 = Mittelwert Freitag</text>
            {TAGE.map(([d, m, t], i) => <g key={d}><text x="0" y={46 + i * 42} className="v2-ds2-strong">{d}</text><line x1={x(2.73474)} x2={x(m)} y1={42 + i * 42} y2={42 + i * 42} stroke={C.orange} strokeWidth="7" opacity="0.6" /><circle cx={x(m)} cy={42 + i * 42} r="6" fill={C.blue} /><text x={x(m) > W - 90 ? x(m) - 12 : x(m) + 12} y={(x(m) > W - 90 ? 30 : 46) + i * 42} textAnchor={x(m) > W - 90 ? 'end' : 'start'} className="v2-ds2-mono v2-ds2-halo">{t}</text></g>)}

          </>
        );
      }}
    </Plot>
    <figcaption className="v2-ds2-source">Mittleres Trinkgeld in $ (Ausschnitt). Die Mittelwerte ergeben sich aus dem Achsenabschnitt und dem jeweiligen Tageskoeffizienten.</figcaption>
    </figure>
  );
}

export function Prognose() {
  const rows = [['β0', '0,2', 'signifikant'], ['β1 · VG', '2,2', 'signifikant'], ['β2 · Bilanz', '1,4', 'nicht signifikant']];
  return (
    <figure className="v2-ds2-tabelle">
      <table>
        <thead><tr>{['Parameter', 'Schätzwert', 'Quellbewertung', 'in der Prognose'].map(t => <th key={t} scope="col">{t}</th>)}</tr></thead>
        <tbody>{rows.map(([a, b, c]) => <tr key={a}><th scope="row">{a}</th><td>{b}</td><td>{c}</td><td>{c === 'signifikant' ? 'bleibt' : 'entfällt'}</td></tr>)}</tbody>
      </table>
    </figure>
  );
}

const PFADE = {
  tips: { start: 20.51328, steps: [['Start: alle Variablen', 20.51328, '20,51328'], ['day entfernen', 15.116, '15,116'], ['time entfernen', 13.117, '13,117'], ['sex entfernen', 11.157, '11,157'], ['smoker entfernen', 9.528, '9,528']], domain: [8, 21.5], end: 'total_bill und size bleiben' },
  gold: { start: 1528.433, steps: [['Start: neun Parameter', 1528.433, '1528,433'], ['T.Bill.lag entfernen', 1526.48, '1526,48'], ['MSCI.lag entfernen', 1524.56, '1524,56'], ['Infl.lag entfernen', 1523.14, '1523,14']], domain: [1522.6, 1528.7], end: 'FX, FX.lag, Infl, MSCI und T.Bill bleiben' },
};
export function AicTreppe({ art }) {
  const { steps, domain, end } = PFADE[art];
  return (
    <Plot h={steps.length * 48 + 44} label={`AIC je Schritt: ${steps.map(([n, , t]) => `${n} ${t}`).join('; ')}. ${end}.`}>
      {(W, H) => {
        const x = linear(domain[0], domain[1], 14, W - 14);
        return (
          <>
            {steps.map(([name, v, text], i) => {
              const y = 38 + i * 48;
              const left = x(v) > W * 0.55;
              return (
                <g key={name}>
                  {i > 0 && <path d={`M${x(steps[i - 1][1])},${y - 48}V${y}H${x(v)}`} fill="none" stroke={C.blue} strokeWidth="2.5" />}
                  <circle cx={x(v)} cy={y} r="6" fill={i === steps.length - 1 ? C.orange : C.blue} />
                  <text x={left ? x(v) - 12 : x(v) + 12} y={y - 13} textAnchor={left ? 'end' : 'start'} className="v2-ds2-halo"><tspan className="v2-ds2-strong v2-ds2-mono">{text}</tspan>  {name}</text>
                </g>
              );
            })}
            <text x="14" y={H - 4} className="v2-ds2-strong">{end}</text>
            <text x={W - 14} y="12" textAnchor="end" className="v2-ds2-axis">kleineres AIC ← → größeres AIC</text>
          </>
        );
      }}
    </Plot>
  );
}

export function FVergleich() {
  const rows = [['tip ~ total_bill', 203.4, 'F = 203,4; p < 2,2e−16', 'Global signifikant.'], ['tip ~ day', 1.672, 'F = 1,672; p = 0,1736', 'Auf dem 5 %-Niveau nicht signifikant.']];
  return (
    <Plot h={128} label={rows.map(r => `${r[0]}: ${r[2]}. ${r[3]}`).join(' ')}>
      {W => rows.map(([m, f, t, s], i) => (
        <g key={m}><text x="0" y={16 + i * 66} className="v2-ds2-strong v2-ds2-mono">{m}</text><text x={W} y={16 + i * 66} textAnchor="end">{t}</text>
          <rect x="0" y={24 + i * 66} width={Math.max(3, (f / 203.4) * W)} height="12" fill={i ? C.mute : C.blue} opacity="0.7" /><text x="0" y={52 + i * 66}>{s}</text></g>
      ))}
    </Plot>
  );
}

export function R2Zuwachs() {
  return (
    <Plot h={104} label="R² allein mit Rechnungshöhe 45,66 Prozent, vollständiges tips-Modell 47,01 Prozent, zusätzlicher erklärter Anteil 1,35 Prozentpunkte. extractAIC mit 9 Parametern: 20,51328.">
      {W => (
        <>
          <rect x="0" y="30" width={W} height="24" fill={C.grid} /><rect x="0" y="30" width={W * 0.4566} height="24" fill={C.blue} opacity="0.65" /><rect x={W * 0.4566} y="30" width={W * 0.0135} height="24" fill={C.orange} />
          <text x="0" y="20" className="v2-ds2-strong">45,66 % allein mit Rechnungshöhe</text>
          <text x={W * 0.4566} y="74" className="v2-ds2-strong">+1,35 Prozentpunkte</text><text x="0" y="74">vollständig: 47,01 %</text>
          <text x="0" y="98">extractAIC · 9 Parameter: 20,51328</text>
        </>
      )}
    </Plot>
  );
}


export function Criteria({ items }) {
  return (
    <dl className="v2-ds2-criteria">
      {items.map(({ tag, title, subtitle, points }) =>
        <div key={title}>
          <dt>{tag && <small>{tag}</small>}{title}{subtitle && <span>{subtitle}</span>}</dt>
          <dd>{points.map(p => <p key={p}>{p}</p>)}</dd>
        </div>)}
    </dl>
  );
}

export function FitValues({ items }) {
  return <dl className="v2-ds2-fit">{items.map(({ label, value }) =>
    <div key={label}><dt>{label}</dt><dd>{value}</dd></div>)}</dl>;
}
