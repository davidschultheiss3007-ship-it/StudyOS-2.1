import './qm1b.css';

// Lehrbausteine für Kapitel 1, 2 und die Gesamtansicht. Jeder Baustein steht
// für eine Beziehung: Folge, Verzweigung, Zusammenlauf, Rang, Gegenüberstellung,
// Zuordnung. Alles ist HTML oder kompaktes SVG, damit es umbricht und druckt.
const P = 'v2-qm1b-';

function Fett({ children }) {
  return String(children).split('**').map((t, i) => (i % 2 ? <strong key={i}>{t}</strong> : t));
}

export function Bild({ title, source, className = '', children }) {
  return (
    <figure className={`${P}bild ${className}`}>
      {title && <figcaption>{title}</figcaption>}
      {children}
      {source && <p className={`${P}quelle`}>Quelle: {source}</p>}
    </figure>
  );
}

export function Buehne({ art = 'halb', children }) {
  return <div className={`${P}buehne`} data-art={art}>{children}</div>;
}

export function Rand({ title, children }) {
  return <div className={`${P}rand`}><p className={`${P}rand__t`}>{title}</p><div>{children}</div></div>;
}

export function Begriff({ term, source, children }) {
  return <div className={`${P}begriff`}><p className={`${P}begriff__t`}>{term}</p><div>{children}</div>{source && <p className={`${P}quelle`}>Quelle: {source}</p>}</div>;
}

export function Kette({ title, source, schritte, kreis }) {
  return (
    <Bild title={title} source={source}>
      <ol className={`${P}kette`} data-lang={schritte.length > 5 || undefined}>
        {schritte.map(([t, s], i) => <li key={i}><b>{t}</b>{s && <span>{s}</span>}</li>)}
      </ol>
      {kreis && <p className={`${P}rueck`}>↺ {kreis}</p>}
    </Bild>
  );
}

export function Faecher({ title, source, wurzel, zweige, ziel }) {
  return (
    <Bild title={title} source={source}>
      <div className={`${P}faecher`} data-zu={ziel ? '' : undefined}>
        {wurzel && <p className={`${P}knoten`}>{wurzel}</p>}
        <ul>{zweige.map(([t, s]) => <li key={t}><b>{t}</b>{Array.isArray(s) ? <span>{s.map(x => <i key={x}>{x}</i>)}</span> : s && <span>{s}</span>}</li>)}</ul>
        {ziel && <p className={`${P}knoten`}>{ziel}</p>}
      </div>
    </Bild>
  );
}

export function Stufen({ title, source, ebenen, rueck }) {
  return (
    <Bild title={title} source={source}>
      <div className={`${P}stufen`} data-rueck={rueck ? '' : undefined}>
        <ol>{ebenen.map(([t, s], i) => <li key={t} style={{ '--i': i }}><b>{t}</b>{s && <span>{s}</span>}</li>)}</ol>
        {rueck && <p>↑ {rueck}</p>}
      </div>
    </Bild>
  );
}

export function Gegen({ items }) {
  return (
    <div className={`${P}gegen`}>
      {items.map(it => <div key={it.title}><p className={`${P}gegen__t`}>{it.title}</p>{it.subtitle && <p><Fett>{it.subtitle}</Fett></p>}<ul>{it.points.map(p => <li key={p}><Fett>{p}</Fett></li>)}</ul></div>)}
    </div>
  );
}

export function Zeitstrahl({ events }) {
  return <ol className={`${P}zeit`}>{events.map(e => <li key={e.title}>{e.label && <small>{e.label}</small>}<b>{e.title}</b>{e.text && <p>{e.text}</p>}</li>)}</ol>;
}

// art: leiter = Begriff links, Inhalt rechts · spalten = je Zeile eine Spalte
//      blatt = Formularfelder · wert = kurze Liste mit Zahl am Ende
export function Register({ caption, columns, rows, art = 'leiter' }) {
  const [first, ...rest] = columns;
  return (
    <Bild title={caption}>
      {rest.length > 1 && art === 'leiter' && <p className={`${P}reg__kopf`} style={{ '--n': rest.length }} aria-hidden="true"><span>{first.label}</span>{rest.map(c => <span key={c.key}>{c.label}</span>)}</p>}
      <dl className={`${P}reg`} data-art={art} style={{ '--n': rest.length }}>
        {rows.map((r, i) => <div key={i}><dt>{r[first.key]}</dt>{rest.map(c => <dd key={c.key} data-label={rest.length > 1 ? c.label : undefined}>{r[c.key]}</dd>)}</div>)}
      </dl>
    </Bild>
  );
}

