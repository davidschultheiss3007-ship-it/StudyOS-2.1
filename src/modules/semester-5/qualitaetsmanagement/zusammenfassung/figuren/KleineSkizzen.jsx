// Kleine Merkskizzen der Zusammenfassung. Höchstens acht Kästen, in zwei Minuten nachzuzeichnen.
// Größere Skizzen liegen in GrosseSkizzen.jsx.
import { Box, Fig, Raute, T } from '@/components/learning/notebook/Zeichnen.jsx';
import { glocke, kurve } from '@/components/learning/notebook/kurven.js';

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

/* ---------- 4 · Optimierung ---------- */

// felder = Forderungen, Produktqualität, Prozessqualität, 6 M
export function Beziehungen({ title, felder: f }) {
  return (
    <Fig title={title} w={560} h={206} max={640}
      label="Vier Felder, jedes mit jedem in beide Richtungen verbunden: Forderungen von Kunde, Allgemeinheit und Hersteller, Produktqualität, Prozessqualität und die 6 M als Einflussfaktoren.">
      {pfeil => (
        <>
          {['M280 60 V142', 'M154 101 H406', 'M154 28 H80 V79', 'M406 28 H480 V79', 'M154 176 H80 V123', 'M406 176 H480 V123'].map(d => (
            <path key={d} d={d} className="ln" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          ))}
          <Box x={158} y={4} w={244} h={52} t={f[0]} kopf c="box-ton" />
          <Box x={6} y={83} w={144} h={36} t={f[1]} tc="t-b" />
          <Box x={410} y={83} w={144} h={36} t={f[2]} tc="t-b" />
          <Box x={158} y={146} w={244} h={56} t={f[3]} kopf c="box-ton" />
        </>
      )}
    </Fig>
  );
}

// felder = Lenkungsfaktoren, Prozess, Störfaktoren, Six Sigma mit Bausteinen
export function StreuungSenken({ title, felder: f, wirkung, ergebnis }) {
  return (
    <Fig title={title} w={640} h={204} max={740}
      label="Lenkungsfaktoren und Störfaktoren aus den 6 M wirken von oben und unten auf den Prozess. Six Sigma vermindert die Streuung beider Einflüsse, dadurch streut auch das Ergebnis des Prozesses weniger.">
      {pfeil => (
        <>
          <path d="M96 42 V80" className="ln" markerEnd={pfeil('ink')} />
          <path d="M96 162 V126" className="ln" markerEnd={pfeil('ink')} />
          <path d="M446 60 H104" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M446 146 H104" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M184 103 H410" className="ln" markerEnd={pfeil('ink')} />
          <T x={300} y={52} a="middle" c="t-b t-ton" t={wirkung} />
          <T x={300} y={138} a="middle" c="t-b t-ton" t={wirkung} />
          <T x={312} y={96} a="middle" t={ergebnis} />
          <Box x={8} y={6} w={176} h={36} t={f[0]} />
          <Box x={8} y={84} w={176} h={38} t={f[1]} c="voll-ton" tc="t-b" />
          <Box x={8} y={162} w={176} h={36} t={f[2]} />
          <Box x={450} y={6} w={182} h={192} t={f[3]} kopf c="box-ton" />
        </>
      )}
    </Fig>
  );
}

// Nach S. 209: eine mittige und zwei langfristig verschobene Glocken, Grenzen maßstäblich in σ.
export function SigmaShift({ title, namen: n }) {
  const X = z => 320 + z * 44;
  const g = mu => glocke(X(mu - 3.6), X(mu + 3.6), 179, 118, X(mu), 44);
  return (
    <Fig title={title} w={640} h={240} max={740}
      label="Normalverteilung um den Sollwert mit Grenzen bei minus und plus 6 Sigma. Gestrichelt zwei langfristig um minus und plus 1,5 Sigma verschobene Verteilungen. Von der nach rechts verschobenen Mitte bleiben 4,5 Sigma bis zur oberen Grenze.">
      {pfeil => (
        <>
          <path d="M20 180 H620" className="ax" />
          {[-6, -1.5, 0, 1.5, 6].map(z => (
            <g key={z}><path d={`M${X(z)} 180 v6`} className="ax" /><T x={X(z)} y={200} a="middle" t={z ? `${z > 0 ? '+' : '−'}${String(Math.abs(z)).replace('.', ',')}σ` : '0'} /></g>
          ))}
          <path d={`M${X(-6)} 180 V34 M${X(6)} 180 V34`} className="ln-err" />
          <path d={g(-1.5)} className="ln-pur strich" />
          <path d={g(1.5)} className="ln-pur strich" />
          <path d={g(0)} className="ln-blau dick" />
          <T x={X(0)} y={18} a="middle" c="t-b t-blau" t={[n[0], n[1]]} />
          <T x={X(-6)} y={24} a="middle" c="t-b t-err" t={n[2]} />
          <T x={X(6)} y={24} a="middle" c="t-b t-err" t={n[3]} />
          <T x={X(2.6)} y={84} c="t-b t-pur" t={n[4]} />
          <path d={`M${X(1.5)} 218 H${X(6) - 2}`} className="ln-pur" markerStart={pfeil('pur')} markerEnd={pfeil('pur')} />
          <T x={X(3.75)} y={235} a="middle" c="t-b t-pur" t={n[5]} />
        </>
      )}
    </Fig>
  );
}

