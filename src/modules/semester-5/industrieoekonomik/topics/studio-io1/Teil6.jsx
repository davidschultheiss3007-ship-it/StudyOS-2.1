import { C, pts } from './farben.jsx';
import { Bild, Bogen, F, L, Pfeil, Punkt, T } from './kit.jsx';
import './teil6.css';

/* ---------- Auszahlungsmatrizen ---------- */

// werte[zeile][spalte] = [Zeilenspieler, Spaltenspieler]
const MENGE = [['Oligopolmenge', '(53,3)'], ['Halbe Monopol-', 'menge (40)']];
const HAFT = [['Geständnis'], ['Kein', 'Geständnis']];
const NEU = [['Neuprodukt'], ['Kein', 'Neuprodukt']];
const WERK = [['klein'], ['mittel'], ['groß']];
const OEL = [['Geringere', 'Förderung', '(Absprache)'], ['Förderung', 'wie bisher', '(vor Absprache)']];

const SPIELE = {
  menge: { zeile: 'Unternehmen 1', spalte: 'Unternehmen 2', wahl: MENGE, hw: 114, cw: 130,
    werte: [[['1422,22 €', '1422,22 €'], ['1780 €', '1334 €']], [['1334 €', '1780 €'], ['1600 €', '1600 €']]] },
  haft: { zeile: 'Gefangener 1', spalte: 'Gefangener 2', wahl: HAFT, hw: 114, cw: 130,
    werte: [[['−6', '−6'], ['−1', '−10']], [['−10', '−1'], ['−3', '−3']]] },
  neu: { zeile: 'L’Oréal', spalte: 'Unilever', wahl: NEU, hw: 114, cw: 130,
    werte: [[['10', '5'], ['15', '0']], [['6', '8'], ['20', '2']]] },
  // mitte: fester Abstand der Zeilenwerte vom Zellrand, damit die Dreiecke in der Zelle bleiben
  werk: { zeile: 'Toyota', spalte: 'Volkswagen', wahl: WERK, hw: 66, cw: 112, mitte: 38,
    werte: [[['105', '105'], ['85', '125'], ['50', '105']], [['125', '85'], ['100', '100'], ['40', '70']], [['105', '50'], ['70', '40'], ['0', '0']]] },
  oel: { zeile: 'Land 2', spalte: 'Land 1', wahl: OEL, hw: 118, cw: 128,
    werte: [[['1000', '1000'], ['700', '1200']], [['1200', '700'], ['800', '800']]] },
};
const CH = 90;

function lage(sp, kopf, [z, s, wer]) {
  const wert = sp.werte[z][s][wer];
  const breit = wert.length * 8.6;
  const x0 = sp.hw + s * sp.cw;
  const y0 = kopf + z * CH;
  return wer === 0
    ? { wert, breit, x: x0 + (sp.mitte ?? 11 + breit / 2), y: y0 + CH - 14 }
    : { wert, breit, x: x0 + sp.cw - 11 - breit / 2, y: y0 + 27 };
}

