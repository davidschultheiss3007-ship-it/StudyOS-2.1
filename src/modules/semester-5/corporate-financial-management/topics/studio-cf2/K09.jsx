import { Sketch, Src } from './kit.jsx';
import './k09.css';

const STAGES = [
  { g: 'Early Stage', t: 'Seed', x: ['Produktkonzept', 'Unternehmenskonzept', 'F & E'] },
  { g: 'Early Stage', t: 'Start up', x: ['Unternehmensgründung', 'Produktionsbeginn', 'Markteinführung'] },
  { g: 'Later Stage', t: 'Expansion, Replacement, Turnaround, Bridge', x: ['Marktdurchdringung', 'Ausbau des Vertriebs', 'Vorbereitung Börsengang', 'Konsolidierung', 'Akquisitionen'] },
  { g: 'Buy-outs', t: 'Mezzanine', x: ['Spin-Off', 'MBO', 'MBI'] },
  { g: 'Divesting Stage', t: 'Ausstieg', hide: true, x: ['IPO', 'Trade Sale', 'Buy Back', 'Secondary Purchase', 'Liquidation'] },
];
// Anfang und Ende in % der Phasenbreite, aus den PDF-Vektoren der Folie 2.
const FUNDS = [
  ['Eigene Mittel', 0, 32.4, 'r'], ['Öffentliche Fördermittel', 0, 32.4, 'r'], ['Private Equity', 7.6, 100, 'l'],
  ['Mezzanine', 20.6, 100, 'l'], ['Fremdfinanzierung', 47.5, 100, 'l'], ['Börse', 53.5, 100, 'l'],
];

export function LifeCycle() {
  return (
    <figure className="v2-cf2 v2-cf2-life">
      <figcaption>Unternehmensphasen: IPO in der Divesting Stage <small>zunehmende Unternehmensreife von Phase 1 bis 5</small></figcaption>
      <ol className="v2-cf2-life__s">
        {STAGES.map((s) => (
          <li key={s.t}>
            <h4><small>{s.g}</small>{!s.hide && s.t}</h4>
            <ul>{s.x.map((x) => <li key={x} className={x === 'IPO' ? 'is-ipo' : undefined}>{x}</li>)}</ul>
          </li>
        ))}
      </ol>
      <p className="v2-cf2-life__l">Verlauf über die Phasen</p>
      <Sketch vb={[964, 180]} h={210} alt="Risiko steigt früh stark und fällt danach. Der Kapitalzuführungsbedarf erreicht später sein Maximum. Das Ergebnis ist zunächst negativ und steigt danach bis zum Ausstieg." paths={[
        { d: 'M156 0V180M321 0V180M626 0V180M802 0V180', c: 'var(--color-border-strong)', w: 1 },
        { d: 'M0 106H964', c: 'line', w: 1.2 },
        { d: 'M2 106C23 58 43 4 99 5C143 9 201 40 408 78C461 88 510 92 547 96', c: 'red' },
        { d: 'M2 106C49 76 191 27 227 29C317 25 544 84 544 84', c: 'orange', dash: true },
        { d: 'M2 106C27 139 82 170 118 168C230 162 300 104 405 77C555 37 704 19 881 6', c: 'blue' },
      ]} labels={[
        { x: 112, y: 0, t: 'Risiko', b: true }, { x: 240, y: 22, t: 'Kapitalzuführungsbedarf', b: true }, { x: 130, y: 172, t: 'Gewinn/Verlust', b: true },
        { x: 6, y: 8, t: '+' }, { x: 6, y: 172, t: '−' },
      ]} />
      <p className="v2-cf2-life__l">Finanzierungsquellen</p>
      <ul className="v2-cf2-life__f">
        {FUNDS.map(([t, a, b, dir]) => <li key={t}><span className={`is-${dir}`} style={{ marginLeft: `${a}%`, width: `${b - a}%` }}>{t}</span></li>)}
      </ul>
      <Src>PDF 9 · Folie 2 · Struktur und Beschriftungen aus PDF-Vektoren rekonstruiert; Koordinaten dienen nur dem Layout.</Src>
    </figure>
  );
}

