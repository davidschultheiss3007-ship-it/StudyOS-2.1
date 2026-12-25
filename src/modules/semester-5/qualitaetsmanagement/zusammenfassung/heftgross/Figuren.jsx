// Große Skizzen der Zusammenfassung: mehr als acht Kästen oder viele Zahlen. Sie kosten so viel
// Zeit wie eine Heftfigur. Der Ordnername enthält „heft“, damit das Prüfskript sie mit vier Minuten zählt.
import { Box, Fig, Raute, T } from '../../heft/Zeichnen.jsx';

/* ---------- 1 · Kosten, Preis, Rendite ---------- */

// kosten = [[Marktanteil, hohe Qualität, übrige], …], preis = [[Stufe, Index], …], rendite = [[Name, von, bis], …]
export function KostenPreisRendite({ title, achsen, kosten, serien, preis, rendite, niveau }) {
  const y = v => 124 - (v - 100) * 20;
  const px = [44, 100, 156];
  const linie = (spalte) => kosten.map((k, i) => `${i ? 'L' : 'M'}${px[i]} ${y(Number(k[spalte]))}`).join(' ');
  return (
    <Fig title={title} w={640} h={190} max={760}
      label={`Drei Diagramme. Relative Kosten nach Marktanteil: ${kosten.map(([m, h, n]) => `${m} Prozent Marktanteil: ${h} bei hoher, ${n} bei niedriger und mittlerer Qualität`).join('; ')}. Preisindex: ${preis.map(p => p.join(': ')).join(', ')}. Rendite von niedriger zu hoher Qualität: ${rendite.map(([n, a, b]) => `${n} von ${a} auf ${b} Prozent`).join(', ')}.`}>
      {pfeil => (
        <>
          {achsen.map(([hoch, quer], i) => (
            <g key={hoch} transform={`translate(${i * 214} 0)`}>
              <path d="M14 146 H200" className="ax" markerEnd={pfeil('ink')} />
              <path d="M14 146 V26" className="ax" markerEnd={pfeil('ink')} />
              <T x={8} y={16} c="t-b" t={hoch} />
              <T x={196} y={182} a="end" c="t-b" t={quer} />
            </g>
          ))}
          <path d={linie(2)} className="ln-blau dick" />
          <path d={linie(1)} className="ln-pur dick" />
          {kosten.map(([m, h, n], i) => (
            <g key={m}>
              <T x={px[i]} y={162} a="middle" t={m} />
              <T x={px[i] + 6} y={y(Number(h)) - 6} t={h} />
              {i ? <T x={px[i] - 8} y={y(Number(n)) + 15} a="middle" t={n} /> : null}
            </g>
          ))}
          <T x={118} y={44} c="t-b" t={serien[0]} />
          <T x={186} y={98} c="t-b t-pur" t={serien[1]} />
          <T x={162} y={128} c="t-b t-blau" t={serien[2]} />
          <g transform="translate(214 0)">
            <path d="M50 120 L156 52" className="ln-ok dick" markerEnd={pfeil('ok')} />
            <T x={46} y={108} a="middle" t={preis[0][1]} />
            <T x={164} y={42} a="middle" t={preis[1][1]} />
            <T x={50} y={162} a="middle" t={preis[0][0]} />
            <T x={164} y={162} a="middle" t={preis[1][0]} />
          </g>
          <g transform="translate(428 0)">
            <path d="M46 100 L136 46" className="ln-ok dick" markerEnd={pfeil('ok')} />
            <path d="M46 124 L136 106" className="ln-ton dick" markerEnd={pfeil('ton')} />
            {rendite.map(([name, a, b], i) => (
              <g key={name}>
                <T x={40} y={[104, 128][i]} a="end" t={a} />
                <T x={142} y={[48, 108][i]} c="t-b" t={`${b}\u00a0% ${name}`} />
              </g>
            ))}
            <T x={50} y={162} a="middle" t={niveau[0]} />
            <T x={164} y={162} a="middle" t={niveau[1]} />
          </g>
        </>
      )}
    </Fig>
  );
}

