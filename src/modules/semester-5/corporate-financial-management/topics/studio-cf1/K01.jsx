// Kapitel 01 · Einführung. Bilanzwerte: Folie 11; Quoten sind Herleitung aus diesen Werten.
import { Box, T, Tip } from './Kit.jsx';
import { fmt } from '../../components/finance.js';
import './k01.css';

/* 1 · Orientierung ------------------------------------------------------------------ */
export function Studienweg() {
  return (
    <Box k="weg1">
      <ol className="v2-cf1-weg1__sem">
        <li><small>3. Semester</small><b>Finanzinstrumente und Risikomanagement</b></li>
        <li><small>4. Semester</small><b>Asset Management</b><b>Behavioral Finance</b></li>
        <li className="is-jetzt"><small>5. Semester</small><b>Analyse von Finanzdaten und Data Science</b><b>Corporate Financial Management</b></li>
      </ol>
      <p className="src">Einordnung im Schwerpunkt Finance &amp; Risk Management (Folie 3)</p>
      <div className="v2-cf1-weg1__klausur">
        <p><span className="n">90</span>Minuten Klausur</p>
        <p><span className="n">100 %</span>der Modulnote</p>
        <div><b>Mit vorhandener Formelsammlung.</b> Wissensfragen, praxisbezogene Fragen und Single-Choice-Fragen.</div>
        <div className="v2-cf1-weg1__std">
          <div aria-hidden="true"><i style={{ flexGrow: 52 }} /><i style={{ flexGrow: 80 }} /></div>
          <p>Lehrmethoden laut Folie 5, dort unter „SWS“ aufgeführt: <b>Präsenz 52</b>, <b>E-Learning/Selbststudium 80</b>.</p>
        </div>
      </div>
    </Box>
  );
}

const ZIELE = [
  ['Skizzieren und kritisch würdigen', 'Philosophie und Methodik des Shareholder Value Managements'],
  ['Lesen, berechnen und interpretieren', 'Finanzberichte und ihre Kennzahlen'],
  ['Identifizieren und erörtern', 'Agency-Probleme in der Finanzierung und Lösungswege'],
  ['Erklären', 'Grundlegende Prinzipien der Unternehmensfinanzierung'],
  ['Evaluieren', 'Klassische Instrumente: Private Equity, IPO, Anleihen und Mezzanine'],
  ['Beurteilen', 'Kapitalstruktur- und Dividendenpolitik sowie Risikomanagement von Unternehmen'],
];
export function Modulziele() {
  return (
    <Box k="ziel1" as="dl">
      {ZIELE.map(([v, o]) => <div key={v}><dt>{v}</dt><dd>{o}</dd></div>)}
    </Box>
  );
}

export function Agenda() {
  return (
    <Box k="agenda" as="ol">
      {['Einführung', 'Grundlagen der Corporate Finance', 'Beschaffung von Eigenkapital', 'Beschaffung von Fremdkapital', 'Finanzierungspolitik', 'Risikomanagement'].map((t, i) => <li key={t}><span className="n">{i + 1}</span>{t}</li>)}
    </Box>
  );
}

export function Literatur() {
  return (
    <Box k="lit" as="ul">
      <li><b>Berk, J. / DeMarzo, P. (2021):</b> <em>Grundlagen der Finanzwirtschaft</em>, 5. Aufl., München.</li>
      <li><b>Brealey, R. A. / Myers, S. C. / Allen, F. (2025):</b> <em>Principles of Corporate Finance</em>, 15. Aufl., New York.</li>
      <li><b>Copeland, T. E. / Weston, J. F. / Shastri, K. (2014):</b> <em>Financial Theory</em>, 4. Aufl., New York.</li>
      <li><b>Pape, U. (2023):</b> <em>Grundlagen der Finanzierung und Investition</em>, 5. Aufl., Berlin.</li>
      <li><b>Perridon, L. / Steiner, M. / Rathgeber, A. W. (2022):</b> <em>Finanzwirtschaft der Unternehmung</em>, 18. Aufl., München.</li>
      <li className="src">Literatur · Folie 7</li>
    </Box>
  );
}

