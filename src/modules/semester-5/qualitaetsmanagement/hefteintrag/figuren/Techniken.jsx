// Heftfiguren zu Qualitätstechniken.
import { Fig, T, Box } from '@/components/learning/notebook/Zeichnen.jsx';
import { glocke, kurve } from '@/components/learning/notebook/kurven.js';

export function QfdHaus({ title }) {
  const nr = (x, y, n) => (
    <g key={`${n}-${x}`}><circle cx={x} cy={y} r="11" className="fill-ink" /><T x={x} y={y + 4} a="middle" c="t-b t-inv" t={n} /></g>
  );
  return (
    <Fig title={title} w={604} h={388} max={760}
      note="Aufbau nach S. 249 · F. 283. Die schwarzen Nummern ordnen die sechs Arbeitsschritte darunter den Feldern zu (eigene Lesehilfe); Schritt 6 umfasst das ganze Haus."
      label="House of Quality: Dach mit Korrelationen der WIE, darunter WIE, links WAS mit Gewicht, Mitte Beziehungsmatrix, rechts WARUM, unten WIE VIEL, links unten WIEVIEL/WIEGUT. Arbeitsschritt 1 gehört zu WAS, 2 zu WIE, 3 zu WIE VIEL, 4 zu Matrix und Dach, 5 zu WARUM.">
      {pfeil => (
        <>
          <path d="M158 112 L300 14 L442 112 Z" className="box-pur" />
          <T x={300} y={76} a="middle" t={[<tspan key="d" className="t-b">Dach</tspan>, 'WIE ↔ WIE']} />
          <Box x={158} y={118} w={284} h={52} kopf t={['WIE', 'technische Merkmale']} c="box-blau" />
          <Box x={6} y={176} w={146} h={116} kopf t={['WAS', 'Forderungen', '+ Gewicht']} c="box-teal" />
          <rect x="158" y="176" width="284" height="116" rx="3" className="box" />
          <path d="M205 176 V292 M252 176 V292 M299 176 V292 M346 176 V292 M393 176 V292 M158 214 H442 M158 253 H442" className="ln-hell" />
          <Box x={208} y={214} w={184} h={40} c="box" t="Unterstützungsgrad" />
          <Box x={448} y={176} w={146} h={116} kopf t={['WARUM', 'verbessern', '(Wettbewerb, Kunde)']} c="box-warn" />
          <Box x={158} y={298} w={284} h={52} kopf t={['WIE VIEL', 'Zielwerte']} c="box-blau" />
          <Box x={6} y={298} w={146} h={52} t={['WIEVIEL/', 'WIEGUT']} c="box-leer" />
          {nr(20, 190, '1')}{nr(172, 132, '2')}{nr(172, 312, '3')}{nr(172, 190, '4')}{nr(300, 44, '4')}{nr(462, 190, '5')}{nr(20, 22, '6')}
          <T x={38} y={26} t="Review" />
          <path d="M6 368 H594" className="ln-teal" markerEnd={pfeil('teal')} />
          <T x={6} y={384} t="Markt · waagerecht vom Eingang zum Ausgang" />
          <path d="M462 104 V168" className="ln-blau" markerEnd={pfeil('blau')} />
          <T x={474} y={122} t={['Technik · senkrecht', 'zu den Zielwerten']} />
        </>
      )}
    </Fig>
  );
}

export function TaguchiVerlust({ title }) {
  const feld = (x0, taguchi, pfeil) => {
    const ug = x0 + 100, ziel = x0 + 185, og = x0 + 270;
    return (
      <g>
        {[ug, ziel, og].map(x => <path key={x} d={`M${x} 200 V56`} className="ln-hell strich" />)}
        <path d={`M${x0 + 20} 200 H${x0 + 356}`} className="ax" markerEnd={pfeil('ink')} />
        <path d={`M${x0 + 20} 200 V26`} className="ax" markerEnd={pfeil('ink')} />
        <T x={x0 + 20} y={16} t="Verlust" />
        <T x={ziel} y={38} a="middle" c="t-b" t={taguchi ? 'Taguchi · U-förmig' : 'bisher · Stufe'} />
        <T x={ug} y={218} a="middle" t="UG" /><T x={ziel} y={218} a="middle" c="t-b" t="Ziel" /><T x={og} y={218} a="middle" t="OG" />
        <T x={x0 + 356} y={238} a="end" t="Qualitätsmerkmal" />
        {taguchi ? (
          <>
            <path d={glocke(ziel - 112, ziel + 28, 199, 58, ziel - 42, 22)} className="ln-warn strich" />
            <path d={glocke(ziel - 70, ziel + 70, 199, 58, ziel, 22)} className="ln-ok" />
            <path d={kurve(x => 199 - 0.0068 * (x - ziel) ** 2, ziel - 146, ziel + 146)} className="ln-ton" />
            <T x={ziel - 46} y={132} a="middle" c="t-b t-warn" t="A" />
            <T x={ziel + 8} y={132} c="t-b t-ok" t="B" />
          </>
        ) : (
          <>
            <path d={`M${x0 + 26} 76 H${ug} V198 H${og} V76 H${x0 + 346}`} className="ln-err" />
            <T x={ziel} y={186} a="middle" t="kein Verlust" />
            <T x={x0 + 60} y={94} a="middle" t="Verlust" />
            <T x={og + 40} y={94} a="middle" t="Verlust" />
          </>
        )}
      </g>
    );
  };
  return (
    <Fig title={title} w={740} h={246} max={960}
      note="Qualitativ nach S. 50 und 260–261: keine Verlustfunktion, Kostenkonstante oder Skala im Skript. UG/OG = unterer/oberer Grenzwert. A und B haben dieselbe Streubreite, A liegt neben dem Ziel."
      label="Links Verlust als Stufe: innerhalb der Grenzen null, außerhalb gleich hoch. Rechts U-förmige Taguchi-Kurve mit Minimum am Zielwert, darunter zwei gleich breite Verteilungen, A verschoben, B zentriert.">
      {pfeil => <>{feld(0, false, pfeil)}{feld(376, true, pfeil)}</>}
    </Fig>
  );
}

