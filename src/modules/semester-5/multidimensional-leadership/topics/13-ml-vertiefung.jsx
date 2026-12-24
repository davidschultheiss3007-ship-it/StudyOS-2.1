import { useId } from 'react';
import './13-ml-vertiefung.css';

/*
 * Lokale Abbildungen für die Vertiefungen 13–16.
 * Quellnachbauten (Horváth/Gleich/Seiter 2015, Lit1.pdf) tragen „Nachbau“ und die
 * Abbildungsnummer der Quelle; eigene Lernskizzen tragen „Eigene Darstellung“.
 * Farben nur über tokens.css (Klassen in 13-ml-vertiefung.css). Jede Grafik hat
 * Textentsprechung über <title>/<desc> oder sichtbaren HTML-Text.
 */

const sid = raw => raw.replace(/[^a-zA-Z0-9]/g, '');

export function Fig({ kicker = 'Nachbau', title, foot, own = false, scroll = false, children, label }) {
  const id = sid(useId());
  return (
    <figure className="mlv mlv-fig" aria-labelledby={`${id}-t`}>
      <figcaption className="mlv-fig__head">
        <span className="mlv-fig__kicker">{kicker}</span>
        <p className="mlv-fig__title" id={`${id}-t`}>{title}</p>
        {own && <span className="mlv-tag mlv-tag--own">Eigene Darstellung</span>}
      </figcaption>
      {scroll
        ? <div className="mlv-fig__scroll" role="region" aria-label={label ?? title} tabIndex={0}>{children}</div>
        : <div className="mlv-fig__body">{children}</div>}
      {foot && <p className="mlv-fig__foot">{foot}</p>}
    </figure>
  );
}

export function Quote({ children, by, lang }) {
  return (
    <blockquote className="mlv mlv-quote" lang={lang}>
      <div>{children}</div>
      {by && <footer>{by}</footer>}
    </blockquote>
  );
}

export function Profile({ name, url, rows, foot }) {
  return (
    <figure className="mlv mlv-fig">
      <div className="mlv-profile">
        <div className="mlv-profile__name"><strong>{name}</strong>{url && <span>{url}</span>}</div>
        <dl>
          {rows.map(([k, v]) => [<dt key={`${k}-k`}>{k}</dt>, <dd key={`${k}-v`}>{v}</dd>])}
        </dl>
      </div>
      {foot && <p className="mlv-fig__foot">{foot}</p>}
    </figure>
  );
}

function Arrow({ id }) {
  return (
    <marker id={id} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M0 0 L10 5 L0 10 Z" className="mlv-s-arrowhead" />
    </marker>
  );
}

function T({ x, y, children, size = 14, weight = 450, anchor = 'middle', cls = 'mlv-s-ink', lh = 1.3, italic }) {
  const lines = String(children).split('\n');
  return (
    <text x={x} y={y} fontSize={size} fontWeight={weight} textAnchor={anchor} className={cls} fontStyle={italic ? 'italic' : undefined}>
      {lines.map((l, i) => <tspan key={i} x={x} dy={i ? size * lh : 0}>{l}</tspan>)}
    </text>
  );
}

/* ---------- Primär- und Sekundärkoordination (eigene Darstellung) ---------- */

export function KoordinationsEbenen() {
  const id = sid(useId());
  return (
    <Fig kicker="Lernskizze" own title="Wo das Controlling koordiniert" scroll
      foot={<><b>Eigene Darstellung</b> nach Horváth/Gleich/Seiter 2015, S. 46–47. Begriffe aus der Quelle; Anordnung als Lernhilfe.</>}>
      <svg viewBox="0 0 760 400" className="mlv-svg" style={{ minWidth: 620 }} role="img" aria-labelledby={`${id}-ti ${id}-de`}>
        <title id={`${id}-ti`}>Primär- und Sekundärkoordination</title>
        <desc id={`${id}-de`}>Innerhalb des Führungssystems verbindet das Controlling als sekundäre Koordination die Subsysteme der Führung, vor allem Planung und Kontrolle sowie Informationsversorgung. Die Führung koordiniert durch Systembildung und Systemkopplung das Ausführungssystem; das ist die Primärkoordination. Die interne Revision überprüft das System als funktionales Pendant.</desc>
        <defs><Arrow id={`${id}-a`} /></defs>
        <rect x="20" y="20" width="560" height="200" rx="16" className="mlv-s-tone" />
        <T x={40} y={48} anchor="start" weight={650} size={15}>Führungssystem</T>
        <rect x="50" y="80" width="200" height="74" rx="12" className="mlv-s-box" />
        <T x={150} y={112} size={14} weight={600}>{'Planung und\nKontrolle'}</T>
        <rect x="350" y="80" width="200" height="74" rx="12" className="mlv-s-box" />
        <T x={450} y={112} size={14} weight={600}>{'Informations-\nversorgung'}</T>
        <line x1="252" y1="117" x2="348" y2="117" className="mlv-s-arrow" markerStart={`url(#${id}-a)`} markerEnd={`url(#${id}-a)`} />
        <T x={300} y={180} size={13} weight={600} cls="mlv-s-ink">Sekundärkoordination = Controlling</T>
        <T x={300} y={198} size={12} cls="mlv-s-mut">verbindet die Subsysteme der Führung</T>

        <line x1="300" y1="222" x2="300" y2="292" className="mlv-s-arrow" markerEnd={`url(#${id}-a)`} />
        <T x={312} y={252} anchor="start" size={13} weight={600}>Primärkoordination</T>
        <T x={312} y={270} anchor="start" size={12} cls="mlv-s-mut">Systembildung + Systemkopplung durch die Führung</T>

        <rect x="20" y="296" width="560" height="84" rx="16" className="mlv-s-box" />
        <T x={300} y={332} size={15} weight={650}>Ausführungssystem</T>
        <T x={300} y={354} size={12} cls="mlv-s-mut">Leistungsvollzug im Sinne der gesetzten Ziele</T>

        <rect x="610" y="80" width="130" height="140" rx="12" className="mlv-s-orange" strokeDasharray="5 4" />
        <T x={675} y={118} size={13} weight={650}>{'Interne\nRevision'}</T>
        <T x={675} y={168} size={11.5} cls="mlv-s-ink2">{'ständige\nSystem-\nüberprüfung'}</T>
        <line x1="608" y1="150" x2="584" y2="150" className="mlv-s-arrow" strokeDasharray="4 3" markerEnd={`url(#${id}-a)`} />
      </svg>
    </Fig>
  );
}