/* 2 · Kapital kommt herein und wird gebunden ------------------------------------------- */
export function Kapitalkreis() {
  return (
    <Box k="kreis">
      <section className="is-fin">
        <h4>Finanzierung<small>Kapitalaufbringung</small></h4>
        <p>Alle Maßnahmen zur Bereitstellung von Eigen- und Fremdkapital.</p>
        <ul className="dots">
          <li>Kapitalvolumen ermitteln und Kapital (EK/FK) akquirieren.</li>
          <li>Geeignete Kapitalstruktur bestimmen und finanzielle Mittel disponieren.</li>
          <li>Kapitalkosten und kostenoptimale Finanzierung bestimmen.</li>
        </ul>
      </section>
      <svg role="img" viewBox="0 0 260 300" aria-label="Kreislauf: Finanzierung stellt Kapital bereit, Investition wandelt es in Vermögen um; beide bedingen einander">
        <defs><Tip id="v2cf1-kr1" c="var(--blue)" /><Tip id="v2cf1-kr2" c="var(--green)" /></defs>
        <path d="M70 62C112 18 170 22 200 88" fill="none" stroke="var(--blue)" strokeWidth="9" opacity=".3" /><path d="M70 62C112 18 170 22 200 88" fill="none" stroke="var(--blue)" strokeWidth="2" markerEnd="url(#v2cf1-kr1)" />
        <path d="M190 238C148 282 90 278 60 212" fill="none" stroke="var(--green)" strokeWidth="9" opacity=".3" /><path d="M190 238C148 282 90 278 60 212" fill="none" stroke="var(--green)" strokeWidth="2" markerEnd="url(#v2cf1-kr2)" />
        <text x="58" y="104" textAnchor="middle" fontSize="20" style={{ fontFamily: 'var(--serif)' }}>Kapital</text>
        <text x="58" y="122" textAnchor="middle" fontSize="12">EK und FK</text>
        <text x="202" y="192" textAnchor="middle" fontSize="20" style={{ fontFamily: 'var(--serif)' }}>Vermögen</text>
        <text x="202" y="210" textAnchor="middle" fontSize="12">gebundene Mittel</text>
        <text x="130" y="148" textAnchor="middle" fontSize="14" fontWeight="650">bedingen</text><text x="130" y="166" textAnchor="middle" fontSize="14" fontWeight="650">einander</text>
      </svg>
      <section className="is-inv">
        <h4>Investition<small>Kapitalanlage</small></h4>
        <p>Umwandlung von Kapital in Vermögen.</p>
        <ul className="dots">
          <li>Zu beschaffende Vermögensteile ermitteln.</li>
          <li>Wertmäßigen Umfang bestimmen.</li>
          <li>Kapitalanlagedauer bestimmen.</li>
        </ul>
      </section>
      <p className="v2-cf1-kreis__satz">Investition und Finanzierung <strong>bedingen einander</strong>.</p>
    </Box>
  );
}

