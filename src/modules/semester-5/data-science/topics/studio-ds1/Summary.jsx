// Kapitel 4.5: Regeln am Diagramm, Verfahren im Atlas, Kennzahlen nach Reichweite.
import { tips, DAYS, DAY_SMOKER } from './tips.js';
import './studio.css';

const totals = DAY_SMOKER.map(d => ({ label: d.day, n: d.no + d.yes, yes: d.yes, no: d.no }));
const BASE = 84;
const barY = (value, max) => BASE - (value / max) * 62;

function Frame({ label, children }) {
  return <svg viewBox="0 0 150 104" role="img" aria-label={label}>{children}</svg>;
}
function Labels({ items, x }) {
  return items.map((label, i) => <text key={label} x={x(i)} y="99" textAnchor="middle">{label}</text>);
}
const dayX = i => 21 + i * 36;

function PlainBars({ fill, values = true }) {
  return <>
    {totals.map((d, i) => <g key={d.label}>
      <rect x={dayX(i) - 13} y={barY(d.n, 87)} width="26" height={BASE - barY(d.n, 87)} fill={fill(i)} />
      {values && <text x={dayX(i)} y={barY(d.n, 87) - 4} textAnchor="middle">{d.n}</text>}
    </g>)}
    <line x1="2" x2="148" y1={BASE} y2={BASE} stroke="var(--learning-axis-line)" />
    <Labels items={DAYS} x={dayX} />
  </>;
}

