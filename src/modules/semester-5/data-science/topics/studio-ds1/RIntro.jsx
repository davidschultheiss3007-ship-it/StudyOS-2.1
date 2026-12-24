// Kapitel 3: Auto- und Küchenbild, mosaic-Formel, Analyseschritte, dplyr-Verben.
import './studio.css';

/** Folie 71: Statistik ist das Auto, R der Motor, RStudio das Cockpit. */
export function StatsCar() {
  return (
    <svg className="v2-ds1-car" viewBox="0 0 320 178" role="img" aria-label="Auto als Bild: Motor R vorn, Cockpit RStudio in der Mitte, Zusatzausstattung mosaic hinten. Es fährt von der Forschungsfrage zur vorläufigen Antwort.">
      <path d="M20 122V92Q22 82 38 80L76 76L108 42Q114 36 124 36H190Q200 36 206 42L238 74L286 82Q300 85 300 98V122Z" fill="var(--v2-tray)" stroke="var(--v2-ink)" strokeWidth="2.5" />
      <path d="M118 48H150V76H92Z M158 48H190L218 76H158Z" fill="var(--v2-paper)" stroke="var(--v2-ink)" strokeWidth="1.5" />
      <rect x="236" y="88" width="50" height="24" rx="4" fill="var(--v2-b)" />
      <path d="M194 62L184 82" stroke="var(--v2-a)" strokeWidth="5" strokeLinecap="round" /><circle cx="194" cy="66" r="9" fill="none" stroke="var(--v2-a)" strokeWidth="4" />
      <rect x="34" y="88" width="50" height="24" rx="4" fill="var(--color-module-teal)" />
      {[74, 246].map(x => <g key={x}><circle cx={x} cy="124" r="18" fill="var(--v2-ink)" /><circle cx={x} cy="124" r="7" fill="var(--v2-paper)" /></g>)}
      <path d="M262 88V26M190 54V18M58 88V52" stroke="var(--v2-ink)" />
      <text x="262" y="20" textAnchor="middle" style={{ fontWeight: 650 }}>R: Motor</text>
      <text x="190" y="12" textAnchor="middle" style={{ fontWeight: 650 }}>RStudio: Cockpit</text>
      <text x="4" y="34" style={{ fontWeight: 650 }}>mosaic:</text><text x="4" y="48">Zusatzausstattung</text>
      <path d="M4 144H316" stroke="var(--v2-ink)" strokeWidth="2" /><path d="M308 139L316 144L308 149" fill="none" stroke="var(--v2-ink)" strokeWidth="2" />
      <text x="4" y="164">Forschungsfrage</text><text x="316" y="164" textAnchor="end">vorläufige Antwort</text>
    </svg>
  );
}

/** Ein Installationszeitpunkt, viele Sitzungen. */
export function PackageTimeline() {
  return (
    <figure className="v2-ds1-sessions" aria-label="install.packages wird einmal ausgeführt, library in jeder Sitzung">
      <div className="v2-ds1-sessions-once"><h5>Einmal installieren</h5><code>install.packages("mosaic", dependencies = TRUE)</code></div>
      {['Heute', 'Nächste Sitzung', 'Übernächste Sitzung'].map(s => (
        <div key={s}><h5>{s}: laden</h5><code>library(mosaic)</code></div>
      ))}
    </figure>
  );
}

