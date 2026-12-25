// Kleine Merkskizzen der Zusammenfassung. Höchstens acht Kästen, in zwei Minuten nachzuzeichnen.
// Größere Skizzen liegen in heftgross/.
import { Box, Fig, Raute, T } from '../heft/Zeichnen.jsx';

/* ---------- 3 · Prozesse ---------- */

// felder = Kunde, Service, Konzept?, Auftrag, Planung, Konzept erstellen, Angebot
export function Kundenanfrage({ title, felder: f, weg, ja, nein }) {
  return (
    <Fig title={title} w={704} h={164} max={800}
      label="Ablauf einer Kundenanfrage. Der Kunde fragt bei der Serviceabteilung an. Liegt kein Konzept vor, wird es mit dem Kunden erstellt, dann geht ein Angebot zurück an den Kunden. Vergibt er den Auftrag, läuft dieser wieder über den Service. Liegt das Konzept vor, wird der Auftrag eingegeben, danach folgt die Personal- und Terminplanung.">
      {pfeil => {
        const p = { className: 'ln', markerEnd: pfeil('ink') };
        return (
          <>
            <path d="M84 44 H124" {...p} />
            <path d="M258 44 H282" {...p} />
            <path d="M378 44 H414" {...p} />
            <path d="M538 44 H562" {...p} />
            <path d="M330 70 V112" {...p} />
            <path d="M250 134 H222" {...p} />
            <path d="M108 134 H44 V66" className="ln-ton" markerEnd={pfeil('ton')} />
            <Box x={4} y={26} w={80} h={36} t={f[0]} c="voll-ton" tc="t-b" />
            <Box x={128} y={26} w={130} h={36} t={f[1]} c="box-ton" tc="t-b" />
            <Raute x={332} y={44} w={46} h={26} t={f[2]} />
            <Box x={418} y={26} w={120} h={36} t={f[3]} />
            <Box x={566} y={26} w={132} h={36} t={f[4]} />
            <Box x={254} y={116} w={156} h={36} t={f[5]} />
            <Box x={108} y={116} w={110} h={36} t={f[6]} />
            <T x={106} y={14} a="middle" t={weg} />
            <T x={394} y={36} a="middle" t={ja} />
            <T x={338} y={94} t={nein} />
          </>
        );
      }}
    </Fig>
  );
}

// felder = Lastenheft, Konzept, Freigabe, Auftrag, paralleler Ast, Prüfplanung, Muster
export function Angebotsphase({ title, felder: f }) {
  return (
    <Fig title={title} w={704} h={222} max={800}
      label="Angebotsphase. Kundenlastenheft und Machbarkeit prüfen, Konzept und Kalkulation, Freigabe mit Angebot und Verhandlung, Serienauftrag. Parallel zum Konzept laufen die Qualitäts- und Logistikaufgaben und fließen in die Kalkulation ein. Aus der Prüfplanung entsteht ein Muster, das vor der Freigabe vorliegt.">
      {pfeil => {
        const p = { className: 'ln', markerEnd: pfeil('ink') };
        const neben = { className: 'ln-ton', markerEnd: pfeil('ton') };
        return (
          <>
            <path d="M144 118 H186" {...p} />
            <path d="M364 118 H400" {...p} />
            <path d="M552 118 H588" {...p} />
            <path d="M164 118 V36 H186" {...neben} />
            <path d="M164 118 V198 H186" {...neben} />
            <path d="M276 66 V94" {...neben} />
            <path d="M364 198 H420" {...neben} />
            <path d="M478 180 V142" {...neben} />
            <Box x={4} y={98} w={140} h={40} t={f[0]} c="box-ton" />
            <Box x={190} y={98} w={174} h={40} t={f[1]} tc="t-b" />
            <Box x={404} y={98} w={148} h={40} t={f[2]} tc="t-b" />
            <Box x={592} y={98} w={106} h={40} t={f[3]} c="voll-ton" tc="t-b" />
            <Box x={190} y={6} w={174} h={60} t={f[4]} />
            <Box x={190} y={180} w={174} h={36} t={f[5]} />
            <Box x={424} y={180} w={108} h={36} t={f[6]} />
          </>
        );
      }}
    </Fig>
  );
}

