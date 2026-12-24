import { C } from './farben.jsx';
import { Bild, F, L, Pfeil, Punkt, T } from './kit.jsx';
import './teil7.css';

/* ---------- Gamma als Überlappung (eigene Darstellung) ---------- */

export function GammaKreise({ g }) {
  const d = 62 * (1 - g);
  return (
    <Bild box="0 0 300 150" label={`Überlappung der beiden Produkte bei Gamma ${String(g).replace('.', ',')}`}
      desc="Zwei Kreise stehen für die Produkte beider Unternehmen. Je größer Gamma, desto stärker überlappen sie.">
      <circle cx={150 - d} cy={78} r={54} fill={C.u1} fillOpacity={0.18} stroke={C.u1} strokeWidth={3} />
      <circle cx={150 + d} cy={78} r={54} fill={C.u2} fillOpacity={0.18} stroke={C.u2} strokeWidth={3} strokeDasharray={g === 1 ? '9 9' : undefined} />
      {g < 1 && <text x={150 - d - (g ? 22 : 0)} y={84} textAnchor="middle" fontSize={18} fontWeight={650} fill={C.t1}>UN 1</text>}
      {g < 1 && <text x={150 + d + (g ? 22 : 0)} y={84} textAnchor="middle" fontSize={18} fontWeight={650} fill={C.t2}>UN 2</text>}
      {g === 1 && <text x={150} y={84} textAnchor="middle" fontSize={18} fontWeight={650} fill={C.ink}>gleich</text>}
    </Bild>
  );
}

/* ---------- Mengenreaktionen für drei Gamma-Werte ---------- */

export function ReaktionenGamma() {
  const k = 1.8;
  const p = (x2, x1) => [62 + x2 * k, 330 - x1 * k];
  const paare = [[1, C.muted, '6 5', 53.333], [0.5, null, undefined, 64], [0, C.muted, '2 5', 80]];
  return (
    <Bild box="0 0 456 372" label="Mengenreaktionen beider Unternehmen für Gamma gleich 1, 0,5 und 0"
      desc="Waagerecht x₂, senkrecht x₁. Alle Reaktionskurven von Unternehmen 1 beginnen bei der Monopolmenge 80. Für Gamma 1 fallen sie am steilsten, für Gamma 0 verlaufen sie waagerecht. Die Schnittpunkte wandern von 53,3 über 64 zu 80 Stück je Unternehmen.">
      <Pfeil p={[[62, 330], [440, 330]]} />
      <Pfeil p={[[62, 330], [62, 14]]} />
      {paare.map(([g, c, d]) => {
        const ende = g === 1 ? [160, 0] : [168, 80 - g * 84];
        return (
          <g key={g}>
            <L p={[p(0, 80), p(...ende)]} c={c ?? C.u1} w={c ? 2 : 3.6} d={d} />
            <L p={[p(80, 0), p(ende[1], ende[0])]} c={c ?? C.u2} w={c ? 2 : 3.6} d={d} />
          </g>
        );
      })}
      <Pfeil p={[p(56, 56), p(61.5, 61.5)]} w={2} k={7} />
      <Pfeil p={[p(67, 67), p(77, 77)]} w={2} k={7} />
      {paare.map(([g, , , m]) => <Punkt key={g} x={p(m, m)[0]} y={p(m, m)[1]} r={g === 0.5 ? 7 : 5.5} />)}
      <T x={146} y={256} a="end" w={600}>53,3</T>
      <T x={190} y={222} w={650}>64</T>
      <T x={218} y={176} w={600}>80 = Monopolmenge</T>
      <T x={376} y={191} s={16}>γ = 0</T>
      <T x={372} y={266} s={16} w={650} c={C.t1}>γ = 0,5</T>
      <T x={360} y={318} s={16}>γ = 1</T>
      <T x={286} y={228} c={C.t1} w={650}>UN 1</T>
      <T x={138} y={60} c={C.t2} w={650}>UN 2</T>
      <T x={52} y={192} a="end">80</T>
      <T x={206} y={354} a="middle">80</T>
      <T x={52} y={26} a="end" i>x₁</T>
      <T x={440} y={356} a="end" i>x₂</T>
    </Bild>
  );
}

/* ---------- Zwei ungleiche Märkte (eigene Darstellung nach Folie 177) ---------- */

