import { useId } from 'react';
import { Fig, Lines, Net } from './kit.jsx';
import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';

const C = 'v2-qm1-';

/* ---------------------------------------------------------- 5.1 Strategien */
const LANES = [
  ['Qualität definieren', [['Kundenanforderungen umsetzen', 'QFD', 1], ['Wettbewerbsvergleich', 'Benchmarking', 1], ['Fehlermöglichkeiten planerisch vermeiden', 'FMEA, Prototypen', 1], ['Risikobewertung', 'Systemaudits']]],
  ['Qualität erzeugen', [['Optimale Prozessführung', 'Taguchi', 1], ['Sichere Prozesse', 'Design of Experiments'], ['Montagefehler vermeiden', 'Poka Yoke', 1], ['Fehlerwiederholung', 'Problem an der Wurzel abstellen']]],
  ['Qualität kontrollieren', [['gut – schlecht sortieren', 'Inspektion'], ['Ergebnis- u. Vertrauensprüfung', 'Produktaudits'], ['Konformität / Vorschriften überprüfen', 'Systemaudits'], ['', 'Balanced Scorecard', 1]]],
  ['Fehler erkennen · Ursachenanalyse', [['Kundenproblem erkennen', 'Kundenbefragung'], ['Komplexe Ursachen ermitteln', 'Fehlerbaum'], ['Ausfallverhalten ermitteln', 'Weibull-Verteilung'], ['Funktionsfehler', 'Design of Experiments'], ['Kritische Fehler', 'Design/Prozess-FMEA', 1]]],
];

export function StrategieBahnen() {
  return (
    <>
    <Fig title="Qualität definieren und erzeugen" source="PDF 238 / Folie 271 · Benes, Groh 2011">
      <div className="v2-qm1-product">
        <span><b>Definieren</b>QFD · Benchmarking · usw.</span>
        <span><b>Erzeugen</b>Taguchi · Poka Yoke · usw.</span>
        <strong>Qualität des Produkts</strong>
      </div>
    </Fig>
    <Fig title="Strategien und Werkzeuge · PDF 239 / Folie 272" note="Unterstrichen: Techniken, die dieses Kapitel ausführt. Jede Bahn wird von oben nach unten durchlaufen.">
      <div className={`${C}lanes`}>
        {LANES.map(([head, steps]) => (
          <div key={head} className={`${C}lane`}>
            <h5>{head}</h5>
            <ol>{steps.map(([task, tool, here]) => <li key={task + tool}>{task && <span>{task}</span>}<b data-here={here || undefined}>{tool}</b></li>)}</ol>
          </div>
        ))}
      </div>
    </Fig>
    </>
  );
}

export function StrategieZusammenlauf() {
  return (
    <Net
      title="Wohin die vier Bahnen führen: von der Einzeltechnik zum höheren Qualitätsniveau"
      source="PDF 239 / Folie 272 · Fortsetzung derselben Abbildung"
      h={590}
      nodes={[
        { id: 'a', x: 0, y: 0, w: 200, h: 58, k: 'tag', t: 'Systemaudits', s: 'Ende „definieren“' },
        { id: 'b', x: 220, y: 0, w: 230, h: 58, k: 'tag', t: 'Problem an der Wurzel abstellen', s: 'Ende „erzeugen“' },
        { id: 'c', x: 470, y: 0, w: 200, h: 58, k: 'tag', t: 'Balanced Scorecard', s: 'Ende „kontrollieren“' },
        { id: 'd', x: 780, y: 0, w: 220, h: 58, k: 'tag', t: 'Design/Prozess-FMEA', s: 'Ende „Ursachenanalyse“' },
        { id: 'q', x: 90, y: 118, w: 490, h: 62, k: 'solid', t: 'Qualitätszirkel', s: 'Qualitätsverbesserung in jeder Phase' },
        { id: 'j', x: 235, y: 222, w: 200, h: 44, t: 'Conjoint-Analyse' },
        { id: 'm', x: 0, y: 312, w: 440, h: 112, k: 'open', t: '7 Managementwerkzeuge', s: 'Analyse in Produktentwicklung und -konzeption: Affinitätsdiagramm · Baumdiagramm · Matrixdiagramm · Netzplan · Relationsdiagramm · Entscheidungsbaum · Matrix-Datenanalyse' },
        { id: 'f', x: 790, y: 222, w: 200, h: 44, t: 'Mitarbeiterbefragung' },
        { id: 'k', x: 465, y: 340, w: 95, h: 56, t: 'KVP', s: 'Ständige Verbesserung' },
        { id: 'n', x: 590, y: 312, w: 410, h: 112, k: 'open', t: '7 Analysewerkzeuge', s: 'Qualitätssicherung durch Untersuchung numerischer Werte: Datensammlung · Paretodiagramm · Korrelationsdiagramm · Relationsdiagramm · Histogramm · Ursache-Wirkungsdiagramm · Regelkarte' },
        { id: 'z', x: 300, y: 520, w: 400, h: 56, k: 'goal', t: 'Steigerung des Qualitätsniveaus' },
      ]}
      edges={[
        { a: 'a', b: 'q', p: [[100, 58], [100, 118]] }, { a: 'b', b: 'q', p: [[335, 58], [335, 118]] }, { a: 'c', b: 'q', p: [[540, 58], [540, 118]] },
        { a: 'q', b: 'j' }, { a: 'j', b: 'm', p: [[335, 266], [335, 312]] }, { a: 'j', b: 'f' }, { a: 'd', b: 'f' },
        { a: 'm', b: 'k' }, { a: 'k', b: 'n' }, { a: 'c', b: 'n', p: [[640, 58], [640, 312]] }, { a: 'f', b: 'n', p: [[850, 266], [850, 312]] },
        { a: 'm', b: 'z', p: [[220, 424], [220, 470], [400, 470], [400, 520]] }, { a: 'n', b: 'z', p: [[720, 424], [720, 470], [600, 470], [600, 520]] },
        { a: 'f', b: 'z', p: [[990, 244], [998, 244], [998, 300], [998, 436], [960, 436], [960, 548], [700, 548]], soft: true },
      ]}
    />
  );
}

/* ---------------------------------------------------------------- 5.2 FMEA */
export function FmeaTrichter() {
  const ins = [['Fehlermöglichkeit', ''], ['7 M', 'Umgebungseinfluss · Material · Mitarbeiter · usw.'], ['Wahrscheinlichkeit des Auftretens', ''], ['Wahrscheinlichkeit der Entdeckung', ''], ['mögliche Auswirkung', '']];
  return (
    <Net
      title="Erkennen von Fehlerpotenzialen · PDF 240 / Folie 273"
      h={300}
      nodes={[
        ...ins.map(([t, s], i) => ({ id: `i${i}`, x: 0, y: i * 60, w: 300, h: 50, k: 'tag', t, s })),
        { id: 'm', x: 385, y: 85, w: 175, h: 120, k: 'solid', t: 'FMEA', s: 'Produkt · Prozess · System' },
        { id: 'r', x: 620, y: 105, w: 170, h: 80, k: 'open', t: 'Fehlerrisiko?', s: 'RPZ = B · A · E' },
        { id: 'z', x: 850, y: 105, w: 150, h: 80, k: 'goal', t: 'Beseitigen des Risikos' },
      ]}
      edges={[...ins.map((_, i) => ({ a: `i${i}`, b: 'm', p: [[300, i * 60 + 25], [342, i * 60 + 25], [342, 145], [385, 145]] })), { a: 'm', b: 'r' }, { a: 'r', b: 'z' }]}
    />
  );
}

