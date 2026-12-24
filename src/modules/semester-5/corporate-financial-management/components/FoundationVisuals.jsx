import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 1–2 · Grundlagen, Finanzberichte, CAPM: eigene didaktische Visualisierungen.
// Quellwerte stammen aus den nachgebauten Tabellen der Topics; Kennzahlen, die die
// Quelle nicht selbst ausrechnet, sind als Herleitung markiert.
import { useState } from 'react';
import { LedgerFigure, Segmented, Kpis, Sheet } from './LedgerKit.jsx';
import { fmt, pct } from './finance.js';

/* ------------------------------------------------------------------ */
/* Liquiditätstreppe: Zähler wächst, Nenner bleibt                      */
/* ------------------------------------------------------------------ */
const LIQ = {
  folie11: {
    unit: 'Tsd.',
    years: ['2009', '2008'],
    cash: { 2009: 1033, 2008: 368 },
    recv: { 2009: 7200, 2008: 7899 },
    inv: { 2009: 1, 2008: 1 },
    cl: { 2009: 7369, 2008: 6899 },
    digits: 0,
    printed: null,
    source: 'Bilanzwerte: Bilanzbeispiel Folie 11 (Pape 2023, S. 334); Formeln Folie 15. Die Quelle rechnet die Grade für dieses Beispiel nicht aus – alle Quoten sind Herleitung.',
    summary: 'Barliquidität 2009 nur rund 14 %, 2008 rund 5 %. Erst mit den kurzfristigen Forderungen decken die Mittel die kurzfristigen Verbindlichkeiten (rund 112 % bzw. 120 %). Vorräte von 1 ändern am 3. Grad praktisch nichts.',
  },
  global: {
    unit: 'Mio. EUR',
    years: ['2018', '2017'],
    cash: { 2018: 21.2, 2017: 19.5 },
    recv: { 2018: 18.5, 2017: 13.2 },
    inv: { 2018: 15.3, 2017: 14.3 },
    cl: { 2018: 48.0, 2017: 44.0 },
    digits: 1,
    printed: { 2018: ['0,44', '0,83'], 2017: ['0,44', '0,74'] },
    source: 'Bilanz Global: Übung 2.1, Folien 4–5 (Berk/DeMarzo 2021). L1 und L2 entsprechen der Musterlösung; L3 mit Bestand ist Herleitung nach der Formel aus Kapitel 2.1, Folie 21.',
    summary: 'Die Barliquidität bleibt bei 0,44. Weil die Forderungen stärker wachsen als die kurzfristigen Verbindlichkeiten, steigt L2 von 0,74 auf 0,83; erst mit dem Bestand übersteigen die Mittel die kurzfristigen Verbindlichkeiten.',
  },
};