export function ZweiMaerkte() {
  const markt = (x0, a, ende, gk, n, c, t) => (
    <g>
      <Pfeil p={[[x0, 200], [x0 + 172, 200]]} />
      <Pfeil p={[[x0, 200], [x0, 22]]} />
      <L p={[[x0, a], [x0 + ende, 200]]} c={c} w={3.6} />
      <L p={[[x0, gk], [x0 + 160, gk]]} c={C.muted} d w={1.6} />
      <T x={x0 - 8} y={a + 6} a="end" c={t} w={650}>a{n}</T>
      <T x={x0 - 8} y={gk + 6} a="end" s={15}>GK{n}</T>
      <T x={x0 + 44} y={36} c={t} w={650}>Unternehmen {n === '₁' ? 1 : 2}</T>
      <T x={x0 + 84} y={222} a="middle" c={t}>Steigung b{n}</T>
    </g>
  );
  return (
    <Bild box="0 0 480 268" label="Zwei Preis-Absatz-Funktionen mit unterschiedlichem Reservationspreis, Steigungsmaß und unterschiedlichen Grenzkosten"
      desc="Links eine steile Preis-Absatz-Funktion mit hohem a₁, rechts eine flachere mit niedrigerem a₂. Beide Märkte beeinflussen einander nur mit dem Gewicht Gamma.">
      {markt(48, 52, 118, 158, '₁', C.u1, C.t1)}
      {markt(296, 92, 162, 144, '₂', C.u2, C.t2)}
      <Pfeil p={[[128, 244], [372, 244]]} c={C.purple} w={2.4} beide />
      <T x={250} y={250} a="middle" c={C.tp} w={650}>&nbsp;Einfluss × γ&nbsp;</T>
    </Bild>
  );
}

/* ---------- Marktformen an der gemeinsamen Nachfrage ---------- */

export function MarktformenKurve({ art }) {
  const p = (x, y) => [62 + x * 1.9, 304 - y * 2.7];
  const punkt = (x, y, c) => <Punkt x={p(x, y)[0]} y={p(x, y)[1]} c={c} r={6.5} />;
  return (
    <Bild box="0 0 486 340" label="Preis und Gesamtmenge der Marktformen im Preis-Mengen-Diagramm"
      desc={art === 'pd'
        ? 'Auf der gemeinsamen Nachfragegeraden liegen Monopol mit 80 Stück zu 60 Euro, Cournot mit 106,6 Stück zu 46,67 Euro und vollkommener Wettbewerb mit 160 Stück zu 20 Euro. Das Oligopol mit Produktdifferenzierung liegt mit 128 Stück zu 52 Euro oberhalb dieser Geraden.'
        : 'Auf der gemeinsamen Nachfragegeraden liegen Monopol 80 zu 60, Cournot 106,6 zu 46,67, Stackelberg 120 zu 40 und vollkommener Wettbewerb 160 zu 20.'}>
      <Pfeil p={[[62, 304], [470, 304]]} />
      <Pfeil p={[[62, 304], [62, 14]]} />
      <L p={[p(0, 100), p(200, 0)]} w={3} c={C.soft} />
      <L p={[p(0, 20), p(205, 20)]} c={C.muted} d w={1.6} />
      {art === 'pd' && <L p={[p(128, 36), p(128, 52)]} c={C.purple} d="3 4" w={2.4} />}
      {punkt(80, 60, C.u1)}
      {punkt(106.6, 46.67, C.u1)}
      {punkt(160, 20, C.u1)}
      {art === 'pd' ? punkt(128, 52, C.purple) : punkt(120, 40, C.purple)}
      <T x={226} y={132} w={600}>Monopol 80 | 60 €</T>
      <T x={250} y={196} a="end" w={600}>Cournot 106,6 | 46,67 €</T>
      <T x={478} y={276} a="end" w={600} s={16}>Vollk. Wettbewerb 160 | 20 €</T>
      {art === 'pd'
        ? <T x={318} y={166} c={C.tp} w={650}>mit PD 128 | 52 €</T>
        : <T x={304} y={190} c={C.tp} w={650} s={16}>Stackelberg 120 | 40 €</T>}
      <T x={78} y={34} c={C.soft} s={16}>p = 100 − 0,5 x</T>
      <T x={52} y={40} a="end">100</T>
      <T x={52} y={256} a="end">GK</T>
      <T x={52} y={20} a="end" i>p</T>
      <T x={470} y={328} a="end" i>x gesamt</T>
    </Bild>
  );
}

/* ---------- Stackelberg-Mengen als Anteile von (a − GK)/b ---------- */