const SKALEN = [
  ['B', 'Bedeutung der Fehler für den Kunden', 'PDF 242 / Folie 275', [
    [1, 1, '', 'Unwahrscheinlich, dass der Fehler wahrnehmbare Auswirkungen auf die Funktion des Produktes hat und vom Kunden entdeckt wird.'],
    [2, 3, '', 'Unbedeutender Fehler; Kunde nur geringfügig belästigt, geringe Beeinträchtigung der Funktion.'],
    [4, 6, '', 'Mittelschwerer Fehler; löst bei einigen Kunden Unzufriedenheit aus, Beeinträchtigung der Funktion wird festgestellt.'],
    [7, 8, '', 'Schwerer Fehler, der den Kunden verärgert; Sicherheitsaspekte oder gesetzliche Bestimmungen nicht betroffen.'],
    [9, 10, '', 'Äußerst schwerwiegender Fehler; Kunde stark verärgert und/oder möglicherweise Sicherheitsaspekte sowie gesetzliche Vorschriften betroffen.'],
  ]],
  ['A', 'Wahrscheinlichkeit des Auftretens', 'PDF 243 / Folie 276', [
    [1, 1, 'Häufigkeit 0', 'Unwahrscheinlich: ähnliche Konstruktionen bisher ohne Fehler.'],
    [2, 3, '2: 1/20000 · 3: 1/10000', 'Sehr gering: Konstruktion entspricht generell früheren Entwürfen, für die relativ geringe Fehlerzahlen gemeldet wurden.'],
    [4, 6, '4: 1/2000 · 5: 1/1000 · 6: 1/200', 'Gering: Konstruktion entspricht generell früheren Entwürfen mit gelegentlichen, aber nicht in größerem Maße auftretenden Fehlern.'],
    [7, 8, '7: 1/100 · 8: 1/20', 'Mäßig: Konstruktion entspricht größtenteils früheren, fehlerträchtigen Entwürfen, die immer wieder Schwierigkeiten verursachten.'],
    [9, 10, '9: 1/10 · 10: 1/2', 'Hoch: nahezu sicher, dass Fehler in größerem Umfang auftreten.'],
  ]],
  ['E', 'Wahrscheinlichkeit der Entdeckung vor Auslieferung', 'PDF 244 / Folie 277', [
    [1, 1, '> 99,99 %', 'Hoch: funktioneller Fehler, der bei nachfolgenden Arbeitsgängen entdeckt wird.'],
    [2, 5, '> 99,70 %', 'Mäßig: offensichtlicher Fehler, einfaches Merkmal.'],
    [6, 8, '≥ 98 %', 'Gering: leicht zu entdeckendes Fehlermerkmal.'],
    [9, 9, '≥ 90 %', 'Sehr gering: nicht leicht zu entdeckendes Fehlermerkmal.'],
    [10, 10, '< 90 %', 'Unwahrscheinlich: Merkmal wird nicht bzw. kann nicht geprüft werden.'],
  ]],
];

export function BewertungsLineal() {
  return (
    <Fig title="Ein Lineal, drei Lesarten: B, A und E auf derselben Punkteskala" note="Die Feldhöhe folgt der Punktespanne. Bei B und A wächst nach unten das Problem selbst; bei E sinkt nach unten die Wahrscheinlichkeit, es vor der Auslieferung zu finden.">
      <div className={`${C}ruler`}>
        {Array.from({ length: 10 }, (_, i) => <span key={i} className={`${C}ruler__n`} aria-hidden="true" style={{ gridRow: i + 2 }}>{i + 1}</span>)}
        {SKALEN.map(([k, name, src, steps], c) => [
          <div key={k} className={`${C}ruler__head`} style={{ gridColumn: c + 2, gridRow: 1 }}><b>{k}</b><span>{name}<small>{src}</small></span></div>,
          ...steps.map(([a, b, freq, text]) => (
            <div key={k + a} className={`${C}ruler__cell`} style={{ gridColumn: c + 2, gridRow: `${a + 1} / ${b + 2}`, '--heat': b }}>
              <b>{a === b ? a : `${a} bis ${b}`}{freq && <em>{freq}</em>}</b>
              <p>{text}</p>
            </div>
          )),
        ])}
      </div>
    </Fig>
  );
}

export function RpzSkala() {
  const pos = v => 30 + (Math.log10(v) / 3) * 640;
  return (
    <Fig note="Eigene Darstellung der Quellangaben; Abstände logarithmisch.">
      <svg className={`${C}svg`} viewBox="0 0 700 118" role="img" aria-label="RPZ-Skala von 1, kein Risiko, bis 1000, sehr hohes Risiko; Maßnahmenbereich zwischen 100 und 150">
        <rect x={pos(100)} y="34" width={pos(150) - pos(100)} height="40" className={`${C}f-warn`} />
        <line x1="30" x2="670" y1="54" y2="54" className={`${C}s-ink`} />
        {[1, 10, 100, 1000].map(v => <g key={v}><line x1={pos(v)} x2={pos(v)} y1="44" y2="64" className={`${C}s-ink`} /><text x={pos(v)} y="92" textAnchor={v === 1 ? 'start' : v === 1000 ? 'end' : 'middle'} dx={v === 1 ? -6 : v === 1000 ? 6 : 0} className={`${C}t-num`}>{v}</text></g>)}
        <text x="24" y="112">kein Risiko</text><text x="676" y="112" textAnchor="end">sehr hohes Risiko</text>
        <text x={(pos(100) + pos(150)) / 2} y="22" textAnchor="middle" className={`${C}t-strong`}>100 bis 150: Maßnahmen einleiten</text>
      </svg>
    </Fig>
  );
}

/* -------------------------------------------------- 5.3 Arten und Beispiel */
export function FmeaArten() {
  const rows = [['Betrachtetes Objekt', ['Übergeordnetes Produkt/System, z. B. Fahrzeug', 'Einzelnes Bauteil, z. B. Achse', 'Schritte der Produktion, z. B. Schleifen']], ['Grundlagen', ['Produktkonzepte', 'Konstruktionsunterlagen', 'Produktionspläne']], ['Zeitpunkt der Erstellung', ['Nach Fertigstellung der Produktkonzepte', 'Nach Fertigstellung der Konstruktionsunterlagen', 'Nach Fertigstellung des Produktionsplans']], ['Durchführungsverantwortung', ['Entwicklung', 'Konstruktion', 'Produktionsplanung']]];
  const names = ['System-FMEA', 'Konstruktions-FMEA', 'Prozess-FMEA'];
  const art = [
    <g key="0"><path d="M12 66H24M76 66H124M176 66H190V48L160 42L134 20H76L52 42L16 48Q10 54 12 66" /><circle cx="50" cy="68" r="15" /><circle cx="150" cy="68" r="15" /><path d="M84 28L68 42H100V28ZM108 28V42H140L128 28Z" /></g>,
    <g key="1"><rect x="14" y="26" width="18" height="50" rx="4" /><rect x="168" y="26" width="18" height="50" rx="4" /><path d="M32 46H60V41H140V46H168M32 56H60V61H140V56H168" /><path d="M4 51H196" strokeDasharray="12 3 2 3" /></g>,
    <g key="2"><circle cx="70" cy="42" r="32" /><circle cx="70" cy="42" r="7" /><rect x="20" y="76" width="160" height="12" /><path d="M96 14A38 38 0 0 1 108 40M108 40L101 33M108 40L114 32M112 72L128 64M116 74L136 70M120 62L128 52" /></g>,
  ];
  return (
    <Fig title="Drei grundsätzliche FMEA-Typen · PDF 245 / Folie 278" note="Zeichnungen der drei Beispielobjekte: eigene Darstellung.">
      <div className={`${C}types`}>
        {names.map((n, i) => (
          <section key={n}>
            <svg viewBox="0 0 200 96" aria-hidden="true">{art[i]}</svg>
            <h5>{n}</h5>
            <dl>{rows.map(([label, v]) => <div key={label}><dt>{label}</dt><dd>{v[i]}</dd></div>)}</dl>
          </section>
        ))}
      </div>
    </Fig>
  );
}