export function LiquidityStairs({ dataset = 'global' }) {
  const d = LIQ[dataset];
  const [year, setYear] = useState(d.years[0]);
  const c = d.cash[year]; const r = d.recv[year]; const v = d.inv[year]; const k = d.cl[year];
  const grades = [
    { name: 'L1 · Barliquidität', parts: [c], q: c / k },
    { name: 'L2 · kurzfristig', parts: [c, r], q: (c + r) / k },
    { name: 'L3 · mittelfristig', parts: [c, r, v], q: (c + r + v) / k },
  ];
  const COLORS = ['var(--color-module-green)', 'var(--color-accent)', 'var(--learning-purple-text)'];
  const NAMES = ['liquide Mittel', 'kurzfristige Forderungen', 'Vorräte / Bestand'];
  const max = Math.max(...grades.map((g) => g.q), 1) * 1.08;
  const W = 640; const L = 150; const R = 600; const rowH = 46;
  const sx = (q) => L + (q / max) * (R - L);
  return (
    <LedgerFigure
      id={`cfm-liq-${dataset}`}
      kicker="Liquiditätsgrade"
      title="Gleicher Nenner, wachsender Zähler"
      tags={dataset === 'global' ? ['quelle', 'herleitung', 'interaktiv'] : ['herleitung', 'interaktiv']}
      lead="Jede Stufe nimmt weniger liquide Mittel in den Zähler auf. Die senkrechte Linie markiert 100 %: Dort decken die Mittel die kurzfristigen Verbindlichkeiten genau."
      summary={d.summary}
      source={d.source}
    >
      <div className="cfl-controls">
        <Segmented label="Jahr" options={d.years.map((y) => ({ value: y, label: y }))} value={year} onChange={setYear} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${grades.length * rowH + 58}`} role="img" aria-label={grades.map((g) => `${g.name}: ${pct(g.q, 1)}`).join('; ')}>
        <line x1={sx(1)} x2={sx(1)} y1="4" y2={grades.length * rowH + 8} stroke="var(--cfl-ink)" strokeDasharray="4 3" />
        <text x={sx(1)} y={grades.length * rowH + 24} textAnchor="middle" className="cfl-t-small">{`100 % = kurzfr. Verbindlichkeiten ${fmt(k, d.digits)}`}</text>
        {grades.map((g, i) => {
          const y = 10 + i * rowH;
          let acc = 0;
          return (
            <g key={g.name}>
              <text x={L - 10} y={y + 18} textAnchor="end" className="cfl-t-strong">{g.name}</text>
              {g.parts.map((p, j) => {
                const x0 = sx(acc / k); acc += p;
                return <rect key={j} x={x0} y={y} width={Math.max(1.5, sx(acc / k) - x0)} height="26" fill={COLORS[j]} opacity="0.75" />;
              })}
              <text x={Math.min(sx(g.q) + 8, R - 4)} y={y + 18} textAnchor={sx(g.q) + 60 > W ? 'end' : 'start'} className="cfl-t-mono cfl-t-strong">{pct(g.q, 1)}</text>
            </g>
          );
        })}
        {NAMES.map((n, j) => (
          <g key={n} transform={`translate(${L + j * 160}, ${grades.length * rowH + 42})`}>
            <rect width="12" height="12" y="-10" fill={COLORS[j]} opacity="0.75" />
            <text x="18" className="cfl-t-small">{n}</text>
          </g>
        ))}
      </ReadingGraphic>
      <Sheet
        columns={['Kennzahl', 'Rechnung', 'Ergebnis']}
        rows={grades.map((g, i) => ({
          label: g.name,
          how: `\\dfrac{${g.parts.map((p) => fmt(p, d.digits)).join('+')}}{${fmt(k, d.digits)}}`,
          value: fmt(g.q, 2),
          printed: d.printed && i < 2 ? `Quelle ${d.printed[year][i]}` : undefined,
          kind: i === 2 ? 'total' : undefined,
        }))}
      />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Wasserfall (horizontal, mobiltauglich)                               */
/* ------------------------------------------------------------------ */
function Waterfall({ items, unit, min, max, label }) {
  const W = 640; const L = 230; const R = 560; const rowH = 26;
  const sx = (v) => L + ((v - min) / (max - min)) * (R - L);
  const rows = [];
  let runningTotal = 0;
  for (const item of items) {
    const delta = item.kind === 'delta';
    const a = delta ? runningTotal : Math.min(0, item.value);
    runningTotal = delta ? runningTotal + item.value : item.value;
    rows.push({ ...item, a, b: delta ? runningTotal : Math.max(0, item.value) });
  }
  return (
    <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${rows.length * rowH + 16}`} role="img" aria-label={`${label}: ${rows.map((r) => `${r.label} ${fmt(r.value, 1)}`).join('; ')} ${unit}`}>
      <line x1={sx(0)} x2={sx(0)} y1="2" y2={rows.length * rowH + 4} className="cfl-axis" />
      {rows.map((r, i) => {
        const y = 6 + i * rowH;
        const x0 = sx(Math.min(r.a, r.b)); const x1 = sx(Math.max(r.a, r.b));
        const total = r.kind !== 'delta';
        const fill = total ? 'var(--color-module-green)' : r.value < 0 ? 'var(--color-warning)' : 'var(--color-accent)';
        return (
          <g key={r.label}>
            <text x={L - 10} y={y + 13} textAnchor="end" className={total ? 'cfl-t-strong' : undefined}>{r.label}</text>
            <rect x={x0} y={y} width={Math.max(1.5, x1 - x0)} height="18" rx="2" fill={fill} opacity={total ? 0.85 : 0.55} />
            {i < rows.length - 1 && <line x1={sx(r.b)} x2={sx(r.b)} y1={y + 18} y2={y + rowH} stroke="var(--cfl-line)" />}
            <text x={x1 + 6} y={y + 13} className={`cfl-t-mono${total ? ' cfl-t-strong' : ''}`}>{`${!total && r.value > 0 ? '+' : ''}${fmt(r.value, 1)}`}</text>
          </g>
        );
      })}
    </ReadingGraphic>
  );
}

