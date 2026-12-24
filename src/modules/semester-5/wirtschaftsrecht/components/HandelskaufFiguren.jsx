// Eigene Grafik für Vorlesung 6 · Station 13 (§ 377 HGB).
// Zeitachse 1. November bis 15. Januar; Positionen tagesgenau aus dem Sachverhalt.
import { Verdict } from './Recht.jsx';
import './recht.css';
import './vl6.css';

const SPAN = 75; // Tage vom 1.11. bis 15.1.
const pos = d => `${(d / SPAN) * 100}%`;

const TICKS = [
  { d: 0, label: '1. Nov.' },
  { d: 30, label: '1. Dez.' },
  { d: 61, label: '1. Jan.' },
];

export function RuegeZeitleiste() {
  return (
    <figure className="wr-fig wr6-time">
      <figcaption>
        <p className="wr-fig__title">Zwei Mängel, zwei Uhren</p>
        <p className="wr-fig__lede">Eigene Zeitachse zu Station 13 (Folien 54–56): Beim offenen Mangel läuft die Frist ab Ablieferung, beim verdeckten ab Entdeckung (§ 377 Abs. 1, 3 HGB).</p>
      </figcaption>
      <div className="wr6-time__chart">
        <div className="wr6-time__axis" aria-hidden="true">
          {TICKS.map(t => (
            <span key={t.d} className="wr6-time__tick" style={{ left: pos(t.d) }}>{t.label}</span>
          ))}
        </div>

        <div className="wr6-time__lane">
          <p className="wr6-time__lane-label">Displays gesprungen · offener Mangel</p>
          <div className="wr6-time__track">
            <span className="wr6-time__span wr6-time__span--late" style={{ left: pos(2), width: `calc(${pos(21)})` }} />
            <span className="wr6-time__ev wr6-time__ev--up" style={{ left: pos(2) }}><b>3.11.</b> Lieferung, Kartons ungeöffnet</span>
            <span className="wr6-time__ev wr6-time__ev--bad wr6-time__ev--down" style={{ left: pos(23) }}><b>24.11.</b> Auspacken, Rüge</span>
            <span className="wr6-time__ev wr6-time__ev--muted wr6-time__ev--up" style={{ left: pos(30) }}><b>1.12.</b> Nutzung, unerheblich</span>
          </div>
          <div className="wr6-time__res"><Verdict tone="negative">genehmigt (§ 377 Abs. 2)</Verdict><span>Rüge zu spät</span></div>
        </div>

        <div className="wr6-time__lane">
          <p className="wr6-time__lane-label">Speichercontroller · verdeckter Mangel</p>
          <div className="wr6-time__track">
            <span className="wr6-time__span wr6-time__span--risk" style={{ left: pos(61), width: pos(11) }} />
            <span className="wr6-time__span wr6-time__span--ok" style={{ left: pos(72), width: pos(1) }} />
            <span className="wr6-time__ev wr6-time__ev--muted wr6-time__ev--up wr6-time__ev--right" style={{ left: pos(61) }}><b>Anfang Jan.</b> Abstürze</span>
            <span className="wr6-time__ev wr6-time__ev--good wr6-time__ev--down wr6-time__ev--right" style={{ left: pos(72) }}><b>12./13.1.</b> Entdeckung, Rüge</span>
          </div>
          <div className="wr6-time__res"><Verdict tone="positive">Rechte erhalten (Abs. 3, 4)</Verdict><span>Risiko: Entdeckung schon bei den ersten Abstürzen?</span></div>
        </div>
      </div>
      <p className="wr-source">Wirtschaftsrecht 2 · Vorlesung 6 · Folien 54–56 · Grafik: eigener Entwurf, Zeitachse maßstäblich in Tagen</p>
    </figure>
  );
}