function Schnitt({ after }) {
  const web = after ? 14 : 46;
  const x = 150 - web / 2;
  const top = after ? 'M20 46H280' : 'M20 46H112Q150 72 188 46H280';
  return (
    <svg viewBox="0 0 300 150" className={`${C}svg`} role="img" aria-label={after ? 'Schnitt nach der Änderung: schlanke Rippe, ebene Oberfläche' : 'Schnitt vor der Änderung: dicke Rippe, Einfallstelle in der Oberfläche'}>
      <path d={`${top}V74H${x + web}V122H${x}V74H20Z`} className={`${C}cut`} />
      {!after && <path d="M112 38Q150 58 188 38" className={`${C}s-warn`} strokeDasharray="4 3" />}
      <text x="150" y="24" textAnchor="middle" className={`${C}t-strong`}>{after ? 'Oberfläche ohne Einfallstelle' : 'Einfallstelle'}</text>
      <path d={`M${x} 134V142M${x + web} 134V142M${x} 138H${x + web}`} className={`${C}s-ink`} />
      <Lines x="230" y="102" textAnchor="middle" text={after ? 'Wandstärke\ngeändert' : 'Wand zu dick'} />
    </svg>
  );
}

function Ziffern({ a, b, e, rpz }) {
  return <p className={`${C}digits`}><span><small>B</small>{b}</span><i>·</i><span data-hot="">{a}<small>A</small></span><i>·</i><span><small>E</small>{e}</span><i>=</i><b>{rpz}</b></p>;
}

export function FmeaUrsachenkette() {
  return (
    <Fig title="Einfallstelle einer Pkw-Stoßstange: Die Maßnahme trifft die Ursache" source="PDF 246–247 / Folien 280–281" note="Schnittzeichnung: eigene, nicht maßstäbliche Darstellung des ungünstigen Wanddickenverhältnisses. Balkenlänge: RPZ im Verhältnis 600 zu 60.">
      <div className={`${C}cause`}>
        <div className={`${C}cause__draw`}><Schnitt /><Schnitt after /></div>
        <ol className={`${C}cause__chain`}>
          <li data-hot=""><small>Ursache</small><b>Ungünstiges Wanddickenverhältnis</b><span>sehr hohe Auftretenswahrscheinlichkeit</span><strong>A = 10 <i>→</i> 1</strong><em>Konstruktive Änderung der Wandstärken</em></li>
          <li><small>Fehler</small><b>Einfallstelle</b><span>Kontrolle ohne Zersägen der Stoßstange nicht möglich</span><strong>E = 10</strong><em>bleibt unverändert</em></li>
          <li><small>Folge</small><b>Oberflächenbeeinträchtigung</b><span>löst Kundenunzufriedenheit aus</span><strong>B = 6</strong><em>bleibt unverändert</em></li>
        </ol>
        <div className={`${C}cause__bars`}>
          <div><span>vorher</span><i style={{ '--w': '100%' }} /><Ziffern b={6} a={10} e={10} rpz={600} /></div>
          <div data-after=""><span>nachher</span><i style={{ '--w': '10%' }} /><Ziffern b={6} a={1} e={10} rpz={60} /></div>
        </div>
      </div>
    </Fig>
  );
}

export function Formblatt() {
  const head = [['Analyseart', 'Produkt-FMEA angekreuzt; System-FMEA nicht angekreuzt'], ['FMEA-Nr.', '12.34.56'], ['Teilebenennung / Teile-Nr.', 'Stoßfänger / SVW 987.654.321-0'], ['Bestätigung betroffene Abteilung/Lieferant', 'Feld ohne Eintrag'], ['Name, Telefon', 'WIBO, Kurz, -3987'], ['Erstellt durch (Name, Tel.)', 'Team SVW, Klein, -3456'], ['Datum', '10.04.2010']];
  const cases = [
    { u: 'Ungünstiges Wanddickenverhältnis', p: 'Keine', v: [6, 10, 10, 600], m: 'Wandstärke kunststoffgerecht ausbilden', t: 'Entwicklung, Meier, 15.05.09', g: 'In Zeichnung übernehmen', n: [6, 1, 10, 60] },
    { u: 'Materialspezifikation falsch', p: 'Laborprüfung', v: [6, 3, 8, 144], m: 'Erprobung mit Versuchsteilen vornehmen', t: 'Labor, Müller, 15.05.09', g: 'Laboruntersuchung abwarten', n: ['offen', 'offen', 'offen', 'offen'] },
  ];
  const Score = (v, label) => <dl className={`${C}score`} aria-label={label}>{['B', 'A', 'E', 'RPZ'].map((k, i) => <div key={k}><dt>{k}</dt><dd>{v[i]}</dd></div>)}</dl>;
  return (
    <Fig title="Das ausgefüllte Formblatt, je Ursache von links nach rechts gelesen · PDF 247 / Folie 281">
      <div className={`${C}sheet`}>
        <dl className={`${C}sheet__head`}>{head.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}</dl>
        <p className={`${C}sheet__fault`}><span><small>Merkmal/Funktion/Anforderung</small>Oberfläche</span><span><small>Möglicher Fehler</small>Einfallstelle</span><span><small>Mögliche Fehlerfolgen</small>Schlechte Optik (Imageverlust)</span><span><small>Fehlerklassifizierung</small>leer</span></p>
        {cases.map(c => (
          <div key={c.u} className={`${C}sheet__case`}>
            <div><small>Mögliche Ursache</small><b>{c.u}</b><small>Prozessüberwachung Ist-Stand</small><span>{c.p}</span>{Score(c.v, 'Bewertung vor Maßnahmen')}</div>
            <div><small>Empfohlene Abstellmaßnahme</small><b>{c.m}</b><small>V/T</small><span>{c.t}</span></div>
            <div><small>Ergriffene Maßnahme</small><b>{c.g}</b><small>Ergebnis danach</small>{Score(c.n, 'Bewertung nach Maßnahmen')}</div>
          </div>
        ))}
        <dl className={`${C}sheet__legend`}>
          <div><dt>Auftreten</dt><dd>unwahrscheinlich 1, sehr gering 2–3, gering 4–6, mäßig 7–8, hoch 9–10.</dd></div>
          <div><dt>Bedeutung</dt><dd>kaum wahrnehmbare Auswirkung 1; unbedeutender Fehler/geringe Belästigung 2–3; mäßig schwerer Fehler 4–6; schwerer Fehler/Verärgerung 7–8; äußerst schwerwiegender Fehler 9–10.</dd></div>
          <div><dt>Entdeckung vor Auslieferung</dt><dd>hoch 1, mäßig 2–5, gering 6–8, sehr gering 9, unwahrscheinlich 10.</dd></div>
          <div><dt>RPZ</dt><dd><b>hoch 1000, mittel 125, keine 1</b> (Originallegende).</dd></div>
        </dl>
      </div>
    </Fig>
  );
}