/* ---------- Abb. 2.16 Wertbeitrag ---------- */

export function Wertbeitrag() {
  const id = sid(useId());
  return (
    <Fig title="Abb. 2.16 · Wertbeitrag als finanzielle Zielgröße im Volkswagen Konzern" scroll
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 54, nach Pötsch 2012, S. 152 · Lit1.pdf, PDF-Seite 14.</>}>
      <svg viewBox="0 0 720 330" className="mlv-svg" style={{ minWidth: 600 }} role="img" aria-labelledby={`${id}-ti ${id}-de`}>
        <title id={`${id}-ti`}>Wertbeitrag</title>
        <desc id={`${id}-de`}>Der Wertbeitrag in Euro wird für Konzern, Geschäftseinheiten, Produkte und Projekte bestimmt: Kapitalrendite in Prozent minus Kapitalkostensatz in Prozent, multipliziert mit dem investierten Vermögen in Euro.</desc>
        {['Konzern', 'Geschäftseinheiten', 'Produkte', 'Projekte'].map((l, i) => (
          <g key={l}>
            <T x={150} y={46 + i * 52} anchor="end" size={13} cls="mlv-s-ink2">{l}</T>
            <line x1="158" y1={42 + i * 52} x2="186" y2={42 + i * 52} className="mlv-s-line" />
          </g>
        ))}
        <line x1="186" y1="42" x2="186" y2="198" className="mlv-s-line" />
        <line x1="186" y1="120" x2="220" y2="120" className="mlv-s-line" />
        <rect x="220" y="88" width="170" height="64" rx="10" className="mlv-s-accent" strokeWidth="1.6" />
        <T x={305} y={115} size={15} weight={700}>{'Wertbeitrag\n(in €)'}</T>
        <line x1="390" y1="120" x2="430" y2="120" className="mlv-s-line" />
        <rect x="430" y="20" width="270" height="226" rx="10" fill="none" className="mlv-s-line" strokeDasharray="5 4" />
        <rect x="470" y="36" width="190" height="56" rx="8" className="mlv-s-box" />
        <T x={565} y={60} size={14} weight={600}>{'Kapitalrendite\n(in %)'}</T>
        <circle cx="565" cy="122" r="17" className="mlv-s-box" />
        <T x={565} y={128} size={18} weight={700}>−</T>
        <rect x="470" y="152" width="190" height="56" rx="8" className="mlv-s-box" />
        <T x={565} y={176} size={14} weight={600}>{'Kapitalkostensatz\n(in %)'}</T>
        <T x={565} y={238} size={18} weight={700}>×</T>
        <rect x="470" y="262" width="190" height="56" rx="8" className="mlv-s-box" />
        <T x={565} y={286} size={14} weight={600}>{'Investiertes Vermögen\n(in €)'}</T>
      </svg>
    </Fig>
  );
}

/* ---------- Abb. 2.17 Manager und Controller im Dialog ---------- */

function Person({ x, flip, label }) {
  const s = flip ? -1 : 1;
  return (
    <g transform={`translate(${x} 0) scale(${s} 1)`}>
      <circle cx="0" cy="118" r="20" className="mlv-s-box" strokeWidth="1.8" />
      <path d="M -6 140 L -14 210 L 30 210" className="mlv-s-line" strokeWidth="2" />
      <path d="M -10 160 L 26 176 L 58 168" className="mlv-s-line" strokeWidth="2" />
      <path d="M -14 210 L -14 262 M 30 210 L 34 262" className="mlv-s-line" strokeWidth="2" />
      <path d="M -34 200 L -34 268 M -34 214 L 10 214" className="mlv-s-line" strokeWidth="1.6" />
      <text x="0" y="78" fontSize="14" fontStyle="italic" textAnchor="middle" className="mlv-s-ink2" transform={flip ? 'scale(-1 1)' : undefined}>{label}</text>
    </g>
  );
}

