import { C, pts } from './farben.jsx';
import { Bild, Bogen, F, L, Pfeil, Punkt, T } from './kit.jsx';

/* ---------- Nachfrage als Sprungstelle (eigene Darstellung nach Folie 201) ---------- */

export function NachfrageSprung() {
  return (
    <Bild box="0 0 392 352" label="Nachfrage nach Unternehmen 1 bei gegebenem Preis von Unternehmen 2"
      desc="Preis p₁ senkrecht, Menge x₁ waagerecht. Oberhalb von p₂ liegt die Nachfrage auf der Achse bei null. Genau bei p₂ liegt sie bei der halben Marktmenge. Unterhalb von p₂ folgt sie der gesamten Marktnachfrage.">
      <F p={[[62, 52], [172, 150], [62, 150]]} c={C.muted} o={0.08} />
      <L p={[[62, 52], [172, 150]]} c={C.muted} d />
      <Pfeil p={[[62, 320], [380, 320]]} />
      <Pfeil p={[[62, 320], [62, 14]]} />
      <L p={[[62, 150], [215, 150]]} c={C.muted} d="3 5" w={1.2} />
      <L p={[[62, 24], [62, 143]]} c={C.u1} w={6} />
      <L p={[[176, 154], [350, 309]]} c={C.u1} w={4} />
      <Punkt x={62} y={150} c={C.u1} offen />
      <Punkt x={117} y={150} c={C.u1} r={6} />
      <Punkt x={172} y={150} c={C.u1} offen />
      <T x={50} y={26} a="end" i>p₁</T>
      <T x={380} y={344} a="end" i>x₁</T>
      <T x={50} y={57} a="end" w={600}>a</T>
      <T x={50} y={156} a="end" w={600}>p₂</T>
      <T x={76} y={128} c={C.t1} w={600}>null</T>
      <T x={117} y={178} a="middle" c={C.t1} w={600}>Hälfte</T>
      <T x={228} y={190} c={C.t1} w={600}>gesamte Menge</T>
    </Bild>
  );
}

export function Anteil({ u1 }) {
  return (
    <div className="v2-io1-anteil" role="img" aria-label={`Anteil an der zulässigen Nachfrage: Unternehmen 1 ${u1} %, Unternehmen 2 ${100 - u1} %`}>
      {u1 > 0 && <span className="u1" style={{ width: `${u1}%` }}>UN 1 · {u1} %</span>}
      {u1 < 100 && <span className="u2" style={{ width: `${100 - u1}%` }}>UN 2 · {100 - u1} %</span>}
    </div>
  );
}

/* ---------- Unterbietungstreppe bis GK (eigene Darstellung nach Folien 202–203) ---------- */

export function Treppe() {
  const y = [50, 72, 92, 111, 129, 146, 162, 176];
  return (
    <Bild box="0 0 470 246" label="Wechselseitige Unterbietung bis zu den Grenzkosten"
      desc="Unternehmen 1 und 2 unterbieten einander abwechselnd in kleiner werdenden Stufen. Die Treppe endet an der waagerechten Grenzkostenlinie, dort gilt p₁ = p₂ = GK und der Überschussgewinn ist null.">
      <F p={[[30, 190], [460, 190], [460, 236], [30, 236]]} c={C.bad} o={0.09} />
      {y.map((h, i) => (
        <g key={h}>
          <L p={[[36 + i * 44, h], [80 + i * 44, h]]} c={i % 2 ? C.u2 : C.u1} w={5} />
          <L p={[[80 + i * 44, h + 4], [80 + i * 44, (y[i + 1] ?? 190) - 4]]} c={C.muted} d="2 4" w={1.4} />
        </g>
      ))}
      <L p={[[30, 190], [460, 190]]} w={2} />
      <Punkt x={425} y={190} r={7} />
      <T x={36} y={36} c={C.t1} w={600}>Unternehmen 1</T>
      <T x={90} y={63} c={C.t2} w={600}>Unternehmen 2 unterbietet</T>
      <T x={462} y={144} a="end" w={600}>p₁ = p₂ = GK</T>
      <T x={26} y={196} a="end" w={600} s={15}>GK</T>
      <T x={36} y={221} c={C.tb}>darunter: Verkauf mit Verlust</T>
    </Bild>
  );
}