// felder = Fehlleistung, Störung, Stillstand, vier Maschinen, Abzug (S. 220, 222, 223)
export function StoerBaum({ title, felder: f }) {
  return (
    <Fig title={title} w={700} h={190} max={800}
      label={`Baum der Fehlleistung. ${f[0].join(' ')} teilt sich in ${f[1].join(' ')} und ${f[2].join(' ')}. Die technische Störung verteilt sich auf ${f.slice(3, 7).map(t => t.join(' ')).join(', ')}. Größter Einzelposten bei Transnova: ${f[7].join(' ')}.`}>
      {pfeil => {
        const p = { className: 'ln', markerEnd: pfeil('ink') };
        const haupt = { className: 'ln-ton dick', markerEnd: pfeil('ton') };
        return (
          <>
            <path d="M122 82 L156 50" {...haupt} />
            <path d="M122 98 L156 134" {...p} />
            <path d="M312 40 L356 24" {...haupt} />
            {[70, 118, 166].map(y => <path key={y} d={`M312 48 L356 ${y}`} {...p} />)}
            <path d="M494 22 H536" {...haupt} />
            <Box x={4} y={69} w={118} h={42} t={f[0]} kopf c="box-ton" />
            <Box x={160} y={24} w={152} h={42} t={f[1]} kopf c="box-ton" />
            <Box x={160} y={118} w={152} h={42} t={f[2]} kopf />
            {f.slice(3, 7).map((t, i) => <Box key={t[0]} x={360} y={2 + i * 48} w={134} h={40} t={t} kopf c={i ? 'box' : 'box-ton'} />)}
            <Box x={540} y={2} w={156} h={40} t={f[7]} kopf c="voll-ton" />
          </>
        );
      }}
    </Fig>
  );
}

// stufen = drei Arbeitsstationen (im Skript fünf), lager = Fertiglager, arten = [[Name, Merksätze …], …] für PPS und Kanban
export function PpsKanban({ title, zentrale, stufen, lager, arten }) {
  const X = i => 6 + i * 156;
  return (
    <Fig title={title} w={576} h={352} max={680}
      label="Zwei gleiche Ketten, im Skript mit fünf statt drei Stationen: Rohmaterial, Bearbeitung, Endmontage und Fertiglager, dazwischen Zwischenlager, Material fließt nach rechts. PPS: Jede Station meldet an die zentrale Produktionssteuerung und erhält von dort Eingriffe, das Fertiglager meldet nur. Kanban: Die Zentrale steuert nur die Endmontage, jedes Zwischenlager meldet seinen Bedarf an die Station davor, das Fertiglager meldet an die Zentrale.">
      {pfeil => arten.map((art, z) => (
        <g key={art[0]} transform={`translate(0 ${z * 180})`}>
          <Box x={6} y={22} w={564} h={26} t={zentrale} c="box-blau" tc="t-b" />
          <T x={6} y={14} c="t-b" t={art[0]} />
          <T x={570} y={14} a="end" t={art[1]} />
          {stufen.map((s, i) => (
            <g key={s}>
              <Box x={X(i)} y={82} w={112} h={42} t={s} />
              {!z ? (
                <>
                  <path d={`M${X(i) + 30} 82 V52`} className="ln" markerEnd={pfeil('ink')} />
                  <path d={`M${X(i) + 72} 48 V78`} className="ln-pur strich" markerEnd={pfeil('pur')} />
                </>
              ) : null}
              {z && i === 2 ? <path d={`M${X(i) + 56} 48 V78`} className="ln-pur strich" markerEnd={pfeil('pur')} /> : null}
              {i < 2 ? <path d={`M${X(i) + 122} 88 H${X(i) + 146} L${X(i) + 134} 122 Z`} className="box-warn" /> : null}
              {z && i < 2 ? <path d={`M${X(i) + 134} 125 C${X(i) + 130} 158 ${X(i) + 64} 160 ${X(i) + 56} 128`} className="ln-pur strich" markerEnd={pfeil('pur')} /> : null}
              <path d={`M${X(i) + 112} 103 H${X(i) + 152}`} className="ln-ok" markerEnd={pfeil('ok')} />
            </g>
          ))}
          <path d="M476 76 H568 L522 152 Z" className="box-warn" />
          <T x={522} y={92} a="middle" t={lager} />
          <path d="M522 74 V52" className="ln" markerEnd={pfeil('ink')} />
        </g>
      ))}
    </Fig>
  );
}

