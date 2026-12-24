// Kapitel 04 · Übung 2.1 (Global Conglomerate). Gedruckte Werte: Folien 1–7; Nachrechnungen als Herleitung markiert.
import { useState } from 'react';
import { Box, T, Tip } from './Kit.jsx';
import { fmt } from '../../components/finance.js';
import './k04.css';

/* 1 · Basel ------------------------------------------------------------------------- */
export function BaselWeg() {
  return (
    <Box k="basel">
      <div className="v2-cf1-basel__rolle">
        <p><b>Zentralbanken</b><b>Kreditinstitute</b><span>gemeinsam als Versorger</span></p>
        <svg role="img" viewBox="0 0 120 40" aria-label="Liquiditäts- und Kreditversorgung fließt zur Wirtschaft"><defs><Tip id="v2cf1-bas" c="var(--green)" /></defs><path d="M4 20H112" stroke="var(--green)" strokeWidth="3" markerEnd="url(#v2cf1-bas)" /></svg>
        <p><b>Wirtschaft</b><span>Liquiditäts- und Kreditversorgung</span></p>
        <p>Kreditinstitute sind für die Funktionsfähigkeit marktwirtschaftlicher Wirtschaftssysteme von entscheidender Bedeutung. Als <strong>Finanzintermediäre</strong> gewährleisten sie zusammen mit Zentralbanken die Liquiditäts- und Kreditversorgung der Wirtschaft.</p>
      </div>
      <p className="v2-cf1-basel__biz"><span className="n">1975</span><span>Bei der <strong>Bank für Internationalen Zahlungsausgleich</strong> (der „Bank der Zentralbanken“) wird der Baseler Ausschuss für Bankaufsicht gegründet. Er entwickelt einen internationalen Rahmen der Bankenregulierung.</span></p>
      <ol className="v2-cf1-basel__stufen">
        <li>
          <h4><span className="n">1988</span> Basel I</h4>
          <svg role="img" viewBox="0 0 240 130" aria-label="8 Prozent Eigenkapital auf 100 Prozent risikogewichtete Kreditpositionen"><rect x="20" y="22" width="200" height="86" fill="var(--wash)" stroke="var(--rule)" /><rect x="20" y="101.1" width="200" height="6.9" fill="var(--green)" /><text x="120" y="66" textAnchor="middle" fontSize="13">risikogewichtete</text><text x="120" y="83" textAnchor="middle" fontSize="13">Kreditpositionen</text><text x="220" y="126" textAnchor="end" fontSize="14" fontWeight="650">8 % Eigenkapital</text></svg>
          <p>Mindesteigenkapitalausstattung von <strong>8 % der risikogewichteten Kreditpositionen</strong>.</p>
        </li>
        <li>
          <h4><span className="n">2006</span> Basel II</h4>
          <svg role="img" viewBox="0 0 240 130" aria-label="Schematisch: Je schwächer die Bonität, desto höher die geforderte Eigenkapitalunterlegung"><path d="M20 108H228" stroke="var(--rule)" />{[18, 30, 46, 70].map((h, i) => <rect key={h} x={26 + i * 50} y={108 - h} width="38" height={h} fill="var(--green)" opacity={0.4 + i * 0.2} />)}<text x="20" y="126" fontSize="13">Bonität gut</text><text x="226" y="126" textAnchor="end" fontSize="13">schwach</text><text x="20" y="18" fontSize="13">geforderte Unterlegung</text></svg>
          <p>Kredit-, Markt- und operationelle Risiken einbeziehen; geforderte Eigenkapitalunterlegung <strong>nach der Bonität der Kreditnehmer differenzieren</strong>.</p>
        </li>
        <li>
          <h4><span className="n">2010</span> Basel III</h4>
          <svg role="img" viewBox="0 0 240 130" aria-label="Schematisch: neben die Eigenkapitalvorgaben tritt eine Mindestliquidität"><path d="M20 108H228" stroke="var(--rule)" />{[18, 30, 46, 70].map((h, i) => <rect key={h} x={26 + i * 28} y={108 - h} width="22" height={h} fill="var(--green)" opacity={0.4 + i * 0.2} />)}<path d="M160 34V108H222V34" fill="none" stroke="var(--blue)" strokeWidth="2" /><rect x="161" y="66" width="60" height="42" fill="var(--blue)" opacity=".35" /><path d="M154 66H228" stroke="var(--blue)" strokeWidth="2" strokeDasharray="4 3" /><text x="191" y="126" textAnchor="middle" fontSize="13">Mindestliquidität</text></svg>
          <p>Staatliche Haftungsrisiken für Banken reduzieren; Risikosensitivität weiter erhöhen, beispielsweise durch <strong>Mindestliquiditätsvorgaben</strong>.</p>
        </li>
      </ol>
      <p className="v2-cf1-basel__folge">Die <strong>Kreditkosten von Unternehmen hängen von der Bonitätsbeurteilung durch Banken ab.</strong></p>
      <p className="src">Säulen zu Basel II und III sind schematisch, ohne Zahlenwerte der Quelle.</p>
    </Box>
  );
}