/* ---------- Preisreaktionen: Folien 206–208, 223 und Aufgabe 4 d ---------- */

const RF1 = [[89.626, 299.846], [158.629, 299.846], [356.084, 102.187], [420.837, 102.544]];
const RF2 = [[159.496, 369.94], [159.003, 305.813], [159.496, 303.637], [358.413, 101.252], [359.314, 96.339], [359.314, 52.224]];
const OVALE = [
  'M 362.204 100.317 C 362.204 90.525 377.113 82.586 395.507 82.586 C 413.884 82.586 428.793 90.525 428.793 100.317 C 428.793 110.109 413.884 118.048 395.507 118.048 C 377.113 118.048 362.204 110.109 362.204 100.317',
  'M 87.331 297.568 C 87.331 287.776 102.24 279.837 120.634 279.837 C 139.028 279.837 153.937 287.776 153.937 297.568 C 153.937 307.36 139.028 315.299 120.634 315.299 C 102.24 315.299 87.331 307.36 87.331 297.568',
  'M 160.363 303.671 C 153.206 296.82 194.04 242.386 251.585 182.087 C 309.13 121.788 361.592 78.438 368.766 85.289 C 375.923 92.123 335.089 146.557 277.544 206.856 C 219.999 267.172 167.537 310.505 160.363 303.671',
];

function Achsen() {
  return (
    <g>
      <Pfeil p={[[90, 370], [440, 370]]} />
      <Pfeil p={[[90, 370], [90, 26]]} />
      <T x={78} y={34} a="end" i>p₁</T>
      <T x={456} y={394} a="end" i>p₂</T>
    </g>
  );
}

function Winkel45({ beschriftet = true }) {
  return (
    <g>
      <L p={[[167.911, 302.005], [250.14, 302.005]]} c={C.muted} d w={1.2} />
      {beschriftet && <path d="M 200.619 257.822 C 217.619 264.01 230.658 280.721 234.925 301.75" fill="none" stroke={C.muted} strokeWidth={1.2} />}
      {beschriftet && <T x={189} y={296} c={C.muted} s={16}>45°</T>}
      {beschriftet && <T x={262} y={322} c={C.muted} s={16}>Symmetrische</T>}
      {beschriftet && <T x={262} y={342} c={C.muted} s={16}>Reaktion</T>}
      {beschriftet && <Pfeil p={[[258, 312], [236, 296]]} c={C.muted} w={1.2} k={7} />}
    </g>
  );
}

function Nummern({ bis = 3 }) {
  return (
    <g>
      <T x={402} y={90} c={C.t1} w={650} s={20}>①</T>
      <T x={276} y={214} c={C.t1} w={650} s={20}>②</T>
      {bis > 2 && <T x={106} y={286} c={C.t1} w={650} s={20}>③</T>}
    </g>
  );
}

const PREISRAUM = {
  ein: ['Preisreaktion von Unternehmen 1', 'RF₁ für Unternehmen 1. p₂ horizontal, p₁ vertikal. Unterer Abschnitt auf Höhe der Grenzkosten GK₁ = GK₂, diagonaler Abschnitt minimaler Unterbietung unter 45°, oberer Abschnitt auf Höhe des Monopolpreises pₘ. Die Nummern 1 bis 3 markieren die Bereiche.'],
  beide: ['Preisreaktionen beider Unternehmen', 'Zur Reaktion RF₁ von Unternehmen 1 kommt die gegenläufig gelesene Reaktion RF₂ von Unternehmen 2. Gleiche Grenzkosten und gleiche Monopolpreise auf beiden Achsen; die geringe Unterbietung ε ist schematisch.'],
  bereiche: ['Die drei Reaktionsbereiche hervorgehoben', 'RF₁ und RF₂ wie zuvor. Drei Ovale umschließen den oberen waagerechten, den diagonalen und den unteren waagerechten Abschnitt.'],
  blatt: ['Abgebildete Reaktionsfunktion der Vertiefungsaufgabe 4 d', 'Reaktionsfunktion von Unternehmen 1 bei homogenen Gütern: unterer Abschnitt bei p₁ = GK₁ = GK₂ für p₂ unter GK, 45°-Diagonale p₂ − ε für GK ≤ p₂ ≤ pₘ, oberer Abschnitt pₘ für p₂ über pₘ. Symmetrische Reaktion mit 45°-Winkel markiert.'],
  sub: ['Quersubventionierter Preis unter Grenzkosten', 'Die Preisreaktion von Unternehmen 1 hat einen unter GK₁ abgesenkten unteren Abschnitt; die Reaktion RF₂ ist unverändert. Ein Doppelpfeil zwischen GK₁ und dem abgesenkten Preis markiert den Subventionsbedarf.'],
};

