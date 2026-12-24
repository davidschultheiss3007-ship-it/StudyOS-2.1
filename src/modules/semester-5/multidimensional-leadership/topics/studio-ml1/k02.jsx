import { useState } from 'react';
import { Fig, Tree, Tbl } from './kit.jsx';
import './k02.css';

const Z = ({ k, bez, children }) => <div><p><b>{k}</b>{bez && <small>{bez}</small>}</p><p>{children}</p></div>;

export function Funktionslinie() {
  const f = [
    ['Operationalisierung', 'Ziele konkret fass- und messbar machen.'],
    ['Vorgabe', 'Kritische Zielwerte als Vorgabe für Teilbereiche des Unternehmens festlegen.'],
    ['Steuerung', 'Komplexe Steuerungsprozesse durch eine oder wenige Kennzahlen vereinfachen.'],
    ['Kontrolle', 'Basis für Soll-Ist-Vergleiche und Ursachenanalysen.'],
  ];
  return (
    <Fig title="Eine Kennzahl, vier Funktionen" source="PDF-Seite 19 · S 18">
      <ul className="v2-ml1-fkt">{f.map(([a, b]) => <li key={a}><b>{a}sfunktion</b><span>{b}</span></li>)}</ul>
    </Fig>
  );
}

export function Kennzahlenkarte() {
  return (
    <Fig title="Traditionelle Finanzkennzahlen: Kategorien und Aussagefragen" source="PDF-Seite 20 · S 19 · Weber/Schäffer">
      <div className="v2-ml1-kzk">
        <p className="v2-ml1-kzk__s">Gesamtergebnis</p>
        <section aria-label="Gesamtergebnis, absolut"><h4>Absolut</h4>
          <Z k="Jahresüberschuss">Wie hoch ist das für die Eigenkapitalgeber erwirtschaftete Ergebnis des Unternehmens?</Z>
        </section>
        <section aria-label="Gesamtergebnis, relativ"><h4>Relativ</h4>
          <Z k="ROS" bez="Umsatzbezug">Wie viel Erfolg hat das Unternehmen je Euro Umsatz erzielt?</Z>
          <Z k="ROE" bez="EK-Bezug">Wie erfolgreich hat das Unternehmen mit dem zur Verfügung gestellten Eigenkapital gearbeitet?</Z>
          <Z k="ROA" bez="GK-Bezug">Wie erfolgreich wurde mit dem insgesamt investierten Kapital gearbeitet?</Z>
        </section>
        <p className="v2-ml1-kzk__s">Ergebnis der operativen Geschäftstätigkeit</p>
        <section aria-label="Operatives Ergebnis, absolut"><h4>Absolut</h4>
          <Z k="EBIT">Wie hoch ist das Ergebnis aus der operativen Tätigkeit des Unternehmens?</Z>
          <Z k="EBITDA">Wie hoch ist das Ergebnis aus operativer Tätigkeit vor Investitionsaufwand?</Z>
        </section>
        <section aria-label="Operatives Ergebnis, relativ"><h4>Relativ</h4>
          <Z k="ROCE">Wie erfolgreich wurde mit dem gebundenen bzw. operativ eingesetzten Kapital gearbeitet?</Z>
        </section>
      </div>
    </Fig>
  );
}

const ALLE = 'Alle Wirtschaftszweige';
const N = {
  c: 'Chemie-/Pharmaindustrie', d: 'Dienstleistungen', i: 'Information und Kommunikation', m: 'Maschinenbau', b: 'Baugewerbe', t: 'Textilindustrie', p: 'Produzierendes Gewerbe',
  v: 'Verarbeitendes Gewerbe', e: 'Energie- und Wasserversorgung', x: 'Metallindustrie', f: 'Fahrzeugbau', n: 'Nahrungsmittelindustrie', l: 'Verkehr und Logistik', h: 'Handel', a: ALLE,
};
const RANG = [
  ['ROS', [['c', 7.9], ['d', 7.4], ['i', 6.9], ['m', 6.5], ['b', 6.0], ['t', 5.1], ['p', 4.8], ['v', 4.7], ['e', 4.3], ['x', 4.1], ['f', 3.8], ['n', 3.6], ['l', 3.5], ['h', 2.8], ['a', 4.4]]],
  ['ROE', [['b', 48.7], ['d', 38.6], ['h', 27.0], ['m', 22.0], ['t', 18.6], ['n', 17.4], ['e', 17.1], ['p', 16.6], ['x', 15.6], ['v', 14.8], ['c', 14.4], ['i', 12.0], ['f', 8.7], ['l', 7.8], ['a', 18.7]]],
  ['ROA', [['d', 10.4], ['h', 8.6], ['t', 8.6], ['b', 8.3], ['m', 8.0], ['n', 7.3], ['c', 7.1], ['x', 7.0], ['p', 6.4], ['e', 6.4], ['v', 6.2], ['i', 5.3], ['l', 4.1], ['f', 4.1], ['a', 6.9]]],
  ['ROCE', [['b', 22.4], ['d', 21.8], ['m', 18.9], ['h', 18.2], ['t', 15.8], ['p', 13.9], ['n', 13.5], ['x', 13.4], ['c', 13.3], ['v', 13.3], ['e', 12.9], ['f', 10.7], ['i', 9.8], ['l', 6.8], ['a', 14.3]]],
];

