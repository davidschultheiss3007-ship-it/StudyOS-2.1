import { useId, useMemo } from 'react';
import katex from 'katex';
import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';
import './io-k5.css';

/*
 * Teil 5 · Cournot. Durchgehende Lesehilfe: Unternehmen 1 ist blau,
 * Unternehmen 2 grün, in Formeln, Grafiken und Anordnung. Das entspricht den
 * Farben von RF₁ und RF₂ in den Nachbauten der Folien 119 und 120.
 */

/* ---------- Typografie und Formeln ---------- */

export function Titel({ children, klausur, tief }) {
  const Tag = tief ? 'h5' : 'h4';
  return (
    <Tag className="io-k5-titel">
      {children}
      {klausur && <> <span className="io-k5-klausur">Klausur</span></>}
    </Tag>
  );
}

// \ua{…} und \ub{…} färben Größen von Unternehmen 1 bzw. 2.
function Tex({ x }) {
  const html = useMemo(() => katex.renderToString(x, {
    displayMode: true,
    throwOnError: false,
    strict: false,
    trust: ctx => ctx.command === '\\htmlClass',
    macros: { '\\ua': '\\htmlClass{io-k5-u1}{#1}', '\\ub': '\\htmlClass{io-k5-u2}{#1}' },
  }), [x]);
  return (
    <div className="io-k5-tex">
      <ReadingWindow className="io-k5-tex__fenster">
        <div dangerouslySetInnerHTML={{ __html: html }} />
      </ReadingWindow>
    </div>
  );
}

export function Formel({ x, nr, titel, gross, klausur, children }) {
  return (
    <div className={gross ? 'io-k5-formel is-gross' : 'io-k5-formel'}>
      {(titel || nr) && (
        <p className="io-k5-formel__kopf">
          {nr && <span className="io-k5-nr">({nr})</span>}
          <span>{titel}</span>
          {klausur && <span className="io-k5-klausur">Klausur</span>}
        </p>
      )}
      <Tex x={x} />
      {children && <div className="io-k5-formel__text">{children}</div>}
    </div>
  );
}

export function Kritik({ titel, children }) {
  return (
    <aside className="io-k5-kritik">
      <p className="io-k5-kritik__titel">{titel}</p>
      <div>{children}</div>
    </aside>
  );
}

function Bild({ viewBox, label, notiz, breite, children }) {
  return (
    <figure className="io-k5-bild" style={breite ? { maxWidth: breite } : undefined}>
      <svg className="io-k5-svg" viewBox={viewBox} role="img" aria-label={label}>{children}</svg>
      {notiz && <figcaption>{notiz}</figcaption>}
    </figure>
  );
}

const eins = 'var(--io-k5-eins)';
const zwei = 'var(--io-k5-zwei)';
const soft = 'var(--io-k5-soft)';
const mono = 'var(--io-k5-mono)';
const linie = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.5 };

function Pfeil({ id, farbe = 'currentColor' }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10Z" fill={farbe} />
    </marker>
  );
}

function useSvgId() {
  return `io-k5-${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
}

function X({ i, s = 'x' }) {
  return <>{s}<tspan dy="4" fontSize="70%">{i}</tspan></>;
}

/* ---------- 1 · Modelle ---------- */

export function Differenzierung() {
  const id = useSvgId();
  return (
    <Bild viewBox="0 0 300 118" breite="21rem" label="Oben zwei gleiche Produkte dicht nebeneinander, verbunden durch einen kräftigen Doppelpfeil. Unten zwei verschieden geformte Produkte mit größerem Abstand und einem dünnen, gestrichelten Doppelpfeil: Die gegenseitige Abhängigkeit nimmt ab.">
      <defs><Pfeil id={id} /></defs>
      <circle cx="96" cy="28" r="20" fill={eins} />
      <circle cx="204" cy="28" r="20" fill={zwei} />
      <path d="M126 28H174" {...linie} strokeWidth="5" />
      <path d="M118 28l14-9v18zM182 28l-14-9v18z" fill="currentColor" />
      <circle cx="30" cy="92" r="20" fill={eins} />
      <rect x="251" y="73" width="38" height="38" rx="4" fill={zwei} />
      <path d="M62 92H240" {...linie} strokeDasharray="4 5" markerStart={`url(#${id})`} markerEnd={`url(#${id})`} />
    </Bild>
  );
}