export function MengenAufteilung() {
  return (
    <Bild box="0 0 470 132" label="Aufteilung der Konkurrenzmenge im Stackelberg-Modell bei gleichen Grenzkosten"
      desc="Die ganze Länge steht für (a − GK)/b, die Menge bei vollkommener Konkurrenz. Der Führer bietet die Hälfte an, der Folger ein Viertel, das letzte Viertel wird nicht angeboten.">
      <rect x={4} y={40} width={230} height={50} fill={C.u1} fillOpacity={0.3} />
      <rect x={236} y={40} width={114} height={50} fill={C.u2} fillOpacity={0.3} />
      <rect x={352} y={40} width={114} height={50} fill="none" stroke={C.muted} strokeWidth={1.6} strokeDasharray="5 4" />
      <text x={119} y={71} textAnchor="middle" fontSize={17} fontWeight={650} fill={C.ink}>Führer ½</text>
      <text x={293} y={71} textAnchor="middle" fontSize={17} fontWeight={650} fill={C.ink}>Folger ¼</text>
      <text x={409} y={71} textAnchor="middle" fontSize={15} fill={C.soft}>nicht angeb.</text>
      <Pfeil p={[[6, 24], [464, 24]]} c={C.muted} beide k={7} />
      <T x={235} y={18} a="middle" s={16}>(a − GK)/b = 1</T>
      <Pfeil p={[[6, 104], [348, 104]]} c={C.ink} beide k={7} />
      <T x={177} y={126} a="middle" w={650}>Gesamtmenge ¾</T>
    </Bild>
  );
}

/* ---------- Rangfolgen von Menge und Gewinn ---------- */

export function Rangwechsel() {
  const reihen = [
    ['Vollk. Konkurrenz', '1', 1, '0', 0, C.muted],
    ['Stackelberg', '3/4', 0.75, '3/16', 0.1875, C.purple],
    ['Cournot', '2/3', 0.6667, '2/9', 0.2222, C.u1],
    ['Monopol', '1/2', 0.5, '1/4', 0.25, C.orange],
  ];
  return (
    <Bild box="-14 0 500 306" label="Rangfolgen der Marktformen nach Gesamtmenge und Gesamtgewinn"
      desc="Links die Gesamtmenge als Vielfaches von (a − GK)/b: vollkommene Konkurrenz 1, Stackelberg 3/4, Cournot 2/3, Monopol 1/2. Rechts der Gesamtgewinn als Vielfaches von (a − GK)²/b: Monopol 1/4, Cournot 2/9, Stackelberg 3/16, vollkommene Konkurrenz 0. Die Reihenfolge kehrt sich um.">
      <T x={170} y={20} a="end" w={650}>Gesamtmenge</T>
      <T x={318} y={20} w={650}>Gesamtgewinn</T>
      <T x={170} y={40} a="end" c={C.soft} s={14}>× (a − GK)/b</T>
      <T x={318} y={40} c={C.soft} s={14}>× (a − GK)²/b</T>
      {reihen.map(([name, mt, m, gt, g, c]) => {
        const yl = 76 + (1 - m) * 400;
        const yr = 76 + (0.25 - g) * 800;
        return (
          <g key={name}>
            <L p={[[180, yl], [308, yr]]} c={c} w={3} />
            <Punkt x={180} y={yl} c={c} r={5} />
            <Punkt x={308} y={yr} c={c} r={5} />
            <T x={168} y={yl + 6} a="end" s={16}>{name} <tspan fontWeight={700}>{mt}</tspan></T>
            <T x={320} y={yr + 6} s={16}><tspan fontWeight={700}>{gt}</tspan> {name}</T>
          </g>
        );
      })}
    </Bild>
  );
}

/* ---------- Wohlfahrtsvergleich, Folie 197 ---------- */

const w = (x, y) => [50 + x * 2, 344 - y * 1.65];
const N = { H: w(63.347, 125.987), G: w(81.997, 112.067), F: w(98.337, 93.467), E: w(116.997, 76.777), D: w(63.347, 76.777), C: w(81.997, 76.777), B: w(98.337, 76.777), A: w(0, 182.517) };
const VERLUST = { HDE: [N.H, N.D, N.E], GCE: [N.G, N.C, N.E], FBE: [N.F, N.B, N.E] };
const VFARBE = { HDE: C.orange, GCE: C.u1, FBE: C.purple };

