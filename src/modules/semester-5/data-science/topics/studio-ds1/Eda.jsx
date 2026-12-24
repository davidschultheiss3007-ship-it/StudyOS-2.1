// Kapitel 4.1 und 4.2: Datei einlesen, Datei zerlegen, zählen, bedingen, Anteile richtig beziehen.
import { R } from './Lab.jsx';
import { tips, DAY_SMOKER, de } from './tips.js';
import './studio.css';

/* ---------- 4.1 Einlesen ---------- */

const PARTS = [['4.1', 'Daten einlesen'], ['4.2', 'kategoriale Daten'], ['4.3', 'numerische Daten'], ['4.4', 'Zusammenhänge'], ['4.5', 'Zusammenfassung']];

export function EdaRoute() {
  return (
    <ol className="v2-ds1-route" aria-label="Die fünf Teile von Kapitel 4">
      {PARTS.map(([no, name], i) => <li key={no} aria-current={i === 0 ? 'step' : undefined}><span>{no}</span>{name}</li>)}
    </ol>
  );
}

export function ImportPath() {
  return (
    <figure className="v2-ds1-import">
      <div className="v2-ds1-import-file"><b className="v2-ds1-mono">tips.csv</b><span>aus Moodle heruntergeladen</span></div>
      <div className="v2-ds1-import-routes">
        <div>
          <h4>R findet die Datei selbst</h4>
          <R code={`# tips.csv ist aus Moodle heruntergeladen
# und im Arbeitsverzeichnis abgelegt
# Einlesen in R
tips <- read.csv2("tips.csv")`} />
          <p>Voraussetzung ist das richtige <b>Arbeitsverzeichnis</b>: <code>getwd()</code> gibt das aktuelle Verzeichnis aus, <code>setwd(…)</code> legt es fest.</p>
        </div>
        <div>
          <h4>Sie zeigen R die Datei</h4>
          <R code={`# Alternativ – heruntergeladene Datei einlesen
# und das Verzeichnis auswählen:
tips <- read.csv2(file.choose())`} />
        </div>
      </div>
      <div className="v2-ds1-import-obj">
        <b className="v2-ds1-mono">tips</b>
        <div className="v2-ds1-import-grid" aria-hidden="true">{Array.from({ length: 42 }, (_, i) => <i key={i} />)}</div>
        <span>244 Beobachtungen, 7 Variablen, bereit in R</span>
      </div>
    </figure>
  );
}

