// Ausgefülltes Formular der Lieferantenbewertung, nur für Qualitätsmanagement.
import { Klassenskala } from './figuren/Grundlagen.jsx';

const Zeile = ({ r }) => (
  <tr>
    <th scope="row">{r.k}<small>{r.name}</small></th>
    <td>{r.calc}</td>
    <td>{r.punkte}</td>
    <td>× {r.w}</td>
    <td>{r.out}</td>
  </tr>
);
const Summe = ({ name, r }) => (
  <tr className="is-summe">
    <th scope="row">{name}</th>
    <td colSpan={3}>{r.calc}</td>
    <td>{r.out}</td>
  </tr>
);

// Ausgefülltes Formular: zwei Gewichtungsstufen bis zur Klasse.
// qz und stufe2 = [{ k, name, calc, punkte, w, out }]
export function Bewertungsbogen({ kopf, qz, q, stufe2, g, klassen, marke, hinweis }) {
  return (
    <div className="qmh-bogen" role="group" aria-label="Bewertungsbogen Lieferantenbewertung">
      <p className="qmh-bogen-kopf"><b>Lieferantenbewertung</b><span>{kopf}</span></p>
      <div className="overflow-x-auto" tabIndex={0} role="group" aria-label="Rechentabelle, seitlich scrollbar">
        <table>
          <thead>
            <tr><th scope="col">Größe</th><th scope="col">Rechnung</th><th scope="col">Punkte</th><th scope="col">Gewicht</th><th scope="col">gewichtet</th></tr>
          </thead>
          <tbody>
            <tr className="is-stufe"><th colSpan={5} scope="rowgroup">Stufe 1 · Qualitätsnote Q aus vier Qualitätszahlen</th></tr>
            {qz.map(r => <Zeile key={r.k} r={r} />)}
            <Summe name="Q = Summe" r={q} />
          </tbody>
          <tbody>
            <tr className="is-stufe"><th colSpan={5} scope="rowgroup">Stufe 2 · Gesamtpunktzahl G aus Qualität und Logistik</th></tr>
            {stufe2.map(r => <Zeile key={r.k} r={r} />)}
            <Summe name="G = Summe" r={g} />
          </tbody>
        </table>
      </div>
      <Klassenskala klassen={klassen} marke={marke} />
      <p className="qmh-bogen-fuss">{klassen.map(k => `${k.k} ${k.text}`).join(' · ')}</p>
      {hinweis ? <p className="qmh-bogen-fuss">{hinweis}</p> : null}
    </div>
  );
}