export function DialogFigur() {
  const id = sid(useId());
  return (
    <Fig title="Abb. 2.17 · Manager und Controller im Dialog" scroll
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 55, in Anlehnung an Deyhle/Radinger 2008, S. 701 · Lit1.pdf, PDF-Seite 15. Strichzeichnung der Quelle vereinfacht nachgebaut; alle Texte und Pfeilrichtungen erhalten.</>}>
      <svg viewBox="0 0 720 390" className="mlv-svg" style={{ minWidth: 600 }} role="img" aria-labelledby={`${id}-ti ${id}-de`}>
        <title id={`${id}-ti`}>Manager und Controller im Dialog</title>
        <desc id={`${id}-de`}>Oben die Ebene der logischen Argumentation: Der Controller sagt „Wir müssen planen.“, der Manager antwortet „Es ändert sich doch alles.“ Unter dem Tisch die Ebene der psychologischen Reaktion und Emotion: Der Manager denkt „Leg' mich nicht fest, sonst bin ich dran.“, der Controller denkt „Dem Management ist nicht zu trauen.“ Bogenpfeile verbinden beide Gedanken wechselseitig.</desc>
        <defs><Arrow id={`${id}-a`} /></defs>
        <T x={360} y={30} size={15} weight={700} cls="mlv-s-ink">logische</T>
        <T x={360} y={50} size={15} weight={700} cls="mlv-s-ink">Argumentation</T>
        <line x1="300" y1="66" x2="420" y2="66" className="mlv-s-arrow" strokeWidth="2.4" markerStart={`url(#${id}-a)`} markerEnd={`url(#${id}-a)`} />
        <Person x={190} label="Manager" />
        <Person x={530} flip label="Controller" />
        <line x1="250" y1="176" x2="470" y2="176" className="mlv-s-line" strokeWidth="3" />
        <path d="M 270 178 L 270 280 M 450 178 L 450 280" className="mlv-s-line" strokeWidth="2" />
        <line x1="440" y1="112" x2="340" y2="112" className="mlv-s-arrow" markerEnd={`url(#${id}-a)`} />
        <T x={448} y={116} anchor="start" size={13} cls="mlv-s-ink2">Wir müssen planen.</T>
        <line x1="290" y1="140" x2="400" y2="140" className="mlv-s-arrow" markerEnd={`url(#${id}-a)`} />
        <T x={282} y={144} anchor="end" size={13} cls="mlv-s-ink2">Es ändert sich doch alles.</T>
        <line x1="300" y1="214" x2="420" y2="214" className="mlv-s-arrow" strokeWidth="2.4" markerStart={`url(#${id}-a)`} markerEnd={`url(#${id}-a)`} />
        <T x={360} y={240} size={15} weight={700}>psychologische</T>
        <T x={360} y={260} size={15} weight={700}>Reaktion/Emotion</T>
        <T x={150} y={304} size={13.5} anchor="middle" cls="mlv-s-ink">{"Leg' mich nicht fest,\nsonst bin ich dran."}</T>
        <T x={590} y={304} size={13.5} anchor="middle" cls="mlv-s-ink">{'Dem Management\nist nicht zu trauen.'}</T>
        <path d="M 520 330 C 470 384 260 384 210 336" className="mlv-s-arrow" strokeWidth="2.6" markerEnd={`url(#${id}-a)`} />
        <path d="M 236 318 C 300 350 420 350 494 314" className="mlv-s-arrow" strokeWidth="1.6" strokeDasharray="5 4" markerEnd={`url(#${id}-a)`} />
      </svg>
    </Fig>
  );
}

/* ---------- Abb. 2.18 Kognitive Verzerrungen im Reportingprozess ---------- */

export function ReportingVerzerrungen() {
  const id = sid(useId());
  const steps = ['Reportingsystem- und\nDatenmanagement', 'Berichts-\nerstellung', 'Analyse/\nKommentierung', 'Beratung/\nMaßnahmen initiieren'];
  const w = 170;
  return (
    <Fig title="Abb. 2.18 · Mögliche kognitive Verzerrungen im Reportingprozess" scroll
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 56, nach IGC 2011, S. 12 · Lit1.pdf, PDF-Seite 16. Zuordnung der Kästen zu den Prozessschritten wie im Original.</>}>
      <svg viewBox="0 0 760 420" className="mlv-svg" style={{ minWidth: 660 }} role="img" aria-labelledby={`${id}-ti ${id}-de`}>
        <title id={`${id}-ti`}>Kognitive Verzerrungen im Reportingprozess</title>
        <desc id={`${id}-de`}>Vier Prozessschritte: Reportingsystem- und Datenmanagement, Berichtserstellung, Analyse und Kommentierung, Beratung und Maßnahmen initiieren. Beim Controller: unter Datenmanagement Vorselektion von Informationen und Bestätigungsfehler, unter Berichtserstellung Ankerungseffekt und Rahmen-Effekt, unter Analyse und Kommentierung Eigeninteresse und Präferenz-Fehler. Beim Manager, oberhalb von Analyse und Beratung: Selbstüberschätzung, Eigeninteresse, Verfügbarkeitsfehler sowie Rahmen-Effekt und Informationsüberflutung.</desc>
        <rect x="380" y="14" width="370" height="196" rx="18" className="mlv-s-accent" />
        <T x={700} y={196} anchor="end" size={15} weight={650} cls="mlv-s-ink2">Manager</T>
        <rect x="14" y="160" width="560" height="250" rx="18" className="mlv-s-teal" />
        <T x={480} y={396} size={15} weight={650} cls="mlv-s-ink2">Controller</T>
        <g>
          <rect x="400" y="28" width="170" height="104" rx="6" className="mlv-s-box" />
          {['Selbstüberschätzung', 'Eigeninteresse', 'Verfügbarkeits-Fehler'].map((l, i) => (
            <g key={l}><T x={410} y={56 + i * 32} anchor="start" size={13}>{l}</T>{i < 2 && <line x1="400" y1={68 + i * 32} x2="570" y2={68 + i * 32} className="mlv-s-line" />}</g>
          ))}
          <rect x="570" y="28" width="160" height="104" rx="6" className="mlv-s-box" />
          <T x={580} y={56} anchor="start" size={13}>Rahmen-Effekt</T>
          <line x1="570" y1="68" x2="730" y2="68" className="mlv-s-line" />
          <T x={580} y={90} anchor="start" size={13}>{'Informations-\nüberflutung'}</T>
        </g>
        <path d="M 470 140 L 470 150 L 640 150 L 640 140" className="mlv-s-line" />
        {steps.map((s, i) => {
          const x0 = 26 + i * (w - 6);
          const pts = i === 0
            ? `${x0},170 ${x0 + w - 22},170 ${x0 + w},205 ${x0 + w - 22},240 ${x0},240`
            : `${x0},170 ${x0 + w - 22},170 ${x0 + w},205 ${x0 + w - 22},240 ${x0},240 ${x0 + 22},205`;
          return (
            <g key={s}>
              <polygon points={pts} className="mlv-s-toneSolid" />
              <text x={x0 + w / 2 + (i ? 6 : -4)} y={s.includes('\n') ? 199 : 210} fontSize="12.5" fontWeight="650" textAnchor="middle" style={{ fill: 'var(--color-text-inverse)' }}>
                {s.split('\n').map((l, j) => <tspan key={j} x={x0 + w / 2 + (i ? 6 : -4)} dy={j ? 16 : 0}>{l}</tspan>)}
              </text>
            </g>
          );
        })}
        <path d="M 360 250 L 360 258 L 520 258 L 520 250" className="mlv-s-line" />
        {[
          { x: 40, items: ['Vorselektion\nvon Informationen', 'Bestätigungs-\nFehler'] },
          { x: 210, items: ['Ankerungs-\nEffekt', 'Rahmen-Effekt'] },
          { x: 372, items: ['Eigeninteresse', 'Präferenz-Fehler'] },
        ].map(col => (
          <g key={col.x}>
            <rect x={col.x} y="268" width="150" height="110" rx="6" className="mlv-s-box" />
            <T x={col.x + 10} y={292} anchor="start" size={13}>{col.items[0]}</T>
            <line x1={col.x} y1="323" x2={col.x + 150} y2="323" className="mlv-s-line" />
            <T x={col.x + 10} y={344} anchor="start" size={13}>{col.items[1]}</T>
          </g>
        ))}
      </svg>
    </Fig>
  );
}