// marken: [zeile, spalte, wer, form]; wer 0 = Zeilenspieler, 1 = Spaltenspieler
// fest: { zeile } oder { spalte } blendet die nicht betrachteten Zellen zurück
export function Spiel({ spiel, marken = [], rahmen, fest, pfeile = [], beschreibung = '' }) {
  const sp = SPIELE[spiel];
  const n = sp.wahl.length;
  const kopf = 34 + 19 * Math.max(...sp.wahl.map(w => w.length)) + 8;
  const breite = sp.hw + n * sp.cw + 4;
  const hoehe = kopf + n * CH + 4;
  const matt = (z, s) => fest && ((fest.zeile !== undefined && fest.zeile !== z) || (fest.spalte !== undefined && fest.spalte !== s));
  const name = w => w.join(' ').replace('- ', '');
  const inhalt = sp.werte.flatMap((r, z) => r.map((w, s) => `${sp.zeile} ${name(sp.wahl[z])}, ${sp.spalte} ${name(sp.wahl[s])}: ${w[0]} und ${w[1]}`)).join('; ');
  return (
    <Bild box={`-2 0 ${breite + 2} ${hoehe}`} label={`Auszahlungsmatrix ${sp.zeile} und ${sp.spalte}`}
      desc={`Je Zelle steht unten links ${sp.zeile}, oben rechts ${sp.spalte}. ${inhalt}. ${beschreibung}`}>
      <T x={sp.hw + (n * sp.cw) / 2} y={18} a="middle" c={C.t2} w={650} s={16}>{sp.spalte}</T>
      <T x={0} y={kopf - 12} c={C.t1} w={650} s={16}>{sp.zeile}</T>
      {sp.wahl.map((w, i) => (
        <g key={w.join()}>
          {w.map((zeile, j) => <T key={zeile} x={sp.hw + (i + 0.5) * sp.cw} y={41 + j * 18} a="middle" s={14} c={C.soft} w={500}>{zeile}</T>)}
          {w.map((zeile, j) => <T key={zeile} x={0} y={kopf + i * CH + CH / 2 + 5 - (w.length - 1) * 9 + j * 18} s={14} c={C.soft} w={500}>{zeile}</T>)}
        </g>
      ))}
      {sp.werte.map((r, z) => r.map((w, s) => {
        const x = sp.hw + s * sp.cw;
        const y = kopf + z * CH;
        const ziel = rahmen && rahmen[0] === z && rahmen[1] === s;
        return (
          <g key={`${z}${s}`} opacity={matt(z, s) ? 0.3 : 1}>
            <polygon points={pts([[x, y], [x, y + CH], [x + sp.cw, y + CH]])} fill={C.u1} fillOpacity={ziel ? 0.2 : 0.07} />
            <polygon points={pts([[x, y], [x + sp.cw, y], [x + sp.cw, y + CH]])} fill={C.u2} fillOpacity={ziel ? 0.24 : 0.08} />
            <line x1={x} y1={y} x2={x + sp.cw} y2={y + CH} stroke={C.line} strokeWidth={1.2} />
            <rect x={x} y={y} width={sp.cw} height={CH} fill="none" stroke={C.muted} strokeWidth={1.2} />
          </g>
        );
      }))}
      {rahmen && <rect x={sp.hw + rahmen[1] * sp.cw + 1.5} y={kopf + rahmen[0] * CH + 1.5} width={sp.cw - 3} height={CH - 3} fill="none" stroke={C.ink} strokeWidth={3.4} />}
      {pfeile.map(([von, bis]) => {
        const a = lage(sp, kopf, von);
        const b = lage(sp, kopf, bis);
        const senkrecht = von[0] !== bis[0];
        const richtung = senkrecht ? Math.sign(b.y - a.y) : Math.sign(b.x - a.x);
        const p = senkrecht
          ? [[a.x, a.y - 5 + richtung * 18], [b.x, b.y - 5 - richtung * 18]]
          : [[a.x + richtung * (a.breit / 2 + 10), a.y - 5], [b.x - richtung * (b.breit / 2 + 12), b.y - 5]];
        return <Pfeil key={`${von}-${bis}`} p={p} c={C.ink} w={2.4} k={10} />;
      })}
      {marken.map(([z, s, wer, form = 'oval']) => {
        const q = lage(sp, kopf, [z, s, wer]);
        const c = wer ? C.u2 : C.u1;
        const stil = { fill: C.sheet, fillOpacity: 0.75, stroke: c, strokeWidth: 2.4 };
        if (form === 'rechteck') return <rect key={`${z}${s}${wer}`} x={q.x - q.breit / 2 - 9} y={q.y - 19} width={q.breit + 18} height={26} {...stil} />;
        if (form === 'dreieck') return <polygon key={`${z}${s}${wer}`} points={pts([[q.x, q.y - 36], [q.x - 31, q.y + 7], [q.x + 31, q.y + 7]])} {...stil} />;
        return <ellipse key={`${z}${s}${wer}`} cx={q.x} cy={q.y - 6} rx={q.breit / 2 + 10} ry={15} {...stil} />;
      })}
      {sp.werte.map((r, z) => r.map((w, s) => [0, 1].map(wer => {
        const q = lage(sp, kopf, [z, s, wer]);
        return <text key={`${z}${s}${wer}`} x={q.x} y={q.y} textAnchor="middle" fontSize={16} fontWeight={600} fill={wer ? C.t2 : C.t1} opacity={matt(z, s) ? 0.4 : 1}>{w[wer]}</text>;
      })))}
    </Bild>
  );
}