function TwoNumbers() {
  return (
    <Frame label="Säulendiagramm mit nur zwei Zahlen: Female 87, Male 157">
      {[['Female', 87], ['Male', 157]].map(([label, n], i) => <g key={label}>
        <rect x={26 + i * 62} y={barY(n, 157)} width="36" height={BASE - barY(n, 157)} fill="var(--color-text-muted)" />
        <text x={44 + i * 62} y={barY(n, 157) - 4} textAnchor="middle">{n}</text>
        <text x={44 + i * 62} y="99" textAnchor="middle">{label}</text>
      </g>)}
      <line x1="2" x2="148" y1={BASE} y2={BASE} stroke="var(--learning-axis-line)" />
    </Frame>
  );
}
function EightNumbers() {
  return (
    <Frame label="Nichtraucher- und Rauchertische nebeneinander für vier Wochentage: Freitag 4 und 15, Samstag 45 und 42, Sonntag 57 und 19, Donnerstag 45 und 17">
      {totals.map((d, i) => [['no', 'var(--v2-a)', -14], ['yes', 'var(--v2-b)', 1]].map(([key, color, dx]) => <g key={d.label + key}>
        <rect x={dayX(i) + dx} y={barY(d[key], 57)} width="13" height={BASE - barY(d[key], 57)} fill={color} />
        <text x={dayX(i) + dx + 6.5} y={barY(d[key], 57) - 3} textAnchor="middle" style={{ fontSize: 9.5 }}>{d[key]}</text>
      </g>))}
      <line x1="2" x2="148" y1={BASE} y2={BASE} stroke="var(--learning-axis-line)" />
      <Labels items={DAYS} x={dayX} />
    </Frame>
  );
}
function Distracted() {
  return (
    <Frame label="Dieselben vier Säulen mit dichtem Raster, Schraffur und Rahmen">
      <defs>
        <pattern id="v2-ds1-hatch" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="5" height="5" fill="var(--v2-paper)" /><line x1="0" x2="0" y1="0" y2="5" stroke="var(--v2-ink)" strokeWidth="3" />
        </pattern>
      </defs>
      <rect x="2" y="8" width="146" height="76" fill="var(--color-bg-elevated)" stroke="var(--v2-ink)" strokeWidth="2.5" />
      {Array.from({ length: 12 }, (_, i) => <line key={i} x1="2" x2="148" y1={14 + i * 6} y2={14 + i * 6} stroke="var(--color-text-muted)" strokeWidth="0.9" />)}
      {Array.from({ length: 14 }, (_, i) => <line key={i} x1={12 + i * 10} x2={12 + i * 10} y1="8" y2="84" stroke="var(--color-text-muted)" strokeWidth="0.9" />)}
      {totals.map((d, i) => <rect key={d.label} x={dayX(i) - 13} y={barY(d.n, 87)} width="26" height={BASE - barY(d.n, 87)} fill="url(#v2-ds1-hatch)" stroke="var(--v2-ink)" strokeWidth="1.5" />)}
      <Labels items={DAYS} x={dayX} />
    </Frame>
  );
}
function Pie() {
  const tones = ['var(--v2-a)', 'var(--color-text-muted)', 'var(--v2-b)', 'var(--color-module-teal)'];
  const sum = totals.reduce((s, d) => s + d.n, 0);
  const point = share => [75 + 40 * Math.sin(share * 2 * Math.PI), 50 - 40 * Math.cos(share * 2 * Math.PI)];
  return (
    <Frame label="Durchgestrichenes Kreisdiagramm der Tische je Wochentag">
      {totals.map((d, i) => {
        const start = totals.slice(0, i).reduce((s, e) => s + e.n, 0) / sum;
        const end = start + d.n / sum;
        const [x1, y1] = point(start); const [x2, y2] = point(end);
        const mid = (start + end) / 2;
        const right = mid < 0.5;
        return <g key={d.label}>
          <path d={`M75 50 L${x1} ${y1} A40 40 0 ${end - start > 0.5 ? 1 : 0} 1 ${x2} ${y2} Z`} fill={tones[i]} stroke="var(--v2-paper)" strokeWidth="1.5" />
          <text x={75 + 46 * Math.sin(mid * 2 * Math.PI)} y={Math.max(12, 54 - 46 * Math.cos(mid * 2 * Math.PI))} textAnchor={right ? 'start' : 'end'}>{d.label}</text>
        </g>;
      })}
      <line x1="28" x2="122" y1="94" y2="6" stroke="var(--v2-ink)" strokeWidth="3" />
    </Frame>
  );
}
function Columns3D() {
  return (
    <Frame label="Dieselben Säulen als perspektivische Quader">
      {totals.map((d, i) => {
        const x = dayX(i) - 15; const y = barY(d.n, 87) + 6;
        return <g key={d.label} stroke="var(--v2-paper)" strokeWidth="0.7">
          <rect x={x} y={y} width="20" height={BASE - y} fill="var(--v2-a)" />
          <path d={`M${x} ${y} l9 -9 h20 l-9 9 Z`} fill="color-mix(in srgb, var(--v2-a) 55%, var(--v2-paper))" />
          <path d={`M${x + 20} ${y} l9 -9 V${BASE - 9} l-9 9 Z`} fill="color-mix(in srgb, var(--v2-a) 65%, var(--v2-ink))" />
        </g>;
      })}
      <Labels items={DAYS} x={dayX} />
    </Frame>
  );
}
function MeanAxis({ from, to, ticks, band }) {
  const y = v => 84 - ((v - from) / (to - from)) * 74;
  return (
    <Frame label={`Mittlere Rechnungshöhe Female 18,06 und Male 20,74 Dollar auf einer Achse von ${from} bis ${to}`}>
      {band && <rect x="24" y={y(21)} width="124" height={y(17) - y(21)} fill="var(--v2-b)" opacity="0.2" />}
      {ticks.map(t => <g key={t}>
        <line x1="24" x2="148" y1={y(t)} y2={y(t)} stroke="var(--learning-grid-line)" />
        <text x="19" y={y(t) + 4} textAnchor="end">{t}</text>
      </g>)}
      {[['Female', 18.0569], ['Male', 20.74408]].map(([label, v], i) => <g key={label}>
        {band && <rect x={44 + i * 58} y={y(v)} width="26" height={y(0) - y(v)} fill="var(--v2-a)" />}
        {!band && <circle cx={57 + i * 58} cy={y(v)} r="5" fill="var(--v2-a)" />}
        <text x={57 + i * 58} y="99" textAnchor="middle">{label}</text>
      </g>)}
    </Frame>
  );
}