/* ---------- Abb. 2.20 Differenzierung der Controllingaufgaben (Würfel) ---------- */

export function AufgabenWuerfel() {
  const id = sid(useId());
  // Frontfläche (Verrichtung), Oberseite (Ziel), rechte Seite (Objekt)
  const fx = 150, fy = 150, fw = 300, fh = 180, dx = 150, dy = -100;
  return (
    <Fig title="Abb. 2.20 · Differenzierung der Controllingaufgaben" scroll
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 58 · Lit1.pdf, PDF-Seite 18. Drei Achsen: Verrichtung, Ziel, Objekt.</>}>
      <svg viewBox="0 0 680 400" className="mlv-svg" style={{ minWidth: 520 }} role="img" aria-labelledby={`${id}-ti ${id}-de`}>
        <title id={`${id}-ti`}>Würfel der Controllingaufgaben</title>
        <desc id={`${id}-de`}>Würfel mit drei Dimensionen. Vorderseite, Verrichtung: systembildend und systemkoppelnd. Oberseite, Ziel: strategisch und operativ. Rechte Seite, Objekt: Informationsversorgungssystem sowie Planungs- und Kontrollsystem.</desc>
        <polygon points={`${fx},${fy} ${fx + dx},${fy + dy} ${fx + fw + dx},${fy + dy} ${fx + fw},${fy}`} className="mlv-s-tone" />
        <line x1={fx + fw / 2} y1={fy} x2={fx + fw / 2 + dx} y2={fy + dy} className="mlv-s-line" />
        <T x={fx + 112} y={fy - 40} size={14} weight={600}>Strategisch</T>
        <T x={fx + 262} y={fy - 40} size={14} weight={600}>Operativ</T>
        <polygon points={`${fx + fw},${fy} ${fx + fw + dx},${fy + dy} ${fx + fw + dx},${fy + fh + dy} ${fx + fw},${fy + fh}`} className="mlv-s-teal" />
        <line x1={fx + fw + dx / 2} y1={fy + dy / 2} x2={fx + fw + dx / 2} y2={fy + fh + dy / 2} className="mlv-s-line" />
        <T x={fx + fw + 38} y={fy + 70} size={12.5} weight={600}>{'Informations-\nversorgungs-\nsystem'}</T>
        <T x={fx + fw + 112} y={fy + 20} size={12.5} weight={600}>{'Planungs- und\nKontroll-\nsystem'}</T>
        <rect x={fx} y={fy} width={fw} height={fh} className="mlv-s-box" strokeWidth="1.8" />
        <line x1={fx} y1={fy + fh / 2} x2={fx + fw} y2={fy + fh / 2} className="mlv-s-line" />
        <T x={fx + fw / 2} y={fy + 52} size={15} weight={600}>Systembildend</T>
        <T x={fx + fw / 2} y={fy + 142} size={15} weight={600}>Systemkoppelnd</T>
        <T x={fx + fw / 2} y={fy + fh + 30} size={14} weight={700} cls="mlv-s-ink2">Verrichtung</T>
        <T x={fx + 40} y={fy + dy + 30} size={14} weight={700} cls="mlv-s-ink2" anchor="start">Ziel</T>
        <T x={fx + fw + dx - 8} y={fy + fh + dy + 46} size={14} weight={700} cls="mlv-s-ink2">Objekt</T>
      </svg>
    </Fig>
  );
}

/* ---------- Abb. 2.21 IGC-Controllerleitbild ---------- */