/* 2 · Bilanz als Arbeitsblatt ------------------------------------------------------------ */
const AK = [
  ['Umlaufvermögen', '', '', 'k'], ['Barmittel', '21,2', '19,5', '2'], ['Forderungen', '18,5', '13,2', '2'], ['Bestand', '15,3', '14,3'], ['Sonstiges Umlaufvermögen', '2,0', '1,0'], ['Umlaufvermögen gesamt', '57,0', '48,0', 's'],
  ['Anlagevermögen', '', '', 'k'], ['Grundstücke', '22,2', '20,7'], ['Gebäude', '36,5', '30,5'], ['Ausrüstung', '39,7', '33,2'], ['Aufgelaufene Abschreibungen', '−18,7', '−17,5'], ['Sachanlagen netto', '79,7', '66,9', 's'], ['Firmenwert und immaterielle Anlagewerte', '20,0', '20,0'], ['Sonstiges Anlagevermögen', '21,0', '14,0'], ['Anlagevermögen gesamt', '120,7', '100,9', 's'],
];
const PA = [
  ['Kurzfristige Verbindlichkeiten', '', '', 'k'], ['Verbindlichkeiten', '29,2', '24,5'], ['Schuldscheine / kurzfristige Kredite', '3,5', '3,2'], ['Aktuelle Fälligkeiten langfristiger Kredite', '13,3', '12,3'], ['Sonstige kurzfristige Verbindlichkeiten', '2,0', '4,0'], ['Kurzfristige Verbindlichkeiten gesamt', '48,0', '44,0', 's2'],
  ['Langfristige Verbindlichkeiten', '', '', 'k'], ['Langfristige Schulden', '99,9', '76,3'], ['Finanz-Leasingverpflichtungen', '–', '–'], ['Schulden gesamt (langfristige Kredite)', '99,9', '76,3', 's'], ['Latente Steuern', '7,6', '7,4'], ['Sonstige langfristige Verbindlichkeiten', '–', '–'], ['Langfristige Verbindlichkeiten gesamt', '107,5', '83,7', 's'], ['Verbindlichkeiten gesamt', '155,5', '127,7', 's'], ['Eigenkapital', '22,2', '21,2', 's1'],
];
const Seite = ({ kopf, z, fuss }) => (
  <table>
    <thead><tr><th scope="col">{kopf}</th><th scope="col">2018</th><th scope="col">2017</th></tr></thead>
    <tbody>{z.map(([l, a, b, m = '']) => (
      <tr key={l} className={`${m[0] === 'k' ? 'is-k' : ''}${m[0] === 's' ? 'is-s' : ''}${/[12]/.test(m) ? ` is-a${m.slice(-1)}` : ''}`}>
        <th scope="row">{l}{/[12]/.test(m) && <em>Aufgabe {m.slice(-1)}</em>}</th><td className="n">{a}</td><td className="n">{b}</td>
      </tr>
    ))}</tbody>
    <tfoot><tr><th scope="row">{fuss}</th><td className="n">177,7</td><td className="n">148,9</td></tr></tfoot>
  </table>
);
export function Arbeitsbilanz() {
  return (
    <Box k="arb" as="figure">
      <header><h4>Global Conglomerate Corporation</h4><p>Bilanz zum 31. Dezember · Mio. EUR</p></header>
      <div><Seite kopf="Aktiva" z={AK} fuss="Aktiva gesamt" /><Seite kopf="Schulden / Eigenkapital" z={PA} fuss="Passiva und Eigenkapital gesamt" /></div>
      <figcaption className="src">Übung 2.1, Folien 4–5, Berk/DeMarzo (2021), S. 48/49. Markiert sind die Zeilen, die die beiden Aufgaben brauchen.</figcaption>
    </Box>
  );
}
export function BuchGegenMarkt() {
  return (
    <Box k="bgm">
      <section>
        <h4>Buchwert: gemessen an historischen Kosten</h4>
        <T d e="22{,}2-21{,}2=1{,}0\;\text{Mio. EUR}" />
        <p>Der <strong>Buchwert steigt um 1 Mio. EUR</strong>.</p>
      </section>
      <span aria-hidden="true">⇏</span>
      <section>
        <h4>Marktwert: gemessen an Erwartungen</h4>
        <p>Daraus folgt <strong>kein</strong> Anstieg des Aktienkurses. Der Marktwert hängt nicht von den historischen Kosten der Vermögensgegenstände ab, sondern von den <strong>Erwartungen der Investoren zur künftigen Performance</strong> des Unternehmens.</p>
      </section>
    </Box>
  );
}

