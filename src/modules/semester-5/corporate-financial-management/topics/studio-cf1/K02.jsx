// Kapitel 2.1 · Finanzberichte als Geschäftsdokumente. Alle Beträge Global in Mio. EUR.
// Werte: Folien 6, 14–17, 22, 27–40 und 41–44; Nachrechnungen sind als Herleitung markiert.
import { Box, T, Tip } from './Kit.jsx';
import './k02.css';

const N = ({ children, className = '' }) => <span className={`n ${className}`}>{children}</span>;

/* 1 · Weg eines Jahresabschlusses ------------------------------------------------ */
export function Berichtsweg() {
  return (
    <Box k="weg">
      <div className="v2-cf1-weg__def">
        <h4>Finanzberichte</h4>
        <p>Rechenschaftsberichte über die <strong>vergangene Performance</strong>. Investoren, Finanzanalysten und externe Parteien wie Gläubiger erhalten damit Informationen zur finanziellen Entwicklung.</p>
      </div>
      <ol className="v2-cf1-weg__kette">
        <li>
          <b>GAAP (USA) und IFRS (international)</b>
          <span>liefern im Skript allgemeine Regeln und eine Standardform der Berichterstattung. Vereinheitlichung erleichtert Unternehmensvergleiche.</span>
        </li>
        <li className="is-pack">
          <ul>
            <li><b>Bilanz</b></li>
            <li><b>Gewinn- und Verlustrechnung (GuV)</b></li>
            <li><b>Kapitalflussrechnung</b></li>
            <li><b>Eigenkapitalveränderungsrechnung</b></li>
          </ul>
        </li>
        <li>
          <b>Wirtschaftsprüfer</b>
          <span>Die Jahresfinanzberichte einer Aktiengesellschaft werden von einer neutralen dritten Person geprüft.</span>
        </li>
      </ol>
    </Box>
  );
}

/* 1 · Bilanz als T-Konto mit Erläuterungen in der Zeile ---------------------------- */
const AKTIVA = [
  { t: 'Umlaufvermögen', s: 'Innerhalb eines Jahres in Barmittel umwandelbar', r: [
    ['Barmittel', '21,2', '19,5', 'Barmittel und kurzfristige börsengängige Wertpapiere'],
    ['Forderungen', '18,5', '13,2', 'aus Lieferungen und Leistungen: Kunden schulden dem Unternehmen Geld'],
    ['Bestand', '15,3', '14,3', 'Rohstoffe, unfertige und fertige Erzeugnisse'],
    ['Sonstiges Umlaufvermögen', '2,0', '1,0', 'beispielsweise Vorauszahlungen'],
    ['Umlaufvermögen gesamt', '57,0', '48,0', null, 1],
  ] },
  { t: 'Anlagevermögen', s: 'Sachanlagen wie Immobilien und Geräte bringen länger als ein Jahr materiellen Nutzen', r: [
    ['Grundstücke', '22,2', '20,7', 'in der Folienerklärung von der Abschreibung ausgenommen'],
    ['Gebäude', '36,5', '30,5'],
    ['Ausrüstung', '39,7', '33,2'],
    ['Aufgelaufene Abschreibungen', '−18,7', '−17,5', 'Abschreibung erfasst Verschleiß; sie ist keine aktuelle Barausgabe'],
    ['Sachanlagen netto', '79,7', '66,9', null, 2],
    ['Firmenwert und immaterielle Anlagewerte', '20,0', '20,0', 'Goodwill und immaterielle Werte aus Übernahmen: Marken, Patente, Kundenbeziehungen und Mitarbeiter'],
    ['Sonstiges Anlagevermögen', '21,0', '14,0', 'nicht betrieblich genutzte Sachanlagen, Gründungskosten und langfristige Wertpapieranlagen'],
    ['Anlagevermögen gesamt', '120,7', '100,9', null, 1],
  ] },
];
const PASSIVA = [
  { t: 'Kurzfristige Verbindlichkeiten', s: 'Innerhalb eines Jahres zu begleichen', r: [
    ['Verbindlichkeiten', '29,2', '24,5', 'Lieferantenverbindlichkeiten für Produkte und Dienstleistungen'],
    ['Schuldscheine / kurzfristige Kredite', '3,5', '3,2', 'kurzfristige Schulden'],
    ['Aktuelle Fälligkeiten langfristiger Kredite', '13,3', '12,3', 'im nächsten Jahr fällige Rückzahlungen langfristiger Schulden'],
    ['Sonstige kurzfristige Verbindlichkeiten', '2,0', '4,0', 'noch nicht gezahlte Löhne und Steuern sowie zurückgestellte beziehungsweise noch nicht verdiente Einnahmen'],
    ['Kurzfristige Verbindlichkeiten gesamt', '48,0', '44,0', null, 1],
  ] },
  { t: 'Langfristige Verbindlichkeiten', s: 'Kredite und Verpflichtungen mit mehr als einem Jahr Laufzeit', r: [
    ['Langfristige Schulden', '99,9', '76,3'],
    ['Finanz-Leasingverpflichtungen', '–', '–', 'Kapitalleasing: regelmäßige Zahlungen für die Nutzung eines Vermögensgegenstands'],
    ['Schulden gesamt (langfristige Kredite)', '99,9', '76,3', null, 2],
    ['Latente Steuern', '7,6', '7,4', 'im Skript als geschuldete, noch nicht bezahlte Steuern beschrieben'],
    ['Sonstige langfristige Verbindlichkeiten', '–', '–'],
    ['Langfristige Verbindlichkeiten gesamt', '107,5', '83,7', null, 1],
    ['Verbindlichkeiten gesamt', '155,5', '127,7', null, 1],
  ] },
  { t: 'Eigenkapital', s: 'Differenz zwischen Vermögen und Schulden', r: [
    ['Eigenkapital', '22,2', '21,2', null, 1],
  ] },
];

function Seite({ titel, frage, text, gruppen, summe }) {
  return (
    <div className="v2-cf1-bil__seite">
      <header><h4>{titel}</h4><p><b>{frage}</b> {text}</p></header>
      {gruppen.map((g) => (
        <table key={g.t}>
          <caption><b>{g.t}</b> <span>{g.s}</span></caption>
          <thead><tr><th scope="col">Mio. EUR</th><th scope="col">2018</th><th scope="col">2017</th></tr></thead>
          <tbody>
            {g.r.map(([l, a, b, gloss, sum]) => (
              <tr key={l} className={sum ? `is-sum${sum}` : undefined}>
                <th scope="row">{l}{gloss && <small>{gloss}</small>}</th><td className="n">{a}</td><td className="n">{b}</td>
              </tr>
            ))}
          </tbody>
        </table>
      ))}
      <p className="v2-cf1-bil__fuss"><b>{summe}</b><N>177,7</N><N>148,9</N></p>
    </div>
  );
}