/* ----------------------------------------------------------------- 5.4 QFD */
export function QfdHaus() {
  const id = `v2qm1h${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Fig title="Das vereinfachte QFD-Haus · PDF 249 / Folie 283" source="PDF 249 / Folie 283 · Saku97" note="Kreisziffern: eigener Verweis auf den Arbeitsschritt, der den Raum füllt.">
      <ReadingGraphic viewBox="0 0 720 500" style={{ minWidth: 560 }} className={`${C}svg ${C}house`} role="img" aria-label="QFD-Haus: WAS links, WIE oben, Unterstützungsgrad in der Mitte, WARUM rechts, WIEVIEL WIEGUT unten links, WIE VIEL unten Mitte, Korrelation der WIE's im Dach. Marktachse waagerecht, Technikachse senkrecht.">
        <defs><marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" className={`${C}head`} /></marker></defs>
        <path d="M210 128L360 14L510 128Z" className={`${C}room`} data-r="roof" />
        <rect x="210" y="128" width="300" height="70" className={`${C}room`} data-r="how" />
        <rect x="30" y="198" width="180" height="190" className={`${C}room`} data-r="what" />
        <rect x="210" y="198" width="300" height="190" className={`${C}room`} data-r="mid" />
        <rect x="510" y="198" width="180" height="190" className={`${C}room`} data-r="what" />
        <rect x="30" y="388" width="180" height="80" className={`${C}room`} data-r="what" />
        <rect x="210" y="388" width="300" height="80" className={`${C}room`} data-r="how" />
        <path d="M60 356H660" className={`${C}axis`} markerEnd={`url(#${id})`} /><path d="M480 142V456" className={`${C}axis`} markerEnd={`url(#${id})`} />
        <text x="225" y="348" className={`${C}t-axis`}>Markt</text><text x="472" y="226" textAnchor="end" className={`${C}t-axis`}>Technik</text>
        <path d="M2 226H28" className={`${C}axis`} markerEnd={`url(#${id})`} /><path d="M692 322H718" className={`${C}axis`} markerEnd={`url(#${id})`} />
        <text x="2" y="190">Eingang</text><text x="718" y="190" textAnchor="end">Ausgang</text>
        <Lines x="360" y="82" text={'Korrelation\nder WIE’s'} textAnchor="middle" className={`${C}t-strong`} step={18} />
        <Lines x="345" y="158" text={'WIE erfüllen wir die\nForderungen?'} textAnchor="middle" className={`${C}t-strong`} step={19} />
        <Lines x="120" y="256" text={'WAS\nfordern\ndie Kunden?'} textAnchor="middle" className={`${C}t-room`} step={23} />
        <Lines x="345" y="258" text={'Unterstützungsgrad\nder WIE’s zu den\nWAS’s'} textAnchor="middle" className={`${C}t-strong`} step={21} />
        <Lines x="600" y="256" text={'WARUM\nmüssen\nwir verbessern?'} textAnchor="middle" className={`${C}t-room`} step={23} />
        <Lines x="120" y="424" text={'WIEVIEL?\nWIEGUT?'} textAnchor="middle" className={`${C}t-room`} step={23} />
        <Lines x="345" y="422" text={'WIE VIEL wollen wir zu den\nWIE’s erreichen?'} textAnchor="middle" className={`${C}t-strong`} step={19} />
        {[[52, 218, 1], [232, 146, 2], [232, 406, 3], [360, 46, 4], [232, 218, 4], [668, 218, 5]].map(([x, y, n], i) => <g key={i}><circle cx={x} cy={y} r="12" className={`${C}dot`} /><text x={x} y={y + 5} textAnchor="middle" className={`${C}t-dot`}>{n}</text></g>)}
      </ReadingGraphic>
    </Fig>
  );
}

const REG = [['roof', 'M42 40L72 14L102 40Z'], ['left', 'M20 56H38V104H20Z'], ['head', 'M42 43H102V52H42Z'], ['mid', 'M42 56H102V104H42Z'], ['goal', 'M42 108H102V116H42Z'], ['tech', 'M42 120H102V128H42Z'], ['right', 'M106 56H124V104H106Z']];
function MiniHaus({ on }) {
  return <svg viewBox="14 8 116 126" className={`${C}mini`} aria-hidden="true">{REG.map(([r, d]) => <path key={r} d={d} data-on={on === 'all' || on.includes(r) || undefined} />)}</svg>;
}
const SCHRITTE = [
  ['WAS', ['left'], 'Kundenwünsche/-forderungen ermitteln', 'Forderungen an das Produkt (WAS) ermitteln; in Kategorien einteilen und entsprechend ihrer Bedeutung gewichten.'],
  ['WIE', ['head', 'goal'], 'Qualitätsmerkmale ableiten', 'Qualitätsmerkmale (WIE) festlegen; technische Spezifikation ableiten.'],
  ['WIE VIEL', ['head', 'goal', 'tech'], 'Zielwerte festlegen', 'Angestrebte Merkmalswerte zuordnen (WIE VIEL); Optimierungsrichtung festlegen (Beispiel der Quelle: je kleiner, desto besser); Schwierigkeitsgrade der Realisierung abschätzen.'],
  ['Wechselwirkung', ['roof', 'mid'], 'Wechselwirkungen prüfen', 'Korrelation zwischen Kundenforderungen und Qualitätsmerkmalen sowie zwischen einzelnen Qualitätsmerkmalen untersuchen; entscheiden, ob der beabsichtigte Lösungsansatz weiterverfolgt oder ein anderer gesucht werden sollte.'],
  ['Vergleich', ['tech', 'right'], 'Leistungsvergleich', 'Geplantes Erzeugnis aus Kundensicht und aus technischer Sicht mit Konkurrenzprodukten vergleichen.'],
  ['Review', 'all', 'Review', 'Zielwerte und weitere Kennzahlen ableiten.'],
];
export function QfdSchritte() {
  return (
    <Fig title="Sechs Schritte füllen das Haus Raum für Raum · PDF 250–251" source="PDF 250–251 / Folien 284–285 · Li9.1">
      <ol className={`${C}steps`}>
        {SCHRITTE.map(([tag, on, t, text], i) => <li key={t}><MiniHaus on={on} /><div><small>{i + 1} · {tag}</small><b>{t}</b><p>{text}</p></div></li>)}
      </ol>
    </Fig>
  );
}

/* ---------------------------------------------------------------- 5.5 Maus */
const WIE = ['Kraftaufwand', 'Tastendruck', 'zerlegbar', 'Ergonomie', 'Abmessung', 'Verriegelter Ball'];
const RICHT = ['↓', '↓', '○', '○', '↓', '○'];
const WAS = [['Leicht beweglich', 8, { 0: '⊙', 5: '○' }], ['Klemmt nicht', 5, { 0: '○' }], ['Leicht zu klicken', 4, { 1: '⊙', 3: '△' }], ['Liegt gut in der Hand', 4, { 3: '⊙', 4: '⊙' }], ['Leicht zu reinigen', 2, { 2: '⊙' }]];
const PUNKT = { '⊙': 9, '○': 3, '△': 1 };
const KUNDE = [['eigene Maus', [4, 1, 2, 5, 2]], ['Systec', [2, 4, 1, 2, 5]], ['Comtec', [2, 3.1, 1, 4, 1]]];
const TECHNIK = [['eigene Maus', [4.9, 1.9, 3.9, 4.9, 2.8, 3.9]], ['Systec', [2.9, 5, 2.9, 2.9, 1, 2]], ['Comtec', [2.9, 4, 2.9, 2, 1, 6]]];
const DACH = [[0, 1, ''], [0, 2, '⊕'], [1, 2, ''], [2, 3, '+'], [1, 3, '⊕'], [0, 4, '−'], [0, 5, '+'], [3, 5, '−'], [4, 5, '+'], [3, 4, '+'], [0, 3, ''], [1, 4, ''], [1, 5, ''], [2, 4, ''], [2, 5, '']];