/* 3 · Liquidität im Jahresvergleich ------------------------------------------------------------ */
export function GradFormeln() {
  return (
    <Box k="gf">
      <div><h4>Liquidität ersten Grades</h4><T d e="L_1=\frac{\text{liquide Mittel}}{\text{kurzfristige Verbindlichkeiten}}" /></div>
      <div><h4>Liquidität zweiten Grades</h4><T d e="L_2=\frac{\text{liquide Mittel}+\text{kurzfristige Forderungen}}{\text{kurzfristige Verbindlichkeiten}}" /></div>
      <p><strong>Die Bezugsgrößen unterscheiden.</strong> Beim zweiten Grad werden die <strong>Forderungen</strong>, nicht die Bestände, zum Zahlungsmittelbestand addiert. Beide Kennzahlen beziehen sich auf die <strong>kurzfristigen Verbindlichkeiten</strong>.</p>
    </Box>
  );
}
export function GradLoesung() {
  return (
    <Box k="gl">
      <table>
        <caption>Rechnungen und gerundete Ergebnisse der Musterlösung</caption>
        <thead><tr><th scope="col">Kennzahl</th><th scope="col">2017</th><th scope="col">2018</th></tr></thead>
        <tbody>
          <tr><th scope="row">Erster Grad</th><td><T e="\frac{19{,}5}{44{,}0}=0{,}44" /></td><td><T e="\frac{21{,}2}{48{,}0}=0{,}44" /></td></tr>
          <tr><th scope="row">Zweiter Grad</th><td><T e="\frac{19{,}5+13{,}2}{44{,}0}=0{,}74" /></td><td><T e="\frac{21{,}2+18{,}5}{48{,}0}=0{,}83" /></td></tr>
        </tbody>
      </table>
      <p>Die <strong>Barliquidität bleibt gerundet gleich</strong>. Unter Einbezug der kurzfristigen Forderungen <strong>verbessert sich die Liquidität</strong> von rund 0,74 auf 0,83.</p>
    </Box>
  );
}
const LQ = [[2017, 19.5, 13.2, 14.3, 44], [2018, 21.2, 18.5, 15.3, 48]];
const ly = (v) => 292 - v * 4.5;
export function ZweiJahre() {
  return (
    <Box k="zj" as="figure">
      <svg role="img" viewBox="0 0 640 330" aria-label="Je Jahr stehen kurzfristige Mittel gestapelt neben den kurzfristigen Verbindlichkeiten. 2017: 19,5 plus 13,2 plus 14,3 gegen 44,0. 2018: 21,2 plus 18,5 plus 15,3 gegen 48,0">
        {LQ.map(([j, c, f, b, k], i) => {
          const x = 20 + i * 320;
          const stufen = [[c, 0, c, 'var(--green)', 'Barmittel'], [f, c, c + f, 'var(--blue)', 'Forderungen'], [b, c + f, c + f + b, 'var(--violet)', 'Bestand']];
          return (
            <g key={j}>
              <rect x={x + 116} y={ly(k)} width="66" height={k * 4.5} fill="var(--wash)" stroke="var(--ink)" />
              <text x={x + 149} y={ly(k / 2)} textAnchor="middle" fontSize="16" fontWeight="650">{fmt(k)}</text>
              <path d={`M${x} ${ly(k)}H${x + 196}`} stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="4 3" />
              {stufen.map(([w, von, bis, farbe, name], s) => (
                <g key={name}>
                  <rect x={x} y={ly(bis)} width="112" height={(bis - von) * 4.5 - 1} fill={farbe} opacity=".34" />
                  <text x={x + 8} y={ly((von + bis) / 2) - 2} fontSize="13">{name}</text>
                  <text x={x + 8} y={ly((von + bis) / 2) + 15} fontSize="14" fontWeight="650">{fmt(w)}</text>
                  <path d={`M${x + 186} ${ly(0)}h8V${ly(bis)}h-8`} fill="none" stroke={farbe} strokeWidth="2" transform={`translate(${s * 10} 0)`} />
                  <text x={x + 222} y={ly(bis) + 6} fontSize="16" fontWeight="650">{`L${s + 1} ${fmt(bis / k, 2)}`}</text>
                </g>
              ))}
              <text x={x} y="318" fontSize="17" fontWeight="650">{j}</text><text x={x + 149} y="312" textAnchor="middle" fontSize="12">kurzfr. Verb.</text>
            </g>
          );
        })}
      </svg>
      <figcaption>
        <p>Die gestrichelte Linie ist die Deckung von 100 %. Die Barmittel wachsen im Gleichschritt mit den kurzfristigen Verbindlichkeiten. Die Forderungen wachsen stärker als die Verbindlichkeiten (<span className="n">+5,3</span> gegen <span className="n">+4,0</span>), deshalb steigt L<sub>2</sub> von 0,74 auf 0,83. Erst mit dem Bestand übersteigen die Mittel die kurzfristigen Verbindlichkeiten.</p>
        <p className="drv">L1 und L2 entsprechen der Musterlösung. L3 mit Bestand und die Veränderungen sind Herleitung (Formel: Kapitel 2.1, Folie 21).</p>
      </figcaption>
    </Box>
  );
}

