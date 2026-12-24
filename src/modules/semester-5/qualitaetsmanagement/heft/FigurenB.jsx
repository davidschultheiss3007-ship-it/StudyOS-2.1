// Figuren zu den Heftabschnitten 5 bis 7.
import { Fig, T, Box, Raute } from './Zeichnen.jsx';
import { glocke, kurve, schiefeGlocke, komma } from './kurven.js';

/* ---------- 5 · Qualitätsplanung ---------- */

export function FehlerKostenVersatz({ title, phasen }) {
  const X = i => 84 + i * 118, Y = p => 268 - p * 3.7;
  const cut = 438;
  // Qualitative Nachzeichnung von F. 133: Gipfel ca. 40 % (Entstehung) und ca. 60 % (Kosten, Prüfung).
  const entstehung = x => Y(schiefeGlocke(x, 40, 250, 80, 110));
  const kosten = x => Y(schiefeGlocke(x, 60, X(4), 57, 57));
  return (
    <Fig title={title} w={740} h={302} max={960}
      note="Kurven qualitativ nach S. 126 · F. 133 (Gipfel ca. 40 % und ca. 60 % aus dem Bild). Die Flächenangaben 75 % und 80 % sind gedruckt und beziehen sich auf verschiedene Größen; nicht addieren."
      label="Grüne Kurve Fehlerentstehung mit Gipfel um 40 Prozent zwischen Entwicklung und Ablaufplanung; ihre frühe Fläche bis zur Fertigung steht für die Entstehung von 75 Prozent der Fehler. Blaue Kurve Kostenentstehung, steigt ab der Fertigung und gipfelt um 60 Prozent bei der Prüfung; ihre späte Fläche steht für die Behebung von 80 Prozent der Fehler.">
      <path d={`${kurve(entstehung, 40, cut)}L${cut} 268 L40 268 Z`} className="fill-oks" />
      <path d={`${kurve(kosten, cut, 730)}L730 268 L${cut} 268 Z`} className="flaeche-blau" />
      {[20, 40, 60].map(p => (
        <g key={p}><path d={`M40 ${Y(p)} H732`} className="ln-hell" /><T x={34} y={Y(p) + 4} a="end" t={String(p)} /></g>
      ))}
      <path d="M40 268 H732 M40 268 V24" className="ax" />
      <T x={0} y={14} t="kostenanteilige Fehlerquote in %" />
      <path d={kurve(entstehung, 40, 730)} className="ln-ok" />
      <path d={kurve(kosten, 330, 730)} className="ln-blau" />
      <T x={250} y={104} a="middle" c="t-b t-ok" t="Fehlerentstehung" />
      <T x={506} y={40} a="end" c="t-b t-blau" t="Kostenentstehung" />
      <T x={240} y={196} a="middle" t={['Entstehung von', <tspan key="z" className="t-b">75 % der Fehler</tspan>]} />
      <T x={X(4)} y={196} a="middle" t={['Behebung von', <tspan key="z" className="t-b">80 % der Fehler</tspan>]} />
      {phasen.map((p, i) => (
        <g key={p}><path d={`M${X(i)} 268 v6`} className="ax" /><T x={X(i)} y={291} a="middle" t={p} /></g>
      ))}
    </Fig>
  );
}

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

export function Lenkungsverlauf({ title }) {
  const feld = (x, kopf, inhalt, pfeil) => (
    <g>
      <path d={`M${x + 24} 200 H${x + 228}`} className="ax" markerEnd={pfeil('ink')} />
      <path d={`M${x + 24} 200 V22`} className="ax" markerEnd={pfeil('ink')} />
      <path d={`M${x + 24} 95 H${x + 222}`} className="ln-hell" />
      <T x={x + 18} y={99} a="end" t="1" />
      <T x={x + 126} y={224} a="middle" c="t-b" t={kopf} />
      {inhalt}
    </g>
  );
  return (
    <Fig title={title} w={740} h={232} max={960}
      note="Gleiche Achsen: senkrecht relative Qualität (Bezugswert 1), waagerecht Zeit. Verläufe qualitativ nach S. 168–169."
      label="Drei Verläufe der relativen Qualität. Ohne Lenkung fällt sie beschleunigt ab. Mit Lenkung fällt sie bis zur Eingriffslinie und wird nahe 1 zurückgeführt. Mit Lenkung und KVP steigt sie in kleinen Stufen, Innovation bringt einen großen Sprung.">
      {pfeil => (
        <>
          <T x={0} y={14} t="relative Qualität" />
          {feld(0, 'ohne Lenkung', <path d="M26 95 C110 98 165 130 212 192" className="ln-err" />, pfeil)}
          {feld(248, 'mit Lenkung', (
            <>
              <path d="M272 142 H470" className="ln-warn strich" />
              <T x={468} y={160} a="end" c="t-warn" t="Eingriffslinie" />
              <path d="M274 95 L324 142 L328 98 L378 142 L382 98 L432 142 L436 98 L462 122" className="ln-ton" />
            </>
          ), pfeil)}
          {feld(500, 'Lenkung + KVP + Innovation', (
            <>
              <path d="M526 106 L650 66 M526 84 L606 58" className="ln-hell strich" />
              <path d="M526 95 H552 V87 H578 V79 H604 V71 H630 V32 H658 V24 H690" className="ln-ok" />
              <T x={624} y={44} a="end" c="t-b t-pur" t="Innovation" />
              <T x={574} y={118} c="t-b t-ok" t="kleine KVP-Stufen" />
            </>
          ), pfeil)}
        </>
      )}
    </Fig>
  );
}