export function Preisraum({ art }) {
  const [label, desc] = PREISRAUM[art];
  const zwei = art === 'beide' || art === 'bereiche' || art === 'sub';
  const sub = art === 'sub';
  const blatt = art === 'blatt';
  return (
    <Bild box={sub ? '-14 6 484 440' : '-14 6 484 402'} label={label} desc={desc}>
      <Achsen />
      <L p={[[88.725, 302.566], [159.003, 302.566]]} c={C.muted} d w={1.2} />
      <L p={[[90.493, 102.187], [356.084, 102.187]]} c={C.muted} d w={1.2} />
      {zwei && <L p={[[355.574, 369.937], [356.611, 102.544]]} c={C.muted} d w={1.2} />}
      {zwei && <L p={RF2} c={C.u2} w={3.4} />}
      {!sub && <L p={RF1} c={C.u1} w={3.4} />}
      {sub && <L p={[[88.725, 326.944], [157.728, 326.944]]} c={C.u1} w={3.4} />}
      {sub && <L p={[[136.189, 326.944], [358.039, 96.849], [358.974, 102.952], [423.812, 102.544]]} c={C.u1} w={3.4} />}
      <Winkel45 beschriftet={art !== 'bereiche'} />
      {!blatt && <T x={80} y={sub ? 303 : 308} a="end" s={sub ? 17 : 16}>{sub ? 'GK₁' : 'GK₁=GK₂'}</T>}
      <T x={80} y={108} a="end">pₘ</T>
      {zwei && <L p={[[159, 370], [159, 377]]} />}
      {zwei && <L p={[[355.6, 370], [355.6, 377]]} />}
      {zwei && <T x={159} y={396} a="middle" s={16}>GK₂ = GK₁</T>}
      {zwei && <T x={355.6} y={396} a="middle">pₘ</T>}
      {!blatt && <T x={194} y={196} c={C.t1} w={650} s={19}>RF₁</T>}
      {!blatt && <Pfeil p={[[222, 201], [240, 216]]} c={C.u1} w={1.3} k={7} />}
      {zwei && <T x={378} y={62} c={C.t2} w={650} s={19}>RF₂</T>}
      {zwei && <Pfeil p={[[376, 64], [361, 76]]} c={C.u2} w={1.3} k={7} />}
      {!blatt && <Nummern bis={sub ? 2 : 3} />}
      {art === 'bereiche' && OVALE.map(d => <path key={d} d={d} fill={C.purple} fillOpacity={0.1} stroke={C.purple} strokeWidth={1.8} />)}
      {blatt && (
        <g>
          <T x={80} y={296} a="end" w={600} s={15}>p₁ = GK₁</T>
          <T x={80} y={315} a="end" w={600} s={15}>= GK₂</T>
          <T x={462} y={84} a="end" c={C.t1} s={16}>pₘ, für p₂ &gt; pₘ</T>
          <T x={266} y={238} c={C.t1} s={16}>p₂ − ε,</T>
          <T x={266} y={258} c={C.t1} s={16}>für GK ≤ p₂ ≤ pₘ</T>
          <T x={98} y={330} c={C.t1} s={16}>GK, für p₂ &lt; GK</T>
          <T x={238} y={194} a="middle" c={C.t1} w={600} s={16} r={-45}>Reaktionsfunktion UN 1</T>
        </g>
      )}
      {sub && (
        <g>
          <Pfeil p={[[111, 303.5], [111, 326]]} c={C.bad} w={2.4} k={7} beide />
          <T x={104} y={150} c={C.tb} w={600} s={16}>Subventionsbedarf</T>
          <Pfeil p={[[120, 158], [112, 296]]} c={C.bad} w={1.3} k={7} />
          <T x={-8} y={434} c={C.t1} w={600} s={16}>Quersubventionierter Preis</T>
          <Pfeil p={[[96, 418], [104, 334]]} c={C.u1} w={1.3} k={7} />
        </g>
      )}
    </Bild>
  );
}

