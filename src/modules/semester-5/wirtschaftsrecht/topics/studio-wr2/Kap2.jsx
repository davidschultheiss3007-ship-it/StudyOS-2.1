// Kapitel 02 · Handelsregister: Registerblatt, Eintragungsweg und Risikobild.
import { Ban, Mail, Landmark, Stamp, Eye } from 'lucide-react';
import { Bild, R, U } from './Bausteine.jsx';
import './kap2.css';

const STUFEN = [
  ['Website, Visitenkarte', 'Selbstdarstellung, ungeprüft'],
  ['Gewerbeanmeldung', 'Öffentlich-rechtlich, nicht einsehbar; keine Vertretungsregel'],
  ['Handelsregister', 'Gerichtlich geführt (§ 8), jedermann zugänglich (§ 9), verlässlich nach § 15'],
];

export function Vertrauenstreppe() {
  return (
    <Bild className="v2-wr2-treppe" titel="Quellenvergleich · Folie 8: Worauf kann sich Bergmann stützen?" lede="Aussagekraft der drei Informationsquellen, von links nach rechts steigend.">
      <ol>{STUFEN.map(([q, a]) => <li key={q}><strong>{q}</strong><span><R>{a}</R></span></li>)}</ol>
    </Bild>
  );
}

const FELDER = [
  ['Firma', 'Anna’s Webdesign Agentur GmbH', 'Wer ist Vertragspartner?'],
  ['Sitz, Geschäftsanschrift', 'München', 'Wo erreichbar und zu verklagen?'],
  ['Unternehmensgegenstand', 'im Auszug genannt', 'Was tut sie?'],
  ['Stammkapital, Rechtsform', '25.000 €, GmbH', 'Haftungsstruktur: nur Gesellschaftsvermögen (§ 13 Abs. 2 GmbHG)'],
  ['Geschäftsführer, Vertretungsregel', 'Geschäftsführerin Anna Weber mit Einzelvertretungsbefugnis', 'Wer unterschreibt: allein oder gemeinsam?'],
];

export function Registerblatt() {
  return (
    <Bild className="v2-wr2-regblatt" titel="Annas Registerauszug, gelesen von einer fremden Geschäftspartnerin · Folie 12">
      <ul className="v2-wr2-regblatt__reiter" aria-label="Wo steht wer?">
        <li><b>Abteilung A</b> e.K., OHG, KG</li>
        <li className="ist-offen"><b>Abteilung B</b> GmbH, AG, SE</li>
        <li><b>Nicht hier</b> eGbR: Gesellschaftsregister</li>
      </ul>
      <div className="v2-wr2-regblatt__blatt">
        <p className="v2-wr2-regblatt__amt"><strong>Amtsgericht München</strong><span>HRB 123456</span></p>
        <dl>
          {FELDER.map(([feld, wert, frage]) => (
            <div key={feld}><dt>{feld}</dt><dd>{wert}</dd><dd className="v2-wr2-regblatt__frage"><R>{frage}</R></dd></div>
          ))}
        </dl>
      </div>
      <p className="v2-wr2-regblatt__leer"><Ban aria-hidden="true" /><span>Nicht im Register: „Anna ist nett, kreativ und solvent“. Dort stehen nur formalisierte Rechtsinformationen.</span></p>
    </Bild>
  );
}

export function Eintragungsweg() {
  return (
    <Bild className="v2-wr2-eweg" titel="Wie kommt die neue Anschrift ins Register?" quelle="Vorlesung 2 · Folie 16 · Struktur gemäß Quelle">
      <p className="v2-wr2-eweg__sack"><Mail aria-hidden="true" /><span><b>Einfache E-Mail an das Gericht</b> formwidrig, keine Eintragung</span><U ton="neg">Sackgasse</U></p>
      <ol>
        <li><Stamp aria-hidden="true" /><small>1. Anmeldung</small><strong>Geschäftsführerin über den Notar</strong><span><R>§ 31 HGB, § 78 GmbHG; elektronisch und öffentlich beglaubigt (§ 12), keine einfache E-Mail</R></span></li>
        <li><Landmark aria-hidden="true" /><small>2. Eintragung</small><strong>Registergericht</strong><span>Prüfung und Eintragung durch Registergericht</span></li>
        <li><Eye aria-hidden="true" /><small>Ab jetzt</small><strong>für jedermann abrufbar</strong><span><R>Für den Schutz Dritter nach § 15 zählt die Eintragung.</R></span></li>
      </ol>
    </Bild>
  );
}