export function BilanzBlatt() {
  return (
    <Box k="bil" as="figure">
      <figcaption>
        <b>Global Conglomerate Corporation</b>
        <span>Bilanz zum 31. Dezember</span>
      </figcaption>
      <div className="v2-cf1-bil__t">
        <Seite titel="Aktiva: Kapitalverwendung" frage="Was besitzt das Unternehmen und wie investiert es sein Kapital?" text="Barmittel, Forderungen, Bestände, Sachanlagen und weitere Investitionen." gruppen={AKTIVA} summe="Aktiva gesamt" />
        <Seite titel="Passiva: Kapitalquellen" frage="Wie wurde das Kapital beschafft?" text="Schulden gegenüber Gläubigern und Eigenkapital als Differenz zwischen Vermögen und Schulden." gruppen={PASSIVA} summe="Passiva und Eigenkapital gesamt" />
      </div>
      <p className="src">Originalstruktur nach Folie 6, Berk/DeMarzo (2021), S. 48/49. Die Erläuterungen der Positionen stehen direkt in der jeweiligen Zeile.</p>
    </Box>
  );
}

const Stapel = ({ teile, label }) => (
  <div className="v2-cf1-waage__stapel" role="img" aria-label={label}>
    {teile.map(([t, v, c]) => <div key={t} className={`is-${c}`} style={{ flexGrow: v }}><span>{t}</span><N>{String(v.toFixed(1)).replace('.', ',')}</N></div>)}
  </div>
);

export function BilanzWaage() {
  return (
    <Box k="waage">
      <div className="v2-cf1-waage__bild">
        <Stapel label="Aktiva 2018: Umlaufvermögen 57,0 und Anlagevermögen 120,7" teile={[['Umlaufvermögen', 57, 'a'], ['Anlagevermögen', 120.7, 'b']]} />
        <span className="v2-cf1-waage__eq" aria-hidden="true">=</span>
        <Stapel label="Passiva 2018: kurzfristige Verbindlichkeiten 48,0, langfristige Verbindlichkeiten 107,5 und Eigenkapital 22,2" teile={[['Kurzfr. Verb.', 48, 'c'], ['Langfr. Verb.', 107.5, 'd'], ['Eigenkapital', 22.2, 'e']]} />
      </div>
      <div className="v2-cf1-waage__text">
        <h4>Bilanzidentität</h4>
        <T d e="\text{Vermögen}=\text{Schulden}+\text{Eigenkapital}" />
        <p className="n">177,7 = 155,5 + 22,2</p>
        <p>Beide Säulen sind 2018 gleich hoch, weil das Eigenkapital genau die Lücke zwischen Vermögen und Schulden füllt. Die Flächen sind maßstäblich.</p>
        <h4>Buchwert eines Vermögensgegenstands</h4>
        <T d e="\text{Buchwert}=\text{Beschaffungskosten}-\text{aufgelaufene Abschreibungen}" />
        <p>In der Bilanz unten:<N>22,2 + 36,5 + 39,7 − 18,7 = 79,7</N>, also Sachanlagen netto. <span className="drv">Herleitung aus den Bilanzzeilen</span></p>
      </div>
    </Box>
  );
}

/* 2 · Drei Werte desselben Eigenkapitals ------------------------------------------- */
export function DreiWerte() {
  return (
    <Box k="werte">
      <div className="v2-cf1-werte__zeit" aria-hidden="true"><span>Vergangenheit</span><span>heutiger Verkauf</span><span>Zukunft</span></div>
      <div className="v2-cf1-werte__drei">
        <section className="is-buch">
          <h4>Buchwert des Eigenkapitals</h4>
          <p className="v2-cf1-werte__f">Aktiva abzüglich Gesamtverbindlichkeiten</p>
          <p>Historische Kosten und fehlende Bilanzierung etwa von Mitarbeitererfahrung oder Reputation begrenzen die Aussage über den tatsächlichen Unternehmenswert.</p>
        </section>
        <section className="is-liq">
          <h4>Liquidationswert</h4>
          <p className="v2-cf1-werte__f">Erlös der Vermögensgegenstände − alle Verbindlichkeiten</p>
          <p>Was nach Verkauf der Vermögensgegenstände und Zahlung aller Verbindlichkeiten übrig bliebe. Der Buchwert wird mitunter als Schätzung verwendet; laut Skript ist keineswegs sicher, dass er dafür genauer als der Marktwert ist.</p>
        </section>
        <section className="is-markt">
          <h4>Marktwert des Eigenkapitals</h4>
          <p className="v2-cf1-werte__f">Aktienkurs × Anzahl umlaufender Aktien = Marktkapitalisierung</p>
          <p>Orientiert sich an den aus Investorensicht künftig erwirtschafteten Erträgen statt allein an historischen Anschaffungskosten.</p>
        </section>
      </div>
      <div className="v2-cf1-werte__kbv">
        <div>
          <h4>Kurs-Buchwert-Verhältnis (KBV, market-to-book ratio)</h4>
          <T d e="KBV=\frac{\text{Marktwert des Eigenkapitals}}{\text{Buchwert des Eigenkapitals}}" />
        </div>
        <div>
          <h4>Marktkapitalisierung</h4>
          <T d e="\text{Marktwert des EK}=\text{Aktienkurs}\cdot\text{Anzahl Aktien}" />
        </div>
      </div>
    </Box>
  );
}

export function KbvAchse() {
  return (
    <Box k="kbv">
      <div className="v2-cf1-kbv__seite">
        <h4>Value Stocks</h4>
        <p>Niedriges KBV: Der Kurs liegt unter oder nicht viel über dem Buchwert des Eigenkapitals.</p>
      </div>
      <div className="v2-cf1-kbv__achse" role="img" aria-label="KBV-Achse: Value Stocks unter oder wenig über 1, Growth Stocks deutlich über 1; Global liegt bei 2,27">
        <span className="is-eins"><N>1</N><small>Kurs = Buchwert</small></span>
        <span className="is-global"><N>2,27</N><small>Global</small></span>
      </div>
      <div className="v2-cf1-kbv__seite is-growth">
        <h4>Growth Stocks</h4>
        <p>Deutlich über 1 liegendes KBV oder negativer EK-Buchwert. Wachstumsaussichten, Ideen und nicht bilanzierbares Humankapital prägen die Bewertung. Ein KBV über 1 kann darauf hindeuten, dass die Verwendung der Vermögensgegenstände mehr Wert schafft als ihre historischen Kosten oder ihr Liquidationswert.</p>
      </div>
    </Box>
  );
}

export function GlobalWert() {
  return (
    <Box k="gw">
      <div className="v2-cf1-gw__balken" role="img" aria-label="Buchwert 22,2 Mio. EUR und Marktkapitalisierung 50,4 Mio. EUR im gleichen Maßstab">
        <div style={{ width: `${(22.2 / 50.4) * 100}%` }}><N>22,2</N><span>Buchwert Eigenkapital</span></div>
        <div className="is-m"><N>50,4</N><span>Marktkapitalisierung · 3,6 Mio. Aktien im Umlauf × 14 EUR Kurs je Aktie</span></div>
      </div>
      <p>Investoren zahlen damit das <strong>2,27-Fache des EK-Buchwerts</strong>. Die Bilanz bleibt auch dann informativ, wenn der Buchwert den Wert des laufenden Unternehmens nicht gut schätzt. <span className="src">Balken in Mio. EUR, gleicher Maßstab.</span></p>
    </Box>
  );
}

