// Kapitel 2.4 · Principal-Agent-Theorie: eigene didaktische Visualisierungen.
import { useState } from 'react';
import { LedgerFigure, Kpis } from './LedgerKit.jsx';
import { fmt } from './finance.js';

/* ------------------------------------------------------------------ */
/* Vor oder nach Vertragsabschluss? (Folien 7–12)                       */
/* ------------------------------------------------------------------ */
const PHASES = [
  {
    when: 'vor Vertragsabschluss',
    info: 'Hidden Information',
    problem: 'Adverse Selection',
    example: 'Investoren befürchten, überbewertete Forderungen zu kaufen; Geschäftsaussichten, Unternehmenswert und Werthaltigkeit von Sicherheiten sind nicht vollständig bekannt.',
    remedies: [
      ['Screening', 'Qualität durch Dritte oder den Prinzipal prüfen'],
      ['Self Selection', 'Alternativen anbieten; die Wahl des Agenten klassifiziert ihn'],
      ['Signalling', 'Agent signalisiert Qualität durch Aktionen'],
    ],
    slides: 'Folien 7–10',
  },
  {
    when: 'nach Vertragsabschluss',
    info: 'Hidden Action',
    problem: 'Moral Hazard',
    example: 'Handlungen des Agenten sind nicht oder nicht kostenlos beobachtbar; er kann den Informationsvorsprung zum eigenen Vorteil nutzen.',
    remedies: [
      ['Monitoring', 'Kontrolle über vereinbarte (Zwischen-)Ziele'],
      ['Bonding', 'Vertragsklauseln'],
      ['Incentives', 'geeignete Anreize, z. B. Prämien'],
    ],
    slides: 'Folien 11–12',
  },
];

export function ContractTimeline() {
  return (
    <LedgerFigure
      id="cfm-pa-timeline"
      kicker="Informationsasymmetrie"
      title="Der Vertragsabschluss teilt die Probleme in zwei Hälften"
      tags={['quelle', 'illustration']}
      lead="Entscheidend ist der Zeitpunkt: Was der Agent vorher verbirgt, ist ein Auswahlproblem. Was er nachher tut, ist ein Verhaltensproblem. Jede Hälfte hat eigene Gegenmittel."
      summary="Hidden Information → Adverse Selection → Screening, Self Selection, Signalling. Hidden Action → Moral Hazard → Monitoring, Bonding, Incentives."
      source="Inhalte: Kapitel 2.4, Folien 7–12. Zeitachsen-Anordnung: eigene Illustration."
    >
      <div className="cfl-contract">
        {PHASES.map((p, i) => (
          <section key={p.info} className={`cfl-contract__side cfl-contract__side--${i ? 'post' : 'pre'}`} aria-label={p.when}>
            <p className="cfl-contract__when">{p.when}</p>
            <div className="cfl-contract__chain">
              <b>{p.info}</b>
              <span aria-hidden="true">→</span>
              <b>{p.problem}</b>
            </div>
            <p className="cfl-note" style={{ marginTop: 'var(--space-2)' }}>{p.example}</p>
            <ul className="cfl-contract__remedies">
              {p.remedies.map(([t, d]) => (
                <li key={t}><strong>{t}</strong><span>{d}</span></li>
              ))}
            </ul>
            <small className="cfl-contract__src">{p.slides}</small>
          </section>
        ))}
        <div className="cfl-contract__pin" aria-hidden="true"><span>Vertrags&shy;abschluss</span></div>
      </div>
    </LedgerFigure>
  );
}

/* ------------------------------------------------------------------ */
/* Lemons-Markt: wann ziehen sich gute Anbieter zurück? (Folie 9)       */
/* ------------------------------------------------------------------ */
const PEACH = { buyer: 100, seller: 80 };
const LEMON = { buyer: 40, seller: 30 };
const N = 12;

export function LemonsMarket() {
  const [peaches, setPeaches] = useState(6);
  const p = peaches / N;
  const price1 = p * PEACH.buyer + (1 - p) * LEMON.buyer;
  const peachesStay = price1 >= PEACH.seller;
  const price2 = peachesStay ? price1 : LEMON.buyer;
  const threshold = (PEACH.seller - LEMON.buyer) / (PEACH.buyer - LEMON.buyer);
  return (
    <LedgerFigure
      id="cfm-pa-lemons"
      kicker="Akerlof · Lemons-Modell"
      title="Ein Durchschnittspreis vertreibt die guten Anbieter"
      tags={['illustration', 'interaktiv']}
      lead="Käufer können Peaches (gut) und Lemons (schlecht) nicht unterscheiden und zahlen deshalb nur den erwarteten Wert. Liegt dieser unter dem Mindestpreis der Peach-Verkäufer, ziehen sie sich zurück."
      summary={`Mit den gewählten Zahlen bleiben Peaches nur im Markt, wenn mindestens ${fmt(threshold * 100, 0)} % der Wagen gut sind. Darunter bleiben nur Lemons übrig – der Markt für gute Qualität versagt.`}
      source="Mechanismus: Kapitel 2.4, Folie 9 (Akerlof 1970). Alle Geldbeträge (Wert 100 / 40, Mindestpreis 80 / 30) sind frei gewählte Illustrationszahlen, keine Quellwerte."
    >
      <div className="cfl-controls">
        <label style={{ display: 'inline-flex', alignItems: 'center', gap: 'var(--space-2)' }}>
          <span className="cfl-controls__label">Anteil guter Wagen</span>
          <input className="cfl-range" type="range" min="0" max={N} step="1" value={peaches} onChange={(e) => setPeaches(Number(e.target.value))} aria-label="Anzahl guter Wagen von zwölf" />
          <b style={{ fontFamily: 'var(--font-mono)' }}>{`${peaches} von ${N}`}</b>
        </label>
      </div>
      <div className="cfl-lemons" role="img" aria-label={`${peaches} Peaches und ${N - peaches} Lemons; ${peachesStay ? 'Peaches bleiben im Markt' : 'Peaches verlassen den Markt'}.`}>
        {Array.from({ length: N }, (_, i) => {
          const good = i < peaches;
          const gone = good && !peachesStay;
          return (
            <span key={i} className={`cfl-lemons__car ${good ? 'is-peach' : 'is-lemon'}${gone ? ' is-gone' : ''}`}>
              {good ? 'P' : 'L'}
            </span>
          );
        })}
      </div>
      <Kpis items={[
        { label: 'Zahlungsbereitschaft = erwarteter Wert', value: fmt(price1, 1) },
        { label: 'Mindestpreis Peach-Verkäufer', value: fmt(PEACH.seller, 0) },
        { label: 'Peaches im Markt?', value: peachesStay ? 'ja' : 'nein, Rückzug' },
        { label: 'Preis danach', value: fmt(price2, 1) },
      ]} />
      <p className="cfl-note">
        Erwarteter Wert: {fmt(p, 2)} · 100 + {fmt(1 - p, 2)} · 40 = {fmt(price1, 1)}.{' '}
        {peachesStay
          ? 'Das reicht den Verkäufern guter Wagen – noch.'
          : 'Zu wenig für gute Wagen: Sie verschwinden, Käufer erwarten nur noch Lemons und zahlen 40. Übertragen: Gute Unternehmen erhalten keinen fairen Kapitalmarktzugang (Folie 10).'}
      </p>
    </LedgerFigure>
  );
}