function Rule({ children, weak, strong, weakText, strongText }) {
  return (
    <div className="v2-ds1-rule">
      <p className="v2-ds1-rule-text">{children}</p>
      <div className="v2-ds1-rule-pair">
        <figure>{weak}<figcaption><span className="v2-ds1-rule-sign" aria-label="ungünstig">✕</span> {weakText}</figcaption></figure>
        <figure>{strong}<figcaption><span className="v2-ds1-rule-sign v2-ds1-rule-sign--ok" aria-label="besser">✓</span> {strongText}</figcaption></figure>
      </div>
    </div>
  );
}

export function ChartRules() {
  const one = () => 'var(--v2-a)';
  const rainbow = i => ['var(--v2-a)', 'var(--v2-b)', 'var(--color-module-teal)', 'var(--color-module-pink)'][i];
  return (
    <div className="v2-ds1-rules">
      <div className="v2-ds1-rules-row" role="group" aria-label="Inhalt">
        <h4>Inhalt</h4>
        <Rule weak={<TwoNumbers />} weakText="Zwei Zahlen trägt auch ein Satz." strong={<EightNumbers />}
          strongText={<>Acht Häufigkeiten, ein Blick: <span className="v2-ds1-a">No</span> und <span className="v2-ds1-b">Yes</span> je Tag.</>}>
          <b>Vermittle viele Zahlen</b>, sonst brauchst du keine Grafik.
        </Rule>
        <Rule weak={<Distracted />} weakText="Raster, Schraffur und Rahmen treten vor die Daten." strong={<Frame label="Vier schlichte Säulen: Freitag 19, Samstag 87, Sonntag 76, Donnerstag 62"><PlainBars fill={one} /></Frame>} strongText="Übrig bleiben Säulen und Werte.">
          <b>Vermeide Ablenkung</b> von der Hauptbotschaft.
        </Rule>
      </div>
      <div className="v2-ds1-rules-row" role="group" aria-label="Vergleich">
        <h4>Vergleich</h4>
        <Rule weak={<Pie />} weakText="Das Kreisdiagramm ist auf Folie 113 durchgestrichen." strong={<Frame label="Säulen mit gemeinsamer Grundlinie"><PlainBars fill={one} values={false} /></Frame>} strongText="Auf einer gemeinsamen Grundlinie lassen sich Höhen direkt vergleichen.">
          <b>Fördere visuellen Vergleich.</b>
        </Rule>
        <Rule weak={<Frame label="Vier Säulen in vier Farben"><PlainBars fill={rainbow} /></Frame>} weakText="Vier Farben wiederholen nur die Beschriftung." strong={<Frame label="Nur die höchste Säule, Samstag, ist farbig hervorgehoben"><PlainBars fill={i => (i === 1 ? 'var(--v2-b)' : 'color-mix(in srgb, var(--color-text-muted) 55%, var(--v2-paper))')} /></Frame>} strongText="Eine Farbe führt zum häufigsten Tag.">
          <b>Unterschiedliche Farben nur</b>, wenn es den Vergleich unterstützt.
        </Rule>
      </div>
      <div className="v2-ds1-rules-row" role="group" aria-label="Darstellung">
        <h4>Darstellung</h4>
        <Rule weak={<Columns3D />} weakText="Welche Kante zeigt den Wert?" strong={<Frame label="Dieselben Werte flach gezeichnet"><PlainBars fill={one} /></Frame>} strongText="Flach gezeichnet endet jede Säule an ihrem Wert.">
          <b>Vermeide 3D.</b>
        </Rule>
        <Rule weak={<MeanAxis from={17} to={21} ticks={[17, 18, 19, 20, 21]} />} weakText="Mit einer y-Achse ab 17 wirken die Mittelwerte der Rechnungshöhe je Geschlecht (Folie 191) deutlich unterschiedlicher …" strong={<MeanAxis from={0} to={25} ticks={[0, 5, 10, 15, 20, 25]} band />} strongText={<>… als mit einer Achse ab 0. Das <span className="v2-ds1-b">Band</span> zeigt den Ausschnitt der linken Grafik.</>}>
          <b>Achte auf die Achsenskalierung.</b>
        </Rule>
      </div>
    </div>
  );
}

/* ---------- Atlas der grafischen Verfahren ---------- */

