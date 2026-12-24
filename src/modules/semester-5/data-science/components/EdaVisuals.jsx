import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 4 · Explorative Datenanalyse: eigene didaktische Visualisierungen.
import { useMemo, useState } from 'react';
import { LabFigure, Segmented, Readout, Steps } from './LabKit.jsx';
import { de } from './stat.js';

/* ------------------------------------------------------------------ */
/* 4.1 · Welcher Einlesebefehl? Trennzeichen sichtbar machen            */
/* ------------------------------------------------------------------ */
const LINE = '16,99;1,01;"Female";"No";"Sun";"Dinner";2';
const HEAD = ['total_bill', 'tip', 'sex', 'smoker', 'day', 'time', 'size'];

export function CsvDecoder() {
  const [fn, setFn] = useState('csv2');
  const sep = fn === 'csv2' ? ';' : ',';
  const cells = LINE.split(sep);
  const ok = fn === 'csv2';
  return (
    <LabFigure
      title="Dieselbe Zeile, zwei Einlesebefehle"
      tags={['illustration', 'interaktiv']}
      lead="Die erste Datenzeile von tips.csv. read.csv2() trennt Felder am Semikolon und liest das Komma als Dezimalzeichen; read.csv() erwartet amerikanisch Komma als Feldtrenner und Punkt als Dezimalzeichen."
      summary="Für tips.csv passt nur read.csv2(): sieben Felder, 16,99 wird zur Zahl 16.99. Mit read.csv() zerfällt die Zeile an den Dezimalkommas."
      source="Zeile und Dateiaufbau: Folie 106. Die Zerlegung ist eine vereinfachte Illustration des Trennprinzips, keine R-Ausgabe der Quelle."
    >
      <div className="dsl-controls">
        <Segmented label="Befehl" options={[{ value: 'csv2', label: 'read.csv2()' }, { value: 'csv', label: 'read.csv()' }]} value={fn} onChange={setFn} />
      </div>
      <div className="dsl-console" style={{ marginBottom: 'var(--space-4)' }}>
        <div className="dsl-console__bar"><span>tips.csv · Zeile 2</span><span>{`Feldtrenner „${sep}“ · Dezimal „${ok ? ',' : '.'}“`}</span></div>
        <div className="dsl-console__body">
          {LINE.split('').map((ch, i) => (
            <span key={i} style={ch === sep ? { background: 'color-mix(in srgb, var(--color-module-orange) 30%, transparent)', borderRadius: 3, fontWeight: 700 } : (ch === ',' && ok ? { color: 'var(--color-accent)', fontWeight: 700 } : undefined)}>{ch}</span>
          ))}
        </div>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: `repeat(${Math.max(cells.length, 3)}, minmax(0, 1fr))`, gap: 4, overflowX: 'auto' }}>
        {cells.map((c, i) => (
          <div key={i} style={{ minWidth: '5.5rem', padding: '0.5rem', borderRadius: 8, background: 'var(--learning-sheet-bg)', border: `1px solid ${ok ? 'var(--learning-success-border)' : 'var(--learning-warning-border)'}` }}>
            <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-muted)' }}>{ok ? HEAD[i] : `Feld ${i + 1}`}</div>
            <div style={{ fontFamily: 'var(--font-mono)', fontSize: '0.8125rem', fontWeight: 600, overflowWrap: 'anywhere' }}>{ok && i < 2 ? c.replace(',', '.') : c}</div>
          </div>
        ))}
      </div>
      <Readout items={[
        { label: 'Anzahl Felder', value: `${cells.length} ${ok ? '(erwartet 7)' : 'statt 7'}` },
        { label: 'total_bill', value: ok ? '16.99 (numerisch)' : 'zerrissen: „16“ und „99;1“' },
        { label: 'Ergebnis', value: ok ? 'passender Befehl' : 'falsche Funktion, falsche Daten', decision: true },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* 4.2 · Worauf bezieht sich der Anteil? (Confusion of the inverse)     */
/* ------------------------------------------------------------------ */
const DAYS = ['Fri', 'Sat', 'Sun', 'Thur'];
const COUNTS = { No: [4, 45, 57, 45], Yes: [15, 42, 19, 17] };

export function ConditionalLens() {
  const [by, setBy] = useState('day');
  const colTot = DAYS.map((_, j) => COUNTS.No[j] + COUNTS.Yes[j]);
  const rowTot = { No: COUNTS.No.reduce((a, b) => a + b), Yes: COUNTS.Yes.reduce((a, b) => a + b) };
  const share = (s, j) => (by === 'day' ? COUNTS[s][j] / colTot[j] : COUNTS[s][j] / rowTot[s]);
  const W = 640;
  const cw = 120;
  const x0 = 96;
  const rh = 64;
  return (
    <LabFigure
      title="Gleiche 15 Tische, zwei verschiedene Anteile"
      tags={['herleitung', 'interaktiv']}
      lead="Umrandet ist jeweils die Bezugsgruppe, die zu 1 summiert. Hervorgehoben: die 15 Rauchertische am Freitag."
      summary="15 von 19 Freitagstischen sind Rauchertische (0,79). Aber nur 15 von 93 Rauchertischen sind Freitagstische (0,16)."
      source="Anteile: R-Ausgaben Folie 129. Absolute Häufigkeiten aus beiden Tabellen zurückgerechnet (Herleitung, siehe Hinweis unten)."
    >
      <div className="dsl-controls">
        <Segmented label="Bezug" options={[{ value: 'day', label: 'tally(~ smoker | day)' }, { value: 'smoker', label: 'tally(~ day | smoker)' }]} value={by} onChange={setBy} />
      </div>
      <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} 200`} role="img" aria-label={by === 'day' ? 'Anteile je Wochentag: Freitag 0,79 Raucher' : 'Anteile je Raucherstatus: Freitag 0,16 der Rauchertische'}>
        {DAYS.map((d, j) => <text key={d} x={x0 + j * cw + cw / 2} y="16" textAnchor="middle" className="dsl-t-strong">{d}</text>)}
        {['No', 'Yes'].map((s, i) => (
          <g key={s}>
            <text x="8" y={36 + i * rh + rh / 2} className="dsl-t-strong">{`smoker ${s}`}</text>
            {DAYS.map((d, j) => {
              const hl = s === 'Yes' && d === 'Fri';
              const v = share(s, j);
              return (
                <g key={d}>
                  <rect x={x0 + j * cw + 4} y={28 + i * rh + 4} width={cw - 8} height={rh - 8} rx="8" fill={hl ? 'color-mix(in srgb, var(--color-module-orange) 28%, transparent)' : 'var(--learning-sheet-bg)'} stroke={hl ? 'var(--color-module-orange)' : 'var(--learning-inset-border)'} strokeWidth={hl ? 2 : 1} />
                  <text x={x0 + j * cw + cw / 2} y={28 + i * rh + 30} textAnchor="middle" className="dsl-t-mono dsl-t-strong" style={{ fontSize: 15 }}>{de(v, 2)}</text>
                  <text x={x0 + j * cw + cw / 2} y={28 + i * rh + 48} textAnchor="middle" style={{ fontSize: 11 }}>{`${COUNTS[s][j]} / ${by === 'day' ? colTot[j] : rowTot[s]}`}</text>
                </g>
              );
            })}
          </g>
        ))}
        {by === 'day'
          ? DAYS.map((d, j) => <rect key={d} x={x0 + j * cw + 1} y="25" width={cw - 2} height={rh * 2 + 6} rx="11" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="6 4" />)
          : ['No', 'Yes'].map((s, i) => <rect key={s} x={x0 - 1} y={25 + i * rh} width={cw * 4 + 2} height={rh + 6} rx="11" fill="none" stroke="var(--color-accent)" strokeWidth="2" strokeDasharray="6 4" />)}
        <text x={x0} y="190" style={{ fontSize: 11.5 }}>{by === 'day' ? 'Spalten summieren zu 1: Anteil der Raucher an diesem Tag' : 'Zeilen summieren zu 1: Anteil der Tage an dieser Gruppe'}</text>
      </ReadingGraphic>
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* 4.3 · Varianz als Summe von Abweichungsquadraten                     */
/* ------------------------------------------------------------------ */
const DATA10 = [20, 18, 24, 40, 24, 22, 21, 23, 20, 28];

export function SquaresLab() {
  const mean = 24;
  const sq = DATA10.map((x) => (x - mean) ** 2);
  const ss = sq.reduce((a, b) => a + b, 0);
  const W = 720;
  const u = 10.5;
  const x = (v) => 30 + (v - 14) * ((W - 60) / 30);
  const order = DATA10.map((v, i) => ({ v, i })).sort((a, b) => a.v - b.v || a.i - b.i);
  return (
    <LabFigure
      title="Varianz sichtbar: Jede Abweichung wird zu einem Quadrat"
      tags={['herleitung']}
      lead="Oben die zehn Werte und ihr Mittelwert 24. Unten ist jede Abweichung als Quadrat gezeichnet – Seitenlänge = Abstand zum Mittelwert, Fläche = Abweichungsquadrat."
      summary={`Summe der Quadrate 354, geteilt durch n − 1 = 9: Varianz ≈ 39,33, sd ≈ 6,27. Allein der Wert 40 liefert 256 von 354 (${de((256 / 354) * 100, 0)} %) – große Abweichungen werden stärker gewichtet.`}
      source="Daten, 354/9 ≈ 39,33 und sd 6,27: Folien 170–171. Quadratflächen und Anteil des Werts 40: Herleitung."
    >
      <ReadingGraphic className="dsl-svg" viewBox={`0 -8 ${W} 128`} role="img" aria-label="Zehn Werte auf einer Achse mit Mittelwert 24">
        <line className="dsl-axis" x1="30" x2={W - 30} y1="70" y2="70" />
        {[15, 20, 25, 30, 35, 40, 44].map((t) => <g key={t}><line className="dsl-axis" x1={x(t)} x2={x(t)} y1="70" y2="75" /><text x={x(t)} y="90" textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 11 }}>{t}</text></g>)}
        <line x1={x(mean)} x2={x(mean)} y1="14" y2="78" stroke="var(--color-module-orange)" strokeWidth="2" />
        <text x={x(mean)} y="10" textAnchor="middle" className="dsl-t-strong" style={{ fill: 'var(--color-module-orange)' }}>x̄ = 24</text>
        {order.map(({ v, i }, k) => {
          const stack = order.slice(0, k).filter((o) => o.v === v).length;
          return <circle key={i} cx={x(v)} cy={62 - stack * 13} r="6" fill="var(--color-text-primary)" opacity="0.8" />;
        })}
        <text x="30" y="112" style={{ fontSize: 11 }}>Werte: 20; 18; 24; 40; 24; 22; 21; 23; 20; 28</text>
      </ReadingGraphic>
      <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'flex-end', gap: 'var(--space-3)', marginTop: 'var(--space-3)' }}>
        {DATA10.map((v, i) => {
          const d = v - mean;
          const side = Math.max(Math.abs(d) * u, 2);
          return (
            <div key={i} style={{ display: 'grid', justifyItems: 'center', gap: 4 }}>
              <div style={{ width: side, height: side, borderRadius: 3, background: d === 0 ? 'var(--color-text-muted)' : 'color-mix(in srgb, var(--color-module-orange) 45%, transparent)', border: '1px solid var(--color-module-orange)' }} />
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--color-text-secondary)' }}>{`${v}−24`}</span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 12, fontWeight: 700 }}>{`${d < 0 ? '(' : ''}${d}${d < 0 ? ')' : ''}² = ${d * d}`}</span>
            </div>
          );
        })}
      </div>
      <Steps steps={[
        { label: 'Quadrate addieren', expr: `16+36+0+256+0+4+9+1+16+16=${ss}` },
        { label: 'Durch n − 1 teilen', expr: `s^2=\\frac{${ss}}{10-1}\\approx39{,}33` },
        { label: 'Wurzel ziehen – zurück in die Einheit der Daten', expr: 'sd=\\sqrt{39{,}33}\\approx6{,}27' },
      ]} />
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* 4.4 · Kovarianz über Quadranten · Anscombe                          */
/* ------------------------------------------------------------------ */
const ANS = {
  1: [[10, 8.04], [8, 6.95], [13, 7.58], [9, 8.81], [11, 8.33], [14, 9.96], [6, 7.24], [4, 4.26], [12, 10.84], [7, 4.82], [5, 5.68]],
  2: [[10, 9.14], [8, 8.14], [13, 8.74], [9, 8.77], [11, 9.26], [14, 8.10], [6, 6.13], [4, 3.10], [12, 9.13], [7, 7.26], [5, 4.74]],
  3: [[10, 7.46], [8, 6.77], [13, 12.74], [9, 7.11], [11, 7.81], [14, 8.84], [6, 6.08], [4, 5.39], [12, 8.15], [7, 6.42], [5, 5.73]],
  4: [[8, 6.58], [8, 5.76], [8, 7.71], [8, 8.84], [8, 8.47], [8, 7.04], [8, 5.25], [19, 12.50], [8, 5.56], [8, 7.91], [8, 6.89]],
};

export function CovarianceQuadrants() {
  const [k, setK] = useState(1);
  const pts = ANS[k];
  const st = useMemo(() => {
    const n = pts.length;
    const mx = pts.reduce((s, p) => s + p[0], 0) / n;
    const my = pts.reduce((s, p) => s + p[1], 0) / n;
    const prods = pts.map(([a, b]) => (a - mx) * (b - my));
    const sxy = prods.reduce((s, v) => s + v, 0) / (n - 1);
    const sx = Math.sqrt(pts.reduce((s, p) => s + (p[0] - mx) ** 2, 0) / (n - 1));
    const sy = Math.sqrt(pts.reduce((s, p) => s + (p[1] - my) ** 2, 0) / (n - 1));
    const pos = prods.filter((v) => v > 0).reduce((s, v) => s + v, 0);
    const neg = prods.filter((v) => v < 0).reduce((s, v) => s + v, 0);
    return { mx, my, prods, sxy, sx, sy, r: sxy / (sx * sy), pos, neg };
  }, [pts]);
  const W = 520;
  const H = 360;
  const X = (v) => 46 + ((v - 3) / 17) * (W - 66);
  const Y = (v) => H - 40 - ((v - 2) / 12) * (H - 60);
  return (
    <LabFigure
      title="Kovarianz in Quadranten: Welche Punkte ziehen r nach oben?"
      tags={['herleitung', 'interaktiv']}
      lead="Das Mittelwertkreuz teilt die Ebene in vier Felder. Punkte rechts oben und links unten liefern positive Produkte (x − x̄)(y − ȳ), die anderen negative. Die Kovarianz ist deren Summe geteilt durch n − 1."
      summary="Alle vier Anscombe-Datensätze ergeben r ≈ 0,82 – mit völlig verschiedenen Mustern. In Datensatz 4 erzeugt ein einziger Punkt fast die gesamte positive Summe."
      source="Daten: R-Datensatz anscombe, Folie 203; Formeln Folien 199–200. Produkte, Kovarianz und r: Herleitung."
    >
      <div className="dsl-controls">
        <Segmented label="Datensatz" options={[1, 2, 3, 4].map((v) => ({ value: v, label: String(v) }))} value={k} onChange={setK} />
      </div>
      <div style={{ display: 'grid', gap: 'var(--space-4)', gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))', alignItems: 'start' }}>
        <ReadingGraphic className="dsl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`Streudiagramm Anscombe ${k} mit Mittelwertkreuz, r = ${de(st.r, 3)}`}>
          <rect x={X(st.mx)} y={Y(14)} width={X(20) - X(st.mx)} height={Y(st.my) - Y(14)} fill="var(--learning-success-surface)" />
          <rect x={X(3)} y={Y(st.my)} width={X(st.mx) - X(3)} height={Y(2) - Y(st.my)} fill="var(--learning-success-surface)" />
          <rect x={X(3)} y={Y(14)} width={X(st.mx) - X(3)} height={Y(st.my) - Y(14)} fill="var(--learning-warning-surface)" />
          <rect x={X(st.mx)} y={Y(st.my)} width={X(20) - X(st.mx)} height={Y(2) - Y(st.my)} fill="var(--learning-warning-surface)" />
          <line className="dsl-axis" x1={X(3)} x2={X(20)} y1={Y(2)} y2={Y(2)} />
          <line className="dsl-axis" x1={X(3)} x2={X(3)} y1={Y(2)} y2={Y(14)} />
          {[4, 8, 12, 16, 20].map((t) => <text key={t} x={X(t)} y={H - 22} textAnchor="middle" className="dsl-t-mono" style={{ fontSize: 11 }}>{t}</text>)}
          {[4, 8, 12].map((t) => <text key={t} x={X(3) - 8} y={Y(t) + 4} textAnchor="end" className="dsl-t-mono" style={{ fontSize: 11 }}>{t}</text>)}
          <line x1={X(st.mx)} x2={X(st.mx)} y1={Y(2)} y2={Y(14)} stroke="var(--color-module-orange)" strokeDasharray="5 4" strokeWidth="1.5" />
          <line x1={X(3)} x2={X(20)} y1={Y(st.my)} y2={Y(st.my)} stroke="var(--color-module-orange)" strokeDasharray="5 4" strokeWidth="1.5" />
          <text x={X(st.mx) + 5} y={Y(14) + 12} style={{ fontSize: 11, fill: 'var(--color-module-orange)', fontWeight: 600 }}>x̄ = 9</text>
          <text x={X(20) - 4} y={Y(st.my) - 6} textAnchor="end" style={{ fontSize: 11, fill: 'var(--color-module-orange)', fontWeight: 600 }}>ȳ = 7,5</text>
          <text x={X(19.6)} y={Y(13.4)} textAnchor="end" className="dsl-t-strong" style={{ fill: 'var(--learning-success-text)' }}>+</text>
          <text x={X(3.6)} y={Y(2.6)} className="dsl-t-strong" style={{ fill: 'var(--learning-success-text)' }}>+</text>
          <text x={X(3.6)} y={Y(13.4)} className="dsl-t-strong" style={{ fill: 'var(--learning-warning-text)' }}>−</text>
          <text x={X(19.6)} y={Y(2.6)} textAnchor="end" className="dsl-t-strong" style={{ fill: 'var(--learning-warning-text)' }}>−</text>
          {pts.map(([a, b], i) => {
            const p = st.prods[i];
            const r = 4 + Math.sqrt(Math.abs(p)) * 2.2;
            return <circle key={i} cx={X(a)} cy={Y(b)} r={r} fill={p >= 0 ? 'var(--color-success)' : 'var(--color-warning)'} opacity="0.55" stroke="var(--color-text-primary)" strokeWidth="1" />;
          })}
          <text x={X(20)} y={H - 4} textAnchor="end" style={{ fontSize: 11 }}>{`x${k}`}</text>
          <text x="6" y="14" style={{ fontSize: 11 }}>{`y${k}`}</text>
        </ReadingGraphic>
        <div>
          <p style={{ margin: '0 0 var(--space-3)', fontSize: 'var(--font-size-sm)', color: 'var(--color-text-secondary)' }}>Kreisfläche ∝ |Produkt|. Summe der Produkte nach Vorzeichen:</p>
          <ReadingGraphic className="dsl-svg" viewBox="0 0 300 92" role="img" aria-label={`Positive Produkte ${de(st.pos, 2)}, negative Produkte ${de(st.neg, 2)}`}>
            <text x="10" y="11" className="dsl-t-small">Produkte &gt; 0 (rechts oben, links unten)</text>
            <rect x="10" y="16" width={Math.max(2, (st.pos / 70) * 240)} height="20" rx="4" fill="var(--color-success)" opacity="0.7" />
            <text x={16 + Math.max(2, (st.pos / 70) * 240)} y="31" className="dsl-t-mono dsl-t-strong">{`+${de(st.pos, 2)}`}</text>
            <text x="10" y="59" className="dsl-t-small">Produkte &lt; 0 (links oben, rechts unten)</text>
            <rect x="10" y="64" width={Math.max(2, (-st.neg / 70) * 240)} height="20" rx="4" fill="var(--color-warning)" opacity="0.7" />
            <text x={16 + Math.max(2, (-st.neg / 70) * 240)} y="79" className="dsl-t-mono dsl-t-strong">{st.neg < 0 ? de(st.neg, 2) : '0,00 (kein Punkt)'}</text>
          </ReadingGraphic>
          <Readout items={[
            { label: 'Kovarianz s_xy', value: de(st.sxy, 3) },
            { label: 'sd_x · sd_y', value: `${de(st.sx, 2)} · ${de(st.sy, 2)}` },
            { label: 'r = s_xy / (sd_x · sd_y)', value: de(st.r, 3), decision: true },
          ]} />
        </div>
      </div>
    </LabFigure>
  );
}

/* ------------------------------------------------------------------ */
/* 4.5 · Werkzeugfinder                                                 */
/* ------------------------------------------------------------------ */
const TOOLS = [
  { g: 'Säulen- / Balkendiagramm', z: 'Häufigkeit von Merkmalsausprägungen', s: 'nominal, ordinal, metrisch diskret', b: 'gf_bar(), gf_barh()', q: ['kat1'] },
  { g: 'Histogramm', z: 'Häufigkeit von gruppierten Merkmalsausprägungen', s: 'metrisch', b: 'gf_histogram()', q: ['met1'] },
  { g: 'Boxplot', z: 'Median, oberes und unteres Quartil, Minimum und Maximum, Ausreißer', s: 'metrisch', b: 'gf_boxplot()', q: ['met1', 'metgrp'] },
  { g: 'Violinplot', z: 'Dichtefunktion der Verteilung', s: 'metrisch', b: 'gf_violin()', q: ['met1', 'metgrp'] },
  { g: 'Streudiagramm / Scatterplot', z: 'Merkmalsausprägungen zweier i. d. R. metrischer Merkmale als Punkte', s: 'zwei metrische (sonst ggf. jitter)', b: 'gf_point()', q: ['met2'] },
  { g: 'Mosaikplot', z: 'Merkmalsausprägungen zweier nominaler Merkmale', s: 'zwei nominale', b: 'mosaicplot()', q: ['kat2'] },
  { g: 'Liniendiagramm', z: 'Verlauf der Merkmalsausprägung eines Merkmals', s: 'metrisch (z. B. Zeitreihe)', b: 'gf_line()', q: ['zeit'] },
];
const QUESTIONS = [
  { value: 'kat1', label: 'Eine kategoriale Variable' },
  { value: 'met1', label: 'Eine metrische Variable' },
  { value: 'metgrp', label: 'Metrisch nach Gruppen' },
  { value: 'met2', label: 'Zwei metrische' },
  { value: 'kat2', label: 'Zwei nominale' },
  { value: 'zeit', label: 'Verlauf über die Zeit' },
];

export function ToolFinder() {
  const [q, setQ] = useState('met1');
  return (
    <LabFigure
      title="Werkzeugfinder: Von der Datensituation zur Grafik"
      tags={['quelle', 'interaktiv']}
      lead="Wähle die Situation. Hervorgehoben werden die passenden Verfahren aus der Übersicht von Folie 228 – die übrigen bleiben zum Vergleich sichtbar."
      summary="Skalenniveau und Zahl der Variablen bestimmen die Grafik; der mosaic-Befehl folgt immer dem Muster goal(y ~ x | z, data = …)."
      source="Folie 228 · Kapitel 4.5. Die Zuordnung „metrisch nach Gruppen“ zu Boxplot und Violinplot folgt der Verwendung in Kapitel 4.3 (Boxplot nach Geschlecht)."
    >
      <div className="dsl-controls">
        <Segmented label="Situation" options={QUESTIONS} value={q} onChange={setQ} />
      </div>
      <div style={{ display: 'grid', gap: 'var(--space-2)', gridTemplateColumns: 'repeat(auto-fit, minmax(14rem, 1fr))' }}>
        {TOOLS.map((t) => {
          const on = t.q.includes(q);
          return (
            <div key={t.g} style={{ padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', background: on ? 'color-mix(in srgb, var(--color-module-orange) 12%, var(--learning-sheet-bg))' : 'var(--learning-sheet-bg)', border: `1px solid ${on ? 'var(--color-module-orange)' : 'var(--learning-inset-border)'}`, opacity: on ? 1 : 0.62, transition: 'opacity var(--transition-base), border-color var(--transition-base)' }}>
              <div style={{ fontWeight: 650, fontSize: 'var(--font-size-sm)' }}>{t.g}</div>
              <div style={{ fontSize: 'var(--font-size-xs)', color: 'var(--color-text-secondary)', margin: '0.2rem 0 0.4rem', lineHeight: 1.4 }}>{t.z} · <i>{t.s}</i></div>
              <code style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--color-text-primary)' }}>{t.b}</code>
            </div>
          );
        })}
      </div>
    </LabFigure>
  );
}