export function IgcLeitbild() {
  return (
    <Fig title="Abb. 2.21 · Das Controllerleitbild der International Group of Controlling"
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 58, nach International Group of Controlling 2002/06 · Lit1.pdf, PDF-Seite 18. Hausform der Quelle als responsives Raster.</>}>
      <div className="mlv" style={{ display: 'grid', gap: '0.75rem' }}>
        <div style={{ clipPath: 'polygon(50% 0, 100% 72%, 100% 100%, 0 100%, 0 72%)', background: 'var(--mlv-tone-soft)', padding: '2.6rem 1rem 1rem', textAlign: 'center', borderBottom: '2px solid var(--mlv-tone-line)' }}>
          <div style={{ fontWeight: 700, fontSize: '0.95rem' }}>IGC-Controller-Leitbild:</div>
          <div style={{ fontSize: '0.875rem', color: 'var(--mlv-ink-2)', maxWidth: '34rem', margin: '0.25rem auto 0', lineHeight: 1.45 }}>
            Controller gestalten und begleiten den Management-Prozess der Zielfindung, Planung und Steuerung und tragen damit Mitverantwortung für die Zielerreichung
          </div>
        </div>
        <div style={{ display: 'grid', gap: '0.75rem', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))' }}>
          <div className="mlv-org__panel">
            <div style={{ fontWeight: 650, textAlign: 'center', fontSize: '0.875rem' }}>Originäre Aktionsfelder der Controller</div>
            <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(6.5rem, 1fr))' }}>
              {['Planung', 'Berichtswesen', 'Steuerung/ Performance Measurement'].map(x => <div key={x} className="mlv-org__unit" style={{ textAlign: 'center' }}>{x}</div>)}
            </div>
          </div>
          <div className="mlv-org__panel">
            <div style={{ fontWeight: 650, textAlign: 'center', fontSize: '0.875rem' }}>Derivative Aktionsfelder der Controller</div>
            <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(7rem, 1fr))' }}>
              {['Gestaltung der Vorsysteme', 'Organisation des Controllerbereichs'].map(x => <div key={x} className="mlv-org__unit" style={{ textAlign: 'center' }}>{x}</div>)}
            </div>
          </div>
        </div>
        <div className="mlv-org__panel" style={{ gridTemplateColumns: 'minmax(8rem, auto) 1fr', alignItems: 'center' }}>
          <div style={{ fontWeight: 650, fontSize: '0.875rem' }}>Rollenverständnis der Controller:</div>
          <div style={{ display: 'grid', gap: '0.4rem' }}>
            <div className="mlv-org__unit">Controller als betriebswirtschaftlicher Berater des Managements</div>
            <div className="mlv-org__unit">Controller als Methoden- und Systemdienstleister</div>
          </div>
        </div>
      </div>
    </Fig>
  );
}

/* ---------- Abb. 2.22 Konvergenz der Ansätze ---------- */

export function Konvergenz() {
  const id = sid(useId());
  const sat = [
    { x: 150, y: 90, t: 'Zielorientierte\nKoordination des\nPK- und IV-Systems', a: '(Horváth)' },
    { x: 590, y: 90, t: 'Koordination des\nFührungsgesamt-\nsystems', a: '(Küpper)' },
    { x: 150, y: 300, t: 'Rationalitäts-\nsicherung', a: '(Weber, Schäffer)' },
    { x: 590, y: 300, t: 'Informations-\nbasierter Ansatz', a: '(Reichmann)' },
  ];
  return (
    <Fig title="Abb. 2.22 · Konvergenz der konzeptionellen Ansätze des Controllings" scroll
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 60 · Lit1.pdf, PDF-Seite 20.</>}>
      <svg viewBox="0 0 740 390" className="mlv-svg" style={{ minWidth: 600 }} role="img" aria-labelledby={`${id}-ti ${id}-de`}>
        <title id={`${id}-ti`}>Konvergenz der Controllingansätze</title>
        <desc id={`${id}-de`}>Vier Ansätze laufen auf ein gemeinsames Zentrum zu: zielorientierte Koordination des PK- und IV-Systems (Horváth), Koordination des Führungsgesamtsystems (Küpper), Rationalitätssicherung (Weber, Schäffer) und informationsbasierter Ansatz (Reichmann). Zentrum: umfassende zielorientierte und damit rationalitätssichernde Koordination, auf Planung und Informationsversorgung basierend.</desc>
        <defs><Arrow id={`${id}-a`} /></defs>
        {sat.map(s => (
          <g key={s.a}>
            <ellipse cx={s.x} cy={s.y} rx="132" ry="74" className="mlv-s-box" />
            <T x={s.x} y={s.y - 26} size={13.5} weight={550}>{s.t}</T>
            <T x={s.x} y={s.y + (s.t.split('\n').length > 2 ? 44 : 28)} size={13} italic cls="mlv-s-ink2">{s.a}</T>
            <line x1={s.x + (s.x < 370 ? 112 : -112)} y1={s.y + (s.y < 200 ? 40 : -40)} x2={370 + (s.x < 370 ? -112 : 112)} y2={195 + (s.y < 200 ? -42 : 42)} className="mlv-s-arrow" markerEnd={`url(#${id}-a)`} />
          </g>
        ))}
        <circle cx="370" cy="195" r="104" className="mlv-s-toneSolid" />
        <text x="370" y="150" fontSize="13.5" fontWeight="650" textAnchor="middle" style={{ fill: 'var(--color-text-inverse)' }}>
          {['Umfassende zielorientierte', 'und damit rationalitätssichernde', 'Koordination auf Planung', 'und Informationsversorgung', 'basierend'].map((l, i) => <tspan key={i} x="370" dy={i ? 19 : 0}>{l}</tspan>)}
        </text>
      </svg>
    </Fig>
  );
}

/* ---------- Abb. 2.11 Struktur des Konzerncontrollings VW ---------- */

