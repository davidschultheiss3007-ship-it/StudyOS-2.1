// Figuren zu den Heftabschnitten 1 bis 4.
import { Fig, T, Box } from './Zeichnen.jsx';
import { glocke, komma } from './kurven.js';

/* ---------- 1 · Qualität und Erfolg ---------- */

export function QtkDreieck({ title }) {
  const ecke = (x, y, k) => (
    <g>
      <circle cx={x} cy={y} r="22" className="box-ton" />
      <T x={x} y={y + 6} a="middle" c="t-l t-b" t={k} />
    </g>
  );
  return (
    <Fig title={title} w={360} h={266} max={420}
      label="Dreieck Qualität, Zeit, Kosten. Drei Pfeile zeigen nach innen auf Flexibilität gleich Erfolg.">
      {pfeil => (
        <>
          <path d="M180 40 L52 200 L308 200 Z" className="ln-hell" />
          <path d="M180 68 V110" className="ln-ton" markerEnd={pfeil('ton')} />
          <path d="M76 188 L126 162" className="ln-ton" markerEnd={pfeil('ton')} />
          <path d="M284 188 L234 162" className="ln-ton" markerEnd={pfeil('ton')} />
          {ecke(180, 40, 'Q')}{ecke(52, 200, 'T')}{ecke(308, 200, 'C')}
          <T x={180} y={136} a="middle" c="t-b" t="Flexibilität" />
          <T x={180} y={153} a="middle" t="= Erfolg" />
          <T x={212} y={34} t={['Quality', 'so gut wie möglich']} />
          <T x={14} y={240} t={['Time', 'so schnell wie möglich']} />
          <T x={346} y={240} a="end" t={['Costs', 'so günstig wie möglich']} />
        </>
      )}
    </Fig>
  );
}

export function Zehnerregel({ title, stufen }) {
  const X = i => 74 + i * 150;
  return (
    <Fig title={title} w={750} h={196} max={940}
      note="Dekadenlineal: gleicher Abstand bedeutet Faktor 10. Faktoren laut Skript, die Darstellung als Lineal ist eine eigene Weiterentwicklung."
      label={`Dekadenlineal der Zehnerregel. ${stufen.map(s => `${s.k} Faktor ${s.f}`).join(', ')}. Jeder Übergang bedeutet das Zehnfache, vier Übergänge das Zehntausendfache.`}>
      {pfeil => (
        <>
          <T x={X(2)} y={16} a="middle" c="t-b t-ton" t="4 Übergänge = 10⁴ = 10.000" />
          <path d={`M${X(0)} 36 V26 H${X(4)} V36`} className="ln-ton" />
          <path d={`M10 112 H742`} className="ax" markerEnd={pfeil('ink')} />
          {stufen.map((s, i) => (
            <g key={s.k}>
              {i < stufen.length - 1 && (
                <>
                  <path d={`M${X(i) + 10} 100 Q${X(i) + 75} 48 ${X(i + 1) - 12} 98`} className="ln" markerEnd={pfeil('ink')} />
                  <T x={X(i) + 75} y={62} a="middle" t="× 10" />
                </>
              )}
              <circle cx={X(i)} cy="112" r="7" className={i > 2 ? 'fill-err' : i > 1 ? 'fill-warn' : 'fill-ton'} />
              <T x={X(i)} y={146} a="middle" c="t-xl t-b" t={s.f} />
              <T x={X(i)} y={168} a="middle" t={s.k} />
            </g>
          ))}
          <T x={742} y={190} a="end" c="t-m" t="Entdeckung später →" />
        </>
      )}
    </Fig>
  );
}

/* ---------- 2 · Kundenzufriedenheit ---------- */

