// Kapitel 1: Prüfungsweg, Agenda-Gabelung, Schlafstudie und Simulationsvergleich.
import './studio.css';

/** Beide Notenhürden vor der Gewichtung. */
export function AssessmentGates() {
  const parts = [
    { name: 'Hausarbeit', facts: ['Analyse eines Datensatzes von Finanzdaten', 'ca. 1.500–2.500 Wörter'] },
    { name: 'Präsentation', facts: ['Dauer: 15 Minuten'] },
  ];
  return (
    <figure className="v2-ds1-gates" aria-label="Erst müssen beide Teilleistungen mindestens 4,0 erreichen, dann werden sie 75 zu 25 gewichtet.">
      <div className="v2-ds1-gates-head">
        <h4>Erst die Hürde: beide mindestens 4,0</h4>
        <p><b>Hausarbeit und Präsentation müssen jeweils mindestens mit 4,0 bewertet werden.</b> Die Gewichtung 75:25 ersetzt diese Anforderung nicht.</p>
      </div>
      <div className="v2-ds1-gates-lanes">
        {parts.map(part => (
          <div className="v2-ds1-gate" key={part.name}>
            <div className="v2-ds1-gate-name"><h5>{part.name}</h5>{part.facts.map(f => <p key={f}>{f}</p>)}</div>
            <div className="v2-ds1-gate-scale" aria-hidden="true">
              <span className="v2-ds1-gate-pass">bestanden</span><span className="v2-ds1-gate-fail">nicht bestanden</span>
            </div>
          </div>
        ))}
        <div className="v2-ds1-gate v2-ds1-gate--axis" aria-hidden="true"><span /><div><span>1,0</span><span className="v2-ds1-gate-four">4,0</span><span>5,0</span></div></div>
      </div>
      <div className="v2-ds1-gates-then">
        <h4>Dann die Modulnote: 75 zu 25</h4>
        <div className="v2-ds1-weight">
          <div><b>75 %</b><span>Hausarbeit (Datenanalyse)</span></div>
          <div><b>25 %</b><span>Präsentation</span></div>
        </div>
      </div>
    </figure>
  );
}

const COMMON = [['1', 'Einführung'], ['2', 'Grundlagen quantitativer Datenanalyse'], ['3', 'Einführung in R'], ['4', 'Explorative Datenanalyse'], ['5', 'Die Normalverteilung']];

/** Ein gemeinsamer Fahrplan, der sich nur bei Kapitel 6 und 7 teilt. */
export function AgendaFork() {
  return (
    <figure className="v2-ds1-agenda">
      <ol className="v2-ds1-agenda-trunk">{COMMON.map(([n, t]) => <li key={n}><b>{n}</b><span>{t}</span></li>)}</ol>
      <div className="v2-ds1-agenda-fork">
        <div>
          <h5>Agenda auf Folie 8</h5>
          <p><b>6</b><span className="v2-ds1-agenda-shared">Lineare Regression</span></p>
          <p><b>7</b><span>Regressionsdiagnostik</span></p>
        </div>
        <div>
          <h5>Agenda auf Folie 11</h5>
          <p><b>6</b><span>Hypothesentests</span></p>
          <p><b>7</b><span className="v2-ds1-agenda-shared">Lineare Regression</span></p>
        </div>
      </div>
      <ol className="v2-ds1-agenda-trunk" start={8}><li><b>8</b><span>Die Hausarbeit</span></li></ol>
    </figure>
  );
}

/** Eine Beobachtung gegen viele: worüber lässt sich etwas sagen? */
export function OneAndMany({ many = false }) {
  const dots = many ? Array.from({ length: 48 }, (_, i) => [12 + (i % 16) * 14.5, 14 + Math.floor(i / 16) * 18]) : [[12, 32]];
  return (
    <svg className="v2-ds1-onemany" viewBox="0 0 242 64" role="img" aria-label={many ? 'Viele Beobachtungen mit einem Durchschnitt' : 'Eine einzelne Beobachtung'}>
      {dots.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={many ? 'var(--v2-a)' : 'var(--v2-b)'} fillOpacity={many ? 0.55 : 1} />)}
    </svg>
  );
}

