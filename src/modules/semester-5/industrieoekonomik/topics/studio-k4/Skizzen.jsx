import { useId } from 'react';
import './k4.css';

/*
 * Teil 4: eigene Lernskizzen. Kurven mit dem Zusatz „Folie“ übernehmen die
 * Geometrie der rekonstruierten Originalgrafiken; alle übrigen Formen sind
 * symbolisch und enthalten keine Messwerte.
 */

const ink = 'var(--k4-ink)';
const leise = 'var(--k4-leise)';
const preis = 'var(--k4-preis)';
const kosten = 'var(--k4-kosten)';
const gewinn = 'var(--k4-gewinn)';

export function Studie({ children }) {
  return <div className="io-k4"><div className="io-k4-studie">{children}</div></div>;
}

function Bild({ viewBox, alt, notiz, className = '', children }) {
  return (
    <figure className={`io-k4-bild ${className}`}>
      <svg viewBox={viewBox} role="img" aria-label={alt}>{children}</svg>
      {notiz && <figcaption>{notiz}</figcaption>}
    </figure>
  );
}

function Pfeil({ von: [x1, y1], nach: [x2, y2], ton = ink, w = 2, strich, kopf = 9, beide = false }) {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const spitze = (x, y, r) => {
    const e = d => `${x - kopf * Math.cos(r + d)},${y - kopf * Math.sin(r + d)}`;
    return <polygon points={`${x},${y} ${e(0.45)} ${e(-0.45)}`} fill={ton} />;
  };
  const k = kopf * 0.7;
  const s = beide ? k : 0;
  return (
    <g>
      <line x1={x1 + s * Math.cos(a)} y1={y1 + s * Math.sin(a)} x2={x2 - k * Math.cos(a)} y2={y2 - k * Math.sin(a)} stroke={ton} strokeWidth={w} strokeDasharray={strich} />
      {spitze(x2, y2, a)}
      {beide && spitze(x1, y1, a + Math.PI)}
    </g>
  );
}

/* ---------- 1 · Markt mit vielen ähnlichen Produkten ---------- */

const ecken = [1, 7, 14, 10, 4];

export function MarktBild() {
  const anbieter = ecken.map((rx, i) => ({ rx, y: 48 + i * 37 }));
  const kunden = Array.from({ length: 14 }, (_, i) => ({ x: 252 + (i % 2) * 28, y: 42 + i * 14.5 }));
  return (
    <Bild viewBox="0 0 310 270" className="io-k4-marktbild" alt="Viele Anbieter mit ähnlichen, aber verschieden geformten Produkten stehen vielen Nachfragern gegenüber. Jeder Nachfrager hat ein bevorzugtes Produkt und eine Alternative. Ein weiterer Anbieter tritt über eine niedrige Schwelle in den Markt ein.">
      {kunden.map((k, j) => (
        <g key={j} fill="none">
          <path d={`M104 ${anbieter[(j + 2) % 5].y}C170 ${anbieter[(j + 2) % 5].y} 190 ${k.y} ${k.x - 7} ${k.y}`} stroke={leise} strokeDasharray="2 5" opacity=".55" />
          <path d={`M104 ${anbieter[j % 5].y}C170 ${anbieter[j % 5].y} 190 ${k.y} ${k.x - 7} ${k.y}`} stroke={preis} strokeWidth="1.5" opacity=".75" />
          <circle cx={k.x} cy={k.y} r="5.5" fill={ink} />
        </g>
      ))}
      <path d="M90 48V196" stroke={leise} strokeWidth="1.5" strokeDasharray="3 4" />
      {anbieter.map(a => <rect key={a.y} x="77" y={a.y - 13} width="26" height="26" rx={a.rx} fill="var(--k4-blatt)" stroke={preis} strokeWidth="2.5" />)}
      <rect x="5" y="226" width="26" height="26" rx="9" fill="none" stroke={preis} strokeWidth="2" strokeDasharray="4 3" />
      <path d="M54 252v-12" stroke={ink} strokeWidth="5" />
      <path d="M36 236C46 220 62 220 72 232" fill="none" stroke={preis} strokeWidth="2" />
      <polygon points="77,238 67,234 74,227" fill={preis} />
      <text x="90" y="20" textAnchor="middle" fontSize="15" fill={ink}>Anbieter</text>
      <text x="266" y="20" textAnchor="middle" fontSize="15" fill={ink}>Nachfrager</text>
    </Bild>
  );
}