/* 3 · GuV mit Rechenbalken in der Zeile -------------------------------------------- */
const GUV = [
  { m: 190, titel: 'Bruttogewinn', z: [
    ['Gesamtumsatz', '186,7', '176,1', 0, 186.7, 's'],
    ['Umsatzkosten', '−153,4', '−147,3', 33.3, 186.7, 'm'],
    ['Bruttogewinn', '33,3', '28,8', 0, 33.3, 's'],
  ], text: <><p><strong>Bruttogewinn = Umsatz − Umsatzkosten.</strong> Umsatzkosten betreffen die Herstellung der verkauften Waren oder Dienstleistungen.</p><p>Verwaltung, Forschung und Entwicklung sowie Zinsen gehören nicht zu diesen Umsatzkosten.</p></> },
  { m: 35, titel: 'Betriebsergebnis', z: [
    ['Vertriebs- und Verwaltungsgemeinkosten', '−13,5', '−13,0', 19.8, 33.3, 'm'],
    ['Forschung und Entwicklung', '−8,2', '−7,6', 11.6, 19.8, 'm'],
    ['Abschreibung und Amortisation', '−1,2', '−1,1', 10.4, 11.6, 'm'],
    ['Betriebsergebnis', '10,4', '7,1', 0, 10.4, 's'],
  ], text: <><p><strong>Betriebsergebnis = Bruttogewinn − operativer Aufwand.</strong></p><p>Operativer Aufwand: Verwaltung, Gemeinkosten, Löhne, Marketing, Forschung und Entwicklung sowie Abschreibung/Amortisation.</p></> },
  { m: 35, titel: 'EBIT', z: [
    ['Sonstige Erträge', '–', '–', null, null, 'm'],
    ['Gewinn vor Zinsen und Steuern (EBIT)', '10,4', '7,1', 0, 10.4, 's'],
  ], text: <p>Sonstige, nicht zum Kerngeschäft gehörende Ertrags- oder Kostenquellen werden zum Betriebsergebnis hinzugerechnet beziehungsweise davon abgezogen, etwa Erträge aus Finanzinvestitionen: daraus folgt das <strong>EBIT</strong>. Bei Global sind Betriebsergebnis und EBIT gleich; das ist keine allgemeine Identität.</p> },
  { m: 35, titel: 'Nettoergebnis', z: [
    ['Zinsertrag / Zinsaufwand', '−7,7', '−4,6', 2.7, 10.4, 'm'],
    ['Ergebnis vor Steuern', '2,7', '2,5', 0, 2.7, 's'],
    ['Steuern', '−0,7', '−0,6', 2, 2.7, 'm'],
    ['Nettoergebnis', '2,0', '1,9', 0, 2, 's'],
  ], text: <><p>EBIT abzüglich Zinsaufwand ergibt das Vorsteuerergebnis. Abzüglich Ertragsteuern folgt das Nettoergebnis: der Gesamtgewinn für die Eigenkapitalhalter.</p><p>Der Zinsaufwand verbraucht <N>74 %</N> des EBIT 2018 und <N>65 %</N> 2017. <span className="drv">Herleitung</span></p></> },
];

export function GuvBlatt() {
  return (
    <Box k="guv" as="figure">
      <figcaption><b>Global · Gewinn- und Verlustrechnung</b><span>Mio. EUR · Balken: 2018</span></figcaption>
      <div className="v2-cf1-guv__kopf" aria-hidden="true"><span>Position</span><span>2018</span><span>2017</span></div>
      {GUV.map((st, i) => (
        <div className="v2-cf1-guv__stufe" key={st.titel}>
          <div role="table" aria-label={`GuV bis ${st.titel}`}>
            {st.z.map(([l, a, b, x0, x1, art]) => (
              <div role="row" className={`v2-cf1-guv__z is-${art}`} key={l}>
                <span role="cell">{l}</span><span role="cell" className="n">{a}</span><span role="cell" className="n">{b}</span>
                <i aria-hidden="true">{x1 !== null && <u style={{ left: `${(x0 / st.m) * 100}%`, width: `${((x1 - x0) / st.m) * 100}%` }} />}</i>
              </div>
            ))}
            {i === 0 && <p className="v2-cf1-guv__lupe">Balkenmaßstab ab hier rund fünffach vergrößert: 0 bis 35 statt 0 bis 190</p>}
          </div>
          <div className="v2-cf1-guv__rand">{st.text}</div>
        </div>
      ))}
      <div className="v2-cf1-guv__eps">
        <div>
          <h4>Gewinn pro Aktie (EPS)</h4>
          <T d e="EPS=\frac{\text{Nettoergebnis}}{\text{Aktien im Umlauf}}=\frac{2{,}0\,\text{Mio. EUR}}{3{,}6\,\text{Mio. Aktien}}=0{,}556\,\text{EUR/Aktie}" />
        </div>
        <table>
          <thead><tr><th scope="col">EUR je Aktie</th><th scope="col">2018</th><th scope="col">2017</th></tr></thead>
          <tbody>
            <tr><th scope="row">Gewinn pro Aktie</th><td className="n">0,556</td><td className="n">0,528</td></tr>
            <tr><th scope="row">Verwässerter Gewinn pro Aktie</th><td className="n">0,526</td><td className="n">0,500</td></tr>
          </tbody>
        </table>
      </div>
      <p className="src">Original-Rechenschema der GuV, Folie 17 · Berk/DeMarzo (2021), S. 54. Rechenbalken: eigene Darstellung derselben Werte.</p>
    </Box>
  );
}

const LIQ = [
  ['Liquidität 1. Grades', 'Barliquidität', 1, 'L_1=\\frac{\\text{liquide Mittel}}{\\text{kurzfristige Verbindlichkeiten}}'],
  ['Liquidität 2. Grades', 'kurzfristige Liquidität', 2, 'L_2=\\frac{\\text{liquide Mittel}+\\text{kurzfristige Forderungen}}{\\text{kurzfristige Verbindlichkeiten}}'],
  ['Liquidität 3. Grades', 'mittelfristige Liquidität', 3, 'L_3=\\frac{\\text{liquide Mittel}+\\text{kurzfristige Forderungen}+\\text{Vorräte}}{\\text{kurzfristige Verbindlichkeiten}}'],
];
export function LiquiStufen() {
  return (
    <Box k="liq">
      {LIQ.map(([t, s, k, f]) => (
        <div key={t} className="v2-cf1-liq__z">
          <div><h4>{t}</h4><span>{s}</span></div>
          <div className="v2-cf1-liq__bruch" aria-hidden="true">
            {['liquide Mittel', 'Forderungen', 'Vorräte'].map((x, i) => <span key={x} className={i < k ? `is-an is-${i}` : undefined}>{i < k ? x : ''}</span>)}
            <em>kurzfristige Verbindlichkeiten</em>
          </div>
          <T d e={f} />
        </div>
      ))}
      <p>Im Fließtext von Folie 21 entspricht der Zähler von L3 dem <strong>Umlaufvermögen</strong>, bei L2 dem <strong>Umlaufvermögen ohne Bestand</strong>. Höhere Liquidität zweiten oder dritten Grades deutet auf ein geringeres Risiko kurzfristiger Mittelknappheit hin.</p>
    </Box>
  );
}

