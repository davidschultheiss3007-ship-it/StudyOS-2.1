// Gemeinsame Figuren zu Qualitätsplanung und Prozessmanagement.
import { Fig, T, Box } from '@/components/learning/notebook/Zeichnen.jsx';

export function Badewanne({ title }) {
  return (
    <Fig title={title} w={560} h={266} max={720} note="Qualitativ nach S. 145 · F. 155."
      label="Badewannenkurve: Ausfallrate über der Zeit, zuerst fallend durch Frühausfälle, dann annähernd konstant niedrig durch Zufallsausfälle, zuletzt steigend durch Altersausfälle.">
      {pfeil => (
        <>
          <rect x="50" y="36" width="142" height="196" className="fill-warns" />
          <rect x="192" y="36" width="177" height="196" className="fill-oks" />
          <rect x="369" y="36" width="151" height="196" className="fill-errs" />
          <path d="M50 232 H548" className="ax" markerEnd={pfeil('ink')} />
          <path d="M50 232 V16" className="ax" markerEnd={pfeil('ink')} />
          <path d="M66 50 C96 160 135 193 192 196 L369 196 C423 196 459 170 495 56" className="ln-ton" />
          <T x={62} y={22} c="t-b" t="λ(t)" />
          <T x={546} y={222} a="end" c="t-b" t="t" />
          <T x={121} y={254} a="middle" t="Frühausfälle" />
          <T x={280} y={254} a="middle" t="Zufallsausfälle" />
          <T x={444} y={254} a="middle" t="Altersausfälle" />
          <T x={280} y={180} a="middle" t="annähernd konstant" />
        </>
      )}
    </Fig>
  );
}

export function Pruefdynamik({ title, stufen }) {
  const P = stufen.map((_, i) => ({ x: 10 + i * 144, y: 58 + i * 32 }));
  return (
    <Fig title={title} w={720} h={302} max={940}
      note="Treppe zeigt nur die Rangfolge des Prüfaufwands, keine Mengen."
      label="Fünf Prüfstufen von Vollprüfung bis Skip-Lot. Start bei normal. Nach drei guten Ergebnissen eine Stufe leichter, nach einem schlechten Ergebnis von reduziert zurück auf verschärft, nach drei Skip-Lot-Prüfungen zurück auf normal.">
      {pfeil => (
        <>
          <T x={10} y={46} c="t-m" t="Prüfaufwand hoch" />
          <T x={708} y={178} a="end" c="t-m" t="niedrig" />
          {stufen.map((s, i) => (
            <g key={s}>
              <Box x={P[i].x} y={P[i].y} w={122} h={42} t={s} c={i === 2 ? 'box-ton' : 'box'} tc="t-b" />
              {i < stufen.length - 1 && (
                <path d={`M${P[i].x + 124} ${P[i].y + 12} H${P[i + 1].x + 24} V${P[i + 1].y - 3}`} className="ln-ok" markerEnd={pfeil('ok')} />
              )}
            </g>
          ))}
          <path d={`M524 ${P[3].y - 2} C510 44 300 14 234 ${P[1].y - 4}`} className="ln-err" markerEnd={pfeil('err')} />
          <T x={400} y={38} a="middle" c="t-b t-err" t="1× schlecht" />
          <T x={404} y={112} a="middle" c="t-b t-ton" t="Start" />
          <path d={`M648 ${P[4].y + 44} C648 302 359 302 359 ${P[2].y + 47}`} className="ln-blau strich" markerEnd={pfeil('blau')} />
          <T x={503} y={294} a="middle" c="t-b t-blau" t="nach 3 Prüfungen im Skip-Lot" />
          <path d="M10 222 H44" className="ln-ok" markerEnd={pfeil('ok')} />
          <T x={54} y={226} c="t-b t-ok" t={['3× gut', 'eine Stufe leichter']} />
        </>
      )}
    </Fig>
  );
}

