import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Übung 2.2 · Kenneth Cole (KCP): eigene Visualisierungen und Rechenwege.
// Gedruckte Werte stammen aus den Folien 2–4 (Berk/DeMarzo 2021, S. 306/307).
// Nachrechnungen sind als Herleitung markiert und bestätigen die Musterlösung.
import { useMemo, useState } from 'react';
import { LedgerFigure, Segmented, Kpis, Sheet, Chain, Tex } from './LedgerKit.jsx';
import { fmt } from './finance.js';

const YEARS = [2006, 2007, 2008, 2009, 2010, 2011];
const G = [0.09, 0.08, 0.07, 0.06, 0.05, 0.04];
const PRINTED = {
  umsatz: [518.0, 564.6, 609.8, 652.5, 691.6, 726.2, 755.3],
  ebit: [50.8, 54.9, 58.7, 62.2, 65.4, 68.0],
  steuer: [18.8, 20.3, 21.7, 23.0, 24.2, 25.1],
  ni: [3.7, 3.6, 3.4, 3.1, 2.8, 2.3],
  uv: [4.7, 4.5, 4.3, 3.9, 3.5, 2.9],
  fcf: [23.6, 26.4, 29.3, 32.2, 35.0, 37.6],
};
const WACC = 0.11;
const G_LONG = 0.04;
const CASH = 100;
const DEBT = 3;
const SHARES = 21;

function plan() {
  let s = 518;
  return G.map((g) => {
    const umsatz = s * (1 + g);
    const delta = umsatz - s;
    const ebit = 0.09 * umsatz;
    const steuer = 0.37 * ebit;
    const ni = 0.08 * delta;
    const uv = 0.1 * delta;
    const row = { prev: s, g, umsatz, delta, ebit, steuer, ni, uv, fcf: ebit - steuer - ni - uv };
    s = umsatz;
    return row;
  });
}

/* ------------------------------------------------------------------ */
const Basis = ({ k, children }) => <span className={`cfl-basis cfl-basis--${k}`}>{children}</span>;

