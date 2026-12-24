// Kapitel 01 · Kaufleute: Bilder zu Rechtsordnung, Schwellen, Register und Status.
import { useState } from 'react';
import '../../components/recht.css';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { Bild, R, U } from './Bausteine.jsx';
import './kap1.css';

const BUECHER = [
  ['1', 'Handelsstand', '§§ 1–104a'],
  ['2', 'Handelsgesellschaften', '§§ 105–237'],
  ['3', 'Handelsbücher', '§§ 238–342e'],
  ['4', 'Handelsgeschäfte', '§§ 343–475h'],
  ['5', 'Seehandel', '§§ 476 ff.'],
];

export function Rechtsordnung() {
  return (
    <Bild className="v2-wr2-ordnung" titel="Allgemeines und Sonderprivatrecht · Folie 2" quelle="Vorlesung 1 · Folie 2 · Struktur gemäß Quelle">
      <div className="v2-wr2-ordnung__bgb">
        <p><strong>BGB</strong> allgemeines Privatrecht für alle</p>
        <p className="v2-wr2-ordnung__tor"><R>Art. 2 Abs. 1 EGHGB: BGB gilt, soweit HGB nichts anderes bestimmt</R></p>
        <div className="v2-wr2-ordnung__hgb">
          <p><strong>HGB</strong> Sonderprivatrecht der Kaufleute, ergänzt und verändert einzelne BGB-Regeln</p>
          <ol aria-label="Die fünf Bücher des HGB · Folie 2">
            {BUECHER.map(([nr, name, norm]) => (
              <li key={nr}><span>{nr}</span><b>{name}</b><small>{norm}</small></li>
            ))}
          </ol>
          <p className="v2-wr2-ordnung__start"><b>Schwerpunkt des Einstiegs</b> Erstes Buch, beginnend mit der Frage nach dem Kaufmann (§§ 1 bis 7 HGB).</p>
        </div>
      </div>
    </Bild>
  );
}

