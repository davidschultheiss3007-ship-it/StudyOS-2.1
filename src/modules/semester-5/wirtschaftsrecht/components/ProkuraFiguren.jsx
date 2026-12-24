// Eigene Grafiken für Vorlesung 4 · Prokura und Handlungsvollmacht.
// Inhalte stammen aus den Folien 12, 24, 57 und 58; die Gestaltung ist ein
// eigener Entwurf und als solcher gekennzeichnet.
import { useState } from 'react';
import { Verdict } from './Recht.jsx';
import './recht.css';
import './prokura.css';

/* ------------------------------------------------------------------ */
/* Folie 12 · Arten der Prokura als Unterschriftsbilder                 */
/* ------------------------------------------------------------------ */

function Signer({ x, y, label, tone = 'p' }) {
  return (
    <g className={`wr4-signer wr4-signer--${tone}`}>
      <circle cx={x} cy={y} r="15" />
      <text x={x} y={y + 4} textAnchor="middle">{label}</text>
    </g>
  );
}

function Target({ x = 168, y = 46 }) {
  return (
    <g className="wr4-target">
      <rect x={x - 30} y={y - 15} width="60" height="30" rx="7" />
      <text x={x} y={y + 4} textAnchor="middle">GmbH</text>
    </g>
  );
}

const KINDS = [
  {
    name: 'Einzelprokura',
    rule: 'allein',
    svg: (
      <>
        <Signer x={40} y={46} label="P" />
        <line className="wr4-edge" x1="56" y1="46" x2="134" y2="46" markerEnd="url(#wr4-arrow)" />
        <Target />
      </>
    ),
  },
  {
    name: 'Gesamtprokura (allseitig)',
    rule: 'nur gemeinsam',
    svg: (
      <>
        <Signer x={34} y={24} label="P1" />
        <Signer x={34} y={68} label="P2" />
        <path className="wr4-edge" d="M50 24 H78 V68 H50" fill="none" />
        <line className="wr4-edge" x1="78" y1="46" x2="134" y2="46" markerEnd="url(#wr4-arrow)" />
        <text className="wr4-mini" x="96" y="38" textAnchor="middle">zusammen</text>
        <Target />
      </>
    ),
  },
  {
    name: 'halbseitig',
    rule: 'A allein, B nur mit A',
    svg: (
      <>
        <Signer x={34} y={24} label="A" />
        <Signer x={34} y={68} label="B" tone="weak" />
        <line className="wr4-edge" x1="50" y1="24" x2="136" y2="40" markerEnd="url(#wr4-arrow)" />
        <path className="wr4-edge wr4-edge--dashed" d="M50 68 Q 64 46 50 30" fill="none" />
        <line className="wr4-edge wr4-edge--dashed" x1="50" y1="68" x2="136" y2="52" />
        <text className="wr4-mini" x="96" y="82" textAnchor="middle">B nur mit A</text>
        <Target />
      </>
    ),
  },
  {
    name: 'gemischt',
    rule: 'Prokurist nur mit Geschäftsführer',
    svg: (
      <>
        <Signer x={34} y={24} label="GF" tone="organ" />
        <Signer x={34} y={68} label="P" />
        <path className="wr4-edge" d="M50 24 H78 V68 H50" fill="none" />
        <line className="wr4-edge" x1="78" y1="46" x2="134" y2="46" markerEnd="url(#wr4-arrow)" />
        <text className="wr4-mini" x="96" y="38" textAnchor="middle">zusammen</text>
        <Target />
      </>
    ),
  },
];