/* 4 · GuV mit Annahmen an der richtigen Zeile ------------------------------------------------------ */
const GV = [
  ['Gesamtumsatz', '186,7', '176,1', <>Aggressive Marketingstrategie: <strong>Umsatz steigt um 15 %</strong></>, 's'],
  ['Umsatzkosten', '−153,4', '−147,3'], ['Bruttogewinn', '33,3', '28,8', '', 's'], ['Vertriebs- und Verwaltungsgemeinkosten', '−13,5', '−13,0'], ['Forschung und Entwicklung', '−8,2', '−7,6'], ['Abschreibung und Amortisation', '−1,2', '−1,1'],
  ['Betriebsergebnis', '10,4', '7,1', '', 's'], ['Sonstige Erträge', '–', '–', 'Keine anderen Erträge'],
  ['Gewinn vor Zinsen und Steuern (EBIT)', '10,4', '7,1', <>Operative Marge sinkt von <strong>5,57 % auf 4,50 %</strong></>, 's'],
  ['Zinsertrag / Zinsaufwand', '−7,7', '−4,6', <strong key="z">Zinsaufwand unverändert</strong>], ['Ergebnis vor Steuern', '2,7', '2,5', '', 's'],
  ['Steuern', '−0,7', '−0,6', 'Derselbe Anteil am Vorsteuerertrag wie 2018'], ['Nettoergebnis', '2,0', '1,9', '', 's'],
  ['Gewinn pro Aktie (EUR)', '0,556', '0,528', <>Für die Kursfrage: <strong>KGV und Anzahl umlaufender Aktien</strong> unverändert</>], ['Verwässerter Gewinn pro Aktie (EUR)', '0,526', '0,500'],
];
export function GuvAnnahmen() {
  return (
    <Box k="gva" as="figure">
      <table>
        <thead><tr><th scope="col">GuV-Position (Mio. EUR)</th><th scope="col">2018</th><th scope="col">2017</th><th scope="col">Annahme für 2019</th></tr></thead>
        <tbody>{GV.map(([l, a, b, t, s]) => <tr key={l} className={`${s ? 'is-s' : ''}${t ? ' is-t' : ''}`}><th scope="row">{l}</th><td className="n">{a}</td><td className="n">{b}</td><td>{t}</td></tr>)}</tbody>
      </table>
      <figcaption className="src">Global · Original-Rechenschema der GuV, Übung 2.1, Folie 6 · Berk/DeMarzo (2021), S. 54. Die Annahmen der Aufgabe stehen an der Zeile, auf die sie wirken.</figcaption>
    </Box>
  );
}