// Kurvenform nach S. 190: ein gemeinsamer Ist-Verlauf, der sich erst beim Wirken der Maßnahme teilt.
export function Eingriff({ title, verlauf, zeit, soll, achsen }) {
  return (
    <Fig title={title} w={560} h={250} max={640}
      label="Kontrollgröße über den Phasen. Alle Ist-Verläufe folgen zuerst derselben Kurve über dem gestrichelten Soll. Früh erkannt wirkt die Maßnahme nach kurzer Verzögerung und Kurve 1 endet bei 100 Prozent. Erst bei 100 Prozent erkannt wirkt sie zu spät und Kurve 2 bleibt darüber. Ohne Kontrolle steigt Kurve 3 weiter.">
      {pfeil => (
        <>
          <path d="M44 220 H440" className="ax" markerEnd={pfeil('ink')} />
          <path d="M44 220 V12" className="ax" markerEnd={pfeil('ink')} />
          <T x={52} y={18} c="t-b" t={achsen[0]} />
          <T x={440} y={240} a="end" c="t-b" t={achsen[1]} />
          <path d="M44 92 H400" className="ln-hell" />
          <T x={38} y={96} a="end" t="100 %" />
          <path d="M88 162 V220 M118 138 V220 M200 92 V220 M244 70 V220" className="ln-hell" />
          <path d="M44 220 C100 150 200 98 396 92" className="ln-ok strich" />
          <path d="M118 138 C150 112 240 96 396 91" className="ln-ton dick" />
          <path d="M244 70 C290 54 340 51 396 50" className="ln-warn dick" />
          <path d="M44 220 C70 182 92 160 118 138 C145 116 172 104 200 92 C216 85 230 77 244 70 C290 48 340 28 396 16" className="ln-err dick" />
          <circle cx="118" cy="138" r="4" className="voll-ton" />
          <circle cx="244" cy="70" r="4" className="voll-ton" />
          <path d="M88 204 H116" className="ln" markerEnd={pfeil('ink')} />
          <path d="M200 204 H242" className="ln" markerEnd={pfeil('ink')} />
          <T x={252} y={208} t={zeit[2]} />
          {[[82, 0], [128, 1], [196, 0], [250, 1]].map(([x, i]) => <T key={x} x={x} y={238} a="middle" t={zeit[i]} />)}
          <T x={404} y={20} c="t-b t-err" t={verlauf[2]} />
          <T x={404} y={54} c="t-b t-warn" t={verlauf[1]} />
          <T x={404} y={90} c="t-b t-ton" t={verlauf[0]} />
          <T x={404} y={108} c="t-ok" t={soll} />
        </>
      )}
    </Fig>
  );
}

/* ---------- 2 · Prinzip des QM ---------- */

export function FehlerKosten({ title, links, rechts }) {
  return (
    <Fig title={title} w={520} h={216} max={600}
      label="Zwei Kurven über dem Produktlebenslauf. Die Fehlerentstehung hat ihren Gipfel früh in Entwicklung und Ablaufplanung, die Kostenentstehung hat ihren höheren Gipfel spät bei der Prüfung.">
      {pfeil => (
        <>
          <path d="M20 180 H510" className="ax" markerEnd={pfeil('ink')} />
          <path d="M24 180 C70 100 120 70 170 70 C250 70 290 178 420 179" className="ln-ok dick" />
          <path d="M110 180 C320 176 330 160 352 90 C370 20 400 20 418 90 C432 150 450 178 480 179" className="ln-blau dick" />
          <T x={170} y={56} a="middle" c="t-b t-ok" t="Fehler entstehen" />
          <T x={300} y={34} a="end" c="t-b t-blau" t="Kosten entstehen" />
          <path d="M306 30 H362" className="ln" markerEnd={pfeil('ink')} />
          <T x={165} y={130} a="middle" t={links} />
          <T x={452} y={60} t={rechts} />
          <T x={24} y={202} t="Definition · Entwicklung" />
          <T x={500} y={202} a="end" t="Prüfung · Einsatz" />
        </>
      )}
    </Fig>
  );
}