/* ---------- 5 · Techniken ---------- */

// Felder nach S. 249, Schrittnummern nach S. 250–251. felder = Dach, WIE, WAS, Matrix, WARUM, WIE VIEL, WIEVIEL/WIEGUT
export function QfdSchritte({ title, felder: f, alles }) {
  const nr = (x, y, n) => <g key={`${n}${x}`}><circle cx={x} cy={y} r="11" className="fill-ink" /><T x={x} y={y + 4} a="middle" c="t-b t-inv" t={n} /></g>;
  return (
    <Fig title={title} w={620} h={318} max={720}
      label="Haus der Qualität. Dach: Korrelation der WIE untereinander. Darunter WIE, links WAS mit Gewicht, in der Mitte der Unterstützungsgrad der WIE zu den WAS, rechts WARUM, unten WIE VIEL, links unten Wieviel und Wiegut. Schritt 1 gehört zu WAS, 2 zu WIE, 3 zu WIE VIEL, 4 zu Matrix und Dach, 5 zu WARUM und zum technischen Vergleich unten, 6 zum ganzen Haus.">
      <path d="M176 92 L310 8 L444 92 Z" className="box-pur" />
      <T x={310} y={62} a="middle" t={f[0]} />
      <Box x={176} y={98} w={268} h={46} t={f[1]} kopf c="box-blau" />
      <Box x={6} y={150} w={164} h={104} t={f[2]} kopf c="box-teal" />
      <Box x={176} y={150} w={268} h={104} t={f[3]} />
      <Box x={450} y={150} w={164} h={104} t={f[4]} kopf c="box-warn" />
      <Box x={176} y={260} w={268} h={50} t={f[5]} kopf c="box-blau" />
      <Box x={6} y={260} w={164} h={50} t={f[6]} />
      {nr(20, 164, '1')}{nr(190, 112, '2')}{nr(190, 274, '3')}{nr(190, 164, '4')}{nr(310, 30, '4')}{nr(464, 164, '5')}{nr(430, 274, '5')}{nr(480, 40, '6')}
      <T x={498} y={44} t={alles} />
    </Fig>
  );
}

// felder = Start, drei Fragen, Ergebnis bei dreimal ja, Ergebnis bei nein
export function PokaYoke({ title, felder: f, ja, nein }) {
  const M = [202, 378, 554];
  return (
    <Fig title={title} w={764} h={166} max={860}
      label="Entscheidungsweg Poka Yoke. Fehler bestimmen und Ursache festlegen. Drei Fragen: menschlicher Irrtum, nur durch 100-Prozent-Prüfung zu verhindern, plötzliches Auftreten. Dreimal ja heißt Poka Yoke fähig, einmal nein heißt andere Methoden verwenden.">
      {pfeil => (
        <>
          {[[100, 122], [282, 298], [458, 474], [634, 650]].map(([a, b]) => <path key={a} d={`M${a} 48 H${b}`} className="ln" markerEnd={pfeil('ink')} />)}
          {M.map((x, i) => (
            <g key={x}>
              <path d={`M${x} 92 V126`} className="ln-err" markerEnd={pfeil('err')} />
              <T x={x + 8} y={112} c="t-err" t={nein} />
              <T x={x + 88} y={38} a="middle" c="t-ok" t={ja} />
              <Raute x={x} y={48} w={78} h={42} t={f[1 + i]} />
            </g>
          ))}
          <Box x={4} y={26} w={96} h={44} t={f[0]} />
          <Box x={654} y={22} w={106} h={52} t={f[4]} kopf c="box-ok" />
          <Box x={124} y={130} w={508} h={30} t={f[5]} c="box-err" />
        </>
      )}
    </Fig>
  );
}