const LS = [
  ['Gesamtumsatz', '186,7', '214,7', '186{,}7\\cdot1{,}15'], ['Operative Marge', '5,57 %', '4,50 %', '\\text{operative Marge}=\\frac{EBIT}{\\text{Umsatz}}'], ['EBIT', '10,40', '9,66', '214{,}7\\cdot4{,}50\\,\\%'], ['Zinsaufwand', '7,7', '7,7', '\\text{unverändert}'],
  ['Ergebnis vor Steuern', '2,70', '1,96', '9{,}66-7{,}7'], ['Steuern', '−0,7', '−0,51', '\\frac{0{,}7}{2{,}70}\\approx26\\,\\%'], ['Nettoergebnis', '2,00', '1,45', '1{,}96-0{,}51'], ['Gewinn pro Aktie (EUR)', '0,56', '0,40', '1{,}45\\;/\\;3{,}6\\text{ Mio. Aktien}'], ['Aktienkurs (EUR)', '14,0', '10,2', 'KGV=\\frac{\\text{Aktienkurs}}{\\text{Gewinn je Aktie}}\\approx25{,}2'],
];
export function EbitLoesung() {
  return (
    <Box k="el">
      <table>
        <caption>Vollständige Musterlösung · Folie 7 · Beträge Mio. EUR, außer je Aktie und Prozent</caption>
        <thead><tr><th scope="col">Position</th><th scope="col">2018</th><th scope="col">2019</th><th scope="col">Rechenweg 2019</th></tr></thead>
        <tbody>{LS.map(([l, a, b, f]) => <tr key={l} className={/^(EBIT|Netto|Aktienkurs)/.test(l) ? 'is-s' : undefined}><th scope="row">{l}</th><td className="n">{a}</td><td className="n">{b}</td><td><T e={f} /></td></tr>)}</tbody>
      </table>
      <p>Die Quelle nennt <strong>3,6 Mio. Aktien</strong> im Umlauf. Trotz höherem Umsatz fällt das EBIT. Bei konstanter Aktienzahl und konstantem KGV folgt der Aktienkurs dem niedrigeren Gewinn je Aktie.</p>
      <div className="v2-cf1-err"><b>Gerundete Musterlösung</b> Die Folie zeigt <strong>KGV ≈ 25,2</strong>, <strong>Gewinn je Aktie 0,40</strong> und <strong>Aktienkurs 10,2</strong>. Diese gerundeten Werte ergeben beim direkten Multiplizieren nicht exakt denselben Kurs. Die Tabelle bewahrt die gedruckten Quellenwerte; sie werden nicht stillschweigend ersetzt.</div>
    </Box>
  );
}