/* 3 · Bilanz ----------------------------------------------------------------------------- */
const A = [
  ['A Sachanlagen', '11.152', '7.956', 1], ['1. Immaterielles Vermögen', '1.020', '928'], ['2. Sachanlagen', '6.920', '6.694'], ['3. Finanzanlagen', '3.212', '334'],
  ['B Umlaufvermögen', '8.234', '8.268', 1], ['1. Vorräte', '1', '1'], ['2. Forderungen (kurzfristig)', '7.200', '7.899'], ['3. Wertpapiere', '–', '–'], ['4. Liquide Mittel', '1.033', '368'],
  ['C Rechnungsabgrenzung', '426', '155', 1],
];
const P = [
  ['A Eigenkapital', '443', '506', 1], ['Gezeichnetes Kapital', '2.600', '2.600'], ['Kapitalrücklage', '12', '12'], ['Gewinnrücklage', '–', '–'], ['Verlustvortrag', '−6.113', '−6.009'], ['Jahresüberschuss', '3.944', '3.903'],
  ['B Sonderposten', '4.000', '', 1], ['C Rückstellungen', '446', '521', 1],
  ['D Verbindlichkeiten', '9.608', '10.900', 1], ['1. davon kurzfristige Verb.', '7.369', '6.899'], ['2. davon mittelfristige Verb.', '110', '130'], ['3. davon langfristige Verb.', '2.129', '3.871'],
  ['E Rechnungsabgrenzung', '5.315', '4.452', 1],
];
const STR = {
  a: [['Sachanlagen', 11152, 7956, 'g1'], ['Umlaufvermögen', 8234, 8268, 'g2'], ['RAP', 426, 155, 'g3']],
  p: [['Eigenkapital', 443, 506, 'e'], ['Sonderposten', 4000, 0, 's'], ['Rückstellungen', 446, 521, 'r'], ['Verbindlichkeiten', 9608, 10900, 'v'], ['RAP', 5315, 4452, 'g3']],
};
const Tab = ({ kopf, z, summe }) => (
  <table>
    <thead><tr><th scope="col">{kopf}</th><th scope="col">2009</th><th scope="col">2008</th></tr></thead>
    <tbody>{z.map(([l, a, b, h]) => <tr key={l} className={h ? 'is-h' : undefined}><th scope="row">{l}</th><td className="n">{a}</td><td className="n">{b}</td></tr>)}</tbody>
    <tfoot><tr><th scope="row">{summe}</th><td className="n">19.812</td><td className="n">16.379</td></tr></tfoot>
  </table>
);
const Struktur = ({ teile }) => (
  <div className="v2-cf1-bil1__str">
    {[[2009, 1, 19812], [2008, 2, 16379]].map(([j, i, s]) => (
      <div key={j}><b>{j}</b><div role="img" aria-label={`${j}: ${teile.map((t) => `${t[0]} ${fmt((t[i] / s) * 100, 1)} Prozent`).join('; ')}`}>
        {teile.filter((t) => t[i]).map((t) => <i key={t[0]} className={`is-${t[3]}`} style={{ flexGrow: t[i] }}>{t[i] / s > 0.18 && <span className="n">{fmt((t[i] / s) * 100, 0)} %</span>}</i>)}
      </div></div>
    ))}
    <ul>{teile.map((t) => <li key={t[0]}><i className={`is-${t[3]}`} />{t[0] === 'RAP' ? 'Rechnungsabgrenzung' : t[0]}</li>)}</ul>
  </div>
);
export function Bilanzperspektive() {
  return (
    <Box k="bil1" as="figure">
      <div className="v2-cf1-bil1__kopf">
        <div><h4>Aktiva · Investition</h4><p>Verwendung der finanziellen Mittel</p><p><strong>Vermögen</strong> ist die Gesamtheit aller materiellen <strong>und immateriellen</strong> Güter: Anlagevermögen (AV) und Umlaufvermögen (UV).</p></div>
        <div><h4>Passiva · Finanzierung</h4><p>Herkunft der finanziellen Mittel</p><p><strong>Kapital</strong> sind alle Geldmittel, die für Investitionszwecke zur Verfügung stehen: Eigenkapital (EK) und Fremdkapital (FK).</p></div>
      </div>
    </Box>
  );
}
export function Bilanzbeispiel() {
  return (
    <Box k="bil1" as="figure">
      <div className="v2-cf1-bil1__t">
        <div><Tab kopf="Aktivseite" z={A} summe="D Bilanzsumme" /><Struktur teile={STR.a} /></div>
        <div><Tab kopf="Passivseite" z={P} summe="F Bilanzsumme" /><Struktur teile={STR.p} /></div>
      </div>
      <p>Die Streifen zeigen, was die Zahlenkolonnen verbergen: Das Eigenkapital trägt 2009 nur <span className="n">{fmt((443 / 19812) * 100, 1)} %</span> der Bilanzsumme (2008: <span className="n">{fmt((506 / 16379) * 100, 1)} %</span>), weil der Verlustvortrag gezeichnetes Kapital und Jahresüberschuss fast aufzehrt. <span className="drv">Anteile: Herleitung aus den Bilanzwerten.</span></p>
      <figcaption className="src">Bilanzbeispiel · Folie 11 · Zahlen und leere Felder gemäß Quelle</figcaption>
    </Box>
  );
}