export function Wohlfahrt() {
  const marke = (buchstabe, x, y, a) => <T key={buchstabe} x={x} y={y} a={a} w={700}>{buchstabe}</T>;
  return (
    <Bild box="0 0 470 384" label="Wohlfahrtsvergleich von Monopol, Cournot, Stackelberg und vollkommener Konkurrenz"
      desc="Fallende Nachfrage, konstante Grenzkosten, Preis- und Mengenmarken für Monopol, Cournot, Stackelberg und vollkommene Konkurrenz; Verlustdreiecke HDE, GCE und FBE liegen ineinander und enden alle in E.">
      <Pfeil p={[[50, 344], [458, 344]]} />
      <Pfeil p={[[50, 344], [50, 18]]} />
      {Object.keys(VERLUST).map(k => <F key={k} p={VERLUST[k]} c={VFARBE[k]} o={0.24} rand={1.6} />)}
      {[[63.347, 125.987], [81.997, 112.067], [98.337, 93.467]].map(([x, y]) => <L key={x} p={[w(0, y), w(x, y), w(x, 0)]} c={C.muted} d w={1.2} />)}
      <L p={[w(116.997, 76.777), w(116.997, 0)]} c={C.muted} d w={1.2} />
      <L p={[w(0.997, 182.517), w(164.627, 34.387)]} c={C.u1} w={3.4} />
      <L p={[w(0, 76.787), w(201.017, 76.777)]} c={C.bad} w={3} />
      {marke('A', 58, 40)}
      {marke('H', N.H[0] + 6, N.H[1] - 6)}
      {marke('G', N.G[0] + 6, N.G[1] - 6)}
      {marke('F', N.F[0] + 6, N.F[1] - 6)}
      {marke('E', N.E[0] + 7, N.E[1] - 7)}
      {marke('D', N.D[0] - 5, N.D[1] + 19, 'end')}
      {marke('C', N.C[0] - 5, N.C[1] + 19, 'end')}
      {marke('B', N.B[0] - 5, N.B[1] + 19, 'end')}
      {[['xᴹ', 63.347], ['xᶜ', 81.997], ['xˢ', 98.337], ['xᵛ·ᴷ', 116.997]].map(([t, x]) => <T key={t} x={w(x, 0)[0]} y={368} a="middle">{t}</T>)}
      {[['pᴹ', 125.987], ['pᶜ', 112.067], ['pˢ', 93.467], ['pᵛ·ᴷ', 76.777]].map(([t, y]) => <T key={t} x={43} y={w(0, y)[1] + 6} a="end">{t}</T>)}
      <T x={458} y={208} a="end" c={C.tb} w={600}>Grenzkosten</T>
      <T x={458} y={304} a="end" c={C.t1} w={600} s={16}>Nachfrage = Durchschnittserlös</T>
      <T x={458} a="end" y={334} c={C.muted} s={15}>Grenzerlös (Quellbeschriftung)</T>
      <T x={14} y={20} i>p</T>
      <T x={456} y={368} a="end" i>x</T>
    </Bild>
  );
}

export function Verlustbild({ flaeche }) {
  return (
    <svg viewBox="146 112 176 130" className="v2-io1-svg" aria-hidden="true">
      <L p={[w(45, 142.7), w(135, 61.2)]} c={C.u1} w={2.4} />
      <L p={[w(45, 76.777), w(135, 76.777)]} c={C.bad} w={2.4} />
      {flaeche && <F p={VERLUST[flaeche]} c={VFARBE[flaeche]} o={0.45} rand={2} />}
      {flaeche && [...flaeche].map((b, i) => <T key={b} x={N[b][0] + (i === 1 ? -5 : 5)} y={N[b][1] + (i === 1 ? 14 : -5)} a={i === 1 ? 'end' : 'start'} s={14} w={700}>{b}</T>)}
      {!flaeche && <Punkt x={N.E[0]} y={N.E[1]} r={5} />}
      {!flaeche && <T x={N.E[0] + 6} y={N.E[1] - 6} s={14} w={700}>E</T>}
    </svg>
  );
}

/* ---------- Nachfrage wechselt vollständig (eigene Darstellung nach Folie 199) ---------- */

export function Nachfragewechsel({ schritt }) {
  const [p1, p2, n1] = { 1: [44, 34, 5], 2: [44, 34, 10], 3: [44, 56, 0], 4: [92, 98, 0] }[schritt];
  const reihe = (n, x) => Array.from({ length: n }, (_, i) => <circle key={`${x}${i}`} cx={x + (i % 5) * 15} cy={134 + Math.floor(i / 5) * 16} r={5.4} fill={C.ink} fillOpacity={0.75} />);
  return (
    <svg viewBox="0 0 220 164" className="v2-io1-svg" aria-hidden="true">
      <line x1={10} y1={116} x2={210} y2={116} stroke={C.line} strokeWidth={1.4} />
      <rect x={24} y={p1} width={68} height={116 - p1} fill={C.u1} fillOpacity={0.2} />
      <rect x={128} y={p2} width={68} height={116 - p2} fill={C.u2} fillOpacity={0.2} />
      <L p={[[24, p1], [92, p1]]} c={C.u1} w={5} />
      <L p={[[128, p2], [196, p2]]} c={C.u2} w={5} />
      <T x={58} y={18} a="middle" c={C.t1} w={650} s={15}>UN 1</T>
      <T x={162} y={18} a="middle" c={C.t2} w={650} s={15}>UN 2</T>
      {reihe(n1, 28)}
      {reihe(10 - n1, 132)}
      {schritt === 4 && <Pfeil p={[[110, 34], [110, 104]]} c={C.bad} w={3} k={11} />}
    </svg>
  );
}
