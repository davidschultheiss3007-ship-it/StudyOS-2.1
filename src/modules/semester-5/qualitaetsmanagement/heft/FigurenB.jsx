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

export function ServiceFluss({ title }) {
  return (
    <Fig title={title} w={764} h={300} max={960}
      note="Nach S. 177 · F. 197. Die beiden Datenbanksymbole an Service/Wartung und Angebot sind weggelassen."
      label="Flussdiagramm: Der Kunde stellt eine Kundenanfrage oder vergibt einen Auftrag, beides führt zu Service/Wartung. Entscheidung Konzept vorhanden: Ja führt zu Auftrag eingeben, Planung von Personal und Termin und Durchführung. Nein führt zu Konzept mit dem Kunden erstellen, gegebenenfalls Kundenbesuch, Angebot erstellen, Angebot versenden und zurück zum Kunden.">
      {pfeil => (
        <>
          <path d="M46 120 V60 H108" className="ln" markerEnd={pfeil('ink')} />
          <path d="M84 138 H108" className="ln" markerEnd={pfeil('ink')} />
          <path d="M216 60 H292 V108" className="ln" markerEnd={pfeil('ink')} />
          <path d="M216 138 H240" className="ln" markerEnd={pfeil('ink')} />
          <path d="M340 138 H360" className="ln" markerEnd={pfeil('ink')} />
          <path d="M424 100 V84" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M424 40 V18 H704 V108" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M704 166 V212" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M486 138 H508" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M572 172 V189" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M572 226 V241" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M510 260 H46 V160" className="ln-err" markerEnd={pfeil('err')} />
          <Box x={6} y={120} w={78} h={36} t="Kunde" c="voll-ton" rund={18} tc="t-b" />
          <Box x={112} y={40} w={104} h={40} t="Auftragsvergabe" />
          <Box x={112} y={118} w={104} h={40} t="Kundenanfrage" />
          <Box x={244} y={112} w={96} h={52} t={['Service/', 'Wartung']} c="box-ton" tc="t-b" />
          <Raute x={424} y={138} w={62} h={38} t={['Konzept', 'vorhanden?']} />
          <Box x={368} y={40} w={112} h={40} t="Auftrag eingeben" />
          <Box x={512} y={102} w={120} h={70} t={['Konzept mit dem', 'Kunden erstellen', 'ggf. Kundenbesuch']} />
          <Box x={512} y={192} w={120} h={34} t="Angebot erstellen" />
          <Box x={512} y={244} w={120} h={34} t="Angebot versenden" />
          <Box x={650} y={112} w={108} h={52} t={['Personal und', 'Termin planen']} />
          <Box x={650} y={216} w={108} h={36} t="Durchführung" c="voll-ton" rund={18} />
          <T x={432} y={97} c="t-b t-ok" t="ja" />
          <T x={484} y={128} c="t-b t-err" t="nein" />
        </>
      )}
    </Fig>
  );
}