// marken: je Zeile ein String; x = durchgezogen/ja, o = gestrichelt, . = kein Bezug
export function Bezug({ title, source, ecke = '', spalten, zeilen, x, o }) {
  return (
    <Bild title={title} source={source}>
      <div className={`${P}scroll`} role="region" aria-label={title} tabIndex={0}>
        <table className={`${P}bezug`}>
          <thead><tr><th scope="col">{ecke}</th>{spalten.map(s => <th key={s} scope="col">{s}</th>)}</tr></thead>
          <tbody>{zeilen.map(([t, m]) => <tr key={t}><th scope="row">{t}</th>{[...m].map((k, i) => <td key={i} data-k={k}>{k === 'x' ? <span aria-label={x}>●</span> : k === 'o' ? <span aria-label={o}>┄</span> : ''}</td>)}</tr>)}</tbody>
        </table>
      </div>
      <p className={`${P}quelle`}>● {x}{o && <> · ┄ {o}</>} · leer: keine Verbindung gezeichnet</p>
    </Bild>
  );
}

/* ------------------------------------------------ einzelne Lehrzeichnungen */
export function GleisVersatz() {
  return (
    <Bild title="Nichtqualität an der Schnittstelle zweier Arbeitsabschnitte" source="PDF 18 / Folie 19 · Benes, Groh 2012 · räumliche Kernaussage der Karikatur nativ dargestellt">
      <svg className={`${P}svg`} viewBox="0 0 520 210" role="img" aria-label="Zwei Schienenabschnitte von Trupp 1 und Trupp 2 treffen am Übergang versetzt aufeinander, ein Zug nähert sich">
        <g className={`${P}schwelle`}>{[20, 55, 90, 125, 160, 195, 230].map(x => <path key={x} d={`M${x} 88V142`} />)}{[285, 320, 355, 390, 425, 460, 495].map(x => <path key={x} d={`M${x} 118V172`} />)}</g>
        <path d="M5 98H252M5 132H252" className={`${P}linie`} /><path d="M268 128H515M268 162H515" className={`${P}linie2`} />
        <path d="M20 58H92Q112 58 118 84H20Z" className={`${P}flaeche`} /><path d="M126 72H164M156 66L166 72L156 78" className={`${P}linie`} />
        <circle cx="260" cy="130" r="46" className={`${P}lupe`} />
        <text x="20" y="48">Herannahender Zug</text><text x="20" y="196">Gleisbautrupp 1</text><text x="505" y="196" textAnchor="end">Gleisbautrupp 2</text>
        <text x="260" y="38" textAnchor="middle" className={`${P}stark`}>Schienen passen nicht zusammen</text><text x="260" y="56" textAnchor="middle">Ratlose Person am Anschluss</text>
      </svg>
    </Bild>
  );
}

export function Grenzvergleich() {
  const x = v => 60 + (v - 99) * 60;
  return (
    <Bild title="Grenzvergleich der Abbildung">
      <svg className={`${P}svg`} viewBox="0 0 520 150" role="img" aria-label="Messwert 102 liegt zwischen unterem Grenzwert 100 und oberem Grenzwert 105, in Ordnung">
        <rect x={x(100)} y="52" width={x(105) - x(100)} height="36" className={`${P}flaeche`} /><path d={`M30 88H490M${x(100)} 40V100M${x(105)} 40V100`} className={`${P}linie`} />
        <path d={`M${x(102)} 86l-9-16h18z`} className={`${P}punkt`} />
        <text x={x(100)} y="30" textAnchor="middle">u. G. = 100</text><text x={x(105)} y="30" textAnchor="middle">o. G. = 105</text>
        <text x={x(102)} y="116" textAnchor="middle" className={`${P}stark`}>Istzustand / Messwert = 102</text><text x={x(102.5)} y="138" textAnchor="middle">Beide Grenzbedingungen erfüllt: in Ordnung</text>
      </svg>
    </Bild>
  );
}

export function Passung() {
  return (
    <Bild title="Spielpassung: Stift und Bohrung, eigene Schnittzeichnung ohne Maße">
      <svg className={`${P}svg`} viewBox="0 0 440 210" role="img" aria-label="Stift mit kleinerem Durchmesser in einer Bohrung mit größerem Durchmesser, dazwischen Spiel">
        <path d="M130 30H330V66H130ZM130 144H330V180H130Z" className={`${P}schnitt`} /><rect x="70" y="78" width="300" height="54" className={`${P}flaeche`} />
        <path d="M50 105H390" className={`${P}achse`} /><path d="M100 80V130M96 88l4-8l4 8M96 122l4 8l4-8M345 68V142M341 76l4-8l4 8M341 134l4 8l4-8" className={`${P}linie`} />
        <text x="230" y="110" textAnchor="middle" className={`${P}stark`}>Stift</text><text x="230" y="53" textAnchor="middle">Bohrung</text><text x="230" y="75" textAnchor="middle" fontSize="11">Spiel</text>
        <text x="60" y="152">Ø Stift</text><text x="356" y="64">Ø Bohrung</text><text x="220" y="203" textAnchor="middle">Ø Stift immer kleiner als Ø Bohrung</text>
      </svg>
    </Bild>
  );
}