/* ---------- 1 · Preisleitern (Folie 97), je Beispiel linear skaliert ---------- */

const leitern = {
  pizza: { produkt: 'Pizza', start: [6, '6 €'], moderat: [7.5, '7,50 €'], stark: [12, '12 €'], alternative: [5, '5 €', 'Hamburger'] },
  hotel: { produkt: 'Stylisches Hotel pro Nacht', start: [170, '170 €'], moderat: [195, '195 €'], stark: [250, '250 €'], alternative: [150, '150 €', 'Weniger stylisches Hotel'] },
};

export function Preisleiter({ fall }) {
  const id = `iok4${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  const { produkt, start, moderat, stark, alternative } = leitern[fall];
  const Y = v => 30 + ((stark[0] - v) / (stark[0] - alternative[0])) * 280;
  const [s, m, w, a] = [start, moderat, stark, alternative].map(p => Y(p[0]));
  const stufe = (y, text, ton = ink) => (
    <g>
      <path d={`M80 ${y}h18`} stroke={ton} strokeWidth="2.5" />
      <text x="72" y={y + 6} textAnchor="end" fontSize="19" className="io-k4-ziffer" fill={ton}>{text}</text>
    </g>
  );
  return (
    <Bild viewBox="0 0 300 346" className="io-k4-leiter" alt={`${produkt}: Ausgangspreis ${start[1]}. Bei ${moderat[1]} bleibt die Präferenz bestehen. Bei ${stark[1]} ist ein Wechsel möglich. Alternative: ${alternative[2]} für ${alternative[1]}.`}>
      <defs>
        <linearGradient id={id} x1="0" y1="1" x2="0" y2="0">
          <stop offset="0" style={{ stopColor: preis }} stopOpacity=".85" />
          <stop offset="1" style={{ stopColor: gewinn }} stopOpacity=".18" />
        </linearGradient>
      </defs>
      <path d={`M89 ${s}V${a}`} stroke={leise} strokeWidth="2" strokeDasharray="2 5" />
      <rect x="83" y={m} width="12" height={s - m} fill={preis} />
      <rect x="83" y={w} width="12" height={m - w} fill={`url(#${id})`} />
      {stufe(w, stark[1], gewinn)}
      {stufe(m, moderat[1])}
      {stufe(s, start[1])}
      {stufe(a, alternative[1])}
      <g fontSize="14" fill={ink}>
        <text x="108" y={w + 5} fill={gewinn}>Möglicher Wechsel</text>
        <text x="108" y={(w + m) / 2 + 5} fontSize="16" className="io-k4-ziffer" fontStyle="italic">Fühlbarkeitsschwelle</text>
        <text x="108" y={m + 5}>Präferenz bleibt<tspan x="108" dy="18">bestehen</tspan></text>
        <text x="108" y={s + 5}>Ausgangspreis</text>
        <text x="108" y={a + 5}>Alternative<tspan x="108" dy="19" fontWeight="600">{alternative[2]}</tspan></text>
      </g>
      <path d={`M246 ${w}H268Q286 ${w} 286 ${w + 18}V${a - 18}Q286 ${a} 268 ${a}H204`} fill="none" stroke={gewinn} strokeWidth="2" />
      <polygon points={`194,${a} 205,${a - 5} 205,${a + 5}`} fill={gewinn} />
    </Bild>
  );
}

/* ---------- 2 · Umlage der Fixkosten gegen steigende variable Kosten ---------- */

