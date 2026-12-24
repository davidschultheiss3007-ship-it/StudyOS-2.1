import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 4 · Fremdfinanzierung, Ratings, Sonderformen: eigene didaktische Visualisierungen.
import { useState } from 'react';
import { LedgerFigure, Segmented, Kpis, Sheet } from './LedgerKit.jsx';
import { fmt, pct, irr, npv, normCdf } from './finance.js';

/* ------------------------------------------------------------------ */
/* 4.2 · Lieferantenkredit: was der entgangene Skonto kostet (Folie 43) */
/* ------------------------------------------------------------------ */
export function SkontoCost() {
  const [sk, setSk] = useState(0.02);
  const [s, setS] = useState(5);
  const [z, setZ] = useState(30);
  const RB = 60000;
  const SB = RB * sk;
  const days = Math.max(z - s, 1);
  const iL = (SB * 365) / ((RB - SB) * days);
  const base = Math.abs(sk - 0.02) < 1e-9 && s === 5 && z === 30;
  const W = 640; const L = 30; const R = 610;
  const sx = (d) => L + (d / 60) * (R - L);
  return (
    <LedgerFigure
      id="cfm-fk-skonto"
      kicker="Lieferantenkredit · Holzwurm GmbH"
      title="25 Tage Kredit für 1.200 EUR: der teure Aufschub"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Wer den Skonto nicht nutzt, zahlt den vollen Rechnungsbetrag später. Der entgangene Skonto ist der Preis für die zusätzlichen Kredittage zwischen Skontofrist und Zahlungsziel."
      summary="Bei 2 % Skonto, 5 Tagen Skontofrist und 30 Tagen Zahlungsziel kostet der Lieferantenkredit rund 29,8 % pro Jahr. Solange ein Bankkredit (z. B. Kontokorrent) billiger ist, lohnt es sich, damit den Skonto zu ziehen."
      source="Werte und Formel: PDF 10, Folie 43 (Holzwurm GmbH, Musterrechnung 29,80 %). Variation der Konditionen und Vergleichsregel: Herleitung; Kontokorrent als Mittel zur Skontonutzung: Folie 46."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Skonto</span>
          <input className="cfl-range" type="range" min="0.01" max="0.04" step="0.005" value={sk} onChange={(e) => setSk(Number(e.target.value))} aria-label="Skontosatz" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{pct(sk, 1)}</b>
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Skontofrist</span>
          <input className="cfl-range" type="range" min="0" max="20" step="1" value={s} onChange={(e) => setS(Math.min(Number(e.target.value), z - 1))} aria-label="Skontofrist in Tagen" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{`${s} T.`}</b>
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Zahlungsziel</span>
          <input className="cfl-range" type="range" min="10" max="60" step="1" value={z} onChange={(e) => setZ(Math.max(Number(e.target.value), s + 1))} aria-label="Zahlungsziel in Tagen" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{`${z} T.`}</b>
        </label>
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} 120`} role="img" aria-label={`Zahlung mit Skonto bis Tag ${s} über ${fmt(RB - SB, 0)} EUR oder bis Tag ${z} über ${fmt(RB, 0)} EUR; Kredit über ${days} Tage.`}>
        <line x1={L} x2={R} y1="70" y2="70" className="cfl-axis" />
        {[0, 10, 20, 30, 40, 50, 60].map((d) => (
          <g key={d}>
            <line x1={sx(d)} x2={sx(d)} y1="66" y2="74" className="cfl-axis" />
            <text x={sx(d)} y="90" textAnchor="middle" className="cfl-t-mono cfl-t-small">{d}</text>
          </g>
        ))}
        <rect x={sx(0)} y="52" width={sx(s) - sx(0)} height="14" rx="3" fill="var(--color-module-green)" opacity="0.6" />
        <rect x={sx(s)} y="52" width={sx(z) - sx(s)} height="14" rx="3" fill="var(--color-warning)" opacity="0.55" />
        <text x={(sx(s) + sx(z)) / 2} y="46" textAnchor="middle" className="cfl-t-strong">{`${days} Tage Lieferantenkredit`}</text>
        <circle cx={sx(s)} cy="70" r="5" fill="var(--color-module-green)" />
        <circle cx={sx(z)} cy="70" r="5" fill="var(--color-warning)" />
        <text x={sx(s)} y="22" textAnchor={s < 8 ? 'start' : 'middle'} className="cfl-t-mono cfl-t-small">{`Tag ${s}: ${fmt(RB - SB, 0)} EUR`}</text>
        <text x={sx(z)} y="108" textAnchor="middle" className="cfl-t-mono cfl-t-small">{`Tag ${z}: ${fmt(RB, 0)} EUR`}</text>
        <text x={R} y="108" textAnchor="end" className="cfl-t-small">Tage nach Rechnung</text>
      </ReadingGraphic>
      <Sheet
        columns={['Schritt', 'Rechnung', 'Ergebnis']}
        rows={[
          { label: 'Skontobetrag SB (Preis des Kredits)', how: `60.000\\cdot ${fmt(sk * 100, 1)}\\%`, value: `${fmt(SB, 0)} EUR` },
          { label: 'Kreditbetrag (alternativ zu zahlen)', how: `60.000-${fmt(SB, 0)}`, value: `${fmt(RB - SB, 0)} EUR` },
          { label: 'Kreditdauer', how: `${z}-${s}`, value: `${days} Tage` },
          { op: '=', label: 'Jahreszins i_L', how: `\\dfrac{${fmt(SB, 0)}\\cdot365}{${fmt(RB - SB, 0)}\\cdot${days}}`, value: pct(iL, 2), printed: base ? 'Quelle 29,8 %' : undefined, kind: 'total' },
        ]}
      />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* 4.3 · Effektivzins: Näherung und interner Zinsfuß (Folien 4–6)       */
/* ------------------------------------------------------------------ */
const LOANS = {
  holzwurm: { label: 'Holzwurm · 5 Jahre', nominal: 100000, z: 0.08, n: 5, disagio: 0.05, printed: { approx: '9,47 %' }, unit: 'EUR' },
  folie6: { label: 'Folie 6 · 2 Jahre', nominal: 1000, z: 0.05, n: 2, disagio: 0.05, printed: { exact: '7,80 %' }, unit: 'EUR' },
};

export function EffectiveRate() {
  const [key, setKey] = useState('holzwurm');
  const c = LOANS[key];
  const [dis, setDis] = useState(c.disagio);
  const pick = (k) => { setKey(k); setDis(LOANS[k].disagio); };
  const A0 = c.nominal * (1 - dis); const Z = c.nominal * c.z; const n = c.n;
  const cfs = [-A0, ...Array.from({ length: n }, (_, t) => Z + (t === n - 1 ? c.nominal : 0))];
  const exact = irr(cfs, -0.5, 1);
  const approx = (Z + (c.nominal - A0) / n) / A0;
  const isBase = Math.abs(dis - c.disagio) < 1e-9;
  const W = 640; const H = 256; const L = 70; const R = 610; const T = 34; const B = 216;
  const rmax = 0.16;
  const vals = Array.from({ length: 65 }, (_, i) => (i / 64) * rmax);
  const npvs = vals.map((r) => npv(r, cfs) / c.nominal * 100);
  const lo = Math.min(...npvs, -10); const hi = Math.max(...npvs, 10);
  const sx = (r) => L + (r / rmax) * (R - L);
  const sy = (v) => T + ((hi - v) / (hi - lo)) * (B - T);
  return (
    <LedgerFigure
      id="cfm-lf-effektivzins"
      kicker="Darlehen · Effektivverzinsung"
      title="Wo die Barwertkurve die Nulllinie schneidet, liegt der Effektivzins"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Der Effektivzins ist der interne Zinsfuß der Zahlungsreihe: Auszahlung nach Disagio heute, Zinsen und Rückzahlung später. Die Näherungsformel verteilt das Disagio linear auf die Laufzeit."
      summary="Das Disagio hebt den Effektivzins über den Nominalzins. Beim Holzwurm-Darlehen liefert die Näherung 9,47 %, der exakte interne Zinsfuß liegt bei rund 9,30 %. Beim Zweijahresbeispiel ist es umgekehrt: exakt 7,80 %, Näherung rund 7,89 %."
      source="Darlehensdaten und gedruckte Ergebnisse (Näherung 9,47 %, exakt 7,80 %): Kapitel 4.3, Folien 4–6. Barwertkurve, jeweils fehlendes Gegenstück und Disagio-Variation: Herleitung."
    >
      <div className="cfl-controls">
        <Segmented label="Beispiel" options={Object.entries(LOANS).map(([k, v]) => ({ value: k, label: v.label }))} value={key} onChange={pick} />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Disagio</span>
          <input className="cfl-range" type="range" min="0" max="0.1" step="0.005" value={dis} onChange={(e) => setDis(Number(e.target.value))} aria-label="Disagio" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{pct(dis, 1)}</b>
        </label>
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Kapitalwert der Darlehensreihe in Abhängigkeit vom Zins; Nullstelle bei ${pct(exact, 2)}.`}>
        {[0, 0.04, 0.08, 0.12, 0.16].map((r) => (
          <g key={r}>
            <line x1={sx(r)} x2={sx(r)} y1={T} y2={B} className="cfl-grid" />
            <text x={sx(r)} y={B + 18} textAnchor="middle" className="cfl-t-mono">{`${fmt(r * 100, 0)} %`}</text>
          </g>
        ))}
        <line x1={L} x2={R} y1={sy(0)} y2={sy(0)} className="cfl-axis" />
        <text x={L - 8} y={sy(0) + 4} textAnchor="end" className="cfl-t-mono">0</text>
        <text x={L - 62} y={T - 20} className="cfl-t-small">Kapitalwert je 100 Nominal</text>
        <path d={vals.map((r, i) => `${i ? 'L' : 'M'}${sx(r)},${sy(npvs[i])}`).join('')} fill="none" stroke="var(--color-module-green)" strokeWidth="2.5" />
        <line x1={sx(c.z)} x2={sx(c.z)} y1={T} y2={B} stroke="var(--cfl-mute)" strokeDasharray="3 3" />
        <text x={sx(c.z) - 4} y={B - 6} textAnchor="end" className="cfl-t-small">{`Nominal ${pct(c.z, 0)}`}</text>
        <line x1={sx(approx)} x2={sx(approx)} y1={T + 18} y2={B} stroke="var(--color-warning)" strokeDasharray="5 3" />
        <text x={sx(approx) + 4} y={T + 28} className="cfl-t-small">{`Näherung ${pct(approx, 2)}`}</text>
        <circle cx={sx(exact)} cy={sy(0)} r="6" fill="var(--color-accent)" />
        <text x={sx(exact) + 8} y={sy(0) - 10} className="cfl-t-mono cfl-t-strong">{`exakt ${pct(exact, 2)}`}</text>
        <text x={R} y={B + 36} textAnchor="end" className="cfl-t-small">Kalkulationszins</text>
      </ReadingGraphic>
      <Sheet
        columns={['Größe', 'Rechnung', 'Wert']}
        rows={[
          { label: 'Auszahlung A₀', how: `${fmt(c.nominal, 0)}\\cdot(1-${fmt(dis * 100, 1)}\\%)`, value: `${fmt(A0, 0)} ${c.unit}` },
          { label: 'Zins Z je Jahr', how: `${fmt(c.nominal, 0)}\\cdot${fmt(c.z * 100, 0)}\\%`, value: `${fmt(Z, 0)} ${c.unit}` },
          { label: 'Näherung', how: `\\dfrac{${fmt(Z, 0)}+(${fmt(c.nominal, 0)}-${fmt(A0, 0)})/${n}}{${fmt(A0, 0)}}`, value: pct(approx, 2), printed: isBase && c.printed.approx ? `Quelle ${c.printed.approx}` : undefined },
          { op: '=', label: 'Exakt: interner Zinsfuß', how: `-${fmt(A0, 0)}+\\sum_{t=1}^{${n}}\\dfrac{${fmt(Z, 0)}}{(1+i)^t}+\\dfrac{${fmt(c.nominal, 0)}}{(1+i)^{${n}}}=0`, value: pct(exact, 2), printed: isBase && c.printed.exact ? `Quelle ${c.printed.exact}` : undefined, kind: 'total' },
        ]}
      />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* 4.4 · Merton: Eigenkapital als Call auf die Aktiva (Folien 11–14)    */