/* ---------- 2 · Prüfmittelüberwachung ---------- */

// felder = Beschaffung, Eignungsprüfung, Lager, Einsatz, Überwachung, Ausfall, Entscheidung, Instandhaltung, Ausmusterung
export function Pruefmittel({ title, felder: f }) {
  return (
    <Fig title={title} w={610} h={276} max={720}
      label="Prüfmittelkreislauf. Beschaffung führt zur Eignungsprüfung, dann ins Lager. Lager, Einsatz und Überwachung sind in beiden Richtungen verbunden. Ein Ausfall im Einsatz, die Überwachung und die Eignungsprüfung führen zur Entscheidung. Von dort geht es über die Instandhaltung zurück zur Eignungsprüfung oder zur Ausmusterung.">
      {pfeil => {
        const p = { className: 'ln', markerEnd: pfeil('ink') };
        const beide = { ...p, markerStart: pfeil('ink') };
        return (
          <>
            <path d="M124 26 H160" {...p} />
            <path d="M294 26 H476" {...p} />
            <path d="M540 48 V84" {...beide} />
            <path d="M476 40 L418 84" {...beide} />
            <path d="M434 106 H476" {...beide} />
            <path d="M540 124 V164" {...p} />
            <path d="M434 186 H476" {...beide} />
            <path d="M370 124 V164" {...p} />
            <path d="M254 44 V178 H286" {...p} />
            <path d="M290 196 H148" className="ln-ok" markerEnd={pfeil('ok')} />
            <path d="M74 168 V74 H204 V48" className="ln-ok" markerEnd={pfeil('ok')} />
            <path d="M360 204 V228" className="ln-err" markerEnd={pfeil('err')} />
            <Box x={4} y={8} w={120} h={36} t={f[0]} tc="t-b" />
            <Box x={164} y={8} w={130} h={36} t={f[1]} c="box-ton" tc="t-b" />
            <Box x={480} y={8} w={120} h={36} t={f[2]} tc="t-b" />
            <Box x={480} y={88} w={120} h={36} t={f[3]} tc="t-b" />
            <Box x={310} y={88} w={120} h={36} t={f[4]} tc="t-b" />
            <Box x={480} y={168} w={120} h={36} t={f[5]} />
            <Box x={290} y={168} w={140} h={36} t={f[6]} c="voll-ton" tc="t-b" />
            <Box x={4} y={168} w={140} h={36} t={f[7]} c="box-ok" />
            <Box x={290} y={232} w={140} h={36} t={f[8]} c="box-err" />
          </>
        );
      }}
    </Fig>
  );
}

/* ---------- 3 · Auditfluss und Schwimmbahn ---------- */

// felder = Audit, Durchführung, Bericht, Defizite?, Maßnahmen, wirksam?, weitere Audits?, Auditplan, Ende
export function Auditfluss({ title, felder: f, ja, nein }) {
  return (
    <Fig title={title} w={390} h={384} max={440}
      label="Flussdiagramm Audit. Plan- oder Sonderaudit, vorbereiten und durchführen, Bericht, Frage nach Defiziten. Bei ja folgen Maßnahmen, bis sie wirksam sind, dann Ende. Bei nein folgt die Frage nach weiteren Audits: ja führt über den geänderten Auditplan zurück zum Start, nein zum Ende.">
      {pfeil => {
        const p = { className: 'ln', markerEnd: pfeil('ink') };
        return (
          <>
            <path d="M250 40 V60" {...p} />
            <path d="M250 96 V116" {...p} />
            <path d="M250 152 V172" {...p} />
            <path d="M250 224 V244" {...p} />
            <path d="M250 280 V298" {...p} />
            <path d="M302 326 H354 V264 H318" className="ln-err" markerEnd={pfeil('err')} />
            <path d="M198 326 H126" {...p} />
            <path d="M198 200 H142" {...p} />
            <path d="M70 164 V136" {...p} />
            <path d="M70 100 V24 H158" {...p} />
            <path d="M70 236 V306" {...p} />
            <Box x={162} y={8} w={176} h={32} t={f[0]} c="box-ton" />
            <Box x={162} y={64} w={176} h={32} t={f[1]} />
            <Box x={162} y={120} w={176} h={32} t={f[2]} />
            <Raute x={250} y={200} w={52} h={24} t={f[3]} />
            <Box x={186} y={248} w={128} h={32} t={f[4]} />
            <Raute x={250} y={326} w={52} h={24} t={f[5]} />
            <Raute x={70} y={200} w={68} h={36} t={f[6]} />
            <Box x={8} y={100} w={124} h={32} t={f[7]} />
            <Box x={20} y={310} w={100} h={32} t={f[8]} c="voll-ton" tc="t-b" />
            <T x={258} y={240} t={ja} />
            <T x={170} y={194} a="middle" t={nein} />
            <T x={78} y={154} t={ja} />
            <T x={78} y={262} t={nein} />
            <T x={164} y={320} a="middle" t={ja} />
            <T x={328} y={320} a="middle" t={nein} />
          </>
        );
      }}
    </Fig>
  );
}