// ecken = [[Frage, Antwort | Antwort[]], …] in der Folge oben links, oben rechts, unten links, unten rechts.
export function Turtle({ title, mitte, eingang, ausgang, ecken }) {
  const pos = [[16, 6], [508, 6], [16, 220], [508, 220]];
  return (
    <Fig title={title} w={724} h={296} max={920}
      note="Nach S. 186 · F. 209. Im Original steht unten links erneut „Womit?“; gemeint sind die Leistungsindikatoren."
      label="Turtle-Modell: Prozess mit Risiken und Verantwortlichem in der Mitte, links Kunde und Input, rechts Output und Kunde, vier Eckfelder.">
      {pfeil => (
        <>
          <path d="M216 62 L290 104 M508 62 L434 104 M216 234 L290 192 M508 234 L434 192" className="ln-ton dick" />
          <ellipse cx="362" cy="148" rx="138" ry="62" className="voll-ton" />
          <T x={362} y={133} a="middle" t={[<tspan key="m" className="t-b">{mitte[0]}</tspan>, ...mitte.slice(1)]} />
          {pos.map(([x, y], i) => (
            <Box key={i} x={x} y={y} w={200} h={70} kopf t={[ecken[i][0], ...[ecken[i][1]].flat()]} />
          ))}
          <Box x={4} y={122} w={132} h={52} t={eingang} c="box-ton" tc="t-b" />
          <path d="M138 148 H218" className="ln-ton" markerEnd={pfeil('ton')} />
          <Box x={588} y={122} w={132} h={52} t={ausgang} c="box-ton" tc="t-b" />
          <path d="M502 148 H584" className="ln-ton" markerEnd={pfeil('ton')} />
        </>
      )}
    </Fig>
  );
}

export function Regelkreis({ title, soll, regler, stell, strecke, stoer, regelgroesse, mess }) {
  return (
    <Fig title={title} w={764} h={274} max={960} note="Nach S. 192 · F. 217."
      label="SPC-Regelkreis: Prüfplan gibt den Sollwert, Vergleich mit dem gemessenen Istwert, Regler ermittelt die Stellgröße, die auf den Prozess wirkt; Störgrößen wirken ebenfalls; das Maßsystem misst die Regelgröße am Produkt und führt sie zurück.">
      {pfeil => (
        <>
          <Box x={4} y={18} w={178} h={56} kopf t={soll} c="box-blau" />
          <path d="M184 46 H212" className="ln-ton" markerEnd={pfeil('ton')} />
          <circle cx="230" cy="46" r="15" className="box" />
          <T x={230} y={51} a="middle" c="t-b" t="±" />
          <path d="M246 46 H278" className="ln-ton" markerEnd={pfeil('ton')} />
          <Box x={282} y={12} w={236} h={68} kopf t={[regler[0], ...[regler[1]].flat()]} c="box-ton" />
          <path d="M518 46 H740 V126" className="ln-ton" markerEnd={pfeil('ton')} />
          <T x={534} y={36} c="t-b" t={stell[0]} />
          <T x={534} y={64} t={stell[1]} />
          <Box x={562} y={130} w={196} h={60} kopf t={strecke} c="voll-ton" />
          <path d="M660 262 V194" className="ln-err" markerEnd={pfeil('err')} />
          <T x={648} y={232} a="end" c="t-b t-err" t={stoer[0]} />
          <T x={648} y={250} a="end" t={stoer[1]} />
          <path d="M560 160 H330" className="ln-ton" markerEnd={pfeil('ton')} />
          <T x={445} y={150} a="middle" c="t-b" t={regelgroesse[0]} />
          <T x={445} y={180} a="middle" t={regelgroesse[1]} />
          <Box x={134} y={130} w={192} h={60} kopf t={mess} />
          <path d="M230 130 V65" className="ln" markerEnd={pfeil('ink')} />
          <T x={240} y={106} t="Rückführung Istwert" />
        </>
      )}
    </Fig>
  );
}