function Takt({ versetzt }) {
  return (
    <svg className="io-k5-svg io-k5-takt" viewBox="0 0 90 34" aria-hidden="true">
      <path d="M4 9H86M4 25H86" {...linie} stroke={soft} strokeWidth="1" />
      <circle cx={versetzt ? 24 : 45} cy="9" r="6" fill={eins} />
      <circle cx={versetzt ? 66 : 45} cy="25" r="6" fill={zwei} />
      {versetzt
        ? <path d="M30 12L59 22" {...linie} strokeDasharray="3 3" />
        : <path d="M45 15V19" {...linie} />}
    </svg>
  );
}

export function Entscheidungsfeld() {
  return (
    <table className="io-k5-wahl">
      <caption>Die zwei Entscheidungsdimensionen aus Folie 110</caption>
      <thead>
        <tr>
          <th scope="col">Was wird gewählt?</th>
          <th scope="col"><Takt />Simultane Entscheidungen</th>
          <th scope="col"><Takt versetzt />Sequenzielle Entscheidungen</th>
        </tr>
      </thead>
      <tbody>
        <tr><th scope="row">Menge</th><td className="is-hier">Cournot</td><td>Stackelberg-Mengenmodell</td></tr>
        <tr><th scope="row">Preis</th><td>Bertrand</td><td>Stackelberg-Preismodell</td></tr>
      </tbody>
    </table>
  );
}

function Marke({ x, y, n }) {
  return (
    <g>
      <circle cx={x} cy={y} r="13" fill="var(--color-text-primary)" />
      <text x={x} y={y + 5.5} textAnchor="middle" fontSize="16" fontWeight="650" style={{ fill: 'var(--learning-sheet-bg)' }}>{n}</text>
    </g>
  );
}

export function CournotMarkt() {
  const id = useSvgId();
  return (
    <Bild viewBox="0 0 400 420" breite="30rem" label="Der Cournot-Markt mit den Nummern der Modellannahmen. Zwischen zwei Markteintrittsbarrieren (2) stehen zwei Anbieter (1), die wechselseitig aufeinander reagieren (4). Ihre Mengen x1 und x2 fließen in ein gemeinsames Angebot desselben substituierbaren Gutes (3). Aus der Gesamtmenge ergibt sich der Preis p (5), zu dem viele Nachfrager (1) kaufen.">
      <defs>
        <Pfeil id={id} />
        <pattern id={`${id}-w`} patternUnits="userSpaceOnUse" width="7" height="7" patternTransform="rotate(45)">
          <path d="M0 0V7" stroke="currentColor" strokeWidth="2.5" />
        </pattern>
      </defs>
      {[6, 378].map(x => <rect key={x} x={x} y="40" width="16" height="306" fill={`url(#${id}-w)`} stroke="currentColor" />)}
      <Marke x={14} y={20} n="2" />
      <Marke x={386} y={20} n="2" />

      <path d="M95 118V170Q95 206 131 206H140" fill="none" stroke={eins} strokeWidth="12" />
      <path d="M305 118V170Q305 206 269 206H260" fill="none" stroke={zwei} strokeWidth="12" />
      <rect x="50" y="48" width="90" height="72" rx="6" fill={eins} />
      <rect x="260" y="48" width="90" height="72" rx="6" fill={zwei} />
      <g fontSize="34" fontWeight="700" textAnchor="middle">
        <text x="95" y="96" style={{ fill: 'var(--learning-sheet-bg)' }}>1</text>
        <text x="305" y="96" style={{ fill: 'var(--learning-sheet-bg)' }}>2</text>
      </g>
      <Marke x={50} y={48} n="1" />
      <path d="M150 70C175 52 225 52 250 70" {...linie} strokeWidth="2" markerEnd={`url(#${id})`} />
      <path d="M250 100C225 118 175 118 150 100" {...linie} strokeWidth="2" markerEnd={`url(#${id})`} />
      <Marke x={200} y={85} n="4" />

      <g fontSize="20" fontWeight="650">
        <text x="66" y="172" textAnchor="middle"><X i="1" /></text>
        <text x="334" y="172" textAnchor="middle"><X i="2" /></text>
      </g>
      <rect x="138" y="176" width="124" height="60" rx="6" fill="var(--learning-sheet-bg)" stroke="currentColor" strokeWidth="2" />
      <text x="200" y="213" textAnchor="middle" fontSize="21" fontWeight="650"><X i="1" /><tspan dy="-4"> + </tspan><X i="2" /></text>
      <Marke x={138} y={236} n="3" />
      <path d="M200 238V270" {...linie} strokeWidth="2" markerEnd={`url(#${id})`} />
      <text x="200" y="299" textAnchor="middle" fontSize="30" fontWeight="700" fontStyle="italic">p</text>
      <Marke x={232} y={290} n="5" />
      <path d="M200 312V338" {...linie} strokeWidth="2" markerEnd={`url(#${id})`} />
      <g fill={soft}>
        {Array.from({ length: 34 }, (_, i) => (
          <circle key={i} cx={64 + (i % 17) * 17} cy={362 + Math.floor(i / 17) * 20} r="5.5" />
        ))}
      </g>
      <Marke x={34} y={372} n="1" />
    </Bild>
  );
}