/** Formelteile in der Farbe ihrer Rolle in der Grafik. */
export function FormulaToPlot() {
  const panels = [
    { name: 'z = Stufe 1', pts: [[24, 92], [40, 80], [52, 84], [68, 66], [82, 60], [98, 44]] },
    { name: 'z = Stufe 2', pts: [[24, 66], [38, 70], [54, 58], [70, 62], [84, 52], [100, 56]] },
  ];
  return (
    <figure className="v2-ds1-formula">
      <div className="v2-ds1-formula-line">
        <div><p>1. Was soll der Computer für mich tun?</p><code><b className="v2-ds1-f-do">analysiere</b></code><small>der Befehl</small></div>
        <div><p>2. Was muss der Computer dafür wissen?</p><code>(<b className="v2-ds1-f-y">y</b> ~ <b className="v2-ds1-f-x">x</b> | <b className="v2-ds1-f-z">z</b>, data = <b>meine_daten</b>)</code><small>Formel und Daten</small></div>
      </div>
      <div className="v2-ds1-formula-map">
        <svg viewBox="0 0 300 150" role="img" aria-label="Zwei Teilgrafiken, eine je Stufe von z, mit gemeinsamer y-Achse und x-Achse">
          <text x="8" y="66" style={{ fontSize: 20, fontWeight: 700, fill: 'var(--v2-b-ink)' }}>y</text>
          {panels.map((p, i) => <g key={p.name} transform={`translate(${30 + i * 136} 0)`}>
            <rect x="8" y="2" width="118" height="20" fill="var(--v2-z-wash)" /><text x="67" y="16" textAnchor="middle" style={{ fontWeight: 650 }}>{p.name}</text>
            <path d="M8 28V110" stroke="var(--v2-b)" strokeWidth="3" /><path d="M8 110H126" stroke="var(--v2-a)" strokeWidth="3" />
            {p.pts.map(([x, y]) => <circle key={x} cx={x + 6} cy={y} r="4" fill="var(--v2-ink)" />)}
            <text x="67" y="134" textAnchor="middle" style={{ fontSize: 20, fontWeight: 700, fill: 'var(--v2-a-ink)' }}>x</text>
          </g>)}
        </svg>
        <dl>
          <div><dt className="v2-ds1-f-y">y</dt><dd><b>y-Achse</b>, abhängige Variable</dd></div>
          <div><dt>~</dt><dd>wird modelliert von (oder hängt ab von)</dd></div>
          <div><dt className="v2-ds1-f-x">x</dt><dd><b>x-Achse</b>, unabhängige Variable</dd></div>
          <div><dt>|</dt><dd>gruppiert nach den Stufen von</dd></div>
          <div><dt className="v2-ds1-f-z">z</dt><dd><b>Gruppierung</b>, Bedingungsvariable</dd></div>
        </dl>
      </div>
    </figure>
  );
}

/** Folie 79: Ablauf mit Schleife im Block Understand. */
export function AnalysisMap() {
  return (
    <figure className="v2-ds1-map" aria-label="Import, dann Tidy, dann Understand mit der Schleife Transform, Visualize, Model und zurück zu Transform, danach Communicate">
      <span>Import</span><i aria-hidden="true" /><span>Tidy</span><i aria-hidden="true" />
      <div className="v2-ds1-map-loop">
        <b>Understand</b>
        <div><span>Transform</span><i aria-hidden="true" /><span>Visualize</span><i aria-hidden="true" /><span>Model</span></div>
        <em aria-hidden="true" />
      </div>
      <i aria-hidden="true" /><span>Communicate</span>
    </figure>
  );
}

/** Wirkung eines dplyr-Verbs auf Zeilen und Spalten. */
const CELLS = Array.from({ length: 15 }, (_, i) => [i % 3, Math.floor(i / 3)]);
export function VerbGlyph({ verb }) {
  const on = { filter: (c, r) => r === 1 || r === 3, select: c => c !== 1, arrange: () => false, mutate: c => c === 3 };
  const w = [14, 30, 9, 38, 22];
  const sorted = [...w].sort((a, b) => a - b);
  const label = { filter: 'Zwei von fünf Zeilen bleiben', select: 'Zwei von drei Spalten bleiben', arrange: 'Zeilen ungeordnet, danach aufsteigend sortiert', mutate: 'Eine vierte Spalte kommt hinzu' }[verb];
  return (
    <svg className="v2-ds1-verb-glyph" viewBox="0 0 108 72" role="img" aria-label={label}>
      {verb === 'arrange'
        ? <>{w.map((v, i) => <rect key={i} x="4" y={3 + i * 14} width={v} height="10" fill="var(--color-text-muted)" opacity="0.5" />)}<path d="M50 36H60M56 32L60 36L56 40" fill="none" stroke="var(--v2-ink)" strokeWidth="1.5" />{sorted.map((v, i) => <rect key={i} x="66" y={3 + i * 14} width={v} height="10" fill="var(--v2-b)" />)}</>
        : [...CELLS, ...(verb === 'mutate' ? [0, 1, 2, 3, 4].map(r => [3, r]) : [])].map(([c, r]) => <rect key={`${c}-${r}`} x={2 + c * 26} y={3 + r * 14} width="23" height="10" fill={on[verb](c, r) ? 'var(--v2-b)' : 'var(--color-text-muted)'} opacity={on[verb](c, r) ? 1 : 0.28} />)}
    </svg>
  );
}