export function VwStruktur() {
  const cols = [
    { h: 'Controlling Marken und Projekte', u: ['Controlling VW Pkw, Skoda, Bentley, VWN, Konzernkostenstellen', 'Controlling Audi, Seat, Porsche, Scania, MAN, Übersee', 'Projekte, Mergers & Acquisitions (M&A)'] },
    { h: 'Ergebnis- und Finanzplanung', u: [] },
    { h: 'Controlling Wertschöpfungsprozesse', u: ['Controlling Produktentstehungsprozess und Module', 'Investitionen und VAI'] },
    { h: 'Controlling Produktion Konzern', u: ['Controlling Komponente und Produktionsstandorte', 'Controlling Standort-/Produktkosten', 'Controlling Projekte und Investitionen'] },
    { h: 'Konzern Vertriebscontrolling', u: ['Einpreisungen und Erlöse', 'Vertriebsgesellschaften und Vertriebsleistungen'] },
    { h: 'Konzerncontrolling Originalteile', u: ['Ergebniscontrolling und Rechnungswesen', 'Kosten- und Projektcontrolling'] },
  ];
  return (
    <Fig title="Abb. 2.11 · Struktur des Konzerncontrollings im Volkswagen Konzern"
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 49, nach Pötsch 2012, S. 154 · Lit1.pdf, PDF-Seite 9. Die Zuordnung der Unterbereiche folgt den Spalten des Scans; Investor Relations steht dort ohne Kasten.</>}>
      <div className="mlv mlv-org">
        <div className="mlv-org__top">Vorstand für Finanzen und Controlling</div>
        <div className="mlv-org__row">
          <div className="mlv-org__unit mlv-org__unit--lead">Konzerncontrolling</div>
          <div className="mlv-org__unit">Konzernrechnungswesen/externe Berichterstattung</div>
          <div className="mlv-org__unit">Konzern-Treasury</div>
          <div className="mlv-org__unit">Steuer- und Zollwesen</div>
          <div className="mlv-org__unit">Zentrales Immobilienmanagement Konzern</div>
          <div className="mlv-org__unit mlv-org__unit--dashed">Investor Relations</div>
        </div>
        <div className="mlv-org__label">Bereiche im Konzerncontrolling</div>
        <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(11rem, 1fr))' }}>
          {cols.map(c => (
            <div key={c.h} className="mlv-org__unit">
              <strong style={{ fontWeight: 620 }}>{c.h}</strong>
              {c.u.length > 0 && <ul>{c.u.map(x => <li key={x}>{x}</li>)}</ul>}
            </div>
          ))}
        </div>
      </div>
    </Fig>
  );
}

/* ---------- Abb. 2.12 Koordination des Controllings im VW-Konzern ---------- */

export function VwKoordination() {
  const left = [['CEO', '1)'], ['CFO', ''], ['P', '2)'], ['B', '3)'], ['V', '4)'], ['S', '5)'], ['N', '6)'], ['C', '7)'], ['A', '8)'], ['L', '9)']];
  const right = [['CEO', ''], ['CFO', ''], ['P', '2)'], ['B', '3)'], ['V', '4)'], ['S', '5)'], ['H', '10)'], ['E', '11)']];
  const notes = ['1) u. a. inkl. Entwicklung, Qualitätssicherung', '2) Produktion', '3) Beschaffung', '4) Vertrieb', '5) Personal', '6) Nutzfahrzeuge', '7) China', '8) Audi', '9) Porsche', '10) Komponente', '11) Entwicklung'];
  return (
    <Fig title="Abb. 2.12 · Koordination des Controllings im VW-Konzern"
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 49, nach Volkswagen AG 2014 · Lit1.pdf, PDF-Seite 9. Markenlogos der Quelle als Text: Volkswagen, Audi, Škoda, Seat, Volkswagen Nutzfahrzeuge, Bentley.</>}>
      <div className="mlv mlv-org__split">
        <div className="mlv-org__panel">
          <div className="mlv-org__label">Volkswagen Aktiengesellschaft · Vorstand</div>
          <div className="mlv-org__chips">{left.map(([k, n]) => <span key={k} className="mlv-chip">{k}{n && <sup>{n}</sup>}</span>)}</div>
          <div className="mlv-org__label" style={{ marginTop: '0.25rem' }}>Konzernfinanz (unter CFO)</div>
          <div className="mlv-org__unit mlv-org__unit--lead">Controlling<ul><li>Gesamtsteuerung und Koordination</li></ul></div>
          {['Rechnungswesen', 'Treasury', 'Steuern & Zoll'].map(x => <div key={x} className="mlv-org__unit">{x}</div>)}
          <div className="mlv-org__unit mlv-org__unit--dashed">Investor Relations</div>
        </div>
        <div className="mlv-org__bridge" aria-label="Abstimmung und Zusammenarbeit in beide Richtungen">⟷<br />Abstimmung und<br />Zusammenarbeit</div>
        <div className="mlv-org__panel">
          <div className="mlv-org__label">Teilkonzerne/Marken/Tochtergesellschaften</div>
          <div className="mlv-org__chips">{['Volkswagen', 'Audi', 'Škoda', 'Seat', 'VW Nutzfahrzeuge', 'Bentley'].map(x => <span key={x} className="mlv-chip">{x}</span>)}</div>
          <div className="mlv-org__chips">{right.map(([k, n]) => <span key={k} className="mlv-chip">{k}{n && <sup>{n}</sup>}</span>)}</div>
          <div className="mlv-org__label" style={{ marginTop: '0.25rem' }}>Markenfinanz/Finanzbereiche der Teilkonzerne</div>
          <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(8rem, 1fr))' }}>
            {['Marken Controlling', 'Produkt-Controlling', 'Controlling Vertrieb', 'Controlling Produktion', 'Controlling Beschaffung', 'Controlling Komponente', 'Rechnungswesen', 'Strategie und Projekte'].map(x => <div key={x} className="mlv-org__unit">{x}</div>)}
          </div>
        </div>
      </div>
      <ul className="mlv-foot-list" style={{ marginTop: '0.8rem' }}>{notes.map(n => <li key={n}>{n}</li>)}</ul>
    </Fig>
  );
}

