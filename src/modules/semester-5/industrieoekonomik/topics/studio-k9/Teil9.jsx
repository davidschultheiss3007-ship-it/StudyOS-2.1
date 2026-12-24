import { useId } from 'react';

/*
 * Eigene Zeichnungen für Teil 9. Farben kommen aus den lokalen --k9-Token:
 * In der Preispolitik steht eine Farbe durchgehend für eine Ausrichtung.
 * Alle Verläufe sind schematisch, sie tragen keine Quellwerte.
 */

const kosten = 'var(--k9-kosten)';
const nachfrage = 'var(--k9-nachfrage)';
const wettbewerb = 'var(--k9-wettbewerb)';
const kunden = 'var(--k9-kunden)';
const mitte = 'var(--k9-mitte)';
const linie = 'var(--k9-linie)';
const papier = 'var(--learning-sheet-bg)';

function Zeichnung({ breite = 360, hoehe, titel, className = '', children }) {
  return (
    <svg className={`io-k9-svg ${className}`} viewBox={`0 0 ${breite} ${hoehe}`} role="img" aria-label={titel}>
      {children}
    </svg>
  );
}

function Spitze({ id, farbe }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="8.5" refY="5" markerWidth="6.5" markerHeight="6.5" orient="auto-start-reverse">
      <path d="M0 0L10 5L0 10Z" fill={farbe} />
    </marker>
  );
}

function useSpitzen() {
  const uid = `k9${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return name => `${uid}-${name}`;
}

/* ---------- 1 · Produktwettbewerb und Marktzutritt ---------- */

export function Ueberschneidung() {
  const id = useSpitzen();
  return (
    <Zeichnung hoehe={236} titel="Zwei Kreise, Produktwettbewerb und Marktzutritt, überschneiden sich. In der Schnittfläche steht eine verschlossene Tür: Ein Pfeil aus dem Bereich Marktzutritt endet vor ihr.">
      <defs><Spitze id={id('zu')} farbe={mitte} /></defs>
      <circle cx="125" cy="118" r="106" fill={nachfrage} fillOpacity=".13" stroke={nachfrage} strokeWidth="1.5" />
      <circle cx="235" cy="118" r="106" fill={mitte} fillOpacity=".11" stroke={mitte} strokeWidth="1.5" />
      <g fontSize="16" fontWeight="600" textAnchor="middle" fill="currentColor">
        <text x="76" y="113">Produkt-</text>
        <text x="76" y="133">wettbewerb</text>
        <text x="284" y="97">Marktzutritt</text>
      </g>
      <path d="M318 124H212" stroke={mitte} strokeWidth="2.5" markerEnd={`url(#${id('zu')})`} />
      <rect x="156" y="76" width="48" height="88" fill={papier} stroke="currentColor" strokeWidth="2.5" />
      <path d="M148 164H212M156 98L204 142M204 98L156 142" stroke="currentColor" strokeWidth="2.5" />
    </Zeichnung>
  );
}

export function Gabel() {
  return (
    <svg className="io-k9-gabel" viewBox="0 0 100 30" preserveAspectRatio="none" aria-hidden="true">
      <path d="M18 0C18 18 .3 10 .3 30M18 0C18 18 52 10 52 30" fill="none" stroke={nachfrage} strokeWidth="2" vectorEffect="non-scaling-stroke" />
    </svg>
  );
}