function Marke({ s, x, y }) {
  if (s === 0) return <path d={`M${x} ${y - 7}L${x + 7} ${y + 6}H${x - 7}Z`} className={`${C}mk`} data-s="0" />;
  if (s === 1) return <path d={`M${x - 6} ${y - 6}L${x + 6} ${y + 6}M${x + 6} ${y - 6}L${x - 6} ${y + 6}`} className={`${C}mk`} data-s="1" />;
  return <circle cx={x} cy={y} r="6" className={`${C}mk`} data-s="2" />;
}

export function MausHaus() {
  const L = 210, W = 82, T = 330, R = 46;
  const cx = i => L + W * (i + 0.5);
  const ry = i => T + R * (i + 0.5);
  const right = L + W * 6;
  const kx = v => right + 34 + (v - 1) * 36;
  const by = T + R * 5;
  const ty = v => by + 206 - (v - 1) * 28;
  return (
    <Fig
      title="House of Quality: Computer-Maus, Matrix und beide Wettbewerbsprofile in einem Haus · PDF 253–254"
      source="PDF 253–254 / Folien 287–288 · Benes, Groh 2014"
      note="Kundensicht: Profile rechts, je Forderung in derselben Zeile (schlechter ← Bewertung → besser). Technischer Vergleich: Profile unten, je Merkmal in derselben Spalte (oben = besser). Beide aus Rasterpositionen kalibriert rekonstruiert, Genauigkeit etwa ±0,2 Skalenpunkte; keine gedruckten Einzelwerte. Eine leere Matrixzelle bedeutet keine Beziehung."
    >
      <ReadingGraphic viewBox="0 0 950 800" style={{ minWidth: 820 }} className={`${C}svg ${C}hoq`} role="img" aria-label="House of Quality der Computer-Maus mit Korrelationsdach, Beziehungsmatrix, Kundensicht und technischem Vergleich; Werte zusätzlich in den Rechnungen darunter">
        {DACH.map(([a, b, s]) => {
          const x = (cx(a) + cx(b)) / 2, half = W / 2, y = T - 78 - (b - a) * half;
          return <g key={`${a}${b}`}><path d={`M${x} ${y - half}L${x + half} ${y}L${x} ${y + half}L${x - half} ${y}Z`} className={`${C}roofcell`} data-full={s ? '' : undefined} />{s && <text x={x} y={y + 7} textAnchor="middle" className={`${C}t-sym`}>{s}</text>}</g>;
        })}
        <text x={right - 40} y="40" className={`${C}t-strong`}>Korrelation der WIE’s</text>
        <Lines x={right - 40} y={60} text={'⊕ stark positiv    + positiv\n⊖ stark negativ   − negativ'} />
        <text x="6" y={T - 12} className={`${C}t-strong`}>Kundenforderung</text><text x={L - 8} y={T - 12} textAnchor="end">Gew.</text>
        {WIE.map((n, i) => <g key={n}><rect x={L + W * i} y={T - 78} width={W} height="78" className={`${C}cellhead`} /><Lines x={cx(i)} y={T - (n.includes(' ') ? 56 : 48)} text={n.replace(' ', '\n')} textAnchor="middle" step={14} className={`${C}t-small`} /><text x={cx(i)} y={T - 12} textAnchor="middle" className={`${C}t-sym`}>{RICHT[i]}</text></g>)}
        {WAS.map(([n, g, rel], r) => (
          <g key={n}>
            <line x1="0" x2={right + 230} y1={T + R * (r + 1)} y2={T + R * (r + 1)} className={`${C}s-hair`} />
            <text x="6" y={ry(r) + 5}>{n}</text><text x={L - 12} y={ry(r) + 6} textAnchor="end" className={`${C}t-num`}>{g}</text>
            {Object.entries(rel).map(([c, s]) => <g key={c}><rect x={L + W * c + 3} y={T + R * r + 3} width={W - 6} height={R - 6} rx="3" className={`${C}rel`} data-v={PUNKT[s]} /><text x={cx(+c)} y={ry(r) + 7} textAnchor="middle" className={`${C}t-sym`}>{s}</text></g>)}
          </g>
        ))}
        {Array.from({ length: 7 }, (_, i) => <line key={i} x1={L + W * i} x2={L + W * i} y1={T} y2={by + 220} className={`${C}s-hair`} />)}
        <text x={kx(1)} y={T - 34} className={`${C}t-strong`}>Kundensicht</text>
        {[1, 2, 3, 4, 5, 6].map(v => <g key={v}><text x={kx(v)} y={T - 10} textAnchor="middle" className={`${C}t-small`}>{v}</text><line x1={kx(v)} x2={kx(v)} y1={T} y2={by} className={`${C}s-hair`} /><text x={L - 14} y={ty(v) + 4} textAnchor="end" className={`${C}t-small`}>{v}</text><line x1={L} x2={right} y1={ty(v)} y2={ty(v)} className={`${C}s-hair`} /></g>)}
        {KUNDE.map(([n, v], s) => <g key={n}><polyline points={v.map((q, i) => `${kx(q)},${ry(i)}`).join(' ')} className={`${C}prof`} data-s={s} />{v.map((q, i) => <Marke key={i} s={s} x={kx(q)} y={ry(i)} />)}</g>)}
        {TECHNIK.map(([n, v], s) => <g key={n}><polyline points={v.map((q, i) => `${cx(i)},${ty(q)}`).join(' ')} className={`${C}prof`} data-s={s} />{v.map((q, i) => <Marke key={i} s={s} x={cx(i)} y={ty(q)} />)}</g>)}
        <Lines x="6" y={by + 60} text={'Technischer\nVergleich zum\nWettbewerb'} className={`${C}t-strong`} step={19} />
        {KUNDE.map(([n], s) => <g key={n}><Marke s={s} x={right + 30} y={by + 50 + s * 26} /><text x={right + 46} y={by + 55 + s * 26}>{n}</text></g>)}
        <text x={right + 22} y={by + 150} className={`${C}t-strong`}>WIE für WAS</text><Lines x={right + 22} y={by + 170} text={'⊙ stark = 9   ○ mittel = 3\n△ schwach = 1   leer = 0'} />
        <text x="6" y={T - 160} className={`${C}t-strong`}>Änderungsrichtung</text><Lines x="6" y={T - 140} text={'↓ minimieren\n↑ maximieren\n○ Vorgabeziel'} />
      </ReadingGraphic>
    </Fig>
  );
}

