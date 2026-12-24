// Kapitel 2: Messen, Skalen, Variation, Kovariable, Stichprobe, Forschungsprozess.
import { de } from './tips.js';
import './studio.css';

/** Manifest: direkter Weg zum Wert. Latent: Umweg über die Operationalisierung. */
export function MeasurePaths() {
  return (
    <figure className="v2-ds1-paths">
      <div className="v2-ds1-path">
        <div><h5>Manifeste Variablen</h5><p>können direkt gemessen werden. Beispiel: <b>Größe</b></p></div>
        <span className="v2-ds1-path-line" aria-hidden="true" />
        <p className="v2-ds1-path-value">Wert</p>
      </div>
      <div className="v2-ds1-path">
        <div><h5>Latente Variablen</h5><p>können nicht direkt gemessen werden. Beispiel: <b>Intelligenz</b></p></div>
        <div className="v2-ds1-path-detour"><b>Operationalisieren</b><span>genau definieren und Messkriterien festlegen</span></div>
        <p className="v2-ds1-path-value">Wert</p>
      </div>
    </figure>
  );
}

/** Dieselben zwei Tage auf zwei Skalen: das Verhältnis der Zahlen ändert sich. */
export function TemperatureRatio() {
  const scales = [
    { unit: '°C', rows: [['1.7.', 30], ['15.4.', 15]], max: 90, ratio: '30 ist das Doppelte von 15.' },
    { unit: '°F', rows: [['1.7.', 86], ['15.4.', 59]], max: 90, ratio: '86 ist keine Verdoppelung von 59.' },
  ];
  return (
    <figure className="v2-ds1-temp">
      {scales.map(s => (
        <div key={s.unit}>
          {s.rows.map(([day, v]) => (
            <div className="v2-ds1-temp-row" key={day}>
              <span>{day}</span>
              <div><i style={{ width: `${(v / s.max) * 78}%` }} /><b>{v} {s.unit}</b></div>
            </div>
          ))}
          <p>{s.ratio}</p>
        </div>
      ))}
      <figcaption>Dieselben beiden Tage in München auf zwei Skalen</figcaption>
    </figure>
  );
}

const SPREAD = [[-34, -20], [22, -38], [40, 8], [-12, 34], [-44, 14], [8, -14], [28, 32], [-18, -44]];
const BIASED = [[28, -26], [34, -20], [24, -18], [32, -30], [38, -26], [30, -14], [22, -28], [36, -34]];

/** Folie 30: weit um die Mitte gestreut oder eng neben der Mitte. */
export function Target({ biased = false }) {
  return (
    <svg className="v2-ds1-target" viewBox="-66 -66 132 132" role="img" aria-label={biased ? 'Zielscheibe: Treffer eng beieinander, aber neben der Mitte' : 'Zielscheibe: Treffer streuen weit um die Mitte'}>
      {[60, 42, 24].map(r => <circle key={r} r={r} fill={r === 42 ? 'var(--v2-paper)' : 'var(--v2-tray)'} stroke="var(--v2-line)" />)}
      <path d="M-7 0H7M0 -7V7" stroke="var(--v2-ink)" strokeWidth="1.5" />
      {(biased ? BIASED : SPREAD).map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="3.8" fill={biased ? 'var(--v2-b)' : 'var(--v2-a)'} />)}
    </svg>
  );
}