export function ProkuraArten() {
  return (
    <figure className="wr-fig wr4-kinds">
      <figcaption>
        <p className="wr-fig__title">Wer muss unterschreiben, damit die GmbH gebunden ist?</p>
        <p className="wr-fig__lede">Eigene Darstellung der vier Prokura-Arten aus Folie 12. Kreise sind Unterschriften, der Pfeil zeigt die Bindung der GmbH.</p>
      </figcaption>
      <svg width="0" height="0" aria-hidden="true" style={{ position: 'absolute' }}>
        <defs>
          <marker id="wr4-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
            <path d="M0 0 L10 5 L0 10 z" className="wr4-arrowhead" />
          </marker>
        </defs>
      </svg>
      <ul className="wr4-kinds__grid">
        {KINDS.map(k => (
          <li key={k.name} className="wr4-kind">
            <svg viewBox="0 0 210 92" role="img" aria-label={`${k.name}: ${k.rule}`}>{k.svg}</svg>
            <p className="wr4-kind__name">{k.name}</p>
            <p className="wr4-kind__rule">{k.rule}</p>
          </li>
        ))}
      </ul>
      <p className="wr-source">Wirtschaftsrecht 2 · Vorlesung 4 · Folie 12 · Grafik: eigener Entwurf</p>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Folie 24 · Können und Dürfen                                         */
/* ------------------------------------------------------------------ */

export function KoennenDuerfen() {
  return (
    <figure className="wr-fig wr4-kd">
      <figcaption>
        <p className="wr-fig__title">Der Prokurist kann mehr, als er darf</p>
        <p className="wr-fig__lede">Eigene Zonendarstellung zu Station 5 (Folien 22–25): Die interne Wertgrenze schränkt nur das Dürfen ein; die Vertretungsmacht nach außen reicht weiter. Erst Kollusion oder evidenter Missbrauch fallen aus dem Schutz.</p>
      </figcaption>
      <div className="wr4-kd__out">
        <span className="wr4-kd__zone-label">Außerhalb des Schutzes · Kollusion (§ 138 Abs. 1 BGB) · evidenter Missbrauch (§ 242 BGB)</span>
        <div className="wr4-kd__case wr4-kd__case--out">
          <strong>Lieferant M · 90.000 €</strong>
          <span>Schwager kennt die Grenze und Annas Ablehnung; bewusste Umgehung</span>
          <Verdict tone="negative">nichtig</Verdict>
        </div>
        <div className="wr4-kd__can">
          <span className="wr4-kd__zone-label">Können · Außenverhältnis · Vertretungsmacht</span>
          <div className="wr4-kd__case">
            <strong>Lieferant L · 120.000 €</strong>
            <span>kennt die interne Regel nicht; Beschränkung Dritten gegenüber unwirksam (§ 50 Abs. 1 HGB)</span>
            <Verdict tone="positive">bindet</Verdict>
          </div>
          <div className="wr4-kd__may">
            <span className="wr4-kd__zone-label">Dürfen · Innenverhältnis</span>
            <p>„Prokuristen dürfen Verträge nur bis 50.000 € abschließen.“</p>
            <p className="wr4-kd__small">Überschreitung: Schadensersatz (§ 280 BGB), Abmahnung, Widerruf (§ 52 HGB)</p>
          </div>
        </div>
      </div>
      <p className="wr-source">Wirtschaftsrecht 2 · Vorlesung 4 · Folien 22–25 · Grafik: eigener Entwurf</p>
    </figure>
  );
}

/* ------------------------------------------------------------------ */
/* Folien 57–58 · Vertretungspyramide und Gesamtfall                    */
/* ------------------------------------------------------------------ */

const LEVELS = [
  { level: 'Organ', people: ['Anna'] },
  { level: 'Prokura', people: ['Bernd', 'Dana'] },
  { level: 'Handlungsvollmacht', people: ['Eva'] },
  { level: 'Abschlussvertreter', people: ['Max'] },
  { level: 'Ladenangestellte', people: ['Lea'] },
];

const PEOPLE = {
  Anna: { basis: 'Geschäftsführerin (§ 35 GmbHG)', loan: ['ja'], charge: ['ja'] },
  Bernd: { basis: 'Einzelprokura (§ 49)', loan: ['ja'], charge: ['nein (§ 49 Abs. 2)'] },
  Dana: { basis: 'Filialprokura Hamburg (§ 50 Abs. 3)', loan: ['nein'], charge: ['nein'] },
  Eva: { basis: 'Generalhandlungsvollmacht (§ 54)', loan: ['nein (§ 54 Abs. 2)'], charge: ['nein'] },
  Max: { basis: 'Abschlussvertreter (§ 55)', loan: ['nein'], charge: ['nein'] },
  Lea: { basis: 'Ladenangestellte (§ 56)', loan: ['nein'], charge: ['nein'] },
};

export function Vertretungspyramide() {
  const [who, setWho] = useState('Bernd');
  const p = PEOPLE[who];
  return (
    <figure className="wr-fig wr4-pyr">
      <figcaption>
        <p className="wr-fig__title">Station 13 · Wer darf Darlehen und Grundschuld unterschreiben?</p>
        <p className="wr-fig__lede">Pyramide nach dem Merksatz der Folie 58, Ergebnisse aus der Tabelle der Folie 57. Wählen Sie eine Person; die vollständige Tabelle steht darunter.</p>
      </figcaption>
      <div className="wr4-pyr__layout">
        <ol className="wr4-pyr__levels" aria-label="Vertretungsstufen, von der weitesten Macht abwärts">
          {LEVELS.map((l, i) => (
            <li key={l.level} className="wr4-pyr__level" style={{ '--wr4-w': `${46 + i * 13.5}%` }}>
              <span className="wr4-pyr__name">{l.level}</span>
              <span className="wr4-pyr__people">
                {l.people.map(n => (
                  <button key={n} type="button" className="wr-chip" aria-pressed={who === n} onClick={() => setWho(n)}>{n}</button>
                ))}
              </span>
            </li>
          ))}
        </ol>
        <div className="wr4-pyr__detail" aria-live="polite">
          <p className="wr4-pyr__who">{who}</p>
          <p className="wr4-pyr__basis">{p.basis}</p>
          <dl className="wr4-pyr__dl">
            <div><dt>Darlehen 500.000 €</dt><dd><Verdict>{p.loan[0]}</Verdict></dd></div>
            <div><dt>Grundschuld am Loft</dt><dd><Verdict>{p.charge[0]}</Verdict></dd></div>
          </dl>
        </div>
      </div>
      <p className="wr4-pyr__axis">Je höher in der Pyramide, desto weiter die Macht.</p>
      <p className="wr-source">Wirtschaftsrecht 2 · Vorlesung 4 · Folien 57–58 · Grafik: eigener Entwurf</p>
    </figure>
  );
}