export function Branchenrang() {
  const [hot, setHot] = useState('h');
  const de = v => v.toLocaleString('de-DE', { minimumFractionDigits: 1 });
  return (
    <Fig title="Dieselben Wirtschaftszweige, vier verschiedene Reihenfolgen · Werte in %" source="PDF-Seite 21 · S 20 · Weber/Schäffer; alle Zahlen aus den gedruckten Balkenbeschriftungen, Reihenfolge unverändert">
      <label className="v2-ml1-rang__w">Branche durch alle vier Ranglisten verfolgen
        <select value={hot} onChange={e => setHot(e.target.value)}>{Object.entries(N).filter(([k]) => k !== 'a').map(([k, n]) => <option key={k} value={k}>{n}</option>)}</select>
      </label>
      <div className="v2-ml1-rang">
        {RANG.map(([name, rows]) => (
          <div key={name}><h4>{name} <small>nach Wirtschaftszweig</small></h4>
            <ol>{rows.map(([k, w]) => (
              <li key={k} data-hot={k === hot || undefined} data-all={k === 'a' || undefined}><span>{N[k]}</span><b>{de(w)}</b><i style={{ width: `${(w / rows[0][1]) * 100}%` }} /></li>
            ))}</ol>
          </div>
        ))}
      </div>
      <p className="v2-ml1-src">Balkenlänge je Spalte relativ zu ihrem höchsten Wert; zwischen den Spalten zählen nur die gedruckten Zahlen.</p>
    </Fig>
  );
}

export function EvaBaum() {
  const o = { t: '…' };
  return (
    <Fig title="EVA als Kennzahlensystem: vollständiger Treiberbaum" source="PDF-Seite 25 · S 24 · Weber/Schäffer">
      <div className="v2-ml1-evab">
        <p className="v2-ml1-evab__w"><b>EVA</b> = NOPAT − Gesamtkapitalkosten</p>
        <Tree node={{ op: '+', t: 'NOPAT', kids: [
          { op: '+', t: 'Umsatz', kids: [
            { op: '×', t: 'Preis', kids: [{ t: 'Wettbewerbsintensität' }, { t: 'Produktlebenszyklus' }, { t: 'Produktqualität' }, { t: 'Kundenbindung' }, { t: 'Marktvolumen' }, o] },
            { op: '×', t: 'Absatzmenge', s: 'wirkt zugleich auf die variablen Kosten' },
          ] },
          { op: '−', t: 'Betriebliche Steuern', kids: [o] },
        ] }} />
        <Tree node={{ op: '−', t: 'Betriebliche Kosten', s: 'im NOPAT', kids: [
          { op: '+', t: 'Variable Kosten', kids: [
            { op: '×', t: 'Absatzmenge', s: 'dieselbe Größe wie beim Umsatz' },
            { op: '×', t: 'Variable Stückkosten', kids: [{ t: 'Variable Beschaffungskosten' }, { t: 'Variable Produktionskosten' }, { t: 'Variable Vertriebskosten' }, { t: 'Kundenbetreuungskosten' }, o] },
          ] },
          { op: '+', t: 'Fixkosten', kids: [o] },
        ] }} />
        <Tree node={{ op: '−', t: 'Gesamtkapitalkosten', kids: [{ op: '+', t: 'Eigenkapitalkosten', kids: [o] }, { op: '+', t: 'Fremdkapitalkosten', kids: [o] }] }} />
      </div>
    </Fig>
  );
}