/** Folie 35 als Weg von oben nach unten: jedes Nein endet bei einem Skalenniveau. */
export function ScaleDecision() {
  const levels = [
    { q: 'Gibt es eine natürliche Ordnung bzw. Reihenfolge?', name: 'Nominalskala', gain: 'unterscheiden', text: 'Merkmalsausprägungen können unterschieden werden, bspw. Geschlecht oder Farben.' },
    { q: 'Hat die Differenz 1 immer dieselbe Bedeutung?', name: 'Ordinalskala', gain: 'ordnen', text: 'Merkmalsausprägungen können unterschieden und in eine Reihenfolge gebracht werden, bspw. Bildungsabschlüsse oder olympische Medaillen. Die Abstände zwischen den Werten können nicht direkt verglichen oder interpretiert werden.' },
    { q: 'Gibt es einen natürlichen Nullpunkt, lassen sich Verhältnisse interpretieren?', name: 'Intervallskala', gain: 'Abstände vergleichen', text: 'Nullpunkt gesetzt, bspw. Zeitrechnung (Jahr 0).' },
    { name: 'Verhältnisskala', gain: 'Verhältnisse bilden', text: '(Absoluter) Nullpunkt gegeben, bspw. Gewicht.' },
  ];
  const step = (level, i) => (
    <li key={level.name} className={level.q ? undefined : 'v2-ds1-decide-last'}>
      <div className="v2-ds1-decide-q">{level.q && <p>{level.q}</p>}</div>
      <span className="v2-ds1-decide-no">{level.q ? 'nein' : 'ja'}</span>
      <div className="v2-ds1-decide-result">
        <h5>{level.name}</h5>
        <p>{level.text}</p>
        <small>Neu möglich: <b>{level.gain}</b></small>
      </div>
      {i < 3 && <span className="v2-ds1-decide-yes">ja</span>}
    </li>
  );
  return (
    <figure className="v2-ds1-decide">
      <div className="v2-ds1-decide-zone">
        <div className="v2-ds1-decide-zonehead"><h4>Kategoriale Skala · qualitativ</h4><p>Nominal- und Ordinalskalen = diskret, kategorial, qualitativ</p></div>
        <ol>{levels.slice(0, 2).map(step)}</ol>
      </div>
      <div className="v2-ds1-decide-zone v2-ds1-decide-zone--metric">
        <div className="v2-ds1-decide-zonehead"><h4>Numerische / metrische Skala · quantitativ, kardinal</h4><p>Ausprägungen können unterschieden und geordnet werden, <b>die Abstände sind vergleichbar</b>. Intervall- und Verhältnisskalen = diskret, stetig, metrisch, quantitativ</p></div>
        <ol>{levels.slice(2).map((l, i) => step(l, i + 2))}</ol>
      </div>
    </figure>
  );
}

export function DiscreteContinuous() {
  return (
    <div className="v2-ds1-split">
      <figure>
        <svg className="v2-ds1-numberline" viewBox="0 0 300 40" role="img" aria-label="Durchgehende Zahlengerade: beliebige Zwischenwerte"><line x1="6" x2="294" y1="14" y2="14" stroke="var(--v2-a)" strokeWidth="8" /><text x="6" y="37">160 cm</text><text x="294" y="37" textAnchor="end">180 cm</text></svg>
        <p><b>Stetig:</b> Beliebige Zwischenwerte im Intervall sind möglich. Beispiel: Größe.</p>
      </figure>
      <figure>
        <svg className="v2-ds1-numberline" viewBox="0 0 300 40" role="img" aria-label="Einzelne Punkte bei 0, 1, 2, 3 und 4">{[0, 1, 2, 3, 4].map(i => <g key={i}><circle cx={10 + i * 70} cy="14" r="6" fill="var(--v2-b)" /><text x={10 + i * 70} y="37" textAnchor="middle">{i}</text></g>)}</svg>
        <p><b>Diskret:</b> Höchstens abzählbar viele Werte sind möglich. Beispiel: Anzahl Kinder.</p>
      </figure>
    </div>
  );
}

const PEOPLE = [['Adalbert', 'M', 180], ['Gabi', 'W', 170], ['Max', 'M', 162], ['Susi', 'W', 174]];