export function Preiskompass() {
  const id = useSpitzen();
  const richtungen = [
    ['n', nachfrage, 'M180 128V88'], ['k', kosten, 'M180 220V260'],
    ['w', wettbewerb, 'M134 174H50'], ['g', kunden, 'M226 174H310'],
  ];
  return (
    <Zeichnung hoehe={340} titel="Ein gestrichelter Ring steht für den Marketing-Mix. Darin liegt die Preispolitik, von der vier Richtungen ausgehen: kostenorientiert, nachfrageorientiert, wettbewerbsorientiert und kundenorientiert.">
      <defs>{richtungen.map(([name, farbe]) => <Spitze key={name} id={id(name)} farbe={farbe} />)}</defs>
      <circle cx="180" cy="174" r="156" fill="none" stroke={linie} strokeWidth="1.5" strokeDasharray="3 6" />
      <text x="180" y="23" className="io-k9-frei" fontSize="16" textAnchor="middle" fill="var(--color-text-secondary)">Marketing-Mix</text>
      <circle cx="180" cy="174" r="44" fill="currentColor" />
      <g fontSize="16" fontWeight="650" textAnchor="middle" fill={papier}>
        <text x="180" y="171">Preis-</text><text x="180" y="190">politik</text>
      </g>
      {richtungen.map(([name, farbe, d]) => <path key={name} d={d} stroke={farbe} strokeWidth="3" markerEnd={`url(#${id(name)})`} />)}
      <g fontSize="16" fontWeight="600" textAnchor="middle">
        <text x="180" y="76" fill={nachfrage}>nachfrageorientiert</text>
        <text x="180" y="284" fill={kosten}>kostenorientiert</text>
        <text x="84" y="142" fill={wettbewerb}>wettbewerbs-</text><text x="84" y="161" fill={wettbewerb}>orientiert</text>
        <text x="274" y="142" fill={kunden}>kunden-</text><text x="274" y="161" fill={kunden}>orientiert</text>
      </g>
    </Zeichnung>
  );
}

/* ---------- 2 · Kosten und Nachfrage an derselben Preisachse ---------- */

function Preisachse({ id }) {
  return (
    <>
      <path d="M24 292V14" stroke="currentColor" strokeWidth="2" markerEnd={`url(#${id('achse')})`} />
      <path d="M24 292H350" stroke="currentColor" strokeWidth="2" />
      <text x="36" y="22" fontSize="15" fill="var(--color-text-secondary)">Preis</text>
    </>
  );
}

export function PreisVolkswirtschaftlich() {
  const id = useSpitzen();
  return (
    <Zeichnung hoehe={318} titel="Volkswirtschaftliche Sicht im Preis-Mengen-Diagramm: Die Preis-Absatz-Funktion fällt von oben. Von unten begrenzen die Kurven der Grenzkosten GK und Durchschnittskosten DK; GK schneidet DK in deren Minimum.">
      <defs><Spitze id={id('achse')} farbe="currentColor" /></defs>
      <Preisachse id={id} />
      <path d="M24 46L330 262" stroke={nachfrage} strokeWidth="3.5" />
      <path d="M58 140C92 208 138 220 175 220C225 220 285 200 322 172" fill="none" stroke={kosten} strokeWidth="3.5" />
      <path d="M58 232C92 262 128 253 175 220C225 184 262 126 284 80" fill="none" stroke={kosten} strokeWidth="3.5" strokeDasharray="9 5" />
      <g fontSize="16" fontWeight="600">
        <text x="82" y="64" fill={nachfrage}>Preis-Absatz-Funktion</text>
        <text x="292" y="90" fill={kosten}>GK</text>
        <text x="326" y="166" fill={kosten}>DK</text>
      </g>
      <text x="350" y="312" fontSize="15" textAnchor="end" fill="var(--color-text-secondary)">Menge</text>
    </Zeichnung>
  );
}

export function PreisBetriebswirtschaftlich() {
  const id = useSpitzen();
  const tests = [[196, 60], [228, 166], [260, 88], [292, 136], [324, 112]];
  return (
    <Zeichnung hoehe={318} titel="Betriebswirtschaftliche Sicht an derselben Preisachse: Unten steht ein Block Selbstkosten, der Gewinnzuschlag liegt gestrichelt darüber und gehört nicht dazu. Rechts pendeln sich nacheinander getestete Preise auf einen Preis ein.">
      <defs><Spitze id={id('achse')} farbe="currentColor" /></defs>
      <Preisachse id={id} />
      <rect x="40" y="208" width="126" height="84" fill={kosten} fillOpacity=".2" stroke={kosten} strokeWidth="2.5" />
      <rect x="40" y="168" width="126" height="34" fill="none" stroke={linie} strokeWidth="1.5" strokeDasharray="4 4" />
      <text x="103" y="256" fontSize="16" fontWeight="600" textAnchor="middle" fill={kosten}>Selbstkosten</text>
      <text x="103" y="190" fontSize="14.5" textAnchor="middle" fill="var(--color-text-secondary)">Gewinnzuschlag</text>
      <polyline points={tests.map(p => p.join()).join(' ')} fill="none" stroke={nachfrage} strokeWidth="1.5" strokeDasharray="3 4" />
      {tests.map(([x, y], i) => (
        <circle key={x} cx={x} cy={y} r={i === tests.length - 1 ? 9 : 6} fill={i === tests.length - 1 ? nachfrage : papier} stroke={nachfrage} strokeWidth="2.5" />
      ))}
      <text x="262" y="38" fontSize="16" fontWeight="600" textAnchor="middle" fill={nachfrage}>Preise testen</text>
    </Zeichnung>
  );
}

