// Kapitel 6: Hypothesentests. Alle Testwerte aus den gedruckten R-Ausgaben,
// Folien 285–288; kritische Werte sind aus der t-Verteilung berechnet.
import { Plot } from './Charts.jsx';
import { C, de } from './base.js';
import { normPdf, tQuantile } from '../../components/stat.js';

const linear = (a, b, from, to) => v => from + ((v - a) / (b - a)) * (to - from);

const SPUREN = [
  ['Unschuldsvermutung', 'Der Angeklagte ist unschuldig.', 'Nullhypothese H0', 'Übliche Aussage bzw. Status quo; Ausgangspunkt der Bewertung der gesammelten Daten.'],
  ['Anklage', 'Der Angeklagte ist schuldig. Die Beweislast liegt bei der Anklage.', 'Alternativhypothese H1', 'Unübliche Aussage, für die Belege gesammelt werden.'],
  ['Beweise präsentieren', 'Belege vor Gericht vorlegen.', 'Daten sammeln', 'Leitfrage: Können diese Daten plausibel zufällig entstanden sein, wenn H0 stimmt?'],
];
export function Verhandlung() {
  return (
    <div>
      <div className="v2-ds2-spuren">
        <div className="is-kopf">Vor Gericht</div><div className="is-kopf">Im Hypothesentest · Folien 277–278</div>
        {SPUREN.flatMap(([a, at, b, bt]) => [<div key={a}><b>{a}</b>{at}</div>, <div key={b}><b>{b}</b>{bt}</div>])}
      </div>
      <div className="v2-ds2-urteile">
        <div><b>„schuldig“ → H0 verwerfen</b>Die Beweise reichen aus. Sehr unwahrscheinliche Daten sprechen gegen H0; die Schwelle wird vorher festgelegt.</div>
        <div><b>„nicht schuldig“ → H0 nicht verwerfen</b>Kein Beweis der Unschuld und kein Beweis von H0. Folie 278: nicht von „Annahme der Nullhypothese“ sprechen.</div>
      </div>
    </div>
  );
}

export function Testweg() {
  return (
    <div className="v2-ds2-weg">
      <div className="is-voll"><b>1 · Hypothesen</b> H0 und H1 formulieren.<em>Januar: H0 Überrendite gleich null; H1 Überrendite ungleich null (zweiseitig).</em></div>
      <div className="is-voll"><b>2 · Testniveau α</b> bestimmen: zulässige Fehlerwahrscheinlichkeit vor dem Test wählen, z. B. 0,05 oder 0,01.<em>Januar: Testniveau 0,05.</em></div>
      <div className="is-gabel">Weg A · kritischer Wert (Folie 280)</div>
      <div className="is-gabel">Weg B · p-Wert (Folie 283)</div>
      <div><b>3 · Prüfgröße</b> (Teststatistik) aus der Stichprobe berechnen und ihre Verteilung ermitteln.</div>
      <div><b>3 · p-Wert</b> berechnen: Statistiksoftware liefert ihn aus der Stichprobe.</div>
      <div><b>4 · Kritischen Wert</b> aus der Verteilung und α bestimmen: die Grenze, deren Unter- oder Überschreiten zur Ablehnung führt.<em>Januar: 97,5%-Quantil der t-Verteilung mit n − 1 Freiheitsgraden (Folie 281).</em></div>
      <div><b>4 · Vergleichen:</b> p kleiner α, dann H0 ablehnen; sonst H0 nicht verwerfen.</div>
      <div><b>5 · Vergleichen und entscheiden:</b> Prüfgröße mit kritischem Wert vergleichen; jenseits der Grenze wird H0 verworfen.</div>
      <div aria-hidden="true" />
      <div className="is-voll is-ziel"><b>Gleiche Daten, gleiches α: gleiche Entscheidung.</b> Der p-Wert zeigt zusätzlich, wie knapp sie ausfällt.</div>
    </div>
  );
}