/* 4 · Zielsystem ---------------------------------------------------------------------------- */
export function Zielsystem() {
  return (
    <Box k="zsys" as="figure">
      <ul className="v2-cf1-zsys__gr" aria-label="Anspruchsgruppen">{['Eigentümer', 'Gläubiger', 'Management', 'Arbeitnehmer', 'Kunden u. Lieferanten', 'Gesellschaft'].map((g) => <li key={g}>{g}</li>)}</ul>
      <p className="v2-cf1-zsys__kern">Langfristige Existenz- und Erfolgssicherung</p>
      <div className="v2-cf1-zsys__ziele">
        <div><h4>Sachziele</h4><p>Qualitativ hochwertige Produkte herstellen.</p><p>Exklusive Dienstleistungen erbringen.</p></div>
        <div className="is-fin"><h4>Finanzziele</h4><p>Unternehmenswert steigern.</p><p>Gewinn erzielen.</p><p>Zahlungsfähigkeit sichern.</p></div>
        <div><h4>Sozialziele</h4><p>Umweltschutzstandards beachten.</p><p>Mitarbeitende an betrieblichen Entscheidungen beteiligen.</p></div>
      </div>
      <figcaption>Die gemeinsame Orientierung ist die <strong>langfristige Existenz- und Erfolgssicherung</strong>. Das Zielsystem verbindet die sechs Anspruchsgruppen mit allen drei Zielarten. <span className="src">Vorlesung 1 · Folie 12 · Struktur der Quelle nachgebaut.</span></figcaption>
    </Box>
  );
}

/* 5 · Dreieck plus eins ------------------------------------------------------------------------ */
export function Kriterien() {
  return (
    <Box k="krit">
      <svg role="img" viewBox="0 0 420 330" aria-label="Dreieck aus Liquidität, Rentabilität und Sicherheit mit wechselseitigen Pfeilen; Unabhängigkeit steht als ergänzendes viertes Kriterium außerhalb">
        <defs><Tip id="v2cf1-krit" /></defs>
        <path d="M170 52 52 262H288Z" fill="var(--wash)" />
        <g stroke="var(--ink)" strokeWidth="2" markerStart="url(#v2cf1-krit)" markerEnd="url(#v2cf1-krit)">
          <path d="M150 72 66 226" /><path d="M190 72 274 226" /><path d="M110 268H226" />
        </g>
        <g fontSize="19" fontWeight="600" textAnchor="middle" style={{ fontFamily: 'var(--serif)' }}>
          <text x="170" y="42">Liquidität</text><text x="56" y="274">Sicherheit</text><text x="284" y="274">Rentabilität</text>
        </g>
        <path d="M318 178H338M328 168V188" stroke="var(--violet)" strokeWidth="2.5" />
        <ellipse cx="352" cy="118" rx="64" ry="28" fill="none" stroke="var(--violet)" strokeWidth="1.5" strokeDasharray="5 4" />
        <text x="352" y="123" textAnchor="middle" fontSize="14">Unabhängigkeit</text>
      </svg>
      <div>
        <h4>Drei Kriterien, häufig ein viertes</h4>
        <p><strong>Liquidität, Rentabilität und Sicherheit</strong> bilden die traditionellen finanzwirtschaftlichen Entscheidungskriterien. Häufig kommt <strong>Unabhängigkeit</strong> hinzu. Das Skript stellt ihre Beziehung als Dreieck mit wechselseitigen Pfeilen dar.</p>
        <p className="src">Vorlesung 1 · Folie 13 · Struktur der Quelle nachgebaut.</p>
      </div>
    </Box>
  );
}