/* ---------- 6 · Prozesse ---------- */

export function Prozesskette({ title }) {
  return (
    <Fig title={title} w={720} h={114} max={940}
      label="Prozesskette: Lieferant, Grenze, Input, Tätigkeit, Output, Grenze, Kunde. Input und Output sind messbar, die Tätigkeit fügt Werte hinzu.">
      {pfeil => (
        <>
          <path d="M140 22 V108 M580 22 V108" className="ln strich" />
          <T x={140} y={15} a="middle" t="Grenze" /><T x={580} y={15} a="middle" t="Grenze" />
          <path d="M110 58 H166 M262 58 H294 M426 58 H456 M552 58 H606" className="ln" />
          {[166, 296, 456, 606].map(x => <path key={x} d={`M${x - 12} 58 H${x}`} className="ln" markerEnd={pfeil('ink')} />)}
          <Box x={2} y={36} w={108} h={44} t="Lieferant" tc="t-b" />
          <Box x={170} y={36} w={92} h={44} t="Input" tc="t-b" c="box-ton" />
          <Box x={300} y={28} w={126} h={60} t="Tätigkeit" tc="t-b" c="voll-ton" />
          <Box x={460} y={36} w={92} h={44} t="Output" tc="t-b" c="box-ton" />
          <Box x={610} y={36} w={108} h={44} t="Kunde" tc="t-b" />
          <T x={216} y={104} a="middle" t="messbar" />
          <T x={363} y={106} a="middle" t="fügt Werte hinzu" />
          <T x={506} y={104} a="middle" t="messbar" />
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

/* ---------- 7 · Optimierung ---------- */

export function PdcaSdca({ title, pdca, sdca, pfeil: sprung }) {
  const cy = 142, r = 126;
  const rad = (cx, items, c, linie, pfeil) => {
    const pos = [[cx + 56, cy - 58], [cx + 56, cy + 46], [cx - 56, cy + 46], [cx - 56, cy - 58]];
    return (
      <g>
        <circle cx={cx} cy={cy} r={r} className={c} />
        <path d={`M${cx - r} ${cy} H${cx + r} M${cx} ${cy - r} V${cy + r}`} className="ln-hell" />
        {items.map(([k, t], i) => (
          <g key={k + i}>
            <T x={pos[i][0]} y={pos[i][1]} a="middle" c="t-xl t-b" t={k} />
            <T x={pos[i][0]} y={pos[i][1] + 22} a="middle" t={t.split(' · ').pop()} />
          </g>
        ))}
        <path d={`M${cx + 67} ${cy - 116} A134 134 0 0 1 ${cx + 126} ${cy - 46}`} className={linie} markerEnd={pfeil('ink')} />
        <path d={`M${cx - 67} ${cy + 116} A134 134 0 0 1 ${cx - 126} ${cy + 46}`} className={linie} markerEnd={pfeil('ink')} />
      </g>
    );
  };
  return (
    <Fig title={title} w={764} h={302} max={940}
      note="Nach S. 200 · F. 233. Drehsinn im Uhrzeigersinn, beginnend oben rechts."
      label="Zwei Kreise: PDCA mit Plan, Do, Check, Act geht zur Sicherung in den SDCA-Kreis mit Standardisieren, Do, Check, Act über.">
      {pfeil => (
        <>
          {rad(140, pdca, 'box-ton', 'ln', pfeil)}
          {rad(624, sdca, 'box-teal', 'ln', pfeil)}
          <path d="M288 142 H474" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <T x={382} y={128} a="middle" c="t-l t-b" t={sprung} />
          <T x={140} y={294} a="middle" c="t-b" t="PDCA · verbessern" />
          <T x={624} y={294} a="middle" c="t-b" t="SDCA · sichern" />
        </>
      )}
    </Fig>
  );
}

export function SixSigma({ title }) {
  const X = z => 360 + z * 44;
  return (
    <Fig title={title} w={720} h={278} max={900}
      note="Glockenform und Grenzen maßstäblich in σ. Die Verschiebung um 1,5σ ist eine Modellannahme des Skripts."
      label="Normalverteilung um den Sollwert 0 mit Grenzen bei minus und plus 6 Sigma. Gestrichelt die um 1,5 Sigma verschobene Verteilung; zur näheren Grenze bleiben 4,5 Sigma, zur anderen 7,5 Sigma.">
      {pfeil => (
        <>
          <path d={`${glocke(X(-4), X(4), 209, 150, X(0), 44)}Z`} className="flaeche-blau" />
          <path d="M30 210 H700" className="ax" />
          {[-6, -3, 0, 1.5, 3, 6].map(z => (
            <g key={z}><path d={`M${X(z)} 210 v6`} className="ax" /><T x={X(z)} y={232} a="middle" t={z ? `${komma(z)}σ` : '0'} /></g>
          ))}
          <path d={`M${X(-6)} 212 V36 M${X(6)} 212 V36`} className="ln-err" />
          <T x={X(-6)} y={28} a="middle" c="t-b t-err" t="UG −6σ" />
          <T x={X(6)} y={28} a="middle" c="t-b t-err" t="OG +6σ" />
          <path d={glocke(X(-4), X(4), 209, 150, X(0), 44)} className="ln-blau" />
          <path d={glocke(X(-2.5), X(5.5), 209, 150, X(1.5), 44)} className="ln-pur strich" />
          <T x={318} y={84} a="end" c="t-b t-blau" t="kurzfristig um 0" />
          <T x={472} y={84} c="t-b t-pur" t="langfristig +1,5σ" />
          <T x={618} y={196} a="end" c="t-b t-pur" t="3,4 ppm" />
          <path d={`M${X(1.5)} 252 H${X(6) - 2}`} className="ln-pur" markerEnd={pfeil('pur')} />
          <path d={`M${X(1.5)} 252 H${X(-6) + 2}`} className="ln" markerEnd={pfeil('ink')} />
          <path d={`M${X(1.5)} 244 V260`} className="ln" />
          <T x={X(3.75)} y={272} a="middle" c="t-b t-pur" t="4,5σ" />
          <T x={X(-2.25)} y={272} a="middle" c="t-b" t="7,5σ" />
        </>
      )}
    </Fig>
  );
}

// anteile = [{ k, v, text }] in der Folge N, S, B, F
export function Leistungsband({ title, anteile }) {
  const art = { N: 'box-ok', S: 'box-blau', B: 'box-warn', F: 'box-err' };
  const vor = i => 6 + 7.08 * anteile.slice(0, i).reduce((s, a) => s + a.v, 0);
  const felder = anteile.map((a, i) => ({ ...a, x: vor(i), w: a.v * 7.08 }));
  const x = vor(anteile.length);
  return (
    <Fig title={title} w={720} h={126} max={940}
      note="Bandlängen maßstäblich zu den Minutenanteilen an 34.500 min."
      label={`Leistungsanteile des Abfüllprozesses: ${anteile.map(a => `${a.k} ${a.text}`).join(', ')}. N und S sind geplant und zu optimieren, B und F sind ungeplant und zu vermeiden.`}>
      {felder.map(f => (
        <g key={f.k}>
          <rect x={f.x} y="24" width={f.w - 2} height="50" className={art[f.k]} />
          <T x={f.x + f.w / 2 - 1} y={16} a="middle" c="t-b" t={f.k} />
          <T x={f.x + f.w / 2 - 1} y={54} a="middle" t={f.text} />
        </g>
      ))}
      <path d={`M6 80 V90 H${felder[2].x - 4} V80`} className="ln" />
      <path d={`M${felder[2].x} 80 V90 H${x - 2} V80`} className="ln-err" />
      <T x={felder[2].x / 2} y={110} a="middle" t="geplant → optimieren" />
      <T x={x - 2} y={110} a="end" c="t-b t-err" t="ungeplant → vermeiden" />
    </Fig>
  );
}