export function AuditFluss({ title }) {
  return (
    <Fig title={title} w={764} h={336} max={960}
      note="Verzweigungen nach S. 180 · F. 202, für das Querformat neu angeordnet."
      label="Flussdiagramm Audit: Start planmäßig oder außerplanmäßig, Vorbereitung und Dokumentation, Durchführung, Auditbericht und Dokumentation. Bei Defiziten Maßnahmenplan und Prüfung der Wirksamkeit; nein führt zurück zum Maßnahmenplan, ja zum Ende. Ohne Defizite Frage nach weiteren Audits; nein führt zum Ende, ja zu Auditplan erstellen oder ändern und zurück zum Start.">
      {pfeil => (
        <>
          <T x={6} y={14} t="planmäßig oder außerplanmäßig" />
          <path d="M96 46 H120" className="ln" markerEnd={pfeil('ink')} />
          <path d="M268 46 H288" className="ln" markerEnd={pfeil('ink')} />
          <path d="M408 46 H428" className="ln" markerEnd={pfeil('ink')} />
          <path d="M470 70 V94" className="ln" markerEnd={pfeil('ink')} />
          <path d="M538 132 H582" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M640 156 V182" className="ln" markerEnd={pfeil('ink')} />
          <path d="M720 226 H744 V132 H698" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M640 268 V290" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M470 168 V182" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M470 270 V310 H586" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M384 226 H352" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M206 226 H52 V74" className="ln-err" markerEnd={pfeil('err')} />
          <Box x={8} y={26} w={88} h={42} t="Start" c="voll-ton" rund={21} tc="t-b" />
          <Box x={124} y={24} w={144} h={46} t={['Vorbereitung und', 'Dokumentation']} />
          <Box x={292} y={24} w={116} h={46} t="Durchführung" />
          <Box x={432} y={24} w={150} h={46} t={['Auditbericht und', 'Dokumentation']} />
          <Raute x={470} y={132} w={68} h={36} t="Defizite?" />
          <Box x={586} y={108} w={108} h={48} t="Maßnahmenplan" />
          <Raute x={640} y={226} w={80} h={42} t={['Wirksamkeit', 'i. O.?']} />
          <Raute x={470} y={226} w={86} h={44} t={['Weitere Audits', 'erforderlich?']} />
          <Box x={210} y={203} w={138} h={46} t={['Auditplan', 'erstellen/ändern']} />
          <Box x={590} y={293} w={100} h={34} t="Ende" c="voll-ton" rund={17} tc="t-b" />
          <T x={552} y={124} c="t-b t-err" t="ja" />
          <T x={478} y={180} c="t-b t-ok" t="nein" />
          <T x={738} y={176} a="end" c="t-b t-err" t="nein" />
          <T x={648} y={284} c="t-b t-ok" t="ja" />
          <T x={478} y={292} c="t-b t-ok" t="nein" />
          <T x={364} y={218} c="t-b t-err" t="ja" />
        </>
      )}
    </Fig>
  );
}