/* 6 · Drei Berichte, zwei Nahtstellen -------------------------------------------------------------- */
export function Berichtsnaht() {
  return (
    <Box k="naht" as="figure">
      <div className="v2-cf1-naht__h is-liq">
        <div className="is-ber"><h4>Kapitalfluss<wbr />rechnung</h4><p>Einzahlungen</p><p>Auszahlungen</p><p className="is-k">Veränderung der liquiden Mittel</p></div>
        <div className="is-bil"><h4>Bilanz<small>Aktivseite</small></h4><p className="is-2">Anlage- und Umlaufvermögen</p><p className="is-k">Liquide Mittel</p></div>
        <p className="v2-cf1-naht__kz">Liquiditätskennzahlen</p>
      </div>
      <div className="v2-cf1-naht__h is-ren">
        <div className="is-bil"><h4>Bilanz<small>Kapitalseite</small></h4><p>Eigenkapital</p><p className="is-k">Jahresüberschuss</p><p>Fremdkapital</p></div>
        <div className="is-ber"><h4>Gewinn- und Verlustrechnung</h4><p>Erträge</p><p>Aufwendungen</p><p className="is-k">Jahresüberschuss</p></div>
        <p className="v2-cf1-naht__kz">Rentabilitätskennzahlen</p>
      </div>
      <figcaption>
        <p>Die <strong>Kapitalflussrechnung</strong> mündet in die liquiden Mittel auf der Aktivseite.</p>
        <p>Die <strong>Bilanz</strong> verbindet die beiden Erfolgs- und Zahlungsstromperspektiven.</p>
        <p>Die <strong>GuV</strong> mündet mit dem Jahresüberschuss in die Eigenkapitalseite.</p>
        <span className="src">Vorlesung 1 · Folie 14 · Struktur der Quelle nachgebaut; farbige Zeilen markieren die beiden Pfeile des Originals.</span>
      </figcaption>
    </Box>
  );
}

/* 7 · Liquidität -------------------------------------------------------------------------------------- */
export function Zahlungsluecke() {
  return (
    <Box k="luecke">
      <p className="v2-cf1-luecke__def"><strong>Liquidität</strong> ist die Fähigkeit eines Unternehmens, den laufenden Zahlungsverpflichtungen <strong>fristgerecht und betragsgenau</strong> nachzukommen.</p>
      <div className="v2-cf1-luecke__zwei">
        <div>
          <svg role="img" viewBox="0 0 300 92" aria-label="Verlauf fällt kurz unter die Linie der fälligen Zahlungen und steigt wieder"><path d="M0 46H300" stroke="var(--ink)" strokeDasharray="4 4" /><path d="M118 46C134 78 158 78 174 46Z" fill="var(--amber)" opacity=".55" /><path d="M0 22C60 14 96 14 118 46 134 78 158 78 174 46 196 10 240 20 300 18" fill="none" stroke="var(--ink)" strokeWidth="2.5" /></svg>
          <h4>Unterliquidität</h4><p>Vorübergehende, kurzfristige Zahlungsstockung.</p>
        </div>
        <div>
          <svg role="img" viewBox="0 0 300 92" aria-label="Verlauf fällt unter die Linie der fälligen Zahlungen und bleibt dort"><path d="M0 46H300" stroke="var(--ink)" strokeDasharray="4 4" /><path d="M118 46C140 84 200 84 300 86V46Z" fill="var(--red)" opacity=".45" /><path d="M0 22C60 14 96 14 118 46 140 84 200 84 300 86" fill="none" stroke="var(--ink)" strokeWidth="2.5" /></svg>
          <h4>Illiquidität</h4><p>Dauerhafte Zahlungsunfähigkeit / Überschuldung (Bezeichnung des Skripts).</p>
        </div>
      </div>
      <p><strong>Zahlungsfähigkeit ist entscheidend.</strong> Das Skript betont: Insolvenzen sind überwiegend <strong>liquiditätsbedingt</strong>, nicht rentabilitätsbedingt. <span className="src">Verläufe schematisch; gestrichelt: fällige Zahlungen.</span></p>
    </Box>
  );
}