export function Lenkung({ title, felder }) {
  const kurven = [
    ['M16 60 C80 62 120 80 146 134', 'ln-err'],
    ['M16 60 Q50 64 58 92 V60 Q92 64 100 92 V60 Q134 64 142 92', 'ln-ton'],
    ['M16 60 Q50 52 56 52 V43 Q84 38 92 36 V14 L146 7', 'ln-ok'],
  ];
  return (
    <Fig title={title} w={560} h={190} max={680}
      label="Drei Verläufe der relativen Qualität über der Zeit. Ohne Lenkung fällt sie ab. Mit Lenkung wird sie immer wieder auf den Wert 1 zurückgeführt. Mit KVP steigt sie in Stufen über 1, eine Innovation bringt einen großen Sprung.">
      {pfeil => felder.map((t, i) => (
        <g key={i} transform={`translate(${14 + i * 186} 0)`}>
          <path d="M14 144 H164" className="ax" markerEnd={pfeil('ink')} />
          <path d="M14 144 V4" className="ax" markerEnd={pfeil('ink')} />
          <path d="M14 60 H156" className="ln-hell" />
          <T x={8} y={64} a="end" t="1" />
          <path d={kurven[i][0]} className={`${kurven[i][1]} dick`} />
          <T x={86} y={164} a="middle" c="t-b" t={t} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- 1 · Bedeutung und Eigenschaften ---------- */

// werte = [[Jahr, 'gedruckter Wert'], …]. Höhe maßstäblich, Zwischenjahre fehlen.
export function Absatzknick({ title, werte }) {
  const punkte = werte.map(([jahr, wert], i) => {
    const zahl = Number(wert.replace('.', ''));
    return { jahr, wert, x: 60 + i * 110, y: 170 - zahl * 0.0014 };
  });
  return (
    <Fig title={title} w={560} h={206} max={640}
      label={`Audi-Absatz in den USA in Stück: ${werte.map(([j, w]) => `${j} ${w}`).join(', ')}. Nur diese Jahre sind gezeichnet.`}>
      <path d="M20 170 H540" className="ax" />
      <path d={`M${punkte.map(p => `${p.x} ${p.y}`).join(' L')}`} className="ln-err dick" />
      {punkte.map((p, i) => (
        <g key={p.jahr}>
          <circle cx={p.x} cy={p.y} r="4" className="voll-ton" />
          <T x={p.x} y={i % 2 ? p.y + 20 : p.y - 12} a="middle" c="t-b" t={p.wert} />
          <T x={p.x} y={192} a="middle" t={p.jahr} />
        </g>
      ))}
    </Fig>
  );
}

export function Interessen({ title, kunde, produzent, allgemein }) {
  return (
    <Fig title={title} w={560} h={190} max={640}
      label="Dreieck aus Kunde, Allgemeinheit und Produzent. Zwischen allen dreien laufen Pfeile in beide Richtungen.">
      {pfeil => (
        <>
          <Box x={6} y={10} w={196} h={50} t={['Kunde', kunde]} kopf />
          <Box x={358} y={10} w={196} h={50} t={['Allgemeinheit', allgemein]} kopf />
          <Box x={160} y={130} w={240} h={50} t={['Produzent', produzent]} kopf c="box-ton" />
          <path d="M206 35 H354" className="ln" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          <path d="M104 64 L204 126" className="ln" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          <path d="M456 64 L356 126" className="ln" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
        </>
      )}
    </Fig>
  );
}

export function SiebenM({ title, namen }) {
  return (
    <Fig title={title} w={420} h={300} max={480}
      label={`Sieben Einflussfaktoren wirken auf die Qualität: ${namen.join(', ')}.`}>
      {namen.map((name, i) => {
        const winkel = (i / namen.length) * 2 * Math.PI - Math.PI / 2;
        const x = 210 + 148 * Math.cos(winkel);
        const y = 150 + 120 * Math.sin(winkel);
        return (
          <g key={name}>
            <line x1={x} y1={y} x2="210" y2="150" className="ln" />
            <Box x={x - 50} y={y - 15} w={100} h={30} t={name} />
          </g>
        );
      })}
      <Box x={155} y={130} w={110} h={40} t="Qualität" c="voll-ton" tc="t-b" />
    </Fig>
  );
}

// felder = [[Kopf, Merkmale], …] in der Reihenfolge Führung, Politik, Mitarbeiter, Prozess
export function FuehrungsKette({ title, felder }) {
  const plaetze = [[10, 70], [200, 10], [200, 130], [390, 70]];
  return (
    <Fig title={title} w={590} h={190} max={700}
      label="Zusammenhänge ohne Richtung: Führung mit Politik, Mitarbeiter und Prozess, Politik mit Mitarbeiter, Mitarbeiter mit Prozess.">
      {pfeil => (
        <>
          {['M96 66 L196 36', 'M96 124 L196 154', 'M394 154 L488 124', 'M295 64 V126', 'M204 95 H386'].map(d => (
            <path key={d} d={d} className="ln" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          ))}
          {felder.map(([kopf, text], i) => (
            <Box key={kopf} x={plaetze[i][0]} y={plaetze[i][1]} w={190} h={50} t={[kopf, text]} kopf c={i ? 'box' : 'box-ton'} />
          ))}
        </>
      )}
    </Fig>
  );
}