export function Schwimmbahnen({ title }) {
  return (
    <Fig title={title} w={724} h={490} max={860}
      note="Bahnen und Verbindungen nach S. 180 · F. 202."
      label="Schwimmbahndiagramm mit drei Bahnen. Produktmanagement: Portfolio, Produktplanung, Produktverfolgung, Produktüberwachung. Entwicklung und Konstruktion: Produktfindung, Entwicklungsvorschlag, Entscheidung, Produktentwicklung, Freigabe. Geschäftsleitung wirkt an Entscheidung und Freigabe mit. Nein bei der Entscheidung führt zurück zur Produktfindung, nein bei der Freigabe zurück zur Produktentwicklung.">
      {pfeil => (
        <>
          <rect x="0" y="0" width="180" height="488" className="bahn" />
          <rect x="184" y="0" width="330" height="488" className="bahn2" />
          <rect x="518" y="0" width="206" height="488" className="bahn" />
          <T x={90} y={24} a="middle" c="t-b" t="Geschäftsleitung" />
          <T x={349} y={24} a="middle" c="t-b" t="Entwicklung und Konstruktion" />
          <T x={621} y={24} a="middle" c="t-b" t="Produktmanagement" />
          <path d="M610 74 V88" className="ln" markerEnd={pfeil('ink')} />
          <path d="M540 58 H60 V146" className="ln" markerEnd={pfeil('ink')} />
          <path d="M414 110 H536" className="ln" markerStart={pfeil('ink')} markerEnd={pfeil('ink')} />
          <path d="M340 130 V146" className="ln" markerEnd={pfeil('ink')} />
          <path d="M262 168 H166" className="ln" markerEnd={pfeil('ink')} />
          <path d="M130 150 V80 H320 V88" className="ln" markerEnd={pfeil('ink')} />
          <path d="M340 186 V198" className="ln" markerEnd={pfeil('ink')} />
          <path d="M90 186 V236 H258" className="ln" markerEnd={pfeil('ink')} />
          <path d="M90 236 V392 H274" className="ln" markerEnd={pfeil('ink')} />
          <path d="M420 236 H470 V120 H414" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M340 270 V294" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M340 283 H640 V132" className="ln-ok" markerEnd={pfeil('ok')} />
          <path d="M682 110 H708 V316 H684" className="ln" markerEnd={pfeil('ink')} />
          <path d="M540 316 H422" className="ln" markerEnd={pfeil('ink')} />
          <path d="M610 334 V356" className="ln" markerEnd={pfeil('ink')} />
          <path d="M540 380 H450 V348 H344" className="ln" markerEnd={pfeil('ink')} />
          <path d="M340 336 V356" className="ln" markerEnd={pfeil('ink')} />
          <path d="M404 392 H496 V326 H422" className="ln-err" markerEnd={pfeil('err')} />
          <path d="M340 426 V442" className="ln-ok" markerEnd={pfeil('ok')} />
          <Box x={540} y={42} w={142} h={32} t="Portfolio" />
          <Box x={540} y={91} w={142} h={38} t="Produktplanung" tc="t-b" />
          <Box x={268} y={91} w={144} h={38} t="Produktfindung" tc="t-b" />
          <Box x={20} y={150} w={142} h={36} t="Geschäftsleitung" tc="t-b" />
          <Box x={262} y={150} w={156} h={36} t="Entwicklungsvorschlag" />
          <Raute x={340} y={236} w={78} h={34} t="Entscheidung" />
          <Box x={262} y={298} w={156} h={36} t="Produktentwicklung" tc="t-b" />
          <Raute x={340} y={392} w={62} h={33} t="Freigabe?" />
          <Box x={270} y={446} w={140} h={32} t="Freigabe" c="voll-ton" tc="t-b" />
          <Box x={540} y={298} w={142} h={36} t="Produktverfolgung" />
          <Box x={540} y={360} w={142} h={38} t="Produktüberwachung" />
          <T x={426} y={229} c="t-b t-err" t="nein" />
          <T x={350} y={277} c="t-b t-ok" t="ja" />
          <T x={410} y={408} c="t-b t-err" t="nein" />
          <T x={350} y={439} c="t-b t-ok" t="ja" />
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

export function Eingriffszeitpunkt({ title }) {
  return (
    <Fig title={title} w={690} h={312} max={860}
      note="Verläufe qualitativ nach S. 190 · F. 214; Abstände aus dem Bild übertragen, keine Messwerte."
      label="Kontrollgröße über die Phasen. Das Soll nähert sich gestrichelt 100 Prozent. Das Ist steigt schneller. Früher Eingriff nähert sich 100 Prozent, später Eingriff endet darüber, ohne Eingriff am höchsten. Zwischen Erkennen und Wirkung liegt jeweils eine Verzögerung.">
      {pfeil => (
        <>
          <path d="M60 270 H576" className="ax" markerEnd={pfeil('ink')} />
          <path d="M60 270 V22" className="ax" markerEnd={pfeil('ink')} />
          <path d="M60 110 H548" className="ln-hell" />
          <T x={0} y={14} c="t-b" t="Kontrollgröße" />
          <T x={54} y={114} a="end" t="100 %" />
          <T x={576} y={290} a="end" t="Phasen" />
          <path d="M116 204 V286 M148 172 V240 M247 108 V286 M301 83 V240" className="ln-hell strich" />
          <path d="M60 270 C110 205 200 152 300 133 C380 119 460 113 540 111" className="ln-ok strich" />
          <path d="M148 172 C200 138 330 116 540 110" className="ln-err" />
          <path d="M60 270 C90 235 120 200 148 172 C180 142 215 122 247 108 C310 78 400 50 540 44" className="ln-err" />
          <path d="M301 83 C370 76 450 75 540 74" className="ln-err" />
          <path d="M118 236 H146" className="ln" markerEnd={pfeil('ink')} />
          <path d="M249 236 H299" className="ln" markerEnd={pfeil('ink')} />
          <T x={312} y={240} c="t-b" t="Verzögerungszeit" />
          <T x={116} y={302} a="middle" t="Erkennen 1" />
          <T x={247} y={302} a="middle" t="Erkennen 2" />
          <T x={340} y={152} c="t-b t-ok" t="Soll" />
          <T x={100} y={186} a="end" c="t-b t-err" t="Ist" />
          <T x={550} y={48} t="3 unkontrolliert" />
          <T x={550} y={78} t="2 spät eingreifen" />
          <T x={550} y={114} t="1 früh eingreifen" />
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

// Rüstvorgang als 100-%-Zeitband. Rest = 100 minus gedruckte Anteile.
export function Ruestband({ title }) {
  const teile = [['3', 11, 0], ['5', 15, 1], ['6', 9, 1], ['8', 8, 0], ['9', 10, 0], ['10', 5, 0], ['11', 8, 0]];
  const vor = i => 4 + 7.1 * teile.slice(0, i).reduce((s, [, v]) => s + v, 0);
  const felder = teile.map(([n, v, ws], i) => ({ n, v, ws, x: vor(i) }));
  const x = vor(teile.length);
  return (
    <Fig title={title} w={720} h={132} max={940}
      note="Bandlängen maßstäblich zu den Prozentanteilen. Der Rest von 34 % ist abgeleitet (100 − 66) und fasst weitere Wege, Auftrag lesen und Wegräumen zusammen; die Lage im Ablauf bleibt dadurch offen."
      label="Zeitband des Rüstvorgangs: Schritt 3 elf Prozent, Schritt 5 fünfzehn Prozent wertschöpfend, Schritt 6 neun Prozent wertschöpfend, Schritt 8 acht Prozent, Schritt 9 zehn Prozent, Schritt 10 fünf Prozent, Schritt 11 acht Prozent, Rest vierunddreißig Prozent. Schritt 10 und 11 entfallen und sparen dreizehn Prozentpunkte.">
      <T x={4} y={14} t="Schritt" />
      {felder.map(f => (
        <g key={f.n}>
          <rect x={f.x} y="38" width={f.v * 7.1 - 2} height="42" className={f.ws ? 'box-ok' : f.n === '10' || f.n === '11' ? 'box-err strich' : 'box'} />
          <T x={f.x + f.v * 3.55 - 1} y={31} a="middle" c="t-b" t={f.n} />
          <T x={f.x + f.v * 3.55 - 1} y={64} a="middle" t={`${f.v} %`} />
        </g>
      ))}
      <rect x={x} y="38" width={34 * 7.1 - 2} height="42" className="box-leer" />
      <T x={x + 120} y={64} a="middle" t="Rest 34 %" />
      <path d={`M${felder[1].x} 86 V94 H${felder[3].x - 2} V86`} className="ln-ok" />
      <T x={(felder[1].x + felder[3].x) / 2} y={112} a="middle" c="t-b t-ok" t="wertschöpfend 24 %" />
      <path d={`M${felder[5].x} 86 V94 H${x - 2} V86`} className="ln-err" />
      <T x={(felder[5].x + x) / 2} y={112} a="middle" c="t-b t-err" t="entfällt · 13 Punkte" />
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

export function PpsKanban({ title, stufen }) {
  const X = i => 10 + i * 130;
  const reihe = (y, kanban, pfeil) => (
    <g>
      <Box x={10} y={y} w={742} h={28} t={kanban ? 'zentrale Vorgabe nur an die Endmontage' : 'zentrale Produktionsplanung und -steuerung (PPS)'} c="box-blau" tc="t-b" />
      {stufen.slice(0, 5).map((s, i) => (
        <g key={s}>
          <Box x={X(i)} y={y + 60} w={86} h={78} t={s.split(' ')} />
          {!kanban && <path d={`M${X(i) + 22} ${y + 58} V${y + 32}`} className="ln" markerEnd={pfeil('ink')} />}
          {(!kanban || i === 4) && <path d={`M${X(i) + 64} ${y + 30} V${y + 56}`} className="ln-blau strich" markerEnd={pfeil('blau')} />}
          {i < 4 && <polygon points={`${X(i) + 95},${y + 76} ${X(i) + 121},${y + 76} ${X(i) + 108},${y + 128}`} className="box-warn" />}
          <path d={`M${X(i) + 87} ${y + 100} H${i < 4 ? X(i + 1) - 1 : 658}`} className="ln-teal" markerEnd={pfeil('teal')} />
          {kanban && i < 4 && (
            <path d={`M${X(i) + 108} ${y + 130} C${X(i) + 108} ${y + 176} ${X(i) + 56} ${y + 176} ${X(i) + 44} ${y + 142}`} className="ln-pur strich" markerEnd={pfeil('pur')} />
          )}
        </g>
      ))}
      <polygon points={`654,${y + 60} 750,${y + 60} 702,${y + 146}`} className="box-warn" />
      <T x={702} y={y + 78} a="middle" t={stufen[5].split(' ')} />
      <path d={`M702 ${y + 58} V${y + 32}`} className="ln" markerEnd={pfeil('ink')} />
    </g>
  );
  return (
    <Fig title={title} w={764} h={412} max={960}
      note="Nach S. 230–231 · F. 263–264. Dreiecke = Lager bzw. Zwischenpuffer, grüne Pfeile = Material, gestrichelt = Vorgabe bzw. Rückmeldeschleife."
      label="Oben klassische PPS: Zentrale gibt allen fünf Stufen vom Rohmaterial bis zur Endmontage vor, alle Stufen und das Fertiglager melden nach oben zurück. Unten Kanban: zentrale Vorgabe nur an die Endmontage, vier lokale Rückmeldeschleifen vom Puffer zur Vorstufe entgegen dem Materialfluss, das Fertiglager meldet nach oben.">
      {pfeil => (
        <>
          <T x={10} y={15} c="t-b" t="Klassische PPS · planbezogen" />
          {reihe(24, false, pfeil)}
          <T x={10} y={217} c="t-b" t="Kanban · kundenauftragsbezogen, selbststeuernd" />
          {reihe(226, true, pfeil)}
          <T x={10} y={406} c="t-b t-pur" t="Information entgegen dem Materialfluss" />
        </>
      )}
    </Fig>
  );
}

export function SimultaneousEngineering({ title }) {
  const namen = [['1 Produkt-', 'findung'], ['2 Produkt-', 'planung'], ['3 Produkt-', 'entwicklung'], ['4 Prod.-planung', 'und Produktion'], ['5 Marketing-,', 'Vertriebsplanung']];
  const keil = (x, y, i) => (
    <g key={`${x}-${y}`}>
      <path d={`M${x} ${y} h128 l12 19 l-12 19 h-128 l12 -19 Z`} className={i % 2 ? 'box-ton' : 'box'} />
      <T x={x + 72} y={y + 16} a="middle" t={namen[i]} />
    </g>
  );
  const sim = [[16, 146], [76, 204], [146, 262], [226, 204], [236, 146]];
  return (
    <Fig title={title} w={764} h={334} max={960}
      note="Anordnung nach S. 232 · F. 265. Keine Zeitmaße im Skript, Längen schematisch."
      label="Oben fünf Phasen nacheinander mit späten Korrekturschleifen aus der letzten Phase zu den ersten vier. Unten dieselben Phasen überlappend mit wechselseitigem Abgleich benachbarter Phasen, gleicher Start, frühere Markteinführung; der Abstand der Endpunkte ist der Zeitgewinn.">
      {pfeil => (
        <>
          <T x={16} y={14} c="t-b" t="konventionell · nacheinander" />
          <T x={744} y={14} a="end" c="t-b t-err" t="späte Korrekturschleifen" />
          {[0, 1, 2, 3, 4].map(i => keil(16 + i * 146, 56, i))}
          <path d="M672 52 V30 H88" className="ln-err" />
          {[0, 1, 2, 3].map(i => <path key={i} d={`M${88 + i * 146} 30 V52`} className="ln-err" markerEnd={pfeil('err')} />)}
          <path d="M12 44 V308 M744 44 V308 M380 140 V308" className="ln-hell strich" />
          <T x={16} y={126} c="t-b" t="Simultaneous Engineering · überlappend" />
          {sim.map(([x, y], i) => keil(x, y, i))}
          {[[100, 186], [124, 186], [172, 244], [194, 244], [246, 244], [266, 244], [300, 186], [324, 186]].map(([x, y]) => (
            <path key={`${x}-${y}`} d={`M${x} ${y} v16`} className="ln-err" markerStart={pfeil('err')} markerEnd={pfeil('err')} />
          ))}
          <path d="M386 224 H738" className="ln-ok" markerStart={pfeil('ok')} markerEnd={pfeil('ok')} />
          <T x={562} y={214} a="middle" c="t-l t-b t-ok" t="Zeitgewinn" />
          <T x={12} y={326} t="Projektstart" />
          <T x={380} y={326} a="middle" t="Markteinführung" />
          <T x={748} y={326} a="end" t="Markteinführung" />
        </>
      )}
    </Fig>
  );
}