/* Trennzeichen, Dezimalzeichen und Textkennzeichen im Rohtext sichtbar machen. */
function Marked({ text, sep = ';', dec = ',' }) {
  return text.split(/([;,."])/).map((part, i) => {
    if (part === sep) return <mark key={i} className="v2-ds1-sep">{part}</mark>;
    if (part === dec) return <mark key={i} className="v2-ds1-dec">{part}</mark>;
    if (part === '"') return <span key={i} className="v2-ds1-quo">{part}</span>;
    return part;
  });
}

const RAW = [
  '"total_bill";"tip";"sex";"smoker";"day";"time";"size"',
  '16,99;1,01;"Female";"No";"Sun";"Dinner";2',
  '10,34;1,66;"Male";"No";"Sun";"Dinner";3',
  '21,01;3,5;"Male";"No";"Sun";"Dinner";3',
  '23,68;3,31;"Male";"No";"Sun";"Dinner";2',
];

export function RawFile() {
  return (
    <figure className="v2-ds1-raw">
      <pre tabIndex={0} aria-label="Die ersten Zeilen von tips.csv"><code>
        {RAW.map((line, i) => <span key={line}><i aria-hidden="true">{i + 1}</i><Marked text={line} />{'\n'}</span>)}
        <span><i aria-hidden="true">6</i>...</span>
      </code></pre>
      <figcaption>
        <span><mark className="v2-ds1-sep">;</mark> trennt zwei Felder</span>
        <span><mark className="v2-ds1-dec">,</mark> trennt die Dezimalstellen</span>
        <span><span className="v2-ds1-quo">"</span> umschließt Text</span>
        <span>Zeile 1 nennt die Variablen</span>
      </figcaption>
    </figure>
  );
}

const FORMAT = [
  ['Erste Zeile', 'Variablennamen', 'Variablennamen'],
  ['Datenfeldtrennzeichen', '; (Semikolon)', ', (Komma) – daher „Comma Separated Values“'],
  ['Dezimaltrennzeichen', ', (Komma)', '. (Punkt)'],
  ['Textkennzeichen', '" (Anführungszeichen)', '" (Anführungszeichen)'],
];

export function FormatDuel() {
  return (
    <div className="v2-ds1-duel" role="table" aria-label="Dateiaufbau von tips.csv und einer amerikanischen csv-Datei (Folie 106)">
      <div role="row" className="v2-ds1-duel-head">
        <span role="columnheader">Merkmal</span>
        <div role="columnheader"><b>tips.csv</b><code><Marked text={'16,99;1,01;"Female"'} /></code></div>
        <div role="columnheader"><b>Amerikanische csv-Datei</b><code><Marked text={'16.99,1.01,"Female"'} sep="," dec="." /></code></div>
      </div>
      {FORMAT.map(([name, a, b]) => (
        <div role="row" key={name} className={a === b ? 'v2-ds1-duel-same' : undefined}>
          <span role="rowheader">{name}</span><span role="cell">{a}</span><span role="cell">{b}</span>
        </div>
      ))}
      <div role="row" className="v2-ds1-duel-cmd">
        <span role="rowheader">Einlesebefehl</span><span role="cell"><code>read.csv2()</code></span><span role="cell"><code>read.csv()</code></span>
      </div>
    </div>
  );
}

const HEAD = ['total_bill', 'tip', 'sex', 'smoker', 'day', 'time', 'size'];
const LINE = RAW[1];

export function TwoReadings() {
  const right = LINE.split(';');
  const wrong = LINE.split(',');
  return (
    <figure className="v2-ds1-cuts">
      <div>
        <p><code>read.csv2()</code> schneidet am Semikolon. <b>Sieben Felder</b>, wie erwartet; aus 16,99 wird die Zahl 16.99.</p>
        <ol>{right.map((cell, i) => <li key={HEAD[i]}><code>{cell}</code><small>{HEAD[i]}{i < 2 && <> = {cell.replace(',', '.')}</>}</small></li>)}</ol>
      </div>
      <div className="v2-ds1-cuts-wrong">
        <p><code>read.csv()</code> schneidet am Komma. <b>Drei Felder statt sieben</b>; der Rechnungsbetrag zerreißt in „16“ und „99;1“.</p>
        <ol>{wrong.map((cell, i) => <li key={cell}><code>{cell}</code><small>Feld {i + 1}</small></li>)}</ol>
      </div>
      <figcaption>Zweite Dateizeile (Folie 106), mit beiden Befehlen gelesen. Vereinfachte Illustration des Trennprinzips, keine R-Ausgabe der Quelle.</figcaption>
    </figure>
  );
}

const NAMES = [
  ['mit Buchstaben beginnen', '2024_umsatz', 'umsatz_2024'],
  ['keine Leer- oder Sonderzeichen', 'total bill ($)', 'total_bill'],
  ['Umlaute vermeiden', 'größe', 'groesse'],
];
export function NameRepair() {
  return (
    <ul className="v2-ds1-names">
      {NAMES.map(([rule, bad, good]) => <li key={rule}><b>{rule}</b><span><s>{bad}</s> <span aria-label="wird zu">→</span> <code>{good}</code></span></li>)}
    </ul>
  );
}

const STR = [
  ['total_bill', 'num', '17 10.3 21 23.7 24.6 ...', 'Rechnungshöhe in Dollar'],
  ['tip', 'num', '1.01 1.66 3.5 3.31 3.61 4.71 2 3.12 1.96 3.23 ...', 'Trinkgeld in Dollar'],
  ['sex', 'chr', '"Female" "Male" "Male" "Male" ...', 'Geschlecht des Rechnungszahlenden'],
  ['smoker', 'chr', '"No" "No" "No" "No" ...', 'Gab es Raucher*innen am Tisch?'],
  ['day', 'chr', '"Sun" "Sun" "Sun" "Sun" ...', 'Wochentag'],
  ['time', 'chr', '"Dinner" "Dinner" "Dinner" "Dinner" ...', 'Tageszeit / Mahlzeit'],
  ['size', 'int', '2 3 3 2 4 4 2 4 2 2 ...', 'Anzahl Personen am Tisch'],
];
export function Codebook() {
  return (
    <figure className="v2-ds1-book">
      <R code="str(tips) # gibt Informationen zur Struktur des Datensatzes" />
      <p className="v2-ds1-mono v2-ds1-book-top">'data.frame':  <b>244 obs.</b> of  <b>7 variables</b>:</p>
      <div role="table" aria-label="Ausgabe von str(tips) mit der Bedeutung jeder Variable">
        <div role="row" className="v2-ds1-book-head"><span role="columnheader">Variable</span><span role="columnheader">Typ</span><span role="columnheader">erste Werte</span><span role="columnheader">Bedeutung</span></div>
        {STR.map(([name, type, values, meaning]) => (
          <div role="row" key={name}>
            <code role="rowheader">$ {name}</code><code role="cell">{type}</code><code role="cell">{values}</code><span role="cell">{meaning}</span>
          </div>
        ))}
      </div>
      <figcaption>Ausgabe von <code>str()</code> und Variablenbeschreibung zusammengeführt (Folie 107).</figcaption>
    </figure>
  );
}

const LEVELS = [['4 kategorial', ['sex', 'smoker', 'day', 'time'], 'chr'], ['1 metrisch diskret', ['size'], 'integer'], ['2 metrisch stetig', ['total_bill', 'tip'], 'numeric']];
export function LevelSplit() {
  return (
    <div className="v2-ds1-levels">
      {LEVELS.map(([name, vars, type]) => <div key={name}><b>{name}</b><span>{vars.map(v => <code key={v}>{v}</code>)}</span><small>{type}</small></div>)}
    </div>
  );
}

/* ---------- 4.2 Säulen ---------- */

const ORANGE = 'var(--v2-b)';
const BLUE = 'var(--v2-a)';
const NEUTRAL = 'var(--color-text-muted)';
const SEX = [['Female', 87], ['Male', 157]];
const SIZE = [['1', 4], ['2', 156], ['3', 38], ['4', 37], ['5', 5], ['6', 4]];
const sexFill = ['var(--v2-b)', 'var(--v2-a)'];

function Bars({ items, max = 157, fills, label, axis, width = 300, height = 190 }) {
  const base = height - 34;
  const step = width / items.length;
  const w = Math.min(step * 0.66, 78);
  return (
    <svg className="v2-ds1-plot" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {items.map(([name, n], i) => {
        const h = (n / max) * (base - 18);
        const x = step * (i + 0.5);
        return <g key={name}>
          <rect x={x - w / 2} y={base - h} width={w} height={h} fill={fills ? fills[i] : NEUTRAL} />
          <text x={x} y={base - h - 5} textAnchor="middle">{n}</text>
          <text x={x} y={base + 14} textAnchor="middle">{name}</text>
        </g>;
      })}
      <line x1="0" x2={width} y1={base} y2={base} stroke="var(--learning-axis-line)" />
      {axis && <text x={width / 2} y={height - 3} textAnchor="middle" fontWeight="650">{axis}</text>}
    </svg>
  );
}

function BarsH({ fills }) {
  return (
    <svg className="v2-ds1-plot" viewBox="0 0 300 190" role="img" aria-label="Balkendiagramm sex, count auf der x-Achse: Female 87, Male 157">
      {SEX.map(([name, n], i) => {
        const y = 100 - i * 72;
        return <g key={name}>
          <text x="46" y={y + 26} textAnchor="end">{name}</text>
          <rect x="52" y={y} width={n * 1.35} height="44" fill={fills ? fills[i] : NEUTRAL} />
          <text x={58 + n * 1.35} y={y + 26}>{n}</text>
        </g>;
      })}
      <line x1="52" x2="52" y1="14" y2="156" stroke="var(--learning-axis-line)" />
      <text x="160" y="180" textAnchor="middle" fontWeight="650">count</text>
    </svg>
  );
}

export function SexColumns() {
  return <Bars items={SEX} axis="sex" label="Säulendiagramm sex, count auf der y-Achse: Female 87, Male 157" />;
}
export function SexBoth() {
  return (
    <div className="v2-ds1-pair">
      <figure><SexColumns /><figcaption><code>plot1</code>: vertikale <b>Säulen</b></figcaption></figure>
      <figure><BarsH /><figcaption><code>plot2</code>: horizontale <b>Balken</b></figcaption></figure>
    </div>
  );
}
export function SlideColumns() {
  return (
    <figure>
      <div className="v2-ds1-pair v2-ds1-pair--sizes">
        <div><h5>Kategorial: <code>sex</code></h5><Bars items={SEX} axis="sex" width={220} label="Säulendiagramm der kategorialen Variable sex: Female 87, Male 157" /></div>
        <div><h5>Metrisch diskret: <code>size</code></h5><Bars items={SIZE} axis="size" width={360} label="Säulendiagramm der metrisch diskreten Variable size: 1 Person 4, 2 Personen 156, 3 Personen 38, 4 Personen 37, 5 Personen 5, 6 Personen 4 Tische" /></div>
      </div>
      <figcaption>Folie 114, Säulenhöhe = Anzahl (<code>count</code>). Werte zu <code>sex</code> laut <code>tally()</code> auf Folie 118, zu <code>size</code> aus dem Diagramm abgelesen (Summe 244).</figcaption>
    </figure>
  );
}

/* Mosaik: Breite = Anteil der Spalte, Höhe = Anteil innerhalb der Spalte. */
function Mosaic({ cols, label, width = 320, height = 200, left = 26, percent = false, counts = false }) {
  const gap = 4;
  const total = cols.reduce((s, c) => s + c.no + c.yes, 0);
  const usable = width - left - gap * (cols.length - 1);
  const plot = height - (counts ? 34 : 20);
  return (
    <svg className="v2-ds1-plot" viewBox={`0 0 ${width} ${height}`} role="img" aria-label={label}>
      {cols.map((c, i) => {
        const n = c.no + c.yes;
        const before = cols.slice(0, i).reduce((s, d) => s + d.no + d.yes, 0);
        const x = left + (before / total) * usable + i * gap;
        const w = (n / total) * usable;
        const noH = (c.no / n) * (plot - 3);
        const yesH = plot - 3 - noH;
        return <g key={c.name}>
          <rect x={x} y="0" width={w} height={noH} fill="color-mix(in srgb, var(--v2-a) 42%, var(--v2-paper))" />
          <rect x={x} y={noH + 3} width={w} height={yesH} fill="color-mix(in srgb, var(--v2-b) 50%, var(--v2-paper))" />
          {percent && <text x={x + w / 2} y={noH + 3 + yesH / 2 + 4} textAnchor="middle" fontWeight="650">{de((c.yes / n) * 100)} %</text>}
          <text x={x + w / 2} y={plot + 14} textAnchor="middle">{c.name}</text>
          {counts && <text x={x + w / 2} y={plot + 28} textAnchor="middle" style={{ fontSize: 9.5 }}>{n}</text>}
        </g>;
      })}
      <text x="0" y="14">No</text><text x="0" y={plot - 6}>Yes</text>
    </svg>
  );
}

const dayCols = DAY_SMOKER.map(d => ({ name: d.day, no: d.no, yes: d.yes }));
export function DaySmokerMosaic({ counts = true }) {
  return <Mosaic cols={dayCols} counts={counts} percent={counts} label="Mosaikplot day und smoker. Breite nach Tischzahl: Freitag 19, Samstag 87, Sonntag 76, Donnerstag 62. Anteil Yes: 79, 48, 25 und 27 Prozent." />;
}

export function ToolMatrix() {
  return (
    <figure className="v2-ds1-tools4">
      <div className="v2-ds1-tools4-axis" aria-hidden="true"><span /><b>Ein Merkmal</b><b>Zwei Merkmale</b></div>
      <div className="v2-ds1-tools4-row">
        <h4>Grafiken</h4>
        <div>
          <div className="v2-ds1-pair"><Bars items={SEX} width={150} height={150} label="Kleines Säulendiagramm: Female 87, Male 157" /><svg className="v2-ds1-plot" viewBox="0 0 150 150" role="img" aria-label="Kleines Balkendiagramm derselben Werte">
            {SEX.map(([name, n], i) => <g key={name}><rect x="2" y={84 - i * 56} width={n * 0.74} height="28" fill={NEUTRAL} /><text x="2" y={80 - i * 56}>{name}</text><text x={7 + n * 0.74} y={102 - i * 56}>{n}</text></g>)}
          </svg></div>
          <p><b>Säulendiagramm / Balkendiagramm:</b> Häufigkeit von Merkmalsausprägungen (nominal, ordinal, metrisch diskret). Vertikal: <b>Säulendiagramm</b>; horizontal: <b>Balkendiagramm</b>.</p>
        </div>
        <div>
          <DaySmokerMosaic counts={false} />
          <p><b>Mosaikplot:</b> Darstellung der Merkmalsausprägungen <b>zweier nominaler Merkmale</b>. Hier Wochentag und Raucherstatus.</p>
        </div>
      </div>
      <div className="v2-ds1-tools4-row">
        <h4>Häufigkeiten</h4>
        <div>
          <Share parts={[['Female', 87], ['Male', 157]]} />
          <p><b>Anteile:</b> relative Anteile der verschiedenen Merkmalsausprägungen kategorialer Merkmale (nominal, ordinal).</p>
        </div>
        <div>
          <table className="v2-ds1-cross"><thead><tr><td /><th scope="col">Dinner</th><th scope="col">Lunch</th></tr></thead><tbody><tr><th scope="row">Female</th><td>52</td><td>35</td></tr><tr><th scope="row">Male</th><td>124</td><td>33</td></tr></tbody></table>
          <p><b>Kreuztabelle:</b> Tabelle der Merkmalsausprägungen kategorialer Merkmale, entweder in <b>absoluten oder relativen</b> Häufigkeiten.</p>
        </div>
      </div>
      <div className="v2-ds1-tools4-out">
        <svg viewBox="0 0 60 60" aria-hidden="true"><circle cx="30" cy="30" r="22" fill="none" stroke="var(--v2-mute)" strokeWidth="2" /><path d="M30 30 V8 M30 30 L47 44" stroke="var(--v2-mute)" strokeWidth="2" /><path d="M6 54 L54 6" stroke="var(--v2-ink)" strokeWidth="3" /></svg>
        <p><s>Kreisdiagramm</s> – auf der Folie durchgestrichen (vgl. Regel 20 bei Rob Hyndman).</p>
      </div>
    </figure>
  );
}

function Share({ parts, name }) {
  const n = parts.reduce((s, p) => s + p[1], 0);
  return (
    <div className="v2-ds1-share" role="img" aria-label={`${name ? `${name}: ` : ''}${parts.map(([l, v]) => `${l} ${de((v / n) * 100, 1)} Prozent`).join(', ')}`}>
      {parts.map(([label, v], i) => <span key={label} style={{ flexGrow: v }} className={i === 0 ? 'v2-ds1-share-b' : 'v2-ds1-share-a'}><small>{label}</small>{de((v / n) * 100, 1)} %</span>)}
    </div>
  );
}

export function MealShares() {
  return (
    <div className="v2-ds1-meals">
      <span><b>Dinner</b> 176 Tische</span><Share name="Dinner" parts={[['Female', 52], ['Male', 124]]} />
      <span><b>Lunch</b> 68 Tische</span><Share name="Lunch" parts={[['Female', 35], ['Male', 33]]} />
    </div>
  );
}

/* Zellen je Mahlzeit, Geschlecht und Raucherstatus, direkt aus tips.csv gezählt. */
const count = (time, sex, smoker) => tips.filter(t => t.time === time && t.sex === sex && (!smoker || t.smoker === smoker)).length;

export function Facets({ fill }) {
  const base = 160;
  const k = 1.02;
  const y = n => base - n * k;
  const cells = ['Dinner', 'Lunch'].flatMap((time, p) => ['Female', 'Male'].map((sex, i) => ({ time, p, sex, i, n: count(time, sex), yes: count(time, sex, 'Yes') })));
  return (
    <svg className="v2-ds1-plot" viewBox="0 0 300 180" role="img" aria-label={`Säulen je Mahlzeit: ${cells.map(c => `${c.time} ${c.sex} ${c.n}${fill === 'smoker' ? `, davon ${c.yes} mit Yes` : ''}`).join('; ')}`}>
      {[0, 50, 100].map(t => <g key={t}><text x="20" y={y(t) + 4} textAnchor="end" style={{ fontSize: 9.5 }}>{t}</text><line x1="26" x2="300" y1={y(t)} y2={y(t)} stroke="var(--learning-grid-line)" /></g>)}
      {['Dinner', 'Lunch'].map((time, p) => <g key={time}>
        <rect x={26 + p * 140} y="0" width="134" height="17" fill="var(--v2-tray)" />
        <text x={93 + p * 140} y="12.5" textAnchor="middle" fontWeight="650">{time}</text>
        <line x1={26 + p * 140} x2={160 + p * 140} y1={base} y2={base} stroke="var(--learning-axis-line)" />
      </g>)}
      {cells.map(c => {
        const x = 36 + c.p * 140 + c.i * 60;
        return <g key={c.time + c.sex}>
          <rect x={x} y={y(c.n)} width="52" height={c.n * k} fill={fill === 'sex' ? sexFill[c.i] : fill === 'smoker' ? BLUE : NEUTRAL} />
          {fill === 'smoker' && <rect x={x} y={y(c.yes)} width="52" height={c.yes * k} fill={ORANGE} />}
          <text x={x + 26} y={y(c.n) - 4} textAnchor="middle">{c.n}</text>
          <text x={x + 26} y="174" textAnchor="middle">{c.sex}</text>
        </g>;
      })}
    </svg>
  );
}

export function FillPair() {
  return (
    <div className="v2-ds1-fill">
      <figure>
        <R code={`# Farbe je Geschlecht
gf_bar( ~ sex | time,
        fill = ~sex, data = tips)`} />
        <Facets fill="sex" />
        <figcaption>Farbe wiederholt die Achse: <Key b="Female" a="Male" /></figcaption>
      </figure>
      <figure>
        <R code={`# Farbe nach Raucherstatus
gf_bar( ~ sex | time,
        fill = ~smoker, data = tips)`} />
        <Facets fill="smoker" />
        <figcaption>Farbe zeigt eine weitere Variable, <code>smoker</code>: <Key b="Yes" a="No" /></figcaption>
      </figure>
    </div>
  );
}
function Key({ a, b }) {
  return <span className="v2-ds1-keys"><i style={{ background: ORANGE }} />{b} <i style={{ background: BLUE }} />{a}</span>;
}

/* ---------- Bezugsgruppe ---------- */

const NO = 'var(--v2-a-wash)';
const YES = 'var(--v2-b-wash)';
const HIT = 'color-mix(in srgb, var(--v2-b) 38%, var(--v2-paper))';
const H = 190;
const sum = key => DAY_SMOKER.reduce((s, d) => s + d[key], 0);

function ByDay() {
  return (
    <svg className="v2-ds1-plot" viewBox="0 -16 300 252" role="img" aria-label="Je Wochentag 100 Prozent. Rauchertische: Freitag 15 von 19, Samstag 42 von 87, Sonntag 19 von 76, Donnerstag 17 von 62.">
      {DAY_SMOKER.map((d, i) => {
        const n = d.no + d.yes; const x = 3 + i * 75; const noH = (d.no / n) * H; const hit = i === 0;
        return <g key={d.day}>
          <text x={x + 34} y="-3" textAnchor="middle" fontWeight="650">{d.day}</text>
          <text x={x + 34} y="13" textAnchor="middle">{n} Tische</text>
          <rect x={x} y="22" width="68" height={noH} fill={NO} />
          <rect x={x} y={22 + noH} width="68" height={H - noH} fill={hit ? HIT : YES} />
          {[['no', 22 + noH / 2], ['yes', 22 + noH + (H - noH) / 2]].map(([key, y]) => <g key={key}>
            <text x={x + 34} y={y - 2} textAnchor="middle" fontWeight="650">{de((d[key] / n) * 100, 1)} %</text>
            <text x={x + 34} y={y + 11} textAnchor="middle" style={{ fontSize: 10 }}>{key === 'no' ? 'No' : 'Yes'} {d[key]}/{n}</text>
          </g>)}
          <line x1={x} x2={x + 68} y1={22 + noH} y2={22 + noH} stroke="var(--v2-paper)" strokeWidth="2" />
          {hit && <rect x={x + 1} y={22 + noH} width="66" height={H - noH - 1} fill="none" stroke={ORANGE} strokeWidth="2.5" />}
          <rect x={x} y="22" width="68" height={H} fill="none" stroke="var(--v2-line)" />
          <text x={x + 34} y="229" textAnchor="middle">= 1</text>
        </g>;
      })}
    </svg>
  );
}

function BySmoker() {
  return (
    <svg className="v2-ds1-plot" viewBox="0 0 300 252" role="img" aria-label="Je Raucherstatus 100 Prozent. Von 93 Rauchertischen: Freitag 15, Samstag 42, Sonntag 19, Donnerstag 17. Von 151 Nichtrauchertischen: Freitag 4, Samstag 45, Sonntag 57, Donnerstag 45.">
      {[['no', 'No', NO], ['yes', 'Yes', YES]].map(([key, name, tone], c) => {
        const n = sum(key); const x = 3 + c * 152;
        return <g key={key}>
          <text x={x + 71} y="13" textAnchor="middle" fontWeight="650">{name}: {n} Tische</text>
          {DAY_SMOKER.map((d, i) => {
            const y = 38 + (DAY_SMOKER.slice(0, i).reduce((s, e) => s + e[key], 0) / n) * H;
            const h = (d[key] / n) * H; const hit = i === 0 && key === 'yes';
            const slim = h < 12;
            return <g key={d.day}>
              <rect x={x} y={y} width="142" height={h} fill={hit ? HIT : slim ? BLUE : tone} stroke="var(--v2-paper)" strokeWidth={slim ? 0 : 2} />
              {hit && <rect x={x + 1} y={y + 1} width="140" height={h - 2} fill="none" stroke={ORANGE} strokeWidth="2.5" />}
              <text x={x + 71} y={slim ? y - 5 : y + h / 2 + 4} textAnchor="middle" fontWeight={hit ? 650 : 400}>{d.day} {d[key]}/{n} = {de(d[key] / n, 2)}</text>
            </g>;
          })}
          <rect x={x} y="38" width="142" height={H} fill="none" stroke="var(--v2-line)" />
          <text x={x + 71} y="245"textAnchor="middle">= 1</text>
        </g>;
      })}
    </svg>
  );
}

export function TwoBases() {
  return (
    <figure className="v2-ds1-bases">
      <div>
        <h4><code>tally( ~ smoker | day, …)</code></h4>
        <p>Je <b>Tag</b> summieren sich die Anteile zu 1: Wie viele Tische <b>an diesem Tag</b> sind Rauchertische?</p>
        <ByDay />
      </div>
      <div>
        <h4><code>tally( ~ day | smoker, …)</code></h4>
        <p>Je <b>Raucherstatus</b> summieren sich die Anteile zu 1: Auf welche Tage <b>verteilen sich</b> die Rauchertische?</p>
        <BySmoker />
      </div>
      <figcaption>Umrandet sind beide Male <b>dieselben 15 Rauchertische am Freitag</b>. Links sind es 15 von 19 Freitagstischen (0,79), rechts 15 von 93 Rauchertischen (0,16). Anteile: Folie 129; Tischzahlen daraus zurückgerechnet.</figcaption>
    </figure>
  );
}

export function InversePairs() {
  return (
    <div className="v2-ds1-inverse">
      <p>Der relative <b>Anteil der Raucher am Freitag</b> (0,79)</p><span>entspricht nicht</span><p>dem relativen <b>Anteil des Freitags an den Rauchern</b> (0,16).</p>
      <p>Der Papst ist ein Mann,</p><span>aber</span><p>nur die allerwenigsten Männer sind Papst.</p>
      <p>Die Wahrscheinlichkeit, <b>krank</b> zu sein, wenn das <b>Testergebnis positiv</b> ist,</p><span>ist nicht dasselbe wie</span><p>die Wahrscheinlichkeit, dass das <b>Testergebnis positiv</b> ist, wenn man <b>krank</b> ist.</p>
    </div>
  );
}

/* ---------- Korrekturlesen ---------- */

export function Suspect({ code, no }) {
  return <div className="v2-ds1-suspect"><span aria-hidden="true">{no}</span><code>{code}</code></div>;
}
export function Correction({ before, wrong, right, after, note }) {
  return (
    <p className="v2-ds1-correct">
      <code>{before}{wrong && <del>{wrong}</del>}<ins>{right}</ins>{after}</code>
      <small>{note}</small>
    </p>
  );
}

/* ---------- Mosaikplot ---------- */

// Häufigkeiten des in R enthaltenen Datensatzes Titanic, summiert über Geschlecht und Alter.
const TITANIC = [{ name: '1st', no: 122, yes: 203 }, { name: '2nd', no: 167, yes: 118 }, { name: '3rd', no: 528, yes: 178 }, { name: 'Crew', no: 673, yes: 212 }];

export function TitanicMosaic() {
  return (
    <figure className="v2-ds1-titanic">
      <p className="v2-ds1-titanic-w"><b>Breite</b>: Anteil der Klasse an allen Personen</p>
      <p className="v2-ds1-titanic-h"><b>Höhe</b>: Anteil der Überlebenden (Yes) bzw. Nicht-Überlebenden (No) in dieser Klasse</p>
      <Mosaic cols={TITANIC} percent counts height={230} label="Mosaikplot Überleben auf der Titanic. Breite: 1. Klasse 325, 2. Klasse 285, 3. Klasse 706, Crew 885 Personen. Überlebt: 62, 41, 25 und 24 Prozent." />
      <figcaption>Unter jeder Klasse steht die Zahl der Personen, im unteren Rechteck der Anteil der Überlebenden.</figcaption>
    </figure>
  );
}

export function AxisOrder() {
  return (
    <div className="v2-ds1-order">
      <div><code>mosaicplot(<b className="v2-ds1-a">day</b> ~ <b className="v2-ds1-b">smoker</b>, …)</code><span><b className="v2-ds1-a">x</b> ~ <b className="v2-ds1-b">y</b></span></div>
      <div><span>mosaic-Befehle</span><span><b className="v2-ds1-b">y</b> ~ <b className="v2-ds1-a">x</b></span></div>
    </div>
  );
}