// Vergrößerung der Stelle p₂ = GK (eigene Darstellung zum Randfehler, Folie 205)
export function Randstelle() {
  return (
    <Bild box="0 0 384 246" label="Vergrößerte Stelle p₂ = GK der gedruckten Reaktionsfunktion"
      desc="Links von p₂ = GK verläuft die Reaktion auf Höhe GK. Genau bei p₂ = GK liefert der mittlere Zweig den tieferen Wert GK − ε. Der Abstand zwischen beiden Höhen ist ε.">
      <L p={[[180, 28], [180, 208]]} c={C.muted} d w={1.2} />
      <L p={[[52, 110], [372, 110]]} c={C.muted} d w={1.2} />
      <L p={[[52, 110], [172, 110]]} c={C.u1} w={4} />
      <L p={[[180, 150], [302, 28]]} c={C.u1} w={4} />
      <Punkt x={180} y={110} c={C.u1} r={6} offen />
      <Punkt x={180} y={150} c={C.bad} r={7} />
      <Pfeil p={[[158, 114], [158, 149]]} c={C.bad} beide k={7} />
      <T x={146} y={138} a="end" c={C.tb} w={600}>ε</T>
      <T x={42} y={116} a="end" w={600}>GK</T>
      <T x={196} y={168} c={C.tb} w={600}>Zweig: GK − ε</T>
      <T x={62} y={94} c={C.t1}>p₁ = GK</T>
      <T x={300} y={58} c={C.t1}>p₂ − ε</T>
      <T x={180} y={232} a="middle" w={600}>p₂ = GK</T>
    </Bild>
  );
}

/* ---------- Preisprozess, Folie 209 ---------- */

const FLAECHEN = [
  { p: [[89.93, 155.822], [197.724, 155.822], [197.724, 238.748], [89.93, 238.748]], c: C.u1 },
  { p: [[89.672, 176.188], [220.368, 177.463], [220.368, 238.034], [90.309, 238.663]], c: C.orange },
  { p: [[89.672, 192.134], [239.493, 193.409], [239.493, 237.388], [90.309, 238.034]], c: C.u2 },
  { p: [[89.034, 210.613], [258.618, 209.984], [257.972, 238.034], [89.672, 239.938]], c: C.warn },
];

export function Preisprozess() {
  return (
    <Bild box="26 6 500 402" label="Bertrand im Angebots-Nachfrage-Diagramm"
      desc="Fallende Nachfrage, waagerechte Grenzkosten, Monopolpreis pₘ und Monopolmenge xₘ, vier überlagerte Gewinnflächen und Endpunkt x* am Schnitt von Nachfrage und Grenzkosten. Preisniveaus 1, 2 sowie 3 und 4 sind mit Pfeilen nach rechts herausgeführt.">
      <Pfeil p={[[90, 370], [440, 370]]} />
      <Pfeil p={[[90, 370], [90, 26]]} />
      <T x={80} y={34} a="end" i>p₁</T>
      <T x={448} y={394} a="end" i>x</T>
      {FLAECHEN.map(f => <F key={f.c} {...f} o={0.2} rand={0.8} />)}
      <L p={[[89.93, 155.822], [197.724, 155.822], [197.69, 368.446]]} c={C.muted} d w={1.2} />
      <L p={[[89.93, 176.834], [218.464, 176.834], [218.464, 369.893]]} c={C.muted} d w={1.2} />
      <L p={[[288.249, 369.893], [288.249, 240.278]]} c={C.muted} d w={1.2} />
      <Pfeil p={[[199, 155.8], [452, 155.8]]} c={C.u1} d w={1.3} k={7} />
      <Pfeil p={[[220, 176.8], [452, 176.8]]} c={C.orange} d w={1.3} k={7} />
      <Pfeil p={[[241, 193.4], [430, 194.4], [430, 222], [452, 222]]} c={C.u2} d w={1.3} k={7} />
      <L p={[[91.695, 59.721], [369.866, 311.542]]} c={C.u1} w={3.4} />
      <L p={[[89.93, 238.748], [390.062, 238.748]]} w={3} />
      <Pfeil p={[[288.25, 100], [288.25, 235]]} w={2.6} k={11} />
      <T x={304} y={88} a="middle" w={650}>Ende des Prozesses</T>
      <T x={80} y={159} a="end">pₘ</T>
      <T x={80} y={182} a="end">p₂−ε</T>
      <T x={80} y={245} a="end">GK</T>
      <T x={197.7} y={394} a="middle">xₘ</T>
      <T x={288.2} y={394} a="middle">x*</T>
      <T x={520} y={334} a="end" c={C.t1} w={600} s={16}>Nachfragefunktion</T>
      <T x={296} y={360} c={C.muted} s={16}>Grenzerlös</T>
      <T x={460} y={162} c={C.t1} w={650}>①</T>
      <T x={460} y={184} c={C.orange} w={650}>②</T>
      <T x={460} y={228} c={C.t2} w={650}>③ / ④</T>
      {[[182, 172, 1], [206, 192, 2], [226, 209, 3], [245, 231, 4]].map(([x, y, n]) => <T key={n} x={x} y={y} s={14} w={700}>{n}</T>)}
    </Bild>
  );
}