/* 4 · Kapitalflussrechnung ----------------------------------------------------------- */
const KFR = [
  { t: 'Operative Geschäftstätigkeit', c: 'op', r: [
    ['Nettoergebnis', '2,0', '1,9', 'Ausgangspunkt aus der GuV'],
    ['Abschreibung und Amortisation', '1,2', '1,1', <><b>Zum Ergebnis addieren.</b> Kein tatsächlicher Mittelabfluss in der Periode; das gilt auch für andere unbare Aufwendungen.</>],
    ['Sonstige unbare Positionen', '0,2', '1,0', 'Auch latente Steuern werden als Beispiel genannt.'],
    ['Veränderung Forderungen aus Lieferungen und Leistungen', '−5,3', '−0,3', <><b>Anstieg subtrahieren.</b> Umsatz bereits erfasst, Kundenzahlung aber noch nicht eingegangen: <N>18,5 − 13,2 = 5,3</N> Mio. EUR Anstieg, also <N>−5,3</N> Mio. EUR im Cashflow.</>],
    ['Veränderung Verbindlichkeiten', '4,7', '−0,5', <><b>Anstieg addieren.</b> Lieferanten gewähren Kredit; Geld steht dem Unternehmen noch zur Verfügung.</>],
    ['Veränderung Bestand', '−1,0', '−1,0', <><b>Anstieg subtrahieren.</b> Zugang bindet Barmittel; Aufwand entsteht im Ergebnis erst beim Verkauf.</>],
    ['Anderes Nettobetriebsvermögen', '−3,0', '−2,0'],
  ], sum: ['Barmittel aus operativer Geschäftstätigkeit', '−1,2', '0,2'] },
  { t: 'Investitionstätigkeit', c: 'inv', r: [
    ['Kapitalaufwendungen', '−14,0', '−4,0', 'Kauf neuer Sachanlagen: tatsächliche Kapitalaufwendungen abziehen. In der GuV verteilen sich diese Kosten über die Zeit als Abschreibungen; in der Cashflow-Rechnung zählt die aktuelle Zahlung.'],
    ['Übernahmen und sonstige Investitionstätigkeiten', '−7,0', '−2,0', 'Auch Übernahmen, sonstige Vermögenskäufe und langfristige Investitionen, etwa Wertpapierkäufe, sind Mittelabflüsse.'],
  ], sum: ['Barmittel aus Investitionstätigkeit', '−21,0', '−6,0'] },
  { t: 'Finanzierungstätigkeit', c: 'fin', r: [
    ['Gezahlte Dividenden', '−1,0', '−1,0', 'Dividenden und Aktienrückkäufe sind Mittelabflüsse, Aktienausgaben Mittelzuflüsse. Dividende 1 Mio. EUR.'],
    ['Verkauf oder Kauf von Aktien', '–', '–', 'Global: keine Aktienausgabe oder Rückkäufe.'],
    ['Anstieg der Kredite', '24,9', '5,5', 'Zunahme kurz- und langfristiger Kredite ist ein Mittelzufluss.'],
  ], sum: ['Barmittel aus Finanzierungstätigkeit', '23,9', '4,5'] },
];

export function KapitalflussBlatt() {
  return (
    <Box k="kfr" as="figure">
      <figcaption><b>Global · Kapitalflussrechnung</b><span>Mio. EUR</span></figcaption>
      {KFR.map((g) => (
        <table key={g.t} className={`is-${g.c}`}>
          <caption>{g.t}</caption>
          <thead><tr><th scope="col">Position</th><th scope="col">2018</th><th scope="col">2017</th><th scope="col">Warum dieses Vorzeichen?</th></tr></thead>
          <tbody>
            {g.r.map(([l, a, b, w]) => <tr key={l}><th scope="row">{l}</th><td className="n">{a}</td><td className="n">{b}</td><td>{w}</td></tr>)}
          </tbody>
          <tfoot><tr><th scope="row">{g.sum[0]}</th><td className="n">{g.sum[1]}</td><td className="n">{g.sum[2]}</td><td aria-hidden="true" /></tr></tfoot>
        </table>
      ))}
      <p className="v2-cf1-kfr__end"><b>Veränderung Barmittel und barähnliche Mittel</b><N>1,7</N><N>−1,3</N></p>
      <p className="src">Reihenfolge des Originals, Folie 22 · Berk/DeMarzo (2021), S. 56. Begründungen der Folienerklärung sind den Zeilen zugeordnet.</p>
    </Box>
  );
}

export function KasseSprung() {
  const y = (v) => 150 - v * 5.2;
  const b = [
    ['19,5', 'Ende 2017', 0, 19.5, 'var(--mute)'], ['−1,2', 'operativ', 18.3, 19.5, 'var(--red)'], ['−21,0', 'Investition', -2.7, 18.3, 'var(--amber)'],
    ['+23,9', 'Finanzierung', -2.7, 21.2, 'var(--violet)'], ['21,2', 'Ende 2018', 0, 21.2, 'var(--green)'],
  ];
  const naht = [19.5, 18.3, -2.7, 21.2];
  return (
    <Box k="kasse">
      <svg role="img" viewBox="0 0 380 205" aria-label="Barmittel 19,5 Ende 2017, minus 1,2 operativ, minus 21,0 Investition, plus 23,9 Finanzierung, gleich 21,2 Ende 2018. Ohne Finanzierung läge der Stand bei minus 2,7.">
        <line x1="4" x2="376" y1={y(0)} y2={y(0)} stroke="var(--rule)" />
        {b.map(([v, l, lo, hi, c], i) => (
          <g key={l}>
            <rect x={12 + i * 74} y={y(hi)} width="56" height={(hi - lo) * 5.2} fill={c} opacity=".78" />
            <text x={40 + i * 74} y={y(hi) - 6} textAnchor="middle" fontSize="13" fontWeight="650" style={{ fontFamily: 'var(--num)' }}>{v}</text>
            <text x={40 + i * 74} y="192" textAnchor="middle" fontSize="11">{l}</text>
            {i < 4 && <line x1={68 + i * 74} x2={86 + i * 74} y1={y(naht[i])} y2={y(naht[i])} stroke="var(--mute)" strokeDasharray="3 2" />}
          </g>
        ))}
        <text x="182" y={y(-2.7) + 14} textAnchor="middle" fontSize="11" style={{ fontFamily: 'var(--num)' }}>−2,7</text>
      </svg>
      <div className="v2-cf1-kasse__text">
        <h4>Gesamtveränderung der Barmittel</h4>
        <T d e="-1{,}2-21{,}0+23{,}9=+1{,}7\,\text{Mio. EUR}" />
        <p><strong>Steigender Barsaldo kann Probleme verdecken.</strong> Global finanziert operative Mittelabflüsse und Investitionen durch Kredite. Bei Fortsetzung dieses Musters wäre weitere Kreditaufnahme nötig. Der gestiegene Barsaldo allein gibt daher keine Entwarnung.</p>
        <p>2017 bleibt der operative Cashflow knapp positiv; die Investitionen übersteigen die Kreditaufnahme, die Barmittel sinken um 1,3 Mio. EUR.</p>
        <p className="drv">Anfangs- und Endbestand sind die Barmittel der Bilanz (Folie 6). Zwischenstand −2,7 als Herleitung: 19,5 − 1,2 − 21,0.</p>
      </div>
    </Box>
  );
}