/* ---------- 3 · Die Preis-Absatz-Funktion wandert durch die Phasen ---------- */

const lagen = [
  { name: 'Einführung', a: 0.5, m: 0.42, zeichen: ['steigt', 'steigt', 'fällt'] },
  { name: 'Wachstum', a: 0.95, m: 0.62, zeichen: ['steigt', 'steigt', 'fällt, dann steigt sie'] },
  { name: 'Reife', a: 0.8, m: 0.95, zeichen: ['sinkt', 'steigt', 'steigt'] },
  { name: 'Sättigung', a: 0.6, m: 0.75, zeichen: ['sinkt', 'geht zurück', 'steigt'] },
  { name: 'Rückgang', a: 0.4, m: 0.5, zeichen: ['sinkt', 'geht zurück', 'steigt'] },
];
const gerade = ({ a, m }) => `M12 ${94 - a * 84}L${(12 + a * m * 132).toFixed(1)} 94`;

export function Nachfragephasen() {
  return (
    <figure className="io-k9-phasen">
      <ol>
        {lagen.map((lage, i) => (
          <li key={lage.name}>
            <b>{lage.name}</b>
            <svg viewBox="0 0 120 100" aria-hidden="true">
              <path d="M12 4V94H118" fill="none" stroke="currentColor" strokeWidth="1.2" />
              {i > 0 && <path d={gerade(lagen[i - 1])} stroke={linie} strokeWidth="1.5" strokeDasharray="3 3" />}
              <path d={gerade(lage)} stroke={nachfrage} strokeWidth="3" />
              <circle cx="12" cy={94 - lage.a * 84} r="4" fill={nachfrage} />
            </svg>
            <span>
              {['a', '1/b', 'e'].map((groesse, j) => <span key={groesse} data-groesse={j}><i>{groesse}</i> {lage.zeichen[j]}</span>)}
            </span>
          </li>
        ))}
      </ol>
      <figcaption>Eigene Darstellung: So verschieben die Bänder a und 1/b die lineare Preis-Absatz-Funktion (Preis senkrecht, Menge waagerecht). Durchgezogen am Ende der Phase, gestrichelt am Ende der vorherigen. Schematisch, ohne Skala.</figcaption>
    </figure>
  );
}

export function PreisUndBedingungen() {
  const id = useSpitzen();
  return (
    <Zeichnung hoehe={186} titel="In Einführung und Wachstum sinkt die Preiskurve p, während die Bedingungen a und 1/b steigen.">
      <defs><Spitze id={id('b')} farbe={nachfrage} /><Spitze id={id('p')} farbe={kosten} /></defs>
      <path d="M14 152H346M180 20V152" stroke={linie} strokeWidth="1.5" />
      <path d="M22 134C120 122 220 76 322 34" fill="none" stroke={nachfrage} strokeWidth="3.5" markerEnd={`url(#${id('b')})`} />
      <path d="M22 44C120 48 220 70 322 112" fill="none" stroke={kosten} strokeWidth="3.5" strokeDasharray="2 7" strokeLinecap="round" markerEnd={`url(#${id('p')})`} />
      <g fontSize="17" fontWeight="650">
        <text x="28" y="120" fill={nachfrage}>a, 1/b</text>
        <text x="28" y="33" fill={kosten}>p</text>
      </g>
      <g fontSize="15" textAnchor="middle" fill="var(--color-text-secondary)"><text x="97" y="174">Einführung</text><text x="263" y="174">Wachstum</text></g>
    </Zeichnung>
  );
}