/** Datensatz mit herausgehobener Zeile, Spalte und (optional) Zelle. */
export function DatasetAnatomy({ row, column, cell, caption }) {
  return (
    <figure className="v2-ds1-data">
      <p className="v2-ds1-data-col">{column}</p>
      <table>
        <thead><tr><th scope="col">Name</th><th scope="col">Geschlecht</th><th scope="col" className="v2-ds1-data-c">Größe</th></tr></thead>
        <tbody>{PEOPLE.map(([name, sex, height], i) => (
          <tr key={name} className={i === 2 ? 'v2-ds1-data-r' : undefined}><th scope="row">{name}</th><td>{sex}</td><td className="v2-ds1-data-c">{height}</td></tr>
        ))}</tbody>
      </table>
      <p className="v2-ds1-data-row">{row}</p>
      {cell && <p className="v2-ds1-data-cell">{cell}</p>}
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Daten = Modell + Rest an den vier Größen des Datensatzes. */
export function ModelPlusRest() {
  const mean = 171.5;
  const x = v => 12 + (v - 160) * 12.8;
  return (
    <figure className="v2-ds1-rest">
      <p className="v2-ds1-rest-eq" aria-label="Daten = Modell + Rest"><b>Daten</b> = <b className="v2-ds1-a">Modell</b> + <b className="v2-ds1-b">Rest</b></p>
      <svg viewBox="0 0 300 176" role="img" aria-label="Vier Größen als Mittelwert 171,5 plus Abweichung: Adalbert plus 8,5, Gabi minus 1,5, Max minus 9,5, Susi plus 2,5">
        <line x1={x(mean)} x2={x(mean)} y1="20" y2="164" stroke="var(--v2-a)" strokeWidth="2.5" />
        <text x={x(mean)} y="12" textAnchor="middle" style={{ fill: 'var(--v2-a-ink)', fontWeight: 650 }}>Mittelwert 171,5</text>
        {PEOPLE.map(([name, , h], i) => {
          const y = 48 + i * 34; const right = h > mean;
          return <g key={name}>
            <line x1={x(mean)} x2={x(h)} y1={y} y2={y} stroke="var(--v2-b)" strokeWidth="4" />
            <circle cx={x(h)} cy={y} r="5.5" fill="var(--v2-ink)" />
            <text x={right ? x(mean) - 9 : x(mean) + 9} y={y + 4} textAnchor={right ? 'end' : 'start'}>{`${name}: ${h} = 171,5 ${right ? '+' : '−'} ${de(Math.abs(h - mean), 1)}`}</text>
          </g>;
        })}
      </svg>
      <figcaption>Eigene Rechnung mit dem Datensatz oben; als einfachstes Modell dient der Mittelwert.</figcaption>
    </figure>
  );
}

/** Rollen: x erklärt y, z wirkt auf y oder auf den Zusammenhang. */
export function VariableRoles() {
  return (
    <div className="v2-ds1-roles">
      <div className="v2-ds1-roles-x"><span className="v2-ds1-roles-sym">x</span><h5>Unabhängige Variable (UV)</h5><p><b>Exogen, erklärend.</b> Ihr Wert hängt von keiner anderen Variable ab.</p></div>
      <span className="v2-ds1-roles-link" aria-hidden="true" />
      <div className="v2-ds1-roles-y"><span className="v2-ds1-roles-sym">y</span><h5>Abhängige Variable (AV)</h5><p><b>Endogen, erklärt.</b> Ihr Wert hängt von der / den unabhängigen Variable(n) ab.</p></div>
      <div className="v2-ds1-roles-z"><span className="v2-ds1-roles-sym">z</span><div><h5>Kovariable / Störvariable</h5><p>Wirkt ebenfalls auf die abhängige Variable ein und / oder <b>beeinflusst den Zusammenhang</b> zwischen unabhängiger und abhängiger Variable.</p></div></div>
    </div>
  );
}

export function FunctionOrModel() {
  const cloud = [[30, 84], [30, 70], [62, 74], [62, 58], [62, 66], [94, 60], [94, 44], [126, 52], [126, 40], [126, 30], [158, 36], [158, 20], [158, 28]];
  const line = v => 86 - (v - 20) * 0.4;
  return (
    <div className="v2-ds1-split">
      <figure className="v2-ds1-fnplot">
        <svg viewBox="0 0 190 104" role="img" aria-label="Funktion: zu jedem x gehört genau ein Punkt"><path d="M12 6V94H184" fill="none" stroke="var(--learning-axis-line)" /><line x1="20" x2="176" y1={line(20)} y2={line(176)} stroke="var(--v2-a)" strokeWidth="2.5" /><line x1="94" x2="94" y1="94" y2={line(94)} stroke="var(--v2-ink)" strokeDasharray="3 3" /><circle cx="94" cy={line(94)} r="5" fill="var(--v2-a)" /></svg>
        <div><h5>In der Mathematik: y = f(x)</h5><p>Für ein x genau ein y.</p></div>
      </figure>
      <figure className="v2-ds1-fnplot">
        <svg viewBox="0 0 190 104" role="img" aria-label="Statistisches Modell: zu einem x gibt es mehrere y-Werte"><path d="M12 6V94H184" fill="none" stroke="var(--learning-axis-line)" /><line x1="20" x2="176" y1={line(20)} y2={line(176)} stroke="var(--v2-a)" strokeWidth="2" strokeDasharray="6 4" />{cloud.map(([a, b]) => <circle key={`${a}-${b}`} cx={a} cy={b} r="4" fill="var(--v2-b)" />)}</svg>
        <div><h5>In der Statistik / in R: y ~ x</h5><p>Für ein x sind mehrere y möglich. x wird zur Modellierung von y verwendet.</p></div>
      </figure>
    </div>
  );
}

const SPURIOUS = [
  ['44', 'US-Ausgaben für Wissenschaft, Raumfahrt und Technologie', 'Suizide durch Erhängen, Strangulation und Ersticken', '1999–2009', 0.998],
  ['48', 'Scheidungsrate in Maine', 'Pro-Kopf-Verbrauch von Margarine', '2000–2009', 0.993],
  ['45', 'US-Rohölimporte aus Norwegen', 'Autofahrer, die bei Kollisionen mit Zügen starben', '1999–2009', 0.955],
  ['46', 'Buchstaben im Siegerwort des Scripps National Spelling Bee', 'Todesfälle durch Giftspinnen', '1999–2009', 0.806],
  ['47', 'Personen, die durch Sturz in einen Pool ertranken', 'Filme mit Nicolas Cage', '1999–2009', 0.666],
];

/** Scheinkorrelationen: der Balken verbindet zwei Größen, die nichts verbindet. */
export function SpuriousPairs() {
  return (
    <figure>
      <ul className="v2-ds1-spurious">
        {SPURIOUS.map(([slide, a, b, years, r]) => (
          <li key={slide}>
            <span className="v2-ds1-spurious-a">{a}</span>
            <span className="v2-ds1-spurious-r"><b>r = {de(r, 3)}</b><i><u style={{ width: `${r * 100}%` }} /></i><small>{years} · Folie {slide}</small></span>
            <span>{b}</span>
          </li>
        ))}
      </ul>
      <figcaption>Scheinkorrelationen der Folien 44–48, nach r geordnet: hohe Korrelation, kein plausibler ursächlicher Zusammenhang</figcaption>
    </figure>
  );
}

// R-Datensatz UCBAdmissions: [zugelassen, Bewerbungen] je Department.
const UCB = [
  ['A', [512, 825], [89, 108]], ['B', [353, 560], [17, 25]], ['C', [120, 325], [202, 593]],
  ['D', [138, 417], [131, 375]], ['E', [53, 191], [94, 393]], ['F', [22, 373], [24, 341]],
];
const ALL = ['Alle sechs', [1198, 2691], [557, 1835]];

function AdmitMosaic({ entry, large = false }) {
  const [name, m, f] = entry;
  const W = large ? 280 : 130; const H = large ? 170 : 92; const gap = 3;
  const total = m[1] + f[1];
  const cols = [['Admitted', m[0], f[0]], ['Rejected', m[1] - m[0], f[1] - f[0]]];
  const w0 = ((m[0] + f[0]) / total) * (W - gap);
  return (
    <figure className={large ? 'v2-ds1-mosaic v2-ds1-mosaic--large' : 'v2-ds1-mosaic'}>
      <h5>{large ? 'Zulassungen an der UC Berkeley' : `Department ${name}`}</h5>
      <svg viewBox={`0 0 ${W} ${H + 16}`} role="img" aria-label={`Mosaikplot ${name}: ${cols.map(([l, a, b]) => `${l} ${a} Männer und ${b} Frauen`).join(', ')}`}>
        {cols.map(([label, a, b], i) => {
          const x = i ? w0 + gap : 0; const w = i ? W - gap - w0 : w0; const h = (a / (a + b)) * (H - gap);
          return <g key={label}>
            <rect x={x} y="0" width={w} height={h} fill="var(--v2-a)" />
            <rect x={x} y={h + gap} width={w} height={H - gap - h} fill="var(--v2-b)" />
            {large && [['Male', 6, 34], ['Female', H - 23, 46]].map(([sex, y, tag]) => <g key={sex}><rect x={x + 6} y={y} width={tag} height="17" rx="3" fill="var(--v2-paper)" /><text x={x + 11} y={y + 12.5}>{sex}</text></g>)}
            <text x={i ? W : 0} y={H + 13} textAnchor={i ? 'end' : 'start'}>{large ? label : (i ? 'Rej.' : 'Adm.')}</text>
          </g>;
        })}
      </svg>
    </figure>
  );
}

/** Folie 50 und 51: erst zusammengefasst, dann je Department. */
export function BerkeleyMosaics() {
  return (
    <div className="v2-ds1-berkeley">
      <div>
        <AdmitMosaic entry={ALL} large />
        <p>Bei den Nicht-Zugelassenen ist der <b>Frauenanteil höher</b> als bei den Zugelassenen (Höhe der Rechtecke). <b>Diskriminierung?</b></p>
      </div>
      <div>
        <div className="v2-ds1-berkeley-six">{UCB.map(e => <AdmitMosaic key={e[0]} entry={e} />)}</div>
        <p>Je Department zeigt die <b>Breite links</b>, wie viele zugelassen wurden. Frauen haben sich mehr für Fächer beworben, in denen dieser Anteil geringer war.</p>
      </div>
      <p className="v2-ds1-legend"><span className="v2-ds1-swatch-a" />Männer <span className="v2-ds1-swatch-b" />Frauen · Folien 50 und 51, aus dem R-Datensatz UCBAdmissions neu gezeichnet</p>
    </div>
  );
}

/** Bewerbungen und Quote je Department in einer Zeile. */
export function DepartmentLedger() {
  const pct = a => (a[0] / a[1]) * 100;
  const row = ([name, m, f], total) => {
    const [pm, pf] = [pct(m), pct(f)];
    return (
      <div role="row" key={name} className={total ? 'v2-ds1-ledger-total' : undefined}>
        <span role="rowheader">{name}</span>
        <span role="cell" className="v2-ds1-ledger-apps">
          <span className="v2-ds1-ledger-m"><b>{de(m[1])}</b>{!total && <i style={{ width: `${(m[1] / 825) * 62}%` }} />}</span>
          <span className="v2-ds1-ledger-f">{!total && <i style={{ width: `${(f[1] / 825) * 62}%` }} />}<b>{de(f[1])}</b></span>
        </span>
        <span role="cell" className="v2-ds1-ledger-rate">
          <i style={{ left: `${Math.min(pm, pf)}%`, width: `${Math.abs(pm - pf)}%` }} />
          <u className="v2-ds1-ledger-dm" style={{ left: `${pm}%` }} /><u className="v2-ds1-ledger-df" style={{ left: `${pf}%` }} />
        </span>
        <span role="cell" className="v2-ds1-ledger-num"><b className="v2-ds1-a">{de(pm)} %</b><b className="v2-ds1-b">{de(pf)} %</b></span>
      </div>
    );
  };
  return (
    <figure>
      <div className="v2-ds1-ledger" role="table" aria-label="Bewerbungen und Zulassungsquoten je Department nach Geschlecht">
        <div role="row" className="v2-ds1-ledger-head"><span role="columnheader">Dept.</span><span role="columnheader">Bewerbungen</span><span role="columnheader">Zulassungsquote, 0 bis 100 %</span><span role="columnheader"><span className="v2-ds1-a">Männer</span> <span className="v2-ds1-b">Frauen</span></span></div>
        {UCB.map(e => row(e))}
        {row(ALL, true)}
      </div>
      <figcaption>Folie 51 · Werte des R-Datensatzes UCBAdmissions, auf dem die Mosaikplots beruhen. Quoten gerundet.</figcaption>
    </figure>
  );
}

/** Topf, repräsentativer Löffel, verzerrter Löffel. */
const SOUP = Array.from({ length: 48 }, (_, i) => ({ x: 24 + (i % 12) * 15.5 + (Math.floor(i / 12) % 2) * 7, y: 62 + Math.floor(i / 12) * 21, kind: (i * 7) % 6 === 0 ? 'ball' : (i * 7) % 6 < 3 ? 'root' : 'herb' }));
function Bit({ x, y, kind }) {
  if (kind === 'ball') return <circle cx={x} cy={y} r="6" fill="var(--v2-ink)" />;
  if (kind === 'root') return <rect x={x - 4} y={y - 4} width="8" height="8" fill="var(--v2-b)" transform={`rotate(20 ${x} ${y})`} />;
  return <path d={`M${x} ${y - 5}L${x + 5} ${y + 4}H${x - 5}Z`} fill="var(--color-module-green)" />;
}
export function SoupPot() {
  return (
    <svg className="v2-ds1-soup" viewBox="0 0 230 160" role="img" aria-label="Suppentopf mit gleichmäßig verteilten Zutaten: Gemüse, Kräuter und einige Fleischbällchen">
      <path d="M12 44H218V132Q218 154 196 154H34Q12 154 12 132Z" fill="var(--v2-tray)" stroke="var(--v2-ink)" strokeWidth="2.5" />
      <path d="M12 72H2M218 72H228" stroke="var(--v2-ink)" strokeWidth="5" />
      {SOUP.map((b, i) => <Bit key={i} {...b} />)}
    </svg>
  );
}
export function SoupSpoon({ biased = false }) {
  const good = [['root', 62, 66], ['herb', 82, 60], ['herb', 100, 68], ['ball', 82, 82], ['root', 116, 80], ['herb', 64, 88]];
  const bad = [[62, 68], [80, 62], [98, 66], [70, 86], [90, 84], [110, 82]].map(([x, y]) => ['ball', x, y]);
  return (
    <svg className="v2-ds1-soup" viewBox="0 0 230 160" role="img" aria-label={biased ? 'Löffel nur mit Fleischbällchen' : 'Löffel mit denselben Zutatenanteilen wie im Topf'}>
      <path d="M130 70L222 40" stroke="var(--v2-ink)" strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="88" cy="75" rx="52" ry="34" fill="var(--v2-tray)" stroke="var(--v2-ink)" strokeWidth="2.5" />
      {(biased ? bad : good).map(([kind, x, y], i) => <Bit key={i} kind={kind} x={x} y={y} />)}
    </svg>
  );
}

/** Folie 57 als Schema: wer hat eine Chance, ausgewählt zu werden? */
const PICK = {
  random: i => [3, 9, 14, 20, 25, 34, 38, 47].includes(i),
  convenience: i => i % 8 < 2,
  strata: i => [1, 11, 24, 42, 6, 15, 28, 45].includes(i),
  census: () => true,
};
export function SampleGrid({ kind, label }) {
  return (
    <svg className="v2-ds1-sample" viewBox="0 0 176 132" role="img" aria-label={label}>
      {Array.from({ length: 48 }, (_, i) => {
        const x = 11 + (i % 8) * 22; const y = 11 + Math.floor(i / 8) * 22; const on = PICK[kind](i);
        return <g key={i} fill={on ? 'var(--v2-b)' : 'var(--v2-paper)'} stroke={on ? 'var(--v2-b)' : 'var(--color-text-muted)'} strokeWidth="1.2"><circle cx={x} cy={y - 5} r="3.4" /><path d={`M${x - 5.5} ${y + 8}Q${x - 5.5} ${y} ${x} ${y}T${x + 5.5} ${y + 8}Z`} /></g>;
      })}
      {kind === 'strata' && <line x1="88" x2="88" y1="0" y2="132" stroke="var(--v2-ink)" strokeWidth="2" strokeDasharray="5 4" />}
    </svg>
  );
}

const GREEK = [
  ['Kennwerte der Population', [['μ', 'my', 'Populationsmittelwert'], ['σ', 'sigma', 'Populationsstandardabweichung'], ['π', 'pi', 'Populationsanteil'], ['ρ', 'rho', 'Populationskorrelation']]],
  ['Test und Modell', [['α', 'alpha', 'Signifikanzniveau eines Tests (auch Zeichen für Fehler 1. Art)'], ['β', 'beta', 'Regressionskoeffizienten (Zeichen für Fehler 2. Art)'], ['ε', 'epsilon', 'Residuum'], ['χ', 'chi', 'Zusammenfassende Statistik im χ²-Test']]],
  ['Kennzahl allgemein', [['δ', 'delta', 'Allgemeine zusammenfassende Statistik (Kennzahl)']]],
];
export function GreekGlyphs() {
  return (
    <div className="v2-ds1-greek">
      {GREEK.map(([title, letters]) => (
        <div key={title}>
          <h4>{title}</h4>
          <dl>{letters.map(([g, say, meaning]) => <div key={g}><dt><span>{g}</span>{say}</dt><dd>{meaning}</dd></div>)}</dl>
        </div>
      ))}
    </div>
  );
}

const PPDAC = [
  ['P', 'Problem', 'Problemdefinition, Forschungsfrage: Was soll untersucht werden?'],
  ['P', 'Plan', 'Planung der Analyse, z. B. Operationalisierung / Variablenauswahl. Wahl des Stichprobenverfahrens / Versuchsplanung.'],
  ['D', 'Data', 'Datenerhebung, Datenmanagement, Datenbereinigung.'],
  ['A', 'Analysis', 'Explorative Datenanalyse, Modellierung, Hypothesenprüfung.'],
  ['C', 'Conclusion', 'Schlussfolgerungen, Interpretation, Kommunikation.'],
];
export function PpdacCycle() {
  const at = (i, r) => { const a = (i * 72 - 90) * Math.PI / 180; return [160 + r * Math.cos(a), 160 + r * Math.sin(a)]; };
  return (
    <div className="v2-ds1-ppdac">
      <svg viewBox="0 0 320 320" role="img" aria-label="Kreislauf: Problem, Plan, Data, Analysis, Conclusion und wieder Problem">
        <defs><marker id="v2-ds1-ppdac-tip" viewBox="0 0 10 10" refX="7" refY="5" markerWidth="5" markerHeight="5" orient="auto"><path d="M0 0L10 5L0 10Z" fill={'var(--v2-ink)'} /></marker></defs>
        {PPDAC.map(([, name], i) => {
          const deg = v => { const a = (v * 72 - 90) * Math.PI / 180; return [160 + 112 * Math.cos(a), 160 + 112 * Math.sin(a)]; };
          const [x1, y1] = deg(i + 0.36); const [x2, y2] = deg(i + 0.64);
          return <path key={name} d={`M${x1} ${y1}A112 112 0 0 1 ${x2} ${y2}`} fill="none" stroke={i === 4 ? 'var(--v2-b)' : 'var(--v2-ink)'} strokeWidth="2.5" markerEnd="url(#v2-ds1-ppdac-tip)" />;
        })}
        {PPDAC.map(([l, name], i) => { const [x, y] = at(i, 112); return <g key={name}><circle cx={x} cy={y} r="33" fill={i ? 'var(--v2-a-wash)' : 'var(--v2-b-wash)'} /><text x={x} y={y + 2} textAnchor="middle" style={{ fontSize: 24, fontWeight: 700 }}>{l}</text><text x={x} y={y + 18} textAnchor="middle" style={{ fontSize: 11.5 }}>{name}</text></g>; })}
        <text x="160" y="156" textAnchor="middle" style={{ fontSize: 12.5 }}>Schlussfolgerungen werfen</text>
        <text x="160" y="173" textAnchor="middle" style={{ fontSize: 12.5 }}>neue Forschungsfragen auf</text>
      </svg>
      <ol>{PPDAC.map(([, name, text]) => <li key={name}><h5>{name}</h5><p>{text}</p></li>)}</ol>
    </div>
  );
}

/** Folie 63: Fensteraufteilung nach dem ersten Start. */
export function FirstWindow() {
  return (
    <div className="v2-ds1-window" role="img" aria-label="RStudio nach dem Start: links Console mit R-Startmeldung, oben rechts Environment und History, unten rechts Files, Plots, Packages und Help">
      <div><b>Console</b><span>R-Startmeldung</span><code>&gt; _</code></div>
      <div><b>Environment / History</b></div>
      <div><b>Files / Plots / Packages / Help</b></div>
    </div>
  );
}