// Einzelbild derselben Zeichnung mit nur den genannten Flächen
export function PreisprozessBild({ zeigt = [] }) {
  return (
    <svg viewBox="70 40 320 344" className="v2-io1-svg" aria-hidden="true">
      <L p={[[90, 44], [90, 370], [384, 370]]} w={2} />
      <L p={[[91.695, 59.721], [369.866, 311.542]]} c={C.u1} w={3} />
      <L p={[[89.93, 238.748], [384, 238.748]]} w={3} />
      {zeigt.map(n => <F key={n} p={FLAECHEN[n - 1].p} c={FLAECHEN[n - 1].c} o={0.45} rand={2} />)}
      {zeigt.length === 0 && <Punkt x={288.2} y={238.7} r={11} />}
      {zeigt.length === 0 && <L p={[[288.2, 252], [288.2, 370]]} c={C.muted} d w={2} />}
    </svg>
  );
}

/* ---------- Best-Preis-Garantie (eigene Darstellung nach Folien 210–211) ---------- */

export function Preisspur() {
  return (
    <Bild box="0 0 470 214" label="Effektive Preise beider Unternehmen während der Best-Preis-Garantie"
      desc="Beide Preise beginnen bei 100 Euro. Im ersten Schritt senkt Unternehmen 1 um 2 Euro. Im zweiten Schritt zahlt Unternehmen 2 seinen Kunden 2 Euro zurück, sein effektiver Preis fällt auf dasselbe Niveau. Danach verlaufen beide Preise gleich.">
      <F p={[[130, 66], [250, 66], [250, 144], [130, 144]]} c={C.u1} o={0.12} />
      <L p={[[20, 60], [130, 60], [130, 144], [455, 144]]} c={C.u1} w={4} />
      <L p={[[20, 67], [250, 67], [250, 151], [455, 151]]} c={C.u2} w={4} />
      <Pfeil p={[[190, 74], [190, 138]]} beide k={7} />
      <T x={200} y={112} w={650}>2 €</T>
      <T x={20} y={46} w={650}>100 € je Stück</T>
      <T x={455} y={178} a="end" w={650}>beide 2 € tiefer</T>
      <T x={262} y={100} c={C.t2} w={600}>Erstattung an die</T>
      <T x={262} y={121} c={C.t2} w={600}>eigenen Kunden</T>
      <T x={20} y={122} c={C.t1} w={600}>Preis-</T>
      <T x={20} y={143} c={C.t1} w={600}>senkung</T>
      {[[130, 1], [250, 2], [300, 3]].map(([x, n]) => (
        <g key={n}>
          <line x1={x} y1={n === 3 ? 158 : 160} x2={x} y2={188} stroke={C.line} strokeWidth={1.4} />
          <circle cx={x} cy={198} r={12} fill={C.ink} />
          <text x={x} y={203.5} textAnchor="middle" fontSize={15} fontWeight={650} fill={C.sheet}>{n}</text>
        </g>
      ))}
    </Bild>
  );
}