/* ---------- 4 · Zwei Blickrichtungen, eine Preisachse ---------- */

export function BlickKonkurrenz() {
  const id = useSpitzen();
  const stufen = [[104, 58], [250, 90], [104, 122], [250, 154], [104, 186], [250, 218]];
  return (
    <Zeichnung hoehe={322} titel="Zwei Anbieter unterbieten einander abwechselnd. Die Preise sinken Stufe um Stufe bis kurz vor die Grenzkosten.">
      <defs><Spitze id={id('w')} farbe={wettbewerb} /></defs>
      <path className="io-k9-solo" d="M359 292V10" stroke="currentColor" strokeWidth="2" />
      <g fontSize="16" fontWeight="600" textAnchor="middle" fill={wettbewerb}><text x="104" y="32">Anbieter 1</text><text x="250" y="32">Anbieter 2</text></g>
      {stufen.map(([x, y], i) => {
        const naechste = stufen[i + 1];
        const nachRechts = x < 180;
        return (
          <g key={y} stroke={wettbewerb}>
            <path d={`M${x - 34} ${y}H${x + 34}`} strokeWidth="6" strokeOpacity={0.35 + i * 0.13} />
            {naechste && <path d={`M${nachRechts ? x + 40 : x - 40} ${y + 2}L${nachRechts ? naechste[0] - 42 : naechste[0] + 42} ${naechste[1] - 2}`} strokeWidth="1.8" markerEnd={`url(#${id('w')})`} />}
          </g>
        );
      })}
      <path d="M20 246H359" stroke={kosten} strokeWidth="3" />
      <text x="20" y="268" fontSize="16" fontWeight="600" fill={kosten}>Grenzkosten</text>
    </Zeichnung>
  );
}

export function BlickKunden() {
  return (
    <Zeichnung hoehe={322} titel="Drei Kundengruppen mit unterschiedlich hohem Reservationspreis. Der Preis kann je Gruppe unterschiedlich hoch angesetzt werden.">
      <path d="M1 292V10M1 292H350" stroke="currentColor" strokeWidth="2" />
      <text x="12" y="22" fontSize="15" fill="var(--color-text-secondary)">Preis</text>
      <text x="40" y="60" fontSize="16" fontWeight="600" fill={kunden}>Reservationspreis</text>
      {[[40, 74], [140, 134], [240, 200]].map(([x, y], i) => (
        <g key={x}>
          <rect x={x} y={y} width="84" height={291 - y} fill={kunden} fillOpacity={0.26 - i * 0.07} />
          <path d={`M${x} ${y}H${x + 84}`} stroke={kunden} strokeWidth="6" />
          {Array.from({ length: i + 2 }, (_, n) => {
            const px = x + 42 + (n - (i + 1) / 2) * 19;
            return <g key={n} fill={kunden}><circle cx={px} cy="262" r="5" /><path d={`M${px - 7} 285v-8a7 7 0 0 1 14 0v8Z`} /></g>;
          })}
          <text x={x + 42} y="313" fontSize="15" textAnchor="middle" fill="currentColor">Gruppe {i + 1}</text>
        </g>
      ))}
    </Zeichnung>
  );
}

/* ---------- 5 · Vertikal und horizontal als echte Achsen ---------- */

function Auto({ y, laenge, name }) {
  return (
    <g>
      <g transform={`translate(74 ${y})`} fill={nachfrage}>
        <path d={`M0 0V-12Q1 -17 9 -18L20 -30H${laenge - 28}L${laenge - 12} -18Q${laenge} -16 ${laenge} -9V0Z`} />
        <path d={`M17 -18L24 -26H${laenge / 2 - 3}V-18ZM${laenge / 2 + 1} -18V-26H${laenge - 30}L${laenge - 20} -18Z`} fill={papier} />
        {[17, laenge - 17].map(x => <circle key={x} cx={x} cy="0" r="7.5" fill={nachfrage} stroke={papier} strokeWidth="2.5" />)}
      </g>
      <text x={84 + laenge} y={y - 4} fontSize="16" fontWeight="600" fill="currentColor">{name}</text>
    </g>
  );
}