const ERG = [[87, 49, 9, 'Reduzierung auf 345 Pa'], [36, 14, 10, 'Reduzierung auf 235 Pa'], [18, 7, 1, 'Nicht verändern'], [40, 16, 1, 'Nicht verändern'], [36, 14, 8, 'Längenänderung auf 10 cm'], [24, 10, 1, 'Nicht verändern']];
export function MausRechnung() {
  return (
    <Fig title="Spalte für Spalte nachgerechnet: gedruckte Ergebnisse und technische Zielwerte · PDF 253–254" note="Balkenlänge: absolute Bedeutung. Die Rechenwege sind aus Gewicht mal Beziehungsstärke hergeleitet; alle sechs Absolutwerte stimmen mit dem Druck überein.">
      <ol className={`${C}calc`}>
        {WIE.map((n, c) => {
          const terms = WAS.filter(w => w[2][c]).map(([was, g, rel]) => ({ was, g, sym: rel[c] }));
          const [abs, relv, diff, goal] = ERG[c];
          return (
            <li key={n}>
              <h5>{n} <span>{RICHT[c]}</span></h5>
              <p>{terms.map(t => `${t.was} ${t.g} · ${PUNKT[t.sym]} (${t.sym})`).join(' + ')}</p>
              <div><i style={{ width: `${(abs / 87) * 100}%` }} /></div>
              <dl><div><dt>Absolut</dt><dd>{abs}</dd></div><div><dt>Relativ, gedruckt</dt><dd>{relv} %</dd></div><div><dt>Schwierigkeitsgrad</dt><dd>{diff}</dd></div><div><dt>Technischer Zielwert</dt><dd>{goal}</dd></div></dl>
            </li>
          );
        })}
      </ol>
    </Fig>
  );
}

export function ProzentWiderspruch() {
  const x = v => 20 + v * 10.6;
  return (
    <Fig title="Kraftaufwand im Verhältnis zur Gesamtsumme">
      <svg className={`${C}svg`} viewBox="0 0 600 132" role="img" aria-label="Relative Bedeutung des Kraftaufwands: Text 31 Prozent, eigene Rechnung 36,1 Prozent, Tabelle 49 Prozent">
        <line x1={x(0)} x2={x(54)} y1="66" y2="66" className={`${C}s-ink`} />
        {[0, 10, 20, 30, 40, 50].map(v => <g key={v}><line x1={x(v)} x2={x(v)} y1="60" y2="72" className={`${C}s-ink`} /><text x={x(v)} y="90" textAnchor="middle" className={`${C}t-small`}>{v} %</text></g>)}
        {[[31, 'Text Folie 286', '31 %', 'end', 20], [49, 'Tabellen Folien 287, 288', '49 %', 'end', 20]].map(([v, t, n, a, y]) => <g key={v}><path d={`M${x(v)} 60V${y - 10}`} className={`${C}s-warn`} /><text x={x(v) - 7} y={y} textAnchor={a} className={`${C}t-num`}>{n}</text><text x={x(v) - 7} y={y + 23} textAnchor={a}>{t}</text></g>)}
        <path d={`M${x(36.1)} 72V108`} className={`${C}s-path`} /><text x={x(36.1) + 8} y="116" className={`${C}t-strong`}>≈ 36,1 % aus 87 / 241</text>
      </svg>
    </Fig>
  );
}

/* -------------------------------------------------------- 5.6 Benchmarking */
export function BenchmarkAbstand() {
  const best = [['Nutzleistung', 42], ['Stützleistung', -40], ['Blindleistung', -11], ['Fehlleistung', -6]];
  const w = [[21, -43, -15, -20], [38, -41, -15, -6], [22, -41, -30, -7], [32, -50, -11, -7]];
  return (
    <Fig title="Verbesserungspotenzial: Abstand jeder Einzelleistung vom Bestwert" note="Eigene Rechnung in Prozentpunkten aus den gerundet rekonstruierten Diagrammwerten (Unsicherheit je Wert etwa ±1). Balkenlänge: Abstand; 0 heißt, das Werk stellt den Bestwert.">
      <div className={`${C}gap`} role="table" aria-label="Abstand der Werke vom Bestwert in Prozentpunkten">
        <div role="row"><span role="columnheader">Best Practice</span>{[1, 2, 3, 4].map(i => <span role="columnheader" key={i}>Werk {i}</span>)}</div>
        {best.map(([n, b], r) => <div role="row" key={n}><b role="rowheader">{n}<small>{b} %</small></b>{w.map((v, i) => { const d = b - v[r]; return <span role="cell" key={i} data-zero={d === 0 || undefined}><i style={{ width: `${(d / 21) * 100}%` }} />{d}</span>; })}</div>)}
      </div>
    </Fig>
  );
}

const ARTEN = [
  ['Internes Benchmarking', 0, 'Geschäftliche Vorgehensweisen und Kennzahlen innerhalb des Unternehmens vergleichen.', 'einfache Datenerfassung.', 'begrenzter Blickwinkel.'],
  ['Wettbewerbsorientiertes Benchmarking', 1, 'Produkte, Dienstleistungen und Geschäftsabläufe analysieren.', 'eindeutige Position im Vergleich zum Wettbewerb.', 'schwierige Datenerfassung.'],
  ['Funktionales Benchmarking', 2, 'Prozesse und Unternehmen vergleichen, die keine Wettbewerber sind.', 'Vergrößerung des Ideenspektrums.', 'schwierige Transformation.'],
  ['Allgemeines Benchmarking', 3, 'Prozesse und Geschäftsbereiche untersuchen, die trotz unterschiedlicher Branchen gleich sind.', 'direkte Übertragung auf das eigene Unternehmen möglich.', 'schwierige Benchmarking-Form.'],
];
export function BenchmarkRadius() {
  return (
    <Fig title="Mit wem wird verglichen? Vier Arten vom eigenen Haus bis zur fremden Branche" note="Die Reihenfolge nach Entfernung des Vergleichspartners ist eine eigene Ordnung der vier Quelldefinitionen.">
      <ol className={`${C}radius`}>
        {ARTEN.map(([n, k, what, pro, con]) => (
          <li key={n}>
            <svg viewBox="0 0 100 100" aria-hidden="true">{[46, 34, 22, 10].map((r, i) => <circle key={r} cx="50" cy="50" r={r} data-on={3 - i === k || undefined} />)}<circle cx="50" cy="50" r="3" data-core="" /></svg>
            <h5>{n}</h5><p>{what}</p>
            <p data-pro=""><b>Vorteil</b> {pro}</p><p data-con=""><b>Nachteil</b> {con}</p>
          </li>
        ))}
      </ol>
    </Fig>
  );
}

/* ----------------------------------------------------------- 5.7 Poka Yoke */
const HAND = ['Fahrlässigkeit', 'Missverständnis', 'Vergesslichkeit', 'Falscherkennung', 'Erfahrungsdefizit', 'Vorsatz', 'Unaufmerksamkeit', 'Langsamkeit', 'Ablenkung', 'Überraschungseffekt'];
const FEHL = [['Ausgelassene Arbeitsgänge', '0X0XXX0XX.'], ['Bearbeitungsfehler', '00XX00000.'], ['Einlegefehler', 'XX0XX.0XX.'], ['Fehlende Teile', '0XX.XX0.X.'], ['Falsche Teile', '0000000.0.'], ['Bearbeitung falscher Werkstücke', 'X00XX00.X.'], ['Falschhandlung', '..X...X.X0'], ['Einstellfehler', 'XXX0X0XXXX'], ['Einrichtefehler', '..X...0..0'], ['Falsche Werkzeuge', '..X...0..X']];
export function FehlhandlungsMatrix() {
  return (
    <Fig title="Fehlerarten × menschliche Fehlhandlungen · PDF 257 / Folie 293">
      <p className={`${C}key`}><span data-v="0">0</span> starke Beziehung <span data-v="X">X</span> gewisse Beziehung <span data-v=".">&nbsp;</span> leer: keine ausgewiesene Beziehung</p>
      <div className={`${C}scroll`} role="region" aria-label="Beziehungsmatrix, seitlich scrollbar" tabIndex={0}>
        <table className={`${C}matrix`}>
          <thead><tr><th scope="col">Fehlerart</th>{HAND.map((h, i) => <th key={h} scope="col" data-focus={i === 2 || i === 6 || undefined}><span>{h}</span></th>)}</tr></thead>
          <tbody>{FEHL.map(([n, v], r) => <tr key={n}><th scope="row">{r + 1} · {n}</th>{[...v].map((s, i) => <td key={i} data-focus={i === 2 || i === 6 || undefined}><span data-v={s}>{s === '.' ? '' : s}</span></td>)}</tr>)}</tbody>
        </table>
      </div>
    </Fig>
  );
}