/* ---------- Absprache, Betrug, Cournot: Preis und Gewinne (Folien 128–131) ---------- */

export function PreisUndGewinn() {
  const lagen = [
    { p: '60 €', name: 'Absprache', a: ['40', 1600, '1600 €'], b: ['40', 1600, '1600 €'] },
    { p: '53,35 €', name: 'UN 2 weicht ab', a: ['40', 1334, '1334 €'], b: ['53,3', 1780, '1780 €'] },
    { p: '46,67 €', name: 'Cournot', a: ['53,3', 1422.22, '1422,22 €'], b: ['53,3', 1422.22, '1422,22 €'] },
  ];
  const k = 0.118;
  return (
    <Bild box="0 0 470 344" label="Preis, Mengen und Gewinne bei Absprache, einseitigem Abweichen und Cournot"
      desc="Bei Absprache produzieren beide 40 Stück, der Preis ist 60 Euro, beide verdienen 1600 Euro. Weicht Unternehmen 2 auf 53,3 Stück ab, fällt der Preis auf 53,35 Euro; Unternehmen 1 verdient 1334, Unternehmen 2 gedruckt 1780 Euro. Bei Cournot produzieren beide 53,3 Stück zu 46,67 Euro und verdienen je 1422,22 Euro.">
      {/* Lücke auf Höhe von „1334 €“, damit die Linie den Wert nicht schneidet */}
      {[[116, 130], [163, 326]].map(([von, bis]) => <L key={von} p={[[152 + 1422.22 * k, von], [152 + 1422.22 * k, bis]]} c={C.muted} d="3 4" />)}
      {lagen.map((l, i) => {
        const y = 14 + i * 112;
        return (
          <g key={l.name}>
            {i > 0 && <Pfeil p={[[14, y - 40], [14, y - 14]]} c={C.muted} k={8} />}
            <T x={0} y={y + 30} w={650} s={22}>{l.p}</T>
            <T x={0} y={y + 53} c={C.soft} s={15}>{l.name}</T>
            {[[l.a, C.u1, C.t1, 'UN 1'], [l.b, C.u2, C.t2, 'UN 2']].map(([d, c, t, wer], j) => (
              <g key={wer}>
                <rect x={152} y={y + 4 + j * 36} width={d[1] * k} height={30} rx={3} fill={c} fillOpacity={0.24} />
                <text x={160} y={y + 24 + j * 36} fontSize={15} fill={C.ink}>{wer} · {d[0]} Stück</text>
                <T x={160 + d[1] * k} y={y + 25 + j * 36} c={t} w={650} s={16}>{d[2]}</T>
              </g>
            ))}
          </g>
        );
      })}
    </Bild>
  );
}

/* ---------- Haftjahre als Strichliste (Folien 141–143) ---------- */

export function Haftjahre() {
  const faelle = [['Beide schweigen', 3, 3], ['Nur Gefangener 1 gesteht', 1, 10], ['Nur Gefangener 2 gesteht', 10, 1], ['Beide gestehen', 6, 6]];
  return (
    <Bild box="0 0 470 318" label="Haftjahre je Gefangenem in den vier Kombinationen"
      desc="Ein Strich steht für ein Haftjahr. Beide schweigen: 3 und 3 Jahre. Gesteht nur einer, erhält er 1 Jahr und der andere 10. Beide gestehen: 6 und 6 Jahre.">
      <T x={216} y={20} a="end" c={C.t1} w={650}>Gefangener 1</T>
      <T x={254} y={20} c={C.t2} w={650}>Gefangener 2</T>
      <L p={[[235, 8], [235, 312]]} c={C.line} />
      {faelle.map(([name, a, b], i) => {
        const y = 38 + i * 70;
        const letzte = i === 3;
        return (
          <g key={name}>
            {letzte && <rect x={2} y={y - 2} width={466} height={68} rx={6} fill={C.ink} fillOpacity={0.07} />}
            <T x={235} y={y + 16} a="middle" s={16} w={letzte ? 650 : 500}>{name}{letzte ? ' · stabil' : ''}</T>
            {Array.from({ length: a }, (_, j) => <line key={`a${j}`} x1={216 - j * 15} x2={216 - j * 15} y1={y + 28} y2={y + 56} stroke={C.u1} strokeWidth={6} />)}
            {Array.from({ length: b }, (_, j) => <line key={`b${j}`} x1={254 + j * 15} x2={254 + j * 15} y1={y + 28} y2={y + 56} stroke={C.u2} strokeWidth={6} />)}
            <T x={204 - (a - 1) * 15} y={y + 49} a="end" c={C.t1} w={650}>{a}</T>
            <T x={266 + (b - 1) * 15} y={y + 49} c={C.t2} w={650}>{b}</T>
          </g>
        );
      })}
    </Bild>
  );
}

