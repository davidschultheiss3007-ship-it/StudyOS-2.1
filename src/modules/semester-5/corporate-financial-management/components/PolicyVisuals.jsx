import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 5 · Kapitalstruktur- und Ausschüttungspolitik: eigene didaktische Visualisierungen.
import { useState } from 'react';
import { LedgerFigure, Segmented, Kpis, Sheet } from './LedgerKit.jsx';
import { fmt, pct } from './finance.js';

/* ------------------------------------------------------------------ */
/* MM: Verschuldung verteilt das Risiko um (Folien 6–14)                */
/* ------------------------------------------------------------------ */
const V = 1000; const UP = 1400; const DOWN = 900; const RF = 0.05;

export function LeverageLab() {
  const [D, setD] = useState(500);
  const E = V - D;
  const repay = D * (1 + RF);
  const eUp = UP - repay; const eDown = DOWN - repay;
  const rUp = eUp / E - 1; const rDown = eDown / E - 1;
  const rE = (rUp + rDown) / 2;
  const wacc = (D / V) * RF + (E / V) * rE;
  const base = D === 500 || D === 0;
  const W = 640; const H = 230; const L = 60; const R = 610; const T = 16; const B = 190;
  const maxDE = 4;
  const sx = (de) => L + (de / maxDE) * (R - L);
  const sy = (r) => B - (r / 0.6) * (B - T);
  const curve = Array.from({ length: 81 }, (_, i) => (i / 80) * maxDE).map((de, i) => `${i ? 'L' : 'M'}${sx(de)},${sy(0.15 + de * 0.10)}`).join('');
  const de = D / E;
  return (
    <LedgerFigure
      id="cfm-ks-leverage"
      kicker="Modigliani-Miller · Projekt aus Tabelle 14.1"
      title="Mehr Fremdkapital: höhere Eigenkapitalrendite, gleicher WACC"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Das Projekt kostet 800 EUR, ist 1.000 EUR wert und zahlt 1.400 (stark) oder 900 EUR (schwach). Verschieben Sie den risikolosen Kredit: Der Kredit wird zuerst bedient, das Eigenkapital trägt die gesamte Schwankung."
      summary="Bei 500 EUR Kredit schwankt die Eigenkapitalrendite zwischen +75 % und −25 % statt zwischen +40 % und −10 %; die erwartete Rendite steigt von 15 % auf 25 %. Der WACC bleibt bei 15 %: Die höhere Rendite ist nur der Ausgleich für das höhere Risiko."
      source="Projekt, Kredit 500 EUR, Renditen 75 % / −25 % / 25 % und WACC 15 %: Kapitel 5, Folien 6–14 (Berk/DeMarzo 2021, S. 501 ff.). Andere Kredithöhen und die r_E-Linie sind Herleitung; sie gelten, solange der Kredit risikolos bleibt (D · 1,05 ≤ 900)."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Kredit D</span>
          <input className="cfl-range" type="range" min="0" max="800" step="50" value={D} onChange={(e) => setD(Number(e.target.value))} aria-label="Fremdkapital in Euro" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{`${fmt(D, 0)} EUR`}</b>
        </label>
        <Segmented label="Quelle" options={[{ value: 0, label: 'unverschuldet' }, { value: 500, label: 'D = 500' }]} value={D} onChange={setD} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Erwartete Eigenkapitalrendite ${pct(rE, 1)} bei Verschuldungsgrad ${fmt(de, 2)}; WACC ${pct(wacc, 1)}.`}>
          {[0, 0.15, 0.3, 0.45, 0.6].map((r) => (
            <g key={r}>
              <line x1={L} x2={R} y1={sy(r)} y2={sy(r)} className="cfl-grid" />
              <text x={L - 8} y={sy(r) + 4} textAnchor="end" className="cfl-t-mono">{`${fmt(r * 100, 0)} %`}</text>
            </g>
          ))}
          {[0, 1, 2, 3, 4].map((x) => <text key={x} x={sx(x)} y={B + 18} textAnchor="middle" className="cfl-t-mono">{x}</text>)}
          <text x={R} y={B + 34} textAnchor="end" className="cfl-t-small">Verschuldungsgrad D / E (Marktwerte)</text>
          <path d={curve} fill="none" stroke="var(--color-module-green)" strokeWidth="2.5" />
          <line x1={sx(0)} x2={R} y1={sy(0.15)} y2={sy(0.15)} stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="6 3" />
          <line x1={sx(0)} x2={R} y1={sy(0.05)} y2={sy(0.05)} stroke="var(--cfl-mute)" strokeWidth="1.5" />
          <text x={R} y={sy(0.15) - 6} textAnchor="end" className="cfl-t-small">WACC = 15 %</text>
          <text x={R} y={sy(0.05) - 6} textAnchor="end" className="cfl-t-small">r_D = 5 %</text>
          <text x={sx(2.6)} y={sy(0.15 + 2.6 * 0.1) - 8} textAnchor="end" className="cfl-t-small">r_E = 15 % + D/E · (15 % − 5 %)</text>
          {de <= maxDE && <circle cx={sx(de)} cy={sy(rE)} r="6" fill="var(--color-module-green)" />}
        </ReadingGraphic>
      <Kpis items={[
        { label: 'Eigenkapital heute = 1.000 − D', value: fmt(E, 0) },
        { label: `Rückzahlung Kredit = ${fmt(D, 0)} · 1,05`, value: fmt(repay, 0) },
        { label: 'EK-Zahlung stark = 1.400 − Rückzahlung', value: fmt(eUp, 0) },
        { label: 'EK-Zahlung schwach = 900 − Rückzahlung', value: fmt(eDown, 0), key: true },
      ]} />
      <div style={{ height: 'var(--space-4)' }} />
      <Sheet
        columns={['Größe', 'Rechnung', 'Wert']}
        rows={[
          { label: 'Rendite stark', how: `\\dfrac{${fmt(eUp, 0)}}{${fmt(E, 0)}}-1`, value: pct(rUp, 1), printed: D === 500 ? 'Quelle 75 %' : D === 0 ? 'Quelle 40 %' : undefined },
          { label: 'Rendite schwach', how: `\\dfrac{${fmt(eDown, 0)}}{${fmt(E, 0)}}-1`, value: pct(rDown, 1), printed: D === 500 ? 'Quelle −25 %' : D === 0 ? 'Quelle −10 %' : undefined },
          { op: '=', label: 'Erwartete Eigenkapitalrendite', how: `\\tfrac12(${fmt(rUp * 100, 1)}\\%)+\\tfrac12(${fmt(rDown * 100, 1)}\\%)`, value: pct(rE, 1), printed: D === 500 ? 'Quelle 25 %' : D === 0 ? 'Quelle 15 %' : undefined, kind: 'total' },
          { label: 'WACC', how: `${fmt(D / V, 2)}\\cdot5\\%+${fmt(E / V, 2)}\\cdot${fmt(rE * 100, 1)}\\%`, value: pct(wacc, 1), printed: base ? 'Quelle 15 %' : undefined },
        ]}
      />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Homemade Dividends (Folie 45)                                        */
/* ------------------------------------------------------------------ */
const SHARES = 100; const PRICE = 20; const CASH = 2;

export function HomemadeDividend() {
  const [policy, setPolicy] = useState('dividend');
  const [want, setWant] = useState('cash');
  const exPrice = policy === 'dividend' ? PRICE - CASH : PRICE;
  const received = policy === 'dividend' ? SHARES * CASH : 0;
  let shares = SHARES; let cash = received; let action;
  if (want === 'cash' && policy === 'none') {
    const sell = (SHARES * CASH) / exPrice; shares = SHARES - sell; cash = SHARES * CASH;
    action = `verkauft ${fmt(sell, 0)} Aktien à ${fmt(exPrice, 0)} EUR – selbstgemachte Dividende`;
  } else if (want === 'shares' && policy === 'dividend') {
    const buy = received / exPrice; shares = SHARES + buy; cash = 0;
    action = `kauft für die Dividende ${fmt(buy, 2)} Aktien à ${fmt(exPrice, 0)} EUR nach`;
  } else {
    action = 'muss nichts tun – die Politik passt zu ihren Wünschen';
  }
  const wealth = shares * exPrice + cash;
  return (
    <LedgerFigure
      id="cfm-ap-homemade"
      kicker="MM · Homemade Dividends"
      title="Die Anlegerin baut sich ihre Dividende selbst"
      tags={['illustration', 'herleitung', 'interaktiv']}
      lead="Eine Anlegerin hält 100 Aktien zu 20 EUR. Das Unternehmen hat 2 EUR je Aktie überschüssige Mittel und kann sie ausschütten oder einbehalten. Wählen Sie Politik und Wunsch der Anlegerin."
      summary="In jeder Kombination bleibt ihr Vermögen bei 2.000 EUR. Was das Unternehmen nicht ausschüttet, holt sie sich durch Verkauf; was es ausschüttet, aber sie nicht will, legt sie wieder an. Im vollkommenen Markt ist die Dividendenpolitik daher irrelevant."
      source="Aussage: Kapitel 5, Folie 45 (Modigliani-Miller, vollkommener Markt ohne Steuern und Transaktionskosten). Zahlen frei gewählt (Illustration); Kursabschlag um die Dividende und Vermögensrechnung: Herleitung."
    >
      <div className="cfl-controls">
        <Segmented label="Unternehmen" options={[{ value: 'dividend', label: '2 EUR Dividende' }, { value: 'none', label: 'keine Ausschüttung' }]} value={policy} onChange={setPolicy} />
        <Segmented label="Anlegerin möchte" options={[{ value: 'cash', label: '200 EUR Bargeld' }, { value: 'shares', label: 'voll investiert bleiben' }]} value={want} onChange={setWant} />
      </div>
      <div className="cfl-board">
        <div className="cfl-tile">
          <b>Kurs nach Entscheidung</b>
          <p className="cfl-big">{`${fmt(exPrice, 0)} EUR`}</p>
          <p className="cfl-note">{policy === 'dividend' ? 'Kurs sinkt um die ausgeschüttete Dividende (20 − 2).' : 'Die Mittel bleiben im Unternehmen; der Kurs bleibt bei 20.'}</p>
        </div>
        <div className="cfl-tile">
          <b>Anlegerin</b>
          <p className="cfl-note">{action}</p>
        </div>
        <div className="cfl-tile cfl-tile--key">
          <b>Vermögen</b>
          <p className="cfl-big">{`${fmt(wealth, 0)} EUR`}</p>
          <p className="cfl-note">{`${fmt(shares, 2)} Aktien · ${fmt(exPrice, 0)} EUR + ${fmt(cash, 0)} EUR bar`}</p>
        </div>
      </div>
      <Kpis items={[
        { label: 'Vermögen vorher', value: `${fmt(SHARES * PRICE, 0)} EUR` },
        { label: 'Vermögen nachher', value: `${fmt(wealth, 0)} EUR`, key: true },
        { label: 'Bargeld', value: `${fmt(cash, 0)} EUR` },
      ]} />
    </LedgerFigure>
  );
}