/* GuV-Kaskade Global (Folie 17) */
const GUV = {
  2018: [186.7, -153.4, -13.5, -8.2, -1.2, -7.7, -0.7],
  2017: [176.1, -147.3, -13.0, -7.6, -1.1, -4.6, -0.6],
};

export function GuvCascade() {
  const [y, setY] = useState('2018');
  const [u, uk, vv, fe, ab, zi, st] = GUV[y];
  const bg = u + uk; const ebit = bg + vv + fe + ab; const ebt = ebit + zi; const net = ebt + st;
  const items = [
    { label: 'Gesamtumsatz', value: u },
    { label: 'Umsatzkosten', value: uk, kind: 'delta' },
    { label: 'Bruttogewinn', value: bg },
    { label: 'Vertrieb und Verwaltung', value: vv, kind: 'delta' },
    { label: 'Forschung und Entwicklung', value: fe, kind: 'delta' },
    { label: 'Abschreibung, Amortisation', value: ab, kind: 'delta' },
    { label: 'EBIT (= Betriebsergebnis)', value: ebit },
    { label: 'Zinsaufwand', value: zi, kind: 'delta' },
    { label: 'Ergebnis vor Steuern', value: ebt },
    { label: 'Steuern', value: st, kind: 'delta' },
    { label: 'Nettoergebnis', value: net },
  ];
  return (
    <LedgerFigure
      id="cfm-guv-cascade"
      kicker="GuV · Global"
      title="Vom Umsatz zum Nettoergebnis: Wo bleibt das Geld?"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Jeder Balken beginnt dort, wo der vorige endet. Grün sind Zwischensummen, orange die abgezogenen Aufwände."
      summary={`Von ${fmt(u, 1)} Mio. EUR Umsatz bleiben ${fmt(net, 1)} Mio. EUR Nettoergebnis. Die Umsatzkosten verschlingen den größten Teil; zwischen EBIT und Vorsteuerergebnis frisst der Zinsaufwand ${y === '2018' ? 'rund drei Viertel' : 'rund zwei Drittel'} des EBIT.`}
      source="Positionen: GuV Global, Kapitel 2.1, Folie 17 (Berk/DeMarzo 2021, S. 54). Zwischensummen nachgerechnet; Margen und Zinsanteil sind Herleitung."
    >
      <div className="cfl-controls">
        <Segmented label="Jahr" options={[{ value: '2018', label: '2018' }, { value: '2017', label: '2017' }]} value={y} onChange={setY} />
      </div>
      <Waterfall items={items} unit="Mio. EUR" min={0} max={200} label={`GuV ${y}`} />
      <Kpis items={[
        { label: 'Bruttomarge = Bruttogewinn / Umsatz', value: pct(bg / u, 1) },
        { label: 'Operative Marge = EBIT / Umsatz', value: pct(ebit / u, 2), key: true },
        { label: 'Nettomarge = Nettoergebnis / Umsatz', value: pct(net / u, 2) },
        { label: 'Zinsaufwand / EBIT', value: pct(-zi / ebit, 0) },
      ]} />
    </LedgerFigure>
  );
}