const LAGEN = [
  { norm: '§ 15 Abs. 1', register: 'Schweigt', genau: 'Tatsache nicht eingetragen', welt: 'Hat sich geändert', traeger: 'Unternehmen', seite: 'u', aus: 'Dritter kannte die Tatsache' },
  { norm: '§ 15 Abs. 2', register: 'Spricht richtig', genau: 'Tatsache eingetragen', welt: 'Stimmt mit Register überein', traeger: 'Dritter', seite: 'd', aus: '15 Tage: Dritter beweist weder Kenntnis noch Kennenmüssen' },
  { norm: '§ 15 Abs. 3', register: 'Spricht falsch', genau: 'Eintragung unrichtig', welt: 'Weicht vom Register ab', traeger: 'Unternehmen; strittig: nur bei Zurechenbarkeit', seite: 'u', aus: 'Dritter kannte die Unrichtigkeit' },
];

export function Risikobild() {
  return (
    <Bild className="v2-wr2-risiko" titel="§ 15 HGB als Risikomatrix · Originaltabelle Folie 30" lede="Alle fünf Spalten der Tabelle. Die gefüllte Seite zeigt, wer das Risiko trägt.">
      <ol>
        {LAGEN.map(l => (
          <li key={l.norm}>
            <div className="v2-wr2-risiko__lage"><strong>{l.norm}</strong><p><small>Register</small><b>{l.register}</b> {l.genau}</p><p><small>Wirklichkeit</small>{l.welt}</p></div>
            <div className={`v2-wr2-risiko__wippe ist-${l.seite}`}><span className="v2-wr2-risiko__u">Unternehmen</span><span className="v2-wr2-risiko__d">Dritter</span></div>
            <p className="v2-wr2-risiko__traeger"><small>Wer trägt das Risiko?</small><b>{l.traeger}</b></p>
            <p className="v2-wr2-risiko__aus"><small>Ausnahme</small>{l.aus}</p>
          </li>
        ))}
      </ol>
    </Bild>
  );
}

/* § 15 Abs. 3: Fehlerquelle entscheidet, ob der Meinungsstreit relevant wird */
export function Fehlerquelle() {
  return (
    <Bild className="v2-wr2-quellfehler" titel="Wo ist der Fehler entstanden?" lede="Positive Publizität und Veranlassungsprinzip: Erst beim reinen Gerichtsfehler trennen sich die Ansichten." quelle="Vorlesung 2 · Folie 28 · Struktur gemäß Quelle">
      <table>
        <thead><tr><td /><th scope="col">h.M. laut Quelle<span>unrichtige Eintragung vom Betroffenen veranlasst</span></th><th scope="col">Gegenansicht<span>Wortlaut erfasst auch Gerichtsfehler</span></th></tr></thead>
        <tbody>
          <tr><th scope="row">Fehler in Annas Anmeldung</th><td><U ton="pos">Vertrag bindet</U></td><td><U ton="pos">Vertrag bindet</U></td></tr>
          <tr><th scope="row">Fehler beim Registergericht</th><td><U ton="neg">keine zurechenbare Veranlassung</U><span>Das Skript verweist auf Amtshaftung.</span></td><td><U ton="pos">Berufung auf die Bekanntmachung</U></td></tr>
        </tbody>
      </table>
    </Bild>
  );
}