const bills = tips.map(t => t.bill).sort((a, b) => a - b);
const [Q1, MED, Q3] = [13.3475, 17.795, 24.1275];
const FENCE = Q3 + 1.5 * (Q3 - Q1);
const whisker = Math.max(...bills.filter(v => v <= FENCE));
const outliers = bills.filter(v => v > FENCE);
const bins = Array.from({ length: 11 }, (_, i) => bills.filter(v => v > i * 5 && v <= (i + 1) * 5).length);
const XMAX = 55;
const BW = 2.41; // Faustregel nrd0 für diese 244 Werte
const density = Array.from({ length: 111 }, (_, i) => {
  const x = i / 2;
  return [x, bills.reduce((s, v) => s + Math.exp(-0.5 * ((x - v) / BW) ** 2), 0)];
});
const dMax = Math.max(...density.map(d => d[1]));

function Quartiles({ height }) {
  return [Q1, MED, Q3].map(q => <line key={q} x1={q * 10} x2={q * 10} y1="0" y2={height} stroke="var(--v2-b)" strokeWidth={q === MED ? 2 : 1} strokeDasharray={q === MED ? undefined : '4 4'} vectorEffect="non-scaling-stroke" />);
}
function Strip({ height, label, children }) {
  return (
    <svg className="v2-ds1-strip" viewBox={`0 0 ${XMAX * 10} ${height}`} preserveAspectRatio="none" style={{ height }} role="img" aria-label={label}>
      <Quartiles height={height} />{children}
    </svg>
  );
}
function Entry({ name, purpose, scale, command, children }) {
  return (
    <div className="v2-ds1-entry">
      <h5>{name}</h5>
      <p>{purpose}</p>
      <p className="v2-ds1-entry-scale">{scale}</p>
      <code>{command}</code>
      {children}
    </div>
  );
}

function BarsPlot() {
  return (
    <svg viewBox="0 0 240 150" role="img" aria-label="Säulendiagramm der Tische je Wochentag: Freitag 19, Samstag 87, Sonntag 76, Donnerstag 62">
      {totals.map((d, i) => <g key={d.label}>
        <rect x={12 + i * 56} y={126 - d.n * 1.25} width="42" height={d.n * 1.25} fill="var(--v2-a)" />
        <text x={33 + i * 56} y={121 - d.n * 1.25} textAnchor="middle">{d.n}</text>
        <text x={33 + i * 56} y="142" textAnchor="middle">{d.label}</text>
      </g>)}
      <line x1="4" x2="236" y1="126" y2="126" stroke="var(--learning-axis-line)" />
    </svg>
  );
}
function ScatterPlot() {
  return (
    <svg viewBox="0 0 240 150" role="img" aria-label="Streudiagramm von Trinkgeld gegen Rechnungshöhe für alle 244 Tische">
      {tips.map((t, i) => <circle key={i} cx={24 + t.bill * 4} cy={126 - t.tip * 11.5} r="2.3" fill="var(--v2-a)" fillOpacity="0.55" />)}
      <path d="M24 6 V126 H236" fill="none" stroke="var(--learning-axis-line)" />
      <text x="30" y="14">tip</text><text x="236" y="142" textAnchor="end">total_bill</text>
    </svg>
  );
}
export function DayMosaic({ height = 150 }) {
  const width = 240; const gap = 4;
  const usable = width - 34 - gap * 3; const plotH = height - 26;
  return (
    <svg viewBox={`0 0 ${width} ${height}`} role="img" aria-label="Mosaikplot day und smoker. Säulenbreite nach Tischzahl: Freitag 19, Samstag 87, Sonntag 76, Donnerstag 62. Anteil Yes: 79, 48, 25 und 27 Prozent.">
      {totals.map((d, i) => {
        const x = 30 + totals.slice(0, i).reduce((s, e) => s + (e.n / 244) * usable + gap, 0);
        const w = (d.n / 244) * usable;
        const noH = (d.no / d.n) * (plotH - 3);
        return <g key={d.label}>
          <rect x={x} y="2" width={w} height={noH} fill="var(--v2-a)" />
          <rect x={x} y={5 + noH} width={w} height={plotH - 3 - noH} fill="var(--v2-b)" />
          <text x={x + w / 2} y={height - 8} textAnchor="middle">{d.label}</text>
        </g>;
      })}
      <text x="2" y="22">No</text><text x="2" y={height - 36}>Yes</text>
    </svg>
  );
}
function LinePlot() {
  return (
    <svg viewBox="0 0 240 150" role="img" aria-label="Schematischer Verlauf eines Merkmals über die Zeit">
      <path d="M16 96 L40 82 L64 90 L88 60 L112 68 L136 40 L160 52 L184 34 L208 44 L232 20" fill="none" stroke="var(--v2-a)" strokeWidth="2.5" strokeLinejoin="round" />
      <path d="M10 6 V126 H236" fill="none" stroke="var(--learning-axis-line)" />
      <text x="236" y="142" textAnchor="end">Zeit</text>
    </svg>
  );
}