/* ---------- Antwortpfade (Folien 152–154) ---------- */

export function Antwortpfade() {
  const pfade = [
    ['Start: VW spielt klein', ['VW klein', 'Toyota mittel', 'VW mittel', 'Toyota mittel']],
    ['Start: VW spielt mittel', ['VW mittel', 'Toyota mittel', 'VW mittel']],
    ['Start: VW spielt groß', ['VW groß', 'Toyota klein', 'VW mittel', 'Toyota mittel', 'VW mittel']],
  ];
  return (
    <div className="v2-io1 v2-io1-pfade">
      {pfade.map(([start, zuege]) => (
        <div key={start} className="v2-io1-pfad">
          <p className="v2-io1-pfad__start">{start}</p>
          <ol>
            {zuege.map((zug, i) => {
              const [wer, was] = zug.split(' ');
              const stabil = i === zuege.length - 1;
              return <li key={i}><span className={`${wer === 'Toyota' ? 'is-zeile' : ''} ${stabil ? 'is-stabil' : ''}`}><small>{wer}{stabil ? ' · stabil' : ''}</small>{was}</span></li>;
            })}
          </ol>
        </div>
      ))}
    </div>
  );
}

/* ---------- Worauf der Anbieter achtet (eigene Darstellung nach Folien 156–158) ---------- */

export function Blickrichtung({ form }) {
  if (form === 'konkurrenz') {
    return (
      <Bild box="0 0 300 150" label="Vollkommene Konkurrenz: viele Anbieter unter einem gegebenen Preis">
        <L p={[[20, 36], [280, 36]]} w={3} />
        <T x={20} y={24} w={600}>Marktpreis</T>
        {Array.from({ length: 9 }, (_, i) => <Punkt key={i} x={36 + i * 28.5} y={118} c={i === 4 ? C.u1 : C.line} r={i === 4 ? 9 : 6} />)}
        <Pfeil p={[[150, 42], [150, 103]]} c={C.u1} w={2.4} />
      </Bild>
    );
  }
  if (form === 'cournot') {
    return (
      <Bild box="0 0 300 150" label="Cournot: zwei Anbieter, deren Entscheidungen aufeinander reagieren">
        <Punkt x={62} y={86} c={C.u1} r={20} />
        <Punkt x={238} y={86} c={C.u2} r={20} />
        <Bogen d="M 78 62 C 118 26 182 26 220 58" von={[196, 38]} spitze={[222, 61]} c={C.u1} w={2.4} />
        <Bogen d="M 222 110 C 182 146 118 146 80 114" von={[104, 134]} spitze={[78, 111]} c={C.u2} w={2.4} />
        <T x={150} y={92} a="middle" w={600}>Reaktion</T>
      </Bild>
    );
  }
  return (
    <Bild box="0 0 300 150" label="Monopol: ein Anbieter vor der fallenden Nachfrage">
      <Punkt x={62} y={86} c={C.u1} r={20} />
      <L p={[[176, 26], [280, 132]]} w={3} />
      <Pfeil p={[[90, 86], [222, 86]]} c={C.u1} w={2.4} />
      <T x={206} y={34} w={600}>Nachfrage</T>
    </Bild>
  );
}

/* ---------- Theoriegeschichte ---------- */