/* Drei Szenen: Vorgang, Norm mit Tatbestand, Folge gegenüber dem BGB */
export function Szenennormen({ szenen, quelle, titel }) {
  return (
    <Bild className="v2-wr2-szenen" titel={titel} quelle={quelle}>
      <ol>
        {szenen.map(s => (
          <li key={s.norm}>
            <p className="v2-wr2-szenen__vorgang">{s.vorgang}</p>
            <p className="v2-wr2-szenen__norm">{s.norm}</p>
            <ul>{s.tb.map((t, i) => <li key={i}><R>{t}</R></li>)}</ul>
            <p className="v2-wr2-szenen__folge"><R>{s.folge}</R></p>
            <p className="v2-wr2-szenen__kurz"><R>{s.kurz}</R></p>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

/* Zwei Tore des § 1 HGB: wie weit kommt Anna? */
export function Tore({ titel, lede, laeufe, quelle }) {
  return (
    <Bild className="v2-wr2-tore" titel={titel} lede={lede} quelle={quelle}>
      <div className="v2-wr2-tore__kopf" aria-hidden="true"><span /><span>1. Gewerbe</span><span>2. Kaufmännische Einrichtung nach Art oder Umfang erforderlich</span></div>
      <ol>
        {laeufe.map(l => (
          <li key={l.station}>
            <p className="v2-wr2-tore__wer"><strong>{l.station}</strong><span>{l.lage}</span></p>
            <p className={`v2-wr2-tore__feld ist-${l.tor1[1]}`}><span className="v2-wr2-tore__mobil">1. Gewerbe</span><U ton={l.tor1[1]}>{l.tor1[0]}</U></p>
            <p className={`v2-wr2-tore__feld ist-${l.tor2[1]}`}><span className="v2-wr2-tore__mobil">2. Kaufmännische Einrichtung</span><U ton={l.tor2[1]}>{l.tor2[0]}</U></p>
            <p className="v2-wr2-tore__status"><R>{l.status}</R></p>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

export function Unternehmerkreis() {
  return (
    <Bild className="v2-wr2-kreis" titel="Unternehmer reicht weiter als Kaufmann">
      <div>
        <p><strong><R>Unternehmer (§ 14 BGB)</R></strong></p>
        <p className="v2-wr2-kreis__anna"><b>Anna, Kleingewerbe</b><span>Unternehmerin (§ 14 BGB), keine Kauffrau</span></p>
        <p className="v2-wr2-kreis__innen"><strong>Kaufmann</strong><span>Handelsgewerbe mit erforderlicher kaufmännischer Einrichtung (§ 1 HGB)</span></p>
      </div>
    </Bild>
  );
}

/* Art und Umfang als zwei Stapel, deren Höhe den Organisationsbedarf zeigt */
export function Gewicht({ titel, art, umfang, ergebnis, ton, note, quelle }) {
  return (
    <Bild className="v2-wr2-gewicht" titel={titel} note={note} quelle={quelle}>
      <div className="v2-wr2-gewicht__stapel">
        {[['Art (qualitativ)', art], ['Umfang (quantitativ)', umfang]].map(([kopf, punkte]) => (
          <div key={kopf}>
            <ul>{punkte.map(p => <li key={p}>{p}</li>)}</ul>
            <p>{kopf}</p>
          </div>
        ))}
      </div>
      <ol className="v2-wr2-gewicht__urteil">{ergebnis.map((e, i) => <li key={i} className={i === ergebnis.length - 1 ? `v2-wr2-f--${ton}` : ''}><R>{e}</R></li>)}</ol>
    </Bild>
  );
}

export function Rueckfahrkarte() {
  return (
    <Bild className="v2-wr2-karte" titel="§ 2 HGB: Hinweg und Rückweg" quelle="Vorlesung 1 · Folie 23 · Struktur gemäß Quelle">
      <div className="v2-wr2-karte__netz">
        <p className="v2-wr2-karte__ort"><strong>Kleingewerbe</strong><span>§ 1 greift nicht</span></p>
        <div className="v2-wr2-karte__wege">
          <p><span>Antrag: Recht, keine Pflicht (§ 2 S. 2)</span><b>Eintragung der Firma: konstitutiv</b><ArrowRight aria-hidden="true" /></p>
          <p><ArrowLeft aria-hidden="true" /><b>Löschung auf Antrag (§ 2 S. 3)</b><span>solange § 1 Abs. 2 nicht eingetreten</span></p>
        </div>
        <p className="v2-wr2-karte__ort v2-wr2-karte__ort--ziel"><strong>Kannkauffrau</strong><span>Gilt als Handelsgewerbe</span></p>
      </div>
    </Bild>
  );
}

/* Umsatzbalken auf gemeinsamer Skala */
export function Balken({ titel, lede, max, reihen, quelle, note }) {
  return (
    <Bild className="v2-wr2-balken" titel={titel} lede={lede} quelle={quelle} note={note}>
      <ol>
        {reihen.map(r => (
          <li key={r.name}>
            <p className="v2-wr2-balken__name"><strong>{r.name}</strong><span>{r.summe}</span></p>
            <div className="v2-wr2-balken__bahn" aria-hidden="true">{r.teile.map(t => <i key={t.text} className={`ist-${t.ton}`} style={{ width: `${(t.wert / max) * 100}%` }} />)}</div>
            <ul>{r.teile.map(t => <li key={t.text}><i className={`ist-${t.ton}`} aria-hidden="true" />{t.text}</li>)}</ul>
            <p className="v2-wr2-balken__folge"><R>{r.folge}</R></p>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

/* Wirklichkeit neben Registerblatt; das Zeichen dazwischen zeigt die Abweichung */
export function Doppelbild({ titel, lede, wirklich, register, zeichen = '≠', folge, ton = 'akzent', quelle, note }) {
  const Liste = ({ z }) => z.map((t, i) => <li key={i}><R>{t}</R></li>);
  return (
    <Bild className="v2-wr2-doppel" titel={titel} lede={lede} quelle={quelle} note={note}>
      <div className="v2-wr2-doppel__paar">
        <div className="v2-wr2-doppel__welt"><strong>Wirklichkeit</strong><ul>{Liste({ z: wirklich })}</ul></div>
        <span className="v2-wr2-doppel__zeichen" aria-label={zeichen === '=' ? 'stimmt überein mit' : 'weicht ab von'}>{zeichen}</span>
        <div className="v2-wr2-doppel__blatt"><strong>Handelsregister</strong><ul>{Liste({ z: register })}</ul></div>
      </div>
      {folge && <p className={`v2-wr2-doppel__folge v2-wr2-f--${ton}`}><R>{folge}</R></p>}
    </Bild>
  );
}

const SPUREN = [
  ['none', 'kein Status aus dieser Norm'],
  ['act', 'Status durch Betrieb'],
  ['reg', 'Status über das Register'],
  ['form', 'Status durch Rechtsform'],
  ['trust', 'Vertrauensbindung im Einzelfall'],
];
const HALTE = [
  { station: '2 bis 4', art: 'Kein Kaufmann', norm: '§ 1', effekt: 'Kein Gewerbe; danach Kleingewerbe', spur: 'none' },
  { station: '5', art: 'Kannkaufmann', norm: '§ 2', effekt: 'Konstitutiv; Rückweg Satz 3', spur: 'reg' },
  { station: '6; 8 (Webshop)', art: 'Istkaufmann', norm: '§ 1', effekt: 'Deklaratorisch', spur: 'act' },
  { station: '7', art: 'Land- und Forstwirt', norm: '§ 3', effekt: 'Konstitutiv; nur bei erforderlicher Einrichtung', spur: 'reg' },
  { station: '9', art: 'Registerlage', norm: '§ 5', effekt: 'Für und gegen jedermann', spur: 'reg' },
  { station: '10', art: 'Formkaufmann', norm: '§ 6', effekt: 'Rechtsform genügt', spur: 'form' },
  { station: '11', art: 'Vorfrage', norm: '§ 7', effekt: 'Öffentliches Recht ohne Einfluss', spur: 'none' },
  { station: '12', art: 'Scheinkaufmann', norm: 'Rechtsscheingrundsätze', effekt: 'Nur gegenüber geschütztem Dritten', spur: 'trust' },
];

export function Statuskarte() {
  const [filter, setFilter] = useState(null);
  return (
    <Bild
      className="v2-wr2-status"
      titel="Annas Entwicklung · Originaltabelle Folie 55"
      lede="Alle Zeilen der Tabelle, geordnet nach der Grundlage des Status. Die Gruppierung nach Betrieb, Register, Rechtsform und Vertrauen ist eine eigene Lesehilfe."
      quelle="Wirtschaftsrecht 2 · Vorlesung 1 · Folie 55 · Spalten Station, Kaufmannsart, Norm, Eintragung/Wirkung vollständig übernommen"
    >
      <div className="wr-chipset" role="group" aria-label="Statusgrundlage hervorheben">
        <button type="button" className="wr-chip" aria-pressed={filter === null} onClick={() => setFilter(null)}>Alle</button>
        {SPUREN.map(([spur, name]) => (
          <button type="button" key={spur} className="wr-chip" aria-pressed={filter === spur}
            onClick={() => setFilter(prev => prev === spur ? null : spur)}>
            {name}
          </button>
        ))}
      </div>
      <ol>
        {SPUREN.map(([spur, name]) => (
          <li key={spur} data-aktiv={filter === spur} className={`v2-wr2-status__spur v2-wr2-status__spur--${spur}`}>
            <p>{name}</p>
            <ul>
              {HALTE.filter(h => h.spur === spur).map(h => (
                <li key={h.station}><small>Station {h.station}</small><strong>{h.art}</strong><span><b>{h.norm}</b> {h.effekt}</span></li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </Bild>
  );
}