const GR = [
  ['Liquidität 1. Grades', 'Barliquidität', 'L_1 = \\frac{\\text{Liquide Mittel}}{\\text{Kurzfristige Verbindlichkeiten}}', [[1033], [368]]],
  ['Liquidität 2. Grades', 'Kurzfristige Liquidität', 'L_2 = \\frac{\\text{Liquide Mittel} + \\text{kurzfristige Forderungen}}{\\text{Kurzfristige Verbindlichkeiten}}', [[1033, 7200], [368, 7899]]],
  ['Liquidität 3. Grades', 'Mittelfristige Liquidität', 'L_3 = \\frac{\\text{Liquide Mittel} + \\text{kurzfristige Forderungen} + \\text{Vorräte}}{\\text{Kurzfristige Verbindlichkeiten}}', [[1033, 7200, 1], [368, 7899, 1]]],
];
const KV = [7369, 6899];
export function Deckungsgrade() {
  return (
    <Box k="deck">
      {GR.map(([t, s, f, w]) => (
        <div className="v2-cf1-deck__g" key={t}>
          <div><h4>{t}</h4><p>{s}</p><T d e={f} /></div>
          <div className="v2-cf1-deck__b">
            {w.map((p, i) => {
              const q = p.reduce((x, y) => x + y, 0) / KV[i];
              return (
                <div key={i} role="img" aria-label={`${t} ${2009 - i}: ${fmt(q * 100, 1)} Prozent`}>
                  <b>{2009 - i}</b>
                  <div>{p.map((x, j) => <i key={j} className={`is-${j}`} style={{ width: `${(x / KV[i] / 1.3) * 100}%` }} />)}</div>
                  <span className="n">{fmt(q * 100, 1)} %</span>
                </div>
              );
            })}
          </div>
        </div>
      ))}
      <p>Die senkrechte Linie markiert 100 %: Dort decken die Mittel die kurzfristigen Verbindlichkeiten genau (2009: 7.369, 2008: 6.899). Im Bilanzbeispiel gelingt das erst mit den kurzfristigen Forderungen; Vorräte von 1 ändern am 3. Grad praktisch nichts.</p>
      <p className="drv">Bilanzwerte: Folie 11 (Pape 2023, S. 334), Formeln: Folie 15. Die Quelle rechnet die Grade für dieses Beispiel nicht aus; alle Quoten sind Herleitung.</p>
    </Box>
  );
}

/* 8 · Rentabilität als Brüche ----------------------------------------------------------------------------- */
export function Renditebrueche() {
  return (
    <Box k="rend">
      <p className="v2-cf1-rend__def"><strong>Rentabilität:</strong> Ergebnis einer finanzwirtschaftlichen Maßnahme, etwa Gewinn, Jahresüberschuss oder Cashflow, <strong>im Verhältnis zum eingesetzten Kapital</strong>.</p>
      <div className="v2-cf1-rend__drei">
        <section>
          <h4>Umsatzrentabilität</h4>
          <div className="v2-cf1-rend__z"><span className="is-b">Ordentlicher Betriebserfolg</span></div>
          <div className="v2-cf1-rend__n"><span className="is-u">Umsatzerlöse</span></div>
          <p>Verwendet den <strong>ordentlichen Betriebserfolg</strong> und die Umsatzerlöse.</p>
        </section>
        <section>
          <h4>Eigenkapitalrentabilität</h4>
          <div className="v2-cf1-rend__z"><span className="is-ek">Jahresüberschuss</span></div>
          <div className="v2-cf1-rend__n"><span className="is-ek">Ø Eigenkapital</span></div>
          <p>Verwendet den <strong>Jahresüberschuss</strong> und das durchschnittliche Eigenkapital.</p>
        </section>
        <section>
          <h4>Gesamtkapitalrentabilität</h4>
          <div className="v2-cf1-rend__z"><span className="is-ek">Jahresüberschuss</span><span className="is-fk">+ FK-Zinsen</span></div>
          <div className="v2-cf1-rend__n"><span className="is-ek">Ø Gesamtkapital</span><span className="is-fk">EK und FK</span></div>
          <p>Zum Jahresüberschuss werden die <strong>Fremdkapitalzinsen addiert</strong> und durch das durchschnittliche Gesamtkapital geteilt.</p>
        </section>
      </div>
      <p><strong>Zähler und Nenner passend wählen.</strong> Gleiche Farbe heißt: Der Kapitalgeber im Nenner erhält den Ertrag im Zähler. Deshalb gehören die Zinsen in den Zähler, sobald Fremdkapital im Nenner steht. Das Zeichen <strong>Ø</strong> steht für den Durchschnitt.</p>
      <div className="v2-cf1-rend__f">
        <T d e="\text{Umsatzrentabilität} = \frac{\text{Ordentlicher Betriebserfolg}}{\text{Umsatzerlöse}}" />
        <T d e="\text{Eigenkapitalrentabilität} = \frac{\text{Jahresüberschuss}}{\varnothing\,\text{Eigenkapital}}" />
        <T d e="\text{Gesamtkapitalrentabilität} = \frac{\text{Jahresüberschuss} + \text{FK-Zinsen}}{\varnothing\,\text{Gesamtkapital}}" />
      </div>
    </Box>
  );
}