export function Koordination() {
  return (
    <Bild box="0 0 470 176" label="Individuelle Pläne treffen über den Gleichgewichtspreis zusammen"
      desc="Von links weisen Pfeile der Anbieter, von rechts Pfeile der Nachfrager auf den Gleichgewichtspreis in der Mitte. Untereinander sind Anbieter und Nachfrager nicht verbunden.">
      {[28, 68, 108, 148].map(y => (
        <g key={y}>
          <Punkt x={22} y={y} c={C.u1} r={8} />
          <Punkt x={448} y={y} c={C.u2} r={8} />
          <Pfeil p={[[36, y], [158, 88 + (y - 88) * 0.22]]} c={C.u1} />
          <Pfeil p={[[434, y], [312, 88 + (y - 88) * 0.22]]} c={C.u2} />
        </g>
      ))}
      <rect x={164} y={58} width={142} height={60} rx={8} fill={C.inset} stroke={C.ink} strokeWidth={1.6} />
      <text x={235} y={84} textAnchor="middle" fontSize={16} fontWeight={650} fill={C.ink}>Gleichgewichts-</text>
      <text x={235} y={104} textAnchor="middle" fontSize={16} fontWeight={650} fill={C.ink}>preis</text>
    </Bild>
  );
}

export function Ladenstrasse() {
  return (
    <Bild box="0 0 470 150" label="Straße zur U-Bahn mit fünf bestehenden Zeitschriftenläden und einem sechsten neuen Laden">
      <L p={[[6, 122], [420, 122]]} w={2.4} />
      {Array.from({ length: 6 }, (_, i) => {
        const x = 12 + i * 66;
        const neu = i === 5;
        const c = neu ? C.orange : C.muted;
        return (
          <g key={i}>
            <rect x={x} y={70} width={48} height={52} fill={c} fillOpacity={neu ? 0.24 : 0.12} stroke={c} strokeWidth={2} />
            <polygon points={pts([[x - 4, 70], [x + 6, 52], [x + 42, 52], [x + 52, 70]])} fill={c} fillOpacity={0.55} />
            <rect x={x + 17} y={92} width={14} height={30} fill={c} fillOpacity={0.45} />
          </g>
        );
      })}
      <T x={172} y={38} a="middle" w={600}>fünf bestehende Läden</T>
      <T x={366} y={38} a="middle" w={650}>der sechste</T>
      <rect x={424} y={84} width={38} height={38} fill={C.u1} />
      <text x={443} y={111} textAnchor="middle" fontSize={24} fontWeight={700} fill={C.sheet}>U</text>
      <T x={6} y={144} c={C.soft} s={15}>Straße zur U-Bahn</T>
    </Bild>
  );
}

/* ---------- Skizze der Angaben, Vertiefung 1 und 2 ---------- */

export function PafSkizze() {
  const x = m => 62 + m * 2.2;
  const y = p => 270 - p * 4.5;
  return (
    <Bild box="0 0 470 318" label="Skizze der gegebenen Preis-Absatz-Funktion"
      desc="Fallende Gerade vom Reservationspreis 50. Bei 100 Stück und bei 120 Stück führen gestrichelte Linien zur Geraden und weiter zu je einem gesuchten Preis, der mit Fragezeichen markiert ist.">
      <F p={[[x(0), y(50)], [x(166), y(0.2)], [x(0), y(0)]]} c={C.u1} o={0.06} />
      <Pfeil p={[[62, 270], [452, 270]]} />
      <Pfeil p={[[62, 270], [62, 14]]} />
      <L p={[[x(0), y(50)], [x(166.7), y(0)]]} c={C.u1} w={3.4} />
      {[[100, 20], [120, 14]].map(([m, p]) => (
        <g key={m}>
          <L p={[[x(m), 270], [x(m), y(p)], [62, y(p)]]} c={C.muted} d w={1.4} />
          <Punkt x={x(m)} y={y(p)} c={C.u1} />
          <T x={x(m)} y={292} a="middle" w={600}>{m}</T>
          <T x={50} y={y(p) + 6} a="end" w={650} c={C.t1}>?</T>
        </g>
      ))}
      <T x={50} y={y(50) + 6} a="end" w={600}>50</T>
      <T x={50} y={24} a="end" i>p</T>
      <T x={452} y={294} a="end" i>x</T>
      <T x={230} y={125} c={C.t1} w={600}>Steigmaß 0,3</T>
      <T x={x(100)} y={312} a="middle" c={C.soft} s={14}>Aufg. 1</T>
      <T x={x(120) + 6} y={312} a="start" c={C.soft} s={14}>Aufg. 2</T>
    </Bild>
  );
}