// Links Verlustverständnis nach S. 260, rechts Prozess A und B nach S. 261. Qualitativ.
export function Verlust({ title, namen: n, merkmal }) {
  const feld = (x0, inhalt, pfeil) => (
    <g>
      {[90, 170, 250].map((x, i) => (
        <g key={x}><path d={`M${x0 + x} 196 V34`} className="ln-hell strich" /><T x={x0 + x} y={214} a="middle" c={i === 1 ? 't-b' : ''} t={merkmal[i]} /></g>
      ))}
      <path d={`M${x0 + 20} 196 H${x0 + 334}`} className="ax" markerEnd={pfeil('ink')} />
      <path d={`M${x0 + 20} 196 V26`} className="ax" markerEnd={pfeil('ink')} />
      <T x={x0 + 14} y={16} c="t-b" t={merkmal[3]} />
      {inhalt}
    </g>
  );
  const parabel = (z, a, b) => kurve(x => 195 - 0.0098 * (x - z) ** 2, z + a, z + b);
  return (
    <Fig title={title} w={720} h={222} max={860}
      label="Links: Bisher ist der Verlust innerhalb der Grenzwerte null und springt außerhalb auf einen festen Wert. Nach Taguchi wächst er als Parabel mit jedem Abstand vom Zielwert. Rechts: Zwei gleich breit streuende Prozesse innerhalb der Grenzwerte. Prozess A liegt neben dem Zielwert und verursacht großen Verlust, Prozess B liegt auf dem Zielwert und verursacht kleinen Verlust.">
      {pfeil => (
        <>
          {feld(0, (
            <>
              <path d="M26 74 H90 V194 H250 V74 H318" className="ln-err" />
              <path d={parabel(170, -112, 112)} className="ln-ton dick" />
              <T x={300} y={66} a="middle" c="t-b t-err" t={n[0]} />
              <T x={222} y={126} a="end" c="t-b t-ton" t={n[1]} />
            </>
          ), pfeil)}
          {feld(372, (
            <>
              <path d={`${parabel(542, -76, -8)}V195 H466 Z`} className="fill-errs" />
              <path d={`${parabel(542, -34, 34)}V195 H508 Z`} className="fill-oks" />
              <path d={parabel(542, -112, 112)} className="ln-ton dick" />
              <path d={glocke(466, 534, 108, 52, 500, 12)} className="ln-err dick" />
              <path d={glocke(508, 576, 108, 52, 542, 12)} className="ln-ok dick" />
              <T x={478} y={52} a="middle" c="t-b t-err" t={n[2]} />
              <T x={578} y={52} a="middle" c="t-b t-ok" t={n[3]} />
            </>
          ), pfeil)}
        </>
      )}
    </Fig>
  );
}

// felder = Mitte, Finanzen, Kunden, interne Prozesse, Lernen
export function Scorecard({ title, felder: f }) {
  return (
    <Fig title={title} w={700} h={246} max={800}
      label="Balanced Scorecard. Vision und Strategie in der Mitte, mit allen vier Perspektiven in beide Richtungen verbunden: oben Finanzen, links Kunden, rechts interne Geschäftsprozesse, unten Lernen und Entwicklung. Benachbarte Perspektiven sind ebenfalls in beide Richtungen verbunden.">
      {pfeil => (
        <>
          {['M350 60 V92', 'M350 154 V186', 'M222 123 H272', 'M428 123 H478'].map(d => <path key={d} d={d} className="ln-ton" markerStart={pfeil('ton')} markerEnd={pfeil('ton')} />)}
          {['M236 32 Q112 36 110 90', 'M464 32 Q588 36 590 90', 'M236 214 Q112 210 110 156', 'M464 214 Q588 210 590 156'].map(d => <path key={d} d={d} className="ln strich" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />)}
          <Box x={276} y={96} w={148} h={54} t={f[0]} c="voll-ton" tc="t-b" />
          <Box x={240} y={4} w={220} h={52} t={f[1]} kopf />
          <Box x={4} y={94} w={214} h={58} t={f[2]} kopf />
          <Box x={482} y={94} w={214} h={58} t={f[3]} kopf />
          <Box x={240} y={190} w={220} h={52} t={f[4]} kopf />
        </>
      )}
    </Fig>
  );
}

/* ---------- 6 · Werkzeuge ---------- */