export function PokaYokeTore() {
  const q = ['Wird der Fehler durch menschlichen Irrtum verursacht?', 'Kann der Fehler nur durch 100%-Prüfung verhindert werden?', 'Tritt der Fehler plötzlich auf?'];
  return (
    <Fig title="Poka-Yoke-Entscheidung: drei Tore, ein einziges Nein genügt · PDF 258 / Folie 294">
      <div className={`${C}gates`}>
        <ol>
          <li data-start=""><b>Fehler bestimmen</b></li><li data-start=""><b>Ursache festlegen</b></li>
          {q.map(t => <li key={t} data-gate=""><b>{t}</b><span>ja ↓</span><em>nein →</em></li>)}
          <li data-yes=""><b>Poka Yoke fähig! Irrtum beschreiben</b></li>
        </ol>
        <p><b>Nicht Poka Yoke fähig!</b> Andere Methoden zur Fehlervermeidung verwenden</p>
      </div>
    </Fig>
  );
}

const KEY = (x, y) => `M${x} ${y}h13l5 9l-7 9l7 9l-7 9l7 9l-5 9h-13l-5-9l7-9l-7-9l7-9l-7-9z`;
export function Telefonstecker() {
  const Plug = (x, y, name) => (
    <g transform={`translate(${x} ${y})`}>
      <text x="0" y="-52" className={`${C}t-strong`}>{name}</text>
      <path d="M0 130L5 65L35 -10L75 2V25H105V55H75V100H50V130Z" className={`${C}s-ink`} /><rect x="18" y="130" width="22" height="55" className={`${C}s-ink`} />
      <rect x="150" y="0" width="40" height="100" className={`${C}s-ink`} /><path d={KEY(163, 22)} className={`${C}cut`} /><rect x="158" y="100" width="24" height="70" className={`${C}s-ink`} />
      <Lines x="132" y="34" text={'4\n5\n6'} step={21} /><Lines x="197" y="24" text={'3\n2\n1'} step={21} />
    </g>
  );
  return (
    <Fig title="Formcodierte Telefonstecker · PDF 259 / Folie 295" source="BrDz96; qualitative Rekonstruktion der technischen Quellzeichnung" note="Links N-codierter Stecker, in der Mitte die Anschlussdose, rechts F-codierter Stecker. Unterschiedliche mechanische Kerben verhindern eine falsche Zuordnung. Nummerierung und N/F-Zuordnung folgen der Quelle; die Geometrie ist schematisch und keine technische Maßzeichnung.">
      <ReadingGraphic viewBox="0 0 800 320" style={{ minWidth: 640 }} className={`${C}svg`} role="img" aria-label="N-codierter Stecker, Anschlussdose mit N, F, N und sechs Kontakten, F-codierter Stecker">
        {Plug(20, 90, 'N-codiert')}
        <rect x="285" y="50" width="230" height="225" className={`${C}s-ink`} /><rect x="310" y="72" width="180" height="62" className={`${C}s-ink`} />
        {[1, 2, 3, 4, 5, 6].map((n, i) => <g key={n}><text x={330 + i * 28} y="92" textAnchor="middle">{n}</text><circle cx={330 + i * 28} cy="114" r="7" className={`${C}s-ink`} /></g>)}
        {['N', 'F', 'N'].map((n, i) => <g key={i}><text x={330 + i * 65} y="166" textAnchor="middle" className={`${C}t-strong`}>{n}</text><path d={KEY(323 + i * 65, 180)} className={`${C}cut`} /></g>)}
        {Plug(565, 80, 'F-codiert')}
        <text x="400" y="305" textAnchor="middle" className={`${C}t-strong`}>Sicherheit für Funktion</text>
      </ReadingGraphic>
    </Fig>
  );
}

/* ------------------------------------------------------- 5.8 Taguchi, BSC */
export function ToleranzVergleich() {
  const id = `v2qm1t${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  return (
    <Fig title="Toleranzverständnis: bisher und nach Taguchi" source="PDF 260 / Folie 296 · BrFr08" note="Zwei qualitative Achsensysteme ohne Zahlenwerte. Bisher ist der Verlust innerhalb der Grenzwerte null. Nach Taguchi liegt das Minimum am Zielwert; auch innerhalb der Toleranz verursachen Abweichungen einen Verlust. Die Kurven sind aus der Quellgeometrie schematisch rekonstruiert.">
      <svg viewBox="0 0 480 440" className={`${C}svg`} role="img" aria-label="Oben Stufenfunktion mit Verlust null zwischen den Grenzwerten, unten Verlustparabel mit Minimum am Zielwert">
        <defs><marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" className={`${C}head`} /></marker></defs>
        <rect x="150" y="34" width="200" height="350" className={`${C}band`} />
        {[190, 370].map(y => <g key={y}><path d={`M40 ${y}H468`} className={`${C}s-ink`} markerEnd={`url(#${id})`} /><path d={`M50 ${y + 8}V${y - 135}`} className={`${C}s-ink`} markerEnd={`url(#${id})`} /><text x="38" y={y - 60} transform={`rotate(-90 38 ${y - 60})`} textAnchor="middle">Verlust</text><text x="468" y={y + 20} textAnchor="end" className={`${C}t-small`}>Qualitätsmerkmal</text></g>)}
        <path d="M150 34V384M350 34V384" className={`${C}s-dash`} /><path d="M250 28V384" className={`${C}s-ink`} strokeDasharray="8 3 2 3" />
        <path d="M54 85H150V190H350V85H446" className={`${C}s-warn`} />
        <path d="M90 251Q250 489 410 251" className={`${C}s-path`} />
        <path d="M150 324V370M350 324V370" className={`${C}s-path`} />
        <text x="250" y="20" textAnchor="middle" className={`${C}t-strong`}>Zielwert</text>
        <text x="410" y="76" className={`${C}t-strong`} textAnchor="middle">bisher</text><text x="426" y="244" className={`${C}t-strong`} textAnchor="middle">nach Taguchi</text>
        <text x="250" y="178" textAnchor="middle">Verlust null</text>
        <Lines x="150" y="412" text={'Unterer\nGrenzwert'} textAnchor="middle" step={16} /><Lines x="350" y="412" text={'Oberer\nGrenzwert'} textAnchor="middle" step={16} />
      </svg>
    </Fig>
  );
}

