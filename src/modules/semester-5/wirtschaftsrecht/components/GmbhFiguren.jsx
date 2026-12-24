// Vorlesung 8 · Gründungsphasen der GmbH auf einer Zeitachse.
// Inhalte ausschließlich aus Folie 8 (Prüfschema), 9, 11, 12 und 13.
import { useState } from 'react';
import './recht.css';
import './vl8.css';

const PHASES = [
  {
    key: 'vorgruendung',
    when: 'bis zur Beurkundung',
    name: 'Vorgründungsgesellschaft',
    form: 'GbR oder OHG (§§ 705, 721 BGB)',
    debtor: 'Gesellschafter persönlich als Gesamtschuldner (§ 721 BGB)',
    partners: 'haften selbst; Schulden gehen nicht von selbst auf die GmbH über',
    station: 'Station 1: Lizenzen für 9.000 € vor dem Notartermin – Anna und Lea haften; der Zusatz „in Gründung“ bleibt ohne Wirkung.',
    src: 'Folien 8, 9',
  },
  {
    key: 'vorgmbh',
    when: 'Beurkundung bis Eintragung',
    name: 'Vor-GmbH',
    form: 'Rechtsträger eigener Art: rechtsfähig, vertreten durch Geschäftsführer',
    debtor: 'Vor-GmbH; daneben der Handelnde persönlich und solidarisch (§ 11 Abs. 2 GmbHG)',
    partners: 'keine Außenhaftung; nur gegenüber der Gesellschaft (Verlustdeckung bei Scheitern)',
    station: 'Station 2: 7.500 € Miete offen – die Vor-GmbH schuldet, Lea haftet als Handelnde persönlich, Anna nicht nach außen.',
    src: 'Folien 11, 12, 13',
  },
  {
    key: 'gmbh',
    when: 'ab Eintragung (§ 11 Abs. 1 GmbHG)',
    name: 'GmbH',
    form: 'juristische Person; identisch mit der Vor-GmbH, Vermögen und Schulden gehen ohne Weiteres über',
    debtor: 'nur das Gesellschaftsvermögen (§ 13 Abs. 2 GmbHG); Leas Handelndenhaftung erlischt',
    partners: 'Vorbelastungshaftung: Fehlt bei Eintragung Stammkapital, gleichen die Gesellschafter die Differenz anteilig aus – gegenüber der GmbH',
    station: 'Station 2, Eintragung zwei Wochen später: Die GmbH haftet allein für die Mietschuld; Leas Handelndenhaftung ist erloschen.',
    src: 'Folien 11, 12, 13',
  },
];

const EVENTS = [
  { at: 0, label: 'Notarielle Beurkundung', norm: '§ 2 GmbHG' },
  { at: 1, label: 'Eintragung im Handelsregister', norm: '§ 11 Abs. 1 GmbHG · konstitutiv' },
];

export function GruendungsPhasen() {
  const [active, setActive] = useState(null);
  return (
    <figure className="wr-fig wr8-ph">
      <figcaption>
        <p className="wr-fig__title">Drei Phasen, zwei Stichtage · wer haftet wann?</p>
        <p className="wr-fig__lede">Zeitpunkt wählen: Die Spalte zeigt Rechtsform, Schuldner und Gesellschafterhaftung in dieser Phase. Ohne Auswahl sind alle Phasen gleich sichtbar.</p>
      </figcaption>
      <div className="wr-chipset" role="group" aria-label="Zeitpunkt hervorheben">
        <button type="button" className="wr-chip" aria-pressed={active === null} onClick={() => setActive(null)}>alle Phasen</button>
        {PHASES.map(p => (
          <button key={p.key} type="button" className="wr-chip" aria-pressed={active === p.key} onClick={() => setActive(a => (a === p.key ? null : p.key))}>
            {p.when}
          </button>
        ))}
      </div>

      <div className="wr8-ph__axis" aria-hidden="true">
        <span className="wr8-ph__line" />
        {EVENTS.map(e => (
          <span key={e.label} className={`wr8-ph__event wr8-ph__event--${e.at}`}>
            <span className="wr8-ph__dot" />
            <span className="wr8-ph__elabel">{e.label}</span>
            <span className="wr8-ph__enorm">{e.norm}</span>
          </span>
        ))}
      </div>

      <ol className="wr8-ph__cols">
        {PHASES.map((p, i) => (
          <li key={p.key} className={`wr8-ph__col${active && active !== p.key ? ' is-dim' : ''}${active === p.key ? ' is-on' : ''}`}>
            <p className="wr8-ph__when"><span className="wr8-ph__n">{i + 1}</span>{p.when}</p>
            <p className="wr8-ph__name">{p.name}</p>
            <dl className="wr8-ph__dl">
              <div><dt>Rechtsform</dt><dd>{p.form}</dd></div>
              <div><dt>Dem Gläubiger haftet</dt><dd>{p.debtor}</dd></div>
              <div><dt>Gesellschafter</dt><dd>{p.partners}</dd></div>
            </dl>
            <p className="wr8-ph__case">{p.station}</p>
            <p className="wr-source">Vorlesung 8 · {p.src}</p>
          </li>
        ))}
      </ol>
      {EVENTS.map(e => (
        <p key={e.label} className="wr-sr">Stichtag {e.at + 1}: {e.label} ({e.norm}).</p>
      ))}
      <p className="wr-source">Wirtschaftsrecht 2 · WS 2026/2027 · Vorlesung 8 · Folien 8–13 · Zusammenstellung der Phasen als eigene Lesehilfe</p>
    </figure>
  );
}