export function GewinnKasse() {
  return (
    <Box k="gk">
      <p className="v2-cf1-gk__paar"><span><N>2,0</N>Nettoergebnis</span><i aria-hidden="true">≠</i><span className="is-neg"><N>−1,2</N>operativer Cashflow</span></p>
      <p><strong>Gewinn ist nicht Cashflow.</strong> Trotz 2,0 Mio. EUR Nettoergebnis beträgt Globals operativer Cashflow −1,2 Mio. EUR. Der Forderungsanstieg trägt laut Skript wesentlich dazu bei.</p>
      <div>
        <strong>Gewinnrücklagen des Jahres</strong>
        <T d e="\text{Nettoergebnis}-\text{Dividenden}=2-1=1\,\text{Mio. EUR}\;(50\,\%)" />
      </div>
    </Box>
  );
}

/* 5 · Margen, Tage, EBITDA -------------------------------------------------------------- */
const MARGE = [
  ['Bruttomarge', 'Verkauf oberhalb der Herstellungskosten', '\\frac{\\text{Bruttogewinn}}{\\text{Umsatz}}=\\frac{33{,}3}{186{,}7}=17{,}8\\,\\%', 17.8, 16.4, '16,4 %*', '17,8 %'],
  ['Operative Marge', 'Rentabilität vor Zinsen und Steuern', '\\frac{\\text{Betriebsergebnis}}{\\text{Umsatz}}=\\frac{10{,}4}{186{,}7}=5{,}57\\,\\%', 5.57, 4.03, '4,03 %', '5,57 %'],
  ['Nettoumsatzrendite', 'verbleibender Umsatzanteil für Eigenkapitalgeber', '\\frac{\\text{Nettoergebnis}}{\\text{Umsatz}}=\\frac{2{,}0}{186{,}7}=1{,}07\\,\\%', 1.07, 1.08, '1,08 %*', '1,07 %'],
];
const TEILE = [['Umsatzkosten', 82.2, 'k'], ['Vertrieb/Verwaltung', 7.2, 'v'], ['F&E', 4.4, 'f'], ['Abschreibung', 0.6, 'a'], ['Zinsen', 4.1, 'z'], ['Steuern', 0.4, 's'], ['Nettoergebnis', 1.1, 'n']];
export function Margen() {
  return (
    <Box k="marge">
      <div className="v2-cf1-marge__hundert">
        <p><b>100 EUR Umsatz 2018</b> verteilen sich auf <N>82,2</N> Umsatzkosten und <N>17,8</N> Bruttogewinn. Von diesem bleiben nach operativem Aufwand <N>5,57</N>, nach Zinsen und Steuern <N>1,07</N>.</p>
        <div role="img" aria-label={TEILE.map(([t, v]) => `${t} ${String(v).replace('.', ',')} Prozent`).join('; ')}>{TEILE.map(([t, v, c]) => <i key={t} className={`is-${c}`} style={{ flexGrow: v }} />)}</div>
        <ul>{TEILE.map(([t, v, c]) => <li key={t}><i className={`is-${c}`} />{t} <N>{String(v).replace('.', ',')} %</N></li>)}</ul>
      </div>
      {MARGE.map(([t, s, f, a, b, bt, at]) => (
        <div className="v2-cf1-marge__z" key={t}>
          <div><h4>{t}</h4><span>{s}</span></div>
          <T d e={f} />
          <div className="v2-cf1-marge__jahre" role="img" aria-label={`${t}: 2017 ${bt}, 2018 ${at}`}>
            <span><b>2017</b><i style={{ width: `${b * 3.4}%` }} /><N>{bt}</N></span>
            <span className="is-18"><b>2018</b><i style={{ width: `${a * 3.4}%` }} /><N>{at}</N></span>
          </div>
        </div>
      ))}
      <p>Die operative Marge steigt von <strong>7,1 / 176,1 = 4,03 %</strong> auf <strong>10,4 / 186,7 = 5,57 %</strong>. Analog lässt sich die EBIT-Marge als EBIT/Umsatz berechnen. Die Nettoumsatzrendite berücksichtigt zusätzlich Zinsen und Steuern. <span className="drv">* Herleitung aus der GuV, ebenso die Zerlegung der 100 EUR; Balkenwerte der operativen Marge direkt aus Folie 30.</span></p>
    </Box>
  );
}

export function Umschlag() {
  return (
    <Box k="tage">
      <div className="v2-cf1-tage__bahn" role="img" aria-label="Zeitschema: Bestandstage bis zum Verkauf, danach Debitorenlaufzeit bis zur Kundenzahlung; parallel Kreditorenlaufzeit vom Rechnungseingang bis zur Bezahlung">
        <span className="is-e1">Ware und Rechnung treffen ein</span><span className="is-e2">Verkauf</span><span className="is-e3">Kunde zahlt</span>
        <i className="is-dio">Bestandstage</i><i className="is-dso">Debitorenlaufzeit</i><i className="is-dpo">Kreditorenlaufzeit</i><span className="is-e4">Lieferant wird bezahlt</span>
      </div>
      <p className="src">Eigenes Zeitschema ohne Maßstab. Gezeichnet ist der im Skript als vorteilhaft beschriebene Fall: Debitorenlaufzeit unterhalb der Kreditorenlaufzeit.</p>
      <div className="v2-cf1-tage__drei">
        <section className="is-dso">
          <h4>Debitorenlaufzeit (Days Sales Outstanding, DSO)</h4>
          <T d e="DSO=\frac{\text{Forderungen}}{\text{durchschnittlicher Tagesumsatz}}" />
          <div className="v2-cf1-tage__rech"><b>Global 2018</b><T d e="\frac{186{,}7}{365}=0{,}51\,\text{Mio. EUR/Tag}" /><T d e="DSO=\frac{18{,}5}{0{,}51}\approx36\,\text{Tage}" /></div>
          <ul className="dots">
            <li>Durchschnittliche Zeit bis zur Kundenzahlung: bei Global etwas mehr als ein Monat.</li>
            <li>Saisonale Schwankungen sind möglich.</li>
            <li>Ein unerklärter Anstieg kann auf mangelhafte Zahlungseintreibung oder großzügigere Kreditbedingungen zur Umsatzsteigerung hindeuten.</li>
          </ul>
        </section>
        <section className="is-dpo">
          <h4>Kreditorenlaufzeit (DPO)</h4>
          <p>Zeit zwischen Rechnungseingang und Bezahlung. Folie 33 verwendet Verbindlichkeiten / durchschnittlichen Tagesumsatz.</p>
          <div className="v2-cf1-tage__nenner">
            <span><T e="\frac{\text{Verbindlichkeiten}}{\text{Ø Tagesumsatz}}" /><small>Folie 33</small></span><b aria-hidden="true">≠</b><span><T e="\frac{\text{Kreditoren}}{\text{Ø Tagesumsatzkosten}}" /><small>Folie 42</small></span>
          </div>
          <p><strong>DPO: zwei Nenner im Skript.</strong> Folie 33 nennt den <strong>durchschnittlichen Tagesumsatz</strong>, die Übersicht auf Folie 42 die <strong>durchschnittlichen Tagesumsatzkosten</strong>. Die Definition beim Rechnen ausdrücklich angeben; beide Varianten nicht als identische Größe vergleichen.</p>
        </section>
        <section className="is-dio">
          <h4>Bestandstage</h4>
          <T d e="\frac{\text{Bestand}}{\text{Ø tägliche Umsatzkosten}}" />
          <p>Niedrige Bestandstage können schnellen Verkauf gegen Bargeld und effizientes Arbeiten anzeigen.</p>
        </section>
      </div>
    </Box>
  );
}