/* ---------- 2 · Gewinngipfel erzeugen die Reaktionsfunktion ---------- */

// Normierung: (a − GK₁)/b = 1, also π₁ = x₁(1 − x₂ − x₁) mit Gipfel bei (1 − x₂)/2.
const fest = [0, 0.3, 0.6];
const px = u => 44 + u * 320;
const pPi = v => 214 - v * 680;
const pX2 = v => 442 - v * 170;

export function Gewinngipfel() {
  const id = useSvgId();
  return (
    <Bild
      viewBox="0 0 400 478"
      breite="30rem"
      label="Oben drei Gewinnbögen von Unternehmen 1 über der eigenen Menge x1. Je größer die feste Menge x2 des Konkurrenten ist, desto niedriger liegt der Gipfel und desto weiter links. Unten sind die drei Gipfelmengen gegen x2 abgetragen; sie liegen auf der fallenden Reaktionsgeraden RF1. Bei x2 gleich null ist die Gipfelmenge die Monopolmenge."
      notiz="Eigene Darstellung, schematisch. Jeder Bogen gehört zu einer festen Menge x₂. An seinem Gipfel ist die Ableitung null; die zugehörige Menge ist ein Punkt der Reaktionsfunktion."
    >
      <defs><Pfeil id={id} /></defs>
      <path d="M44 214V12" {...linie} markerEnd={`url(#${id})`} />
      <path d="M44 214H384" {...linie} markerEnd={`url(#${id})`} />
      <path d="M44 442V250" {...linie} markerEnd={`url(#${id})`} />
      <path d="M44 442H384" {...linie} markerEnd={`url(#${id})`} />
      {fest.map((x2, i) => {
        const nullst = 1 - x2;
        const peak = nullst / 2;
        return (
          <g key={x2}>
            {/* Quadratische Bézierkurve ist für die Parabel exakt. */}
            <path d={`M${px(0)} ${pPi(0)}Q${px(peak)} ${pPi(2 * peak * peak)} ${px(nullst)} ${pPi(0)}`} fill="none" stroke={eins} strokeWidth={3 - i * 0.6} />
            <path d={`M${px(peak) - 26} ${pPi(peak * peak)}H${px(peak) + 26}`} {...linie} />
            <path d={`M${px(peak)} ${pPi(peak * peak)}V${pX2(x2)}`} {...linie} stroke={soft} strokeDasharray="4 4" />
            <circle cx={px(peak)} cy={pPi(peak * peak)} r="5" fill={eins} />
          </g>
        );
      })}
      <path d={`M${px(0.5)} ${pX2(0)}L${px(0)} ${pX2(1)}`} fill="none" stroke={eins} strokeWidth="3" />
      {fest.map(x2 => <circle key={x2} cx={px((1 - x2) / 2)} cy={pX2(x2)} r="6" fill={eins} />)}
      <g fontSize="17">
        <text x="20" y="24" textAnchor="middle"><X s="π" i="1" /></text>
        <text x="20" y="262" textAnchor="middle"><X i="2" /></text>
        <text x="376" y="236" textAnchor="middle"><X i="1" /></text>
        <text x="376" y="466" textAnchor="middle"><X i="1" /></text>
        <text x="240" y="36"><X i="2" /><tspan dy="-4"> = 0</tspan></text>
        <text x="204" y="466" textAnchor="middle">Monopolmenge</text>
        <text x="66" y="296" fontWeight="650" style={{ fill: eins }}><X s="RF" i="1" /></text>
      </g>
    </Bild>
  );
}

