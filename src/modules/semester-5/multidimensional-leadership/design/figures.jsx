import { useState } from 'react';
import { MlFigure } from './MlTopic.jsx';

// Authored key graphics for Multidimensional Leadership. Every label and
// number comes from the topic text it sits in; the figure note names the
// source pages and marks own condensations or derivations.

const fmt = n => n.toLocaleString('de-DE');

/* ------------------------------------------------------------------ 01 */
export function MlDefizitMap() {
  const lanes = [
    { test: 'Kann er mit dem Modell arbeiten? Nein.', gap: 'Könnensdefizit', task: 'Ergänzungsaufgaben', tone: 'accent', points: ['Umfang, Inhalt und Ergebnis nicht insgesamt einschätzbar', 'oder: unabhängiger zweiter Blick erwünscht', 'oder: höhere Instanz erzwingt Ergänzung'] },
    { test: 'Kann er und will er? Ja – aber die Zeit fehlt.', gap: 'Kapazitätsdefizit', task: 'Entlastungsaufgaben', tone: 'teal', points: ['Delegation: besser, schneller, weniger aufwändig', 'Berichtswesen, Abweichungsanalyse', 'Methodenhoheit über Planungsverfahren'] },
    { test: 'Will er mit dem Modell arbeiten? Nein.', gap: 'Wollensdefizit', task: 'Begrenzungsaufgaben', tone: 'ink', points: ['Sonderfall der Ergänzung', 'Controller als „Hüter der ökonomischen Moral“'] },
  ];
  return (
    <MlFigure
      title="Vom Defizit des Managers zur Aufgabe des Controllers"
      note={<><strong>Eigene Verdichtung</strong> von S 7 (Rollen nach Weber/Schäffer 2016) und S 12 (Aufgabentypen, in Anlehnung an Weber/Schäffer 2016) · Skript 1 · PDF-Seiten 8 und 13. Die Ergebnisverantwortung bleibt in allen drei Fällen beim Manager.</>}
    >
      <div className="mlx-roles">
        <div className="mlx-tile mlx-tile--accent"><span className="mlx-tile__kicker">Manager</span><p className="mlx-tile__title">Ergebnisverantwortung</p><p className="mlx-tile__text">Cost, Service, Profit Center; strategische Erfolgspositionen</p></div>
        <div className="mlx-roles__overlap"><span>Controlling</span><small>gemeinsame Schnittmenge</small></div>
        <div className="mlx-tile mlx-tile--teal"><span className="mlx-tile__kicker">Controller</span><p className="mlx-tile__title">Transparenzverantwortung</p><p className="mlx-tile__text">Lotse zum Gewinn: Informations-, Entscheidungs-, Koordinations-Service; Planungsmoderator</p></div>
      </div>
      <p className="mlx-fig__lead">Ausgangspunkt: Eine Entscheidung soll durch ein rationales Modell unterstützt werden.</p>
      <div className="mlx-lanes">
        {lanes.map(l => (
          <div key={l.gap} className="mlx-lane">
            <p className="mlx-lane__test">{l.test}</p>
            <div className="mlx-arrow" aria-hidden="true">↓</div>
            <div className={`mlx-tile mlx-tile--${l.tone}`}>
              <span className="mlx-tile__kicker">{l.gap}</span>
              <p className="mlx-tile__title">{l.task}</p>
              <ul>{l.points.map(p => <li key={p}>{p}</li>)}</ul>
            </div>
          </div>
        ))}
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 02 */
export function MlEvaLevers() {
  const levers = [
    { term: 'NOPAT', name: 'Leistungsrentabilität steigern', items: ['Kostensenkung', 'Preiserhöhung', 'Volumensteigerung'], tone: 'accent' },
    { term: 'Kapital', name: 'Kapitalproduktivität erhöhen', items: ['Vorrats- und Forderungsmanagement', 'nicht betriebsnotwendiges Anlagevermögen veräußern'], tone: 'teal' },
    { term: 'WACC', name: 'Kapitalkosten senken', items: ['Finanzierungsstruktur optimieren', 'kapitalmarktorientierte Ausschüttungspolitik', 'risikooptimierende Investitionspolitik'], tone: 'ink' },
    { term: 'Spread', name: 'Portfolio optimieren', items: ['wachsen, wo die Kapitalrendite nachhaltig über den Kapitalkosten liegt', 'Desinvestitionen'], tone: 'warn' },
  ];
  return (
    <MlFigure
      title="Wo die vier Werthebel in der EVA-Formel ansetzen"
      note={<><strong>Eigene Zuordnung</strong> der vier Werthebel (S 30) zu den Termen der EVA-Formel (S 25) · Skript 1 · PDF-Seiten 26 und 31. MVA = Σ EVA<sub>t</sub> / (1 + k)<sup>t</sup> verdichtet die künftigen EVA zu einer Gesamtwertgröße.</>}
    >
      <p className="mlx-equation" aria-label="EVA gleich NOPAT minus WACC mal Kapital">
        <span>EVA</span><i>=</i><span data-k="NOPAT">NOPAT</span><i>−</i><span data-k="WACC">WACC</span><i>·</i><span data-k="Kapital">Kapital</span>
      </p>
      <div className="mlx-grid4">
        {levers.map(l => (
          <div key={l.name} className={`mlx-tile mlx-tile--${l.tone}`}>
            <span className="mlx-tile__kicker">wirkt auf {l.term}</span>
            <p className="mlx-tile__title">{l.name}</p>
            <ul>{l.items.map(i => <li key={i}>{i}</li>)}</ul>
          </div>
        ))}
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 03 */
const LOOPS = {
  strategisch: {
    label: 'Strategisches Controlling',
    ziel: 'Existenzsicherung',
    planung: ['Engpassorientierung', 'Potenzialorientierung'],
    steuerung: ['Anpassung an', 'operatives Controlling'],
    info: ['Strategisches', 'Berichtwesen'],
    source: 'PDF-Seite 41 · S 40',
  },
  operativ: {
    label: 'Operatives Controlling',
    ziel: 'Gewinnmaximierung',
    planung: ['Erträge / Absatz', 'Kosten / Verbräuche'],
    steuerung: ['Gewinnsteuerung'],
    info: ['Berichtwesen /', 'Maßnahmen'],
    source: 'PDF-Seite 42 · S 41',
  },
};

function LoopSvg({ v, uid }) {
  const box = (x, y, w, h, title, lines, strong) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx="12" fill={strong ? 'var(--mlx-tint-strong)' : 'var(--learning-inset-bg)'} stroke={strong ? 'var(--mlx-ink)' : 'var(--learning-inset-border)'} strokeWidth="1.5" />
      <text x={x + w / 2} y={y + 24} textAnchor="middle" fontSize="15" fontWeight="650">{title}</text>
      {lines.map((l, i) => <text key={l} x={x + w / 2} y={y + 45 + i * 18} textAnchor="middle" fontSize="13" className="t-sec">{l}</text>)}
    </g>
  );
  const node = (cx, cy, label) => (
    <g>
      <circle cx={cx} cy={cy} r="27" fill="var(--learning-sheet-bg)" stroke="var(--mlx-ink)" strokeWidth="1.5" />
      <text x={cx} y={cy + 5} textAnchor="middle" fontSize="13" fontWeight="700" className="t-ink t-mono">{label}</text>
    </g>
  );
  const m = `${uid}-arr`;
  return (
    <svg className="mlx-svg" viewBox="0 0 760 430" role="img" aria-label={`Regelkreis ${v.label}: Zielsetzung ${v.ziel}, Planung, Soll, Steuerung, Ist, Analyse, zurück zur Planung; Information in der Mitte.`} style={{ minWidth: 600 }}>
      <defs>
        <marker id={m} viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="var(--mlx-ink)" />
        </marker>
      </defs>
      {box(10, 40, 170, 92, 'Zielsetzung', ['durch Unternehmensleitung', v.ziel], true)}
      {box(230, 30, 200, 100, 'Planung', v.planung)}
      {node(540, 80, 'SOLL')}
      {box(560, 175, 190, 92, 'Steuerung', v.steuerung)}
      {node(540, 360, 'IST')}
      {box(230, 310, 200, 92, 'Analyse', ['Soll-IST-Vergleich'])}
      {box(270, 170, 150, 92, 'Information', v.info, true)}
      <g stroke="var(--mlx-ink)" strokeWidth="1.8" fill="none">
        <path d="M180 86 L226 86" markerEnd={`url(#${m})`} />
        <path d="M430 80 L509 80" markerEnd={`url(#${m})`} />
        <path d="M567 92 Q610 120 640 172" markerEnd={`url(#${m})`} />
        <path d="M640 267 Q610 330 568 352" markerEnd={`url(#${m})`} />
        <path d="M512 360 L434 358" markerEnd={`url(#${m})`} />
        <path d="M230 356 Q150 300 150 220 Q150 150 226 118" markerEnd={`url(#${m})`} />
      </g>
      <g stroke="var(--mlx-ink)" strokeWidth="1.4" strokeDasharray="5 4" fill="none">
        <path d="M330 167 L330 134" markerEnd={`url(#${m})`} markerStart={`url(#${m})`} />
        <path d="M330 265 L330 306" markerEnd={`url(#${m})`} markerStart={`url(#${m})`} />
        <path d="M423 216 L556 220" markerEnd={`url(#${m})`} markerStart={`url(#${m})`} />
      </g>
    </svg>
  );
}

export function MlControlLoops() {
  const [mode, setMode] = useState('strategisch');
  const v = LOOPS[mode];
  return (
    <MlFigure
      title="Ein Regelkreis, zwei Belegungen: strategisch und operativ"
      note={<><strong>Zusammenführung</strong> der beiden Quellregelkreise (PDF-Seiten 41–42 · S 40–41 · in Anlehnung an dasWirtschaftslexikon.com, 18.08.2016). Pfeile wie in der Quelle: Zielsetzung → Planung → SOLL → Steuerung → IST → Analyse → Planung; Information ist mit Planung, Steuerung und Analyse wechselseitig verbunden. Die Tabelle gibt beide Belegungen vollständig wieder.</>}
    >
      <div className="mlx-seg mlx-figure-seg-wide" role="group" aria-label="Regelkreis wählen">
        {Object.entries(LOOPS).map(([k, l]) => (
          <button key={k} type="button" className="mlx-btn" aria-pressed={mode === k} onClick={() => setMode(k)}>{l.label}</button>
        ))}
      </div>
      <div className="mlx-scroll mlx-loop-wide"><LoopSvg v={v} uid={`mlloop-${mode}`} /></div>
      <ol className="mlx-loop-seq" aria-label="Kreisfolge">
        {['Zielsetzung', 'Planung', 'SOLL', 'Steuerung', 'IST', 'Analyse'].map(s => <li key={s}>{s}</li>)}
        <li className="mlx-loop-seq__back">↺ zurück zur Planung · Information verbindet Planung, Steuerung und Analyse</li>
      </ol>
      <div className="mlx-table" role="table" aria-label="Vergleich der beiden Regelkreise">
        <div role="row" className="mlx-table__head"><span role="columnheader">Station</span><span role="columnheader">Strategisch · S 40</span><span role="columnheader">Operativ · S 41</span></div>
        {[
          ['Zielsetzung durch Unternehmensleitung', 'Existenzsicherung', 'Gewinnmaximierung'],
          ['Planung', 'Engpassorientierung, Potenzialorientierung', 'Erträge / Absatz, Kosten / Verbräuche'],
          ['Steuerung', 'Anpassung an operatives Controlling', 'Gewinnsteuerung'],
          ['Analyse', 'Soll-IST-Vergleich', 'Soll-IST-Vergleich'],
          ['Information', 'Strategisches Berichtwesen', 'Berichtwesen / Maßnahmen'],
        ].map(r => (
          <div role="row" key={r[0]}><span role="cell">{r[0]}</span><span role="cell">{r[1]}</span><span role="cell">{r[2]}</span></div>
        ))}
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 04 */
export function MlLeadershipConditions() {
  return (
    <MlFigure
      title="Bedingungsmodell des Führungserfolgs"
      note={<><strong>Quelle:</strong> Leadership: Führungspersönlichkeit · Folie 23 · Lutz von Rosenstiel, Führung, in Schuler (Hrsg.), Lehrbuch der Personalpsychologie 2006, S. 353–384 · gemäß Folie. Wirkrichtungen wie im Quellschema: Situation → Person, Situation → Verhalten, Person → Verhalten, Verhalten → Erfolg. Begriffe in Anführungszeichen sind Quellwortlaut.</>}
    >
      <div className="mlx-cond">
        <div className="mlx-tile mlx-tile--accent mlx-cond__sit">
          <span className="mlx-tile__kicker">wirkt auf Person und Verhalten</span>
          <p className="mlx-tile__title">Führungssituation</p>
          <ul>
            <li>Kultur und politisches System des Landes</li>
            <li>Branchenzugehörigkeit</li>
            <li>Unternehmensverfassung und rechtlicher Rahmen</li>
            <li>Organisationsstruktur und -kultur</li>
            <li>Funktion: Produktion, Finanzierung, Marketing, Personal etc.</li>
            <li>Größe, Struktur und Klima der Gruppe</li>
            <li>Persönlichkeitsmerkmale der Gruppenmitglieder</li>
            <li>Machtbasis und Legitimierung der Führenden</li>
          </ul>
        </div>
        <div className="mlx-arrow mlx-cond__a1" aria-hidden="true">→</div>
        <div className="mlx-tile mlx-tile--ink mlx-cond__per">
          <span className="mlx-tile__kicker">wirkt auf das Verhalten</span>
          <p className="mlx-tile__title">Person des Führenden</p>
          <ul>
            <li>Intelligenz</li>
            <li>„Dekoratives prozedurales Wissen“</li>
            <li>„Big Five“</li>
            <li>Soziale Kompetenz</li>
          </ul>
        </div>
        <div className="mlx-arrow mlx-cond__a2" aria-hidden="true">↓</div>
        <div className="mlx-tile mlx-tile--ink mlx-cond__beh">
          <span className="mlx-tile__kicker">wirkt auf den Erfolg</span>
          <p className="mlx-tile__title">Führungsverhalten</p>
          <ul>
            <li>Autoritärer versus kooperativer Führungsstil</li>
            <li>Dimensionen des Führungsverhaltens</li>
            <li>Interpretation der Führungsrolle</li>
            <li>Verstärkung des erwünschten Geführtenverhaltens</li>
            <li>Transaktionale und transformationale Führung</li>
            <li>Vorbildverhalten</li>
            <li>Symbolische Führung</li>
          </ul>
        </div>
        <div className="mlx-arrow mlx-cond__a3" aria-hidden="true">→</div>
        <div className="mlx-tile mlx-tile--teal mlx-cond__res">
          <span className="mlx-tile__kicker">drei Gruppen · Tabelle unten</span>
          <p className="mlx-tile__title">Führungserfolg</p>
          <ul>
            <li>Geführtenverhalten</li>
            <li>„Effizient“ · disaggregiert</li>
            <li>„Effizient“ · aggregiert</li>
          </ul>
        </div>
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 05 */
export function MlValueLogics() {
  return (
    <MlFigure
      title="Bestand oder Strom: drei Wege, Wert gegen Kapitalkosten zu messen"
      note={<><strong>Eigene Gegenüberstellung</strong> der Quellformeln aus Weber/Schäffer 2016, S. 185–191 (PDF-Seiten 5–11). Die Spread-Schreibweise des CVA ist in diesem Topic als Überleitung CVA = BIB · (CFROI − WACC) gedruckt; EVA als Kapital mal Spread ebenso.</>}
    >
      <div className="mlx-split">
        <div className="mlx-tile mlx-tile--accent">
          <span className="mlx-tile__kicker">Bestandsgröße · heute</span>
          <p className="mlx-tile__title">Entity-DCF</p>
          <p className="mlx-formula">V₀ = Σ FCF<sub>t</sub>/(1+WACC)<sup>t</sup> + RW<sub>n</sub>/(1+WACC)<sup>n</sup></p>
          <p className="mlx-tile__text">Gesamtkapitalwert minus Fremdkapitalwert = Eigenkapitalwert. Der Restwert wird vom Planungshorizont erneut auf heute abgezinst.</p>
        </div>
        <div className="mlx-tile mlx-tile--ink">
          <span className="mlx-tile__kicker">Stromgrößen · je Periode</span>
          <p className="mlx-tile__title">Übergewinn nach Kapitalkosten</p>
          <p className="mlx-formula">EVA = Kapital · (NOPAT-Rendite − WACC)</p>
          <p className="mlx-formula">CVA = BIB · (CFROI − WACC)</p>
          <p className="mlx-tile__text">Positiver Spread: Die Periode verdient mehr als die Kapitalkosten. Ein positiver periodischer Übergewinn erfasst nur einen Teil der Unternehmenswertänderung.</p>
        </div>
      </div>
      <div className="mlx-tile mlx-tile--warn" style={{ marginTop: '0.75rem' }}>
        <span className="mlx-tile__kicker">relativ ≠ absolut</span>
        <p className="mlx-tile__text"><strong>CFROI</strong> ist eine Rendite, <strong>CVA</strong> ein absoluter Betrag. Eine Investition, deren Rendite über dem WACC liegt, erhöht den CVA – auch wenn sie den bisherigen Durchschnitts-CFROI senkt. Sie deshalb abzulehnen, wäre die im Kapitel genannte Falle.</p>
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 06 */
export function MlReportCompass() {
  const rows = [
    { trigger: 'Fester Zeitpunkt', type: 'Standardbericht', use: 'passt häufig zu diagnostischer Nutzung', share: '50 %' },
    { trigger: 'Über- oder Unterschreiten eines Schwellenwerts', type: 'Abweichungsbericht', use: 'eignet sich häufig für interaktive Nutzung – verlangt starke Selektion', share: '21 %' },
    { trigger: 'Fallweise Anforderung des Managements', type: 'Bedarfsbericht', use: 'konkreter Analysebedarf über Standard und Abweichung hinaus', share: '23 %' },
  ];
  return (
    <MlFigure
      title="Der Auslöser bestimmt den Berichtstyp, die Nutzung seine Gestalt"
      note={<><strong>Verdichtung</strong> aus Weber/Schäffer 2016, Kapitel 9: Berichtstypen S. 239–240, Nutzungsarten S. 252–255. Arbeitszeitanteile: Abb. 9-2, WHU Controller Panel 2015 (Sonstige 6 %) – historischer Befund, keine Sollvorgabe.</>}
    >
      <div className="mlx-flowrows">
        <div className="mlx-flowrows__head" aria-hidden="true"><span>Auslöser</span><span /><span>Berichtstyp</span><span /><span>Nutzung</span><span>Arbeitszeit 2015</span></div>
        {rows.map(r => (
          <div key={r.type} className="mlx-flowrow">
            <span className="mlx-flowrow__cell">{r.trigger}</span>
            <span className="mlx-arrow" aria-hidden="true">→</span>
            <span className="mlx-flowrow__cell mlx-flowrow__cell--strong">{r.type}</span>
            <span className="mlx-arrow" aria-hidden="true">→</span>
            <span className="mlx-flowrow__cell">{r.use}</span>
            <span className="mlx-flowrow__share"><b className="mlx-num">{r.share}</b><span className="mlx-mini"><span style={{ width: r.share }} /></span></span>
          </div>
        ))}
      </div>
      <p className="mlx-fig__lead" style={{ marginTop: '1rem' }}>Ausgangspunkt bleiben Berichtszweck und beabsichtigte Informationsnutzung; Inhalt, Form, Termin, Empfänger und Träger müssen dazu passen.</p>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 07 */
export function MlMasterBudget() {
  const max = 3200000;
  const steps = [
    { label: 'Erlöse der Absatzmengen', sub: '16.000 FP · 150 € + 4.000 FP · 200 €', from: 0, to: 3200000, kind: 'pos' },
    { label: 'Kosten der Absatzmengen', sub: '525.000 Anfangsbestand + 2.485.000 Produktion − 574.500 Endbestand Endprodukte', from: 764500, to: 3200000, kind: 'neg', value: -2435500 },
    { label: 'Bruttogewinn', sub: 'Zwischensumme', from: 0, to: 764500, kind: 'sum' },
    { label: 'Betriebskosten', sub: 'F&E 30.000 · Marketing 160.000 · Vertrieb 100.000 · Kundendienst 60.000 · Verwaltung 322.000', from: 92500, to: 764500, kind: 'neg', value: -672000 },
    { label: 'Budgetierter Gewinn', sub: 'Abb. 11-16', from: 0, to: 92500, kind: 'sum' },
  ];
  return (
    <MlFigure
      title="X-presso: vom Absatzbudget zum budgetierten Gewinn"
      note={<><strong>Werte</strong> aus Abb. 11-6, 11-14, 11-15 und 11-16 · Weber/Schäffer 2016, S. 309–312 · PDF-Seiten 8–13. Balkenlängen sind maßstäblich zu 3.200.000 Euro. Die Produktionskosten von 2.485.000 Euro setzen sich aus Material 1.625.000, Fertigungslöhnen 260.000 und Fertigungsgemeinkosten 600.000 Euro zusammen.</>}
    >
      <ol className="mlx-fall">
        {steps.map(s => {
          const value = s.value ?? s.to - s.from;
          return (
            <li key={s.label} className={`mlx-fall__row mlx-fall__row--${s.kind}`}>
              <div className="mlx-fall__text"><span className="mlx-fall__label">{s.label}</span><span className="mlx-fall__sub">{s.sub}</span></div>
              <div className="mlx-fall__track" aria-hidden="true">
                <span style={{ left: `${(s.from / max) * 100}%`, width: `${((s.to - s.from) / max) * 100}%` }} />
              </div>
              <span className="mlx-fall__value mlx-num">{value < 0 ? '− ' : ''}{fmt(Math.abs(value))} €</span>
            </li>
          );
        })}
      </ol>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 08 */
export function MlInstrumentFinder() {
  const rows = [
    ['Selbst machen oder fremd beziehen?', 'Kostenvergleich mit relevanten Kosten', 'Nur Kosten und Erlöse, die sich durch die Entscheidung ändern', 'Vollkosten bei kurzfristiger Entscheidung ohne Kapazitätsabbau', 'ml-oe-kostenvergleich'],
    ['Welches Programm, welches Produkt einstellen?', 'Gestufte Deckungsbeiträge DB I–IV', 'Produkte müssen auch Gruppen- und Unternehmensfixkosten decken', 'Gruppenfixkosten und Nachfrageverbunde übersehen', 'ml-oe-deckungsbeitraege'],
    ['Welche Rangfolge bei knapper Kapazität?', 'Engpassplanung', 'Deckungsbeitrag je Einheit der knappen Kapazität', 'Engpass ungeprüft unterstellen oder absolute DB priorisieren', 'ml-oe-engpass'],
    ['Welche Alternative bei mehreren Zielen?', 'Nutzwertanalyse', 'Gewichtete Punktwerte; Kosten und Erlöse zunächst getrennt', 'Unabhängigkeit, kardinale Skala, Nutzenadditivität vorausgesetzt', 'ml-oe-nutzwert'],
    ['Ab welcher Menge trägt sich ein Produkt?', 'Break-even-Analyse', 'x = F / (p − v); im Beispiel 500 Stück', 'Nutzschwelle ist keine Absatzprognose', 'ml-oe-break-even'],
    ['Wie robust ist die Empfehlung?', 'Simulation', 'Einflussgrößen variieren und Ergebnis beobachten', 'Prämissen, Verbund-, Mess- und Unsicherheitsprobleme', 'ml-oe-simulation'],
  ];
  const go = id => document.getElementById(id)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
  return (
    <MlFigure
      title="Welche Frage, welches Instrument, welche Regel?"
      note={<><strong>Eigene Instrumentenkarte</strong> über die Abschnitte dieses Topics · Weber/Schäffer 2016, Kapitel 11.4.1–11.4.4, Buch S. 322–334. Jede Zeile springt zum belegenden Abschnitt.</>}
    >
      <div className="mlx-finder">
        {rows.map(([q, tool, rule, trap, id]) => (
          <button key={id} type="button" className="mlx-finder__row" onClick={() => go(id)}>
            <span className="mlx-finder__q">{q}</span>
            <span className="mlx-finder__tool">{tool}</span>
            <span className="mlx-finder__rule">{rule}</span>
            <span className="mlx-finder__trap"><b>Prämisse/Falle:</b> {trap}</span>
          </button>
        ))}
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 09 */
export function MlVarianceArea() {
  return (
    <MlFigure
      title="Die Ist-Soll-Abweichung als Fläche"
      note={<><strong>Eigene schematische Darstellung</strong> der algebraischen Zerlegung K<sub>i</sub> − K<sub>s</sub> = m<sub>s</sub>·dp + dm·p<sub>s</sub> + dm·dp (Weber/Schäffer 2016, S. 340–341). Flächen nicht maßstäblich; gezeichnet für positive dm und dp. Die Quelle nennt für den Überschneidungsterm keine Zahlen.</>}
    >
      <div className="mlx-area">
        <div className="mlx-scroll">
          <svg className="mlx-svg" viewBox="12 30 456 332" role="img" aria-label="Rechteck der Soll-Kosten m_s mal p_s, ergänzt um Preisstreifen oben, Verbrauchsstreifen rechts und Überschneidungsecke oben rechts." style={{ maxWidth: 560 }}>
            <rect x="70" y="110" width="300" height="200" fill="var(--learning-inset-bg)" stroke="var(--learning-inset-border)" strokeWidth="1.5" />
            <rect x="70" y="40" width="300" height="70" fill="var(--learning-warning-surface)" stroke="var(--learning-warning-border)" strokeWidth="1.5" />
            <rect x="370" y="110" width="90" height="200" fill="var(--mlx-tint-strong)" stroke="var(--mlx-ink)" strokeWidth="1.5" />
            <rect x="370" y="40" width="90" height="70" fill="var(--learning-warning-surface)" stroke="var(--learning-warning-border)" strokeWidth="1.5" strokeDasharray="5 4" />
            <text x="220" y="205" textAnchor="middle" fontSize="17" fontWeight="650">Soll-Kosten</text>
            <text x="220" y="228" textAnchor="middle" fontSize="15" className="t-sec t-mono">m_s · p_s</text>
            <text x="220" y="72" textAnchor="middle" fontSize="15" fontWeight="650">Preisabweichung</text>
            <text x="220" y="94" textAnchor="middle" fontSize="14" className="t-sec t-mono">m_s · dp</text>
            <text x="415" y="200" textAnchor="middle" fontSize="14" fontWeight="650">Verbrauch</text>
            <text x="415" y="222" textAnchor="middle" fontSize="14" className="t-sec t-mono">dm · p_s</text>
            <text x="415" y="70" textAnchor="middle" fontSize="12" fontWeight="650">Über-</text>
            <text x="415" y="85" textAnchor="middle" fontSize="12" fontWeight="650">schneidung</text>
            <text x="415" y="101" textAnchor="middle" fontSize="12" className="t-sec t-mono">dm · dp</text>
            <g stroke="var(--color-text-muted)" strokeWidth="1.2">
              <line x1="70" y1="330" x2="370" y2="330" /><line x1="370" y1="330" x2="460" y2="330" />
              <line x1="70" y1="325" x2="70" y2="335" /><line x1="370" y1="325" x2="370" y2="335" /><line x1="460" y1="325" x2="460" y2="335" />
              <line x1="45" y1="110" x2="45" y2="310" /><line x1="45" y1="40" x2="45" y2="110" />
              <line x1="40" y1="310" x2="50" y2="310" /><line x1="40" y1="110" x2="50" y2="110" /><line x1="40" y1="40" x2="50" y2="40" />
            </g>
            <text x="220" y="352" textAnchor="middle" fontSize="13" className="t-muted t-mono">Soll-Menge m_s</text>
            <text x="415" y="352" textAnchor="middle" fontSize="13" className="t-muted t-mono">dm</text>
            <text x="30" y="214" textAnchor="middle" fontSize="13" className="t-muted t-mono" transform="rotate(-90 30 214)">Soll-Preis p_s</text>
            <text x="30" y="78" textAnchor="middle" fontSize="13" className="t-muted t-mono" transform="rotate(-90 30 78)">dp</text>
          </svg>
        </div>
        <div className="mlx-area__legend">
          <div className="mlx-tile mlx-tile--warn"><span className="mlx-tile__kicker">Preis + Überschneidung = m_i · dp</span><p className="mlx-tile__title">Preisabweichung</p><p className="mlx-tile__text">Beschaffungsmärkte, Wechselkurse, Lieferanten, Konjunktur. Vom Kostenstellenleiter meist nicht beeinflussbar – allenfalls von der Beschaffung zu verantworten.</p></div>
          <div className="mlx-tile mlx-tile--ink"><span className="mlx-tile__kicker">dm · p_s</span><p className="mlx-tile__title">Verbrauchsabweichung</p><p className="mlx-tile__text">Grundsätzlich Kostenstelle: Personaleinsatz, Überstunden, Ausschuss, Nacharbeit. Ursachen können aber auch in Materialqualität oder anderen Bereichen liegen.</p></div>
        </div>
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 10 */
export function MlSpreadFamily() {
  const rows = [
    { name: 'EVA', base: 'investiertes Kapital', rate: 'NOPAT-Rendite', topic: 'Topics 02, 05' },
    { name: 'CVA', base: 'BIB', rate: 'CFROI', topic: 'Topic 05' },
    { name: 'CVC', base: 'Ø operative Aktiva', rate: 'ROCE', topic: 'Topic 06 · Continental' },
  ];
  return (
    <MlFigure
      title="Eine Logik, drei Größen: Basis mal Spread über dem WACC"
      note={<><strong>Eigene Gegenüberstellung</strong> der wörtlich übernommenen Formeln: EVA = NOPAT − WACC · Kapital, CVA = BIB · (CFROI − WACC), CVC = (ROCE − WACC) · Ø operative Aktiva. Vorzeichenregel: Ist die Rendite größer als der WACC, ist die Größe positiv.</>}
    >
      <div className="mlx-spread">
        {rows.map(r => (
          <div key={r.name} className="mlx-spread__row">
            <span className="mlx-spread__name">{r.name}</span>
            <span className="mlx-spread__eq"><span className="mlx-chip">{r.base}</span><i>·</i>(<span className="mlx-chip mlx-chip--ink">{r.rate}</span><i>−</i><span className="mlx-chip mlx-chip--muted">WACC</span>)</span>
            <span className="mlx-spread__topic">{r.topic}</span>
          </div>
        ))}
      </div>
      <div className="mlx-split" style={{ marginTop: '0.9rem' }}>
        <div className="mlx-tile mlx-tile--teal"><span className="mlx-tile__kicker">Rendite über WACC</span><p className="mlx-tile__text">Positiver Spread → positiver Übergewinn der Periode.</p></div>
        <div className="mlx-tile mlx-tile--warn"><span className="mlx-tile__kicker">Rendite unter WACC</span><p className="mlx-tile__text">Negativer Spread → Kapitalkosten werden nicht verdient, auch wenn ein Buchgewinn entsteht.</p></div>
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 11 */
export function MlCaseClock() {
  return (
    <MlFigure
      title="Der Live-Case in Zeit und Struktur"
      note={<><strong>Quelle:</strong> Case-Teaser S. 1–2 (Ablauf, §6 Empfehlung) und Gesamtprüfung S. 2 (Kriterien), Stand 01.12.2026. Balken maßstäblich zu 90 Minuten. Eine Aufteilung der 60 Minuten nennen die Unterlagen nicht.</>}
    >
      <div className="mlx-timebar" aria-label="30 Minuten Einlesen, 60 Minuten Bearbeitung">
        <span style={{ flexGrow: 30 }} className="mlx-timebar__seg mlx-timebar__seg--a"><b>30 min</b> Einlesen · Papierfassung</span>
        <span style={{ flexGrow: 60 }} className="mlx-timebar__seg mlx-timebar__seg--b"><b>60 min</b> ein Szenario aus A–C bearbeiten · handschriftliche Abgabe</span>
      </div>
      <ol className="mlx-steps">
        {['Analyse', 'Entscheidung', 'Werte', 'Reflexion'].map((s, i) => (
          <li key={s}><span className="mlx-steps__n">{i + 1}</span>{s}</li>
        ))}
        <li className="mlx-steps__end">„Ich entscheide mich für … weil …“</li>
      </ol>
      <div className="mlx-split" style={{ marginTop: '0.9rem' }}>
        <div className="mlx-tile"><span className="mlx-tile__kicker">Bewertung · Case-Teaser</span><p className="mlx-tile__text">Analyse · Entscheidung · Werte · Controlling · KI-Reflexion</p></div>
        <div className="mlx-tile"><span className="mlx-tile__kicker">Bewertung · Gesamtprüfung</span><p className="mlx-tile__text">Analyse · Werte · Controlling · Argumentation · KI-Reflexion</p></div>
      </div>
    </MlFigure>
  );
}

/* ------------------------------------------------------------------ 12 */
export function MlStageFormat() {
  return (
    <MlFigure
      title="Die Präsentationsprüfung auf einen Blick"
      note={<><strong>Quelle:</strong> Prüfungsleistungen S 1, S 3 (Stand 16.10.2026) und Gesamtprüfung S. 1–2 (Stand 01.12.2026). Balken maßstäblich zu 30 Minuten. Eine Gewichtung der Kriterien und die Zuordnung von Termin und Thema nennen die Quellen nicht.</>}
    >
      <div className="mlx-timebar" aria-label="20 Minuten Vortrag, 10 Minuten Diskussion">
        <span style={{ flexGrow: 20 }} className="mlx-timebar__seg mlx-timebar__seg--a"><b>20 min</b> Vortrag im Zweierteam</span>
        <span style={{ flexGrow: 10 }} className="mlx-timebar__seg mlx-timebar__seg--b"><b>10 min</b> Diskussion</span>
      </div>
      <div className="mlx-grid3" style={{ marginTop: '0.9rem' }}>
        <div className="mlx-tile mlx-tile--ink"><span className="mlx-tile__kicker">Pflicht</span><ul><li>Handout 3 bis max. 5 Seiten</li><li>mindestens zwei Medien</li><li>theoretische Fundierung mit Literatur</li><li>Praxistransfer zum Case</li><li>Beteiligung an anderen Präsentationen</li></ul></div>
        <div className="mlx-tile"><span className="mlx-tile__kicker">Fünf Kriterien</span><ul><li>Inhalt</li><li>Haltung</li><li>Struktur</li><li>Wirkung</li><li>Medienkompetenz</li></ul></div>
        <div className="mlx-tile"><span className="mlx-tile__kicker">Rahmen</span><ul><li>50 % der Gesamtnote · 50 von 100 Punkten</li><li>Fachkonferenz bzw. Tagung</li><li>Termine 08.01., 15.01., 22.01.2027</li></ul></div>
      </div>
    </MlFigure>
  );
}