export function Ebitda() {
  return (
    <Box k="ebitda">
      <div className="v2-cf1-ebitda__bau" role="img" aria-label="EBIT 10,4 plus Abschreibung und Amortisation 1,2 gleich EBITDA 11,6 Mio. EUR">
        <span style={{ flexGrow: 10.4 }}><small>EBIT</small><N>10,4</N></span><span className="is-plus" style={{ flexGrow: 1.2 }}><N>+1,2</N></span>
        <em>EBITDA <N>11,6</N> Mio. EUR</em>
      </div>
      <div>
        <h4>Gewinn vor Zinsen, Steuern, Abschreibung und Amortisation</h4>
        <T d e="EBITDA=EBIT+\text{Abschreibung und Amortisation}=10{,}4+1{,}2=11{,}6\,\text{Mio. EUR}" />
        <p>Da Abschreibung und Amortisation keine Auszahlungen sind, dient das EBITDA im Skript als <strong>grobe</strong> Bemessung der im Betrieb verdienten Barmittel. Die Betriebskapitalveränderungen der Cashflow-Rechnung sind damit noch nicht berücksichtigt.</p>
      </div>
    </Box>
  );
}

/* 6 · Verschuldung, KGV, Renditen -------------------------------------------------------- */
export function Schulden() {
  const w = (v) => ({ width: `${(v / 116.7) * 100}%` });
  return (
    <Box k="fk">
      <section className="v2-cf1-fk__zins">
        <h4>Zinsdeckungskennzahlen</h4>
        <p className="v2-cf1-fk__frage">Reicht das Ergebnis für die Zinsen?</p>
        <T d e="\frac{\text{Betriebsergebnis}}{\text{Zinsaufwand}}\qquad\frac{EBIT}{\text{Zinsaufwand}}\qquad\frac{EBITDA}{\text{Zinsaufwand}}" />
        <p>Ein hoher Zinsdeckungsgrad weist darauf hin, dass die Ergebnisgröße die erforderlichen Zinszahlungen deutlich übersteigt. Er beantwortet eine andere Frage als der <strong>Verschuldungsgrad</strong>, der die Nutzung von Fremdkapital als Finanzierungsquelle beschreibt.</p>
        <p className="drv">Mit den Werten von Global 2018 als Herleitung: EBIT <N>10,4 / 7,7 ≈ 1,35</N>; EBITDA <N>11,6 / 7,7 ≈ 1,51</N>.</p>
      </section>
      <section className="v2-cf1-fk__grad">
        <h4>Verschuldungsgrad</h4>
        <p className="v2-cf1-fk__frage">Wie viel Fremdkapital steht dem Eigenkapital gegenüber?</p>
        <T d e="\text{Verschuldungsgrad}=\frac{\text{Gesamtverschuldung}}{\text{Eigenkapital}}" />
        <div className="v2-cf1-fk__masse">
          <p>Verzinsliche Schulden 2018 <N>3,5 + 13,3 + 99,9 = 116,7</N> Mio. EUR</p>
          <div className="is-fk" aria-hidden="true"><i style={{ flexGrow: 3.5 }} /><i style={{ flexGrow: 13.3 }} /><i style={{ flexGrow: 99.9 }} /></div>
          <div className="is-ek" aria-hidden="true"><i style={w(22.2)} /></div>
          <p>EK-Buchwert 22,2: <N>116,7 / 22,2 =</N> <N className="is-res">5,3</N></p>
          <div className="is-mk" aria-hidden="true"><i style={w(50.4)} /></div>
          <p>EK-Marktwert 50,4: <N>116,7 / 50,4 =</N> <N className="is-res">2,3</N></p>
          <p>Buch-Verschuldungsgrad 2017: <N>(3,2 + 12,3 + 76,3) / 21,2 =</N> <N className="is-res">4,3</N></p>
        </div>
        <p>Das Beispiel zählt Schuldscheine, aktuelle Fälligkeiten langfristiger Kredite und langfristige Schulden zur Verschuldung. Es verwendet somit <strong>116,7 Mio. EUR</strong>, nicht sämtliche bilanziellen Verbindlichkeiten von 155,5 Mio. EUR. Buch- und Marktwerte von EK/FK sind als Bezugsbasis kenntlich zu machen.</p>
      </section>
    </Box>
  );
}

export function KgvWege() {
  return (
    <Box k="kgv">
      <div className="v2-cf1-kgv__weg"><span>ganzes Unternehmen</span><T d e="\frac{\text{Marktkapitalisierung}}{\text{Nettoergebnis}}=\frac{50{,}4}{2{,}0}" /></div>
      <div className="v2-cf1-kgv__res"><b>KGV</b><N>25,2</N><span>Global 2018</span></div>
      <div className="v2-cf1-kgv__weg"><span>eine Aktie</span><T d e="\frac{\text{Aktienkurs}}{\text{Gewinn je Aktie}}\approx\frac{14}{0{,}556}" /></div>
      <p>Beide Wege führen zur selben Kennzahl, weil Zähler und Nenner jeweils durch 3,6 Mio. Aktien geteilt werden. Die Folie verwendet das KGV zur Bewertung und zur Einordnung möglicher Über- oder Unterbewertung. Eine isolierte Kennzahl liefert dabei noch keinen eigenständigen Nachweis.</p>
    </Box>
  );
}