function Baer({ x, farbe, name }) {
  return (
    <g>
      <g transform={`translate(${x} 272)`} fill={farbe}>
        <circle cx="-9" cy="-53" r="5" /><circle cx="9" cy="-53" r="5" /><circle cy="-44" r="12" />
        <ellipse cy="-19" rx="14" ry="17" />
        <ellipse cx="-14" cy="-25" rx="6" ry="5" /><ellipse cx="14" cy="-25" rx="6" ry="5" />
        <ellipse cx="-9" cy="-5" rx="8" ry="5" /><ellipse cx="9" cy="-5" rx="8" ry="5" />
      </g>
      <text x={x} y="300" fontSize="16" fontWeight="600" textAnchor="middle" fill="currentColor">{name}</text>
    </g>
  );
}

export function Differenzierungsachsen() {
  const id = useSpitzen();
  return (
    <Zeichnung hoehe={336} titel="Achsenkreuz der Differenzierung. Senkrecht steigt die Qualität: 3er und 5er BMW stehen übereinander. Waagerecht ändert sich nur das Design: Gummibärchen in Rot, Grün und Blau stehen auf gleicher Höhe nebeneinander.">
      <defs><Spitze id={id('v')} farbe={nachfrage} /><Spitze id={id('h')} farbe={wettbewerb} /></defs>
      <g className="io-k9-vertikal">
        <path d="M50 277V28" stroke={nachfrage} strokeWidth="3.5" markerEnd={`url(#${id('v')})`} />
        <text x="50" y="16" fontSize="17" fontWeight="650" textAnchor="middle" fill={nachfrage}>Qualität</text>
        <Auto y={196} laenge={84} name="3er" />
        <Auto y={120} laenge={104} name="5er" />
        <text x="76" y="64" fontSize="16" fontWeight="600" fill="currentColor">etc.</text>
        <path d="M43 196H57M43 120H57" stroke={nachfrage} strokeWidth="3" />
      </g>
      <g className="io-k9-horizontal">
        <path d="M50 277H346" stroke={wettbewerb} strokeWidth="3.5" markerEnd={`url(#${id('h')})`} />
        <text x="350" y="328" fontSize="17" fontWeight="650" textAnchor="end" fill={wettbewerb}>Design</text>
        <Baer x={206} farbe="var(--color-error)" name="rot" />
        <Baer x={260} farbe="var(--color-success)" name="grün" />
        <Baer x={314} farbe="var(--color-accent)" name="blau" />
      </g>
    </Zeichnung>
  );
}

const gruende = [
  'Marktbeschränkungen und damit verbundene Kosten',
  'Substituierbarkeit der Produkte im Oligopol',
  'Relevanz von Verkaufsstandorten',
  'Relevanz von Produktvielfalt',
  'Charakteristika der bereits bestehenden Anbieter',
  'Eigene Grenzkosten (→ Produktionskosten)',
];

export function Zutrittsgruende() {
  return (
    <figure className="io-k9-zutritt">
      <table>
        <caption>Bestimmungsgründe des Marktzutritts · Folie 233, Reihenfolge der Quelle</caption>
        <thead className="sr-only"><tr><th scope="col">Nummer</th><th scope="col">Bestimmungsgrund</th></tr></thead>
        <tbody>{gruende.map((grund, i) => <tr key={grund}><td>{i + 1}</td><td>{grund}</td></tr>)}</tbody>
      </table>
      <svg className="io-k9-buendel" viewBox="0 0 100 60" preserveAspectRatio="none" aria-hidden="true">
        {gruende.map((grund, i) => <path key={grund} d={`M0 ${5 + i * 10}C55 ${5 + i * 10} 45 30 100 30`} fill="none" stroke={mitte} strokeWidth="2" vectorEffect="non-scaling-stroke" />)}
      </svg>
      <Zeichnung breite={220} hoehe={230} className="io-k9-tor" titel="Alle sechs Gründe laufen auf eine halb geöffnete Tür zum Markt zu.">
        <path d="M66 204V22H172V204" fill={mitte} fillOpacity=".12" stroke="currentColor" strokeWidth="3" />
        <path d="M66 22L122 44V222L66 204Z" fill={papier} stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
        <circle cx="110" cy="134" r="4.5" fill={mitte} />
        <path d="M30 204H66M172 204H206" stroke="currentColor" strokeWidth="3" />
        <text x="147" y="118" fontSize="17" fontWeight="650" textAnchor="middle" fill={mitte}>Markt</text>
      </Zeichnung>
    </figure>
  );
}