/* ---------- Abb. 2.23 Bosch ---------- */

export function BoschOrganisation() {
  const levels = [
    { l: 'Konzerncontrolling', d: '4 Unternehmensbereiche', u: ['BBM', 'BBI', 'BBG', 'BBE'] },
    { l: 'Bereichscontrolling', d: '13 Geschäftsbereiche', u: ['GB Gasoline Systems', '…', 'GB Automotive Aftermarket', 'GB Drive & Control Technology', 'GB Packaging Technology', 'GB Power Tools', 'GB Thermotechnology', 'GB Security Systems'] },
    { l: 'Produktbereiche', d: 'rd. 60 Produktbereiche', u: ['PB', 'PB', 'PB', '…'] },
    { l: 'Standorte', d: 'rd. 230 Fertigungsstandorte sowie Vertriebs- und Entwicklungsstandorte', u: [] },
  ];
  const box = [
    { h: 'Konzepte', i: [['Wertorientierte Unternehmenssteuerung', 'Operativer Wertbeitrag – OVC'], ['Werttreibermanagement'], ['Incentive Systeme', 'kurz- und langfristig'], ['Kosten-, Leistungs- und Ergebnisrechnung', 'Planbeschäftigungsansatz'], ['International Financial Reporting Standards', 'IFRS im internen ReWe']] },
    { h: 'Planung und Berichtswesen', i: [['Strategischer Planungsprozess', 'standardisierte Inhalte und Tools'], ['Wirtschaftsplanung', 'Zielorientierung'], ['Monatlicher Geschäftsbericht'], ['Risikoberichterstattung', 'Chancen-/Risikenabschätzungen']] },
    { h: 'Prozesse und IT-Systeme', i: [['Referenzmodell und geschäftsbereichsspezifische IT-Modelle für Transaktionssysteme', 'Unternehmensbereich Mobility Solutions – UBK-RM, u. a.'], ['Konzernkontenrahmen', 'BCA – Bosch Chart of Accounts'], ['Konsolidierungsplattform', 'einheitliche Plattform intern/extern'], ['Standardisierte Investitionsrechnung und Kauf-/Leasing-Vergleich']] },
  ];
  return (
    <Fig title="Abb. 2.23 · Controllingorganisation der Bosch-Gruppe und Standardisierungstoolbox"
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 61, nach Kümmel/Watterott 2008, S. 248 f. · Lit1.pdf, PDF-Seite 21. Pyramidenschema der Quelle als Ebenenliste; Pfeil „Standardisierte Berichterstattung“ läuft von unten nach oben.</>}>
      <div className="mlv" style={{ display: 'grid', gap: '1rem' }}>
        <div className="mlv-org__panel" style={{ background: 'var(--mlv-sunk)' }}>
          <div className="mlv-org__top" style={{ justifySelf: 'stretch' }}>Bosch-Gruppe</div>
          {levels.map(v => (
            <div key={v.l} style={{ display: 'grid', gap: '0.35rem', gridTemplateColumns: 'minmax(0, 1fr)' }}>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.25rem 0.75rem', alignItems: 'baseline' }}>
                <strong style={{ fontSize: '0.875rem' }}>{v.l}</strong>
                <span style={{ fontSize: '0.8125rem', color: 'var(--mlv-ink-3)' }}>{v.d}</span>
              </div>
              {v.u.length > 0 && <div className="mlv-org__chips">{v.u.map((x, i) => <span key={x + i} className="mlv-chip">{x}</span>)}</div>}
            </div>
          ))}
          <div style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--mlv-ink-2)' }}>↑ Standardisierte Berichterstattung</div>
        </div>
        <div className="mlv-toolbox">
          {box.map(b => (
            <section key={b.h}><h4>{b.h}</h4><ul>{b.i.map(([t, s]) => <li key={t}>{t}{s && <small>({s})</small>}</li>)}</ul></section>
          ))}
          <section className="mlv-toolbox__wide"><h4>Mitarbeiter und Kommunikation</h4><ul><li>Expats als Führungskräfte und Controller in Auslandsgesellschaften, Arbeitsplatztausch, Ausbildung von dezentralen Trainern und Key-usern, Seminare, Workshops, Schulungen, Simulationen, Beratung vor Ort, Einrichtung von Hotlines, E-Learning, Blended Learning, Intranet, Richtlinien, Zentralanweisungen, Leitfäden, Broschüren, Lasten-/Pflichtenhefte, Systembeschreibungen</li></ul></section>
        </div>
      </div>
    </Fig>
  );
}

/* ---------- Organigramm Finanzagentur ---------- */