/* Perioden-EVA als Balken um die Nulllinie, Abzinsung zum heutigen Wert */
export function ZweiWege() {
  const eva = [-150, 300, 350, 400, 150];
  const bw = [-136, 248, 263, 273, 93];
  const j = ['Position / Jahr', '0', '1', '2', '3', '4', '5'];
  return (
    <div className="v2-ml1-wege">
      <Fig title="EVA schwankt, der MVA ist eine Zahl · TEUR" source="PDF-Seite 29 · S 28 · Balken maßstäblich zu den gedruckten Werten">
        <svg viewBox="0 -6 360 262" role="img" aria-label="EVA Jahr 1 bis 5: −150, 300, 350, 400, 150 TEUR. Barwerte: −136, 248, 263, 273, 93 TEUR.">
          {eva.map((v, i) => {
            const x = 14 + i * 68; const h = Math.abs(v) * 0.4; const hb = Math.abs(bw[i]) * 0.4;
            return (
              <g key={i}>
                <rect x={x} y={v > 0 ? 176 - h : 176} width="26" height={h} fill="var(--mlx-tint-strong)" stroke="var(--mlx-ink)" />
                <rect x={x + 30} y={v > 0 ? 176 - hb : 176} width="26" height={hb} fill="var(--mlx-ink)" />
                <text x={x + 13} y={v > 0 ? 170 - h : 190 + h - 2} textAnchor="middle" fontSize="12">{v < 0 ? `−${-v}` : v}</text>
                <text x={x + 44} y={v > 0 ? 170 - hb : 190 + hb - 2} textAnchor="middle" fontSize="12" fontWeight="700">{bw[i] < 0 ? `−${-bw[i]}` : bw[i]}</text>
                {v > 0 && <text x={x + 28} y="193" textAnchor="middle" fontSize="12" className="v2-ml1-mut">Jahr {i + 1}</text>}
                {v < 0 && <text x={x + 28} y="166" textAnchor="middle" fontSize="12" className="v2-ml1-mut">Jahr {i + 1}</text>}
              </g>
            );
          })}
          <path d="M8 176H352" stroke="var(--color-text-primary)" strokeWidth="1.5" />
        </svg>
        <p className="v2-ml1-src">Hell: EVA der Periode. Dunkel: Barwert bei 10 %.</p>
      </Fig>
      <Tbl wide num caption="Weg 1 · Kapitalkosten periodisch abziehen → MVA (TEUR)" strong={[5, 8]} head={j} rows={[
        ['Kapitalbasis zu Periodenbeginn', '0', '2.500', '2.000', '1.500', '1.000', '500'],
        ['Kapitalkostensatz', '10 %', '10 %', '10 %', '10 %', '10 %', '10 %'],
        ['Kapitalkosten der Periode', '0', '250', '200', '150', '100', '50'],
        ['NOPAT', '0', '100', '500', '500', '500', '200'],
        ['− Kapitalkosten der Periode', '0', '−250', '−200', '−150', '−100', '−50'],
        ['EVA der Periode', '0', '−150', '300', '350', '400', '150'],
        ['Barwertfaktor', '1,00', '0,91', '0,83', '0,75', '0,68', '0,62'],
        ['Barwerte der EVA', '0', '−136', '248', '263', '273', '93'],
        ['MVA', '741', '', '', '', '', ''],
      ]} />
      <Tbl wide num caption="Weg 2 · Zahlungen betrachten → DCF (TEUR)" strong={[3, 5]} head={j} rows={[
        ['NOPAT', '0', '100', '500', '500', '500', '200'],
        ['+ Abschreibung', '0', '500', '500', '500', '500', '500'],
        ['+/− Investitionen', '−2.500', '0', '0', '0', '0', '0'],
        ['= FCF (Free Cash Flow der Periode)', '−2.500', '600', '1.000', '1.000', '1.000', '700'],
        ['Barwerte der FCF', '−2.500', '545', '826', '751', '683', '435'],
        ['DCF (Discounted Cash Flow)', '741', '', '', '', '', ''],
      ]} />
      <p className="v2-ml1-wege__e"><span>MVA <b>741</b></span><i>=</i><span>DCF-Wertbeitrag <b>741</b></span><small>TEUR zum Startzeitpunkt</small></p>
    </div>
  );
}

/* Kegel der Quelle: Ebenen werden nach oben breiter; Hebel stehen auf ihrer Ebene */
export function Hebelkegel() {
  const l = [
    ['Optimierung des Portfolios', 'Spread', ['Wachstumsinvestitionen in Bereichen, in denen die Kapitalrendite nachhaltig über den Kapitalkosten liegt.', 'Desinvestitionen.']],
    ['Senkung der Kapitalkosten', 'WACC', ['Finanzierungsstruktur optimieren.', 'Kapitalmarktorientierte Ausschüttungspolitik.', 'Risikooptimierende Investitionspolitik.']],
    ['Erhöhung der Kapitalproduktivität', 'Kapital', ['Vorrats- und Forderungsmanagement.', 'Nicht betriebsnotwendiges Anlagevermögen veräußern.']],
    ['Steigerung der Leistungsrentabilität', 'NOPAT', ['Kostensenkung.', 'Preiserhöhung.', 'Volumensteigerung.']],
  ];
  return (
    <Fig title="Vier Werthebel zwischen Ergebnis, Vermögen und Kapitalkosten" source="PDF-Seite 31 · S 30 · Aders 2001; Positionen sind keine Messwerte. Zuordnung zu den Termen der EVA-Formel (S 25, PDF-Seite 26): eigene Zuordnung">
      <div className="v2-ml1-kegel">
        <p className="v2-ml1-kegel__f" aria-label="EVA gleich NOPAT minus WACC mal Kapital">EVA = <b>NOPAT</b> − <b>WACC</b> · <b>Kapital</b></p>
        <div className="v2-ml1-kegel__a"><span>↖ Ergebnis</span><span>↑ Vermögen</span><span>Kapitalkosten ↗</span></div>
        {l.map(([t, w, p], i) => (
          <div key={t} className="v2-ml1-kegel__z" style={{ '--i': i }}>
            <p>{t}</p><div><small>setzt an: <b>{w}</b></small><ul>{p.map(x => <li key={x}>{x}</li>)}</ul></div>
          </div>
        ))}
      </div>
    </Fig>
  );
}