export function Dynamik() {
  const n = ['Vollprüfung', 'Verschärft', 'Normal – Start', 'Reduziert', 'Skip-Lot'];
  const X = i => 8 + i * 102, Y = i => 250 - i * 48;
  return (
    <Bild title="Dynamisierung: fünf Niveaus und Wechselregeln">
      <svg className={`${P}svg`} viewBox="0 0 560 310" role="img" aria-label="Aufstieg je nach drei guten Ergebnissen von Vollprüfung über Verschärft, Normal und Reduziert zu Skip-Lot; ein schlechtes Ergebnis führt von Reduziert zu Verschärft; nach drei Prüfungen im Skip-Lot zurück zu Normal">
        {n.map((t, i) => <g key={t}><rect x={X(i)} y={Y(i)} width="100" height="38" className={i === 2 ? `${P}flaeche` : `${P}feld`} /><text x={X(i) + 50} y={Y(i) + 24} textAnchor="middle" fontSize="13" className={`${P}stark`}>{t}</text>
          {i < 4 && <><path d={`M${X(i) + 50} ${Y(i)}V${Y(i + 1) + 19}H${X(i + 1) - 2}m-7-4l7 4l-7 4`} className={`${P}linie`} /><text x={X(i) + 44} y={Y(i) - 14} textAnchor="end" fontSize="12">3 gute</text></>}</g>)}
        <path d={`M${X(3) + 50} ${Y(3) + 38}V${Y(1) + 19}H${X(1) + 103}m7-4l-7 4l7 4`} className={`${P}linie2`} /><text x={X(3) + 56} y={Y(1) + 6} fontSize="12">1 schlechtes Ergebnis</text>
        <path d={`M${X(4) + 50} ${Y(4) + 38}V${Y(2) + 19}H${X(2) + 103}m7-4l-7 4l7 4`} className={`${P}linie2`} strokeDasharray="6 4" /><text x={X(4) + 98} y={Y(2) + 38} textAnchor="end" fontSize="12">nach 3 Prüfungen</text>
      </svg>
    </Bild>
  );
}

const SKALA = ['M6 34H154M6 28V40M43 30V38M80 28V40M117 30V38M154 28V40M62 34v-16', 'M20 34h.1M50 34h.1M80 34h.1M110 34h.1M140 34h.1', 'M8 40H38V32H68V24H98V16H128V8H152', 'M12 14h26v26h-26zM67 14h26v26h-26zM122 14h26v26h-26z'];
export function Merkmalsskalen({ rows }) {
  return (
    <Bild title="Merkmalsklassifikation nach PDF 142">
      <div className={`${P}skalen`}>{rows.map((r, i) => <div key={r.klasse}><svg viewBox="0 0 160 48" aria-hidden="true" data-i={i}><path d={SKALA[i]} /></svg><b>{r.klasse}</b><p>{r.definition}</p><small>Beispiele</small><p>{r.beispiele}</p></div>)}</div>
    </Bild>
  );
}

export function Teamnetz() {
  return (
    <Bild title="Prozessorientiertes Qualitätsmanagementsystem (PDF 133)">
      <div className={`${P}team`}>
        <p className={`${P}knoten`}><b>Lenkungskreis QMS</b> GL, QMB, QM, BR, Prozessbeauftragte</p>
        <p><b>Qualitätsmanagement</b> QMB und QM · mit dem Lenkungskreis verbunden</p><p><b>Interne Auditoren</b></p><p><b>Prozessteam-Forum</b></p>
        <ol>{['1', '2', '3', 'n'].map(k => <li key={k}><b>Prozessbeauftragter Prozess {k}</b><b>Prozessteam {k}</b><span><i>Q-Zirkel</i><i>Q-Zirkel</i></span><span><i>Q-Zirkel</i><i>Q-Zirkel</i></span></li>)}</ol>
      </div>
      <p className={`${P}quelle`}>Je Team führen zwei Q-Zirkel an, vom ersten zweigen zwei weitere ab. Gestrichelt gezeichnet: Verbindungen von Team 1 zu einem Q-Zirkel des Teams 2 und von Team 3 zu einem Q-Zirkel des Teams n.</p>
    </Bild>
  );
}