/* ---------- Produktdifferenzierung ---------- */

export function Produktraum() {
  return (
    <Bild box="0 0 470 322" label="Vertikale und horizontale Produktdifferenzierung als zwei Richtungen"
      desc="Senkrecht steigen Funktion und Qualität vom BMW 3er über den 5er zum 7er. Waagerecht liegen drei Varianten auf gleicher Qualitätshöhe, die sich in Geschmack, Look and Feel unterscheiden.">
      <Pfeil p={[[56, 280], [56, 18]]} w={2} />
      <Pfeil p={[[56, 280], [460, 280]]} w={2} />
      <T x={36} y={150} a="middle" r={-90} w={600}>Funktion und Qualität</T>
      <T x={258} y={308} a="middle" w={600}>Geschmack, Look and Feel</T>
      <Pfeil p={[[96, 230], [96, 62]]} c={C.u1} w={2.4} />
      {[[230, '3er'], [154, '5er'], [78, '7er']].map(([y, name]) => (
        <g key={name}><Punkt x={96} y={y} c={C.u1} r={8} /><T x={114} y={y + 6} c={C.t1} w={650}>BMW {name}</T></g>
      ))}
      <L p={[[238, 230], [440, 230]]} c={C.purple} d w={2} />
      <circle cx={252} cy={230} r={11} fill={C.purple} />
      <rect x={329} y={219} width={22} height={22} rx={2} fill={C.purple} />
      <polygon points={pts([[428, 216], [442, 230], [428, 244], [414, 230]])} fill={C.purple} />
      <T x={340} y={182} a="middle" c={C.tp} w={600}>Qualität kaum verschieden,</T>
      <T x={340} y={203} a="middle" c={C.tp} w={600}>andere Anmutung</T>
    </Bild>
  );
}

export function Uebertragung() {
  const zeilen = [['γ gegen 1', 160, '½'], ['γ = 0,5', 80, '¼'], ['γ gegen 0', 0, '0']];
  return (
    <Bild box="0 0 470 236" label="Übertragung einer Preisänderung des Konkurrenten nach (6.5)"
      desc="Eine Preisänderung von Unternehmen 2 um eine Einheit überträgt sich mit dem Faktor Gamma halbe auf den Preis von Unternehmen 1: ein Halb bei Gamma gegen 1, ein Viertel bei Gamma 0,5 und null bei Gamma gegen 0.">
      <rect x={126} y={14} width={320} height={34} rx={5} fill={C.u2} fillOpacity={0.24} />
      <T x={114} y={37} a="end" w={600} c={C.t2}>Δp₂ = 1</T>
      {zeilen.map(([name, b, wert], i) => (
        <g key={name}>
          <L p={[[126 + b, 50 + (i ? 58 * i : 0)], [126 + b, 74 + i * 58]]} c={C.muted} d="2 4" w={1.2} />
          <rect x={126} y={76 + i * 58} width={Math.max(b, 3)} height={34} rx={b ? 5 : 1} fill={C.u1} fillOpacity={0.75} />
          <T x={114} y={99 + i * 58} a="end">{name}</T>
          <T x={138 + b} y={99 + i * 58} c={C.t1} w={650}>Δp₁ = {wert}</T>
        </g>
      ))}
    </Bild>
  );
}