// rollen = Leitung, Entwicklung, Produktmanagement
// felder = Leitung, Planung, Findung, Vorschlag, Entscheidung?, Entwicklung, Freigabe?, frei
export function Schwimmbahn({ title, rollen, felder: f, ja, nein }) {
  return (
    <Fig title={title} w={420} h={384} max={440}
      label="Schwimmbahndiagramm mit drei Rollen. Produktplanung im Produktmanagement und Produktfindung in der Entwicklung stimmen sich ab. Daraus entsteht der Entwicklungsvorschlag, der an die Geschäftsleitung geht. Sie wirkt an Entscheidung und Freigabe mit. Entscheidung nein führt zurück zur Produktfindung, ja zur Produktentwicklung. Freigabe nein führt zurück zur Entwicklung, ja zum freigegebenen Produkt.">
      {pfeil => {
        const p = { className: 'ln', markerEnd: pfeil('ink') };
        const zurueck = { className: 'ln-err', markerEnd: pfeil('err') };
        return (
          <>
            <rect x="0" y="2" width="108" height="380" className="bahn" />
            <rect x="110" y="2" width="168" height="380" className="bahn2" />
            <rect x="280" y="2" width="140" height="380" className="bahn" />
            {rollen.map((t, i) => <T key={t} x={[54, 194, 350][i]} y={20} a="middle" c="t-b" t={t} />)}
            <path d="M250 50 H284" {...p} markerStart={pfeil('ink')} />
            <path d="M188 66 V88" {...p} />
            <path d="M130 108 H108" {...p} />
            <path d="M188 124 V144" {...p} />
            <path d="M54 124 V302 H130" {...p} />
            <path d="M54 172 H130" {...p} />
            <path d="M188 196 V218" {...p} />
            <path d="M188 254 V274" {...p} />
            <path d="M188 326 V344" {...p} />
            <path d="M242 172 H264 V60 H250" {...zurueck} />
            <path d="M242 302 H264 V238 H250" {...zurueck} />
            <Box x={4} y={92} w={100} h={32} t={f[0]} />
            <Box x={288} y={34} w={124} h={32} t={f[1]} />
            <Box x={130} y={34} w={116} h={32} t={f[2]} />
            <Box x={130} y={92} w={116} h={32} t={f[3]} />
            <Raute x={188} y={172} w={54} h={24} t={f[4]} />
            <Box x={130} y={222} w={116} h={32} t={f[5]} />
            <Raute x={188} y={302} w={54} h={24} t={f[6]} />
            <Box x={130} y={348} w={116} h={28} t={f[7]} c="voll-ton" tc="t-b" />
            <T x={196} y={211} t={ja} />
            <T x={196} y={340} t={ja} />
            <T x={270} y={150} t={nein} />
            <T x={270} y={284} t={nein} />
          </>
        );
      }}
    </Fig>
  );
}
