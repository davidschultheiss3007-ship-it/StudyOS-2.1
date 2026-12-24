import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 3 · Eigenkapitalfinanzierung und IPO: eigene didaktische Visualisierungen.
import { useState } from 'react';
import { LedgerFigure, Segmented, Kpis, Sheet } from './LedgerKit.jsx';
import { fmt, pct, irr } from './finance.js';

/* ------------------------------------------------------------------ */
/* PE-Fonds: gleiches Multiple, andere IRR (Folien 27–31)               */
/* ------------------------------------------------------------------ */
const YEARS = 10;
function flows(variant) {
  const cf = Array(YEARS + 1).fill(0);
  cf[0] = -40; cf[1] = -30; cf[2] = -30;
  const start = variant === 'early' ? 3 : 6;
  for (let t = start; t < start + 3; t += 1) cf[t] = 60;
  return cf;
}

export function IrrTiming() {
  const [v, setV] = useState('early');
  const cf = flows(v);
  const other = flows(v === 'early' ? 'late' : 'early');
  const r = irr(cf);
  const pic = -cf.filter((c) => c < 0).reduce((s, c) => s + c, 0);
  const dist = cf.filter((c) => c > 0).reduce((s, c) => s + c, 0);
  const cum = (a) => a.reduce((acc, c) => [...acc, (acc.at(-1) ?? 0) + c], []);
  const cumA = cum(cf); const cumB = cum(other);
  const W = 640; const H = 260; const L = 50; const R = 620; const T = 16; const B = 220;
  const sx = (t) => L + (t + 0.5) * ((R - L) / (YEARS + 1));
  const sy = (val) => T + ((100 - val) / 200) * (B - T);
  const bw = ((R - L) / (YEARS + 1)) * 0.5;
  const path = (a) => a.map((c, t) => `${t ? 'L' : 'M'}${sx(t)},${sy(c)}`).join('');
  return (
    <LedgerFigure
      id="cfm-ek-irr-timing"
      kicker="J-Curve · IRR · Multiples"
      title="Gleicher Gewinn, andere IRR: das Timing entscheidet"
      tags={['illustration', 'herleitung', 'interaktiv']}
      lead="Ein Fonds ruft 100 ab und schüttet 180 aus. Nur der Zeitpunkt der Ausschüttungen unterscheidet die beiden Varianten. Die Linie zeigt die kumulierten Cashflows – die J-Kurve."
      summary="Das Multiple (TVPI = DPI = 1,8) ist in beiden Varianten gleich. Die IRR fällt dagegen bei frühen Exits mehr als doppelt so hoch aus wie bei späten – ohne einen Euro mehr Gewinn. Deshalb ergänzen Multiples die IRR."
      source="Aussage „frühe Rückzahlungen erhöhen die IRR, ohne dass mehr Gewinn entsteht“ und Formeln: PDF 8, Folien 29–31. Zahlungsreihe frei gewählt (Illustration); IRR und Multiples sind Herleitung."
    >
      <div className="cfl-controls">
        <Segmented label="Exits" options={[{ value: 'early', label: 'früh (Jahr 3–5)' }, { value: 'late', label: 'spät (Jahr 6–8)' }]} value={v} onChange={setV} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Zahlungsreihe ${cf.join(', ')}; IRR ${pct(r, 1)}.`}>
        {[-100, -50, 0, 50, 100].map((g) => (
          <g key={g}>
            <line x1={L} x2={R} y1={sy(g)} y2={sy(g)} className={g === 0 ? 'cfl-axis' : 'cfl-grid'} />
            <text x={L - 8} y={sy(g) + 4} textAnchor="end" className="cfl-t-mono">{g}</text>
          </g>
        ))}
        {cf.map((c, t) => (
          <g key={t}>
            {c !== 0 && <rect x={sx(t) - bw / 2} y={Math.min(sy(0), sy(c))} width={bw} height={Math.abs(sy(c) - sy(0))} rx="2" fill={c < 0 ? 'var(--color-warning)' : 'var(--color-module-green)'} opacity="0.6" />}
            <text x={sx(t)} y={B + 18} textAnchor="middle" className="cfl-t-mono">{t}</text>
          </g>
        ))}
        <path d={path(cumB)} fill="none" stroke="var(--cfl-mute)" strokeDasharray="4 4" strokeWidth="1.5" />
        <path d={path(cumA)} fill="none" stroke="var(--color-accent)" strokeWidth="2.5" />
        {cumA.map((c, t) => <circle key={t} cx={sx(t)} cy={sy(c)} r="3" fill="var(--color-accent)" />)}
        <text x={sx(YEARS)} y={sy(cumA[YEARS]) - 10} textAnchor="end" className="cfl-t-small">kumuliert +80</text>
        <text x={R} y={B + 36} textAnchor="end" className="cfl-t-small">Jahr · gestrichelt: andere Variante</text>
      </ReadingGraphic>
      <Kpis items={[
        { label: 'PIC (eingezahlt)', value: fmt(pic, 0) },
        { label: 'DPI = D / PIC', value: fmt(dist / pic, 2) },
        { label: 'TVPI = (D + NAV) / PIC', value: fmt(dist / pic, 2) },
        { label: 'IRR dieser Variante', value: pct(r, 1), key: true },
        { label: 'IRR der anderen Variante', value: pct(irr(other), 1) },
      ]} />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Bezugsrecht: Verwässerungsschutz in Zahlen (Folien 29–32)            */
/* ------------------------------------------------------------------ */
export function RightsIssue() {
  const [ka, setKa] = useState(100);
  const [disc, setDisc] = useState(0.15);
  const [ratio, setRatio] = useState(4);
  const kn = ka * (1 - disc);
  const br = (ka - kn) / (ratio + 1);
  const mix = ka - br;
  const before = ratio * ka;
  return (
    <LedgerFigure
      id="cfm-ipo-bezugsrecht"
      kicker="Kapitalerhöhung"
      title="Das Bezugsrecht gleicht den Kursabschlag genau aus"
      tags={['illustration', 'herleitung', 'interaktiv']}
      lead={`Ein Aktionär hält ${ratio} alte Aktien – genau die Bezugsrechte für eine junge Aktie. Er kann beziehen oder seine Rechte verkaufen. In beiden Fällen bleibt sein Vermögen gleich.`}
      summary={`Der Abschlag senkt den Kurs nach der Emission auf den Mischkurs ${fmt(mix, 2)}. Wer bezieht, zahlt ${fmt(kn, 2)} ein und hält danach ${ratio + 1} Aktien; wer verkauft, erhält ${ratio} · ${fmt(br, 2)} – beide Wege lassen das Vermögen unverändert. Ohne Bezugsrecht ginge der Abschlag zulasten der Altaktionäre.`}
      source="Formeln für Bezugsverhältnis und rechnerischen Bezugsrechtswert sowie 10–20 % Abschlag in der Praxis: PDF 9, Folien 29–32. Kurs und Verhältnis frei wählbar (Illustration); Mischkurs und Vermögensvergleich sind Herleitung."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Kurs alt K_a</span>
          <input className="cfl-range" type="range" min="20" max="200" step="5" value={ka} onChange={(e) => setKa(Number(e.target.value))} aria-label="Kurs der alten Aktie" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{fmt(ka, 0)}</b>
        </label>
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Abschlag</span>
          <input className="cfl-range" type="range" min="0.05" max="0.3" step="0.01" value={disc} onChange={(e) => setDisc(Number(e.target.value))} aria-label="Abschlag des Emissionskurses" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{pct(disc, 0)}</b>
        </label>
        <Segmented label="a : n" options={[2, 4, 5, 10].map((x) => ({ value: x, label: `${x} : 1` }))} value={ratio} onChange={setRatio} />
      </div>
      <Sheet
        columns={['Größe', 'Rechnung', 'Wert']}
        rows={[
          { label: 'Emissionskurs K_n', how: `${fmt(ka, 0)}\\cdot(1-${fmt(disc, 2)})`, value: fmt(kn, 2) },
          { label: 'Bezugsrecht BR', how: `\\dfrac{${fmt(ka, 0)}-${fmt(kn, 2)}}{${ratio}/1+1}`, value: fmt(br, 2), kind: 'total' },
          { op: '=', label: 'Mischkurs nach Emission', how: `\\dfrac{${ratio}\\cdot${fmt(ka, 0)}+${fmt(kn, 2)}}{${ratio}+1}=K_a-BR`, value: fmt(mix, 2) },
        ]}
      />
      <div className="cfl-board" style={{ marginTop: 'var(--space-4)' }}>
        <div className="cfl-tile">
          <b>Vorher</b>
          <p className="cfl-note">{`${ratio} Aktien · ${fmt(ka, 0)}`}</p>
          <p className="cfl-big">{fmt(before, 2)}</p>
        </div>
        <div className="cfl-tile">
          <b>Beziehen</b>
          <p className="cfl-note">{`${ratio + 1} Aktien · ${fmt(mix, 2)} − Einzahlung ${fmt(kn, 2)}`}</p>
          <p className="cfl-big">{fmt((ratio + 1) * mix - kn, 2)}</p>
        </div>
        <div className="cfl-tile">
          <b>Rechte verkaufen</b>
          <p className="cfl-note">{`${ratio} Aktien · ${fmt(mix, 2)} + ${ratio} · ${fmt(br, 2)}`}</p>
          <p className="cfl-big">{fmt(ratio * mix + ratio * br, 2)}</p>
        </div>
        <div className="cfl-tile cfl-tile--warn">
          <b>Nichts tun (Rechte verfallen)</b>
          <p className="cfl-note">{`${ratio} Aktien · ${fmt(mix, 2)}`}</p>
          <p className="cfl-big">{`${fmt(ratio * mix, 2)} (−${fmt(ratio * br, 2)})`}</p>
        </div>
      </div>
    </LedgerFigure>
  );
}