const ALT = [[[90.935, 253.873], [402.392, 115.408]], [[209.442, 368.276], [360.334, 84.672]]];
const DIFF = {
  217: { rf: ALT, alt: [[[93.349, 310.636], [162.352, 310.636], [361.762, 107.639], [427.535, 113.351]], [[163.219, 380.734], [163.219, 314.427], [362.119, 112.059], [363.02, 63.031]]], gk: 312.608, ay: 258, ax: 209.4, winkel: true,
    label: 'Horizontale Produktdifferenzierung', desc: 'Zwei differenzierte Preisreaktionen RF₁ und RF₂ gegenüber den gestrichelten bisherigen Bertrand-Reaktionen. Beide Achsenabschnitte A und die Quellwinkel γ/2 sind erhalten; die zweite Reaktion wird invers gelesen.' },
  218: { rf: ALT, gk: 302.561, ay: 258, ax: 209.4, winkel: true,
    label: 'Preisreaktionen ohne die alten Kurven', desc: 'Gleiche differenzierte Reaktionsgeraden, Grenzkostenmarken, Achsenabschnitte A und Winkel γ/2 wie auf Folie 217.' },
  219: { rf: [[[93.315, 220.901], [404.755, 82.436]], [[255.886, 366.554], [406.761, 82.946]]], alt: ALT, gk: 302.553, ay: 225, ax: 255.9,
    label: 'Vertikale Differenzierung: a steigt', desc: 'Beide Preisreaktionen sind parallel nach außen verschoben und haben einen größeren Achsenabschnitt A; die vorherigen Geraden sind gestrichelt.' },
  220: { rf: [[[90, 189.638], [402.392, 104.417]], [[277.799, 366.843], [346.292, 87.689]]], alt: ALT, gk: 302.553, ay: 194, ax: 277.8,
    label: 'a steigt und γ sinkt', desc: 'Zusätzlich zur Verschiebung ändern sich die Winkel der Preisreaktionen: RF₁ verläuft flacher, RF₂ steiler. Die vorherigen Geraden sind gestrichelt.' },
};

export function Differenzraum({ folie }) {
  const { rf, alt, gk, ay, ax, winkel, label, desc } = DIFF[folie];
  const w = winkel ? C.u1 : C.muted;
  return (
    <Bild box="34 6 436 424" label={label} desc={desc}>
      <Achsen />
      {alt?.map((p, i) => <L key={i} p={p} c={C.muted} d w={1.6} />)}
      <L p={[[90, gk], [159, gk], [159, 370]]} c={C.muted} d="3 4" w={1.2} />
      <L p={[[78, 255.42], [196, 255.42]]} c={w} w={1.1} />
      <L p={[[207.249, 303.751], [207.249, 377.431]]} c={winkel ? C.u2 : C.muted} w={1.1} />
      <path d="M 182.786 208.024 C 189.263 208.024 194.516 227.846 194.516 252.292" fill="none" stroke={w} strokeWidth={1.3} />
      <path d="M 212.553 297.631 C 228.669 297.631 241.742 298.991 241.742 300.691" fill="none" stroke={winkel ? C.u2 : C.muted} strokeWidth={1.3} />
      {!winkel && <Pfeil p={[[112, 240], [112, folie === 219 ? 217 : 188]]} c={C.u1} w={2} k={8} />}
      {!winkel && <Pfeil p={[[216, 357], [folie === 219 ? 254 : 274, 357]]} c={C.u2} w={2} k={8} />}
      <L p={rf[0]} c={C.u1} w={3.4} />
      <L p={rf[1]} c={C.u2} w={3.4} />
      <T x={152} y={250} c={winkel ? C.t1 : C.muted} s={16}>γ/2</T>
      <T x={176} y={330} c={winkel ? C.t2 : C.muted} s={16}>γ/2</T>
      <T x={76} y={gk + 6} a="end">GK</T>
      <T x={159} y={394} a="middle">GK</T>
      <T x={70} y={ay + 2} a="end" w={650}>A</T>
      <T x={ax} y={396} a="middle" w={650}>A</T>
      <T x={150} y={84} c={C.t1} w={650} s={19}>RF₁</T>
      <Pfeil p={[[178, 92], [folie > 218 ? 216 : 236, folie > 218 ? 148 : 184]]} c={C.u1} w={1.3} k={7} />
      <T x={420} y={252} c={C.t2} w={650} s={19}>RF₂</T>
      <Pfeil p={[[416, 246], [folie === 219 ? 326 : folie === 220 ? 316 : 292, 230]]} c={C.u2} w={1.3} k={7} />
      {alt && <L p={[[96, 418], [126, 418]]} c={C.muted} d w={1.6} />}
      {alt && <T x={134} y={423} c={C.muted} s={16}>bisherige Reaktionen</T>}
    </Bild>
  );
}