// klassen = [[Klassenmitte, absolute Häufigkeit], …]
export function KlassenBalken({ title, klassen, achsen }) {
  return (
    <Fig title={title} w={520} h={206} max={600}
      label={`Histogramm mit sechs Klassen und absoluten Häufigkeiten: ${klassen.map(([m, n]) => `${m} Millimeter ${n}`).join(', ')}.`}>
      <path d="M40 172 H506 M40 172 V12" className="ax" />
      {klassen.map(([m, n], i) => (
        <g key={m}>
          <rect x={56 + i * 70} y={172 - n * 15} width="70" height={n * 15} className="box-ton" />
          <T x={91 + i * 70} y={166 - n * 15} a="middle" c="t-b" t={n} />
          <T x={91 + i * 70} y={188} a="middle" t={m} />
        </g>
      ))}
      <T x={14} y={20} c="t-b" t={achsen[0]} />
      <T x={506} y={203} a="end" t={achsen[1]} />
    </Fig>
  );
}

// grenzen = sieben Beschriftungen von oben nach unten, sigma = Abstände, faelle = Trend, Achtung, Instabilität. Nummern gehören zu den Fragen 1 bis 4 der Tafel
export function QrkGrenzen({ title, grenzen, sigma, faelle }) {
  const Y = [18, 58, 84, 114, 144, 170, 210];
  const linie = ['ln', 'ln-err', 'ln-ok strich', 'ln-blau strich', 'ln-ok strich', 'ln-err', 'ln'];
  const p = [118, 100, 128, 106, 71, 112, 87, 141, 87, 141, 87, 141, 87, 104, 112, 122, 132, 140, 190];
  const X = i => 112 + i * 27;
  return (
    <Fig title={title} w={720} h={224} max={840}
      label="Qualitätsregelkarte. Von oben: obere Toleranzgrenze, obere Eingriffsgrenze, obere Warngrenze, Mittelwert, untere Warngrenze, untere Eingriffsgrenze, untere Toleranzgrenze. Warngrenzen liegen zwei, Eingriffsgrenzen drei Sigma vom Mittelwert. Verlauf: erst unter Kontrolle, dann Achtung mit einem Punkt zwischen Warn- und Eingriffsgrenze, dann Instabilität mit ständigem Wechsel zwischen beiden Warngrenzen, ein fallender Trend und ein Punkt jenseits der unteren Eingriffsgrenze.">
      {Y.map((y, i) => (
        <g key={y}>
          <path d={`M96 ${y} H624`} className={linie[i]} />
          <T x={90} y={y + 4} a="end" c="t-b" t={grenzen[i]} />
          {sigma[i] ? <T x={630} y={y + 4} t={sigma[i]} /> : null}
        </g>
      ))}
      <polyline points={p.map((y, i) => `${X(i)},${y}`).join(' ')} className="ln" />
      {p.map((y, i) => <circle key={i} cx={X(i)} cy={y} r="4.5" className={y > 170 ? 'fill-err' : y < 84 ? 'fill-warn' : 'fill-blau'} />)}
      {[[500, 71, '1'], [166, 157, '2'], [142, 71, '3'], [318, 71, '3'], [570, 190, '4']].map(([x, y, n]) => (
        <g key={x}><circle cx={x} cy={y} r="9" className="fill-ink" /><T x={x} y={y + 4} a="middle" c="t-b t-inv" t={n} /></g>
      ))}
      <T x={514} y={75} c="t-b" t={faelle[0]} />
      <T x={156} y={75} c="t-b" t={faelle[1]} />
      <T x={332} y={75} c="t-b" t={faelle[2]} />
      <path d="M466 92 L578 128" className="ln-pur strich" />
    </Fig>
  );
}

// arten = [[Name, Anteil in %], …] absteigend, stufen = kumulierte Grenzen A, B, C
export function KostenPareto({ title, arten, stufen }) {
  const zahl = t => Number(t.replace(',', '.'));
  const y = v => 186 - v * 1.6;
  const summe = arten.map((_, i) => arten.slice(0, i + 1).reduce((s, a) => s + zahl(a[1]), 0));
  const X = i => 74 + i * 76;
  return (
    <Fig title={title} w={650} h={222} max={760}
      label={`Pareto-Diagramm nach Fehlerkosten, absteigend: ${arten.map(a => `${a[0]} ${a[1]} Prozent`).join(', ')}. Die Summenlinie erreicht nach drei Arten 75,3, nach sechs 94,6 und nach acht 100 Prozent.`}>
      <path d="M34 186 H644 M34 186 V20" className="ax" />
      <path d="M264 186 V8 M492 186 V8" className="ln-hell strich" />
      {arten.map(([k, p], i) => (
        <g key={k}>
          <rect x={X(i) - 36} y={y(zahl(p))} width="72" height={186 - y(zahl(p))} className="box-ton" />
          <T x={X(i)} y={i ? y(zahl(p)) - 5 : y(zahl(p)) + 22} a="middle" c="t-b" t={p} />
          <T x={X(i)} y={202} a="middle" t={k} />
        </g>
      ))}
      <polyline points={summe.map((s, i) => `${X(i)},${y(s)}`).join(' ')} className="ln-pur dick" />
      {summe.map((s, i) => <circle key={i} cx={X(i)} cy={y(s)} r="4" className="fill-pur" />)}
      {stufen.map((s, i) => <T key={s} x={[258, 486, 640][i]} y={14} a="end" c="t-b t-pur" t={s} />)}
    </Fig>
  );
}