/* ---------- 6 · Plattform zwischen zwei Gruppen ---------- */

export function MarktBegriff() {
  const id = useSpitzen();
  const feld = (x, breite, text, farbe) => (
    <g>
      <rect x={x} y="152" width={breite} height="40" rx="20" fill={farbe} fillOpacity=".14" stroke={farbe} strokeWidth="2" />
      <text x={x + breite / 2} y="178" fontSize="16" fontWeight="600" textAnchor="middle" fill="currentColor">{text}</text>
    </g>
  );
  return (
    <Zeichnung hoehe={258} titel="Oben jeder Markt: Angebot und Nachfrage, durch eine Linie verbunden. Unten ein zweiseitiger Markt: Zwei Gruppen agieren über einen Intermediär, und zwei Bögen zeigen, dass der Nutzen jeder Gruppe von der anderen abhängt.">
      <defs><Spitze id={id('a')} farbe={nachfrage} /><Spitze id={id('b')} farbe={kunden} /></defs>
      <g fontSize="16" fill="var(--color-text-secondary)"><text x="8" y="36">Angebot</text><text x="352" y="36" textAnchor="end">Nachfrage</text></g>
      <path d="M82 31H266" stroke={linie} strokeWidth="2.5" />
      <path d="M8 58H352" stroke={linie} strokeWidth="1" />
      <path d="M94 172H122M238 172H266" stroke={mitte} strokeWidth="2.5" />
      {feld(6, 88, 'Gruppe 1', nachfrage)}
      {feld(122, 116, 'Intermediär', mitte)}
      {feld(266, 88, 'Gruppe 2', kunden)}
      <path d="M50 146C100 92 260 92 308 144" fill="none" stroke={nachfrage} strokeWidth="2.5" markerEnd={`url(#${id('a')})`} />
      <path d="M310 198C260 248 100 248 52 200" fill="none" stroke={kunden} strokeWidth="2.5" markerEnd={`url(#${id('b')})`} />
      <text x="180" y="90" fontSize="16" textAnchor="middle" fill="currentColor">gegenseitige Nutzenabhängigkeit</text>
    </Zeichnung>
  );
}

const plattformen = [
  { name: 'Einkaufszentrum', vermittler: 'Betreiber des Einkaufszentrums', gruppen: ['Angebot', 'Nachfrage'], zusatz: 'im Zentrum (Folie nennt die Gruppen nicht einzeln)' },
  { name: 'Zeitung', vermittler: 'Die Zeitung', gruppen: ['Leser', 'Anzeigenkunden'] },
  { name: 'Kreditkarten', vermittler: 'Kreditkartenunternehmen', gruppen: ['Händler', 'Kunden'], zusatz: 'wird näher betrachtet' },
];

export function Plattformbeispiele() {
  return (
    <figure className="io-k9-plattformen">
      <figcaption>Beispiele aus Folie 234 · Plattform, Intermediär und zusammengebrachte Gruppen</figcaption>
      <ul>
        {plattformen.map(p => (
          <li key={p.name}>
            <b>{p.name}</b>
            <div>
              <span className="io-k9-vermittler"><span className="sr-only">Intermediär: </span>{p.vermittler}</span>
              <span className="io-k9-seite-a"><span className="sr-only">Gruppen: </span>{p.gruppen[0]}</span>
              <span className="sr-only"> und </span>
              <span className="io-k9-seite-b">{p.gruppen[1]}</span>
              {p.zusatz && <small>{p.zusatz}</small>}
            </div>
          </li>
        ))}
      </ul>
    </figure>
  );
}

