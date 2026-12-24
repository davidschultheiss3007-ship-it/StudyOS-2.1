import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 5 · Normalverteilung: eigene didaktische Visualisierungen.
// Alle Kurven werden aus den gedruckten Parametern (μ = 55, σ = 15 usw.)
// berechnet; gedruckte R-Ergebnisse dienen als Kontrollwerte.
import { useState } from 'react';
import { LabFigure, Segmented, Readout, Steps } from './LabKit.jsx';
import { de, normCdf, normPdf } from './stat.js';

const MU = 55;
const SD = 15;

/* ------------------------------------------------------------------ */
/* z-Rechner: Wert → z → Fläche (Folien 237–247)                        */
/* ------------------------------------------------------------------ */
const PRESETS = {
  fail: { x: 44.5, label: '44,5 Punkte', printed: { label: 'xpnorm(44.5, 55, 15)', value: '0,2419637' }, note: 'Durchfallgrenze, Folie 237' },
  p60: { x: 60, label: '60 Punkte', printed: { label: 'xpnorm(60, 55, 15)', value: '0,6305587' }, note: 'Folien 241–242' },
  q90: { x: 74.22327, label: '74,22 Punkte', printed: { label: 'xqnorm(0.9, 55, 15)', value: '74,22327' }, note: '90%-Quantil, Folie 247' },
};