export function Umlage() {
  const stapel = Array.from({ length: 10 }, (_, i) => {
    const n = i + 1;
    return { x: 24 + i * 33, fix: (96 / n) * 1.65, variabel: (2 + 3.84 * n) * 1.65 };
  });
  const basis = 200;
  return (
    <Bild viewBox="0 0 360 232" className="io-k4-umlage" notiz="Eigene Skizze, keine Quellwerte." alt="Gestapelte Säulen für zunehmende Mengen: Die Fixkosten je Stück werden immer kleiner, die variablen Kosten je Stück steigen. Die Summe fällt zunächst und steigt danach wieder.">
      {stapel.map(({ x, fix, variabel }) => (
        <g key={x}>
          <rect x={x} y={basis - variabel} width="25" height={variabel} fill={kosten} opacity=".78" />
          <rect x={x} y={basis - variabel - fix} width="25" height={fix} fill={leise} opacity=".5" />
        </g>
      ))}
      <polyline points={stapel.map(({ x, fix, variabel }) => `${x + 12.5},${basis - fix - variabel}`).join(' ')} fill="none" stroke={preis} strokeWidth="3" strokeLinejoin="round" />
      <path d={`M14 ${basis}H352`} stroke={ink} strokeWidth="1.5" />
      <g fontSize="14">
        <rect x="112" y="24" width="12" height="12" fill={leise} opacity=".5" />
        <text x="131" y="35" fill={ink}>Fixkosten je Stück</text>
        <rect x="112" y="47" width="12" height="12" fill={kosten} opacity=".78" />
        <text x="131" y="58" fill={ink}>variable Kosten je Stück</text>
        <text x="322" y={basis - 98} textAnchor="middle" fontWeight="600" fill={preis}>ATC</text>
        <text x="352" y="222" textAnchor="end" fill={ink}>Menge</text>
      </g>
    </Bild>
  );
}

const verlauf = [
  ['M0 3Q30 27 100 33', 'Zunächst fallende Durchschnittskosten', 'Fixkosten verteilen sich auf immer mehr Stücke. Dieser Umlage-Effekt überkompensiert zunächst die steigenden Grenzkosten.'],
  ['M0 33Q50 38 100 38', 'Der Umlage-Effekt wird schwächer', 'Ab einer bestimmten Produktionsmenge sind die Fixkosten bereits auf so viele Stücke verteilt, dass zusätzliche Produktion die Umlage immer weniger verbessert.'],
  ['M0 38Q55 38 100 10', 'Danach steigende Durchschnittskosten', 'Nun schlägt der Effekt steigender Grenzkosten stärker durch. Nach dem Minimum steigen die Durchschnittskosten.'],
];

export function Kurvenverlauf() {
  return (
    <ol className="io-k4-verlauf">
      {verlauf.map(([d, titel, text]) => (
        <li key={titel}>
          <svg viewBox="0 0 100 42" preserveAspectRatio="none" aria-hidden="true"><path d={d} fill="none" stroke={preis} strokeWidth="4" vectorEffect="non-scaling-stroke" /></svg>
          <div><strong>{titel}</strong><p>{text}</p></div>
        </li>
      ))}
    </ol>
  );
}

/* ---------- 3 · Ablesen in vier Bildern, Kurven aus Folie 101 ---------- */

const gk = 'M155.96 364.79C216.36 351.89 276.76 338.98 317.96 296.58C359.18 254.16 387.24 146.16 403.22 110.3';
const atc = 'M221.16 138.98C222.16 163.9 223.16 188.82 233.16 209.14C243.16 229.44 258.66 250.36 281.16 260.82C303.66 271.3 337.16 279.3 368.16 271.9C399.16 264.52 438.16 253.44 467.16 216.52';
const ge = 'M155.96 128.94L397.2 420';
const nachfrage = 'M152.72 128.94L490 347.6';

const zuege = [
  { alt: 'Schnittpunkt von Grenzerlös und Grenzkosten, senkrecht darunter die Menge X*', text: <>Zuerst über <strong>GE = GK</strong> die gewinnmaximale Menge finden,</> },
  { alt: 'Von X* senkrecht hinauf zum Punkt C auf der Nachfrage, waagerecht zum Preis P*', text: <>dann den Preis an der Nachfrage</> },
  { alt: 'Bei derselben Menge X* den Schnitt mit der Durchschnittskostenkurve suchen, waagerecht zu A', text: <>und die Durchschnittskosten an der ATC-Kurve ablesen.</> },
  { alt: 'Das Rechteck zwischen P* und A bis zur Menge X* ist der Gewinn', text: <>Das Gewinnrechteck ist Menge mal Abstand zwischen Preis und Durchschnittskosten. Die Quelle bezeichnet den Preis-/Nachfragepunkt als <strong>C</strong>.</> },
];