/* ---------- Gleichgewichtspreis als Funktion von γ ---------- */

export function PreisUeberGamma() {
  const punkte = Array.from({ length: 41 }, (_, i) => {
    const g = i / 40;
    const p = ((1 - g) * 100 + 20) / (2 - g);
    return [70 + g * 340, 56 + (60 - p) * 5.3];
  });
  return (
    <Bild box="0 0 470 352" label="Gleichgewichtspreis in Abhängigkeit von Gamma"
      desc="Bei Gamma gleich null liegt der Preis beim Monopolpreis (a + GK) durch 2. Mit steigendem Gamma fällt er und nähert sich für Gamma gegen 1 den Grenzkosten; dieser Endpunkt ist als Grenzwert offen gezeichnet.">
      <F p={[...punkte, [70, 268]]} c={C.u1} o={0.1} />
      <Pfeil p={[[70, 308], [440, 308]]} />
      <Pfeil p={[[70, 308], [70, 16]]} />
      <L p={[[70, 268], [420, 268]]} c={C.muted} d w={1.3} />
      <L p={[[410, 276], [410, 308]]} c={C.muted} d="3 4" w={1.2} />
      <L p={punkte} c={C.u1} w={4} />
      <Punkt x={70} y={56} c={C.u1} r={7} />
      <Punkt x={410} y={268} c={C.u1} r={7} offen />
      <T x={58} y={24} a="end" i>p*</T>
      <T x={86} y={50} w={650}>Monopolpreis (a + GK)/2</T>
      <T x={58} y={274} a="end" w={600}>GK</T>
      <T x={402} y={240} a="end" w={650}>Grenzwert GK</T>
      <T x={88} y={214} c={C.t1}>Abstand zu GK durch</T>
      <T x={88} y={236} c={C.t1}>Differenzierung</T>
      <T x={70} y={332} a="middle">0</T>
      <T x={410} y={332} a="middle">1</T>
      <T x={240} y={332} a="middle">γ: Produkte ähnlicher →</T>
    </Bild>
  );
}

/* ---------- Quersubventionierung (eigene Darstellung nach Folie 222) ---------- */

export function Ausgleich() {
  return (
    <Bild box="0 0 470 300" label="Gewinn der ersten Produktlinie deckt den Verlust der zweiten"
      desc="Produktlinie 1 liegt mit ihrem Preis weit über den jeweiligen Grenzkosten. Ein Teil ihres Gewinns fließt zu Produktlinie 2, deren Preis unter ihren Grenzkosten liegt.">
      <rect x={70} y={44} width={118} height={116} fill={C.u2} fillOpacity={0.18} />
      <rect x={70} y={44} width={118} height={52} fill={C.u2} fillOpacity={0.34} />
      <rect x={296} y={160} width={118} height={52} fill={C.bad} fillOpacity={0.22} stroke={C.bad} strokeWidth={1.6} strokeDasharray="5 4" />
      <L p={[[50, 160], [450, 160]]} w={2.2} />
      <L p={[[70, 44], [188, 44]]} c={C.u2} w={4} />
      <L p={[[296, 212], [414, 212]]} c={C.bad} w={4} />
      <Bogen d="M 190 70 C 300 56 354 88 355 150" von={[354, 120]} spitze={[355, 156]} c={C.u2} w={3} />
      <T x={129} y={33} a="middle" c={C.t2} w={600}>Preis</T>
      <T x={421} y={218} c={C.tb} w={600}>Preis</T>
      <T x={210} y={48} c={C.t2} w={600}>Teil des Gewinns</T>
      <T x={129} y={134} a="middle" c={C.t2} w={600}>hoher Gewinn</T>
      <T x={355} y={193} a="middle" c={C.tb} w={600}>Verlust</T>
      <T x={42} y={166} a="end" w={600}>GK</T>
      <T x={129} y={186} a="middle" w={650}>Produktlinie 1</T>
      <T x={129} y={207} a="middle" c={C.soft} s={16}>finanziert</T>
      <T x={355} y={240} a="middle" w={650}>Produktlinie 2</T>
      <T x={355} y={261} a="middle" c={C.soft} s={16}>„Bertrand-Markt“</T>
    </Bild>
  );
}