function Punkte({ orte, farbe, r = 7 }) {
  return orte.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill={farbe} />);
}

export function WirkungEigene() {
  const id = useSpitzen();
  return (
    <Zeichnung breite={240} hoehe={110} titel="Der Wirkungspfeil verlässt die Gruppe und kehrt zu ihr zurück.">
      <defs><Spitze id={id('a')} farbe={nachfrage} /></defs>
      <circle cx="66" cy="55" r="44" fill={nachfrage} fillOpacity=".12" stroke={nachfrage} strokeWidth="2" />
      <Punkte orte={[[50, 40], [82, 38], [66, 58], [46, 74], [84, 76]]} farbe={nachfrage} />
      <path d="M106 32C210 -4 210 114 110 80" fill="none" stroke={nachfrage} strokeWidth="3" markerEnd={`url(#${id('a')})`} />
    </Zeichnung>
  );
}

export function WirkungAndere() {
  const id = useSpitzen();
  return (
    <Zeichnung breite={240} hoehe={110} titel="Der Wirkungspfeil führt jeweils von einer Gruppe zur anderen.">
      <defs><Spitze id={id('a')} farbe={nachfrage} /><Spitze id={id('b')} farbe={kunden} /></defs>
      <circle cx="48" cy="55" r="42" fill={nachfrage} fillOpacity=".12" stroke={nachfrage} strokeWidth="2" />
      <circle cx="192" cy="55" r="42" fill={kunden} fillOpacity=".12" stroke={kunden} strokeWidth="2" />
      <Punkte orte={[[34, 42], [62, 40], [48, 66]]} farbe={nachfrage} />
      <Punkte orte={[[178, 42], [206, 40], [192, 66]]} farbe={kunden} />
      <path d="M94 42H146" stroke={nachfrage} strokeWidth="3" markerEnd={`url(#${id('a')})`} />
      <path d="M146 68H94" stroke={kunden} strokeWidth="3" markerEnd={`url(#${id('b')})`} />
    </Zeichnung>
  );
}

/* ---------- 7 · Netzwerkeffekte ---------- */

export function DirektesNetz() {
  const alte = [[60, 70], [140, 34], [214, 82], [196, 176], [108, 206], [42, 150]];
  return (
    <Zeichnung hoehe={250} titel="Ein Netzwerk aus sechs verbundenen Mitgliedern. Ein neues Mitglied tritt bei und ist mit jedem bisherigen Mitglied verbunden.">
      {alte.flatMap(([x, y], i) => alte.slice(i + 1).map(([a, b]) => <path key={`${x}-${a}`} d={`M${x} ${y}L${a} ${b}`} stroke={linie} strokeWidth="1.2" />))}
      {alte.map(([x, y]) => <path key={x} d={`M310 126L${x} ${y}`} stroke={nachfrage} strokeWidth="2.5" />)}
      <Punkte orte={alte} farbe={nachfrage} r={13} />
      <circle cx="310" cy="126" r="19" fill={papier} stroke={nachfrage} strokeWidth="4" />
      <path d="M302 126H318M310 118V134" stroke={nachfrage} strokeWidth="3.5" />
      <text x="310" y="170" fontSize="16" fontWeight="600" textAnchor="middle" fill="currentColor">neu</text>
    </Zeichnung>
  );
}

