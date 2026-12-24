// Figuren zu den Heftabschnitten 8 bis 10.
import { Fig, T, Box } from './Zeichnen.jsx';
import { glocke, kurve, liegendeGlocke, komma } from './kurven.js';

/* ---------- 8 · Qualitätstechniken ---------- */

export function RpzSkala({ title, faelle }) {
  const X = v => 8 + v * 0.7;
  return (
    <Fig title={title} w={724} h={178} max={940}
      note="Balken maßstäblich auf der Skala 1 bis 1.000. Gelb = Bereich 100–150, ab dem das Skript eine Optimierung empfiehlt. Eigene Darstellung der gedruckten Werte."
      label={`Risikoprioritätszahlen auf einer Skala bis 1000: ${faelle.map(f => `${f.name} ${f.b} mal ${f.a} mal ${f.e} gleich ${f.b * f.a * f.e}`).join(', ')}. Optimierungsbereich ab 100 bis 150.`}>
      <rect x={X(100)} y="22" width={X(150) - X(100)} height="124" className="fill-warn halb" />
      <T x={X(100)} y={14} c="t-b" t="Optimierung ab 100–150" />
      {faelle.map((f, i) => {
        const rpz = f.b * f.a * f.e, y = 32 + i * 38;
        return (
          <g key={f.name}>
            <rect x={X(0)} y={y} width={rpz * 0.7} height="24" className={rpz > 150 ? 'box-err' : rpz < 100 ? 'box-ok' : 'box-warn'} />
            <T x={Math.max(X(rpz), X(150)) + 10} y={y + 17} t={[<tspan key="t"><tspan className="t-b">{f.name}</tspan> · {f.b} · {f.a} · {f.e} = <tspan className="t-b">{rpz}</tspan></tspan>]} />
          </g>
        );
      })}
      <path d={`M${X(0)} 146 H${X(1000)}`} className="ax" />
      {[1, 100, 150, 500, 1000].map(v => (
        <g key={v}><path d={`M${X(v)} 146 v6`} className="ax" /><T x={X(v)} y={168} a={v === 1 ? 'start' : v === 1000 ? 'end' : 'middle'} t={v === 1000 ? '1.000' : String(v)} /></g>
      ))}
    </Fig>
  );
}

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