export function Ablesung() {
  return (
    <ol className="io-k4-ablesung">
      {zuege.map(({ alt, text }, i) => {
        const kurve = (d, ton, dabei) => <path d={d} fill="none" stroke={ton} strokeWidth={dabei ? 6 : 3} opacity={dabei ? 1 : 0.28} />;
        return (
          <li key={alt}>
            <svg viewBox="96 92 402 362" role="img" aria-label={alt}>
              {i === 3 && <rect x="153" y="227" width="152.4" height="41.7" fill={gewinn} opacity=".38" />}
              {kurve(gk, kosten, i === 0)}
              {kurve(ge, ink, i === 0)}
              {i > 0 && kurve(nachfrage, preis, i === 1)}
              {i > 1 && kurve(atc, preis, i === 2)}
              <path d="M153 96V420H494" fill="none" stroke={ink} strokeWidth="3" />
              <path d={`M305.4 ${[309, 227, 227, 227][i]}V420${i > 0 ? 'M153 227H305.4' : ''}${i > 1 ? 'M153 268.7H305.4' : ''}`} fill="none" stroke={ink} strokeWidth="2.5" strokeDasharray="7 6" />
              <circle cx="305.4" cy={[309, 227, 268.7, 227][i]} r="8" fill={ink} />
              <g fontSize="24" fill={ink}>
                <text x="305" y="447" textAnchor="middle">X*</text>
                {i === 0 && <><text x="412" y="130" fill={kosten}>GK</text><text x="390" y="392">GE</text></>}
                {i > 0 && <text x="145" y="234" textAnchor="end">P*</text>}
                {(i === 1 || i === 3) && <text x="317" y="219">C</text>}
                {i === 1 && <text x="488" y="378" textAnchor="end" fill={preis}>Nachfrage</text>}
                {i > 1 && <text x="145" y="278" textAnchor="end">A</text>}
                {i === 2 && <text x="396" y="214" fill={preis}>ATC</text>}
                {i === 3 && <text x="229" y="256" textAnchor="middle" fontWeight="600">Gewinn</text>}
              </g>
            </svg>
            <p>{text}</p>
          </li>
        );
      })}
    </ol>
  );
}

/* ---------- 4 · Eintrittskette (Folie 98) und Aufteilung der Nachfrage ---------- */

const kette = [
  'Gewinne bei geringen Markteintrittsbarrieren',
  'Neue Firmen wollen ebenfalls Gewinne erzielen',
  'Mehr Unternehmen teilen sich den Markt',
  'Geringere Nachfrage für das einzelne Unternehmen',
  'Individuelle Nachfragekurve verschiebt sich nach links',
];

export function Eintrittskette() {
  return (
    <div className="io-k4-kette">
      <strong>Warum die Nachfrage des einzelnen Unternehmens sinkt</strong>
      <ol>{kette.map((text, i) => <li key={text} style={{ '--i': i }}>{text}</li>)}</ol>
    </div>
  );
}

export function Marktteilung() {
  return (
    <Bild viewBox="0 0 340 186" className="io-k4-teilung" notiz="Eigene Skizze mit gleich großen Anteilen an einer unveränderten Gesamtnachfrage." alt="Drei gleich lange Balken stehen für dieselbe gesamte Marktnachfrage. Bei einem, zwei und fünf Unternehmen wird der Anteil des einzelnen Unternehmens immer kleiner.">
      <path d="M10 34v-8H330v8" fill="none" stroke={ink} strokeWidth="1.5" />
      <text x="170" y="17" textAnchor="middle" fontSize="14" fill={ink}>gesamte Marktnachfrage</text>
      {[1, 2, 5].map((n, r) => Array.from({ length: n }, (_, i) => (
        <rect key={`${n}-${i}`} x={10 + (i * 320) / n} y={42 + r * 40} width={320 / n} height="28" fill={i ? 'none' : preis} stroke={i ? leise : preis} strokeWidth="1.5" />
      )))}
      <text x="10" y="174" fontSize="14" fontWeight="600" fill={preis}>Nachfrage pro Unternehmen</text>
    </Bild>
  );
}

/* ---------- 5 · Lupe auf den Berührpunkt, Kurven aus Folie 103 ---------- */

