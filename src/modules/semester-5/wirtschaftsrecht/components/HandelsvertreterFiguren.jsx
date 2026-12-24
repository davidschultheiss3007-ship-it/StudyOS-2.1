// Eigene Grafiken für Vorlesung 5 · Der Handelsvertreter.
import { useState } from 'react';
import './recht.css';
import './vl5.css';

/* Folie 36 · Kündigungsfristen nach § 89 Abs. 1 HGB */
const STAFFEL = [
  { years: '1. Jahr', months: 1, label: '1 Monat' },
  { years: '2. Jahr', months: 2, label: '2 Monate' },
  { years: '3. bis 5. Jahr', months: 3, label: '3 Monate', max: true },
  { years: 'ab 6. Jahr', months: 6, label: '6 Monate' },
];

export function Fristenstaffel() {
  return (
    <figure className="wr-fig wr5-staffel">
      <figcaption>
        <p className="wr-fig__title">Ordentliche Kündigung: Frist wächst mit der Vertragsdauer</p>
        <p className="wr-fig__lede">Staffel der Folie 36, jeweils zum Monatsende (§ 89 Abs. 1 S. 3). Balkenlänge = Monate. Max ist im dritten Vertragsjahr.</p>
      </figcaption>
      <ol className="wr5-staffel__rows">
        {STAFFEL.map(s => (
          <li key={s.years} className={`wr5-staffel__row${s.max ? ' wr5-staffel__row--max' : ''}`}>
            <span className="wr5-staffel__years">{s.years}</span>
            <span className="wr5-staffel__track" aria-hidden="true">
              {Array.from({ length: 6 }, (_, i) => (
                <span key={i} className={`wr5-staffel__cell${i < s.months ? ' is-on' : ''}`} />
              ))}
            </span>
            <span className="wr5-staffel__label">{s.label}{s.max && <em> · Max</em>}</span>
          </li>
        ))}
      </ol>
      <div className="wr5-staffel__calc">
        <span><strong>Hilfsweise ordentlich:</strong> drittes Jahr: 3 Monate</span>
        <span aria-hidden="true">→</span>
        <span>15.12.</span>
        <span aria-hidden="true">→</span>
        <span>Monatsende</span>
        <span aria-hidden="true">→</span>
        <span className="wr5-staffel__end">31.12.</span>
      </div>
      <p className="wr-source">Wirtschaftsrecht 2 · Vorlesung 5 · Folie 36 · Grafik: eigener Entwurf · für den Unternehmer nicht kürzer als für den HV (§ 89 Abs. 2)</p>
    </figure>
  );
}

/* Folie 40 · Höchstbetrag nach § 89b Abs. 2 HGB */
const fmt = n => new Intl.NumberFormat('de-DE', { maximumFractionDigits: 2 }).format(n);

export function Ausgleichsrechner() {
  const [vals, setVals] = useState([30000, 36000, 42000]);
  const invalid = vals.map(v => v === '' || !Number.isFinite(Number(v)) || Number(v) < 0);
  const valid = !invalid.includes(true);
  const nums = vals.map((v, i) => invalid[i] ? 0 : Number(v));
  const avg = nums.reduce((sum, n) => sum + n / nums.length, 0);
  const DEMAND = 40000;
  const max = Math.max(...nums, DEMAND, 1);
  const set = (i, v) => setVals(vs => vs.map((x, k) => (k === i ? v : x)));
  return (
    <figure className="wr-fig wr5-calc">
      <figcaption>
        <p className="wr-fig__title">Höchstbetrag des Ausgleichs (§ 89b Abs. 2 HGB)</p>
        <p className="wr-fig__lede">Eine Jahresprovision im Durchschnitt der letzten fünf Jahre; bei kürzerer Dauer zählt die Vertragszeit. Voreingestellt sind Max’ Provisionen aus Folie 38. Der Höchstbetrag ist nicht automatisch der geschuldete Ausgleich.</p>
      </figcaption>
      <div className="wr5-calc__grid">
        {vals.map((v, i) => (
          <label key={i} className="wr5-calc__year">
            <span className="wr5-calc__ylabel">{i < 2 ? `${i + 1}. Vertragsjahr` : 'laufendes Jahr (hochgerechnet)'}</span>
            <span className="wr5-calc__bar" aria-hidden="true">
              <span className="wr5-calc__fill" style={{ height: `${(nums[i] / max) * 100}%` }} />
              <span className="wr5-calc__demand" style={{ bottom: `${(DEMAND / max) * 100}%` }}>{i === 0 ? 'verlangt 40.000 €' : ''}</span>
            </span>
            <span className="wr5-calc__input">
              <input
                type="number"
                inputMode="decimal"
                min="0"
                step="any"
                aria-invalid={invalid[i]}
                value={v}
                onChange={e => set(i, e.target.value)}
                aria-label={`Provision ${i < 2 ? `${i + 1}. Vertragsjahr` : 'laufendes Jahr'} in Euro`}
              />
              <span>€</span>
            </span>
          </label>
        ))}
        <div className="wr5-calc__result" aria-live="polite">
          <span className="wr5-calc__ylabel">Durchschnitt = Höchstbetrag</span>
          {valid ? <>
          <span className="wr5-calc__avg">{fmt(avg)} €</span>
          <span className="wr5-calc__formula">({nums.map(fmt).join(' + ')}) : {nums.length}</span>
          {nums.join() === '30000,36000,42000' && <span className="wr5-calc__note">Wert der Folie 40</span>}
          </> : <span>Bitte für jedes Jahr eine Provision ab 0 Euro eingeben.</span>}
        </div>
      </div>
      <p className="wr-source">Wirtschaftsrecht 2 · Vorlesung 5 · Folien 38–40 · Rechenhilfe: eigener Entwurf · Max verlangt 40.000 €</p>
    </figure>
  );
}