export function Werkprofile({ title }) {
  const X = i => 110 + i * 190, Y = v => 178 - v * 2.5;
  const art = ['Nutzleistung', 'Stützleistung', 'Blindleistung', 'Fehlleistung'];
  const reihen = [
    ['Werk 1', [21, -43, -15, -20], 'ln strich', 'fill-ink'],
    ['Werk 2', [38, -41, -15, -6], 'ln-pur', 'fill-pur'],
    ['Werk 3', [22, -41, -30, -7], 'ln-err', 'fill-err'],
    ['Werk 4', [32, -50, -11, -7], 'ln-blau', 'fill-blau'],
    ['Best Practice', [42, -40, -11, -6], 'ln-ok dick', 'fill-ok'],
  ];
  return (
    <Fig title={title} w={740} h={334} max={940}
      note="Werte sind ungefähre Bildablesungen. Die Marke 19 zeigt den abgeleiteten Abstand von Werk 3 zum Bestwert der Blindleistung in Prozentpunkten."
      label={`Liniendiagramm der Leistungsprofile, Reihenfolge Nutz-, Stütz-, Blind-, Fehlleistung in Prozent. ${reihen.map(([n, w]) => `${n}: ${w.join(', ')}`).join('. ')}.`}>
      {reihen.map(([n, , l, p], i) => (
        <g key={n}>
          <path d={`M${60 + i * 130} 12 h22`} className={l} /><circle cx={71 + i * 130} cy="12" r="4" className={p} />
          <T x={88 + i * 130} y={16} t={n} />
        </g>
      ))}
      {[50, 40, 30, 20, 10, 0, -10, -20, -30, -40, -50].map(v => (
        <g key={v}><path d={`M52 ${Y(v)} H732`} className={v ? 'ln-hell' : 'ax'} /><T x={46} y={Y(v) + 4} a="end" t={`${String(v).replace('-', '−')} %`} /></g>
      ))}
      {reihen.map(([n, w, l, p]) => (
        <g key={n}>
          <polyline points={w.map((v, i) => `${X(i)},${Y(v)}`).join(' ')} className={l} />
          {w.map((v, i) => <circle key={i} cx={X(i)} cy={Y(v)} r="4" className={p} />)}
        </g>
      ))}
      <Box x={X(2) - 15} y={Y(-20.5) - 10} w={30} h={20} t="19" tc="t-b" rund={10} />
      {art.map((a, i) => <T key={a} x={X(i)} y={326} a="middle" c="t-b" t={a} />)}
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
      note="Anordnung nach S. 263, Texte der Leitfragen in der Tabelle."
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

/* ---------- 9 · Qualitätswerkzeuge ---------- */

export function Korrelation({ title }) {
  const p = [[70, 158], [88, 140], [102, 150], [120, 128], [138, 134], [150, 112], [168, 120], [184, 96], [200, 104], [218, 80], [236, 88], [252, 62], [270, 70]];
  return (
    <Fig title={title} w={330} h={214} max={400} note="Schema mit frei gewählten Punkten nach S. 270."
      label="Korrelationsdiagramm: x/y-Wertepaare bilden eine steigende Punktwolke mit ansteigender Linie, also einen positiven Zusammenhang.">
      {pfeil => (
        <>
          <path d="M40 184 H316" className="ax" markerEnd={pfeil('ink')} /><path d="M40 184 V16" className="ax" markerEnd={pfeil('ink')} />
          <path d="M58 164 L288 54" className="ln-ton" />
          {p.map(([x, y]) => <circle key={x} cx={x} cy={y} r="4" className="fill-ink" />)}
          <T x={26} y={24} c="t-b" t="y" /><T x={312} y={204} c="t-b" t="x" />
          <T x={60} y={44} t="positiver Zusammenhang" />
        </>
      )}
    </Fig>
  );
}

export function Histogramm({ title, klassen }) {
  return (
    <Fig title={title} w={560} h={290} max={720}
      note="Werte nach S. 273 · F. 309; absolute Häufigkeiten nᵢ, Balken aneinander. UTG, Ziel und OTG nur qualitativ: Die Vorlage nennt keine Werte."
      label="Histogramm der Durchmesser mit sechs Klassen von 4,7 bis 5,2 Millimeter und absoluten Häufigkeiten 1, 3, 6, 9, 4 und 2.">
      {[0, 3, 6, 9].map(v => (
        <g key={v}><path d={`M52 ${232 - v * 20} H536`} className={v ? 'ln-hell' : 'ax'} /><T x={44} y={236 - v * 20} a="end" t={String(v)} /></g>
      ))}
      {klassen.map((k, i) => (
        <g key={k.m}>
          <rect x={70 + i * 72} y={232 - k.n * 20} width="72" height={k.n * 20} className="box-ton" />
          <T x={106 + i * 72} y={k.n > 1 ? 250 - k.n * 20 : 206} a="middle" c="t-b" t={String(k.n)} />
          <T x={106 + i * 72} y={250} a="middle" t={k.m} />
        </g>
      ))}
      {[['UTG', 142, 'err'], ['Ziel', 286, 'ok'], ['OTG', 430, 'err']].map(([k, x, c]) => (
        <g key={k}><path d={`M${x} 28 V232`} className={`ln-${c} strich`} /><T x={x} y={20} a="middle" c={`t-b t-${c}`} t={k} /></g>
      ))}
      <T x={14} y={20} c="t-b" t="nᵢ" />
      <T x={536} y={276} a="end" t="Klassenmitte x̃ᵢ in mm" />
    </Fig>
  );
}

export function UrwertKarte({ title }) {
  const L = [['OTG', 40, 'err'], ['OEG', 82, 'err'], ['M', 140, 'blau'], ['UEG', 198, 'err'], ['UTG', 240, 'err']];
  // Je Stichprobe zwei Urwerte [x, y1, y2]; der Mittelwert wird daraus berechnet.
  const stichproben = [[90, 107, 176], [170, 86, 194], [250, 30, 230], [330, 114, 186], [410, 96, 171], [490, 122, 207]];
  const ur = stichproben.flatMap(([x, a, b]) => [[x, a], [x, b]]);
  const mw = stichproben.map(([x, a, b]) => [x, (a + b) / 2]);
  return (
    <Fig title={title} w={744} h={286} max={940}
      note="Schema mit frei gewählten Punkten nach S. 275 · F. 311 (Folie zusätzlich mit Warngrenzen)."
      label="Urwerte grün streuen breit, ein Urwert liegt oberhalb der oberen Toleranzgrenze und ist Ausschuss. Die blauen Stichprobenmittelwerte liegen eng um die Mittellinie innerhalb der Eingriffsgrenzen. Rechts eine breite grüne Verteilung der Urwerte und eine schmale blaue der Mittelwerte.">
      <rect x="50" y="82" width="474" height="116" className="fill-oks" />
      {L.map(([k, y, c]) => (
        <g key={k}>
          <path d={`M50 ${y} H524`} className={`ln-${c}${k[0] === 'O' && k[1] === 'E' || k === 'UEG' ? ' strich' : ''}`} />
          <T x={42} y={y + 4} a="end" c={`t-b t-${c}`} t={k} />
        </g>
      ))}
      <path d={`${liegendeGlocke(18, 262, 530, 100, 140, 45)}`} className="ln-ok" />
      <path d={`${liegendeGlocke(90, 190, 530, 130, 140, 14)}Z`} className="flaeche-blau" />
      <path d={liegendeGlocke(90, 190, 530, 130, 140, 14)} className="ln-blau" />
      <polyline points={mw.map(p => p.join(',')).join(' ')} className="ln-blau" />
      {ur.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="4.5" className="fill-ok" />)}
      {mw.map(([x, y]) => <rect key={x} x={x - 5} y={y - 5} width="10" height="10" className="fill-blau" />)}
      <circle cx="250" cy="30" r="10" className="ln-err" />
      <T x={268} y={28} c="t-b t-err" t="Urwert jenseits der Toleranz = Ausschuss" />
      <T x={632} y={104} c="t-b t-blau" t="■ Mittelwerte" />
      <T x={612} y={222} c="t-b t-ok" t="● Urwerte" />
      <T x={50} y={276} t="Stichprobe bzw. Zeitpunkt →" />
    </Fig>
  );
}

export function Regelkarte({ title }) {
  const Y = v => 164 + (v - 112) * 1.45;
  const L = [['OTG', 18, 'err'], ['OEG', 42, 'err'], ['OWG', 72, 'warn'], ['M', 112, 'blau'], ['UWG', 152, 'warn'], ['UEG', 182, 'err'], ['UTG', 206, 'err']];
  const pts = [112, 100, 124, 106, 118, 60, 110, 98, 108, 120, 132, 144, 156, 192];
  const zone = (a, b, c) => <rect x="54" y={Y(a)} width="676" height={Y(b) - Y(a)} className={c} />;
  return (
    <Fig title={title} w={740} h={322} max={960}
      note="Entscheidungsschema mit frei gewählten Punkten nach S. 276–281. Farben = Entscheidungszonen und Punktlage, nicht Urwert/Mittelwert."
      label="Qualitätsregelkarte mit Linien OTG, OEG, OWG, Mittellinie, UWG, UEG und UTG. Markiert: ein Punkt zwischen Warn- und Eingriffsgrenze, ein fallender Trend und ein Punkt jenseits der unteren Eingriffsgrenze.">
      {zone(18, 42, 'fill-errs')}{zone(42, 72, 'fill-warns')}{zone(72, 152, 'fill-oks')}{zone(152, 182, 'fill-warns')}{zone(182, 206, 'fill-errs')}
      {L.map(([k, y, c]) => (
        <g key={k}>
          <path d={`M54 ${Y(y)} H730`} className={`ln-${c}${k === 'M' || k.endsWith('TG') ? '' : ' strich'}`} />
          <T x={46} y={Y(y) + 4} a="end" c={`t-b t-${c}`} t={k} />
        </g>
      ))}
      <path d={`M456 ${Y(100)} L670 ${Y(168)}`} className="ln-pur strich dick" />
      <polyline points={pts.map((v, i) => `${88 + i * 46},${Y(v)}`).join(' ')} className="ln" />
      {pts.map((v, i) => <circle key={i} cx={88 + i * 46} cy={Y(v)} r="5" className={v > 182 ? 'fill-err' : v > 152 || v < 72 ? 'fill-warn' : 'fill-blau'} />)}
      <T x={332} y={92} c="t-b" t="③ Achtung" />
      <T x={572} y={150} c="t-b t-pur" t="① Trend" />
      <T x={672} y={291} a="end" c="t-b t-err" t="④ eingreifen" />
      <T x={104} y={126} c="t-b t-ok" t="② unter Kontrolle" />
      <T x={730} y={318} a="end" t="Stichprobe →" />
    </Fig>
  );
}

export function Pareto({ title, daten }) {
  const y = p => 330 - p * 2.9, cx = i => 96 + i * 82;
  const kurz = ['Kratzer', 'Montage', 'Drehknopf', 'Taste', 'Klebstoff', 'Schmutz', 'Schraubung', 'Sonstige'];
  const zonen = [['A · bis 75,3 %', 0, 3, 'fill-errs'], ['B · bis 94,6 %', 3, 6, 'fill-warns'], ['C · bis 100 %', 6, 8, 'fill-oks']];
  return (
    <Fig title={title} w={744} h={392} max={940} note="Druckwerte S. 282 · F. 330."
      label="Paretodiagramm: acht Fehlerarten nach Kostenanteil absteigend, kumulierte Linie bis 100 Prozent, A-Bereich bis 75,3, B bis 94,6, C bis 100 Prozent.">
      {zonen.map(([k, a, b, c]) => (
        <g key={k}>
          <rect x={55 + a * 82} y="22" width={(b - a) * 82 - 2} height="308" className={c} />
          <T x={54 + ((a + b) / 2) * 82} y={15} a="middle" c="t-b" t={k} />
        </g>
      ))}
      <path d="M54 330 H716 M54 330 V22" className="ax" />
      {[0, 25, 50, 75, 100].map(p => <T key={p} x={46} y={y(p) + 4} a="end" t={String(p)} />)}
      {daten.map((d, i) => (
        <g key={d.k}>
          <rect x={cx(i) - 34} y={y(d.p)} width="68" height={330 - y(d.p)} className="box-blau" />
          <T x={cx(i)} y={d.p > 6 ? y(d.p) + 17 : y(d.p) - 6} a="middle" c="t-b" t={komma(d.p)} />
          <T x={cx(i)} y={348} a="middle" c="t-b" t={d.k} />
          <T x={cx(i)} y={364} a="middle" t={kurz[i]} />
        </g>
      ))}
      <polyline points={daten.map((d, i) => `${cx(i)},${y(d.c)}`).join(' ')} className="ln-pur dick" />
      {daten.map((d, i) => (
        <g key={d.k}>
          <circle cx={cx(i)} cy={y(d.c)} r="5" className="fill-pur" />
          {i > 0 && <T x={cx(i) - 4} y={y(d.c) - 9} a={i === 7 ? 'middle' : 'end'} c="t-b t-pur" t={komma(d.c)} />}
        </g>
      ))}
      <T x={54} y={386} t="Balken = Fehlerkosten in % · Linie = kumulierter Anteil in %" />
    </Fig>
  );
}

export function Ishikawa({ title, wirkung, oben, unten }) {
  const o = i => 216 + i * 168, u = i => 146 + i * 140;
  return (
    <Fig title={title} w={764} h={322} max={960}
      note="Anordnung der Kategorien nach S. 283 · F. 335; Haupt- und Nebenursache als Leseschema an einer Gräte."
      label={`Fischgrätendiagramm: Wirkung rechts, Hauptpfeil dorthin. Oben ${oben.join(', ')}, unten ${unten.join(', ')}. An einer Gräte hängen Einzel- und Nebenursachen.`}>
      {pfeil => (
        <>
          <path d="M16 160 H612" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M618 160 L650 112 H756 V208 H650 Z" className="voll-ton" />
          <T x={702} y={157} a="middle" c="t-b" t={wirkung} />
          {oben.map((t, i) => (
            <g key={t}><path d={`M${o(i) - 92} 36 L${o(i)} 157`} className="ln" /><T x={o(i) - 92} y={26} a="middle" c="t-l t-b" t={t} /></g>
          ))}
          {unten.map((t, i) => (
            <g key={t}><path d={`M${u(i) - 82} 284 L${u(i)} 163`} className="ln" /><T x={u(i) - 82} y={304} a="middle" c="t-l t-b" t={t} /></g>
          ))}
          <path d="M173 100 H50" className="ln-teal" />
          <path d="M108 100 L84 70" className="ln-pur" />
          <T x={40} y={118} c="t-b t-teal" t="Einzelursache" />
          <T x={6} y={64} c="t-b t-pur" t="Nebenursache" />
        </>
      )}
    </Fig>
  );
}

export function Relationsnetz({ title }) {
  const k = (x, y, w, h, t, z, c = 'box') => (
    <g>
      <Box x={x} y={y} w={w} h={h} t={t} c={c} />
      <rect x={x + w - 36} y={y + h - 8} width="36" height="18" rx="3" className="fill-ink" />
      <T x={x + w - 18} y={y + h + 5} a="middle" c="t-b t-inv" t={z} />
    </g>
  );
  const kanten = [
    'M184 46 H264', 'M150 18 V8 H616 V16', 'M160 74 L286 128', 'M62 74 V132', 'M112 74 L196 254',
    'M404 46 H514', 'M340 74 V122', 'M404 66 L574 254',
    'M536 72 L448 134', 'M536 146 L406 64', 'M640 138 V88', 'M640 192 V254',
    'M166 256 L102 196', 'M300 256 L336 200', 'M236 256 L278 76', 'M520 256 L440 194', 'M122 162 H281',
  ];
  return (
    <Fig title={title} w={744} h={330} max={940}
      note="Knoten, Pfeile und Zählwerte nach S. 288 · F. 340. Schwarzes Feld = hin/weg, die erste Zahl zählt eingehende Pfeile."
      label="Relationsdiagramm: B Initiierung durch die Geschäftsleitung 0/5 wirkt auf Weiterbildung, Bedenken der Mitarbeiter, Ziele, Einführungsteam und Software. Weiterbildung 3/3, Bedenken der Mitarbeiter ernst nehmen 3/1, Ziele festlegen 2/1, Informationsmaterial erstellen 0/3, Einführungsteam bilden 1/3, Wissen der Mitarbeiter erhöhen 2/1. A Einführung neuer Service-Software 6/0 ist die Hauptwirkung.">
      {pfeil => (
        <>
          {kanten.map(d => <path key={d} d={d} className="ln" markerEnd={pfeil('ink')} />)}
          {k(8, 20, 174, 52, ['B · Initiierung durch', 'die Geschäftsleitung'], '0/5', 'voll-ton')}
          {k(268, 22, 134, 48, 'Weiterbildung', '3/3')}
          {k(518, 20, 214, 50, ['Bedenken der Mitarbeiter', 'ernst nehmen'], '3/1')}
          {k(8, 136, 112, 48, 'Ziele festlegen', '2/1')}
          {k(285, 128, 160, 56, ['A · Einführung neuer', 'Service-Software'], '6/0', 'voll-ton')}
          {k(540, 140, 192, 48, ['Informationsmaterial', 'erstellen'], '0/3')}
          {k(140, 258, 182, 46, 'Einführungsteam bilden', '1/3')}
          {k(500, 258, 232, 46, 'Wissen der Mitarbeiter erhöhen', '2/1')}
        </>
      )}
    </Fig>
  );
}

export function Portfolio({ title }) {
  const feld = (x, y, n) => <T x={x} y={y} c="t-l t-b" t={n} />;
  return (
    <Fig title={title} w={470} h={366} max={560}
      note="Felder und Bewegung nach S. 289. Kreisgröße = Umsatz, hier nur als kleiner und größer dargestellt; Konkurrenzkreise weggelassen."
      label="Portfolio mit Marktanteil waagerecht und Marktwachstum senkrecht. Questionmarks oben links, Stars oben rechts, Poor Dogs unten links, Cash Cows unten rechts. Eigenes Produkt wandert von 1 Ist bei Questionmarks zu 2 Soll bei Cash Cows mit größerem Umsatzkreis.">
      {pfeil => (
        <>
          <rect x="60" y="24" width="196" height="146" className="fill-warns" /><rect x="260" y="24" width="196" height="146" className="fill-oks" />
          <rect x="60" y="174" width="196" height="146" className="fill-errs" /><rect x="260" y="174" width="196" height="146" className="flaeche-blau" />
          <path d="M58 322 H464" className="ax" markerEnd={pfeil('ink')} /><path d="M58 322 V16" className="ax" markerEnd={pfeil('ink')} />
          {feld(72, 48, 'Questionmarks')}{feld(272, 48, 'Stars')}{feld(72, 306, 'Poor Dogs')}{feld(272, 306, 'Cash Cows')}
          <path d="M162 116 L322 216" className="ln-ok" markerEnd={pfeil('ok')} />
          <circle cx="146" cy="106" r="16" className="box-ok" /><T x={146} y={111} a="middle" c="t-b" t="1" />
          <circle cx="352" cy="232" r="30" className="box-ok" /><T x={352} y={237} a="middle" c="t-b" t="2" />
          <T x={128} y={136} a="middle" t="Ist" /><T x={400} y={236} t="Soll" />
          <T x={58} y={12} c="t-b" t="Marktwachstum" /><T x={456} y={358} a="end" c="t-b" t="Marktanteil" />
          <T x={52} y={36} a="end" t="hoch" /><T x={52} y={318} a="end" t="niedrig" />
          <T x={60} y={340} t="niedrig" /><T x={456} y={340} a="end" t="hoch" />
        </>
      )}
    </Fig>
  );
}

export function Fehlerbaum({ title }) {
  return (
    <Fig title={title} w={744} h={238} max={940} note="Struktur nach S. 293 · F. 345. Offene Enden: Netz und Apparat defekt werden im Original weiterverzweigt."
      label="Baumdiagramm Telefonausfall: Ast Gerät mit Hörer nicht aufgelegt, Anschlussleitung, Gabelschalter defekt und Apparat defekt; Anschlussleitung verzweigt in Stecker gezogen und Kabel unterbrochen. Ast Netz ist offen.">
      <path d="M126 119 H156 M156 70 V198 M156 70 H180 M156 198 H180 M280 70 H308 M308 26 V214 M308 26 H332 M308 82 H332 M308 138 H332 M308 214 H332 M508 82 H536 M536 58 V110 M536 58 H560 M536 110 H560" className="ln" />
      <path d="M280 198 H298 M508 214 H532" className="ln strich" />
      <Box x={4} y={96} w={122} h={46} t="Telefonausfall" c="voll-ton" tc="t-b" />
      <Box x={180} y={50} w={100} h={40} t="Gerät" c="box-ton" tc="t-b" />
      <Box x={180} y={178} w={100} h={40} t="Netz" c="box-ton" tc="t-b" />
      <Box x={332} y={8} w={176} h={36} t="Hörer nicht aufgelegt" />
      <Box x={332} y={64} w={176} h={36} t="Anschlussleitung?" />
      <Box x={332} y={120} w={176} h={36} t="Gabelschalter defekt" />
      <Box x={332} y={196} w={176} h={36} t="Apparat defekt" />
      <Box x={560} y={40} w={176} h={36} t="Stecker gezogen" c="box-leer" />
      <Box x={560} y={92} w={176} h={36} t="Kabel unterbrochen" c="box-leer" />
    </Fig>
  );
}

export function Entscheidungsplan({ title }) {
  const g = (x, wahl) => (
    <g key={x}>
      <Box x={x} y={196} w={126} h={40} t="Gegenmaßnahme" />
      <circle cx={x + 63} cy={250} r="12" className={wahl ? 'fill-ok' : 'fill-err'} />
      <T x={x + 63} y={255} a="middle" c="t-b t-inv" t={wahl ? '✓' : '✕'} />
    </g>
  );
  return (
    <Fig title={title} w={744} h={270} max={940} note="Prinzip nach S. 296 · F. 348. ✕ verworfen, ✓ ausgewählt, gestrichelt = weitere Zweige."
      label="Problementscheidungsplan: Ziel verzweigt in drei Prozessschritte, diese in mögliche Störungen, diese in Gegenmaßnahmen. Im ausgeführten Ast sind zwei Gegenmaßnahmen verworfen und eine ausgewählt.">
      {pfeil => (
        <>
          <path d="M372 34 L170 62 M372 34 V62 M372 34 L592 62 M150 94 L74 126 M150 94 L206 126 M592 94 L520 126 M592 94 L660 126 M206 160 L78 192 M206 160 V192 M206 160 L340 192 M660 160 V192" className="ln" />
          <path d="M372 94 V124 M660 160 L540 192" className="ln strich" markerEnd={pfeil('ink')} />
          <Box x={312} y={4} w={120} h={30} t="Ziel" c="voll-ton" tc="t-b" />
          {[90, 312, 532].map(x => <Box key={x} x={x} y={64} w={120} h={30} t="Prozessschritt" c="box-ton" tc="t-b" />)}
          {[20, 152, 466, 606].map(x => <Box key={x} x={x} y={128} w={108} h={32} t="Störung" />)}
          <rect x="318" y="128" width="108" height="32" rx="3" className="box strich" />
          <rect x="476" y="196" width="112" height="40" rx="3" className="box strich" />
          {g(12, false)}{g(144, false)}{g(276, true)}{g(600, true)}
        </>
      )}
    </Fig>
  );
}

export function Netzplan({ title, knoten }) {
  const P = { 1: [6, 104], 2: [186, 6], 3: [186, 202], 4: [366, 104], 5: [546, 104] };
  const W = 142, H = 94, krit = new Set(['1-3', '3-4', '4-5']);
  const kanten = [[1, 2], [1, 3], [2, 4], [3, 4], [4, 5]];
  return (
    <Fig title={title} w={696} h={304} max={900}
      note="Werte eigene Vorwärts-/Rückwärtsrechnung (Start 0, direkter Anschluss); gedruckte Knotenwerte siehe Tabelle."
      label={`Vorgangsknotennetz mit fünf Knoten. Kritischer Pfad 1, 3, 4, 5 hervorgehoben. ${knoten.map(n => `Knoten ${n.nr} ${n.name}: Dauer ${n.d}, FAZ ${n.faz}, FEZ ${n.fez}, SAZ ${n.saz}, SEZ ${n.sez}`).join('; ')}.`}>
      {pfeil => (
        <>
          {kanten.map(([a, b]) => {
            const [ax, ay] = P[a], [bx, by] = P[b], k = krit.has(`${a}-${b}`);
            return <path key={`${a}-${b}`} d={`M${ax + W} ${ay + H / 2} L${bx - 3} ${by + H / 2}`} className={k ? 'ln-blau dick' : 'ln'} markerEnd={pfeil(k ? 'blau' : 'ink')} />;
          })}
          {knoten.map(n => {
            const [x, y] = P[n.nr];
            return (
              <g key={n.nr}>
                <rect x={x} y={y} width={W} height={H} rx="3" className={n.krit ? 'box-blau' : 'box'} />
                <T x={x + 9} y={y + 18} c="t-b" t={`${n.nr} · ${n.name}`} />
                <path d={`M${x} ${y + 27} H${x + W} M${x} ${y + 49} H${x + W}`} className="ln-hell" />
                <T x={x + 9} y={y + 43} t={`D = ${n.d}`} />
                <T x={x + W - 9} y={y + 43} a="end" t={`GP = ${n.saz - n.faz}`} />
                <T x={x + 9} y={y + 66} t={`FAZ ${n.faz}`} /><T x={x + W - 9} y={y + 66} a="end" t={`FEZ ${n.fez}`} />
                <T x={x + 9} y={y + 85} t={`SAZ ${n.saz}`} /><T x={x + W - 9} y={y + 85} a="end" t={`SEZ ${n.sez}`} />
              </g>
            );
          })}
        </>
      )}
    </Fig>
  );
}

/* ---------- 10 · QM-Systeme ---------- */

export function QmsHaus({ title, dach, links, rechts, basis }) {
  return (
    <Fig title={title} w={600} h={294} max={760} note="Nach S. 311 · F. 363."
      label={`QM-System als Haus: Dach ${dach[0]}, Säulen ${links[0]} und ${rechts[0]}, Fundament ${basis[0]}.`}>
      <path d="M20 104 L300 12 L580 104 Z" className="voll-ton" />
      <T x={300} y={74} a="middle" t={[<tspan key="d" className="t-b">{dach[0]}</tspan>, dach[1]]} dy={17} />
      <Box x={62} y={112} w={222} h={110} kopf t={links} />
      <Box x={316} y={112} w={222} h={110} kopf t={rechts} />
      <Box x={20} y={230} w={560} h={56} kopf t={basis} c="box-ton" />
    </Fig>
  );
}

export function Prozessmodell({ title, l }) {
  return (
    <Fig title={title} w={764} h={312} max={960}
      note="Nach S. 178 · F. 198 und S. 313 · F. 365 (Modell nach ISO 9000:2005/9001:2008 im Skriptstand)."
      label="Prozessmodell: Forderungen der Kunden bzw. interessierten Parteien gehen als Eingabe in die Produktrealisierung, das Produkt geht an sie zurück. Innen ein Kreis aus Verantwortung der Leitung, Ressourcenmanagement, Produktrealisierung und Messung, Analyse, Verbesserung. Gestrichelt Informationswege.">
      {pfeil => (
        <>
          <rect x="4" y="30" width="126" height="272" rx="3" className="box" /><rect x="634" y="30" width="126" height="272" rx="3" className="box" />
          <T x={67} y={62} a="middle" c="t-b" t={l.parteien} /><T x={697} y={62} a="middle" c="t-b" t={l.parteien} />
          <T x={67} y={180} a="middle" t={l.forderungen} /><T x={697} y={150} a="middle" t={l.zufriedenheit} />
          <Box x={262} y={12} w={240} h={48} t={l.leitung} c="box-ton" tc="t-b" />
          <Box x={172} y={122} w={168} h={54} t={l.ressourcen} c="box-ton" tc="t-b" />
          <Box x={424} y={122} w={168} h={54} t={l.messung} c="box-ton" tc="t-b" />
          <Box x={262} y={244} w={240} h={52} t={l.realisierung} c="voll-ton" tc="t-b" />
          <path d="M260 44 C224 56 216 84 222 118" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M222 178 C216 216 230 246 258 258" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M504 258 C534 246 548 216 542 180" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M542 120 C548 84 540 56 506 44" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <T x={382} y={204} a="middle" c="t-b t-ton" t={l.mitte} />
          <path d="M132 284 H258" className="ln" markerEnd={pfeil('ink')} /><T x={192} y={276} a="middle" t={l.eingabe} />
          <path d="M504 284 H630" className="ln" markerEnd={pfeil('ink')} /><T x={572} y={276} a="middle" t={l.ergebnis} />
          <path d="M132 34 L257 26" className="ln strich" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          <path d="M632 149 H597" className="ln strich" markerEnd={pfeil('ink')} />
          <T x={194} y={18} a="middle" c="t-m" t="Information" />
        </>
      )}
    </Fig>
  );
}

export function DokuPyramide({ title, dach, ebenen }) {
  const k = y => (y - 34) * 0.98;
  const stufe = (a, b, c) => <path d={`M${300 - k(a)} ${a} H${300 + k(a)} L${300 + k(b)} ${b} H${300 - k(b)} Z`} className={c} />;
  return (
    <Fig title={title} w={604} h={320} max={760} note="Nach S. 316 · F. 368."
      label={`Dokumentationspyramide unter ${dach}: Spitze ${ebenen[0][0]}, Mitte ${ebenen[1][0]}, Basis ${ebenen[2][0]}. Nach unten steigt der Detaillierungsgrad, nach oben die Eignung zur externen Verteilung.`}>
      {pfeil => (
        <>
          <T x={300} y={18} a="middle" c="t-l t-b t-ton" t={dach} />
          {stufe(36, 126, 'voll-ton')}{stufe(132, 214, 'box-ton')}{stufe(220, 306, 'box')}
          {ebenen.map(([n, o], i) => (
            <T key={n} x={300} y={[100, 172, 260][i]} a="middle" t={[<tspan key="n" className="t-b">{n}</tspan>, o]} dy={17} />
          ))}
          <path d="M14 300 V40" className="ln" markerEnd={pfeil('ink')} /><T x={26} y={54} t={['extern', 'verteilbar']} />
          <path d="M590 40 V300" className="ln" markerEnd={pfeil('ink')} /><T x={578} y={54} a="end" t={['Detail', 'steigt']} />
        </>
      )}
    </Fig>
  );
}

// Zeilenumbruch an Wortgrenzen für schmale Kästchen.
function umbruch(text, max) {
  return text.split(' ').reduce((zeilen, wort) => {
    const letzte = zeilen[zeilen.length - 1];
    if (letzte && `${letzte} ${wort}`.length <= max) zeilen[zeilen.length - 1] = `${letzte} ${wort}`;
    else zeilen.push(wort);
    return zeilen;
  }, []);
}

export function Efqm({ title, befaehiger, ergebnisse, rueck }) {
  // Durchlauf wie im Original: 1 | 2–4 | 5 | 6–8 | 9
  const spalten = [
    { x: 6, w: 96, items: befaehiger.slice(0, 1), c: 'box-ton' },
    { x: 122, w: 152, items: befaehiger.slice(1, 4), c: 'box-ton' },
    { x: 294, w: 138, items: befaehiger.slice(4), c: 'box-ton' },
    { x: 452, w: 146, items: ergebnisse.slice(0, 3), c: 'box-blau' },
    { x: 618, w: 140, items: ergebnisse.slice(3), c: 'box-blau' },
  ];
  const oben = 46, h1 = 64, luecke = 12, ganz = 3 * h1 + 2 * luecke;
  const mitten = [0, 1, 2].map(i => oben + i * (h1 + luecke) + h1 / 2);
  const summe = items => items.reduce((s, i) => s + i.w, 0);
  const liste = items => items.map(b => `${b.n} ${b.t} ${b.w} %`).join(', ');
  return (
    <Fig title={title} w={764} h={316} max={960}
      note="Anordnung nach S. 325 · F. 378. Kästchengröße ohne Bedeutung, das Gewicht steht im Kästchen; die Summen 50 % sind eigene Rechnung."
      label={`EFQM-Modell 2014 als Durchlauf in fünf Spalten. Befähiger: ${liste(befaehiger)}. Ergebnisse: ${liste(ergebnisse)}. Rückpfeil von den Ergebnissen zu den Befähigern: ${rueck}.`}>
      <path d="M6 6 H416 L432 21 L416 36 H6 Z" className="voll-ton" />
      <T x={214} y={26} a="middle" c="t-l t-b" t={`Befähiger · ${summe(befaehiger)} %`} />
      <path d="M452 6 H742 L758 21 L742 36 H452 Z" className="box-blau" />
      <T x={600} y={26} a="middle" c="t-l t-b" t={`Ergebnisse · ${summe(ergebnisse)} %`} />
      {spalten.slice(0, -1).map((s, i) => mitten.map(y => <path key={`${i}-${y}`} d={`M${s.x + s.w} ${y} H${spalten[i + 1].x}`} className="ln" />))}
      {spalten.filter(s => s.items.length > 1).map(s => mitten.slice(0, -1).map(y => (
        <path key={`${s.x}-${y}`} d={`M${s.x + s.w / 2} ${y + h1 / 2} v${luecke}`} className="ln" />
      )))}
      {spalten.map(s => s.items.map((b, i) => {
        const h = s.items.length > 1 ? h1 : ganz;
        const zeilen = umbruch(`${b.n} ${b.t}`, 20);
        const y = oben + i * (h1 + luecke), start = y + h / 2 - zeilen.length * 7.5 + 4;
        return (
          <g key={b.n}>
            <rect x={s.x} y={y} width={s.w} height={h} rx="3" className={s.c} />
            <T x={s.x + s.w / 2} y={start} a="middle" t={zeilen} />
            <T x={s.x + s.w / 2} y={start + zeilen.length * 15 + 1} a="middle" c="t-b" t={`${b.w} %`} />
          </g>
        );
      }))}
      <path d="M758 276 H24 L6 292 L24 308 H758 Z" className="box-pur" />
      <T x={388} y={297} a="middle" c="t-b" t={rueck} />
    </Fig>
  );
}

export function AuditZeitachse({ title, intern, extern }) {
  const X = (jahr, monat) => 60 + (jahr - 2007) * 176 + (monat - 1) * 176 / 12;
  return (
    <Fig title={title} w={744} h={206} max={940} note="Datiertes Beispiel nach S. 322 · F. 374; Monate keine allgemeine Pflicht."
      label="Zeitachse 2007 bis 2010: interne Audits jeweils im Januar oberhalb, externe Ereignisse jeweils im Juli unterhalb: Zertifizierung 2007, Überwachungen 2008 und 2009, Wiederholungsaudit 2010.">
      {pfeil => (
        <>
          <T x={4} y={14} c="t-b" t="▼ intern · First Party, jeweils Januar" />
          <T x={740} y={14} a="end" c="t-b t-ton" t="● extern · Third Party, jeweils Juli" />
          <path d="M20 88 H736" className="ax dick" markerEnd={pfeil('ink')} />
          {intern.map((t, i) => (
            <g key={t}>
              <path d={`M${X(2007 + i, 1)} 84 l-7 -13 h14 Z`} className="fill-ink" />
              <T x={X(2007 + i, 1)} y={62} a="middle" c="t-b" t={t} />
              <T x={X(2007 + i, 1)} y={106} a="middle" t={String(2007 + i)} />
            </g>
          ))}
          {extern.map((t, i) => (
            <g key={t}>
              <circle cx={X(2007 + i, 7)} cy="88" r="8" className="fill-ton" />
              <T x={X(2007 + i, 7)} y={130} a="middle" c="t-b" t={t.split(' · ')} />
            </g>
          ))}
          <path d={`M${X(2007, 7)} 172 H${X(2010, 7)}`} className="ln-ton dick" markerStart={pfeil('ton')} markerEnd={pfeil('ton')} />
          <T x={(X(2007, 7) + X(2010, 7)) / 2} y={196} a="middle" c="t-b t-ton" t="Zertifikat gilt drei Jahre" />
        </>
      )}
    </Fig>
  );
}
