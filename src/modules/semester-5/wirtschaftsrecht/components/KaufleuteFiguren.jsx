// Vorlesung 1 · Annas Statusweg (Originaltabelle Folie 55) als Zeitstrahl.
import { useState } from 'react';
import './recht.css';
import './vl1.css';

const ROWS = [
  { station: '2 bis 4', art: 'Kein Kaufmann', norm: '§ 1', effect: 'Kein Gewerbe; danach Kleingewerbe', kind: 'none' },
  { station: '5', art: 'Kannkaufmann', norm: '§ 2', effect: 'Konstitutiv; Rückweg Satz 3', kind: 'reg' },
  { station: '6; 8 (Webshop)', art: 'Istkaufmann', norm: '§ 1', effect: 'Deklaratorisch', kind: 'act' },
  { station: '7', art: 'Land- und Forstwirt', norm: '§ 3', effect: 'Konstitutiv; nur bei erforderlicher Einrichtung', kind: 'reg' },
  { station: '9', art: 'Registerlage', norm: '§ 5', effect: 'Für und gegen jedermann', kind: 'reg' },
  { station: '10', art: 'Formkaufmann', norm: '§ 6', effect: 'Rechtsform genügt', kind: 'form' },
  { station: '11', art: 'Vorfrage', norm: '§ 7', effect: 'Öffentliches Recht ohne Einfluss', kind: 'none' },
  { station: '12', art: 'Scheinkaufmann', norm: 'Rechtsscheingrundsätze', effect: 'Nur gegenüber geschütztem Dritten', kind: 'trust' },
];

const KIND = {
  none: 'kein Status aus dieser Norm',
  act: 'Status durch Betrieb',
  reg: 'Status über das Register',
  form: 'Status durch Rechtsform',
  trust: 'Vertrauensbindung im Einzelfall',
};

export function Statusweg() {
  const [filter, setFilter] = useState(null);
  return (
    <figure className="wr-fig wr1-weg">
      <figcaption>
        <p className="wr-fig__title">Annas Entwicklung · Originaltabelle Folie 55</p>
        <p className="wr-fig__lede">Alle Zeilen der Tabelle als Statusweg. Die Gruppierung nach Statusgrundlage (Betrieb, Register, Rechtsform, Vertrauen) ist eine eigene Lesehilfe; Filter heben eine Gruppe hervor.</p>
      </figcaption>
      <div className="wr-chipset" role="group" aria-label="Statusgrundlage hervorheben">
        <button type="button" className="wr-chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>alle</button>
        {Object.entries(KIND).map(([k, label]) => (
          <button key={k} type="button" className="wr-chip" aria-pressed={filter === k} onClick={() => setFilter(f => (f === k ? null : k))}>
            <span className={`wr1-dot wr1-dot--${k}`} aria-hidden="true" />{label}
          </button>
        ))}
      </div>
      <ol className="wr1-weg__list">
        {ROWS.map(r => (
          <li key={r.station} className={`wr1-weg__item wr1-weg__item--${r.kind}${filter && filter !== r.kind ? ' is-dim' : ''}`}>
            <span className="wr1-weg__station"><span className="wr-sr">Station </span>{r.station}</span>
            <span className="wr1-weg__marker" aria-hidden="true" />
            <span className="wr1-weg__body">
              <span className="wr1-weg__art">{r.art}</span>
              <span className="wr1-weg__norm">{r.norm}</span>
              <span className="wr1-weg__effect">{r.effect}</span>
              <span className="wr1-weg__kind">{KIND[r.kind]}</span>
            </span>
          </li>
        ))}
      </ol>
      <p className="wr-source">Wirtschaftsrecht 2 · Vorlesung 1 · Folie 55 · Spalten Station, Kaufmannsart, Norm, Eintragung/Wirkung vollständig übernommen</p>
    </figure>
  );
}