export function Beruehrpunkt() {
  const id = `iok4${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Bild viewBox="214 176 112 112" className="io-k4-lupe" alt="Vergrößerter Ausschnitt um Punkt C: Die Nachfragegerade berührt die Durchschnittskostenkurve bei der Menge X*. Zwischen Preis und Durchschnittskosten bleibt kein Abstand.">
      <defs><clipPath id={id}><circle cx="270" cy="232" r="54" /></clipPath></defs>
      <g clipPath={`url(#${id})`} fill="none">
        <path d="M270 232V300M270 233H200" stroke={ink} strokeWidth="1" strokeDasharray="3 2.5" />
        <path d="M176.72 128.94L447.68 429.76" stroke={ink} strokeWidth="2" />
        <path d="M245.16 138.98C246.16 163.9 247.16 188.82 257.16 209.14C267.16 229.44 282.66 250.36 305.16 260.82C327.66 271.3 361.16 279.3 392.16 271.9" stroke={preis} strokeWidth="2.6" />
      </g>
      <circle cx="270" cy="232" r="54" fill="none" stroke={ink} strokeWidth="1.6" />
      <circle cx="270.5" cy="232" r="3.4" fill={gewinn} />
      <g fontSize="7.6" fill={ink}>
        <text x="277" y="230" fontWeight="600">C</text>
        <text x="258" y="200" fill={preis}>ATC</text>
        <text x="227" y="248">Nachfrage</text>
      </g>
    </Bild>
  );
}

/* ---------- 6 · Abstand von C zu Q, Kurve aus Folie 105 ---------- */

export function AbstandZuQ() {
  return (
    <Bild viewBox="100 122 385 346" className="io-k4-abstand" alt="Auf der Durchschnittskostenkurve liegt C links oberhalb des Minimums Q. Gegenüber Q ist die Menge geringer und der Preis höher.">
      <path d="M176 128V420H480" fill="none" stroke={ink} strokeWidth="2.5" />
      <path d="M176 233H270V420M176 274H357V420" fill="none" stroke={leise} strokeWidth="2" strokeDasharray="6 5" />
      <path d="M245.16 138.98C246.16 163.9 247.16 188.82 257.16 209.14C267.16 229.44 282.66 250.36 305.16 260.82C327.66 271.3 361.16 279.3 392.16 271.9C423.16 264.52 462.16 253.44 491.16 216.52" fill="none" stroke={preis} strokeWidth="5" />
      <Pfeil von={[190, 274]} nach={[190, 233]} ton={gewinn} w={4} kopf={13} />
      <Pfeil von={[357, 405]} nach={[270, 405]} ton={gewinn} w={4} kopf={13} />
      <circle cx="270" cy="232" r="8" fill={ink} />
      <circle cx="357" cy="274" r="8" fill={gewinn} />
      <g fontSize="21" fill={ink}>
        <text x="281" y="225" fontWeight="600">C</text>
        <text x="357" y="258" textAnchor="middle" fontWeight="600" fill={gewinn}>Q</text>
        <text x="420" y="228" fill={preis}>ATC</text>
        <text x="167" y="249" textAnchor="end">Preis<tspan x="167" dy="24">höher</tspan></text>
        <text x="313" y="448" textAnchor="middle">Menge geringer</text>
      </g>
    </Bild>
  );
}

/* ---------- 6 · Ergebnisvergleich (Folie 106) mit Rangstufen ---------- */

const formen = ['Monopolistische Konkurrenz', 'Monopol', 'Vollkommener Wettbewerb'];
const vergleich = [
  ['Menge (gesamt)', preis, [
    [2, 'Größer als im Monopol; kleiner als bei vollkommenem Wettbewerb.'],
    [1, 'Kleiner als bei vollkommenem Wettbewerb und monopolistischer Konkurrenz.'],
    [3, 'Größer als im Monopol und bei monopolistischer Konkurrenz.'],
  ]],
  ['Preis', ink, [
    [2, 'Niedriger als im Monopol; höher als bei vollkommenem Wettbewerb.'],
    [3, 'Höher als bei vollkommenem Wettbewerb und monopolistischer Konkurrenz.'],
    [1, 'Am niedrigsten.'],
  ]],
  ['Gewinn', gewinn, [
    [0, 'Kein Gewinn im langfristigen Gleichgewicht; kleiner monopolistischer Spielraum in der kurzen Frist.'],
    [3, 'Am höchsten.'],
    [0, 'Kein Gewinn.'],
  ]],
];