export function ZExplorer() {
  const [key, setKey] = useState('fail');
  const [x, setX] = useState(PRESETS.fail.x);
  const pick = (k) => { setKey(k); setX(PRESETS[k].x); };
  const z = (x - MU) / SD;
  const p = normCdf(z);
  const xs = de(x, Number.isInteger(x) ? 0 : Number.isInteger(x * 10) ? 1 : 2);
  const preset = key ? PRESETS[key] : null;

  const W = 640; const H = 250; const L = 64; const R = 620; const top = 18; const base = 170;
  const xmin = 5; const xmax = 105;
  const sx = (v) => L + ((v - xmin) / (xmax - xmin)) * (R - L);
  const peak = normPdf(0) / SD;
  const sy = (d) => base - (d / peak) * (base - top - 6);
  const pts = [];
  for (let v = xmin; v <= xmax + 1e-9; v += 0.5) pts.push([v, normPdf((v - MU) / SD) / SD]);
  const curve = pts.map(([v, d], i) => `${i ? 'L' : 'M'}${sx(v).toFixed(1)},${sy(d).toFixed(1)}`).join('');
  const left = pts.filter(([v]) => v <= x);
  const area = left.length
    ? `M${sx(xmin)},${base}${left.map(([v, d]) => `L${sx(v).toFixed(1)},${sy(d).toFixed(1)}`).join('')}L${sx(x).toFixed(1)},${sy(normPdf(z) / SD).toFixed(1)}L${sx(x).toFixed(1)},${base}Z`
    : '';

  return (
    <LabFigure
      id="ds-nv-zexplorer"
      title="Vom Punktwert zur Fläche: zwei Skalen, eine Kurve"
      tags={['herleitung', 'interaktiv']}
      lead="Oben die Punkteskala der Klausur (μ = 55, σ = 15), darunter dieselbe Achse in Standardabweichungen. Die Fläche links der Grenze ist P(X ≤ x) = Φ(z)."
      summary="Jeder Punktwert wird zuerst in z übersetzt; erst dann liest man die Fläche ab. 44,5 Punkte → z = −0,7 → 24,2 % fallen durch; 60 Punkte → z = 0,33 → 63,1 % liegen darunter; das 90%-Quantil liegt bei z ≈ 1,28, also 74,22 Punkten."
      source="Parameter und gedruckte Ergebnisse: Folien 237–247. Kurve, Fläche und Schieberegler: eigene Berechnung (Herleitung); die Werte stimmen mit den R-Ausgaben überein."
    >
      <div className="dsl-controls">
        <Segmented
          label="Fall der Quelle"
          options={Object.entries(PRESETS).map(([k, v]) => ({ value: k, label: v.label }))}
          value={key}
          onChange={pick}
        />
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)' }}>
          <span className="dsl-controls__label" style={{ whiteSpace: 'nowrap' }}>Eigener Wert</span>
          <input
            className="dsl-range"
            type="range"
            min="10"
            max="100"
            step="0.5"
            value={x}
            onChange={(e) => { setKey(null); setX(Number(e.target.value)); }}
            aria-label="Punktwert x"
          />
        </label>
      </div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Normalverteilung mit Mittelwert 55 und Standardabweichung 15. Grenze bei ${de(x, 2)} Punkten, z gleich ${de(z, 2)}, Fläche links ${de(p * 100, 1)} Prozent.`}>
        {area && <path d={area} fill="var(--color-module-orange)" opacity="0.28" />}
        <path d={curve} fill="none" stroke="var(--color-module-orange)" strokeWidth="2" />
        <line x1={L} x2={R} y1={base} y2={base} className="dsl-axis" />
        <line x1={sx(x)} x2={sx(x)} y1={top} y2={base} stroke="var(--color-accent)" strokeWidth="2" />
        <text x={Math.min(Math.max(sx(x), 70), 570)} y={top - 4} textAnchor="middle" className="dsl-t-strong">{`x = ${xs}`}</text>
        <text x={Math.max(sx(x) - 8, L + 40)} y={base - 12} textAnchor="end" className="dsl-t-mono dsl-t-strong">{`${de(p * 100, 1)} %`}</text>
        <text x={Math.min(sx(x) + 8, R - 40)} y={base - 12} textAnchor="start" className="dsl-t-mono">{`${de((1 - p) * 100, 1)} %`}</text>
        {[10, 25, 40, 55, 70, 85, 100].map((v) => (
          <g key={v}>
            <line x1={sx(v)} x2={sx(v)} y1={base} y2={base + 5} className="dsl-axis" />
            <text x={sx(v)} y={base + 18} textAnchor="middle" className="dsl-t-mono">{v}</text>
          </g>
        ))}
        <text x={L - 14} y={base + 18} textAnchor="end" className="dsl-t-small">Punkte</text>
        <line x1={L} x2={R} y1={base + 40} y2={base + 40} className="dsl-axis" />
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
          <g key={k}>
            <line x1={sx(MU + k * SD)} x2={sx(MU + k * SD)} y1={base + 36} y2={base + 44} className="dsl-axis" />
            <text x={sx(MU + k * SD)} y={base + 58} textAnchor="middle" className="dsl-t-mono">{k > 0 ? `+${k}` : k === 0 ? '0' : `−${-k}`}</text>
          </g>
        ))}
        <text x={L - 14} y={base + 58} textAnchor="end" className="dsl-t-small">z</text>
        <circle cx={sx(x)} cy={base + 40} r="5" fill="var(--color-accent)" />
        <path d={`M${sx(x)},${base + 6} L${sx(x)},${base + 34}`} stroke="var(--color-accent)" strokeDasharray="3 3" />
      </ReadingGraphic>
      <Readout items={[
        { label: 'z = (x − 55) / 15', value: de(z, 4) },
        { label: 'P(X ≤ x) = Φ(z)', value: de(p, 6) },
        { label: 'P(X > x) = 1 − Φ(z)', value: de(1 - p, 6), decision: true },
      ]} />
      <Steps steps={[
        { label: 'Standardisieren', expr: `z=\\frac{${xs}-55}{15}=${de(z, 4)}` },
        { label: 'Fläche links ablesen', expr: `P(X\\le ${xs})=\\Phi(${de(z, 4)})\\approx ${de(p, 4)}` },
        preset
          ? { label: 'Abgleich mit der Quelle', note: preset.note, checks: [{ label: preset.printed.label, value: preset.printed.value }] }
          : { label: 'Eigener Wert', note: 'Frei gewählter Wert ohne gedruckte Kontrollausgabe; das Ergebnis ist eine eigene Berechnung.' },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Six Sigma: Ausschuss je Million bei ±kσ (Folien 252–254)             */
/* ------------------------------------------------------------------ */
const PRINTED_DPM = { 3: '2699,796', 6: '0,0019732' };

export function SigmaLadder() {
  const rows = [1, 2, 3, 4, 5, 6].map((k) => ({ k, dpm: 2 * normCdf(-k) * 1e6 }));
  const W = 640; const L = 70; const R = 470; const rowH = 34;
  const lo = -3; const hi = 6; // log10-Bereich 0,001 … 1 000 000
  const sx = (v) => L + ((Math.log10(v) - lo) / (hi - lo)) * (R - L);
  const fmt = (v) => (v >= 100 ? de(v, 1) : v >= 1 ? de(v, 2) : de(v, 4));
  const SUP = { '-': '⁻', 0: '⁰', 1: '¹', 2: '²', 3: '³', 4: '⁴', 5: '⁵', 6: '⁶' };
  const pow = (e) => `10${String(e).split('').map((ch) => SUP[ch]).join('')}`;
  return (
    <LabFigure
      id="ds-nv-sigmaladder"
      title="Jede zusätzliche Standardabweichung Toleranz"
      tags={['herleitung']}
      lead="Erwartete Fehler pro Million Teile, wenn alles außerhalb von μ ± kσ Ausschuss ist: 2 · Φ(−k) · 10⁶. Die Achse ist logarithmisch – jeder Teilstrich ist ein Faktor 10 (10⁰ = 1 Fehler, 10⁶ = jedes Teil)."
      summary="Von 3σ zu 6σ sinkt der Ausschuss nicht auf die Hälfte, sondern von rund 2700 auf rund 0,002 Fehler pro Million – um mehr als sechs Zehnerpotenzen."
      source="Gedruckt sind die Werte für 3σ (2699,796) und 6σ (0,0019732), Folien 253–254. Die Zeilen 1σ, 2σ, 4σ und 5σ sind eigene Berechnung mit derselben Formel (Herleitung)."
    >
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} ${rows.length * rowH + 40}`} role="img" aria-label={rows.map((r) => `${r.k} Sigma: ${fmt(r.dpm)} Fehler pro Million`).join('; ')}>
        {[-3, -2, -1, 0, 1, 2, 3, 4, 5, 6].map((e) => (
          <g key={e}>
            <line x1={sx(10 ** e)} x2={sx(10 ** e)} y1="6" y2={rows.length * rowH + 8} className="dsl-grid" />
            <text x={sx(10 ** e)} y={rows.length * rowH + 26} textAnchor="middle" className="dsl-t-mono dsl-t-small">{pow(e)}</text>
          </g>
        ))}
        {rows.map((r, i) => {
          const y = 10 + i * rowH;
          const printed = PRINTED_DPM[r.k];
          return (
            <g key={r.k}>
              <text x={L - 12} y={y + 15} textAnchor="end" className="dsl-t-strong">{`±${r.k}σ`}</text>
              <rect x={L} y={y} width={Math.max(2, sx(r.dpm) - L)} height="20" rx="4" fill={printed ? 'var(--color-module-orange)' : 'var(--color-text-muted)'} opacity={printed ? 0.75 : 0.35} />
              <text x={Math.max(sx(r.dpm), L) + 8} y={y + 15} className="dsl-t-mono dsl-t-strong">{fmt(r.dpm)}</text>
              <text x={R + 70} y={y + 15} className="dsl-t-small">{printed ? `Quelle: ${printed}` : 'Herleitung'}</text>
            </g>
          );
        })}
      </ReadingGraphic>
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Score-Vergleich Gabi / Max auf gemeinsamer z-Skala (Folien 255–256)  */
/* ------------------------------------------------------------------ */
const PEOPLE = [
  { name: 'Gabi · Test A', mu: 50, sd: 10, x: 65, printed: '0,9331928' },
  { name: 'Max · Test B', mu: 200, sd: 30, x: 230, printed: '0,8413447' },
];