export function VerlustAB() {
  // y = 330 - k (x-250)^2 mit Minimum am Zielwert; Flächen über den gleich
  // breiten Streubereichen A (70..230) und B (170..330).
  const f = x => 385 - ((x - 250) ** 2) / 330;
  const area = (a, b) => `M${a} 385 ${Array.from({ length: 21 }, (_, i) => a + ((b - a) * i) / 20).map(x => `L${x} ${f(x).toFixed(1)}`).join(' ')} L${b} 385Z`;
  const bell = (m, y) => `M${m - 80} ${y} C${m - 45} ${y} ${m - 35} ${y - 95} ${m} ${y - 95} C${m + 35} ${y - 95} ${m + 45} ${y} ${m + 80} ${y}`;
  const curve = Array.from({ length: 41 }, (_, i) => 60 + i * 9.5).map((x, i) => `${i ? 'L' : 'M'}${x} ${f(x).toFixed(1)}`).join(' ');
  return (
    <Fig title="Verlustkostenfunktion von Taguchi · Prozess A und B" source="PDF 261 / Folie 297 · BrFr08" note="Gemeinsame Merkmalsachse für zwei gleich breite Verteilungen und die Verlustparabel. A liegt links vom Zielwert; B ist am Zielwert zentriert. Projektionslinien und farbige Flächen zeigen den größeren Verlust A und den kleineren Verlust B. Qualitative Rekonstruktion ohne erfundene Messwerte.">
      <svg viewBox="0 0 500 430" className={`${C}svg`} role="img" aria-label="Zwei gleich breite Verteilungen A und B über derselben Verlustparabel; die Verlustfläche von A ist größer">
        <path d="M50 160H450M50 270H450M50 385H450" className={`${C}s-ink`} />
        <path d="M60 40V395M440 40V395" className={`${C}s-dash`} /><path d="M250 40V395" className={`${C}s-ink`} strokeDasharray="8 3 2 3" />
        <Lines x="60" y="16" text={'Unterer\nGrenzwert'} textAnchor="middle" step={15} /><text x="250" y="26" textAnchor="middle" className={`${C}t-strong`}>Zielwert</text><Lines x="440" y="16" text={'Oberer\nGrenzwert'} textAnchor="middle" step={15} />
        <path d={area(70, 230)} className={`${C}f-a`} /><path d={area(170, 330)} className={`${C}f-b`} />
        <path d={bell(150, 160)} className={`${C}s-warn`} /><path d={bell(250, 270)} className={`${C}s-ok`} />
        <path d="M70 160V385M230 160V385" className={`${C}s-warn`} strokeDasharray="4 4" /><path d="M170 270V385M330 270V385" className={`${C}s-ok`} strokeDasharray="4 4" />
        <path d={curve} className={`${C}s-path`} />
        <text x="196" y="90" className={`${C}t-strong`}>Prozess A</text><text x="296" y="200" className={`${C}t-strong`}>Prozess B</text>
        <text x="112" y="412" textAnchor="middle" className={`${C}t-strong`}>Verlust A</text><text x="290" y="412" textAnchor="middle" className={`${C}t-strong`}>Verlust B</text>
      </svg>
    </Fig>
  );
}

export function RobusterProzess() {
  const id = `v2qm1r${useId().replace(/[^a-zA-Z0-9]/g, '')}`;
  // Sättigungskurve; gleiche Parameterbreite 70 an zwei Arbeitspunkten.
  const g = x => 350 - 290 * (1 - Math.exp(-(x - 60) / 95));
  const curve = Array.from({ length: 40 }, (_, i) => 60 + i * 10).map((x, i) => `${i ? 'L' : 'M'}${x} ${g(x).toFixed(1)}`).join(' ');
  const row = (a, b, cls) => (
    <g className={`${C}${cls}`}>
      <path d={`M${a} 350V${g(a)}H60M${b} 350V${g(b)}H60`} strokeDasharray="4 4" />
      <path d={`M${a} 350C${a + 20} 350 ${a + 24} 300 ${(a + b) / 2} 300C${b - 24} 300 ${b - 20} 350 ${b} 350`} strokeWidth="2.4" />
      <path d={`M60 ${g(a)}C60 ${g(a) - (g(a) - g(b)) * 0.3} 100 ${g(a) - (g(a) - g(b)) * 0.35} 100 ${(g(a) + g(b)) / 2}C100 ${g(b) + (g(a) - g(b)) * 0.35} 60 ${g(b) + (g(a) - g(b)) * 0.3} 60 ${g(b)}`} strokeWidth="2.4" />
    </g>
  );
  return (
    <Fig title="Erzeugung robuster Prozesse" source="PDF 262 / Folie 298 · BrFr08" note="Die steigende Übertragungskurve flacht ab. Gleich breite Streuungen des Prozessparameters erzeugen im steilen Bereich eine breite, im flachen Bereich eine schmale Zielgrößenverteilung. Senkrechte und waagerechte Projektionen erhalten den Zusammenhang der Quellabbildung. Keine numerischen Skalen.">
      <svg viewBox="0 0 480 390" className={`${C}svg`} role="img" aria-label="Gleiche Parameterstreuung: am steilen Kurventeil breite Zielgrößenstreuung, nicht robust; am flachen Teil schmale, robust">
        <defs><marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto"><path d="M0 0L10 5L0 10Z" className={`${C}head`} /></marker></defs>
        <path d="M50 350H472" className={`${C}s-ink`} markerEnd={`url(#${id})`} /><path d="M60 360V22" className={`${C}s-ink`} markerEnd={`url(#${id})`} />
        {row(85, 155, 's-warn')}{row(350, 420, 's-ok')}
        <path d={curve} className={`${C}s-path`} />
        <text x="172" y="300" className={`${C}t-strong`}>nicht robust</text><text x="385" y="284" textAnchor="middle" className={`${C}t-strong`}>robust</text>
        <text x="40" y="180" transform="rotate(-90 40 180)" textAnchor="middle">Zielgröße</text><text x="472" y="376" textAnchor="end">Prozessparameter</text>
      </svg>
    </Fig>
  );
}

const BSC = [
  ['Finanzen', 'f', 'Wie sollen wir gegenüber Teilhabern auftreten, um finanziellen Erfolg zu haben?'],
  ['Kunden', 'k', 'Wie sollen wir gegenüber unseren Teilhabern auftreten, um unsere Vision zu verwirklichen?'],
  ['Interne Geschäftsprozesse', 'i', 'In welchen Geschäftsprozessen müssen wir die besten sein, um unsere Teilhaber und Kunden zu befriedigen?'],
  ['Lernen und Entwicklung', 'l', 'Wie sollen wir unseren Veränderungs- und Wachstumspotenziale fördern, um unsere Vision zu verwirklichen?'],
];
export function ScorecardKreuz() {
  return (
    <Fig title="Perspektiven um Vision und Strategie · PDF 263 / Folie 299" source="PDF 263 / Folie 299 · RoKa97">
      <div className={`${C}bsc`}>
        <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 14V86M14 50H86M50 12L86 50L50 88L14 50Z" vectorEffect="non-scaling-stroke" /></svg>
        <p className={`${C}bsc__core`}><b>Vision und Strategie</b><span>↔ alle vier Perspektiven</span></p>
        {BSC.map(([n, a, q]) => (
          <section key={n} style={{ gridArea: a }}>
            <h5>{n}</h5><p>{q}</p>
            <table aria-label={`${n}: leere Tabelle der Quelle`}><thead><tr>{['Ziel', 'Kennzahl', 'Vorgabe', 'Maßnahme'].map(h => <th key={h} scope="col">{h}</th>)}</tr></thead><tbody>{[0, 1, 2].map(r => <tr key={r}><td /><td /><td /><td /></tr>)}</tbody></table>
          </section>
        ))}
      </div>
    </Fig>
  );
}
