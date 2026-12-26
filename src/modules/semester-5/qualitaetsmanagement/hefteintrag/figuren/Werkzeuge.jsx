// Heftfiguren zu Qualitätswerkzeugen.
import { Fig, T, Box, Raute } from '@/components/learning/notebook/Zeichnen.jsx';
import { komma } from '@/components/learning/notebook/kurven.js';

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
          <T x={cx(i)} y={d.p > 8 ? y(d.p) + 17 : y(d.p) - 6} a="middle" c="t-b" t={komma(d.p)} />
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

export function Netzplan({ title, knoten }) {
  const P = { 1: [6, 104], 2: [186, 6], 3: [186, 202], 4: [366, 104], 5: [546, 104] };
  const W = 142, H = 94, krit = new Set(['1-3', '3-4', '4-5']);
  const kanten = [[1, 2], [1, 3], [2, 4], [3, 4], [4, 5]];
  return (
    <Fig title={title} w={696} h={304} max={900}
      note="Werte eigene Vorwärts-/Rückwärtsrechnung (Start 0, direkter Anschluss)."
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
