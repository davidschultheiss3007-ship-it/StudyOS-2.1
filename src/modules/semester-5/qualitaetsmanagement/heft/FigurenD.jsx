// Übersichten, die verstreute Skriptstellen zu einer zeichenbaren Skizze verdichten.
import { Fig, T, Box, Raute } from './Zeichnen.jsx';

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

export function Kartenwahl({ title }) {
  return (
    <Fig title={title} w={744} h={282} max={940}
      note="Eigener Entscheidungsbaum nach S. 277 und 279."
      label="Entscheidungsbaum für die Qualitätsregelkarte. Zählmerkmale führen zur Karte für fehlerhafte Einheiten oder Fehler. Messbare Merkmale mit Toleranzbezug führen zur Annahme-Regelkarte, mit Sollwertbezug zur Shewhart-Karte. Dort gilt bei 3 bis 5 Teilen Mittelwert und Spannweite, bei 3 oder 5 Teilen alternativ Median und Spannweite, bei mehr als 10 Teilen Mittelwert und Standardabweichung.">
      {pfeil => (
        <>
          <Raute x={92} y={62} w={86} h={42} t={['Merkmal', 'messbar?']} />
          <path d="M178 62 H245" className="ln" markerEnd={pfeil('ink')} /><T x={210} y={54} a="middle" c="t-b" t="ja" />
          <path d="M92 104 V157" className="ln" markerEnd={pfeil('ink')} /><T x={102} y={134} c="t-b" t="nein" />
          <Box x={8} y={162} w={168} h={62} kopf t={['Zählkarte (Shewhart)', 'fehlerhafte Einheiten', 'oder Fehler je Einheit']} c="box-teal" />
          <Raute x={336} y={62} w={86} h={42} t={['woran', 'orientiert?']} />
          <path d="M422 62 H541" className="ln" markerEnd={pfeil('ink')} /><T x={480} y={54} a="middle" c="t-b" t="Toleranz" />
          <Box x={546} y={36} w={190} h={52} kopf t={['Annahme-QRK', 'Lage: x̄ oder Median']} c="box-warn" />
          <path d="M336 104 V141" className="ln" markerEnd={pfeil('ink')} /><T x={346} y={128} c="t-b" t="Sollwert" />
          <Box x={238} y={146} w={196} h={48} kopf t={['Shewhart-Karte', 'Wie groß ist n?']} c="box-ton" />
          {[
            [116, 'n = 3 bis 5', 'x̄/R · Mittelwert + Spannweite'],
            [170, 'n = 3 oder 5', 'X̃/R · Median + Spannweite'],
            [224, 'n über 10', 'x̄/s · Mittelwert + Standardabw.'],
          ].map(([y, k, b]) => (
            <g key={k}>
              <path d={`M434 170 H470 V${y + 23} H501`} className="ln" markerEnd={pfeil('ink')} />
              <Box x={506} y={y} w={230} h={46} kopf t={[k, b]} />
            </g>
          ))}
        </>
      )}
    </Fig>
  );
}