// oben, unten = Hauptgräten nach S. 283, zweig = Einzel- und Nebenursache
export function Graeten({ title, oben, unten, zweig, wirkung }) {
  return (
    <Fig title={title} w={640} h={214} max={740}
      label={`Fischgrätendiagramm. Hauptgräten oben: ${oben.join(', ')}, unten: ${unten.join(', ')}. Alle zeigen auf die Mittellinie zur Wirkung rechts. An einer Gräte hängt eine Einzelursache, daran eine Nebenursache.`}>
      {pfeil => (
        <>
          <path d="M20 106 H526" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <Box x={532} y={82} w={104} h={48} t={wirkung} c="voll-ton" tc="t-b" />
          {oben.map((t, i) => <g key={t}><path d={`M${180 + i * 140} 32 L${220 + i * 140} 102`} className="ln" markerEnd={pfeil('ink')} /><Box x={130 + i * 140} y={4} w={100} h={28} t={t} /></g>)}
          {unten.map((t, i) => <g key={t}><path d={`M${54 + i * 134} 182 L${94 + i * 134} 110`} className="ln" markerEnd={pfeil('ink')} /><Box x={4 + i * 134} y={182} w={108} h={28} t={t} /></g>)}
          <path d="M100 74 H200" className="ln-blau" markerEnd={pfeil('blau')} />
          <path d="M74 40 L110 71" className="ln-pur" markerEnd={pfeil('pur')} />
          <T x={96} y={90} a="end" c="t-blau" t={zweig[0]} />
          <T x={4} y={34} c="t-pur" t={zweig[1]} />
        </>
      )}
    </Fig>
  );
}

// felder = oben links, oben rechts, unten links, unten rechts
export function Portfolio({ title, felder: f, achsen, stufen }) {
  return (
    <Fig title={title} w={480} h={246} max={560}
      label={`Portfolio. Waagerecht Marktanteil, senkrecht Marktwachstum. Oben links ${f[0]}, oben rechts ${f[1]}, unten links ${f[2]}, unten rechts ${f[3]}. Das eigene Produkt soll von Punkt 1 bei ${f[0]} zu Punkt 2 bei ${f[3]} wandern und mehr Umsatz machen.`}>
      {pfeil => (
        <>
          <path d="M70 204 H456" className="ax" markerEnd={pfeil('ink')} /><path d="M70 204 V22" className="ax" markerEnd={pfeil('ink')} />
          <path d="M254 28 V204 M70 114 H440" className="ln-hell" />
          <T x={82} y={46} c="t-b" t={f[0]} /><T x={432} y={46} a="end" c="t-b" t={f[1]} />
          <T x={82} y={194} c="t-b" t={f[2]} /><T x={432} y={194} a="end" c="t-b" t={f[3]} />
          <circle cx="206" cy="82" r="10" className="box-ton" /><T x={206} y={86} a="middle" t="1" />
          <circle cx="330" cy="150" r="18" className="box-ton" /><T x={330} y={154} a="middle" t="2" />
          <path d="M216 88 L311 139" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <T x={62} y={76} a="end" t={stufen[0]} /><T x={62} y={162} a="end" t={stufen[1]} />
          <T x={162} y={222} a="middle" t={stufen[1]} /><T x={346} y={222} a="middle" t={stufen[0]} />
          <T x={62} y={14} c="t-b" t={achsen[0]} /><T x={456} y={240} a="end" c="t-b" t={achsen[1]} />
        </>
      )}
    </Fig>
  );
}