/* ------------------------------------------------------------------ */
const F = 90;

export function MertonPayoff() {
  const [uw, setUw] = useState(120);
  const e = Math.max(uw - F, 0); const d = Math.min(uw, F);
  const W = 640; const H = 276; const L = 50; const R = 610; const T = 34; const B = 236;
  const sx = (v) => L + (v / 180) * (R - L);
  const sy = (v) => B - (v / 180) * (B - T);
  return (
    <LedgerFigure
      id="cfm-rat-merton"
      kicker="Mertons Modell"
      title="Eigenkapital als Call, Fremdkapital als gedeckelter Anspruch"
      tags={['quelle', 'illustration', 'interaktiv']}
      lead="Bei Fälligkeit erhalten Fremdkapitalgeber min[UW; F], Eigenkapitalgeber max[UW − F; 0]. Unterhalb der Schuld F fällt das Unternehmen aus – die Eigenkapitalgeber üben ihre „Option“ nicht aus."
      summary={uw < F
        ? `Bei UW = ${fmt(uw, 0)} < F = ${F} liegt Insolvenz vor: Fremdkapitalgeber erhalten den gesamten Unternehmenswert, Eigenkapitalgeber nichts.`
        : `Bei UW = ${fmt(uw, 0)} wird F = ${F} voll bedient; der Rest von ${fmt(e, 0)} gehört den Eigenkapitalgebern. Beide Ansprüche zusammen ergeben stets den Unternehmenswert.`}
      source="Payoff-Formeln: Kapitel 4.4, Folien 13–14 (maßgeblich die gedruckte Minimumdarstellung). F = 90 GE ist zur Anschauung aus dem Distance-to-Default-Beispiel (Folie 16) übernommen; die Kurven sind eigene Illustration."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Unternehmenswert UW_T</span>
          <input className="cfl-range" type="range" min="0" max="180" step="5" value={uw} onChange={(e) => setUw(Number(e.target.value))} aria-label="Unternehmenswert bei Fälligkeit" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{fmt(uw, 0)}</b>
        </label>
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Bei Unternehmenswert ${uw} erhält das Fremdkapital ${d} und das Eigenkapital ${e}.`}>
        <rect x={sx(0)} y={T} width={sx(F) - sx(0)} height={B - T} fill="var(--learning-warning-surface)" opacity="0.6" />
        <text x={(sx(0) + sx(F)) / 2} y={T + 14} textAnchor="middle" className="cfl-t-small">Insolvenz: UW &lt; F</text>
        {[0, 45, 90, 135, 180].map((v) => (
          <g key={v}>
            <line x1={L} x2={R} y1={sy(v)} y2={sy(v)} className="cfl-grid" />
            <text x={L - 8} y={sy(v) + 4} textAnchor="end" className="cfl-t-mono">{v}</text>
            <text x={sx(v)} y={B + 18} textAnchor="middle" className="cfl-t-mono">{v}</text>
          </g>
        ))}
        <text x={R} y={B + 36} textAnchor="end" className="cfl-t-small">Unternehmenswert UW_T bei Fälligkeit</text>
        <text x={L - 44} y={T - 20} className="cfl-t-small">Zahlung bei Fälligkeit</text>
        <path d={`M${sx(0)},${sy(0)} L${sx(F)},${sy(F)} L${sx(180)},${sy(F)}`} fill="none" stroke="var(--color-accent)" strokeWidth="2.5" />
        <path d={`M${sx(0)},${sy(0)} L${sx(F)},${sy(0)} L${sx(180)},${sy(90)}`} fill="none" stroke="var(--color-module-green)" strokeWidth="2.5" />
        <text x={sx(150)} y={sy(F) - 8} textAnchor="middle" className="cfl-t-strong">Fremdkapital min[UW; F]</text>
        <text x={sx(150)} y={sy(60) + 18} textAnchor="middle" className="cfl-t-strong">Eigenkapital max[UW − F; 0]</text>
        <line x1={sx(uw)} x2={sx(uw)} y1={T} y2={B} stroke="var(--cfl-soft)" strokeDasharray="3 3" />
        <circle cx={sx(uw)} cy={sy(d)} r="6" fill="var(--color-accent)" />
        <circle cx={sx(uw)} cy={sy(e)} r="6" fill="var(--color-module-green)" />
        <text x={sx(F)} y={B + 32} textAnchor="middle" className="cfl-t-small">F = 90</text>
      </ReadingGraphic>
      <Kpis items={[
        { label: 'Unternehmenswert UW_T', value: fmt(uw, 0) },
        { label: 'Fremdkapital D_T = min[UW; F]', value: fmt(d, 0) },
        { label: 'Eigenkapital E_T = max[UW − F; 0]', value: fmt(e, 0), key: true },
      ]} />
    </LedgerFigure>
  );
}

/* Distance to Default (Folie 16) */
export function DistanceToDefault() {
  const [mv, setMv] = useState(120);
  const D = 90; const SIG = 15;
  const dd = (mv - D) / SIG;
  const pd = normCdf(-dd);
  const W = 640; const H = 236; const L = 30; const R = 610; const T = 20; const B = 170;
  const xmin = 40; const xmax = 200;
  const sx = (v) => L + ((v - xmin) / (xmax - xmin)) * (R - L);
  const dens = (v) => Math.exp(-(((v - mv) / SIG) ** 2) / 2);
  const sy = (f) => B - f * (B - T - 10);
  const xs = Array.from({ length: 161 }, (_, i) => xmin + i);
  const curve = xs.map((v, i) => `${i ? 'L' : 'M'}${sx(v)},${sy(dens(v))}`).join('');
  const tail = xs.filter((v) => v <= D);
  const tailPath = tail.length ? `M${sx(xmin)},${B}${tail.map((v) => `L${sx(v)},${sy(dens(v))}`).join('')}L${sx(D)},${B}Z` : '';
  return (
    <LedgerFigure
      id="cfm-rat-dtd"
      kicker="KMV · Distance to Default"
      title="Wie viele Standardabweichungen trennen Assets und Schulden?"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Der Assetwert schwankt um seinen Erwartungswert. Fällt er unter die Verbindlichkeiten von 90 GE, droht der Ausfall. Die orange Fläche ist die Ausfallwahrscheinlichkeit unter Normalverteilung."
      summary="Im Quellenbeispiel liegen 120 GE Assets zwei Standardabweichungen (2 · 15) über 90 GE Schulden. Unter Normalverteilung ergibt das rund 2,3 % Ausfallwahrscheinlichkeit; die Quelle nennt gerundet ca. 2,5 %. Bei DtD = 1 sind es rund 16 %."
      source="MV_A = 120, D = 90, σ_A = 15, DtD = 2 und die gerundeten Werte ca. 2,5 % / ca. 16 %: Kapitel 4.4, Folie 16. Exakte Normalverteilungsflächen und Schieberegler: Herleitung."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Assetwert MV_A</span>
          <input className="cfl-range" type="range" min="90" max="150" step="1" value={mv} onChange={(e) => setMv(Number(e.target.value))} aria-label="Assetwert" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{fmt(mv, 0)}</b>
        </label>
        <Segmented label="Beispiel" options={[{ value: 120, label: 'DtD 2 (Quelle)' }, { value: 105, label: 'DtD 1' }]} value={mv} onChange={setMv} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Distance to Default ${fmt(dd, 2)}, Ausfallwahrscheinlichkeit ${pct(pd, 2)}.`}>
        {tailPath && <path d={tailPath} fill="var(--color-warning)" opacity="0.55" />}
        <path d={curve} fill="none" stroke="var(--color-module-green)" strokeWidth="2.5" />
        <line x1={L} x2={R} y1={B} y2={B} className="cfl-axis" />
        {[40, 60, 80, 100, 120, 140, 160, 180, 200].map((v) => (
          <text key={v} x={sx(v)} y={B + 18} textAnchor="middle" className="cfl-t-mono cfl-t-small">{v}</text>
        ))}
        <line x1={sx(D)} x2={sx(D)} y1={T} y2={B} stroke="var(--color-warning)" strokeWidth="2" />
        <text x={sx(D) - 6} y={T + 6} textAnchor="end" className="cfl-t-strong">D = 90</text>
        <line x1={sx(mv)} x2={sx(mv)} y1={T} y2={B} stroke="var(--cfl-soft)" strokeDasharray="3 3" />
        <path d={`M${sx(D)},${B + 30} H${sx(mv)}`} stroke="var(--color-accent)" strokeWidth="2" markerEnd="none" />
        {Array.from({ length: Math.floor(dd) + 1 }, (_, i) => i).filter((i) => i > 0).map((i) => (
          <line key={i} x1={sx(D + i * SIG)} x2={sx(D + i * SIG)} y1={B + 25} y2={B + 35} stroke="var(--color-accent)" strokeWidth="2" />
        ))}
        <text x={(sx(D) + sx(mv)) / 2} y={B + 48} textAnchor="middle" className="cfl-t-mono cfl-t-strong">{`DtD = ${fmt(dd, 2)} σ`}</text>
      </ReadingGraphic>
      <Sheet
        columns={['Größe', 'Rechnung', 'Wert']}
        rows={[
          { label: 'Distance to Default', how: `\\dfrac{MV_A-D}{\\sigma_A}=\\dfrac{${fmt(mv, 0)}-90}{15}`, value: fmt(dd, 2), printed: mv === 120 ? 'Quelle 2' : undefined, kind: 'total' },
          { label: 'Ausfallwahrscheinlichkeit', how: `\\Phi(-${fmt(dd, 2)})`, value: pct(pd, 2), printed: mv === 120 ? 'Quelle ca. 2,5 %' : mv === 105 ? 'Quelle ca. 16 %' : undefined },
        ]}
      />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* 4.5 · Factoring Holzmüller OHG: Bilanzverkürzung (Folie 28)          */
/* ------------------------------------------------------------------ */
const STAGES = [
  {
    key: 'vor', label: 'Vorher',
    a: [['Anlagevermögen', 4.5], ['Sonstiges UV', 3.5], ['Forderungen L&L', 4.0], ['Sonstige Forderungen', 0], ['Liquide Mittel', 0]],
    p: [['Eigenkapital', 1.5], ['Bankverbindlichkeiten', 4.5], ['Verbindlichkeiten L&L', 3.5], ['Rückstellungen', 2.5]],
    note: 'Ausgangsbilanz: 4 Mio. EUR offene Forderungen binden Kapital.',
  },
  {
    key: 'verkauf', label: 'Nach Verkauf',
    a: [['Anlagevermögen', 4.5], ['Sonstiges UV', 3.5], ['Forderungen L&L', 1.0], ['Sonstige Forderungen', 0.3], ['Liquide Mittel', 2.7]],
    p: [['Eigenkapital', 1.5], ['Bankverbindlichkeiten', 4.5], ['Verbindlichkeiten L&L', 3.5], ['Rückstellungen', 2.5]],
    note: '3 Mio. EUR Forderungen gehen an die Factoringgesellschaft: 2,7 Mio. fließen sofort zu, 10 % (0,3 Mio.) liegen auf dem Sperrkonto. Aktivtausch – die Bilanzsumme bleibt gleich.',
  },
  {
    key: 'tilgung', label: 'Nach Tilgung',
    a: [['Anlagevermögen', 4.5], ['Sonstiges UV', 3.5], ['Forderungen L&L', 1.0], ['Sonstige Forderungen', 0.3], ['Liquide Mittel', 0]],
    p: [['Eigenkapital', 1.5], ['Bankverbindlichkeiten', 4.5], ['Verbindlichkeiten L&L', 0.8], ['Rückstellungen', 2.5]],
    note: 'Die 2,7 Mio. EUR tilgen Lieferantenverbindlichkeiten: Bilanzverkürzung von 12,0 auf 9,3 Mio. EUR.',
  },
];
const ACOL = ['var(--cfl-axis)', 'var(--color-text-muted)', 'var(--color-accent)', 'var(--learning-purple-text)', 'var(--color-module-green)'];
const PCOL = ['var(--color-module-green)', 'var(--color-text-muted)', 'var(--color-warning)', 'var(--cfl-axis)'];

export function FactoringBalance() {
  const [i, setI] = useState(0);
  const st = STAGES[i];
  const sum = (arr) => arr.reduce((s, [, v]) => s + v, 0);
  const total = sum(st.a);
  const eq = st.p[0][1] / total;
  const W = 640; const H = 300; const T = 14; const B = 270; const colW = 150;
  const sy = (v) => ((B - T) / 12) * v;
  const changed = (side, name) => i > 0 && STAGES[i - 1][side].find(([n]) => n === name)?.[1] !== st[side].find(([n]) => n === name)?.[1];
  const column = (items, x, cols, side) => {
    let y = B;
    return items.map(([name, v], j) => {
      if (!v) return null;
      const h = sy(v); y -= h;
      const hi = changed(side, name);
      return (
        <g key={name}>
          <rect x={x} y={y} width={colW} height={h} fill={cols[j]} opacity={hi ? 0.9 : 0.45} stroke={hi ? 'var(--cfl-ink)' : 'var(--learning-sheet-bg)'} strokeWidth={hi ? 2 : 1} />
          {h > 15 && <text x={side === 'a' ? x - 8 : x + colW + 8} y={y + h / 2 + 4} textAnchor={side === 'a' ? 'end' : 'start'} className={hi ? 'cfl-t-strong' : undefined}>{`${name} ${fmt(v, 1)}`}</text>}
          {h <= 15 && <text x={side === 'a' ? x - 8 : x + colW + 8} y={y + h / 2 + 4} textAnchor={side === 'a' ? 'end' : 'start'} className={`cfl-t-small${hi ? ' cfl-t-strong' : ''}`}>{`${name} ${fmt(v, 1)}`}</text>}
        </g>
      );
    });
  };
  return (
    <LedgerFigure
      id="cfm-sf-factoring"
      kicker="Factoring · Holzmüller OHG"
      title="Forderungen verkaufen, Schulden tilgen: die Bilanz wird kürzer"
      tags={['quelle', 'herleitung', 'interaktiv']}
      lead="Drei Bilanzstände in Mio. EUR. Aktiva links, Passiva rechts; umrandet ist, was sich gegenüber dem vorigen Schritt ändert."
      summary="Der Forderungsverkauf ist zunächst ein Aktivtausch. Erst die Tilgung der Lieferantenverbindlichkeiten verkürzt die Bilanz auf 9,3 Mio. EUR – bei unverändertem Eigenkapital steigt die Eigenkapitalquote von 12,5 % auf 16,1 %."
      source="Alle Bilanzwerte und die Eigenkapitalquoten 12,5 % / 16,1 %: Kapitel 4.5, Folie 28. Darstellung als Bilanzsäulen: eigene Illustration."
    >
      <div className="cfl-controls">
        <Segmented label="Schritt" options={STAGES.map((s, j) => ({ value: j, label: `${j + 1} · ${s.label}` }))} value={i} onChange={setI} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${st.label}: Bilanzsumme ${fmt(total, 1)} Millionen Euro, Eigenkapitalquote ${pct(eq, 1)}.`}>
        <line x1="40" x2="600" y1={B} y2={B} className="cfl-axis" />
        <line x1="40" x2="600" y1={B - sy(12)} y2={B - sy(12)} className="cfl-grid" strokeDasharray="4 3" />
        <text x="600" y={B - sy(12) - 4} textAnchor="end" className="cfl-t-small">Bilanzsumme vorher 12,0</text>
        {column(st.a, 165, ACOL, 'a')}
        {column(st.p, 325, PCOL, 'p')}
        <text x={165 + colW / 2} y={B + 18} textAnchor="middle" className="cfl-t-strong">{`Aktiva ${fmt(total, 1)}`}</text>
        <text x={325 + colW / 2} y={B + 18} textAnchor="middle" className="cfl-t-strong">{`Passiva ${fmt(sum(st.p), 1)}`}</text>
      </ReadingGraphic>
      <p className="cfl-note">{st.note}</p>
      <Kpis items={[
        { label: 'Bilanzsumme', value: `${fmt(total, 1)} Mio.` },
        { label: 'Eigenkapital', value: '1,5 Mio.' },
        { label: 'Eigenkapitalquote', value: pct(eq, 1), key: true },
      ]} />
    </LedgerFigure>
  );
}