/* ---------- 3 · Steigungen und gemeinsame Verschiebung ---------- */

export function Achsenwechsel() {
  return (
    <Bild viewBox="0 0 400 196" breite="27rem" label="Steigungsdreiecke im gemeinsamen Diagramm mit x1 horizontal und x2 vertikal. RF1: eine Einheit nach rechts, zwei nach unten, Steigung minus zwei. RF2: zwei Einheiten nach rechts, eine nach unten, Steigung minus ein halb.">
      <path d="M55 50H105V150Z" fill={eins} fillOpacity=".14" />
      <path d="M55 50H105V150" {...linie} strokeDasharray="4 4" />
      <path d="M40 20L120 180" stroke={eins} strokeWidth="3.5" />
      <path d="M230 70H330V120Z" fill={zwei} fillOpacity=".14" />
      <path d="M230 70H330V120" {...linie} strokeDasharray="4 4" />
      <path d="M206 58L374 142" stroke={zwei} strokeWidth="3.5" />
      <g fontSize="18">
        <text x="82" y="42" textAnchor="middle">1</text>
        <text x="114" y="106">−2</text>
        <text x="282" y="62" textAnchor="middle">2</text>
        <text x="339" y="100">−1</text>
        <text x="132" y="180" fontWeight="650" style={{ fill: eins }}><X s="RF" i="1" /></text>
        <text x="348" y="168" fontWeight="650" style={{ fill: zwei }}><X s="RF" i="2" /></text>
      </g>
    </Bild>
  );
}

export function BeideVerschieben() {
  const id = useSvgId();
  return (
    <Bild
      viewBox="0 0 400 366"
      breite="27rem"
      label="Beide Reaktionsfunktionen verschieben sich parallel nach außen. Der Schnittpunkt wandert nach rechts oben: Beide Unternehmen produzieren mehr."
      notiz="Eigene Darstellung zum Quelltext, schematisch. Gestrichelt: vorher."
    >
      <defs><Pfeil id={id} /></defs>
      <path d="M40 330V8" {...linie} markerEnd={`url(#${id})`} />
      <path d="M40 330H386" {...linie} markerEnd={`url(#${id})`} />
      <path d="M160 330L40 90" fill="none" stroke={eins} strokeWidth="2" strokeDasharray="6 5" />
      <path d="M40 210L280 330" fill="none" stroke={zwei} strokeWidth="2" strokeDasharray="6 5" />
      <path d="M205 330L50 20" fill="none" stroke={eins} strokeWidth="3.5" />
      <path d="M40 165L370 330" fill="none" stroke={zwei} strokeWidth="3.5" />
      <path d="M123 247L144 226" {...linie} strokeWidth="2" markerEnd={`url(#${id})`} />
      <circle cx="120" cy="250" r="5" fill={soft} />
      <circle cx="150" cy="220" r="6.5" fill="currentColor" />
      <g fontSize="18">
        <text x="20" y="22" textAnchor="middle"><X i="2" /></text>
        <text x="376" y="354" textAnchor="middle"><X i="1" /></text>
        <text x="80" y="54" fontWeight="650" style={{ fill: eins }}><X s="RF" i="1" /></text>
        <text x="308" y="276" fontWeight="650" style={{ fill: zwei }}><X s="RF" i="2" /></text>
        <text x="108" y="272" textAnchor="end">alt</text>
        <text x="164" y="216" fontWeight="650">neu</text>
      </g>
    </Bild>
  );
}