const f0 = v => normPdf(v);
const f1 = v => normPdf(v, 2);
function Zelle({ curve, from, to, color }) {
  const x = linear(-3.2, 5.2, 0, 200);
  const y = linear(0, 0.42, 58, 4);
  const pts = (f, a, b) => Array.from({ length: 61 }, (_, i) => { const v = a + ((b - a) * i) / 60; return `${i ? 'L' : 'M'}${x(v).toFixed(1)},${y(f(v)).toFixed(1)}`; }).join('');
  return (
    <svg viewBox="0 0 200 62" aria-hidden="true">
      <path d={`${pts(curve, from, to)}L${x(to)},58L${x(from)},58Z`} fill={color} opacity="0.55" />
      <path d={pts(f0, -3.2, 5.2)} fill="none" stroke={C.ink} strokeWidth={curve === f0 ? 2 : 0.8} />
      <path d={pts(f1, -3.2, 5.2)} fill="none" stroke={C.teal} strokeWidth={curve === f1 ? 2 : 0.8} strokeDasharray="5 3" />
      <line x1={x(1.6409)} x2={x(1.6409)} y1="2" y2="60" stroke={C.ink} />
    </svg>
  );
}
export function Fehlerfelder() {
  return (
    <figure className="v2-ds2-chart">
      <div className="v2-ds2-matrix">
        <div className="is-ecke" /><div className="is-kopf">In Wahrheit gilt H0</div><div className="is-kopf">In Wahrheit gilt H1</div>
        <div className="is-kopf is-zeile">H0 verwerfen</div>
        <div className="is-fehler"><strong className="is-zeichen">α</strong><Zelle curve={f0} from={1.6409} to={5.2} color={C.orange} /><strong>α-Fehler · Typ I</strong>H0 wird verworfen, obwohl H0 gilt. Die Quelle schreibt „H1 annehmen, obwohl H0 gilt“.</div>
        <div><strong className="is-zeichen">1−β</strong><Zelle curve={f1} from={1.6409} to={5.2} color={C.teal} /><strong>Richtig · Power</strong>H1 gilt und der Test erkennt es. Originallegende: 1 − β.</div>
        <div className="is-kopf is-zeile">H0 nicht verwerfen</div>
        <div><strong className="is-zeichen">1−α</strong><Zelle curve={f0} from={-3.2} to={1.6409} color={C.blue} /><strong>Richtig</strong>H0 gilt und wird nicht verworfen. (1 − α: Ergänzung, nicht auf der Folie.)</div>
        <div className="is-fehler"><strong className="is-zeichen">β</strong><Zelle curve={f1} from={-3.2} to={1.6409} color={C.orange} /><strong>β-Fehler · Typ II</strong>H0 wird nicht verworfen, obwohl H1 gilt. Folie 284 schreibt „H0 annehmen“, im Widerspruch zur Sprachregel auf Folie 278.</div>
      </div>
      <p className="v2-ds2-source">Folie 284. Durchgezogen: Verteilung unter H0; gestrichelt: unter H1; senkrecht: kritische Grenze. Kleine Kurven schematisch als Normalverteilungen.</p>
    </figure>
  );
}

const FAELLE = {
  nv1: ['0,33219', 0.33219, 99, '0,7404', -0.1555232, 0.2180686, 0.03127271],
  nv2: ['−0,77014', -0.77014, 99, '0,443', -0.2613355, 0.1151922, -0.07307165],
  welch: ['0,78067', 0.78067, 197.99, '0,4359', -0.1592345, 0.3679232, 0.10434436],
  aapl: ['3,4053', 3.4053, 3774, '0,0006678', 0.0004765784, 0.0017700808, 0.00112333],
};
/** Eine Testausgabe als Bild: Prüfgröße gegen Grenze, darunter Intervall gegen null. */
export function Urteil({ fall }) {
  const [tText, t, df, p, lo, hi, est] = FAELLE[fall];
  const crit = tQuantile(0.975, df);
  const reject = Math.abs(t) > crit;
  const digits = fall === 'aapl' ? 5 : 3;
  return (
    <Plot h={222} label={`t = ${tText}, kritische Grenze ±${de(crit, 2)}, p = ${p}. 95-Prozent-Intervall ${de(lo, digits)} bis ${de(hi, digits)}. H0 ${reject ? 'verwerfen' : 'nicht verwerfen'}.`}>
      {W => {
        const x = linear(-4.2, 4.2, 8, W - 8);
        const m = Math.max(Math.abs(lo), Math.abs(hi)) * 1.25;
        const c = linear(-m, m, 8, W - 8);
        const color = reject ? C.orange : C.blue;
        return (
          <>
            <text x="0" y="13" className="v2-ds2-strong">Prüfgröße t gegen kritische Grenze</text>
            <rect x="8" y="42" width={x(-crit) - 8} height="26" fill={C.orange} opacity="0.2" /><rect x={x(crit)} y="42" width={W - 8 - x(crit)} height="26" fill={C.orange} opacity="0.2" />
            <line x1="8" x2={W - 8} y1="68" y2="68" stroke={C.axis} />
            {[-crit, 0, crit].map(v => <text key={v} x={x(v)} y="86" textAnchor="middle">{v ? `${v < 0 ? '−' : '+'}${de(crit, 2)}` : '0'}</text>)}
            <line x1={x(t)} x2={x(t)} y1="38" y2="68" stroke={color} strokeWidth="3" /><circle cx={x(t)} cy="68" r="5.5" fill={color} />
            <text x={x(t)} y="32" textAnchor="middle" className="v2-ds2-strong v2-ds2-mono">{tText}</text>
            <text x="0" y="118" className="v2-ds2-strong">95%-Intervall gegen null</text>
            <line x1="8" x2={W - 8} y1="146" y2="146" stroke={C.axis} />
            <line x1={c(0)} x2={c(0)} y1="128" y2="162" stroke={C.ink} strokeWidth="1.8" strokeDasharray="4 3" />
            <line x1={c(lo)} x2={c(hi)} y1="146" y2="146" stroke={color} strokeWidth="7" /><circle cx={c(est)} cy="146" r="5.5" fill={C.sheet} stroke={C.ink} strokeWidth="2" />
            <text x={c(lo)} y="177" textAnchor="middle" className="v2-ds2-mono">{de(lo, digits)}</text><text x={Math.min(c(hi), W - 28)} y="177" textAnchor="middle" className="v2-ds2-mono">{de(hi, digits)}</text>
            <text x="0" y="213" className="v2-ds2-strong" style={{ fontSize: W < 322 ? 12 : 14 }}>p = {p} {reject ? 'liegt unter' : 'liegt über'} 0,05: H0 {reject ? 'verwerfen' : 'nicht verwerfen'}</text>
          </>
        );
      }}
    </Plot>
  );
}