export function ScoreCompare() {
  const W = 640; const L = 130; const R = 610;
  const sx = (z) => L + ((z + 3) / 6) * (R - L);
  return (
    <LabFigure
      id="ds-nv-scorecompare"
      title="Verschiedene Punkteskalen, gemeinsamer Maßstab"
      tags={['herleitung']}
      lead="Jede Zeile hat ihre eigene Punkteskala, ausgerichtet an Mittelwert und Standardabweichung des jeweiligen Tests. Senkrecht übereinander liegen gleiche z-Werte."
      summary="Max hat zwar 30 Punkte über dem Schnitt, Gabi nur 15 – aber Gabis 15 Punkte sind 1,5 Standardabweichungen, Max’ 30 Punkte nur eine. Gabi hat besser abgeschnitten."
      source="Testdaten und Verteilungsfunktionswerte: Folien 255–256. Ausrichtung auf der z-Skala: Herleitung."
    >
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} 200`} role="img" aria-label="Gabi: 65 Punkte bei Mittelwert 50 und Standardabweichung 10, z gleich 1,5. Max: 230 Punkte bei Mittelwert 200 und Standardabweichung 30, z gleich 1.">
        {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
          <g key={k}>
            <line x1={sx(k)} x2={sx(k)} y1="14" y2="160" className="dsl-grid" />
            <text x={sx(k)} y="182" textAnchor="middle" className="dsl-t-mono">{k > 0 ? `+${k}` : k === 0 ? '0' : `−${-k}`}</text>
          </g>
        ))}
        <text x={L - 12} y="182" textAnchor="end" className="dsl-t-small">z-Skala</text>
        {PEOPLE.map((p, i) => {
          const y = 40 + i * 70;
          const z = (p.x - p.mu) / p.sd;
          return (
            <g key={p.name}>
              <text x={L - 12} y={y + 4} textAnchor="end" className="dsl-t-strong">{p.name}</text>
              <text x={L - 12} y={y + 20} textAnchor="end" className="dsl-t-small">{`μ = ${p.mu}, σ = ${p.sd}`}</text>
              <line x1={L} x2={R} y1={y} y2={y} className="dsl-axis" />
              {[-3, -2, -1, 0, 1, 2, 3].map((k) => (
                <text key={k} x={sx(k)} y={y + 18} textAnchor="middle" className="dsl-t-mono dsl-t-small">{p.mu + k * p.sd}</text>
              ))}
              <rect x={sx(0)} y={y - 7} width={sx(z) - sx(0)} height="14" rx="3" fill="var(--color-module-orange)" opacity="0.35" />
              <circle cx={sx(z)} cy={y} r="7" fill="var(--color-module-orange)" />
              <text x={sx(0)} y={y - 14}className="dsl-t-mono dsl-t-strong">{`${p.x} → z = ${de(z, 1)} · Φ = ${p.printed}`}</text>
            </g>
          );
        })}
      </ReadingGraphic>
      <Steps steps={PEOPLE.map((p) => ({
        label: p.name,
        expr: `z=\\frac{${p.x}-${p.mu}}{${p.sd}}=${de((p.x - p.mu) / p.sd, 1)}`,
        checks: [{ label: 'xpnorm (Quelle)', value: p.printed }],
      }))} />
    </LabFigure>
  );
}