export function Zinssockel() {
  const [g, setG] = useState(15);
  const [m, setM] = useState(4.5);
  const umsatz = 186.7 * (1 + g / 100);
  const ebit = (umsatz * m) / 100;
  const ebt = ebit - 7.7;
  const netto = ebt * (1 - 0.7 / 2.7);
  const eps = netto / 3.6;
  const kurs = eps * 25.2;
  const w = (v) => `${(Math.max(v, 0) / 17.2) * 100}%`;
  return (
    <Box k="zs" as="figure">
      <h4>Der Zinsaufwand steht wie ein Sockel im EBIT</h4>
      <p>Nur was über den festen 7,7 Mio. EUR liegt, erreicht die Aktionäre. Das EBIT sinkt im Szenario der Aufgabe um rund 7 %, das Ergebnis vor Steuern um rund 27 %.</p>
      <div className="v2-cf1-zs__b">
        {[['2018', 10.4, 2.7], ['2019', ebit, ebt]].map(([j, e, v]) => (
          <div key={j}><b>{j}</b><div><i className="is-z" style={{ width: w(Math.min(7.7, e)) }}>Zinsen 7,7</i><i className="is-e" style={{ width: w(v) }} /><span>EBIT <span className="n">{fmt(e, 2)}</span> · vor Steuern <span className="n">{fmt(v, 2)}</span></span></div></div>
        ))}
      </div>
      <div className="v2-cf1-zs__r">
        <label>Umsatzwachstum <output className="n">{fmt(g, 0)} %</output><input type="range" min="0" max="30" step="1" value={g} onChange={(e) => setG(Number(e.target.value))} /></label>
        <label>Operative Marge <output className="n">{fmt(m, 2)} %</output><input type="range" min="3.5" max="7" step="0.05" value={m} onChange={(e) => setM(Number(e.target.value))} /></label>
        <button type="button" onClick={() => { setG(15); setM(4.5); }}>Szenario der Aufgabe</button>
      </div>
      <dl>
        <div><dt>Umsatz</dt><dd className="n">{fmt(umsatz, 2)}</dd></div><div><dt>Nettoergebnis</dt><dd className="n">{fmt(netto, 2)}</dd></div><div><dt>Gewinn je Aktie</dt><dd className="n">{fmt(eps, 3)}</dd></div>
        <div className="is-kurs"><dt>Aktienkurs, 2018: 14,0 EUR</dt><dd className="n">{fmt(kurs, 2)} EUR</dd></div><div><dt>Kursänderung</dt><dd className="n">{fmt((kurs / 14 - 1) * 100, 1)} %</dd></div><div><dt>Nötige Marge für 2,70 vor Steuern</dt><dd className="n">{fmt((10.4 / umsatz) * 100, 2)} %</dd></div>
      </dl>
      <figcaption className="drv">Ungerundete Herleitung aus den Annahmen von Folie 6–7: Zinsaufwand 7,7, Steuerquote 0,7 / 2,7 (rund 25,9 %), 3,6 Mio. Aktien, KGV 25,2.</figcaption>
    </Box>
  );
}