export function Marktvergleich() {
  return (
    <table className="io-k4-vergleich">
      <caption>Folie 106 · Vergleichsaussagen des Skripts; Nullgewinn im Gleichgewicht bezeichnet fehlende Übergewinne. Die Säulen zeigen nur die Rangfolge.</caption>
      <thead><tr><th scope="col">Kriterium</th>{formen.map(f => <th key={f} scope="col">{f}</th>)}</tr></thead>
      <tbody>
        {vergleich.map(([kriterium, ton, zellen]) => (
          <tr key={kriterium}>
            <th scope="row">{kriterium}</th>
            {zellen.map(([rang, text], i) => (
              <td key={formen[i]} data-form={formen[i]}>
                <svg viewBox="0 0 60 66" aria-hidden="true">
                  <rect x="6" y={62 - rang * 19} width="48" height={rang * 19} fill={ton} opacity=".82" />
                  <path d="M0 63H60" stroke={ink} strokeWidth="2" />
                </svg>
                <span>{text}</span>
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}

/* ---------- 7 · Reaktionsverbundenheit ---------- */

const ich = [200, 218];
const andere = [[104, 124], [200, 80], [296, 124]];

function zwischen(a, b, versatz) {
  const l = Math.hypot(b[0] - a[0], b[1] - a[1]);
  const [ux, uy] = [(b[0] - a[0]) / l, (b[1] - a[1]) / l];
  const punkt = (p, r) => [p[0] + ux * r - uy * versatz, p[1] + uy * r + ux * versatz];
  return [punkt(a, 27), punkt(b, -27)];
}

export function Reaktionsnetz() {
  return (
    <Bild viewBox="0 0 370 322" className="io-k4-netz" alt="Vier Unternehmen innerhalb einer hohen Markteintrittsbarriere. Vom Unternehmer gehen Entscheidungen zu drei Mitbewerbern, deren Reaktionen zu ihm zurückkehren. Auch die Mitbewerber sind untereinander verbunden. Ein weiterer Anbieter bleibt außerhalb der Barriere.">
      <ellipse cx="200" cy="150" rx="160" ry="136" fill="none" stroke={ink} strokeWidth="8" />
      <circle cx="12" cy="150" r="9" fill="none" stroke={leise} strokeWidth="2" strokeDasharray="3 3" />
      <path d="M24 150H34M31 143V157" stroke={leise} strokeWidth="2" />
      {[[0, 1], [1, 2], [0, 2]].map(([a, b]) => {
        const [von, nach] = zwischen(andere[a], andere[b], 0);
        return <line key={`${a}${b}`} x1={von[0]} y1={von[1]} x2={nach[0]} y2={nach[1]} stroke={leise} strokeWidth="1.5" />;
      })}
      {andere.map(m => {
        const [a, b] = zwischen(ich, m, 6);
        const [c, d] = zwischen(m, ich, 6);
        return <g key={m[0]}><Pfeil von={a} nach={b} ton={preis} w={2.6} /><Pfeil von={c} nach={d} ton={gewinn} w={2.6} strich="6 4" /></g>;
      })}
      {andere.map(m => <circle key={m[0]} cx={m[0]} cy={m[1]} r="21" fill="var(--k4-blatt)" stroke={ink} strokeWidth="2.5" />)}
      <circle cx={ich[0]} cy={ich[1]} r="21" fill={preis} />
      <g fontSize="14" fill={ink}>
        <text x="200" y="48" textAnchor="middle">Mitbewerber</text>
        <text x="200" y="259" textAnchor="middle" fontWeight="600">Unternehmer</text>
        <text x="148" y="204" textAnchor="end" fill={preis}>Entscheidung</text>
        <text x="252" y="204" fill={gewinn}>Reaktion</text>
        <text x="200" y="315" textAnchor="middle">Markteintrittsbarriere</text>
      </g>
    </Bild>
  );
}

/* ---------- 8 · Zeichenfläche für Aufgabe 1 ---------- */

export function Zeichenflaeche() {
  return (
    <Bild viewBox="0 0 420 210" className="io-k4-zeichnen" alt="Leeres Achsenkreuz für die eigene Zeichnung, senkrecht der Preis p, waagerecht die Menge x">
      {Array.from({ length: 8 }, (_, i) => <path key={i} d={`M34 ${20 + i * 20}H400`} stroke={leise} strokeDasharray="1 8" strokeWidth="2" strokeLinecap="round" opacity=".6" />)}
      <Pfeil von={[34, 180]} nach={[34, 6]} />
      <Pfeil von={[34, 180]} nach={[410, 180]} />
      <text x="12" y="18" fontSize="18" className="io-k4-ziffer" fontStyle="italic" fill={ink}>p</text>
      <text x="398" y="203" fontSize="18" className="io-k4-ziffer" fontStyle="italic" fill={ink}>x</text>
    </Bild>
  );
}
