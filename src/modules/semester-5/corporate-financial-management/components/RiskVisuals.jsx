import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx';
// Kapitel 6 · Risikomanagement (PDF 15, V26-12-14): Rekonstruktionen und Illustrationen.
// Schemata der Folien 8–13 sind mit allen Beschriftungen nachgebaut; die
// Illustrationen zu Risikobegriff, Short Hedge und Wettbewerbseffekt verwenden
// frei gewählte Modellwerte und tragen die Marke „Eigene Illustration“.
import { useState } from 'react';
import { LedgerFigure, Segmented, Kpis } from './LedgerKit.jsx';
import { fmt } from './finance.js';

const ink = 'var(--color-text-primary)';
const soft = 'var(--color-text-secondary)';
const green = 'var(--color-module-green)';

/* ------------------------------------------------------------------ */
/* Folie 3 · symmetrischer und asymmetrischer Risikobegriff            */
/* ------------------------------------------------------------------ */
export function RiskNotion() {
  const [mode, setMode] = useState('sym');
  const W = 640;
  const H = 220;
  const x = (v) => 30 + ((v + 4) / 8) * (W - 60);
  const pdf = (v) => Math.exp(-0.5 * v * v);
  const y = (p) => 170 - p * 130;
  const target = -1.2;
  let curve = '';
  for (let i = 0; i <= 160; i += 1) { const v = -4 + (8 * i) / 160; curve += `${i ? 'L' : 'M'}${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)} `; }
  let tail = `M${x(-4)},${y(0)}`;
  for (let i = 0; i <= 60; i += 1) { const v = -4 + ((target + 4) * i) / 60; tail += ` L${x(v).toFixed(1)},${y(pdf(v)).toFixed(1)}`; }
  tail += ` L${x(target)},${y(0)} Z`;
  return (
    <LedgerFigure
      kicker="Folie 3 · Risikobegriff"
      title="Zwei Sichtweisen auf dasselbe Ergebnis"
      tags={['illustration', 'interaktiv']}
      lead="Gezeigt ist eine beliebige Verteilung möglicher Ergebnisse. Der symmetrische Begriff misst die Streuung in beide Richtungen, der asymmetrische nur das Unterschreiten einer Zielvorgabe."
      summary="Symmetrisch: Standardabweichung als Risikomaß – auch positive Abweichungen zählen. Asymmetrisch: Wahrscheinlichkeit von Verlusten bzw. der Unterschreitung einer Zielvorgabe (Shortfall-Risiko)."
      source="Begriffe: Folie 3. Kurvenform und Lage der Zielvorgabe sind frei gewählt (Illustration)."
    >
      <div className="cfl-controls">
        <Segmented label="Risikobegriff" options={[{ value: 'sym', label: 'Symmetrisch' }, { value: 'asym', label: 'Asymmetrisch' }]} value={mode} onChange={setMode} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={mode === 'sym' ? 'Verteilung mit Streuung plus minus eine Standardabweichung' : 'Verteilung mit schraffierter Fläche unterhalb der Zielvorgabe'}>
        <line className="cfl-axis" x1="30" x2={W - 30} y1={y(0)} y2={y(0)} />
        {mode === 'asym' && <path d={tail} fill="var(--color-error)" opacity="0.35" />}
        {mode === 'sym' && (
          <g>
            <rect x={x(-1)} y={y(1) - 4} width={x(1) - x(-1)} height={y(0) - y(1) + 4} fill="var(--color-accent)" opacity="0.1" />
            <line x1={x(-1)} x2={x(1)} y1={y(0.25)} y2={y(0.25)} stroke="var(--color-accent)" strokeWidth="2" markerStart="url(#cfl-arr-l)" markerEnd="url(#cfl-arr-r)" />
            <text x={x(0)} y={y(0.25) - 8} textAnchor="middle" className="cfl-t-strong" style={{ fill: 'var(--color-accent)' }}>± σ</text>
          </g>
        )}
        <defs>
          <marker id="cfl-arr-r" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0,0 L10,5 L0,10 z" fill="var(--color-accent)" /></marker>
          <marker id="cfl-arr-l" viewBox="0 0 10 10" refX="1" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M10,0 L0,5 L10,10 z" fill="var(--color-accent)" /></marker>
        </defs>
        <path d={curve} fill="none" stroke={ink} strokeWidth="2" />
        <line x1={x(0)} x2={x(0)} y1={y(0)} y2={y(1)} stroke={soft} strokeDasharray="3 3" />
        <text x={x(0)} y={y(0) + 18} textAnchor="middle">Erwartungswert</text>
        {mode === 'asym' && (
          <g>
            <line x1={x(target)} x2={x(target)} y1={y(0)} y2={y(1) + 10} stroke="var(--color-error)" strokeWidth="2" />
            <text x={x(target)} y={y(1) + 4} textAnchor="middle" className="cfl-t-strong" style={{ fill: 'var(--color-on-error-subtle)' }}>Zielvorgabe</text>
            <text x={x(-3.1)} y={y(0.32)} textAnchor="middle" style={{ fill: 'var(--color-on-error-subtle)', fontWeight: 600 }}>Shortfall</text>
          </g>
        )}
        <text x={30} y={H - 8}>← schlechteres Ergebnis</text>
        <text x={W - 30} y={H - 8} textAnchor="end">besseres Ergebnis →</text>
      </ReadingGraphic>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 5 · Rechtliche Notwendigkeit                                   */
/* ------------------------------------------------------------------ */
export function LegalDuties() {
  return (
    <LedgerFigure
      kicker="Folie 5 · Rechtliche Notwendigkeit"
      title="Wer muss was? Vorstand und Aufsichtsrat"
      tags={['quelle']}
      lead="Die Aufgaben beider Organe regeln Aktiengesetz, KonTraG (Gesetz zur Kontrolle und Transparenz im Unternehmensbereich) und TransPuG (Transparenz- und Publizitätsgesetz). Die Quelle nennt jeweils Beispiele („u. a.“)."
      summary="Der Vorstand richtet das Frühwarnsystem ein und berichtet; der Aufsichtsrat kontrolliert Jahresabschluss und Frühwarnsystem – daher hohe Qualifikationsanforderungen."
      source="Folie 5 · Kapitel 6 · V26-12-14. Paragrafenangaben in der Schreibweise der Quelle."
    >
      <div className="cfl-board" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(16rem, 1fr))' }}>
        <div className="cfl-tile">
          <h4>Vorstand · Aufgaben (u. a.)</h4>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'grid', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: soft, lineHeight: 1.45 }}>
            <li><b style={{ color: ink }}>Information des Aufsichtsrats</b> über Pläne der Gesellschaft (Investitionsbudget, Plan Cash Flows etc.) gem. § 90, I AktG.</li>
            <li><b style={{ color: ink }}>Einrichtung eines Frühwarnsystems</b> gem. § 91, II AktG.</li>
            <li><b style={{ color: ink }}>Darstellung der geschäftlichen Risiken</b> im Rahmen des Jahresabschlusses (Lagebericht).</li>
          </ul>
        </div>
        <div className="cfl-tile" style={{ display: 'grid', alignContent: 'center', justifyItems: 'center', textAlign: 'center', gap: 'var(--space-2)', background: 'var(--cfl-id-surface)', borderColor: 'var(--cfl-id-border)' }}>
          <span style={{ fontSize: 'var(--font-size-xs)', fontWeight: 700, letterSpacing: '0.06em', textTransform: 'uppercase', color: 'var(--color-text-muted)' }}>Kontrollbeziehung</span>
          <span style={{ fontSize: 'var(--font-size-md)', fontWeight: 650 }}>Vorstand berichtet → Aufsichtsrat kontrolliert</span>
          <span style={{ fontSize: 'var(--font-size-sm)', color: soft }}>Gegenstand: Jahresabschluss und einzurichtendes Frühwarnsystem</span>
        </div>
        <div className="cfl-tile">
          <h4>Aufsichtsrat · Aufgaben (u. a.)</h4>
          <ul style={{ margin: 0, paddingLeft: '1.1rem', display: 'grid', gap: 'var(--space-2)', fontSize: 'var(--font-size-sm)', color: soft, lineHeight: 1.45 }}>
            <li>Die <b style={{ color: ink }}>Kontrollpflichten</b> erstrecken sich ebenfalls auf den Jahresabschluss sowie das einzurichtende Frühwarnsystem.</li>
            <li><b style={{ color: ink }}>Konsequenz:</b> hohe Anforderungen an die Qualifikation der Aufsichtsratsmitglieder.</li>
          </ul>
        </div>
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 8 · Risikokategorien                                           */
/* ------------------------------------------------------------------ */
const CATS = [
  { t: ['Externe', 'Risiken'], items: ['Markt / Kunde', 'Konkurrenz / Technologie', 'Politik / Gesetzgebung', 'Natürliche Umwelt'], pos: 'tl' },
  { t: ['Leistungs-', 'wirtschaftliche', 'Risiken'], items: ['Beschaffung', 'Logistik', 'Produktion', 'Absatz'], pos: 'tr' },
  { t: ['Finanzwirtschaftliche', 'Risiken'], items: ['Kapitalbeschaffung', 'Überschuldung', 'Liquidität', 'Kundenbonität'], pos: 'bl', fin: true },
  { t: ['Risiken aus', 'Management und', 'Organisation'], items: ['Planung', 'Personal', 'Organisationsstruktur', 'Managementqualität'], pos: 'br' },
];

export function RiskCategories() {
  return (
    <LedgerFigure
      kicker="Folie 8 · Rekonstruktion"
      title="Unternehmensrisiken in vier Kategorien"
      tags={['quelle']}
      lead="Die vier Kategorien enthalten jeweils vier Risikofelder. Die Quelle hebt die finanzwirtschaftlichen Risiken farblich hervor – sie stehen im Fokus der Corporate Finance."
      summary="Extern · leistungswirtschaftlich · finanzwirtschaftlich (Kapitalbeschaffung, Überschuldung, Liquidität, Kundenbonität) · Management und Organisation."
      source="Folie 8 · Kapitel 6. Gruppierung und Beschriftung nach der Folie (dort radial angeordnet); „Natürlich Umwelt“ der Folie als „Natürliche Umwelt“ gelesen."
    >
      <div className="cf-risk-map">
        {CATS.map((c) => (
          <section key={c.pos} className={c.fin ? 'cf-risk-focus' : undefined}>
            <h4>{c.t.join(' ').replace('- ', '')}</h4>
            <ul>{c.items.map(item => <li key={item}>{item}</li>)}</ul>
          </section>
        ))}
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 9 · Risikomanagementprozess                                    */
/* ------------------------------------------------------------------ */
const STEPS = [
  { n: 1, t: 'Identifikation und Klassifikation von Risiken.' },
  { n: 2, t: 'Messung von Risiken.', d: ['Quantifizierung der Verlustwahrscheinlichkeit und der Verlusthöhe.'] },
  { n: 3, t: 'Formulierung einer Risikomanagementstrategie', d: ['abhängig von Managementeinstellung (risikoscheu, risikoneutral oder risikosuchend) und Unternehmensstrategie.'] },
  { n: 4, t: 'Einsatz der Methoden des Risikomanagements.', d: ['Risikovermeidung,', 'Risikoreduktion (z. B. durch Diversifikation).', 'Risikotransfer,', 'Absicherung durch Versicherungen bzw. den Einsatz von Derivaten (Hedging).'] },
];

export function RiskProcess() {
  return (
    <LedgerFigure
      kicker="Folie 9 · Rekonstruktion"
      title="Risikomanagementprozess: vier Schritte, eine Klammer"
      tags={['quelle']}
      lead="Auf der Folie umschließt Schritt 5 alle anderen als senkrechte Leiste: Die Prozesskontrolle begleitet den gesamten Ablauf, statt nur am Ende zu stehen."
      summary="Identifizieren → Messen → Strategie → Methoden einsetzen; Prozesskontrolle über alles. Der Einsatz von Derivaten (Hedging) leitet zu den folgenden Folien über."
      source="Folie 9 · Kapitel 6. Hervorhebung „Einsatz von Derivaten (Hedging)“ wie im Original."
    >
      <div className="cf-risk-control">
        <strong>Schritt 5 · Prozesskontrolle</strong>
        <ol>
          {STEPS.map(s => (
            <li key={s.n}>
              <span>{s.n}</span>
              <b>{s.t}</b>
              {s.d && <ul>
                {s.d.map(d => <li key={d}>{d.includes('Hedging') ? <>Absicherung durch Versicherungen bzw. den <b>Einsatz von Derivaten (Hedging).</b></> : d}</li>)}
              </ul>}
            </li>
          ))}
        </ol>
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 10 · Instrumente des Risikocontrollings                        */
/* ------------------------------------------------------------------ */
const PHASES = [
  { t: 'Risikoidentifikation', i: ['Brainstorming', 'Risikochecklisten', 'Frühaufklärungssysteme', 'Szenarioanalysen'] },
  { t: 'Risikoanalyse & -bewertung', i: ['Risk Maps', 'Sensitivitätsanalysen', 'Scoring-Modelle', 'Entscheidungsbaumverfahren', 'Risikosimulation', 'Cash Flow at Risk', 'Stresstest'] },
  { t: 'Risikodokumentation & -überwachung', i: ['Risikoberichtswesen', 'Risikoerfassungsbögen', 'Risikoabweichungsanalyse'] },
];

export function ControllingInstruments() {
  return (
    <LedgerFigure
      kicker="Folie 10 · Rekonstruktion · Funk/Rossmanith (2011), S. 80"
      title="Instrumente des Risikocontrollings"
      tags={['quelle']}
      lead="Zwei Äste: phasenspezifische Instrumente gehören zu je einer Phase des Prozesses, phasenübergreifende wirken über alle Phasen hinweg."
      summary="Identifikation, Analyse & Bewertung, Dokumentation & Überwachung – plus Budgetierung, Risikobudgets, risikoorientierte Performance-Maße und risikointegrierte Balanced Scorecard."
      source="Folie 10 · Kapitel 6 · dort: Funk/Rossmanith (2011), S. 80."
    >
      <div className="cf-risk-tools">
        <h4>Phasenspezifische Instrumente</h4>
        <div>
          {PHASES.map(phase => (
            <div key={phase.t}>
              <b>{phase.t}</b>
              <ul>{phase.i.map(item => <li key={item}>{item}</li>)}</ul>
            </div>
          ))}
        </div>
        <h4>Phasenübergreifende Instrumente</h4>
        <ul>
          <li>Risikoorientierte Budgetierung</li>
          <li>Risikobudgets</li>
          <li>Risikoorientierte Performance-Maße</li>
          <li>Risikointegrierte Balanced Scorecard</li>
        </ul>
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 11 · Anforderungen an ein ganzheitliches Risikomanagement      */
/* ------------------------------------------------------------------ */
const PILLARS = [
  { t: 'Risikoerkennung & Risikoanalyse', i: ['Schaffung eines unternehmensweiten Risikobewusstseins', 'Durchführung einer Risikoinventur (interne und externe Risiken)', 'Risikobewertung (Wahrscheinlichkeit, Schadenausmaß, Interdependenzen)'] },
  { t: 'Risikokommunikation', i: ['Festlegung von Berichtsstrukturen', 'Definition von Berichtssendern und -empfängern', 'Festlegung von Berichtszyklen und Schwellenwerten', 'Ad-hoc Berichterstattung (Definition von Berichtsauslösern)'] },
  { t: 'Risikosteuerung & Verantwortlichkeiten', i: ['Festlegung einer Risikostrategie', 'Auswahl risikosteuernder Instrumente und Maßnahmen', 'Bestimmung von Risikoverantwortlichen', 'Regelung der Verantwortlichen hinsichtlich der Maßnahmen'] },
  { t: 'Risikomanagement-Organisation & Überwachung', i: ['Aufbau einer Risikomanagement-Organisation: Ernennung von Risikomanagern, Etablierung eines Risikoausschusses etc.', 'Prüfung durch die Interne Revision', 'Prüfung durch den Jahresabschlussprüfer'] },
];

export function RequirementsHouse() {
  return (
    <LedgerFigure
      kicker="Folie 11 · Rekonstruktion · Diederichs (2012), S. 48"
      title="Anforderungen an ein ganzheitliches Risikomanagement"
      tags={['quelle']}
      lead="Drei Treiber oben bündeln sich in vier Anforderungsfeldern; alle zielen auf ein gemeinsames Fundament."
      summary="Ziel: Sicherung des Unternehmensbestands durch Transparenz, Risikobewusstsein und geeignete Maßnahmen."
      source="Folie 11 · Kapitel 6 · dort: Diederichs (2012), S. 48."
    >
      <div style={{ display: 'grid', gap: 'var(--space-2)', gridTemplateColumns: 'repeat(auto-fit, minmax(11rem, 1fr))', marginBottom: 'var(--space-2)' }}>
        {['Betriebswirtschaftliche Notwendigkeit', 'Gesetzliche Verpflichtung', 'Anforderungen der Wirtschaftsprüfer'].map((d) => (
          <div key={d} style={{ padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', background: 'var(--color-bg-elevated)', textAlign: 'center', fontWeight: 650, fontSize: 'var(--font-size-sm)' }}>{d}</div>
        ))}
      </div>
      <div aria-hidden="true" style={{ textAlign: 'center', color: 'var(--color-text-muted)', lineHeight: 1 }}>▼</div>
      <div style={{ margin: 'var(--space-2) 0', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', background: 'var(--color-accent)', color: 'var(--color-text-inverse)', textAlign: 'center', fontWeight: 700 }}>Anforderungen an ein ganzheitliches Risikomanagement</div>
      <div style={{ display: 'grid', gap: 'var(--space-2)', gridTemplateColumns: 'repeat(auto-fit, minmax(12rem, 1fr))' }}>
        {PILLARS.map((p) => (
          <div key={p.t} className="cfl-tile" style={{ padding: 'var(--space-3)' }}>
            <h4 style={{ textTransform: 'none', letterSpacing: 0, fontSize: 'var(--font-size-sm)', color: ink, marginBottom: 'var(--space-2)' }}>{p.t}</h4>
            <ul style={{ margin: 0, paddingLeft: '1rem', fontSize: 'var(--font-size-sm)', color: soft, display: 'grid', gap: 3, lineHeight: 1.4 }}>
              {p.i.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 'var(--space-2)', padding: 'var(--space-3)', borderRadius: 'var(--radius-md)', background: 'var(--cfl-id-surface)', border: '1px solid var(--cfl-id-border)', textAlign: 'center', fontSize: 'var(--font-size-sm)' }}>
        <b>Ziel:</b> Sicherung des Unternehmensbestands durch Transparenz, Risikobewusstsein und geeignete Maßnahmen
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 13 · Derivate                                                  */
/* ------------------------------------------------------------------ */
export function DerivativesTree() {
  const box = (label, sub, tone, strong) => (
    <div style={{ borderRadius: 'var(--radius-md)', overflow: 'hidden', border: `1px solid ${tone}` }}>
      <div style={{ padding: '0.6rem 0.75rem', background: strong ? tone : `color-mix(in srgb, ${tone} 16%, var(--learning-sheet-bg))`, color: strong ? 'var(--color-text-inverse)' : ink, fontWeight: 650, textAlign: 'center' }}>{label}</div>
      {sub && <div style={{ padding: '0.35rem 0.75rem', background: 'var(--color-bg-elevated)', fontSize: 'var(--font-size-sm)', textAlign: 'center', color: soft }}>{sub}</div>}
    </div>
  );
  const leaf = (t) => <div style={{ padding: '0.5rem', borderRadius: 'var(--radius-sm)', background: 'color-mix(in srgb, var(--color-accent) 12%, var(--learning-sheet-bg))', border: '1px solid var(--color-accent-ring)', textAlign: 'center', fontSize: 'var(--font-size-sm)', fontWeight: 600 }}>{t}</div>;
  return (
    <LedgerFigure
      kicker="Folie 13 · Rekonstruktion"
      title="Kassamarkt und Terminmarkt: Wann wird erfüllt, wer muss erfüllen?"
      tags={['quelle']}
      lead="Erstes Kriterium ist der Zeitpunkt der Erfüllung, zweites die Erfüllungspflicht. Daraus ergeben sich vier Derivatgruppen."
      summary="Unbedingt (Futures, Forwards): Erfüllungspflicht für beide Parteien. Bedingt (Optionen): Erfüllungspflicht für eine Partei."
      source="Folie 13 · Kapitel 6. Anführungszeichen bei „Individuelle“ Optionen wie im Original."
    >
      <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
        {box('Kassamärkte', 'Sofortige Erfüllung des Geschäfts', green, true)}
        <div aria-hidden="true" style={{ textAlign: 'center', color: 'var(--color-warning)', fontWeight: 700 }}>⇅</div>
        {box('Terminmärkte', 'Verpflichtung entsteht bei Kontraktabschluss, Erfüllung erfolgt später', 'var(--color-accent)', true)}
        <div style={{ display: 'grid', gap: 'var(--space-3)', gridTemplateColumns: 'repeat(auto-fit, minmax(15rem, 1fr))', marginTop: 'var(--space-2)' }}>
          <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
            {box('Unbedingte Termingeschäfte', 'Erfüllungspflicht für beide Parteien', 'var(--color-accent)')}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>{leaf('Standardisierte Futures')}{leaf('Forwards')}</div>
          </div>
          <div style={{ display: 'grid', gap: 'var(--space-2)' }}>
            {box('Bedingte Termingeschäfte', 'Erfüllungspflicht für eine Partei', 'var(--color-accent)')}
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--space-2)' }}>{leaf('Standardisierte Optionen')}{leaf('„Individuelle“ Optionen')}</div>
          </div>
        </div>
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 15 · Short Hedge (Illustration)                                */
/* ------------------------------------------------------------------ */
export function ShortHedgeOffset() {
  const [move, setMove] = useState(-10);
  const [ratio, setRatio] = useState(1);
  const kassa = move;
  const future = -move * ratio;
  const net = kassa + future;
  const W = 640;
  const zero = 104;
  const sc = 3.1;
  const bar = (x, v, label, tone) => (
    <g>
      <rect x={x} y={v >= 0 ? zero - v * sc : zero} width="120" height={Math.max(1.5, Math.abs(v) * sc)} rx="4" fill={tone} opacity="0.8" />
      <text x={x + 60} y={v >= 0 ? zero - v * sc - 8 : zero + Math.abs(v) * sc + 18} textAnchor="middle" className="cfl-t-mono cfl-t-strong">{`${v > 0 ? '+' : ''}${fmt(v, 0)}`}</text>
      <text x={x + 60} y="204" textAnchor="middle">{label}</text>
    </g>
  );
  return (
    <LedgerFigure
      kicker="Zu Folien 15 und 17 · eigenes Zahlenbeispiel"
      title="Short Hedge: Kursverlust im Basiswert, Gewinn aus verkauften Futures"
      tags={['illustration', 'interaktiv']}
      lead="Eine Bestandsposition wird mit einem Short Future abgesichert. Wähle die Kursänderung des Basiswerts und die Hedge-Ratio. Annahme: Future und Basiswert bewegen sich gleich (Pure Hedge, kein Basisrisiko)."
      summary="Bei Hedge-Ratio 1 gleicht der Futuregewinn den Kassaverlust genau aus – aber auch einen Kursgewinn. Hedging eliminiert das Preisänderungsrisiko in beide Richtungen."
      source="Begriffe: Folien 15 und 17. Zahlen in Geldeinheiten frei gewählt; kein Quellenbeispiel."
    >
      <div className="cfl-controls">
        <Segmented label="Kurs des Basiswerts" options={[-20, -10, 0, 10, 20].map((v) => ({ value: v, label: `${v > 0 ? '+' : ''}${v}` }))} value={move} onChange={setMove} />
        <Segmented label="Hedge-Ratio" options={[0, 0.5, 1].map((v) => ({ value: v, label: fmt(v, v % 1 ? 1 : 0) }))} value={ratio} onChange={setRatio} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} 214`} role="img" aria-label={`Kassa ${kassa}, Future ${future}, Gesamt ${net}`}>
        <line className="cfl-axis" x1="20" x2={W - 20} y1={zero} y2={zero} />
        {bar(60, kassa, 'Kassaposition (Bestand)', 'var(--color-text-muted)')}
        {bar(260, future, 'Short Future', 'var(--color-accent)')}
        {bar(460, net, 'Gesamtposition', green)}
        <text x="230" y={zero - 4} textAnchor="middle" className="cfl-t-mono" style={{ fontSize: 18 }}>+</text>
        <text x="430" y={zero - 4} textAnchor="middle" className="cfl-t-mono" style={{ fontSize: 18 }}>=</text>
      </ReadingGraphic>
      <Kpis items={[
        { label: 'Ergebnis Kassaposition', value: `${kassa > 0 ? '+' : ''}${fmt(kassa, 0)}` },
        { label: `Ergebnis Short Future · Ratio ${fmt(ratio, ratio % 1 ? 1 : 0)}`, value: `${future > 0 ? '+' : ''}${fmt(future, 0)}` },
        { label: 'Gesamtergebnis', value: `${net > 0 ? '+' : ''}${fmt(net, 0)}`, key: true },
      ]} />
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 19 · Wettbewerbseffekt (Illustration)                          */
/* ------------------------------------------------------------------ */
export function CompetitionHedge() {
  const [phase, setPhase] = useState('up');
  const up = phase === 'up';
  const W = 640;
  const base = 170;
  const sc = 9;
  const bars = [
    { t: 'Wettbewerber (ohne Hedge)', v: 5, note: 'Inputpreis wird an Kunden weitergegeben' },
    { t: 'Unternehmen mit Hedge', v: up ? 11 : -1, note: up ? 'Einkauf zum alten, niedrigen Terminpreis' : 'Einkauf zum alten, hohen Terminpreis' },
  ];
  return (
    <LedgerFigure
      kicker="Zu Folie 19 · eigenes Zahlenbeispiel"
      title="Warum Hedging im Wettbewerb die Volatilität erhöhen kann"
      tags={['illustration', 'interaktiv']}
      lead="Annahmen der Folie: wettbewerbsintensive Branche, Inputpreisänderungen werden an Kunden weitergegeben, Hedging über unbedingte Termingeschäfte, Wettbewerber hedgen nicht. Die Margen in Prozent sind frei gewählt."
      summary="Steigen die Inputpreise, steigt die Marge des hedgenden Unternehmens deutlich; fallen sie, fällt sie deutlich. Ergebnis laut Quelle: höhere Volatilität durch Hedging."
      source="Annahmen und Folge: Folie 19. Margenwerte 5 %, 11 % und −1 % sind eine Illustration, keine Quellenwerte."
    >
      <div className="cfl-controls">
        <Segmented label="Phase" options={[{ value: 'up', label: 'Inputpreise steigen' }, { value: 'down', label: 'Inputpreise fallen' }]} value={phase} onChange={setPhase} />
      </div>
      <ReadingGraphic className="cfl-svg" viewBox={`0 0 ${W} 250`} role="img" aria-label={`Marge Wettbewerber 5 Prozent, Marge hedgendes Unternehmen ${up ? 11 : -1} Prozent`}>
        <line className="cfl-axis" x1="20" x2={W - 20} y1={base} y2={base} />
        <line x1="20" x2={W - 20} y1={base - 5 * sc} y2={base - 5 * sc} stroke="var(--learning-grid-line)" strokeDasharray="4 4" />
        <text x={W - 20} y={base - 5 * sc - 6} textAnchor="end" style={{ fontSize: 11 }}>Branchenmarge</text>
        {bars.map((b, i) => {
          const x = 110 + i * 260;
          return (
            <g key={b.t}>
              <rect x={x} y={b.v >= 0 ? base - b.v * sc : base} width="150" height={Math.abs(b.v) * sc} rx="4" fill={i ? 'var(--color-accent)' : 'var(--color-text-muted)'} opacity="0.8" />
              <text x={x + 75} y={b.v >= 0 ? base - b.v * sc - 8 : base + Math.abs(b.v) * sc + 16} textAnchor="middle" className="cfl-t-mono cfl-t-strong">{`${fmt(b.v, 0)} %`}</text>
              <text x={x + 75} y="214" textAnchor="middle" className="cfl-t-strong">{b.t}</text>
              <text x={x + 75} y="232" textAnchor="middle" style={{ fontSize: 11 }}>{b.note}</text>
            </g>
          );
        })}
      </ReadingGraphic>
    </LedgerFigure>
  );
}