export function ToolAtlas() {
  return (
    <div className="v2-ds1-atlas">
      <figure className="v2-ds1-metric">
        <div className="v2-ds1-metric-head">
          <h4>Eine metrische Variable</h4>
          <p>Dreimal <code>total_bill</code> auf derselben Achse. Die Linien <span className="v2-ds1-b">Q1, Median und Q3</span> laufen durch alle drei Grafiken.</p>
        </div>
        <Strip height={150} label="Histogramm der Rechnungshöhe in Klassen zu 5 Dollar">
          {bins.map((n, i) => <rect key={i} x={i * 50 + 1} y={146 - (n / Math.max(...bins)) * 132} width="48" height={(n / Math.max(...bins)) * 132} fill="var(--v2-a)" fillOpacity="0.72" />)}
        </Strip>
        <Entry name="Histogramm" purpose="Häufigkeit von gruppierten Merkmalsausprägungen" scale="metrisch" command="gf_histogram()" />
        <div className="v2-ds1-boxrow">
          <Strip height={92} label="Boxplot der Rechnungshöhe: Minimum 3,07, Q1 13,35, Median 17,80, Q3 24,13, Maximum 50,81 Dollar">
            <line x1={bills[0] * 10} x2={whisker * 10} y1="46" y2="46" stroke="var(--v2-ink)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            <rect x={Q1 * 10} y="22" width={(Q3 - Q1) * 10} height="48" fill="var(--v2-a-wash)" stroke="var(--v2-a)" strokeWidth="2" vectorEffect="non-scaling-stroke" />
            <line x1={MED * 10} x2={MED * 10} y1="22" y2="70" stroke="var(--v2-b)" strokeWidth="4" vectorEffect="non-scaling-stroke" />
          </Strip>
          {outliers.map(v => <span key={v} className="v2-ds1-outlier" style={{ left: `${(v / XMAX) * 100}%` }} aria-hidden="true" />)}
        </div>
        <Entry name="Boxplot" purpose="Median, oberes und unteres Quartil, Minimum und Maximum, Ausreißer" scale="metrisch" command="gf_boxplot()" />
        <div>
          <Strip height={116} label="Violinplot der Rechnungshöhe, am breitesten zwischen 13 und 18 Dollar">
            <path d={`M0 58 ${density.map(([x, d]) => `L${x * 10} ${58 - (d / dMax) * 50}`).join(' ')} ${density.slice().reverse().map(([x, d]) => `L${x * 10} ${58 + (d / dMax) * 50}`).join(' ')} Z`} fill="var(--v2-a)" fillOpacity="0.3" stroke="var(--v2-a)" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
          </Strip>
          <div className="v2-ds1-ticks" aria-hidden="true">{[0, 10, 20, 30, 40, 50].map(t => <span key={t} style={{ left: `${(t / XMAX) * 100}%` }}>{t}</span>)}<span style={{ left: '100%' }}>$</span></div>
        </div>
        <Entry name="Violinplot" purpose="Dichtefunktion der Verteilung" scale="metrisch" command="gf_violin()">
          <p>In den Kapiteln 4.1 bis 4.4 kommt er nicht vor. Er ähnelt der Dichteschätzung <code>gf_dens()</code> bei den Apple-Renditen.</p>
        </Entry>
        <figcaption>Für eine metrische Variable <b>nach Gruppen</b> eignen sich Boxplot und Violinplot je Gruppe, in Kapitel 4.3 etwa der Boxplot nach Geschlecht.</figcaption>
      </figure>
      <div className="v2-ds1-plates">
        <figure><h4>Eine kategoriale Variable</h4><BarsPlot /><Entry name="Säulen- / Balkendiagramm" purpose="Häufigkeit von Merkmalsausprägungen" scale="nominal, ordinal, metrisch diskret" command="gf_bar(), gf_barh()" /></figure>
        <figure><h4>Zwei metrische</h4><ScatterPlot /><Entry name="Streudiagramm / Scatterplot" purpose="Merkmalsausprägungen zweier i. d. R. metrischer Merkmale als Punkte" scale="zwei metrische (sonst ggf. jitter)" command="gf_point()" /></figure>
        <figure><h4>Zwei nominale</h4><DayMosaic /><Entry name="Mosaikplot" purpose="Merkmalsausprägungen zweier nominaler Merkmale" scale="zwei nominale" command="mosaicplot()" /></figure>
        <figure><h4>Verlauf über die Zeit</h4><LinePlot /><Entry name="Liniendiagramm" purpose="Verlauf der Merkmalsausprägung eines Merkmals" scale="metrisch (z. B. Zeitreihe)" command="gf_line()" /></figure>
      </div>
    </div>
  );
}