/* Kapitalflussrechnung Global (Folie 22) */
const CF = {
  2018: { op: [2.0, 1.2, 0.2, -5.3, 4.7, -1.0, -3.0], inv: [-14.0, -7.0], fin: [-1.0, 0, 24.9] },
  2017: { op: [1.9, 1.1, 1.0, -0.3, -0.5, -1.0, -2.0], inv: [-4.0, -2.0], fin: [-1.0, 0, 5.5] },
};

export function CashflowBridge() {
  const [y, setY] = useState('2018');
  const c = CF[y];
  const sum = (a) => a.reduce((s, v) => s + v, 0);
  const op = sum(c.op); const inv = sum(c.inv); const fin = sum(c.fin);
  const items = [
    { label: 'Nettoergebnis', value: c.op[0] },
    { label: '+ Abschreibung, Amortisation', value: c.op[1], kind: 'delta' },
    { label: '+ sonstige unbare Positionen', value: c.op[2], kind: 'delta' },
    { label: 'Δ Forderungen', value: c.op[3], kind: 'delta' },
    { label: 'Δ Verbindlichkeiten', value: c.op[4], kind: 'delta' },
    { label: 'Δ Bestand', value: c.op[5], kind: 'delta' },
    { label: 'anderes Nettobetriebsvermögen', value: c.op[6], kind: 'delta' },
    { label: 'Operativer Cashflow', value: op },
    { label: 'Kapitalaufwendungen', value: c.inv[0], kind: 'delta' },
    { label: 'Übernahmen u. Ä.', value: c.inv[1], kind: 'delta' },
    { label: 'Gezahlte Dividenden', value: c.fin[0], kind: 'delta' },
    { label: 'Anstieg der Kredite', value: c.fin[2], kind: 'delta' },
  ];
  // laufende Summe ab operativem Cashflow
  const final = op + inv + fin;
  items.push({ label: 'Veränderung Barmittel', value: final });
  return (
    <LedgerFigure
      id="cfm-cf-bridge"
      kicker="Kapitalflussrechnung · Global"
      title="Gewinn ist nicht Kasse: die Brücke zur Barmittelveränderung"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Ausgehend vom Nettoergebnis werden unbare Aufwände addiert und Mittelbindungen im Betriebskapital abgezogen. Danach folgen Investitions- und Finanzierungsströme."
      summary={y === '2018'
        ? 'Trotz 2,0 Mio. EUR Gewinn ist der operative Cashflow 2018 negativ (−1,2), vor allem wegen höherer Forderungen. Die Investitionen von 21 Mio. EUR werden durch neue Kredite (24,9) mehr als gedeckt.'
        : '2017 bleibt der operative Cashflow knapp positiv (0,2); Investitionen von 6 Mio. EUR übersteigen die Kreditaufnahme, die Barmittel sinken um 1,3 Mio. EUR.'}
      source="Positionen: Kapitalflussrechnung Global, Kapitel 2.1, Folie 22 (Berk/DeMarzo 2021, S. 56). Die Darstellung als durchgehende Brücke ist eigene Illustration; alle Summen stimmen mit den gedruckten Zwischensummen überein."
    >
      <div className="cfl-controls">
        <Segmented label="Jahr" options={[{ value: '2018', label: '2018' }, { value: '2017', label: '2017' }]} value={y} onChange={setY} />
      </div>
      <BridgeSvg items={items} />
      <Kpis items={[
        { label: 'Operative Tätigkeit', value: fmt(op, 1) },
        { label: 'Investitionstätigkeit', value: fmt(inv, 1) },
        { label: 'Finanzierungstätigkeit', value: fmt(fin, 1) },
        { label: 'Veränderung Barmittel', value: fmt(final, 1), key: true },
      ]} />
    </LedgerFigure>
  );
}