const COSTS = [
  ['Vorbereitung und Umwandlung', 0.2, 0.4, '0,2–0,4'],
  ['Börseneinführung einschließlich Bankplatzierungsprovision', 4.8, 8, '4,8–8'],
  ['Laufende jährliche Kosten nach Börseneinführung', 0.4, 0.6, '0,4–0,6'],
  ['Gesamt im IPO-Jahr', 5.4, 9, '5,4–9'],
];

export function CostStatement() {
  const low = [0, 0.2, 5, 0];
  return (
    <figure className="v2-cf2 v2-cf2-doc v2-cf2-cost">
      <div className="v2-cf2-doc__h"><strong>Beispielunternehmen: Kosten im IPO-Jahr</strong><span>Emissionsvolumen 100 Mio. EUR · ca.-Angaben in Mio. EUR</span></div>
      <ul>
        {COSTS.map(([t, a, b, v], i) => (
          <li key={t} className={i === 3 ? 'is-sum' : undefined}>
            <span>{t}</span>
            <i aria-hidden="true"><b style={{ left: `${(low[i] / 9) * 100}%`, width: `${(a / 9) * 100}%` }} /><em style={{ left: `${((low[i] + a) / 9) * 100}%`, width: `${((b - a) / 9) * 100}%` }} /></i>
            <strong>{v}</strong>
          </li>
        ))}
      </ul>
      <p className="v2-cf2-src">Voller Balken: unterer Wert, an die unteren Werte der vorigen Posten angesetzt. Schraffur: Spanne bis zum oberen Wert. Quelle: PDF 9 · Folie 10.</p>
    </figure>
  );
}

// Start, Ende in % der Zeitachse; Positionen aus den PDF-Vektoren der Folie 13.
const GANTT = [
  ['Planung & Vorbereitung', [['Kick-off', 0, 2.4], ['Auswahl externe Berater (IR-/PR-Agentur)', 2.6, 5], ['Einladung Syndikatsbanken', 5, 9, 'ca. 1 Woche']]],
  ['Strukturierung', [['Due Diligence', 9.6, 16.3, 'ca. 1–2 Wochen'], ['Prospekterstellung', 16.2, 60.2, 'ca. 8–12 Wochen', 74.7]]],
  ['Realisierung & Marketing', [['Erstellung Analystenpräsentation', 34.5, 59.1], ['Analystenpräsentation', 60.1, 62.6], ['Erstellung Research', 63.6, 74.7, 'ca. 2–3 Wochen'], ['Veröffentlichung Research', 74.7, 77.2], ['Billigungsverfahren', 63.6, 74.7, 'ca. 15 Börsentage'], ['Druck Prospekt', 74.2, 76.8], ['Veröffentlichung Verkaufsprospekt', 77.5, 79.2, '', 0, true]]],
  ['Preisbildung & Sekundärmarkt', [['Bookbuilding', 78.7, 85.4], ['Zuteilung/Pricing', 85.4, 86.2], ['erster Handelstag', 87.5, 88.3]]],
];

export function IpoGantt() {
  return (
    <figure className="v2-cf2 v2-cf2-gantt">
      <figcaption>IPO-Zeitplan: Gantt-Beispiel über fünf Monate</figcaption>
      {GANTT.map(([phase, tasks]) => (
        <section key={phase} aria-label={phase}>
          <h4>{phase}</h4>
          <ul>
            {tasks.map(([t, a, b, d, ext, hot]) => (
              <li key={t}>
                <span>{t}{d && <small> {d}</small>}</span>
                <i aria-hidden="true"><b className={hot ? 'is-hot' : undefined} style={{ left: `${a}%`, width: `${b - a}%` }} />{ext > 0 && <b className="is-hot" style={{ left: `${b}%`, width: `${ext - b}%` }} />}</i>
              </li>
            ))}
          </ul>
        </section>
      ))}
      <Src>PDF 9 · Folie 13 · Deutsche Börse (2009) · Struktur und Beschriftungen aus PDF-Vektoren rekonstruiert; Koordinaten dienen nur dem Layout.</Src>
    </figure>
  );
}