export function Tickerwechsel() {
  return (
    <div className="v2-ds2-ticker">
      <b>Befehl</b><b>Apple (Kapitel 4–6)</b><b>S&amp;P500 (Folie 288)</b>
      <span>laden</span><code>getSymbols(&quot;<mark>AAPL</mark>&quot;, …)</code><code>getSymbols(&quot;<mark>^GSPC</mark>&quot;, …)</code>
      <span>xts-Objekt</span><code><mark>AAPL</mark></code><code><mark>GSPC</mark></code>
      <span>Renditen</span><code><mark>AAPL</mark>.return</code><code><mark>GSPC</mark>.return</code>
    </div>
  );
}

export function IndexBefund() {
  const rows = [[2.989827, 'Normal-Zufallszahlen · Folie 260', '2,99', C.mute], [9.987998, 'Apple · Folie 262', '9,99', C.blue], [16.17165, 'S&P500 · Folie 288', '16,17', C.orange]];
  return (
    <Plot h={290} label="Kurtosis: Normal-Zufallszahlen 2,99, Apple 9,99, S&P500 16,17. Korrelation der Renditen 0,6549755 auf der Skala von −1 bis 1.">
      {W => {
        const x = linear(0, 17, 0, W - 48);
        const r = linear(-1, 1, 12, W - 12);
        return (
          <>
            <text x="0" y="13" className="v2-ds2-strong">Kurtosis der Tagesrenditen</text>
            {rows.map(([v, name, text, color], i) => <g key={name}><text x="0" y={38 + i * 46}>{name}</text><rect x="0" y={44 + i * 46} width={x(v)} height="14" fill={color} opacity="0.7" /><text x={x(v) + 7} y={56 + i * 46} className="v2-ds2-strong v2-ds2-mono">{text}</text></g>)}
            <line x1={x(3)} x2={x(3)} y1="40" y2="154" stroke={C.ink} strokeDasharray="4 3" /><text x={Math.max(55, x(3))} y="170" textAnchor="middle">Normalreferenz 3</text>
            <text x="0" y="208" className="v2-ds2-strong">Korrelation mit Apple: 0,6549755</text>
            <line x1="12" x2={W - 12} y1="240" y2="240" stroke={C.axis} />
            {[-1, 0, 1].map(v => <g key={v}><line x1={r(v)} x2={r(v)} y1="234" y2="246" stroke={C.axis} /><text x={r(v)} y="264" textAnchor="middle">{de(v)}</text></g>)}
            <line x1={r(0)} x2={r(0.6549755)} y1="240" y2="240" stroke={C.orange} strokeWidth="4" /><circle cx={r(0.6549755)} cy="240" r="7" fill={C.orange} />
          </>
        );
      }}
    </Plot>
  );
}