function BridgeSvg({ items }) {
  // Sonderfall: Zwischensumme „Operativer Cashflow“ setzt die laufende Summe, das Ende ebenfalls.
  return <Waterfall items={items} unit="Mio. EUR" min={-26} max={10} label="Kapitalflussbrücke" />;
}

/* ------------------------------------------------------------------ */
/* CAPM · Wertpapiermarktlinie (Folien 22–28)                           */
/* ------------------------------------------------------------------ */
const RF = 0.04; const RM = 0.10;

export function SecurityMarketLine() {
  const [beta, setBeta] = useState(1.3);
  const re = RF + beta * (RM - RF);
  const W = 640; const H = 300; const L = 60; const R = 610; const T = 34; const B = 250;
  const bx = (b) => L + ((b + 0.5) / 2.5) * (R - L);
  const ry = (r) => B - (r / 0.16) * (B - T);
  const pts = [
    { b: 0, label: 'β = 0 · risikolos', r: RF },
    { b: 1, label: 'β = 1 · Marktportfolio', r: RM },
  ];
  return (
    <LedgerFigure
      id="cfm-sml"
      kicker="CAPM"
      title="Wertpapiermarktlinie: Renditeforderung als Funktion von Beta"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Die Gerade startet beim risikolosen Zins und steigt je Beta-Einheit um die Marktrisikoprämie. Verschieben Sie Beta, um die Eigenkapitalkosten abzulesen."
      summary="Mit r_f = 4 % und r_m = 10 % beträgt die Marktrisikoprämie 6 %. Ein Unternehmen mit β = 1,3 muss seinen Eigenkapitalgebern 4 % + 1,3 · 6 % = 11,8 % bieten – 1,8 Prozentpunkte mehr als der Markt."
      source="Parameter und Ergebnis 11,80 %: Rechenbeispiel Vorlesung 2.2, Folien 25–28; Beta-Interpretation Folie 24. Die Gerade über das ganze Beta-Spektrum ist Herleitung aus derselben Formel."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Beta</span>
          <input className="cfl-range" type="range" min="-0.5" max="2" step="0.05" value={beta} onChange={(e) => setBeta(Number(e.target.value))} aria-label="Beta" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{fmt(beta, 2)}</b>
        </label>
        <Segmented label="Beispiel" options={[{ value: 1.3, label: 'Skript β = 1,3' }, { value: 1, label: 'Markt' }, { value: -0.3, label: 'β < 0' }]} value={beta} onChange={setBeta} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Wertpapiermarktlinie; bei Beta ${fmt(beta, 2)} beträgt die erwartete Rendite ${pct(re, 2)}.`}>
        <rect x={bx(1)} y={T} width={R - bx(1)} height={B - T} fill="var(--learning-warning-surface)" opacity="0.5" />
        <rect x={bx(0)} y={T} width={bx(1) - bx(0)} height={B - T} fill="var(--cfl-id-surface)" opacity="0.5" />
        <text x={(bx(0) + bx(1)) / 2} y={T + 14} textAnchor="middle" className="cfl-t-small">unterdurchschnittlich</text>
        <text x={(bx(1) + R) / 2} y={T + 14} textAnchor="middle" className="cfl-t-small">überdurchschnittlich</text>
        {[0, 0.04, 0.08, 0.12, 0.16].map((r) => (
          <g key={r}>
            <line x1={L} x2={R} y1={ry(r)} y2={ry(r)} className="cfl-grid" />
            <text x={L - 8} y={ry(r) + 4} textAnchor="end" className="cfl-t-mono">{`${r * 100} %`}</text>
          </g>
        ))}
        {[-0.5, 0, 0.5, 1, 1.5, 2].map((b) => (
          <text key={b} x={bx(b)} y={B + 18} textAnchor="middle" className="cfl-t-mono">{fmt(b, 1)}</text>
        ))}
        <text x={R} y={B + 36} textAnchor="end" className="cfl-t-small">Beta (systematisches Risiko)</text>
        <text x={L - 50} y={T - 20} className="cfl-t-small">erwartete Rendite r_e</text>
        <line x1={bx(0)} x2={bx(0)} y1={T} y2={B} className="cfl-axis" />
        <line x1={bx(-0.5)} y1={ry(RF - 0.5 * 0.06)} x2={bx(2)} y2={ry(RF + 2 * 0.06)} stroke="var(--color-module-green)" strokeWidth="2.5" />
        {/* Prämiendreieck zwischen β = 0 und β = 1 */}
        <path d={`M${bx(0)},${ry(RF)} H${bx(1)} V${ry(RM)}`} fill="none" stroke="var(--cfl-soft)" strokeDasharray="4 3" />
        <text x={bx(1) + 6} y={(ry(RF) + ry(RM)) / 2 + 4} className="cfl-t-small">Marktrisikoprämie 6 %</text>
        {pts.map((p) => (
          <g key={p.label}>
            <circle cx={bx(p.b)} cy={ry(p.r)} r="5" fill="var(--color-module-green)" />
            <text x={bx(p.b) - 8} y={ry(p.r) - 10} textAnchor="end" className="cfl-t-small">{p.label}</text>
          </g>
        ))}
        <line x1={bx(beta)} x2={bx(beta)} y1={B} y2={ry(re)} stroke="var(--color-accent)" strokeDasharray="3 3" />
        <line x1={L} x2={bx(beta)} y1={ry(re)} y2={ry(re)} stroke="var(--color-accent)" strokeDasharray="3 3" />
        <circle cx={bx(beta)} cy={ry(re)} r="7" fill="var(--color-accent)" />
        <text x={bx(beta) + 10} y={ry(re) + 18} className="cfl-t-mono cfl-t-strong">{`r_e = ${pct(re, 2)}`}</text>
      </ReadingGraphic>
      <Sheet
        columns={['Baustein', 'Rechnung', 'Wert']}
        rows={[
          { label: 'Risikoloser Zins r_f', how: '\\text{10-jährige Bundesanleihe}', value: '4,00 %' },
          { op: '+', label: 'Beta × Marktrisikoprämie', how: `${fmt(beta, 2)}\\cdot(10\\%-4\\%)`, value: pct(beta * 0.06, 2) },
          { op: '=', label: 'Eigenkapitalkosten r_e', how: 'r_f+\\beta\\,(r_m-r_f)', value: pct(re, 2), printed: Math.abs(beta - 1.3) < 1e-9 ? 'Quelle 11,80 %' : undefined, kind: 'total' },
        ]}
      />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Übung 2.1 · Aufgabe 3: Mehr Umsatz, weniger Kurs                     */
/* ------------------------------------------------------------------ */
const U18 = 186.7; const INT = 7.7; const TAXQ = 0.7 / 2.7; const SHARES = 3.6; const KGV = 25.2;

export function MarginScenario() {
  const [g, setG] = useState(0.15);
  const [m, setM] = useState(0.045);
  const u = U18 * (1 + g); const ebit = u * m; const ebt = ebit - INT; const tax = ebt * TAXQ; const net = ebt - tax;
  const eps = net / SHARES; const price = eps * KGV;
  const base = Math.abs(g - 0.15) < 1e-9 && Math.abs(m - 0.045) < 1e-9;
  const be = (INT + 2.7) / u; // Marge, bei der das Vorsteuerergebnis wieder 2,7 erreicht
  return (
    <LedgerFigure
      id="cfm-margin-scenario"
      kicker="Übung 2.1 · Aufgabe 3"
      title="Mehr Umsatz, weniger Kurs: der Hebel des festen Zinsaufwands"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Umsatzwachstum und operative Marge lassen sich verschieben. Zinsaufwand (7,7), Steuerquote (0,7 / 2,7), Aktienzahl (3,6 Mio.) und KGV (≈ 25,2) bleiben gemäß Aufgabe konstant."
      summary={`Im Szenario der Aufgabe (+15 % Umsatz, 4,50 % Marge) sinkt das EBIT auf rund 9,66 Mio. EUR. Weil der Zinsaufwand fix ist, fällt das Vorsteuerergebnis überproportional – von 2,70 auf 1,96 – und der Kurs von 14,0 auf rund 10,2 EUR. Um das Vorsteuerergebnis von 2018 zu halten, wäre bei +15 % Umsatz eine Marge von rund ${pct((INT + 2.7) / (U18 * 1.15), 2)} nötig.`}
      source="Annahmen und Musterlösung: Übung 2.1, Folien 6–7. Ungerundete Kette und Gleichgewichtsmarge sind Herleitung; die Quelle druckt gerundete Werte (u. a. Kurs 10,2)."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Umsatzwachstum</span>
          <input className="cfl-range" type="range" min="0" max="0.3" step="0.01" value={g} onChange={(e) => setG(Number(e.target.value))} aria-label="Umsatzwachstum" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{pct(g, 0)}</b>
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Operative Marge</span>
          <input className="cfl-range" type="range" min="0.035" max="0.07" step="0.0005" value={m} onChange={(e) => setM(Number(e.target.value))} aria-label="Operative Marge" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{pct(m, 2)}</b>
        </label>
        <button type="button" className="cfl-reset" onClick={() => { setG(0.15); setM(0.045); }}>Szenario der Aufgabe</button>
      </div>
      <Sheet
        columns={['Position 2019', 'Rechnung', 'Mio. EUR']}
        rows={[
          { label: 'Gesamtumsatz', how: `186{,}7\\cdot(1+${fmt(g, 2)})`, value: fmt(u, 2), printed: base ? 'Quelle 214,7' : undefined },
          { op: '×', label: 'EBIT', how: `${fmt(u, 2)}\\cdot ${fmt(m * 100, 2)}\\%`, value: fmt(ebit, 2), printed: base ? 'Quelle 9,66' : undefined },
          { op: '−', label: 'Ergebnis vor Steuern', how: `${fmt(ebit, 2)}-7{,}7`, value: fmt(ebt, 2), printed: base ? 'Quelle 1,96' : undefined },
          { op: '−', label: 'Steuern (25,9 %)', how: `${fmt(ebt, 2)}\\cdot\\frac{0{,}7}{2{,}7}`, value: fmt(-tax, 2), printed: base ? 'Quelle −0,51' : undefined },
          { op: '=', label: 'Nettoergebnis', how: `${fmt(ebt, 2)}-${fmt(tax, 2)}`, value: fmt(net, 2), printed: base ? 'Quelle 1,45' : undefined, kind: 'total' },
          { op: '÷', label: 'Gewinn je Aktie (EUR)', how: `${fmt(net, 3)}/3{,}6`, value: fmt(eps, 3), printed: base ? 'Quelle 0,40' : undefined },
          { op: '×', label: 'Aktienkurs (EUR)', how: `${fmt(eps, 3)}\\cdot 25{,}2`, value: fmt(price, 2), printed: base ? 'Quelle 10,2' : undefined, kind: 'total' },
        ]}
      />
      <Kpis items={[
        { label: 'Kurs 2018 (Quelle)', value: '14,0 EUR' },
        { label: 'Kurs im Szenario', value: `${fmt(price, 2)} EUR`, key: true },
        { label: 'Veränderung', value: pct(price / 14 - 1, 1) },
        { label: 'Marge für EBT 2,70 bei diesem Umsatz', value: pct(be, 2) },
      ]} />
    </LedgerFigure>
  );
}