export function AssumptionBoard() {
  return (
    <LedgerFigure
      kicker="Folie 2 · alle elf Annahmen"
      title="Bewertungsannahmen, sortiert nach ihrer Rolle im Modell"
      tags={['quelle']}
      lead="Entscheidend ist die Bezugsgröße: Marge und Steuer hängen am Umsatz bzw. EBIT, Investitionen und Working Capital an der Umsatzsteigerung. Die farbigen Marken zeigen, worauf sich jeder Prozentsatz bezieht."
      summary="Fünf Bausteine: Wachstum, Marge und Steuer, Investitionsbedarf, Kapitalkosten, Wertbrücke zum Aktienwert."
      source="Corporate Financial Management · Übung 2.2 · Folie 2 · Berk/DeMarzo (2021), S. 306/307."
    >
      <div className="cfl-board">
        <div className="cfl-tile">
          <h4>1 · Wachstum</h4>
          <dl>
            <div><dt>Umsatz 2005</dt><dd>518 Mio. USD</dd></div>
            <div><dt>Umsatzwachstum 2006</dt><dd>9 %</dd></div>
            <div><dt>Entwicklung bis 2011: jährlich ein Prozentpunkt weniger; ab 2011 langfristig</dt><dd>4 %</dd></div>
          </dl>
        </div>
        <div className="cfl-tile">
          <h4>2 · Marge und Steuer</h4>
          <dl>
            <div><dt>EBIT-Marge<br /><Basis k="umsatz">vom Umsatz</Basis></dt><dd>9 %</dd></div>
            <div><dt>Steuersatz<br /><Basis k="ebit">vom EBIT</Basis></dt><dd>37 %</dd></div>
          </dl>
        </div>
        <div className="cfl-tile">
          <h4>3 · Investitionsbedarf</h4>
          <dl>
            <div><dt>Zunahme Nettoumlaufvermögen<br /><Basis k="delta">der Umsatzsteigerung</Basis></dt><dd>10 %</dd></div>
            <div><dt>Nettoinvestitionen<br /><Basis k="delta">der Umsatzsteigerung</Basis></dt><dd>8 %</dd></div>
          </dl>
        </div>
        <div className="cfl-tile">
          <h4>4 · Kapitalkosten</h4>
          <dl>
            <div><dt>Gewichteter Kapitalkostensatz (WACC)</dt><dd>11 %</dd></div>
          </dl>
        </div>
        <div className="cfl-tile">
          <h4>5 · Wertbrücke</h4>
          <dl>
            <div><dt>Liquide Mittel</dt><dd>100 Mio. USD</dd></div>
            <div><dt>Schulden</dt><dd>3 Mio. USD</dd></div>
            <div><dt>Ausstehende Aktien</dt><dd>21 Mio.</dd></div>
          </dl>
        </div>
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
export function GrowthPath() {
  const labels = [2005, ...YEARS];
  return (
    <LedgerFigure
      kicker="Folie 3 · gedruckte Werte"
      title="Wachstum sinkt – Umsatz und Free Cash Flow steigen trotzdem"
      tags={['quelle']}
      lead="Je Jahr stehen Umsatz und Wachstumsrate neben dem freien Cashflow (FCFU). Der Umsatz wächst weiter, obwohl die Wachstumsrate fällt. Beide Balkenskalen beginnen bei null."
      summary="Umsatz 518,0 → 755,3 Mio. USD bei Wachstum 9 % → 4 %; FCFU 23,6 → 37,6 Mio. USD."
      source="Lösung I · Folie 3 · Mio. USD."
    >
      <div className="cf-kcp-years">
        <div className="cf-kcp-heading"><b>Jahr</b><b>Umsatz · Mio. USD</b><b>Rate</b><b>FCFU · Mio. USD</b></div>
        {labels.map((year, i) => (
          <div key={year}>
            <strong>{year}</strong>
            <div className="cf-kcp-sales">
              <span style={{ width: `${100 * PRINTED.umsatz[i] / 800}%` }} />
              <b>{fmt(PRINTED.umsatz[i])}</b>
            </div>
            <div className="cf-kcp-growth">{i ? `+${Math.round(G[i - 1] * 100)} %` : 'Basis'}</div>
            <div className="cf-kcp-cash">
              {i ? <>
                <span style={{ width: `${100 * PRINTED.fcf[i - 1] / 40}%` }} />
                <b>{fmt(PRINTED.fcf[i - 1])}</b>
              </> : '–'}
            </div>
          </div>
        ))}
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
export function FcfStepper() {
  const rows = useMemo(() => plan(), []);
  const [i, setI] = useState(0);
  const r = rows[i];
  const P = (k, j = i) => `Folie 3: ${fmt(PRINTED[k][j])}`;
  const sheet = [
    { label: `Umsatz ${YEARS[i] - 1}`, how: i ? '\\text{Vorjahr der Rechnung}' : '\\text{Ausgangswert}', value: fmt(r.prev, 2) },
    { op: '×', label: 'Wachstumsfaktor', how: `1+${fmt(r.g * 100, 0)}\\,\\%`, value: fmt(1 + r.g, 2) },
    { op: '=', label: `Umsatz ${YEARS[i]}`, how: `${fmt(r.prev, 2).replace(',', '{,}')}\\cdot${fmt(1 + r.g, 2).replace(',', '{,}')}`, value: fmt(r.umsatz, 2), printed: P('umsatz', i + 1) },
    { label: 'Umsatzsteigerung ΔU', how: `U_{${YEARS[i]}}-U_{${YEARS[i] - 1}}`, value: fmt(r.delta, 2) },
    { label: 'EBIT', how: '9\\,\\%\\cdot U', value: fmt(r.ebit, 2), printed: P('ebit') },
    { op: '−', label: 'Ertragsteuer', how: '37\\,\\%\\cdot EBIT', value: fmt(r.steuer, 2), printed: P('steuer'), kind: 'minus' },
    { op: '−', label: 'Δ Nettoinvestition', how: '8\\,\\%\\cdot \\Delta U', value: fmt(r.ni, 2), printed: P('ni'), kind: 'minus' },
    { op: '−', label: 'Δ Netto-Umlaufvermögen', how: '10\\,\\%\\cdot \\Delta U', value: fmt(r.uv, 2), printed: P('uv'), kind: 'minus' },
    { op: '=', label: 'FCFU', how: 'EBIT-\\text{Steuer}-\\Delta NI-\\Delta NUV', value: fmt(r.fcf, 2), printed: P('fcf'), kind: 'total' },
  ];
  return (
    <LedgerFigure
      kicker="Rechenweg je Planjahr"
      title="Vom Umsatz zum freien Cashflow – Jahr für Jahr nachgerechnet"
      tags={['herleitung', 'interaktiv']}
      lead="Wähle ein Planjahr. Die Rechnung läuft mit ungerundeten Zwischenwerten; darunter steht jeweils der gedruckte Wert der Musterlösung. Abweichungen entstehen nur durch Rundung."
      summary={`${YEARS[i]}: FCFU = ${fmt(r.ebit, 2)} − ${fmt(r.steuer, 2)} − ${fmt(r.ni, 2)} − ${fmt(r.uv, 2)} = ${fmt(r.fcf, 2)} Mio. USD (gedruckt ${fmt(PRINTED.fcf[i])}).`}
      source="Annahmen Folie 2, gedruckte Werte Folie 3. Ungerundete Nachrechnung = Herleitung."
    >
      <div className="cfl-controls">
        <Segmented label="Planjahr" options={YEARS.map((y, j) => ({ value: j, label: String(y) }))} value={i} onChange={setI} />
      </div>
      <Sheet rows={sheet} columns={['Position', 'Rechnung', 'Mio. USD']} caption={`FCF-Rechnung ${YEARS[i]}`} />
      <p className="cfl-note"><b>Merke:</b> Steuern hängen am EBIT, Nettoinvestitionen und Working Capital an der <b>Umsatzsteigerung</b> ΔU – nicht am Umsatzniveau. Deshalb sinken diese beiden Abzüge, wenn das Wachstum nachlässt.</p>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
// Gedruckte FCFs aus Folie 3. Für die Sensitivität werden nur g und WACC variiert.
function valuation(g, w) {
  const tv = (PRINTED.fcf.at(-1) * (1 + g)) / (w - g);
  const pvF = PRINTED.fcf.reduce((s, f, j) => s + f / (1 + w) ** (j + 1), 0);
  const pvTv = tv / (1 + w) ** YEARS.length;
  return { tv, pvF, pvTv, price: (pvF + pvTv + CASH - DEBT) / SHARES };
}

export function TerminalValue() {
  const [g, setG] = useState(0.04);
  const [w, setW] = useState(0.11);
  const { tv, pvF, pvTv, price } = valuation(g, w);
  const isSource = Math.abs(g - 0.04) < 1e-9 && Math.abs(w - 0.11) < 1e-9;
  return (
    <LedgerFigure
      kicker="Ewige Rente ab 2012"
      title="Fortführungswert: ein Cashflow, ein Wachstum, eine Differenz"
      tags={['quelle', 'herleitung']}
      lead="Der Fortführungswert fasst alle Cashflows nach 2011 als wachsende ewige Rente zusammen. Der Zähler ist der Cashflow des Folgejahres 2012."
      summary="558,6 Mio. USD = 37,6 · 1,04 / (0,11 − 0,04). Er steht am Ende 2011 und muss noch sechs Jahre abgezinst werden."
      source="Formel und Ergebnis: Folie 3. FCF 2012 als Zwischenschritt sowie die Sensitivität unten sind Herleitungen, nicht Teil der Musterlösung."
    >
      <Chain items={[
        { label: 'FCF 2011 · Folie 3', value: '37,6' },
        { op: '×' },
        { label: '1 + g', value: '1,04' },
        { op: '=' },
        { label: 'FCF 2012 · Herleitung', value: fmt(37.6 * 1.04, 2) },
        { op: '÷' },
        { label: 'WACC − g', value: '0,11 − 0,04 = 0,07' },
        { op: '=' },
        { label: 'Fortführungswert Ende 2011', value: '558,6', key: true },
      ]} />
      <div style={{ marginTop: 'var(--space-5)', paddingTop: 'var(--space-4)', borderTop: '1px dashed var(--learning-grid-line)' }}>
        <p className="cfl-note" style={{ marginTop: 0 }}><b>Sensitivität (eigene Rechnung):</b> Wie stark reagiert der Aktienwert, wenn sich nur g oder WACC ändern? Alle übrigen Werte bleiben wie in der Musterlösung.</p>
        <table className="cf-kcp-sensitivity">
          <caption>Wert je Aktie in USD · Wähle eine Kombination für den Rechenweg.</caption>
          <thead>
            <tr><th scope="col">g ↓</th>{[10, 11, 12].map(rate => <th key={rate} scope="col">WACC<br />{rate} %</th>)}</tr>
          </thead>
          <tbody>
            {[2, 3, 4, 5, 6].map(growth => (
              <tr key={growth}>
                <th scope="row">{growth} %</th>
                {[10, 11, 12].map(rate => {
                  const value = valuation(growth / 100, rate / 100).price;
                  const selected = g === growth / 100 && w === rate / 100;
                  return (
                    <td key={rate}>
                      <button type="button" aria-pressed={selected}
                        aria-label={`Wachstum ${growth} %, WACC ${rate} %, ${fmt(value, 2)} USD`}
                        onClick={() => { setG(growth / 100); setW(rate / 100); }}>
                        {fmt(value, 2)}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
        <p className="cf-kcp-now" aria-live="polite">
          Bei <b>{fmt(g * 100, 0)} % Wachstum</b> und <b>{fmt(w * 100, 0)} % WACC</b> beträgt der Wert je Aktie <b>{fmt(price, 2)} USD</b>.
        </p>
        <Kpis items={[
          { label: 'Fortführungswert Ende 2011', value: fmt(tv, 1) },
          { label: 'davon Barwert Anfang 2006', value: fmt(pvTv, 1) },
          { label: 'Operativer Unternehmenswert', value: fmt(pvF + pvTv, 1) },
          { label: isSource ? 'Wert je Aktie · entspricht Folie 4' : 'Wert je Aktie · eigene Rechnung', value: `${fmt(price, 2)} USD`, key: true },
        ]} />
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
export function DiscountLadder() {
  const pv = PRINTED.fcf.map((f, j) => f / (1 + WACC) ** (j + 1));
  const pvTv = 558.6 / (1 + WACC) ** 6;
  const total = pv.reduce((a, b) => a + b, 0) + pvTv;
  const share = pvTv / total;
  const W = 720;
  const bx = (v) => 8 + (v / 430) * (W - 16);
  return (
    <LedgerFigure
      kicker="Lösung II · Folie 4"
      title="Abzinsen: Woraus sich 424,8 Mio. USD zusammensetzen"
      tags={['quelle', 'herleitung']}
      lead="Jeder Cashflow wird mit dem Faktor 1/1,11^t auf Anfang 2006 abgezinst. In Periode 6 stehen FCF 2011 und Fortführungswert gemeinsam im Zähler."
      summary={`Die sechs Planjahre tragen zusammen nur ${fmt(total - pvTv, 1)} Mio. USD bei; der abgezinste Fortführungswert ${fmt(pvTv, 1)} Mio. USD – rund ${Math.round(share * 100)} % des Unternehmenswerts.`}
      source="Cashflows und Summe 424,8: Folien 3–4. Abzinsungsfaktoren, Einzelbarwerte und Anteil: Herleitung; Summe 424,85 bestätigt die gedruckte 424,8."
    >
      <div className="cfl-sheet-wrap">
        <table className="cfl-sheet">
          <caption className="sr-only">Barwerte der Planjahre</caption>
          <thead><tr><th>Jahr</th><th>t</th><th style={{ textAlign: 'right' }}>Cashflow</th><th style={{ textAlign: 'right' }}>Faktor 1/1,11^t</th><th style={{ textAlign: 'right' }}>Barwert</th></tr></thead>
          <tbody>
            {YEARS.map((y, j) => (
              <tr key={y}>
                <td className="cfl-num" style={{ textAlign: 'left' }}>{y}</td>
                <td className="cfl-num" style={{ textAlign: 'left' }}>{j + 1}</td>
                <td className="cfl-num">{j === 5 ? '37,6 + 558,6' : fmt(PRINTED.fcf[j])}</td>
                <td className="cfl-num">{fmt(1 / (1 + WACC) ** (j + 1), 4)}</td>
                <td className="cfl-num">{j === 5 ? `${fmt(pv[j], 2)} + ${fmt(pvTv, 2)}` : fmt(pv[j], 2)}</td>
              </tr>
            ))}
            <tr className="is-total"><td colSpan={4}>Operativer Unternehmenswert (UW)</td><td className="cfl-num">{fmt(total, 2)}<span className="cfl-printed">Folie 4: 424,8</span></td></tr>
          </tbody>
        </table>
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} 78`} role="img" aria-label={`Zusammensetzung des Unternehmenswerts: Planjahre ${fmt(total - pvTv, 1)}, Fortführungswert ${fmt(pvTv, 1)}`} style={{ marginTop: 'var(--space-4)' }}>
        {pv.map((v, j) => {
          const x = bx(pv.slice(0, j).reduce((sum, year) => sum + year, 0));
          return <rect key={j} x={x} y="18" width={bx(v) - 8 - 1.5} height="26" rx="3" fill="var(--color-module-green)" opacity={0.45 + j * 0.07} />;
        })}
        <rect x={bx(total - pvTv)} y="18" width={bx(pvTv) - 8} height="26" rx="3" fill="var(--color-accent)" opacity="0.75" />
        <text x="8" y="12" className="cfl-t-strong">Planjahre 2006–2011 · {fmt(total - pvTv, 1)}</text>
        <text x={W - 8} y="12" textAnchor="end" className="cfl-t-strong">Fortführungswert · {fmt(pvTv, 1)} ({Math.round(share * 100)} %)</text>
        <text x="8" y="64" className="cfl-t-mono">0</text>
        <text x={bx(total)} y="64" textAnchor="end" className="cfl-t-mono">424,8 Mio. USD</text>
      </ReadingGraphic>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
export function ValueBridge() {
  const W = 720;
  const H = 230;
  const top = 24;
  const base = 186;
  const sy = (v) => base - (v / 540) * (base - top);
  const bars = [
    { label: ['Operativer', 'Unternehmenswert'], from: 0, to: 424.8, txt: '424,8', tone: 'var(--color-module-green)' },
    { label: ['+ Liquide', 'Mittel'], from: 424.8, to: 524.8, txt: '+100,0', tone: 'var(--color-module-green)', light: true },
    { label: ['− Schulden'], from: 521.8, to: 524.8, txt: '−3,0', tone: 'var(--color-error)' },
    { label: ['= Wert des', 'Eigenkapitals'], from: 0, to: 521.8, txt: '521,8', tone: 'var(--color-accent)' },
  ];
  const RUNNING = [424.8, 524.8, 521.8];
  const cw = 120;
  const gap = 22;
  const x0 = 20;
  return (
    <LedgerFigure
      kicker="Wertbrücke · Folie 4"
      title="Vom operativen Unternehmenswert zum Wert einer Aktie"
      tags={['quelle']}
      lead="Der operative Wert gehört allen Kapitalgebern. Erst nach Liquidität und Schulden bleibt der Wert des Eigenkapitals – geteilt durch die Aktienzahl."
      summary="(424,8 + 100 − 3) / 21 = 24,85 USD je Aktie."
      source="Folie 4 · Zwischensumme 521,8 Mio. USD als Herleitung aus den gedruckten Werten."
    >
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label="Wasserfall: 424,8 plus 100 minus 3 gleich 521,8 Millionen US-Dollar, geteilt durch 21 Millionen Aktien gleich 24,85 US-Dollar">
        <line className="cfl-axis" x1="10" x2={x0 + 4 * (cw + gap)} y1={base} y2={base} />
        {bars.map((b, i) => {
          const x = x0 + i * (cw + gap);
          const y1 = sy(Math.max(b.from, b.to));
          const y2 = sy(Math.min(b.from, b.to));
          return (
            <g key={b.label.join()}>
              <rect x={x} y={y1} width={cw} height={Math.max(2.5, y2 - y1)} rx="4" fill={b.tone} opacity={b.light ? 0.45 : 0.85} />
              <text x={x + cw / 2} y={y1 - 7} textAnchor="middle" className="cfl-t-mono cfl-t-strong">{b.txt}</text>
              {b.label.map((t, k) => <text key={t} x={x + cw / 2} y={base + 17 + k * 14} textAnchor="middle" style={{ fontSize: 11.5 }}>{t}</text>)}
              {i < bars.length - 1 && <line x1={x + cw} x2={x + cw + gap} y1={sy(RUNNING[i])} y2={sy(RUNNING[i])} stroke="var(--learning-axis-line)" strokeDasharray="3 3" />}
            </g>
          );
        })}
        <g>
          <rect x={x0 + 4 * (cw + gap) + 4} y={sy(521.8)} width="104" height={base - sy(521.8)} rx="10" fill="var(--color-accent-subtle)" stroke="var(--color-accent)" />
          <text x={x0 + 4 * (cw + gap) + 56} y={sy(521.8) + 40} textAnchor="middle">÷ 21 Mio. Aktien</text>
          <text x={x0 + 4 * (cw + gap) + 56} y={sy(521.8) + 74} textAnchor="middle" className="cfl-t-mono cfl-t-strong" style={{ fontSize: 20, fill: 'var(--color-accent)' }}>24,85</text>
          <text x={x0 + 4 * (cw + gap) + 56} y={sy(521.8) + 94} textAnchor="middle">USD je Aktie</text>
        </g>
      </ReadingGraphic>
      <p className="cfl-note">Typischer Vorzeichenfehler: liquide Mittel <b>addieren</b>, Schulden <b>abziehen</b>. Formal: <Tex expr="P=\frac{UW+\text{Liquide Mittel}-\text{Schulden}}{\text{Aktienzahl}}" />.</p>
    </LedgerFigure>
  );
}