export function IndirektesNetz() {
  const id = useSpitzen();
  return (
    <Zeichnung hoehe={250} titel="Zwei Netzwerke, Entwickler und Anwender. Mehr Entwickler bringen den Anwendern bessere Versorgung, mehr Anwender den Entwicklern lukrativere Geschäfte.">
      <defs><Spitze id={id('a')} farbe={nachfrage} /><Spitze id={id('b')} farbe={kunden} /></defs>
      <circle cx="68" cy="125" r="60" fill={nachfrage} fillOpacity=".12" stroke={nachfrage} strokeWidth="2" />
      <circle cx="292" cy="125" r="60" fill={kunden} fillOpacity=".12" stroke={kunden} strokeWidth="2" />
      <Punkte orte={[[46, 94], [68, 84], [90, 94], [46, 156], [68, 166], [90, 156]]} farbe={nachfrage} />
      <Punkte orte={[[270, 94], [292, 84], [314, 94], [270, 156], [292, 166], [314, 156]]} farbe={kunden} />
      <g fontSize="16" fontWeight="650" textAnchor="middle" fill="currentColor"><text x="68" y="131">Entwickler</text><text x="292" y="131">Anwender</text></g>
      <path d="M84 60C130 26 230 26 274 58" fill="none" stroke={nachfrage} strokeWidth="3" markerEnd={`url(#${id('a')})`} />
      <path d="M276 190C230 224 130 224 86 192" fill="none" stroke={kunden} strokeWidth="3" markerEnd={`url(#${id('b')})`} />
      <g fontSize="16" textAnchor="middle" fill="currentColor"><text x="180" y="20">bessere Versorgung</text><text x="180" y="242">lukrativere Geschäfte</text></g>
    </Zeichnung>
  );
}

export function ExternerEffekt() {
  const id = useSpitzen();
  return (
    <Zeichnung hoehe={150} titel="Ein neues Mitglied tritt bei. Seine Wirkung auf die anderen Teilnehmer ist gestrichelt gezeichnet, denn es berücksichtigt sie nicht.">
      <defs><Spitze id={id('e')} farbe={wettbewerb} /></defs>
      <circle cx="42" cy="76" r="19" fill={papier} stroke={wettbewerb} strokeWidth="4" />
      <path d="M34 76H50M42 68V84" stroke={wettbewerb} strokeWidth="3.5" />
      <text x="42" y="118" fontSize="16" fontWeight="600" textAnchor="middle" fill="currentColor">neu</text>
      {[30, 76, 122].map(y => (
        <g key={y}>
          <path d={`M68 76C160 76 200 ${y} 296 ${y}`} fill="none" stroke={wettbewerb} strokeWidth="2.5" strokeDasharray="6 6" markerEnd={`url(#${id('e')})`} />
          <circle cx="320" cy={y} r="13" fill={wettbewerb} />
        </g>
      ))}
      <text x="176" y="24" fontSize="16" textAnchor="middle" fill="currentColor">nicht berücksichtigt</text>
    </Zeichnung>
  );
}

const raster = [[-22, -22], [0, -22], [22, -22], [-22, 0], [0, 0], [22, 0], [-22, 22], [0, 22], [22, 22]];

export function GruppenWandel({ art }) {
  const id = useSpitzen();
  const anzahl = art === 'anzahl';
  return (
    <Zeichnung breite={270} hoehe={116} titel={anzahl ? 'Eine Gruppe wächst von drei auf neun gleichartige Mitglieder.' : 'Eine Gruppe behält neun Mitglieder, aber vier davon sind nun andersartig.'}>
      <defs><Spitze id={id('w')} farbe="currentColor" /></defs>
      {[58, 212].map((x, nachher) => (
        <g key={x}>
          <circle cx={x} cy="58" r="50" fill="none" stroke={linie} strokeWidth="1.5" />
          {raster.map(([dx, dy], i) => {
            if (anzahl && !nachher && i % 4 !== 0) return null;
            const anders = !anzahl && nachher && i % 2 === 1;
            return anders
              ? <rect key={i} x={x + dx - 7} y={58 + dy - 7} width="14" height="14" fill={mitte} />
              : <circle key={i} cx={x + dx} cy={58 + dy} r="7" fill={nachfrage} />;
          })}
        </g>
      ))}
      <path d="M116 58H152" stroke="currentColor" strokeWidth="2.5" markerEnd={`url(#${id('w')})`} />
    </Zeichnung>
  );
}

export function Kette({ glieder }) {
  return (
    <span className="io-k9-kette">
      {glieder.map((glied, i) => <span key={glied} style={{ '--stufe': i }}>{i > 0 && '– '}{glied}{i < glieder.length - 1 && ' '}</span>)}
    </span>
  );
}