const CAFFEINE = [[1.09, 6.1], [1.00, 7.3], [0.94, 9.9], [1.03, 10.3], [0.97, 12.1], [1.00, 12.5], [1.09, 13.5], [1.10, 14.2], [1.04, 15.2], [1.09, 16.3], [1.09, 18.4]];
const SLEEP = [[1.91, 8.9], [1.96, 11.6], [1.89, 13.3], [1.96, 14.1], [2.07, 14.1], [1.93, 15.2], [1.94, 16.6], [2.00, 16.9], [2.08, 17.1], [2.04, 18.3], [2.07, 20.8]];

/** Folie 16: Einzelwerte, Mittelwerte und der Bereich, den beide Gruppen teilen. */
export function WordRecall() {
  const x = v => 40 + (v - 0.6) * 148;
  const y = v => 296 - (v - 5) * 16.6;
  const group = (points, label, mean, center, color, name) => (
    <g>
      {points.map(([a, b], i) => <circle key={i} cx={x(a)} cy={y(b)} r="4.5" fill={color} fillOpacity="0.6" stroke={color} />)}
      <line x1={x(center - 0.26)} x2={x(center + 0.26)} y1={y(mean)} y2={y(mean)} stroke="var(--v2-ink)" strokeWidth="3" />
      <text x={x(center)} y="318" textAnchor="middle" style={{ fontSize: 12.5, fontWeight: 650 }}>{name}</text>
      <text x={x(center - 0.26) - 16} y={y(mean) - 6} style={{ fontSize: 12, fontWeight: 650 }}>{label}</text>
    </g>
  );
  return (
    <figure className="v2-ds1-recall">
      <svg viewBox="0 0 320 336" role="img" aria-label="Erinnerte Wörter nach Koffein und Schlaf. Mittelwerte 12,25 und 15,25, starke Überlappung der Einzelwerte zwischen etwa 9 und 18 Wörtern.">
        <rect x="32" y={y(18.4)} width="284" height={y(8.9) - y(18.4)} fill="var(--v2-tray)" />
        <text x={x(1.5)} y={y(8.9) - 6} textAnchor="middle">in beiden Gruppen</text>
        {[5, 10, 15, 20].map(t => <g key={t}><line x1="32" x2="316" y1={y(t)} y2={y(t)} stroke="var(--learning-grid-line)" /><text x="26" y={y(t) + 4} textAnchor="end">{t}</text></g>)}
        <text x="4" y="13">Erinnerte Wörter</text>
        <line x1={x(1.26)} x2={x(1.5)} y1={y(12.25)} y2={y(12.25)} stroke="var(--v2-ink)" strokeDasharray="3 3" />
        <line x1={x(1.5)} x2={x(1.74)} y1={y(15.25)} y2={y(15.25)} stroke="var(--v2-ink)" strokeDasharray="3 3" />
        <line x1={x(1.5)} x2={x(1.5)} y1={y(12.25)} y2={y(15.25)} stroke="var(--v2-b)" strokeWidth="3" />
        <text x={x(1.5)} y={y(15.25) - 8} textAnchor="middle" style={{ fontSize: 16, fontWeight: 700 }}>+3</text>
        {group(CAFFEINE, 'Ø 12,25', 12.25, 1, 'var(--v2-b)', 'Koffein')}
        {group(SLEEP, 'Ø 15,25', 15.25, 2, 'var(--v2-a)', 'Schlaf')}
      </svg>
      <figcaption>Worterinnerung nach Behandlung: Einzelwerte und Mittelwerte. Folie 16; Punktpositionen aus der Folie übernommen, Mittelwertlinien gemäß Folientext.</figcaption>
    </figure>
  );
}