export function Renditen() {
  return (
    <Box k="roe">
      <section>
        <h4>Eigenkapitalrendite (Return on Equity, ROE)</h4>
        <T d e="ROE=\frac{\text{Nettoergebnis}}{\text{Buchwert des Eigenkapitals}}" />
        <p>Der ROE bewertet laut Folie die aus vergangenen Investitionen erwirtschaftete Rendite.</p>
        <div className="v2-cf1-roe__fehler">
          <p><s><N>2,9 / 22,2 = 9,0 %</N></s><small>Folie 40</small></p>
          <p><N>2,0 / 22,2 ≈ 9,0 %</N><small>mit GuV, Folie 17</small></p>
        </div>
        <p><strong>ROE-Rechenfehler.</strong> Folie 40 schreibt 2,9 / 22,2 = 9,0 %. Das ist rechnerisch inkonsistent. Die GuV auf Folie 17 und die Nettomarge auf Folie 30 nennen <strong>2,0 Mio. EUR</strong> Nettoergebnis; 2,0 / 22,2 ≈ 9,0 % passt dazu.</p>
      </section>
      <section>
        <h4>Gesamtkapitalrentabilität (ROA)</h4>
        <div className="v2-cf1-roe__zwei">
          <div><small>Folie 40</small><T d e="\frac{\text{Nettoergebnis}}{\text{Gesamtwert der Vermögensgegenstände}}" /></div>
          <div><small>Folie 44</small><T d e="\frac{\text{Nettoergebnis}+\text{Zinsaufwand}}{\text{Buchwert der Vermögenswerte}}" /></div>
        </div>
        <p><strong>Unterschiedliche ROA-Definitionen.</strong> Folie 44 rechnet den Zinsaufwand in den Zähler ein, Folie 40 nicht. Diese abweichende Definition bleibt in der folgenden Übersicht ausdrücklich gekennzeichnet.</p>
      </section>
    </Box>
  );
}

/* 7 · Quartilsbänder --------------------------------------------------------------------- */
const F = (z, n) => `\\frac{${z}}{${n}}`;
const X = (s) => `\\text{${s}}`;
const Q = [
  { t: 'Rentabilität', folie: 'Folie 41', u: ' %', lo: 0, hi: 70, r: [
    ['Bruttospanne', F(X('Bruttogewinn'), X('Umsatzerlöse')), 28, 43, 67, 17.8, '17,8'],
    ['Betriebsspanne', F(X('Betriebsergebnis'), X('Umsatzerlöse')), 6, 12, 22, 5.57, '5,57'],
    ['EBIT-Spanne', F('EBIT', X('Umsatzerlöse')), 5, 11, 18],
    ['Nettogewinnspanne', F(X('Nettogewinn'), X('Umsatzerlöse')), 2, 7, 15, 1.07, '1,07'],
  ] },
  { t: 'Liquidität', folie: 'Folie 41', u: '×', lo: 0, hi: 3, d: 1, r: [
    ['Current Ratio, im Original „Liquidität 1. Grades“', F(X('kurzfristige Vermögenswerte'), X('kurzfristige Schulden')), 1.2, 1.8, 2.9],
    ['Liquidität 2. Grades', F(X('Kasse + kurzfristige Anlagen + Debitoren'), X('kurzfristige Schulden')), 0.7, 1.2, 2.0],
    ['Barliquidität', F(X('Barmittel'), X('kurzfristige Schulden')), 0.1, 0.4, 0.9],
  ], hin: <p className="v2-cf1-err"><b>Abweichende Bezeichnung im Original</b>Die erste Liquiditätszeile von Folie 41 ist als <strong>Liquidität 1. Grades</strong> beschriftet, ihr Zähler umfasst aber kurzfristige Vermögenswerte. Auf Folie 21 entspricht diese weit gefasste Größe der <strong>Liquidität 3. Grades</strong>; dort bezeichnet der erste Grad die Barliquidität. Beim Vergleich den Bruch und nicht nur den Namen prüfen.</p> },
  { t: 'Betriebskapital', folie: 'Folie 42', u: ' Tage', lo: 0, hi: 100, r: [
    ['Debitorenlaufzeit', F(X('Debitoren'), X('durchschnittliche Tagesumsätze')), 33, 51, 68, 36, '36'],
    ['Kreditorenlaufzeit', F(X('Kreditoren'), X('durchschnittliche Tagesumsatzkosten')), 26, 43, 65],
    ['Bestandsdauer', F(X('Bestand'), X('durchschnittliche Tagesumsatzkosten')), 28, 59, 96],
  ] },
  { t: 'Zinsdeckung', folie: 'Folie 42', u: '×', lo: 0, hi: 18, d: 1, r: [
    ['EBIT-Zinsdeckung', F('EBIT', X('Zinsaufwand')), 2.5, 5.7, 12.8],
    ['EBITDA-Zinsdeckung', F('EBITDA', X('Zinsaufwand')), 4.7, 8.6, 17.1],
  ] },
  { t: 'Verschuldung', folie: 'Folie 43', u: ' %', lo: -5, hi: 130, r: [
    ['Verschuldungsgrad (Buchwert)', F(X('Gesamtschulden'), X('Buchwert EK')), 24, 62, 124],
    ['Verschuldungsgrad (Marktwert)', F(X('Gesamtschulden'), X('Marktwert EK')), 6, 21, 47],
    ['Gesamtverschuldung', F(X('Gesamtschulden'), X('gesamtes EK + gesamte Schulden')), 20, 40, 57],
    ['Schulden/Unternehmenswert', F(X('Nettoschulden'), X('Unternehmenswert')), -3, 10, 25],
  ] },
  { t: 'Multiplikatoren auf Buch- und Marktbasis', folie: 'Folie 43', u: '×', lo: 0, hi: 6.5, d: 1, r: [
    ['EK-Multiplikator (Buchwert)', F(X('gesamte Vermögenswerte'), X('Buchwert EK')), 1.8, 2.5, 4.3],
    ['EK-Multiplikator (Marktwert)', F(X('Unternehmenswert'), X('Marktwert EK')), 1.0, 1.1, 1.4],
    ['Markt/Buchwertverhältnis', F(X('Marktwert EK'), X('Buchwert EK')), 1.8, 3.1, 6.1, 2.27, '2,27'],
    ['Unternehmenswert/Umsatz', F(X('Unternehmenswert'), X('Umsatz')), 1.5, 2.7, 5.0],
  ] },
  { t: 'Ergebnismultiplikatoren', folie: 'Folien 43–44', u: '×', lo: 0, hi: 40, d: 1, r: [
    ['Kurs-Gewinn-Verhältnis', F(X('Aktienkurs'), X('Gewinn je Aktie')), 16.1, 23.7, 37.9, 25.2, '25,2'],
    ['Unternehmenswert/EBIT', F(X('Unternehmenswert'), 'EBIT'), 13.9, 18.3, 26.9],
    ['Unternehmenswert/EBITDA', F(X('Unternehmenswert'), 'EBITDA'), 9.9, 13.0, 18.3],
  ] },
  { t: 'Kapitalumschlag', folie: 'Folie 44', u: '×', lo: 0, hi: 1.1, d: 1, r: [
    ['Kapitalumschlag', F(X('Umsatzerlöse'), X('gesamte Vermögenswerte')), 0.3, 0.6, 1.0],
  ] },
  { t: 'Investitionsrenditen', folie: 'Folie 44', u: ' %', lo: -3, hi: 22, r: [
    ['Eigenkapitalrendite (ROE)', F(X('Nettoergebnis'), X('Buchwert EK')), 3, 10, 18, 9, '≈ 9,0'],
    ['Gesamtkapitalrendite (ROA), Definition Folie 44', F(X('Nettoergebnis + Zinsaufwand'), X('Buchwert Vermögenswerte')), -1, 3, 7],
    ['Rendite des eingesetzten Kapitals (ROIC)', F(`EBIT(1-${X('Steuersatz')})`, X('Buchwert EK + Nettoschulden')), 6, 12, 20],
  ] },
];
export function Quartile() {
  return (
    <Box k="q">
      <p className="v2-cf1-q__leg"><span><i className="is-band" />25-%- bis 75-%-Quartil</span><span><i className="is-med" />Median</span><span><i className="is-gl" />Global 2018, soweit in diesem Kapitel berechnet</span></p>
      {Q.map((g) => {
        const p = (v) => `${((v - g.lo) / (g.hi - g.lo)) * 100}%`;
        const z = (v) => `${v.toFixed(g.d ?? 0).replace('.', ',').replace('-', '−')}${g.u}`;
        return (
          <section key={g.t}>
            <h4>{g.t}<small>{g.folie}</small></h4>
            {g.r.map(([t, f, a, m, b, gl, glt]) => (
              <div className="v2-cf1-q__z" key={t}>
                <div><b>{t}</b><T e={f} /></div>
                <div>
                  <div className="v2-cf1-q__bahn" role="img" aria-label={`${t}: 25 Prozent ${z(a)}, Median ${z(m)}, 75 Prozent ${z(b)}${gl ? `; Global ${glt}${g.u}` : ''}`}>
                    <i className="is-band" style={{ left: p(a), right: `calc(100% - ${p(b)})` }} /><i className="is-med" style={{ left: p(m) }} />
                    {gl && <i className="is-gl" style={{ left: p(gl) }} />}
                  </div>
                  <p className="v2-cf1-q__w"><N>{z(a)}</N><N className="is-m">{z(m)}</N><N>{z(b)}</N>{gl ? <N className="is-g">◆ {glt}{g.u}</N> : <span />}</p>
                </div>
              </div>
            ))}
            {g.hin}
          </section>
        );
      })}
      <p className="drv">Jede Gruppe hat einen eigenen Maßstab; Bänder und Zahlen geben die gedruckten Tabellenwerte wieder. Die Global-Marken sind ein eigener Vergleich mit den Ergebnissen der vorigen Abschnitte.</p>
    </Box>
  );
}