// Material- und Informationsfluss bei Schub (PPS) und Zug (Kanban).
export function SchubZug({ title }) {
  const stufen = ['Rohbearbeitung', 'Feinbearbeitung', 'Vormontage', 'Endmontage'];
  const X = i => 10 + i * 184;
  return (
    <Fig title={title} w={712} h={302} max={940}
      note="Vereinfacht nach S. 230–231 · F. 263–264. Rohmaterial, Zwischenpuffer, Fertiglager und Rückmeldungen nach oben sind weggelassen."
      label="Zwei Abläufe mit vier Stufen von Rohbearbeitung bis Endmontage. Klassische PPS: Die Zentrale gibt jeder Stufe vor, Material fließt nach rechts. Kanban: Die Zentrale gibt nur der Endmontage vor, jede Stufe meldet Bedarf nach links an die Vorstufe, Material fließt nach rechts.">
      {pfeil => [false, true].map(zug => {
        const y = zug ? 160 : 6;
        return (
          <g key={String(zug)}>
            <T x={10} y={y + 14} c="t-b" t={zug ? 'Kanban · Kundenauftrag zieht' : 'PPS · Plan schiebt'} />
            <Box x={zug ? 512 : 224} y={y} w={zug ? 190 : 478} h={26} t="zentrale Vorgabe" c="box-blau" />
            {stufen.map((s, i) => (
              <g key={s}>
                {!zug || i === 3 ? (
                  <path d={i === 0 ? `M224 ${y + 18} H190 V${y + 32} H74 V${y + 52}` : `M${X(i) + 64} ${y + 26} V${y + 52}`} className="ln-blau" markerEnd={pfeil('blau')} />
                ) : null}
                <Box x={X(i)} y={y + 57} w={128} h={40} t={s} c="box-ton" tc="t-b" />
                {i < 3 ? <path d={`M${X(i) + 128} ${y + 77} H${X(i + 1) - 4}`} className="ln-ok" markerEnd={pfeil('ok')} /> : null}
                {zug && i < 3 ? (
                  <path d={`M${X(i + 1) + 44} ${y + 97} V${y + 116} H${X(i) + 84} V${y + 102}`} className="ln-pur strich" markerEnd={pfeil('pur')} />
                ) : null}
              </g>
            ))}
            <T x={10} y={y + (zug ? 136 : 116)} t={zug ? 'Material → · Bedarfsmeldung ← (gestrichelt)' : 'Material → · Information kommt zentral von oben'} />
          </g>
        );
      })}
    </Fig>
  );
}