/** Tabellenausschnitt aus der RStudio-Ansicht. mark = Index der betonten Spalte. */
export function View({ cols, rows, mark, label, more }) {
  const numeric = i => rows.every(r => /^[\d.]+$/.test(r[i]));
  return (
    <div className="v2-ds1-view">
      <table aria-label={label}>
        <thead><tr>{cols.map((c, i) => <th key={c || i} scope="col" className={`${numeric(i) ? 'v2-ds1-num' : ''}${mark === i ? ' v2-ds1-view-new' : ''}`}>{c || <span className="v2-ds1-sr">Zeile</span>}</th>)}</tr></thead>
        <tbody>{rows.map(r => <tr key={r.join()}>{r.map((v, i) => <td key={i} className={`${numeric(i) ? 'v2-ds1-num' : ''}${mark === i ? ' v2-ds1-view-new' : ''}`}>{v}</td>)}</tr>)}</tbody>
      </table>
      {more && <p>{more}</p>}
    </div>
  );
}

/** Folie 96: jede Zeile der Strukturausgabe neben ihrer Bedeutung. */
export function StrReader() {
  const lines = [
    ["'data.frame':  411 obs. of  3 variables:", <><b>Datensatz (data.frame)</b>: mehrere Variablen (Spalten) mit gleicher Anzahl Beobachtungen (Zeilen).</>],
    [' $ country: chr  "Russia" "Russia" "Russia" "Russia" ...', <><b>Zeichenketten und Faktoren</b> (character, factor). Faktoren sind Zeichenketten, die eine definierte Menge an Werten (Ausprägungen, levels) annehmen können.</>],
    [' $ year   : int  1985 1986 1987 1988 1989 1990 1990 1990 1990 1991 ...', <><b>Ganze Zahlen</b>: integer.</>],
    [' $ alcohol: num  13.3 10.8 11 11.6 12 ...', <><b>Gleitkommazahlen</b>: numeric bzw. double.</>],
  ];
  return <dl className="v2-ds1-str">{lines.map(([code, text]) => <div key={code}><dt><code>{code}</code></dt><dd>{text}</dd></div>)}</dl>;
}

const SIGNS = [
  ['a ≠ A', 'Unterscheidet zwischen Groß- und Kleinbuchstaben', 'mosaic ≠ Mosaic'],
  ['.', 'Dezimaltrennzeichen', '. (Punkt)'],
  ['NA', 'Fehlende Werte', 'NA'],
  ['#', 'Kommentar einleiten', '#'],
  ['<-', 'Ergebniszuweisung', '<-'],
  ['%>%', 'Ergebnisse übergeben (Pipe-Operator, Paket dplyr, wird von mosaic geladen)', '%>%'],
  ['?', 'Hilfe zu einer Funktion, z. B. gf_bar', '?gf_bar'],
];
export function SignTable() {
  return <dl className="v2-ds1-signs">{SIGNS.map(([sign, rule, example]) => <div key={sign}><dt>{sign}</dt><dd>{rule}{example !== sign && <code>{example}</code>}</dd></div>)}</dl>;
}