export function KanoModell({ title }) {
  return (
    <Fig title={title} w={560} h={446} max={760}
      note="Rekonstruktion nach S. 58 · F. 60, Kurven qualitativ ohne Skala."
      label="Kano-Modell: waagerecht Erfüllungsgrad, senkrecht Zufriedenheit. Leistung als Gerade durch den Ursprung, Begeisterung beginnt nahe neutral und steigt steil, Basis steigt von tief unten und bleibt unter der Nulllinie. Zeitpfeil diagonal von oben links durch den Ursprung nach unten rechts.">
      {pfeil => (
        <>
          <rect x="26" y="24" width="510" height="191" className="fill-oks" />
          <rect x="26" y="215" width="510" height="200" className="fill-errs" />
          <path d="M26 215 H540" className="ax" markerEnd={pfeil('ink')} />
          <path d="M280 415 V26" className="ax" markerEnd={pfeil('ink')} />
          <T x={280} y={16} a="middle" c="t-b" t="Kundenzufriedenheit" />
          <T x={280} y={436} a="middle" c="t-b" t="Unzufriedenheit" />
          <T x={32} y={234} t="nicht erfüllt" />
          <T x={534} y={192} a="end" t={['Erfüllungsgrad', 'übertroffen']} />
          <path d="M60 385 L500 45" className="ln-blau" />
          <path d="M44 203 C251 200 368 164 468 34" className="ln-pur" />
          <path d="M86 412 C148 266 280 234 508 227" className="ln-teal" />
          <path d="M190 130 L372 302" className="ln strich" markerEnd={pfeil('ink')} />
          <T x={184} y={124} a="end" c="t-b" t="zeitliche Tendenz" />
          <T x={40} y={166} c="t-b t-pur" t="Begeisterung" />
          <T x={40} y={182} t="noch unbewusst" />
          <T x={402} y={60} a="end" t="Sonderausstattung" />
          <T x={534} y={104} a="end" c="t-b t-blau" t="Leistung" />
          <T x={534} y={120} a="end" t="hohe Lebensdauer" />
          <T x={122} y={390} c="t-blau" t="Rost" />
          <T x={534} y={250} a="end" c="t-b t-teal" t="Basis" />
          <T x={534} y={266} a="end" t="selbstverständlich" />
        </>
      )}
    </Fig>
  );
}

/* ---------- 3 · Einflussfaktoren ---------- */

export function Messabweichungen({ title }) {
  return (
    <Fig title={title} w={560} h={214} max={720}
      note="Nach S. 98 · F. 104 (Abstand und Streuung), grober Ausreißer als eigene Ergänzung."
      label="Zahlenstrahl mit wahrem Wert x w und gemessenem Mittelwert x quer. Der Abstand ist die systematische Abweichung. Die Glockenkurve um x quer zeigt die Streuung s. Ein einzelner weit entfernter Punkt ist ein grober Fehler.">
      {pfeil => (
        <>
          <path d="M16 180 H548" className="ax" markerEnd={pfeil('ink')} />
          <path d={`${glocke(196, 444, 179, 108, 320, 40)}Z`} className="flaeche-ton" />
          <path d="M170 186 V44" className="ln-ok" />
          <path d="M320 186 V44" className="ln strich" />
          <path d="M175 50 H315" className="ln-err" markerStart={pfeil('err')} markerEnd={pfeil('err')} />
          <T x={245} y={20} a="middle" c="t-b t-err" t={['systematisch', '= bekannter Versatz uₛ']} />
          <path d="M281 152 H359" className="ln" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          <T x={398} y={92} c="t-b" t={['zufällig', 'Streuung ±s um x̄']} />
          <T x={170} y={204} a="middle" c="t-b t-ok" t="wahrer Wert (xw)" />
          <T x={330} y={204} a="middle" c="t-b" t="Mittelwert x̄" />
          <circle cx="510" cy="173" r="5" className="fill-warn" />
          <T x={510} y={158} a="middle" c="t-b t-warn" t="grob" />
        </>
      )}
    </Fig>
  );
}

/* ---------- 4 · Lieferantenbewertung ---------- */

