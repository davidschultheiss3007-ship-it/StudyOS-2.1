// Kapitel 4.3 und 4.4: Lernfiguren zur explorativen Datenanalyse.
// Balken, Punkte und Kennzahlen entstehen aus tips.csv, wo nichts anderes steht.
import { Plot } from './Charts.jsx';
import { C, tips, de, mean, sdev, quantile, boxStats, classes } from './base.js';
import { normPdf } from '../../components/stat.js';

const BILLS = tips.map(t => t.bill);
const linear = (a, b, from, to) => v => from + ((v - a) / (b - a)) * (to - from);
const path = pts => pts.map(([a, b], i) => `${i ? 'L' : 'M'}${a.toFixed(1)},${b.toFixed(1)}`).join('');

function XAxis({ x, y, ticks, digits = 0, suffix = '' }) {
  return ticks.map(t => (
    <g key={t}>
      <line x1={x(t)} x2={x(t)} y1={y} y2={y + 5} stroke={C.axis} />
      <text x={x(t)} y={y + 19} textAnchor="middle">{de(t, digits)}{suffix}</text>
    </g>
  ));
}

/* ---------- 4.3 Überblick ---------- */
const GLYPHS = {
  saeule: <g>{[14, 26, 19].map((h, i) => <rect key={i} x={8 + i * 18} y={36 - h} width="11" height={h} />)}</g>,
  dot: <g>{[2, 4, 3, 1].flatMap((n, i) => Array.from({ length: n }, (_, k) => <circle key={`${i}${k}`} cx={12 + i * 14} cy={32 - k * 8} r="3.3" />))}</g>,
  hist: <g>{[7, 25, 18, 10, 4].map((h, i) => <rect key={i} x={6 + i * 11} y={36 - h} width="10.4" height={h} />)}</g>,
  box: <g fill="none" stroke="currentColor" strokeWidth="2"><path d="M4,20H16M38,20H52M4,14V26M52,14V26" /><rect x="16" y="10" width="22" height="20" /><path d="M25,10V30" strokeWidth="3.5" /><circle cx="60" cy="20" r="1.6" /></g>,
  streu: <g>{[[8, 30], [15, 25], [20, 29], [27, 19], [33, 23], [39, 14], [46, 17], [54, 8]].map(([a, b]) => <circle key={a} cx={a} cy={b} r="2.8" />)}</g>,
  linie: <path d="M4,30L14,22L23,26L33,13L43,18L60,6" fill="none" stroke="currentColor" strokeWidth="2.4" />,
};
const ATLAS = [
  ['saeule', 'Säulen- / Balkendiagramm', 'Häufigkeiten von Merkmalsausprägungen', '●', '●', 'diskret'],
  ['dot', 'Dotplot', 'Häufigkeiten von Merkmalsausprägungen', '●', '●', '●'],
  ['hist', 'Histogramm', 'Häufigkeit von gruppierten Merkmalsausprägungen', '', '', '●'],
  ['box', 'Boxplot', 'Median, oberes und unteres Quartil, Minimum und Maximum, Ausreißer', '', '', '●'],
  ['streu', 'Streudiagramm / Scatterplot', 'zwei Merkmale als Punkte (bei kategorialen oder metrisch diskreten Merkmalen ggf. verwackeln, engl. jitter)', '', '', 'zwei, i. d. R.'],
  ['linie', 'Liniendiagramm', 'Verlauf der Merkmalsausprägung eines Merkmals', '–', '–', '–'],
];
export function GrafikAtlas() {
  return (
    <table className="v2-ds2-atlas">
      <thead><tr><th scope="col">Bild</th><th scope="col">Was es zeigt</th><th scope="col">nominal</th><th scope="col">ordinal</th><th scope="col">metrisch</th></tr></thead>
      <tbody>
        {ATLAS.map(([glyph, name, what, ...scales]) => (
          <tr key={glyph}>
            <td><svg viewBox="0 0 66 38" aria-hidden="true">{GLYPHS[glyph]}</svg></td>
            <th scope="row">{name}<span>{what}</span></th>
            {scales.map((s, i) => <td key={i} className={s && s !== '–' ? 'is-on' : ''}>{s === '●' ? <span aria-label="geeignet">●</span> : s}</td>)}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export function Kennform() {
  const bars = classes(BILLS, { width: 2.5, center: 1.25 });
  const m = mean(BILLS);
  const s = sdev(BILLS);
  return (
    <Plot h={230} label="Rechnungshöhe als Verteilung: Mittelwert als Lagemaß, Standardabweichung als Streumaß, langer rechter Ausläufer als Schiefe">
      {W => {
        const x = linear(0, 53, 8, W - 8);
        const y = linear(0, 48, 190, 44);
        return (
          <>
            {bars.map(b => <rect key={b.a} x={x(b.a) + 0.5} y={y(b.n)} width={x(b.b) - x(b.a) - 1} height={190 - y(b.n)} fill={C.blue} opacity="0.32" />)}
            <line x1="8" x2={W - 8} y1="190" y2="190" stroke={C.axis} />
            <line x1={x(m)} x2={x(m)} y1="34" y2="190" stroke={C.orange} strokeWidth="2.5" />
            <text x={x(m)} y="14" textAnchor="middle" className="v2-ds2-strong">Lagemaß</text>
            <text x={x(m)} y="28" textAnchor="middle">Mitte</text>
            <path d={`M${x(m - s)},206V212H${x(m + s)}V206`} fill="none" stroke={C.purple} strokeWidth="2" />
            <text x={x(m)} y="227" textAnchor="middle" className="v2-ds2-strong">Streumaß: Breite um die Mitte</text>
            <path d={`M${x(31)},128Q${x(38)},160 ${x(49)},170`} fill="none" stroke={C.teal} strokeWidth="2" strokeDasharray="5 4" />
            <text x={x(50)} y="120" textAnchor="end" className="v2-ds2-strong">Schiefe</text>
            <text x={x(50)} y="136" textAnchor="end">Form der Verteilung</text>
          </>
        );
      }}
    </Plot>
  );
}

export function Dotplot({ von = 'size', achse = false }) {
  const size = von === 'size';
  const stacks = size
    ? [1, 2, 3, 4, 5, 6].map(v => ({ v, n: tips.filter(t => t.size === v).length }))
    : classes(BILLS, { width: 2 }).map(b => ({ v: (b.a + b.b) / 2, n: b.n }));
  const top = Math.max(...stacks.map(s => s.n));
  const pitch = size ? 1.3 : 190 / top;
  const r = size ? 1.7 : Math.min(3, pitch * 0.6);
  return (
    <Plot h={262} label={`Dotplot ${size ? 'size' : 'total_bill mit Intervallbreite 2'}: ${stacks.map(s => `${de(s.v)}: ${s.n}`).join('; ')}`}>
      {W => {
        const x = size ? linear(0.4, 6.6, achse ? 40 : 8, W - 8) : linear(1, 53, 8, W - 8);
        return (
          <>
            {stacks.flatMap(s => Array.from({ length: s.n }, (_, k) => <circle key={`${s.v}-${k}`} cx={x(s.v)} cy={218 - k * pitch} r={r} fill={C.blue} />))}
            <line x1={achse ? 40 : 8} x2={W - 8} y1="222" y2="222" stroke={C.axis} />
            {achse && (
              <>
                <path d="M40,14V222M35,16H40M35,67H40M35,118H40M35,169H40M35,220H40" stroke={C.orange} fill="none" strokeWidth="1.5" />
                <text x="26" y="118" textAnchor="middle" transform="rotate(-90 26 118)" style={{ fill: C.orange }}>Skala ohne Aussage</text>
              </>
            )}
            <XAxis x={x} y={222} ticks={size ? [1, 2, 3, 4, 5, 6] : [10, 20, 30, 40, 50]} />
            <text x={W - 8} y="258" textAnchor="end" className="v2-ds2-axis">{size ? 'size' : 'total_bill · Intervalle zu 2 $'}</text>
          </>
        );
      }}
    </Plot>
  );
}

/* ---------- 4.3 Histogramm ---------- */
export function HistAnatomie() {
  const bars = classes(BILLS, { width: 10, center: 5 });
  return (
    <Plot h={W => (W < 480 ? 330 : 380)} label={`Histogramm der Rechnungshöhe, Klassenbreite 10 Dollar: ${bars.map(b => `${b.a} bis ${b.b}: ${b.n}`).join('; ')}`}>
      {(W, H) => {
        const base = H - 62;
        const x = linear(0, 60, 34, W - 8);
        const y = linear(0, 140, base, 14);
        return (
          <>
            {[0, 35, 70, 105, 140].map(t => <g key={t}><line x1="34" x2={W - 8} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x="28" y={y(t) + 4} textAnchor="end">{t}</text></g>)}
            {bars.map((b, i) => (
              <g key={b.a}>
                <rect x={x(b.a) + 1} y={y(b.n)} width={x(b.b) - x(b.a) - 2} height={base - y(b.n)} fill={C.blue} opacity={i === 1 ? 0.75 : 0.34} />
                <text x={x((b.a + b.b) / 2)} y={y(b.n) - 7} textAnchor="middle" className="v2-ds2-strong v2-ds2-mono">{b.n}</text>
              </g>
            ))}
            <XAxis x={x} y={base} ticks={[0, 10, 20, 30, 40, 50, 60]} />
            <path d={`M${x(0)},${base + 28}V${base + 34}H${x(10)}V${base + 28}`} fill="none" stroke={C.orange} strokeWidth="2" />
            <circle cx={x(5)} cy={base + 34} r="4.5" fill={C.orange} />
            <text x={x(0)} y={base + 54} className="v2-ds2-strong">binwidth = 10, center = 5</text>
            <text x={W - 8} y={base + 54} textAnchor="end" className="v2-ds2-axis">total_bill in $</text>
            <text x="2" y="14" className="v2-ds2-axis">count</text>
          </>
        );
      }}
    </Plot>
  );
}

export function Klassen({ width, center, bins, h = 170, mitten = false }) {
  const bars = classes(BILLS, { width, center, bins });
  const top = Math.max(...bars.map(b => b.n));
  return (
    <Plot h={h} min={120} label={`Histogramm der Rechnungshöhe mit ${bars.length} gezeichneten Klassen, höchste Säule ${top}`}>
      {W => {
        const low = bins ? Math.min(0, bars[0].a) : 0;
        const x = linear(low, Math.max(55, bars.at(-1).b), 5, W - 5);
        const base = h - 26;
        return (
          <>
            {bars.map(b => <rect key={b.a} x={x(b.a)} y={base - (b.n / top) * (base - 8)} width={x(b.b) - x(b.a)} height={(b.n / top) * (base - 8)} fill={C.blue} fillOpacity="0.4" stroke={C.sheet} />)}
            <line x1="5" x2={W - 5} y1={base} y2={base} stroke={C.axis} />
            {width === 5 && bars.map(b => { const t = mitten ? (b.a + b.b) / 2 : b.a; return <line key={t} x1={x(t)} x2={x(t)} y1={mitten ? base - 9 : base - 4} y2={base + 6} stroke={C.orange} strokeWidth="2" />; })}
            <XAxis x={x} y={base} ticks={mitten || W > 300 ? [5, 15, 25, 35, 45] : [0, 20, 40]} />
          </>
        );
      }}
    </Plot>
  );
}

export function TrinkgeldHistogramm() {
  const bars = classes(tips.map(t => t.tip), { width: 0.5, center: 0.25 });
  return (
    <Plot h={190} label={`Histogramm des Trinkgelds, Klassenbreite 0,50 Dollar: ${bars.map(b => `${de(b.a, 1)} bis ${de(b.b, 1)}: ${b.n}`).join('; ')}`}>
      {W => {
        const x = linear(0, 10.5, 8, W - 8);
        const top = Math.max(...bars.map(b => b.n));
        return (
          <>
            {bars.map(b => <rect key={b.a} x={x(b.a) + 0.5} y={160 - (b.n / top) * 146} width={x(b.b) - x(b.a) - 1} height={(b.n / top) * 146} fill={C.teal} opacity="0.5" />)}
            <line x1="8" x2={W - 8} y1="160" y2="160" stroke={C.axis} />
            <XAxis x={x} y={160} ticks={[0, 2, 4, 6, 8, 10]} suffix=" $" />
          </>
        );
      }}
    </Plot>
  );
}

/* ---------- 4.3 Verteilungsformen ---------- */
const g = (v, m, s) => Math.exp(-((v - m) ** 2) / (2 * s * s));
const FORMS = [
  ['Symmetrisch (Normal)', 'Die Daten verteilen sich symmetrisch um eine zentrale Lage.', v => g(v, 5.5, 1.9)],
  ['Rechtsschief (linkssteil)', 'Mehr Werte im unteren Wertebereich; nach rechts ein langer, flacher Ausläufer.', v => (v / 2.2) * Math.exp(1 - v / 2.2)],
  ['Linksschief (rechtssteil)', 'Mehr Werte im oberen Wertebereich; nach links ein langer Ausläufer.', v => ((11 - v) / 2.2) * Math.exp(1 - (11 - v) / 2.2)],
  ['Bimodal / multimodal', 'Mehrgipflig: mehr als ein Zentrum, um das die Werte streuen.', v => 0.95 * g(v, 2.9, 1.1) + 0.8 * g(v, 8.2, 1.1)],
  ['Gleichverteilung', 'Alle Säulen sind etwa gleich hoch.', () => 0.62],
];
export function Formen() {
  return (
    <ol className="v2-ds2-formen">
      {FORMS.map(([name, text, f]) => (
        <li key={name}>
          <svg viewBox="0 0 120 84" role="img" aria-label={`Schematische Verteilung: ${name}`}>
            {Array.from({ length: 11 }, (_, i) => { const h = 74 * f(i + 0.5); return <rect key={i} x={i * 10.9} y={80 - h} width="10" height={h} fill="currentColor" />; })}
            <line x1="0" x2="120" y1="81" y2="81" stroke={C.axis} />
          </svg>
          <b>{name}</b><span>{text}</span>
        </li>
      ))}
    </ol>
  );
}

export function WurzelAbbildung() {
  const before = classes(BILLS, { width: 5, center: 2.5 });
  const after = classes(BILLS.map(Math.sqrt), { bins: 10 });
  return (
    <Plot h={360} label="Oben das rechtsschiefe Histogramm der Rechnungshöhe, unten das symmetrischere Histogramm der Wurzelwerte. Linien verbinden 5, 10, 20, 30, 40 und 50 Dollar mit ihren Wurzeln.">
      {W => {
        const x = linear(0, 55, 8, W - 8);
        const u = linear(1.4, 7.5, 8, W - 8);
        const t1 = Math.max(...before.map(b => b.n));
        const t2 = Math.max(...after.map(b => b.n));
        return (
          <>
            {before.map(b => <rect key={b.a} x={x(b.a) + 0.5} y={128 - (b.n / t1) * 112} width={x(b.b) - x(b.a) - 1} height={(b.n / t1) * 112} fill={C.blue} opacity="0.35" />)}
            <text x={W - 8} y="22" textAnchor="end" className="v2-ds2-strong">total_bill</text>
            <line x1="8" x2={W - 8} y1="128" y2="128" stroke={C.axis} />
            {[5, 10, 20, 30, 40, 50].map(t => (
              <g key={t}>
                <text x={x(t)} y="144" textAnchor="middle">{t}</text>
                <path d={`M${x(t)},149C${x(t)},176 ${u(Math.sqrt(t))},172 ${u(Math.sqrt(t))},198`} fill="none" stroke={C.orange} strokeWidth="1.5" />
                <text x={u(Math.sqrt(t))} y="211" textAnchor="middle" className="v2-ds2-mono">{de(Math.sqrt(t), 1)}</text>
              </g>
            ))}
            {after.map(b => <rect key={b.a} x={u(b.a) + 0.5} y={340 - (b.n / t2) * 112} width={u(b.b) - u(b.a) - 1} height={(b.n / t2) * 112} fill={C.orange} opacity="0.4" />)}
            <line x1="8" x2={W - 8} y1="340" y2="340" stroke={C.axis} />
            <text x={W - 8} y="357" textAnchor="end" className="v2-ds2-strong">sqrt(total_bill)</text>
          </>
        );
      }}
    </Plot>
  );
}

/* ---------- 4.3 Verteilungsfunktion ---------- */
const choose = (n, k) => Array.from({ length: k }, (_, i) => (n - i) / (i + 1)).reduce((a, b) => a * b, 1);
export function MuenzTreppe() {
  const steps = Array.from({ length: 11 }, (_, k) => Array.from({ length: k + 1 }, (_, j) => choose(10, j) / 1024).reduce((a, b) => a + b, 0));
  return (
    <Plot h={300} label="Verteilungsfunktion der Anzahl Kopf bei zehn Münzwürfen als Treppe von 0 auf 1">
      {W => {
        const x = linear(-0.6, 10.8, 34, W - 6);
        const y = linear(0, 1, 262, 16);
        return (
          <>
            {[0, 0.5, 1].map(t => <g key={t}><line x1="34" x2={W - 6} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x="28" y={y(t) + 4} textAnchor="end">{de(t, t % 1 ? 1 : 0)}</text></g>)}
            {steps.map((p, k) => (
              <g key={k}>
                <line x1={x(k)} x2={x(k)} y1={y(steps[k - 1] ?? 0)} y2={y(p)} stroke={C.purple} strokeDasharray="2 3" />
                <line x1={x(k)} x2={Math.min(x(k + 1), W - 6)} y1={y(p)} y2={y(p)} stroke={C.purple} strokeWidth="2.5" />
                <circle cx={x(k)} cy={y(p)} r="3" fill={C.purple} />
              </g>
            ))}
            <XAxis x={x} y={262} ticks={[0, 2, 4, 6, 8, 10]} />
            <text x={W - 6} y="297" textAnchor="end" className="v2-ds2-axis">Anzahl Kopf</text>
          </>
        );
      }}
    </Plot>
  );
}

/** richtung="q": Wert → Anteil (pdata); richtung="p": Anteil → Wert (qdata). */
export function BillEcdf({ richtung = 'q' }) {
  const s = [...BILLS].sort((a, b) => a - b);
  const q = richtung === 'q' ? 10 : quantile(BILLS, 0.9);
  const p = richtung === 'q' ? BILLS.filter(v => v <= 10).length / BILLS.length : 0.9;
  return (
    <Plot h={300} label={richtung === 'q' ? 'Empirische Verteilungsfunktion der Rechnungshöhe: bis 10 Dollar liegen 0,0697 der Beobachtungen' : 'Empirische Verteilungsfunktion rückwärts gelesen: zum Anteil 0,9 gehört die Rechnungshöhe 32,235 Dollar'}>
      {W => {
        const x = linear(0, 54, 38, W - 8);
        const y = linear(0, 1, 262, 16);
        const d = s.map((v, i) => `H${x(v).toFixed(1)}V${y((i + 1) / s.length).toFixed(1)}`).join('');
        return (
          <>
            {[0, 0.25, 0.5, 0.75, 1].map(t => <g key={t}><line x1="38" x2={W - 8} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x="32" y={y(t) + 4} textAnchor="end">{de(t, t % 0.5 ? 2 : t % 1 ? 1 : 0)}</text></g>)}
            {richtung === 'q' && <rect x={x(10)} y="16" width={x(25) - x(10)} height="246" fill={C.blue} opacity="0.07" />}
            <path d={`M${x(0)},${y(0)}${d}H${W - 8}`} fill="none" stroke={C.blue} strokeWidth="2.2" />
            <path d={`M${x(q)},262V${y(p)}H38`} fill="none" stroke={C.orange} strokeWidth="2" strokeDasharray="5 4" />
            <circle cx={x(q)} cy={y(p)} r="5" fill={C.orange} />
            <text x={x(q) + (richtung === 'q' ? 8 : -10)} y={richtung === 'q' ? y(p) - 26 : y(p) + 26} textAnchor={richtung === 'q' ? 'start' : 'end'} className="v2-ds2-strong v2-ds2-halo">
              {richtung === 'q' ? 'F(10) = 0,0697' : 'p = 0,9 → 32,235 $'}
            </text>
            <XAxis x={x} y={262} ticks={[0, 10, 20, 30, 40, 50]} />
            <text x={W - 8} y="297" textAnchor="end" className="v2-ds2-axis">total_bill in $</text>
          </>
        );
      }}
    </Plot>
  );
}

/* ---------- 4.3 Lagemaße ---------- */
const TEN = [18, 20, 20, 21, 22, 23, 24, 24, 28, 40];
export function LageLineal() {
  return (
    <Plot h={196} label="Zehn sortierte Werte auf einer Achse. Minimum 18, Modus 20 und 24, Median 22,5, Mittelwert 24, Maximum 40.">
      {W => {
        const x = linear(16, 41.5, 12, W - 12);
        return (
          <>
            <line x1="12" x2={W - 12} y1="112" y2="112" stroke={C.axis} />
            {TEN.map((v, i) => <circle key={i} cx={x(v)} cy={102 - TEN.slice(0, i).filter(o => o === v).length * 15} r="6.5" fill={v === 20 || v === 24 ? C.purple : C.blue} />)}
            <XAxis x={x} y={112} ticks={W < 420 ? [18, 24, 30, 40] : [18, 20, 24, 28, 32, 36, 40]} />
            <path d={`M${x(22.5)},112V34`} stroke={C.teal} strokeWidth="2.5" />
            <text x={x(22.5) - 6} y="30" textAnchor="end" className="v2-ds2-strong">Median 22,5</text>
            <path d={`M${x(24)},112V34`} stroke={C.orange} strokeWidth="2.5" />
            <text x={x(24) + 6} y="30" className="v2-ds2-strong">Mittelwert 24</text>
            <path d={`M${x(24) + 10},60C${x(29)},44 ${x(35)},52 ${x(39.4)},94`} fill="none" stroke={C.orange} strokeDasharray="3 4" />
            <text x={x(40.8)} y="64" textAnchor="end">Der Wert 40 zieht</text>
            <text x={x(40.8)} y="78" textAnchor="end">den Mittelwert</text>
            <text x={x(18)} y="156" textAnchor="middle" className="v2-ds2-strong">Min</text>
            <text x={x(40)} y="156" textAnchor="middle" className="v2-ds2-strong">Max</text>
            <path d={`M${x(20)},140V170H${x(24)}V140`} fill="none" stroke={C.purple} />
            <text x={x(22)} y="188" textAnchor="middle" style={{ fill: C.purple }}>zwei Modi: 20 und 24</text>
          </>
        );
      }}
    </Plot>
  );
}

const NOTEN = [2.0, 2.7, 3.1, 1.5];
/** Abstände zum Mittelwert; quadrat zeichnet jede Abweichung als maßstäbliches Quadrat. */
export function Noten({ quadrat = false }) {
  const m = mean(NOTEN);
  return (
    <Plot h={quadrat ? W => Math.min(300, W * 0.62) : 270} label={`Vier Noten und ihr Mittelwert 2,33. ${NOTEN.map(v => de(v, 1)).join('; ')}.`}>
      {(W, H) => {
        const unit = quadrat ? Math.min(H - 50, W / 3.2) / 1.85 : (H - 60) / 1.9;
        const y = v => H - 34 - (v - 1.35) * unit;
        const x = i => 58 + (i + (quadrat ? 0.12 : 0.5)) * ((W - 66) / 4);
        return (
          <>
            {[1.5, 2, 2.5, 3].map(t => <g key={t}><line x1="30" x2={W - 6} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x="24" y={y(t) + 4} textAnchor="end">{de(t, 1)}</text></g>)}
            {NOTEN.map((v, i) => {
              const d = v - m;
              const side = Math.abs(d) * unit;
              const color = d < 0 ? C.blue : C.orange;
              return (
                <g key={i}>
                  {quadrat && <rect x={x(i)} y={Math.min(y(v), y(m))} width={side} height={side} fill={color} fillOpacity="0.24" stroke={color} />}
                  <line x1={x(i)} x2={x(i)} y1={y(v)} y2={y(m)} stroke={color} strokeWidth="3" strokeDasharray={d > 0 ? '6 4' : undefined} />
                  <circle cx={x(i)} cy={y(v)} r="5.5" fill={C.ink} />
                  <text x={quadrat ? x(i) + side / 2 : i === 3 ? x(i) - 8 : x(i) + 8} y={quadrat ? (d > 0 ? y(v) - 8 : y(v) + 18) : (y(v) + y(m)) / 2 + 4} textAnchor={quadrat ? 'middle' : i === 3 ? 'end' : 'start'} className="v2-ds2-mono v2-ds2-strong">
                    {quadrat ? de(d * d, 3) : `${d > 0 ? '+' : ''}${de(d, 3)}`}
                  </text>
                  <text x={x(i) + (quadrat ? side / 2 : 0)} y={H - 6} textAnchor="middle">{i + 1}</text>
                </g>
              );
            })}
            <line x1="30" x2={W - 6} y1={y(m)} y2={y(m)} stroke={C.ink} strokeWidth="1.8" />
            <text x="34" y={y(m) - 6} className="v2-ds2-strong v2-ds2-halo">MW = 2,33</text>
          </>
        );
      }}
    </Plot>
  );
}

/* ---------- 4.3 Streuung ---------- */
export function QuadratLineal() {
  const groups = [[18, 1], [20, 2], [21, 1], [22, 1], [23, 1], [28, 1], [40, 1]];
  return (
    <Plot h={W => ((W - 20) / 24) * 16 + 128} label="Abweichungsquadrate um den Mittelwert 24: 36, zweimal 16, 9, 4, 1, 16 und 256. Darunter IQR 20 bis 24 und Spannweite 18 bis 40.">
      {(W, H) => {
        const x = linear(17, 41, 10, W - 10);
        const u = (W - 20) / 24;
        const base = H - 112;
        return (
          <>
            {groups.toReversed().map(([v, n]) => {
              const side = Math.abs(v - 24) * u;
              const left = v < 24;
              return (
                <g key={v}>
                  <rect x={left ? x(24) - side : x(24)} y={base - side} width={side} height={side} fill={left ? C.blue : C.orange} fillOpacity={v === 40 ? 0.13 : 0.2} stroke={left ? C.blue : C.orange} />
                  {side > 26 && <text x={left ? x(24) - side + 5 : x(24) + side - 6} y={base - side + 15} textAnchor={left ? 'start' : 'end'} className="v2-ds2-mono v2-ds2-strong">{n > 1 ? `${n}×` : ''}{(v - 24) ** 2}</text>}
                </g>
              );
            })}
            <line x1="10" x2={W - 10} y1={base} y2={base} stroke={C.axis} />
            <line x1={x(24)} x2={x(24)} y1="8" y2={base + 8} stroke={C.ink} strokeWidth="2" />
            {TEN.map((v, i) => <circle key={i} cx={x(v)} cy={base - TEN.slice(0, i).filter(o => o === v).length * 9} r="4" fill={C.ink} />)}
            <text x={x(18)} y={base + 20} textAnchor="middle">18</text>
            <text x={x(24)} y={base + 22} textAnchor="middle" className="v2-ds2-strong">x̄ = 24</text>
            <text x={x(40)} y={base + 20} textAnchor="middle">40</text>
            {[[20, 24, 'IQR 4', 40, C.teal], [24 - 6.27, 24 + 6.27, '± sd 6,27', 66, C.purple], [18, 40, 'Spannweite 22', 92, C.soft]].map(([a, b, label, dy, color]) => (
              <g key={label}>
                <path d={`M${x(a)},${base + dy - 5}V${base + dy + 5}M${x(a)},${base + dy}H${x(b)}M${x(b)},${base + dy - 5}V${base + dy + 5}`} fill="none" stroke={color} strokeWidth="2.5" />
                <text x={x(b) + (b === 40 ? -4 : 8)} y={base + dy + (b === 40 ? 17 : 4)} textAnchor={b === 40 ? 'end' : 'start'} className="v2-ds2-strong">{label}</text>
              </g>
            ))}
          </>
        );
      }}
    </Plot>
  );
}

const KAEUFE = [
  ['Max', [13, 28, 42, 56, 72, 87, 102, 117, 133, 149], C.blue],
  ['Moni', [5, 30, 32, 35, 65, 80, 85, 104, 139, 149], C.orange],
];
export function Einkauf() {
  return (
    <Plot h={210} label="Einkaufszeitpunkte: Max kauft in fast gleichen Abständen, Moni gleich oft in stark wechselnden Abständen.">
      {W => {
        const x = linear(0, 155, 52, W - 10);
        return KAEUFE.map(([name, at, color], row) => {
          const y = 82 + row * 96;
          return (
            <g key={name}>
              <text x="0" y={y + 5} className="v2-ds2-strong">{name}</text>
              <line x1="52" x2={W - 10} y1={y} y2={y} stroke={C.axis} />
              {at.slice(1).map((t, i) => { const w = x(t) - x(at[i]); return <path key={t} d={`M${x(at[i])},${y}Q${x(at[i]) + w / 2},${y - Math.min(132, w * 1.55)} ${x(t)},${y}`} fill="none" stroke={color} strokeWidth="2" opacity="0.65" />; })}
              {at.map(t => <circle key={t} cx={x(t)} cy={y} r="4.5" fill={color} />)}
              {row === 1 && <text x={W - 10} y={y + 24} textAnchor="end" className="v2-ds2-axis">Bogen = Zeit zwischen zwei Einkäufen →</text>}
            </g>
          );
        });
      }}
    </Plot>
  );
}

export function ZLineal() {
  return (
    <Plot h={118} label="z-Skala in Standardabweichungen: Kunde A bei 1, Kunde B bei 2 über dem eigenen Mittelwert.">
      {W => {
        const x = linear(-2.4, 2.6, 8, W - 8);
        return (
          <>
            <line x1="8" x2={W - 8} y1="76" y2="76" stroke={C.axis} />
            <XAxis x={x} y={76} ticks={[-2, -1, 0, 1, 2]} />
            <line x1={x(0)} x2={x(0)} y1="24" y2="76" stroke={C.ink} strokeDasharray="4 4" />
            <text x={x(0) - 6} y="30" textAnchor="end">eigener Mittelwert</text>
            {[[1, 'A', C.blue, 62], [2, 'B', C.orange, 44]].map(([z, name, color, y]) => (
              <g key={name}><path d={`M${x(0)},${y}H${x(z)}V76`} fill="none" stroke={color} strokeWidth="3" /><circle cx={x(z)} cy="76" r="5" fill={color} /><text x={x(z)} y={y - 9} textAnchor="middle" className="v2-ds2-strong">{name} · 30 Tage</text></g>
            ))}
            <text x={W - 8} y="115" textAnchor="end" className="v2-ds2-axis">z = Abstand in Standardabweichungen</text>
          </>
        );
      }}
    </Plot>
  );
}

const STREU = {
  A: [[-2.2, -1.9, -1.7, -1.4, -1.2, -1, -0.7, -0.5, -0.3, 0, 0.2, 0.5, 0.7, 1, 1.2, 1.4, 1.6, 1.9, 2.1, 2.4, 2.6], [7, 12, 21, 30, 63, 55, 77, 83, 106, 112, 106, 78, 64, 63, 38, 30, 17, 13, 10, 7, 10]],
  B: [[-4.3, -3.8, -3.4, -2.9, -2.4, -1.9, -1.4, -0.9, -0.5, 0, 0.5, 1, 1.5, 2, 2.4, 2.9, 3.4, 3.9, 4.3, 4.8, 5.3], [7, 13, 19, 42, 40, 69, 96, 92, 104, 96, 69, 82, 75, 63, 46, 31, 28, 17, 7, 9, 7]],
  C: [[-5.8, -5.4, -4.9, -4.4, -3.9, -3.4, -2.9, -2.4, -2, -1.5, -1, -0.5, 0, 0.5, 1, 1.5, 2, 2.4, 2.9, 3.4, 3.9, 4.4, 4.9, 5.4, 5.9], [26, 41, 37, 40, 40, 53, 32, 41, 47, 42, 37, 40, 32, 40, 35, 40, 38, 47, 56, 32, 49, 49, 38, 44, 26]],
};
export function Streubild({ name, gemeinsam = false }) {
  const [xs, ns] = STREU[name];
  const step = (xs.at(-1) - xs[0]) / (xs.length - 1);
  const domain = gemeinsam ? [-6.3, 6.3] : [xs[0] - step, xs.at(-1) + step];
  const ticks = gemeinsam ? [-6, -3, 0, 3, 6] : name === 'A' ? [-2, -1, 0, 1, 2] : name === 'B' ? [-4, -2, 0, 2, 4] : [-6, -3, 0, 3, 6];
  const h = gemeinsam ? 96 : 190;
  return (
    <Plot h={h} min={200} label={`Histogramm ${name}, Werte von ${de(xs[0], 1)} bis ${de(xs.at(-1), 1)}, höchste Säule ${Math.max(...ns)}`}>
      {W => {
        const x = linear(domain[0], domain[1], 34, W - 4);
        const base = h - 24;
        const y = linear(0, gemeinsam ? Math.max(...ns) * 1.1 : name === 'C' ? 60 : 120, base, 8);
        return (
          <>
            {!gemeinsam && (name === 'C' ? [0, 20, 40, 60] : [0, 40, 80, 120]).map(t => <g key={t}><line x1="34" x2={W - 4} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x="28" y={y(t) + 4} textAnchor="end">{t}</text></g>)}
            {gemeinsam && <text x="4" y={base - 6} className="v2-ds2-strong">{name}</text>}
            {xs.map((v, i) => <rect key={v} x={x(v) - (x(step) - x(0)) / 2} y={y(ns[i])} width={Math.max(1, x(step) - x(0) - 0.6)} height={base - y(ns[i])} fill={gemeinsam && name === 'C' ? C.orange : C.blue} opacity="0.45" />)}
            <line x1="34" x2={W - 4} y1={base} y2={base} stroke={C.axis} />
            <XAxis x={x} y={base} ticks={ticks} />
          </>
        );
      }}
    </Plot>
  );
}

/* ---------- 4.3 Boxplot ---------- */
export function BoxAnatomie() {
  const out = [6.7, 7.4, 8.1, 8.3, 8.5, 9.8, 10.4, 12, 12.63];
  return (
    <Plot h={318} label="Boxplot mit n = 100: Minimum 0,11, Q1 1,3, Median 2,36, Q3 3,4, Antenne höchstens bis 6,55, mögliche Ausreißer bis 12,63.">
      {W => {
        const x = linear(-0.4, 13, 8, W - 10);
        const mark = [[1.3, 'Q1 · 25 %', 58, 'end'], [2.36, 'Median', 34, 'middle'], [3.4, 'Q3 · 75 %', 58, 'start']];
        return (
          <>
            {mark.map(([v, t, y, a]) => <g key={t}><line x1={x(v)} x2={x(v)} y1={y + 5} y2="98" stroke={C.mute} strokeDasharray="2 3" /><text x={a === 'end' ? Math.max(56, x(v)) : x(v)} y={y} textAnchor={a} className="v2-ds2-strong">{t}</text></g>)}
            <rect x={x(1.3)} y="98" width={x(3.4) - x(1.3)} height="58" fill={C.blue} fillOpacity="0.2" stroke={C.blue} strokeWidth="2" />
            <line x1={x(2.36)} x2={x(2.36)} y1="98" y2="156" stroke={C.blue} strokeWidth="4" />
            <path d={`M${x(0.11)},116V138M${x(0.11)},127H${x(1.3)}M${x(3.4)},127H${x(6.3)}M${x(6.3)},116V138`} fill="none" stroke={C.ink} strokeWidth="2" />
            {out.map(v => <circle key={v} cx={x(v)} cy="127" r="4.5" fill={C.orange} />)}
            <text x={x(9.7)} y="104" textAnchor="middle" className="v2-ds2-strong">mögliche Ausreißer</text>
            <path d={`M${x(1.3)},172V178H${x(3.4)}V172`} fill="none" stroke={C.teal} strokeWidth="2" />
            <text x={x(2.35)} y="196" textAnchor="middle" className="v2-ds2-strong">IQR 2,1</text>
            <path d={`M${x(3.4)},208V214H${x(6.55)}V208`} fill="none" stroke={C.purple} strokeWidth="2" />
            <text x={x(4.98)} y="232" textAnchor="middle" className="v2-ds2-strong">1,5 · IQR = 3,15</text>
            <line x1={x(6.55)} x2={x(6.55)} y1="84" y2="262" stroke={C.purple} strokeWidth="1.5" strokeDasharray="6 4" />
            <text x={x(6.55) + 7} y="252" className="v2-ds2-strong">Grenze 6,55</text>
            <line x1="8" x2={W - 10} y1="264" y2="264" stroke={C.axis} />
            <XAxis x={x} y={264} ticks={[0, 2.5, 5, 7.5, 10, 12.5]} digits={1} />
            <text x={W - 10} y="310" textAnchor="end" className="v2-ds2-axis">x · n = 100</text>
          </>
        );
      }}
    </Plot>
  );
}

const FAV = {
  Female: ['3.07', '12.75', '16.40', '21.52', '44.30', '18.05690', '8.009209', '87', '0'],
  Male: ['7.25', '14.00', '18.35', '24.71', '50.81', '20.74408', '9.246469', '157', '0'],
};
export function GeschlechtBox({ beobachtungen = false }) {
  return (
    <Plot h={236} label="Boxplots der Rechnungshöhe: Female Median 16,40, Box 12,75 bis 21,52; Male Median 18,35, Box 14,00 bis 24,71.">
      {W => {
        const x = linear(0, 55, 58, W - 10);
        return (
          <>
            {[0, 10, 20, 30, 40, 50].map(t => <line key={t} x1={x(t)} x2={x(t)} y1="8" y2="196" stroke={C.grid} />)}
            {['Female', 'Male'].map((sex, i) => {
              const values = tips.filter(t => t.sex === sex).map(t => t.bill);
              const b = boxStats(values);
              const y = 52 + i * 94;
              const color = i ? C.blue : C.teal;
              return (
                <g key={sex}>
                  <text x="0" y={y + 4} className="v2-ds2-strong">{sex}</text>
                  <path d={`M${x(b.low)},${y - 9}V${y + 9}M${x(b.low)},${y}H${x(b.q1)}M${x(b.q3)},${y}H${x(b.high)}M${x(b.high)},${y - 9}V${y + 9}`} stroke={C.soft} strokeWidth="1.8" fill="none" />
                  <rect x={x(b.q1)} y={y - 21} width={x(b.q3) - x(b.q1)} height="42" fill={color} fillOpacity="0.2" stroke={color} strokeWidth="1.8" />
                  <line x1={x(b.median)} x2={x(b.median)} y1={y - 21} y2={y + 21} stroke={color} strokeWidth="4" />
                  {b.out.map((v, k) => <circle key={k} cx={x(v)} cy={y} r="4" fill={C.orange} />)}
                  {beobachtungen && values.map((v, k) => <circle key={k} cx={x(v)} cy={y + 32 + ((k * 7) % 5) * 2.4} r="1.7" fill={color} opacity="0.6" />)}
                </g>
              );
            })}
            <line x1="58" x2={W - 10} y1="196" y2="196" stroke={C.axis} />
            <XAxis x={x} y={196} ticks={[0, 10, 20, 30, 40, 50]} />
            <text x={W - 10} y="232" textAnchor="end" className="v2-ds2-axis">total_bill in $</text>
          </>
        );
      }}
    </Plot>
  );
}

export function GeschlechtMittel() {
  return (
    <Plot h={W => (W < 520 ? 250 : 270)} label="Mittlere Rechnungshöhe Female 18,05690 und Male 20,74408 Dollar: links Achse ab 17, rechts Achse ab 0.">
      {(W, H) => {
        const half = W / 2;
        const base = H - 28;
        const panel = (from, to, left, ticks) => {
          const y = linear(from, to, base, 40);
          return (
            <g key={left}>
              <text x={left} y="14" className="v2-ds2-strong">{from ? 'Folie 191: ab 17' : 'Vergleich: ab 0'}</text>
              {ticks.map(t => <g key={t}><line x1={left + 24} x2={left + half - 18} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x={left + 18} y={y(t) + 4} textAnchor="end">{t}</text></g>)}
              {Object.entries(FAV).map(([sex, f], i) => {
                const cx = left + 24 + (half - 42) * (0.27 + i * 0.46);
                const v = Number(f[5]);
                return (
                  <g key={sex}>
                    {from ? <circle cx={cx} cy={y(v)} r="6" fill={i ? C.blue : C.teal} /> : <rect x={cx - 17} y={y(v)} width="34" height={base - y(v)} fill={i ? C.blue : C.teal} opacity="0.5" />}
                    <text x={cx} y={y(v) - 11} textAnchor="middle" className="v2-ds2-mono v2-ds2-strong">{de(v, 2)}</text>
                    <text x={cx} y={H - 8} textAnchor="middle">{sex}</text>
                  </g>
                );
              })}
            </g>
          );
        };
        return <>{panel(17, 21.4, 0, [17, 18, 19, 20, 21])}{panel(0, 25, half + 8, [0, 5, 10, 15, 20, 25])}</>;
      }}
    </Plot>
  );
}

/* ---------- 4.3 Modellierung ---------- */
export function Modellwechsel() {
  const rows = tips.filter(t => t.size === 1 || t.size === 6).slice(0, 8);
  const m = mean(rows.map(r => r.bill));
  const groups = { 1: mean(rows.filter(r => r.size === 1).map(r => r.bill)), 6: mean(rows.filter(r => r.size === 6).map(r => r.bill)) };
  const panel = (split, W, left, width) => {
    const y = linear(0, 50, 262, 40);
    const x = i => left + 30 + (i + 0.5) * ((width - 34) / 8);
    return (
      <g key={left}>
        <text x={left} y="14" className="v2-ds2-mono v2-ds2-strong">{split ? 'total_bill ~ size' : 'total_bill ~ 1'}</text>
        {[0, 10, 20, 30, 40, 50].map(t => <g key={t}><line x1={left + 28} x2={left + width} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x={left + 22} y={y(t) + 4} textAnchor="end">{t}</text></g>)}
        {rows.map((r, i) => {
          const fit = split ? groups[r.size] : m;
          const color = !split ? C.blue : r.size === 1 ? C.orange : C.teal;
          return <g key={i}><line x1={x(i)} x2={x(i)} y1={y(r.bill)} y2={y(fit)} stroke={color} strokeWidth="6" opacity="0.35" /><line x1={x(i) - 13} x2={x(i) + 13} y1={y(fit)} y2={y(fit)} stroke={color} strokeWidth="2.5" /><circle cx={x(i)} cy={y(r.bill)} r="4.5" fill={C.ink} /></g>;
        })}
        {split ? <><text x={left + 32} y={y(groups[6]) - 8} className="v2-ds2-halo v2-ds2-strong">Ø 34,83 · size 6</text><text x={left + width - 2} y={y(groups[1]) - 28} textAnchor="end" className="v2-ds2-halo v2-ds2-strong">Ø 7,24 · size 1</text></>
          : <text x={left + 32} y={y(m) - 8} className="v2-ds2-halo v2-ds2-strong">Ø 21,04</text>}
      </g>
    );
  };
  const label = 'Acht Rechnungen mit einer oder sechs Personen. Ein gemeinsamer Mittelwert 21,04 lässt lange Residuen; die Gruppenmittel 7,24 und 34,83 verkürzen sie.';
  return (
    <>
      <div className="v2-ds2-nur-breit"><Plot h={272} label={label}>{W => <>{panel(false, W, 0, W / 2 - 18)}{panel(true, W, W / 2 + 18, W / 2 - 18)}</>}</Plot></div>
      <div className="v2-ds2-nur-schmal"><Plot h={272} label={label}>{W => panel(false, W, 0, W)}</Plot><Plot h={272} label={label}>{W => panel(true, W, 0, W)}</Plot></div>
    </>
  );
}

const SIZE_FAV = [
  [1, '3.07', '7.915', '10.07', '7.24250', '3.010729', 4], [2, '5.75', '15.370', '40.55', '16.44801', '6.043729', 156],
  [3, '10.33', '20.365', '50.81', '23.27763', '9.407065', 38], [4, '16.49', '25.890', '48.33', '28.61351', '8.608603', 37],
  [5, '20.69', '29.850', '41.19', '30.06800', '7.340396', 5], [6, '27.05', '32.050', '48.17', '34.83000', '9.382000', 4],
];
export function GruppenProfil() {
  return (
    <figure className="v2-ds2-tabelle">
      <figcaption>favstats(total_bill ~ size, data = tips) · Folie 193 <span>Striche: einzelne Rechnungen von 0 bis 55 $, Punkt: Gruppenmittel</span></figcaption>
      <div className="v2-ds2-rollen" role="region" aria-label="Kennzahlen je Gruppengröße" tabIndex={0}>
        <table>
          <thead><tr>{['size', 'Verteilung', 'min', 'median', 'max', 'mean', 'sd', 'n'].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {SIZE_FAV.map(([size, min, med, max, avg, sd, n]) => (
              <tr key={size}>
                <th scope="row">{size}</th>
                <td className="v2-ds2-spur">
                  <svg viewBox="0 0 220 26" role="img" aria-label={`Rechnungen bei ${size} Personen`}>
                    <line x1="0" x2="220" y1="22" y2="22" stroke={C.grid} />
                    {tips.filter(t => t.size === size).map((t, i) => <line key={i} x1={t.bill * 4} x2={t.bill * 4} y1="5" y2="19" stroke={C.blue} opacity="0.4" strokeWidth="1.3" />)}
                    <circle cx={Number(avg) * 4} cy="12" r="5" fill={C.orange} stroke={C.sheet} strokeWidth="1.5" />
                  </svg>
                </td>
                {[min, med, max, avg, sd, n].map((v, i) => <td key={i}>{v}</td>)}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}

export function RestBalken() {
  const rest = [['total_bill ~ 1', 19258.46, 'ein Mittelwert für alle'], ['total_bill ~ size', 12110.54, 'sechs Gruppenmittelwerte']];
  return (
    <div className="v2-ds2-rest" role="img" aria-label="Quadratsumme des Rests: 19258,46 mit Gesamtmittel, 12110,54 mit Gruppenmitteln">
      {rest.map(([name, v, note]) => (
        <div key={name}><code>{name}</code><span><i style={{ width: `${(v / rest[0][1]) * 100}%` }} /></span><b>{de(v, 2)}</b><small>{note}</small></div>
      ))}
    </div>
  );
}

/* ---------- 4.4 Zusammenhänge ---------- */
const wobble = i => (((i * 0.618034) % 1) - 0.5) * 0.4;
export function TipsStreu({ x: field = 'bill', h = 280, gerade = false }) {
  const domain = field === 'bill' ? [0, 53] : [0.6, 6.4];
  const count = {};
  tips.forEach(t => { const k = `${t.size}|${t.tip}`; count[k] = (count[k] ?? 0) + 1; });
  const hidden = tips.length - Object.keys(count).length;
  return (
    <Plot h={h} label={`Streudiagramm tip gegen ${field === 'bill' ? 'total_bill' : field === 'size' ? 'size' : 'jitter(size)'}, 244 Beobachtungen${field === 'size' ? `, davon ${hidden} vollständig verdeckt` : ''}`}>
      {(W, H) => {
        const x = linear(domain[0], domain[1], 28, W - 8);
        const y = linear(0, 10.5, H - 40, 22);
        return (
          <>
            {[2, 4, 6, 8, 10].map(t => <g key={t}><line x1="28" x2={W - 8} y1={y(t)} y2={y(t)} stroke={C.grid} /><text x="22" y={y(t) + 4} textAnchor="end">{t}</text></g>)}
            {tips.map((t, i) => <circle key={i} cx={x(field === 'bill' ? t.bill : t.size + (field === 'jitter' ? wobble(i) : 0))} cy={y(t.tip)} r="3.2" fill={field === 'size' ? C.orange : C.blue} fillOpacity={field === 'size' ? 1 : 0.5} />)}
            {gerade && <><path d={`M${x(mean(BILLS))},22V${H - 40}M28,${y(mean(tips.map(t => t.tip)))}H${W - 8}`} stroke={C.orange} strokeDasharray="5 4" /><text x={W - 10} y={y(3) + 16} textAnchor="end" className="v2-ds2-halo">Mittelwertkreuz</text></>}
            <line x1="28" x2={W - 8} y1={H - 40} y2={H - 40} stroke={C.axis} />
            <XAxis x={x} y={H - 40} ticks={field === 'bill' ? [10, 20, 30, 40, 50] : [1, 2, 3, 4, 5, 6]} />
            <text x="2" y="12" className="v2-ds2-axis">tip</text>
            <text x={W - 8} y={H - 4} textAnchor="end" className="v2-ds2-axis">{field === 'bill' ? 'total_bill' : field === 'size' ? 'size' : 'jitter(size)'}</text>
          </>
        );
      }}
    </Plot>
  );
}

// Punktwolke mit exakt vorgegebenem r: Rauschen wird orthogonal zu x gemacht.
function cloud(r) {
  const n = 46;
  const u = Array.from({ length: n }, (_, i) => Math.sin(i * 12.9898 + 1) * 43758.5453 % 1);
  const v = Array.from({ length: n }, (_, i) => Math.sin(i * 78.233 + 2) * 12543.123 % 1);
  const norm = a => { const m = mean(a); const s = sdev(a); return a.map(k => (k - m) / s); };
  const xs = norm(u);
  const e0 = norm(v);
  const b = xs.reduce((s, k, i) => s + k * e0[i], 0) / (n - 1);
  const e = norm(e0.map((k, i) => k - b * xs[i]));
  return xs.map((k, i) => [k, r * k + Math.sqrt(1 - r * r) * e[i]]);
}
const RS = [-1, -0.9, -0.75, -0.3, 0, 0.3, 0.75, 0.9, 1];
export function RReihe() {
  return (
    <ol className="v2-ds2-rreihe">
      {RS.map(r => (
        <li key={r}>
          <svg viewBox="-2.7 -2.7 5.4 5.4" role="img" aria-label={`Punktwolke mit r gleich ${de(r, 2)}`}>
            <path d="M-2.6,0H2.6M0,-2.6V2.6" stroke={C.grid} strokeWidth="0.05" />
            {cloud(r).map(([a, b], i) => <circle key={i} cx={a} cy={-b} r="0.13" fill={r < 0 ? C.orange : r > 0 ? C.blue : C.mute} />)}
          </svg>
          <span>{de(r, r % 1 ? (r * 10) % 1 ? 2 : 1 : 0)}</span>
        </li>
      ))}
    </ol>
  );
}

export function Vorzeichen({ art = 'positiv' }) {
  const pos = art === 'positiv';
  return (
    <Plot h={W => Math.min(250, W * 0.7)} label={pos ? 'Quadranten: hohes Einkommen mit hohen Ausgaben und niedriges mit niedrigen ergeben positive Produkte' : 'Quadranten: hoher Preis mit niedrigem Absatz und niedriger Preis mit hohem Absatz ergeben negative Produkte'}>
      {(W, H) => {
        const mx = W / 2;
        const my = (H - 20) / 2;
        const on = pos ? [[mx, 0], [0, my]] : [[0, 0], [mx, my]];
        return (
          <>
            {on.map(([a, b]) => <rect key={`${a}${b}`} x={a} y={b} width={mx} height={my} fill={pos ? C.blue : C.orange} opacity="0.14" />)}
            <path d={`M${mx},0V${2 * my}M0,${my}H${W}`} stroke={C.axis} strokeWidth="1.5" />
            {on.map(([a, b], i) => {
              const high = a > 0;
              return (
                <text key={i} x={a + mx / 2} y={b + my / 2 - 6} textAnchor="middle" className="v2-ds2-strong">
                  {pos ? (high ? '(+) · (+)' : '(−) · (−)') : high ? '(+) · (−)' : '(−) · (+)'}
                  <tspan x={a + mx / 2} dy="19" style={{ fontWeight: 400 }}>{pos ? 'Produkt > 0' : 'Produkt < 0'}</tspan>
                </text>
              );
            })}
            <text x={mx + 5} y="12">ȳ</text>
            <text x={W} y={H - 3} textAnchor="end" className="v2-ds2-axis">{pos ? 'x Einkommen → · y Ausgaben ↑' : 'x Preis → · y Absatz ↑'}</text>
            <text x="2" y={my - 5}>x̄, ȳ</text>
          </>
        );
      }}
    </Plot>
  );
}

export function Raucher() {
  return (
    <Plot h={300} label="Rechnungshöhe Nichtraucher und Raucher als gespiegelte Histogramme mit Boxplots; beide rechtsschief.">
      {W => {
        const x = linear(0, 55, 8, W - 8);
        return (
          <>
            {['No', 'Yes'].map((s, i) => {
              const values = tips.filter(t => t.smoker === s).map(t => t.bill);
              const bars = classes(values, { width: 5, center: 2.5 });
              const b = boxStats(values);
              const color = i ? C.orange : C.blue;
              const base = i ? 158 : 118;
              const box = i ? 148 : 128;
              const top = Math.max(...bars.map(k => k.n / values.length));
              const len = n => (n / values.length / top) * 92;
              return (
                <g key={s}>
                  {bars.map(k => <rect key={k.a} x={x(k.a) + 0.5} y={i ? base : base - len(k.n)} width={x(k.b) - x(k.a) - 1} height={len(k.n)} fill={color} opacity="0.34" />)}
                  <path d={`M${x(b.low)},${box}H${x(b.high)}`} stroke={color} strokeWidth="1.5" />
                  <rect x={x(b.q1)} y={box - 6} width={x(b.q3) - x(b.q1)} height="12" fill={C.sheet} stroke={color} strokeWidth="2" />
                  <line x1={x(b.median)} x2={x(b.median)} y1={box - 6} y2={box + 6} stroke={color} strokeWidth="3.5" />
                  {b.out.map((v, k) => <circle key={k} cx={x(v)} cy={box} r="3" fill={color} />)}
                  <text x={W - 8} y={i ? 226 : 48} textAnchor="end" className="v2-ds2-strong">smoker = {s} · n = {values.length}</text>
                </g>
              );
            })}
            <line x1="8" x2={W - 8} y1="262" y2="262" stroke={C.axis} />
            <XAxis x={x} y={262} ticks={[0, 10, 20, 30, 40, 50]} />
            <text x={W - 8} y="297" textAnchor="end" className="v2-ds2-axis">total_bill in $ · Säulen: Anteil je Gruppe</text>
          </>
        );
      }}
    </Plot>
  );
}

const SPALTEN = ['Open', 'High', 'Low', 'Close', 'Volume', 'Adjusted'];
export function XtsZuschnitt() {
  return (
    <div className="v2-ds2-xts" role="img" aria-label="Das xts-Objekt mit 3776 Zeilen und sechs Spalten wird auf Adjusted beschränkt, in price umbenannt und um return ergänzt.">
      <div>{SPALTEN.map(s => <span key={s} className={s === 'Adjusted' ? 'is-on' : ''}>AAPL.{s}</span>)}</div>
      <b aria-hidden="true">→</b>
      <div><span className="is-on">price</span><span className="is-new">return</span></div>
      <small>3776 × 6</small><small />
      <small>eine Kursspalte, eine berechnete Spalte</small>
    </div>
  );
}

export function RenditeLineal() {
  return (
    <Plot h={150} label="Tagesrenditen von Apple: Minimum −19,7 %, Q1 −0,78 %, Median 0,11 %, Q3 1,15 %, Maximum 13,0 %.">
      {W => {
        const x = linear(-21, 14.5, 10, W - 10);
        const sd = 2.026788;
        return (
          <>
            <path d={path(Array.from({ length: 121 }, (_, i) => { const v = -9 + i * 0.15; return [x(v), 84 - normPdf((v - 0.112) / sd) * 150]; }))} fill="none" stroke={C.mute} strokeDasharray="4 4" />
            <line x1="10" x2={W - 10} y1="88" y2="88" stroke={C.axis} />
            <line x1={x(-19.747)} x2={x(13.019)} y1="88" y2="88" stroke={C.blue} strokeWidth="2" />
            <rect x={x(-0.78)} y="78" width={x(1.154) - x(-0.78)} height="20" fill={C.blue} />
            <circle cx={x(-19.747)} cy="88" r="5" fill={C.orange} /><circle cx={x(13.019)} cy="88" r="5" fill={C.orange} />
            <text x={x(-19.747)} y="70" textAnchor="start" className="v2-ds2-strong">−19,7 %</text>
            <text x={x(13.019)} y="70" textAnchor="end" className="v2-ds2-strong">+13,0 %</text>
            <text x={x(0.1)} y="14" textAnchor="middle" className="v2-ds2-strong">mittlere 50 %: −0,78 % bis +1,15 %</text>
            <XAxis x={x} y={98} ticks={[-20, -10, 0, 10]} suffix=" %" />
            <text x={W - 10} y="146" textAnchor="end" className="v2-ds2-axis">{W < 345 ? 'Gestrichelt: Normalverteilung mit μ und σ' : 'Gestrichelt: Normalkurve mit gleicher Lage und Streuung'}</text>
          </>
        );
      }}
    </Plot>
  );
}