const SIM = [['−4,3', 30, 1], ['−3,4', 250, 1], ['−2,6', 620], ['−1,7', 1380], ['−0,9', 1910], ['0', 2370], ['0,9', 2020], ['1,7', 1380], ['2,6', 620], ['3,4', 210, 1], ['4,3', 30, 1]];

/** Folie 18: Beobachtung, Gegenmodell und Randanteil in einem Bild. */
export function SimulationBench() {
  return (
    <figure className="v2-ds1-bench">
      <div className="v2-ds1-bench-obs">
        <h4>Beobachtet</h4>
        <p className="v2-ds1-bench-delta">+3 Wörter</p>
        <p>Schlaf <b>15,25</b> gegen Koffein <b>12,25</b> im Mittel</p>
        <h4>Angenommen</h4>
        <p>Es gibt <b>keinen Unterschied</b> zwischen den Behandlungen. Simulationen zeigen, welche Mittelwertdifferenzen trotzdem zufällig auftreten können.</p>
      </div>
      <div className="v2-ds1-bench-plot">
        <h5>Im Modell vorhergesagte Differenzen, wenn es keinen Unterschied gibt</h5>
        <div className="v2-ds1-hist" role="img" aria-label="Histogramm simulierter Mittelwertdifferenzen um 0. Klassen von −4,3 bis 4,3 Wörtern mit den Häufigkeiten 30, 250, 620, 1380, 1910, 2370, 2020, 1380, 620, 210 und 30. Die Klassen ab 3 Wörtern in beiden Richtungen sind hervorgehoben.">
          {SIM.map(([k, n, tail]) => (
            <div key={k} className={tail ? 'v2-ds1-hist-tail' : undefined}>
              <span>{n}</span><i style={{ height: `${(n / 2370) * 90}%` }} />
            </div>
          ))}
          <em style={{ left: '18.3%' }}><span>−3</span></em>
          <em style={{ left: '81.7%' }}><span>+3 beobachtet</span></em>
        </div>
        <div className="v2-ds1-hist-axis" aria-hidden="true">{SIM.map(([k]) => <span key={k}>{k}</span>)}</div>
        <p className="v2-ds1-hist-unit">Mittelwertdifferenz in Wörtern; Höhe = Anzahl Simulationen</p>
        <figcaption>Folie 18 · Häufigkeiten aus der Folie abgelesen und auf 10 gerundet</figcaption>
      </div>
      <div className="v2-ds1-bench-read">
        <p className="v2-ds1-bench-share">0,0474</p>
        <p><b>Wenn es keinen Unterschied gibt</b>, haben nur 0,0474 der Simulationen, also knapp 5 %, eine Differenz von mindestens 3 erinnerten Wörtern. Der beobachtete Unterschied ist im Modell deshalb <b>eher selten</b>. In Kapitel 6 heißt diese Idee <b>p-Wert</b>.</p>
      </div>
    </figure>
  );
}

/** Folie 21: Was nach einer Studie mit der eigenen Einschätzung geschehen kann. */
export function BeliefUpdate() {
  const ways = [
    ['Bestätigen', 'Die Studie kann die bisherige Einschätzung bestätigen.'],
    ['Revidieren', 'Neue Erkenntnisse können Anlass geben, die eigene Einschätzung zu ändern.'],
    ['Verwerfen', 'Eine Studie kann auch zurückgewiesen werden; die Folie nennt in einer Fußnote „Fake News“.'],
  ];
  return (
    <div className="v2-ds1-belief">
      <p className="v2-ds1-belief-from">Ursprüngliche Einschätzung aus <b>Erfahrungen und Vorwissen</b></p>
      <p className="v2-ds1-belief-study">trifft auf <b>neue Studienergebnisse</b></p>
      <ul>{ways.map(([name, text]) => <li key={name}><h5>{name}</h5><span>{text}</span></li>)}</ul>
    </div>
  );
}