/* 8 · Governance ----------------------------------------------------------------------------- */
export function Faelle() {
  return (
    <Box k="faelle">
      {[['USA', 'Enron und WorldCom', 'Sarbanes-Oxley Act (SOX), Dodd-Frank Act', 'Genannte regulatorische Reaktionen'], ['Deutschland / Europa', 'Steinhoff und Wirecard', 'Europäische Regulierungsbemühungen und „Bilanzpolizei“', 'Reaktion']].map(([o, f, r, l]) => (
        <div key={o}><h4>{o}</h4><p><small>Skriptbeispiele</small><b>{f}</b></p><i aria-hidden="true" /><p><small>{l}</small><b>{r}</b></p></div>
      ))}
    </Box>
  );
}

export function Kontrollluecke() {
  return (
    <Box k="gov">
      <div className="v2-cf1-gov__bild">
        <div className="is-eig"><b>Eigentum</b><span>Aktionäre und Fremdkapitalgeber stellen Kapital bereit</span></div>
        <svg role="img" viewBox="0 0 200 90" aria-label="Zwischen Geldgebern und Management liegt die Trennung von Eigentum und Kontrolle">
          <defs><Tip id="v2cf1-gov-a" /><Tip id="v2cf1-gov-b" /></defs>
          <path d="M8 28H192" stroke="var(--ink)" strokeWidth="1.5" markerEnd="url(#v2cf1-gov-a)" /><text x="100" y="20" textAnchor="middle" fontSize="12">Kapital</text>
          <path d="M192 62H8" stroke="var(--ink)" strokeWidth="1.5" strokeDasharray="5 4" markerEnd="url(#v2cf1-gov-b)" /><text x="100" y="80" textAnchor="middle" fontSize="12">angemessene Rendite?</text>
        </svg>
        <div className="is-kon"><b>Kontrolle</b><span>Ein externes Management führt in der Regel die Geschäfte</span></div>
      </div>
      <p className="v2-cf1-gov__frage">In börsennotierten Unternehmen führt in der Regel ein <strong>externes Management</strong> die Geschäfte. Die zentrale Frage ist, wie dessen Handeln an den Interessen von Aktionären und Fremdkapitalgebern ausgerichtet wird.</p>
      <div className="v2-cf1-gov__bruch">
        <section><h4>Moral Hazard</h4><ul className="dots"><li>Unzureichende Anstrengungen.</li><li>Extravagante Investitionen; das Skript nennt Baywa als Beispiel.</li><li>Persönliche Vergünstigungen wie Privatjet oder Einladungen.</li></ul></section>
        <section><h4>Dysfunktionale Corporate Governance</h4><ul className="dots"><li>Intransparenz.</li><li>Problematische Vergütungssysteme des Managements.</li><li>Transaktionen in eigenen Aktien.</li><li>Bilanzmanipulation.</li></ul></section>
      </div>
      <div className="v2-cf1-gov__def">
        <h4>Corporate Governance</h4>
        <p>Art und Weise, wie die Geldgeber eines Unternehmens sicherstellen, dass sie eine <strong>angemessene Rendite für ihre Investition</strong> erhalten.</p>
        <span className="src">Definition nach Shleifer und Vishny (1997), wie auf Folie 47 wiedergegeben.</span>
      </div>
    </Box>
  );
}

export function Kodex() {
  return (
    <Box k="kodex">
      <h4>Deutscher Corporate Governance Kodex</h4>
      <blockquote>„Standards guter und verantwortungsvoller Unternehmensführung“</blockquote>
      <dl>
        <div><dt>Inhalt</dt><dd>Gesetzliche Vorschriften zur Leitung und Überwachung deutscher börsennotierter Gesellschaften sowie national und international anerkannte Standards guter Unternehmensführung.</dd></div>
        <div><dt>Pflege</dt><dd>Laut Skript jährliche Überprüfung und Aktualisierung durch die Deutsche Corporate Governance Kommission.</dd></div>
        <div><dt>Adresse im Original</dt><dd><a href="https://www.dcgk.de/de/">Deutscher Corporate Governance Kodex</a></dd></div>
      </dl>
    </Box>
  );
}