export function FinanzagenturOrganigramm() {
  const cols = [
    ['Strategie', ['Portfoliomanagement', 'Marktanalyse', 'Financial Engineering']],
    ['Handel & Emissionsgeschäft', ['Front Office Bund', 'Front Office Risikomanagement']],
    ['Kommunikation', ['Unternehmenskommunikation', 'Investor-Management']],
    ['Risikocontrolling', ['Bundeshaushalt', 'Marktpreisrisikocontrolling', 'Marktfolge & Kreditrisikocontrolling']],
    ['Einzelschuldbuch', ['Schuldbuch Bearbeitung', 'Kundenservice']],
    ['Informationstechnologie', ['IT-Strategie, Steuerung & Support', 'Betrieb Rechenzentrum und Netz', 'Großrechner-Anwendungen', 'Anwendungsentwicklung']],
    ['Finanzen', ['Rechnungslegung', 'Recht & Beschaffung', 'Organisations- & Projektmanagement', 'Backoffice']],
  ];
  const ctrl = new Set(['Risikocontrolling', 'Finanzen']);
  return (
    <Fig title="Organisationsstruktur der Finanzagentur (Steckbrief S. 62)"
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, S. 62 · Lit1.pdf, PDF-Seite 22 (bei 260 dpi gelesen). Die Zuordnung der Bereiche zu den Ressorts „GF Markt“ und „GF Überwachung/Marktfolge“ ist im Scan nicht eindeutig lesbar und wird deshalb nicht behauptet. Hervorhebung der Controlling-Orte: Herleitung aus dem Text S. 63.</>}>
      <div className="mlv mlv-org">
        <div className="mlv-org__top">Geschäftsführung</div>
        <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))' }}>
          <div className="mlv-org__unit mlv-org__unit--lead" style={{ textAlign: 'center' }}>GF Markt</div>
          <div className="mlv-org__unit mlv-org__unit--lead" style={{ textAlign: 'center' }}>GF Überwachung/Marktfolge</div>
        </div>
        <div className="mlv-org__label">Stabsstellen und Beauftragte</div>
        <div className="mlv-org__chips">
          {['Sicherheitsmanagement', 'DSB', 'Interne Revision', 'Zentrale Steuerung', 'COB', 'Human Resources'].map(x => (
            <span key={x} className="mlv-chip" style={x === 'Zentrale Steuerung' || x === 'Human Resources' ? { borderColor: 'var(--mlv-tone-line)', background: 'var(--mlv-tone-soft)', color: 'var(--mlv-ink)' } : undefined}>{x}</span>
          ))}
        </div>
        <div className="mlv-org__label">Bereiche</div>
        <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(10rem, 1fr))' }}>
          {cols.map(([h, u]) => (
            <div key={h} className={`mlv-org__unit${ctrl.has(h) ? ' mlv-org__unit--lead' : ''}`}>
              <strong style={{ fontWeight: 620 }}>{h}</strong>
              <ul>{u.map(x => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
        <ul className="mlv-foot-list"><li>DSB Datenschutzbeauftragte/r</li><li>COB Compliancebeauftragte/r</li><li>Hervorgehoben: Orte des strategischen (Zentrale Steuerung), operativen (Finanzen, Risikocontrolling) und Personalcontrollings (Human Resources)</li></ul>
      </div>
    </Fig>
  );
}

/* ---------- Kapitel-3-Auftakt: Buchlandkarte ---------- */

export function BuchLandkarte() {
  return (
    <Fig title="Kapitelfolge des Lehrbuchs (Auftaktseite Kapitel 3)"
      foot={<>Quelle: Horváth/Gleich/Seiter 2015, Auftaktseite Kapitel 3 ohne gedruckte Seitenzahl · Lit1.pdf, PDF-Seite 25. Hervorgehoben ist wie im Original Kapitel 3.</>}>
      <div className="mlv mlv-org" style={{ gap: '0.6rem' }}>
        <div className="mlv-org__unit" style={{ textAlign: 'center' }}><strong>Das Steuerungsproblem</strong> (Kapitel 1)</div>
        <div className="mlv-org__panel" style={{ background: 'var(--mlv-sunk)' }}>
          <div className="mlv-org__unit" style={{ textAlign: 'center', justifySelf: 'center' }}><strong>Das koordinationsbasierte Controllingsystem</strong> (Kapitel 2)</div>
          <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(13rem, 1fr))' }}>
            <div className="mlv-org__top" style={{ justifySelf: 'stretch', fontSize: '0.85rem' }}>Koordination des Planungs- und Kontrollsystems (Kapitel 3)</div>
            <div className="mlv-org__unit" style={{ textAlign: 'center' }}><strong>Koordination des Informationsversorgungssystems</strong> (Kapitel 4)</div>
          </div>
          <div className="mlv-org__row" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(13rem, 1fr))' }}>
            <div className="mlv-org__unit" style={{ textAlign: 'center' }}><strong>Koordination des IT-Systems</strong> (Kapitel 5)</div>
            <div className="mlv-org__unit" style={{ textAlign: 'center' }}><strong>Gesamtorganisation des Controllings</strong> (Kapitel 6)</div>
          </div>
          <div style={{ textAlign: 'center', fontSize: '0.8125rem', fontWeight: 650, color: 'var(--mlv-ink-2)' }}>Rahmen: Corporate Governance (Kapitel 7)</div>
        </div>
      </div>
    </Fig>
  );
}

/* ---------- Teamarbeit: Auftragskopf ---------- */

export function Auftrag({ nr, title, read, status, statusTone = 'ok', children }) {
  return (
    <section className="mlv mlv-fig mlv-brief" aria-label={`Team-Arbeit ${nr}: ${title}`}>
      <div className="mlv-brief__head">
        <span className="mlv-brief__num" aria-hidden="true">{nr}</span>
        <p className="mlv-brief__title">{title}</p>
        <p className="mlv-brief__read">{read}</p>
      </div>
      {status && <p className="mlv-fig__foot" style={{ fontStyle: 'normal' }}><span className={`mlv-tag${statusTone === 'gap' ? ' mlv-tag--own' : ''}`}>{statusTone === 'gap' ? 'Quellenlücke' : 'Quelle im Modul'}</span> {status}</p>}
      {children && <div className="mlv-fig__body">{children}</div>}
    </section>
  );
}