// knoten = fünf Vorgänge [Name, 'FAZ | Dauer | FEZ'] mit den gedruckten Zeiten aus S. 295
export function Knotennetz({ title, knoten }) {
  const P = [[4, 58], [190, 4], [190, 112], [376, 58], [562, 58]];
  const krit = 'ln-blau dick';
  return (
    <Fig title={title} w={700} h={166} max={800}
      label={`Netzplan mit fünf Knoten: ${knoten.map(k => k.join(' ')).join('; ')}. Von Vorgang 1 gehen Pfeile zu 2 und 3, beide führen zu 4, dann folgt 5. Kritischer Pfad: 1, 3, 4, 5.`}>
      {pfeil => (
        <>
          <path d="M138 74 L186 34" className="ln" markerEnd={pfeil('ink')} />
          <path d="M138 88 L186 130" className={krit} markerEnd={pfeil('blau')} />
          <path d="M324 34 L372 74" className="ln" markerEnd={pfeil('ink')} />
          <path d="M324 130 L372 88" className={krit} markerEnd={pfeil('blau')} />
          <path d="M510 81 H558" className={krit} markerEnd={pfeil('blau')} />
          {knoten.map((k, i) => <Box key={k[0]} x={P[i][0]} y={P[i][1]} w={134} h={48} t={k} kopf c={i === 1 ? 'box' : 'box-blau'} />)}
        </>
      )}
    </Fig>
  );
}

/* ---------- 7 · Normen und Systeme ---------- */

// kreis = Leitung, Ressourcen, Produktrealisierung, Messen; partei = links, rechts; fluss = Eingabe, Ergebnis/Produkt
export function IsoModell({ title, oben, kreis: k, partei, fluss }) {
  return (
    <Fig title={title} w={700} h={252} max={800}
      label={`Prozessmodell. Kreislauf gegen den Uhrzeigersinn: ${k.join(', ')} und zurück zur Leitung. Links stehen die interessierten Parteien mit Forderungen, rechts mit Zufriedenheit. Unten läuft der Weg Eingabe, Produktrealisierung, Produkt. Der ganze Kreislauf führt nach oben zur ständigen Verbesserung.`}>
      {pfeil => {
        const p = { className: 'ln-ton dick', markerEnd: pfeil('ton') };
        const doppelt = { className: 'ln strich', markerStart: pfeil('ink'), markerEnd: pfeil('ink') };
        return (
          <>
            <Box x={150} y={4} w={400} h={32} t={oben} c="voll-ton" tc="t-b" />
            <path d="M350 68 V42" className="ln" markerEnd={pfeil('ink')} />
            <path d="M256 94 Q214 100 208 122" {...p} />
            <path d="M208 164 Q214 200 262 212" {...p} />
            <path d="M438 212 Q486 200 492 164" {...p} />
            <path d="M492 122 Q486 100 444 94" {...p} />
            <path d="M118 90 H256" {...doppelt} />
            <path d="M552 142 H586" {...doppelt} />
            <path d="M114 220 H262" className="ln" markerEnd={pfeil('ink')} />
            <path d="M438 220 H586" className="ln" markerEnd={pfeil('ink')} />
            <Box x={4} y={70} w={110} h={174} t={partei[0]} c="box-ton" />
            <Box x={590} y={70} w={106} h={174} t={partei[1]} c="box-ton" />
            <Box x={260} y={70} w={180} h={38} t={k[0]} tc="t-b" />
            <Box x={136} y={124} w={148} h={38} t={k[1]} tc="t-b" />
            <Box x={266} y={200} w={168} h={38} t={k[2]} tc="t-b" />
            <Box x={420} y={124} w={128} h={38} t={k[3]} tc="t-b" />
            <T x={188} y={238} a="middle" t={fluss[0]} />
            <T x={512} y={238} a="middle" t={fluss[1]} />
          </>
        );
      }}
    </Fig>
  );
}

// stufen = drei Ebenen von oben nach unten, bereich = Geltungsbereich je Ebene, seiten = Pfeil links, Pfeil rechts
export function DokuStufen({ title, stufen, bereich, richtung, fahne }) {
  const Y = [12, 84, 140, 196];
  const halb = y => (y - 12) * 0.82;
  return (
    <Fig title={title} w={680} h={204} max={780}
      label={`Pyramide der Dokumentation. Oben ${stufen[0].join(' ')} für ${bereich[0]}, Mitte ${stufen[1].join(' ')} für ${bereich[1]}, unten ${stufen[2].join(' ')} für ${bereich[2]}. Nach oben steigt die Eignung für externe Verteilung, nach unten der Detaillierungsgrad.`}>
      {pfeil => (
        <>
          {stufen.map((s, i) => {
            const a = Y[i]; const b = Y[i + 1]; const m = 370;
            return (
              <g key={i}>
                <path d={`M${m - halb(a)} ${a} H${m + halb(a)} L${m + halb(b)} ${b} H${m - halb(b)} Z`} className={i === 0 ? 'box-ton' : 'box'} />
                <T x={m} y={i === 0 ? 60 : (a + b) / 2 - 4} a="middle" c="t-b" t={s} />
                <T x={74} y={(a + b) / 2 + 6} t={bereich[i]} />
              </g>
            );
          })}
          <T x={400} y={22} c="t-ton" t={fahne} />
          <path d="M60 196 V16" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <path d="M546 16 V196" className="ln-blau dick" markerEnd={pfeil('blau')} />
          <T x={4} y={96} t={richtung[0]} />
          <T x={556} y={96} t={richtung[1]} />
        </>
      )}
    </Fig>
  );
}