export function RobustFigur({ title }) {
  const X = v => 60 + v * 470, Y = v => 246 - 205 * (1 - Math.exp(-v / 0.28));
  const band = (a, b, linie, flaeche) => (
    <g>
      <rect x={X(a)} y={Y(b)} width={X(b) - X(a)} height={246 - Y(b)} className={flaeche} />
      <rect x="60" y={Y(b)} width={X(b) - 60} height={Y(a) - Y(b)} className={flaeche} />
      <path d={`M${X(a)} 246 V${Y(a)} H60 M${X(b)} 246 V${Y(b)} H60`} className={`${linie} strich`} />
    </g>
  );
  return (
    <Fig title={title} w={560} h={290} max={720}
      note="Kennlinie qualitativ nach S. 262 · F. 298. Beide Eingangsbänder sind gleich breit."
      label="Steigende, abflachende Kennlinie. Gleich breite Schwankung des Prozessparameters erzeugt im steilen Bereich eine breite, im flachen Bereich eine schmale Streuung der Zielgröße.">
      {pfeil => (
        <>
          {band(0.07, 0.19, 'ln-err', 'fill-errs')}
          {band(0.72, 0.84, 'ln-ok', 'fill-oks')}
          <path d="M60 246 H548" className="ax" markerEnd={pfeil('ink')} />
          <path d="M60 246 V22" className="ax" markerEnd={pfeil('ink')} />
          <path d={kurve(x => Y((x - 60) / 470), 60, 530)} className="ln-ton dick" />
          <T x={16} y={14} c="t-b" t="Zielgröße" />
          <T x={548} y={280} a="end" c="t-b" t="Prozessparameter" />
          <T x={X(0.13)} y={264} a="middle" t="gleich" />
          <T x={X(0.78)} y={264} a="middle" t="breit" />
          <T x={X(0.27)} y={190} c="t-b t-err" t={['steil', 'breite Streuung']} />
          <T x={X(0.7)} y={104} a="end" c="t-b t-ok" t={['flach', 'schmale Streuung = robust']} />
        </>
      )}
    </Fig>
  );
}

export function ScorecardKreuz({ title }) {
  return (
    <Fig title={title} w={620} h={372} max={760}
      note="Anordnung nach S. 263 · Leitfragen gekürzt."
      label="Balanced Scorecard: Vision und Strategie in der Mitte, oben Finanzen, links Kunden, rechts interne Geschäftsprozesse, unten Lernen und Entwicklung. Pfeile in beide Richtungen verbinden die Mitte mit allen Perspektiven und jeweils benachbarte Perspektiven.">
      {pfeil => (
        <>
          {['M310 76 V128', 'M310 200 V252', 'M190 163 H226', 'M396 163 H430'].map(d => (
            <path key={d} d={d} className="ln-ton" markerStart={pfeil('ton')} markerEnd={pfeil('ton')} />
          ))}
          {['M206 40 Q98 44 96 130', 'M414 40 Q522 44 524 130', 'M206 290 Q98 286 96 198', 'M414 290 Q522 286 524 198'].map(d => (
            <path key={d} d={d} className="ln strich" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          ))}
          <Box x={230} y={132} w={162} h={64} t={['Vision und', 'Strategie']} c="voll-ton" tc="t-b" />
          <Box x={210} y={10} w={200} h={62} kopf t={['Finanzen', 'Teilhaber']} c="box-ton" />
          <Box x={8} y={134} w={178} h={60} kopf t={['Kunden', 'Auftreten']} c="box-ton" />
          <Box x={434} y={134} w={178} h={60} kopf t={['interne Prozesse', 'worin führend?']} c="box-ton" />
          <Box x={210} y={256} w={200} h={62} kopf t={['Lernen und Entwicklung', 'Wachstumspotenziale']} c="box-ton" />
          <T x={310} y={352} a="middle" c="t-b" t="je Perspektive: Ziel → Kennzahl → Vorgabe → Maßnahme" />
        </>
      )}
    </Fig>
  );
}
