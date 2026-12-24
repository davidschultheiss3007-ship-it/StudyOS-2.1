import { Src } from './kit.jsx';
import './k10.css';

const STAGES = ['Risikotreiber', 'Wirtschaft', 'Wert- und Ergebniswirkung', 'Finanzsystem'];
const LANES = [
  { t: 'Physische Klimarisiken', c: 'var(--color-module-orange)', cols: [
    ['Extremwetterereignisse', 'sukzessiver Klimawandel'],
    ['Betriebsstörungen', 'Kapitalverbrauch', 'Rekonstruktion und Ersatzanschaffungen', 'Anstieg der Rohstoffpreise', 'Verringerung der Arbeitszeiten'],
    ['Niedrigere Wohnimmobilienwerte', 'Niedrigere Gewerbeimmobilienwerte', 'Sinkende Unternehmensprofitabilität; vermehrte Rechtsstreitigkeiten'],
    ['Finanzmarktverluste: Aktien, Anleihen, Rohstoffe', 'Kreditmarktverluste: Unternehmens-/Privatkundenkredite', 'Versicherungstechnische Verluste', 'Operationelles Risiko einschließlich Haftungsrisiko'],
  ] },
  { t: 'Transitionsrisiken', c: 'var(--color-module-teal)', cols: [
    ['Klimapolitik', 'Technologie', 'Verbraucherverhalten'],
    ['Verlorene Vermögenswerte: fossile Brennstoffe, Immobilien, Infrastruktur, Fahrzeuge', 'Reinvestition und Ersatzanschaffungen', 'Anstieg der Energiepreise'],
    ['Abwertung von Unternehmenswerten', 'Sinkende Unternehmensprofitabilität; vermehrte Rechtsstreitigkeiten', 'Niedrigere Immobilienwerte', 'Niedrigeres Vermögen privater Haushalte'],
    ['Finanzmarktverluste: Aktien, Anleihen, Rohstoffe', 'Kreditmarktverluste: Unternehmens-/Privatkundenkredite', 'Strategische Verluste: Kunden, Investoren'],
  ] },
];

export function ClimateChannels() {
  return (
    <figure className="v2-cf2 v2-cf2-clim">
      <figcaption>Vom Klimarisiko zum Finanzrisiko</figcaption>
      {LANES.map((l) => (
        <div key={l.t} className="v2-cf2-clim__l" style={{ '--lc': l.c }}>
          <h4>{l.t}</h4>
          {l.cols.map((items, i) => (
            <div key={STAGES[i]}>
              <h5>{STAGES[i]}</h5>
              <ul>{items.map((x) => <li key={x}>{x}</li>)}</ul>
            </div>
          ))}
        </div>
      ))}
      <p className="v2-cf2-clim__b"><b>Rückwirkung vom Finanzsystem auf die Wirtschaft:</b> Marktwertverluste, Kreditverknappung</p>
      <Src>PDF 10 · Folien 6–7 · BaFin-Merkblatt zum Umgang mit Klimarisiken; gleiche Gruppen und sichtbare Wirkungskette</Src>
    </figure>
  );
}

const px = (v) => ((Math.max(-0.8, Math.min(0.65, v)) + 0.8) / 1.45) * 100;

/** Forestplot und Wertetabelle in denselben Zeilen (Daten der Studientabelle). */
export function Forest({ rows, source }) {
  return (
    <figure className="v2-cf2 v2-cf2-forest">
      <figcaption>Rent Premium: Einzelstudien und Gesamteffekt <small>Effektgröße (ES), 95%-Intervall, Gewicht in %. Quadratfläche entspricht dem Gewicht.</small></figcaption>
      <table>
        <thead><tr><th scope="col">Autor/Jahr</th><th scope="col"><span className="v2-cf2-forest__ax"><i style={{ left: `${px(-0.787)}%` }}>−0,787</i><i style={{ left: `${px(0)}%` }}>0</i></span></th><th scope="col">ES</th><th scope="col">95%-Intervall</th><th scope="col">Gewicht</th></tr></thead>
        <tbody>
          {rows.map((r, i) => {
            const es = Number(r[1]);
            const [lo, hi] = r[2].replace(/[[\]\s]/g, '').split(';').map(Number);
            const size = Math.sqrt(Number(r[3]) / 4.49) * 12;
            const all = r[0] === 'Overall';
            return (
              <tr key={i} className={all ? 'is-all' : undefined}>
                <th scope="row">{all ? 'Overall (I²=94,8 %, p=0,000)' : r[0]}</th>
                <td><span className="v2-cf2-forest__p" aria-hidden="true">
                  <s style={{ left: `${px(0)}%` }} /><s className="is-mean" style={{ left: `${px(0.06)}%` }} />
                  {all
                    ? <u style={{ left: `${px(lo)}%`, width: `${px(hi) - px(lo)}%` }} />
                    : <><i style={{ left: `${px(lo)}%`, width: `${px(hi) - px(lo)}%` }} /><b style={{ left: `${px(es)}%`, width: size, height: size }} /></>}
                </span></td>
                <td>{r[1]}</td><td>{r[2]}</td><td>{r[3]}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
      <Src>{source}</Src>
    </figure>
  );
}

const PILLARS = [
  ['Finanzanalyse', [['Jahresabschlussanalyse', ['Finanzbasis', 'Ertragslage', 'Liquidität']], ['Aktuelle Finanzbewertung', ['Unterjährige u. vorläufige Zahlen']], ['Aktuelle Finanzbewertung', ['Bilanzpolitik']]]],
  ['Potenzialanalyse', [['Marktpotenzial', ['Standort und Umwelt', 'Markt und Konkurrenz', 'Kunden, Vertrieb, Absatz', 'Produkte und Sortiment']], ['Führungspotenzial', ['Management', 'Rechnungswesen', 'Personal u. Organisation', 'Unternehmensplanung']], ['Produktionspotenzial', ['Fertigung u. Technologie', 'Beschaffung / Lagerhaltung', 'Forschung u. Entwicklung', 'Investitionen']]]],
  ['Branchenaussichten', [['Branchenrating der Bank', []], ['Marktausfallrate', []]]],
  ['Kreditbeziehung', [['Besicherung', []], ['Kreditstruktur', []], ['Kundenbeziehung', []]]],
];

export function CreditCheck() {
  return (
    <figure className="v2-cf2 v2-cf2-check">
      <figcaption>Kreditwürdigkeitsprüfung: drei Säulen ergeben das Bonitätsrating, die vierte führt zum Kreditrating</figcaption>
      {PILLARS.map(([t, groups], i) => (
        <div key={t} className={`v2-cf2-check__c${i === 3 ? ' is-k' : ''}`}>
          <h4>{t}</h4>
          {groups.map(([g, xs], k) => <div key={k}><strong>{g}</strong>{xs.length > 0 && <ul>{xs.map((x) => <li key={x}>{x}</li>)}</ul>}</div>)}
        </div>
      ))}
      <p className="is-b">Bonitätsrating</p>
      <p className="is-k">Kreditrating</p>
      <Src>PDF 10 · Folie 19 · Struktur und Beschriftungen aus PDF-Vektoren rekonstruiert; Koordinaten dienen nur dem Layout.</Src>
    </figure>
  );
}