/* ---------- Kennzahlen nach Skalenniveau ---------- */

const LEVELS = ['nominal', 'ordinal', 'metrisch diskret', 'metrisch stetig'];
const MEASURES = [
  ['tally()', '(Kreuz-)Tabellierung – absolute oder relative Häufigkeiten aller Ausprägungen', 'nominal, ordinal, metrisch diskret', [1, 1, 1, 0]],
  ['prop()', 'Anteil – relative Häufigkeit einer Ausprägung', 'nominal, ordinal, metrisch diskret', [1, 1, 1, 0]],
  ['median()', 'Median', 'ordinal, metrisch', [0, 1, 1, 1]],
  ['iqr()', 'Interquartilsabstand', '(ordinal), metrisch', [0, 2, 1, 1]],
  ['mean()', 'Mittelwert', 'metrisch', [0, 0, 1, 1]],
  ['sd()', 'Standardabweichung', 'metrisch', [0, 0, 1, 1]],
  ['favstats()', 'Zusammenfassung der Kennzahlen numerischer Variablen', 'metrisch', [0, 0, 1, 1]],
  ['cor()', 'Korrelationskoeffizient; für ordinale Merkmale Rangkorrelation mit method = "spearman"', 'zwei metrische (ordinal: Spearman)', [0, 2, 1, 1]],
];

export function ScaleReach() {
  return (
    <figure>
      <div className="v2-ds1-reach" role="table" aria-label="Deskriptive Kennzahlen und mosaic-Befehle nach Skalenniveau">
        <div className="v2-ds1-reach-head" role="row">
          <span role="columnheader" className="v2-ds1-reach-cmd">Befehl und Kennzahl</span>
          {LEVELS.map(l => <span role="columnheader" key={l}>{l}</span>)}
        </div>
        {MEASURES.map(([cmd, name, scale, cells]) => (
          <div className="v2-ds1-reach-row" role="row" key={cmd}>
            <div role="rowheader" className="v2-ds1-reach-cmd"><code>{cmd}</code><span>{name}</span><small>{scale}</small></div>
            {cells.map((c, i) => (
              <span role="cell" key={LEVELS[i]} className={c ? `v2-ds1-reach-on${c === 2 ? ' v2-ds1-reach-cond' : ''}` : 'v2-ds1-reach-off'}>
                {c === 2 && <span>{cmd === 'cor()' ? 'Spearman' : 'bedingt'}</span>}
                <span className="v2-ds1-sr">{c === 1 ? 'zulässig' : c === 2 ? 'mit Einschränkung' : 'nicht vorgesehen'}</span>
              </span>
            ))}
          </div>
        ))}
      </div>
      <figcaption>Deskriptive Kennzahlen und mosaic-Befehle (Folie 229). Schraffierte Felder gelten nur mit der genannten Einschränkung. <code>cor()</code> braucht zwei Merkmale.</figcaption>
    </figure>
  );
}