/* ---------- 4 · Zwei Bahnen laufen zusammen und wieder auseinander ---------- */

export function Weiche({ auf }) {
  return (
    <svg className="io-k5-weiche" viewBox="0 0 100 24" preserveAspectRatio="none" aria-hidden="true">
      <path d={auf ? 'M49.7 0C49.7 14 25 8 25 24' : 'M25 0C25 16 49.7 10 49.7 24'} stroke={eins} />
      <path d={auf ? 'M50.3 0C50.3 14 75 8 75 24' : 'M75 0C75 16 50.3 10 50.3 24'} stroke={zwei} />
    </svg>
  );
}

/* ---------- 5 · Gewinn als abzählbare Fläche ---------- */

// Waagerecht Sechstel von (a − GK)/b, senkrecht Sechstel von a − GK.
const formen = {
  oligopol: { q: 4, m: 2, anteil: '2/3', farbe: eins, text: 'Oligopol: Menge vier Sechstel, Preisaufschlag zwei Sechstel, Gewinnfläche 8 Kästchen.' },
  monopol: { q: 3, m: 3, anteil: '1/2', farbe: mono, text: 'Monopol: Menge drei Sechstel, Preisaufschlag drei Sechstel, Gewinnfläche 9 Kästchen.' },
  konkurrenz: { q: 6, m: 0, anteil: '1', farbe: 'currentColor', text: 'Vollkommene Konkurrenz: volle Menge, Preis gleich Grenzkosten, keine Gewinnfläche.' },
};

export function Gewinnflaeche({ form }) {
  const { q, m, anteil, farbe, text } = formen[form];
  const c = 26;
  const x0 = 40;
  const y0 = 172;
  return (
    <svg className="io-k5-svg io-k5-kaestchen" viewBox="0 0 220 204" role="img" aria-label={text}>
      <rect x={x0} y={y0 - m * c} width={q * c} height={m * c} fill={farbe} fillOpacity=".26" />
      <g stroke={soft} strokeOpacity=".38">
        {[1, 2, 3, 4, 5, 6].map(i => (
          <path key={i} d={`M${x0 + i * c} ${y0}V${y0 - 6 * c}M${x0} ${y0 - i * c}H${x0 + 6 * c}`} />
        ))}
      </g>
      {m > 0 && <rect x={x0} y={y0 - m * c} width={q * c} height={m * c} fill="none" stroke={farbe} strokeWidth="2.5" />}
      <path d={`M${x0} ${y0 - 6 * c}V${y0}H${x0 + 6 * c + 10}`} {...linie} />
      <path d={`M${x0} ${y0 - 6 * c}L${x0 + 6 * c} ${y0}`} {...linie} strokeWidth="2.5" />
      <circle cx={x0 + q * c} cy={y0 - m * c} r="6" fill={farbe} />
      <g fontSize="16">
        <text x={x0 - 8} y={y0 - 6 * c + 6} textAnchor="end" fontStyle="italic">a</text>
        <text x={x0 - 8} y={y0 + 5} textAnchor="end" fontStyle="italic">GK</text>
        <text x={x0 + q * c} y={y0 + 23} textAnchor="middle" fontWeight="650">{anteil}</text>
      </g>
    </svg>
  );
}

/* ---------- 6 · Ergebnistabelle aus Folie 126 ---------- */

const spalten = ['Oligopol', 'Monopol', 'Vollkommener Wettbewerb'];
const ergebnis = [
  ['Menge (gesamt)', [['106,6', 106.6, '(x₁ = x₂ = 53,3; Quellangabe)'], ['80', 80], ['160', 160]]],
  ['Preis', [['46,67', 46.67], ['60', 60], ['20', 20]]],
  ['Gewinn (gesamt)', [['2.844,44', 2844.44, '(π₁ = π₂ = 1.422,22)'], ['3.200', 3200], ['0', 0]]],
];