// Zwei Gewichtungsstufen als Bänder. Bandbreite = gedrucktes Gewicht.
export function Gewichtsfluss({ title }) {
  const band = (x0, a, x1, b, h) => {
    const m = (x0 + x1) / 2;
    return `M${x0} ${a} C${m} ${a} ${m} ${b} ${x1} ${b} V${b + h} C${m} ${b + h} ${m} ${a + h} ${x0} ${a + h} Z`;
  };
  const links = [
    ['QZ1 · Serie', '0,5', 24, 65, 60], ['QZ2 · ppm', '0,3', 103, 39, 125],
    ['QZ3 · Zertifizierung', '0,1', 156, 13, 164], ['QZ4 · Muster', '0,1', 183, 13, 177],
  ];
  return (
    <Fig title={title} w={764} h={312} max={940}
      note="Eigene Weiterentwicklung. Die Bandbreiten folgen den gedruckten Gewichten beider Stufen."
      label="Flussbild der Gewichte. QZ1 mit 0,5, QZ2 mit 0,3, QZ3 mit 0,1 und QZ4 mit 0,1 laufen zuerst in Q zusammen. Q mit 0,65 und Logistik L mit 0,35 laufen danach in G zusammen. G führt zu den Klassen A, AB, B oder C.">
      {links.map(([n, g, y, h, ziel], i) => (
        <g key={n}>
          <path d={band(200, y, 400, ziel, h)} className={i % 2 ? 'flaeche-ton' : 'flaeche-ton2'} />
          <T x={0} y={y + h / 2 + 4} c="t-b" t={n} />
          <T x={192} y={y + h / 2 + 4} a="end" t={`× ${g}`} />
        </g>
      ))}
      <path d={band(410, 60, 610, 60, 130)} className="flaeche-ton2" />
      <path d={band(200, 232, 610, 190, 70)} className="flaeche-teal" />
      <T x={0} y={271} c="t-b" t="L · Logistik" />
      <T x={192} y={271} a="end" t="× 0,35" />
      <rect x="400" y="60" width="10" height="130" className="fill-ton" />
      <rect x="610" y="60" width="10" height="200" className="fill-ink" />
      <T x={405} y={48} a="middle" c="t-b" t="Q · Qualitätsnote" />
      <T x={510} y={130} a="middle" c="t-b" t="× 0,65" />
      <T x={615} y={34} a="middle" c="t-b" t="G" />
      <T x={615} y={50} a="middle" t="Gesamtpunkte" />
      <T x={634} y={92} dy={24} t={['A · 90 bis 100', 'AB · 80 bis unter 90', 'B · 60 bis unter 80', 'C · unter 60']} />
      <T x={300} y={306} a="middle" c="t-m" t="Stufe 1" />
      <T x={510} y={306} a="middle" c="t-m" t="Stufe 2" />
    </Fig>
  );
}

// Skala für den Bewertungsbogen. klassen = [{ k, von, bis, farbe }]
export function Klassenskala({ klassen, marke }) {
  const X = v => 10 + v * 7;
  return (
    <Fig w={720} h={86} max={940}
      label={`Punkteskala 0 bis 100 mit den Klassen ${klassen.map(k => `${k.k} ${k.von} bis ${k.bis}`).join(', ')}. Markiert ist G gleich ${komma(marke)}.`}>
      {klassen.map(k => (
        <g key={k.k}>
          <rect x={X(k.von)} y="32" width={(k.bis - k.von) * 7} height="28" className={k.farbe} />
          <T x={X((k.von + k.bis) / 2)} y={51} a="middle" c="t-b" t={k.k} />
          <T x={X(k.von)} y={78} a={k.von ? 'middle' : 'start'} t={String(k.von)} />
        </g>
      ))}
      <T x={X(100)} y={78} a="end" t="100" />
      <path d={`M${X(marke)} 30 l-6 -9 h12 Z`} className="fill-ink" />
      <T x={X(marke)} y={16} a="middle" c="t-b" t={`G = ${komma(marke)}`} />
    </Fig>
  );
}