// felder = Erstinformation, Systemanalyse, Entscheidung, Voraudit, Zertifizierungsaudit, Zertifikat
export function Zertifizierung({ title, felder: f, direkt }) {
  return (
    <Fig title={title} w={712} h={166} max={820}
      label="Ablauf der Zertifizierung. Auf die Erstinformation mit Vertrag folgt die Systemanalyse. Sie führt zur Entscheidung über die Weiterführung. Von der Systemanalyse geht es über ein Voraudit oder direkt zum Zertifizierungsaudit, danach folgt das Zertifikat.">
      {pfeil => {
        const p = { className: 'ln', markerEnd: pfeil('ink') };
        return (
          <>
            <path d="M126 98 H146" {...p} />
            <path d="M212 70 V48" className="ln-ton" markerEnd={pfeil('ton')} />
            <path d="M276 84 H300" {...p} />
            <path d="M424 84 H448" {...p} />
            <path d="M212 126 V148 H514 V130" {...p} />
            <path d="M580 98 H602" {...p} />
            <Box x={4} y={72} w={122} h={52} t={f[0]} />
            <Box x={150} y={72} w={126} h={52} t={f[1]} />
            <Box x={132} y={4} w={164} h={42} t={f[2]} c="box-ton" />
            <Box x={304} y={58} w={120} h={52} t={f[3]} />
            <Box x={452} y={72} w={128} h={54} t={f[4]} />
            <Box x={606} y={72} w={102} h={52} t={f[5]} c="voll-ton" tc="t-b" />
            <T x={364} y={142} a="middle" t={direkt} />
          </>
        );
      }}
    </Fig>
  );
}

// Ein Raster mit gemeinsamen Linien. kriterien = neun Beschriftungen 1 bis 9, kopf = Befähiger, Ergebnisse, lernen = Rückpfeil
export function EfqmModell({ title, kriterien: k, kopf, lernen }) {
  const X = [4, 124, 264, 394, 546, 676];
  const mitte = i => (X[i] + X[i + 1]) / 2;
  const feld = (i, y, n) => <T key={n} x={mitte(i)} y={y + 4 - (k[n].length - 1) * 7.5} a="middle" t={k[n]} />;
  return (
    <Fig title={title} w={680} h={246} max={800}
      label={`EFQM-Modell mit neun Kriterien. Befähiger, je 10 Prozent: ${k.slice(0, 5).map(t => t.join(' ')).join('; ')}. Ergebnisse: ${k.slice(5).map(t => t.join(' ')).join('; ')}. Ein Pfeil mit ${lernen} führt von den Ergebnissen zurück zu den Befähigern.`}>
      {pfeil => (
        <>
          <rect x={X[0]} y="34" width={X[3] - X[0]} height="168" className="box-blau" />
          <rect x={X[3]} y="34" width={X[5] - X[3]} height="168" className="box-ton" />
          <path d={`M${X[1]} 34 V202 M${X[2]} 34 V202 M${X[4]} 34 V202 M${X[1]} 90 H${X[2]} M${X[1]} 146 H${X[2]} M${X[3]} 90 H${X[4]} M${X[3]} 146 H${X[4]}`} className="ln" />
          <path d="M4 26 H388" className="ln-blau dick" markerEnd={pfeil('blau')} />
          <path d="M396 26 H674" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <T x={198} y={16} a="middle" c="t-b" t={kopf[0]} /><T x={535} y={16} a="middle" c="t-b" t={kopf[1]} />
          {feld(0, 118, 0)}{feld(1, 62, 1)}{feld(1, 118, 2)}{feld(1, 174, 3)}{feld(2, 118, 4)}
          {feld(3, 62, 5)}{feld(3, 118, 6)}{feld(3, 174, 7)}{feld(4, 118, 8)}
          <path d="M674 216 H8" className="ln dick" markerEnd={pfeil('ink')} />
          <T x={340} y={236} a="middle" t={lernen} />
        </>
      )}
    </Fig>
  );
}