export function Ergebnis() {
  return (
    <table className="io-k5-ergebnis" role="table">
      <caption>Ergebnisvergleich aus Folie 126 · gleiche Parameter, konstante GK und keine FK</caption>
      <thead role="rowgroup">
        <tr role="row">
          <th role="columnheader" scope="col">Größe</th>
          {spalten.map(s => <th key={s} role="columnheader" scope="col">{s}</th>)}
        </tr>
      </thead>
      <tbody role="rowgroup">
        {ergebnis.map(([name, werte]) => {
          const max = Math.max(...werte.map(w => w[1]));
          return (
            <tr key={name} role="row">
              <th role="rowheader" scope="row">{name}</th>
              {werte.map(([text, zahl, zusatz], i) => (
                <td key={spalten[i]} role="cell">
                  <span className="io-k5-ergebnis__form" aria-hidden="true">{spalten[i]}</span>
                  <span className="io-k5-ergebnis__wert">{text}{zusatz && <> <small>{zusatz}</small></>}</span>
                  <span className="io-k5-balken" aria-hidden="true"><i style={{ width: `${(zahl / max) * 100}%` }} /></span>
                </td>
              ))}
            </tr>
          );
        })}
      </tbody>
    </table>
  );
}

/* ---------- 7 · Wohlfahrt ---------- */

// Schraffuren wie im Nachbau von Folie 127.
export function Muster({ art }) {
  const id = useSvgId();
  const farbe = art === 'kreuz' ? mono : eins;
  return (
    <svg className="io-k5-svg io-k5-muster" viewBox="0 0 64 48" aria-hidden="true">
      {art === 'punkt' ? (
        <>
          <path d="M4 6L60 42M4 30H60" {...linie} strokeWidth="2" />
          <circle cx="41.3" cy="30" r="5" fill="currentColor" />
        </>
      ) : (
        <>
          <defs>
            <pattern id={id} patternUnits="userSpaceOnUse" width="7" height="7" patternTransform={art === 'kreuz' ? undefined : 'rotate(45)'}>
              <path d={art === 'kreuz' ? 'M0 0V7M0 0H7' : 'M0 0V7'} stroke={farbe} strokeWidth="1.6" />
            </pattern>
          </defs>
          <path d={art === 'kreuz' ? 'M4 3V45H60Z' : 'M18 18V45H54Z'} fill={`url(#${id})`} stroke={farbe} strokeWidth="1.5" />
        </>
      )}
    </svg>
  );
}

export function Mengenlineal() {
  return (
    <Bild
      viewBox="0 0 400 178"
      breite="34rem"
      label="Mengenvergleich bei gleichen Grenzkosten, gemessen an der Konkurrenzmenge x*. Die beiden Cournot-Einzelmengen betragen je ein Drittel und ergeben zusammen zwei Drittel. Die Monopolmenge von einem Halb liegt über jeder Einzelmenge und unter der Gesamtmenge."
      notiz="Eigene Darstellung, maßstäblich für gleiche Grenzkosten: je 1/3 pro Oligopolist, 1/2 im Monopol, 2/3 im gesamten Duopol."
    >
      <path d="M16 34V26H236V34" {...linie} />
      <rect x="16" y="40" width="110" height="38" fill={eins} />
      <rect x="126" y="40" width="110" height="38" fill={zwei} />
      <rect x="16" y="90" width="165" height="26" fill={mono} fillOpacity=".3" stroke={mono} strokeWidth="1.5" />
      <rect x="16" y="128" width="330" height="26" fill="none" stroke="currentColor" strokeWidth="1.5" />
      <path d="M181 34V166" {...linie} stroke={mono} strokeWidth="2" strokeDasharray="4 4" />
      <g fontSize="19" fontWeight="650">
        <text x="71" y="64" textAnchor="middle" style={{ fill: 'var(--learning-sheet-bg)' }}><X i="1" /></text>
        <text x="153" y="64" textAnchor="middle" style={{ fill: 'var(--learning-sheet-bg)' }}><X i="2" /></text>
        <text x="126" y="23" textAnchor="middle"><X i="c" /></text>
        <text x="192" y="109" style={{ fill: mono }}><X i="m" /></text>
        <text x="356" y="148">x*</text>
      </g>
    </Bild>
  );
}