const EBENEN = ['Führungsebene', 'Planungsebene', 'Steuerungsebene', 'Operative Ebene'];
export function Lenkungskreise() {
  return (
    <Bild title="Vier Ebenen und verknüpfte Kreise">
      <svg className={`${P}svg`} viewBox="0 0 520 390" role="img" aria-label="Vier Ebenen, wechselseitig mit den Nachbarebenen verbunden, je mit eigenem Lenkungskreis; ein ebenenübergreifender Kreis verbindet alle; an der operativen Ebene hängt der maschineninterne Regelkreis">
        <path d="M112 34H40V286H112M112 118H40M112 202H40" className={`${P}linie2`} strokeDasharray="6 4" /><text x="26" y="160" transform="rotate(-90 26 160)" textAnchor="middle" fontSize="13">Ebenenübergreifender Lenkungskreis</text>
        {EBENEN.map((e, i) => <g key={e}><rect x="114" y={12 + i * 84} width="170" height="44" className={`${P}flaeche`} /><text x="199" y={39 + i * 84} textAnchor="middle" className={`${P}stark`}>{e}</text>
          <path d={`M284 ${22 + i * 84}c44-10 44 34 0 24m8-6l-8 6l9 4`} className={`${P}linie`} /><text x="328" y={39 + i * 84} fontSize="13">{i < 3 ? 'ebeneninterner Lenkungskreis' : 'maschinennaher Lenkungskreis'}</text>
          {i < 3 && <path d={`M199 ${58 + i * 84}v34m-4-7l4 7l4-7m-8-20l4-7l4 7`} className={`${P}linie`} />}</g>)}
        <path d="M199 308V340" className={`${P}linie`} /><rect x="94" y="340" width="210" height="36" className={`${P}feld`} /><text x="199" y="363" textAnchor="middle">Maschineninterner Regelkreis</text><path d="M304 348c36-8 36 28 0 20m8-5l-8 5l9 4" className={`${P}linie`} />
      </svg>
    </Bild>
  );
}

/* --------------------------------------------------------- Gesamtansicht */
const MOTIV = [
  'M8 52H112M60 8V56M14 50Q66 46 104 10M14 54L106 14M30 56Q52 34 108 34',
  'M60 10A22 22 0 1 1 38 32M38 32l-6-8M38 32l8-6M14 54H106',
  'M8 22H34L42 32L34 42H8ZM46 22H72L80 32L72 42H46ZM84 22H104L112 32L104 42H84Z',
  'M10 54V14H30V54M38 54V24H58V54M66 54V32H86V54M94 54V38H112V54',
  'M24 28L60 6L96 28ZM24 28H96V56H24ZM48 28V56M72 28V56M24 42H96',
  'M8 12H112M8 52H112M8 32H112M10 34L26 26L42 38L58 22L74 36L90 44L108 18',
  'M60 6L102 56H18ZM46 23H74M32 40H88',
];
function Motiv({ i }) { return <svg viewBox="0 0 120 62" className={`${P}motiv`} aria-hidden="true"><path d={MOTIV[i]} /></svg>; }

export function Kapitelweg({ kapitel }) {
  const max = Math.max(...kapitel.map(k => k.estimatedMinutes));
  return (
    <Bild title="Sieben Kapitel als ein Weg: vom Qualitätsverständnis zum QM-System">
      <ol className={`${P}weg`}>{kapitel.map((k, i) => <li key={k.id}><a href={`#qm-gesamt-kapitel-${i + 1}`} onClick={e => { e.preventDefault(); document.getElementById(`qm-gesamt-kapitel-${i + 1}`)?.scrollIntoView(); }}><Motiv i={i} /><span><b>{k.title.replace(/^Kapitel \d+ · /, '')}</b><small>{k.sections.length} Abschnitte · ca. {k.estimatedMinutes} min</small><i style={{ width: `${(k.estimatedMinutes / max) * 100}%` }} /></span></a></li>)}</ol>
      <p className={`${P}quelle`}>Eigene Orientierung aus den Kapitel-Metadaten. Balken: Lesezeit relativ zum längsten Kapitel.</p>
    </Bild>
  );
}

export function Kapitelbilanz({ kapitel, i }) {
  return (
    <div className={`${P}bilanz`} data-i={i}>
      <div className={`${P}bilanz__kern`}><Motiv i={i} /><p>Kernaussagen</p><ol>{kapitel.keyTakeaways.map(t => <li key={t}>{t}</li>)}</ol></div>
      <div><p>Prüfungsfokus</p><ul>{kapitel.examFocus.map(t => <li key={t}>{t}</li>)}</ul></div>
      <div data-falle=""><p>Typische Fehler</p><ul>{kapitel.pitfalls.map(t => <li key={t}>{t}</li>)}</ul></div>
    </div>
  );
}
