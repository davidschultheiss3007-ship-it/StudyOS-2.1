// Heftfiguren zu Überblick, Lieferantenbewertung und Qualitätsplanung.
import { Fig, T, Box } from '@/components/learning/notebook/Zeichnen.jsx';
import { kurve, schiefeGlocke } from '@/components/learning/notebook/kurven.js';

// Roter Faden des Hefts mit Abschnittsnummern.
export function Landkarte({ title }) {
  const stufen = [
    ['Planen', '5', ['QFD · FMEA', 'Prüfplan']],
    ['Prüfen', '5', ['messen · lehren', 'Stichprobe']],
    ['Lenken', '6', ['SPC', 'Regelkarte']],
    ['Verbessern', '7', ['PDCA · DMAIC', 'Wirkungsgrad']],
  ];
  return (
    <Fig title={title} w={744} h={262} max={960}
      note="Eigene Übersicht. Die Zahlen nennen den Heftabschnitt; Techniken und Werkzeuge stehen gesammelt in 8 und 9."
      label="Landkarte des Moduls. Von der Kundenforderung führt der Weg über Planen, Prüfen, Lenken und Verbessern zur Kundenzufriedenheit. Unter jeder Stufe stehen passende Werkzeuge. Das QM-System mit Normen und Audits trägt den Ablauf. Rückmeldungen des Kunden führen zurück zum Planen.">
      {pfeil => (
        <>
          <Box x={4} y={74} w={104} h={56} t={['Kunden-', 'forderung']} c="box-teal" tc="t-b" />
          {stufen.map(([n, nr, mittel], i) => {
            const x = 140 + i * 118;
            return (
              <g key={n}>
                <path d={`M${x - (i ? 14 : 30)} 102 H${x - 3}`} className="ln" markerEnd={pfeil('ink')} />
                <Box x={x} y={74} w={102} h={56} t={[n, `Abschnitt ${nr}`]} kopf c="box-ton" />
                <path d={`M${x + 51} 130 V148`} className="ln-hell" />
                <T x={x + 51} y={164} a="middle" t={mittel} />
              </g>
            );
          })}
          <path d="M598 102 H629" className="ln" markerEnd={pfeil('ink')} />
          <Box x={634} y={74} w={106} h={56} t={['Kunden-', 'zufriedenheit']} c="box-ok" tc="t-b" />
          <path d="M687 74 V34 H191 V70" className="ln-ton strich" markerEnd={pfeil('ton')} />
          <T x={439} y={24} a="middle" c="t-ton" t="Rückmeldung wird zur neuen Forderung" />
          <Box x={4} y={200} w={736} h={46} t={['QM-System trägt alles', 'Politik · Prozesse · Dokumentation · Normen · Audits (Abschnitt 10)']} kopf c="box" />
        </>
      )}
    </Fig>
  );
}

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

export function Merkmalsbaum({ title }) {
  return (
    <Fig title={title} w={724} h={236} max={900}
      note="Eigener Baum aus der Tabelle S. 142 · F. 152."
      label="Baum der Merkmalsarten. Quantitative Merkmale sind kontinuierlich, etwa Länge und Temperatur, oder diskret, etwa die Zahl fehlerhafter Teile. Qualitative Merkmale sind ordinal mit Rangfolge, etwa Noten, oder nominal ohne Rangfolge, etwa Farbe oder in Ordnung und nicht in Ordnung.">
      <path d="M100 118 H130 M130 60 V176 M130 60 H156 M130 176 H156 M306 60 H336 M336 32 V88 M336 32 H362 M336 88 H362 M306 176 H336 M336 148 V204 M336 148 H362 M336 204 H362" className="ln" />
      <Box x={2} y={96} w={98} h={44} t="Merkmal" c="voll-ton" tc="t-b" />
      <Box x={156} y={36} w={150} h={48} kopf t={['quantitativ', 'Skala mit Teilung']} c="box-ton" />
      <Box x={156} y={152} w={150} h={48} kopf t={['qualitativ', 'Skala ohne Teilung']} c="box-teal" />
      {[
        [12, 'kontinuierlich · messen', 'Länge, Temperatur, Druck'],
        [68, 'diskret · zählen', 'Zahl fehlerhafter Teile'],
        [128, 'ordinal · mit Rangfolge', 'Noten 1 bis 5'],
        [184, 'nominal · ohne Rangfolge', 'Farbe, Fehlerart, i. O./n. i. O.'],
      ].map(([y, k, b]) => <Box key={k} x={362} y={y} w={358} h={40} kopf t={[k, b]} />)}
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