// Sechs M7-Werkzeuge als Minisketchen; der Netzplan hat eine eigene Figur.
export function M7Skizzen({ title }) {
  const feld = (sp, z, name, zweck, inhalt) => (
    <g key={name} transform={`translate(${sp * 248} ${z * 210})`}>
      <rect x="2" y="2" width="238" height="200" rx="4" className="box" />
      <T x={14} y={22} c="t-b" t={name} />
      <T x={14} y={39} t={zweck} />
      {inhalt}
    </g>
  );
  return (
    <Fig title={title} w={740} h={416} max={960}
      note="Prinzipskizzen nach S. 287–293 und 296. Inhalte und Punktlagen sind schematisch."
      label="Sechs Prinzipskizzen. Affinität: Karten unter zwei Überschriften. Relation: Pfeile gehen vom Treiber zur Wirkung. Portfolio: Marktanteil waagerecht, Marktwachstum senkrecht, oben links Questionmarks, oben rechts Stars, unten links Poor Dogs, unten rechts Cash Cows. Matrix: Symbole im Schnittpunkt zweier Merkmalsgruppen. Baum: Problem verzweigt in Ursachen und Unterursachen. Problementscheidungsplan: Schritt, Störung und eine verworfene sowie eine gewählte Gegenmaßnahme.">
      {pfeil => (
        <>
          {feld(0, 0, '1 · Affinität', 'Ideen zu Clustern ordnen', (
            <g>
              {[[16, 'Kunden'], [128, 'Fertigung']].map(([x, k]) => (
                <g key={k}>
                  <Box x={x} y={54} w={98} h={26} t={k} c="voll-ton" tc="t-b" />
                  {[88, 122, 156].map(y => <Box key={y} x={x + 8} y={y} w={82} h={26} t="Idee" />)}
                </g>
              ))}
            </g>
          ))}
          {feld(1, 0, '2 · Relation', 'Treiber und Wirkung finden', (
            <g>
              <Box x={14} y={106} w={76} h={36} t="Treiber" c="box-ton" tc="t-b" />
              <Box x={152} y={106} w={76} h={36} t="Wirkung" c="box-ok" tc="t-b" />
              <Box x={83} y={54} w={76} h={30} t="Faktor" /><Box x={83} y={162} w={76} h={30} t="Faktor" />
              <path d="M90 124 H147" className="ln" markerEnd={pfeil('ink')} />
              <path d="M52 106 L80 76" className="ln" markerEnd={pfeil('ink')} /><path d="M52 142 L80 172" className="ln" markerEnd={pfeil('ink')} />
              <path d="M159 74 L186 102" className="ln" markerEnd={pfeil('ink')} /><path d="M159 174 L186 146" className="ln" markerEnd={pfeil('ink')} />
              <T x={14} y={98} t="0/3" /><T x={206} y={98} t="3/0" />
            </g>
          ))}
          {feld(2, 0, '3 · Portfolio', 'Produkte positionieren', (
            <g>
              <path d="M32 180 H226" className="ax" markerEnd={pfeil('ink')} /><path d="M32 180 V52" className="ax" markerEnd={pfeil('ink')} />
              <path d="M128 60 V180 M32 120 H222" className="ln-hell" />
              <T x={80} y={78} a="middle" c="t-b" t="Questionm." /><T x={176} y={78} a="middle" c="t-b" t="Stars" />
              <T x={80} y={170} a="middle" c="t-b" t="Poor Dogs" /><T x={176} y={170} a="middle" c="t-b" t="Cash Cows" />
              <circle cx="78" cy="98" r="8" className="box-ton" /><circle cx="172" cy="138" r="13" className="box-ok" />
              <path d="M87 102 L156 131" className="ln-ton" markerEnd={pfeil('ton')} />
              <T x={226} y={196} a="end" t="Marktanteil" />
              <text transform="translate(22 178) rotate(-90)">Marktwachstum</text>
            </g>
          ))}
          {feld(0, 1, '4 · Matrix', 'Beziehungen je Zelle bewerten', (
            <g>
              {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M${32 + i * 44} 58 V186`} className="ln-hell" />)}
              {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M32 ${58 + i * 32} H208`} className="ln-hell" />)}
              {['a1', 'a2', 'a3'].map((t, i) => <T key={t} x={98 + i * 44} y={79} a="middle" c="t-b" t={t} />)}
              {['b1', 'b2', 'b3'].map((t, i) => <T key={t} x={54} y={111 + i * 32} a="middle" c="t-b" t={t} />)}
              <circle cx="98" cy="106" r="8" className="ln-ton" /><path d="M142 130 L151 146 H133 Z" className="box-ton" />
              <path d="M186 160 L195 170 L186 180 L177 170 Z" className="box-ton" /><T x={186} y={111} a="middle" c="t-b" t="I" />
            </g>
          ))}
          {feld(1, 1, '5 · Baum', 'Problem schrittweise zerlegen', (
            <g>
              <path d="M78 122 H92 M92 88 V158 M92 88 H104 M92 158 H104 M162 88 H172 M172 70 V106 M172 70 H182 M172 106 H182" className="ln" />
              <Box x={10} y={104} w={68} h={36} t="Problem" c="voll-ton" tc="t-b" />
              <Box x={104} y={74} w={58} h={28} t="Gerät" c="box-ton" /><Box x={104} y={144} w={58} h={28} t="Netz" c="box-ton" />
              <Box x={182} y={57} w={52} h={26} t="Hörer" /><Box x={182} y={93} w={52} h={26} t="Kabel" />
            </g>
          ))}
          {feld(2, 1, '6 · Entscheidungsplan', 'Störungen vorab abfangen', (
            <g>
              <Box x={62} y={50} w={118} h={26} t="Prozessschritt" c="voll-ton" tc="t-b" />
              <path d="M121 76 V87" className="ln" markerEnd={pfeil('ink')} />
              <Box x={62} y={92} w={118} h={26} t="mögliche Störung" c="box-warn" />
              <path d="M121 118 V126 M64 138 V126 H178 V138" className="ln" />
              <Box x={12} y={138} w={104} h={26} t="Maßnahme 1" /><Box x={126} y={138} w={104} h={26} t="Maßnahme 2" />
              <T x={64} y={186} a="middle" c="t-b t-err" t="✕ verworfen" /><T x={178} y={186} a="middle" c="t-b t-ok" t="✓ gewählt" />
            </g>
          ))}
        </>
      )}
    </Fig>
  );
}
