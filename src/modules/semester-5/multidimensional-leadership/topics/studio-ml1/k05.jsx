import { Fig } from './kit.jsx';
import './k02.css';
import './k04.css';
import './k05.css';

const INK = 'var(--mlx-ink)';
const TXT = 'var(--color-text-primary)';
const soft = p => `color-mix(in srgb, var(--color-module-purple) ${p}%, var(--learning-sheet-bg))`;
const teal = p => `color-mix(in srgb, var(--color-module-teal) ${p}%, var(--learning-sheet-bg))`;
const de = v => v.toLocaleString('de-DE');
const Lines = ({ x, y, l, size = 12, gap = 15, w = 400, a = 'middle' }) => l.map((t, i) => <text key={t} x={x} y={y + i * gap} textAnchor={a} fontSize={size} fontWeight={w}>{t}</text>);

/* Einstieg über die Frage, nicht über das Kürzel */
export function SiebenFragen() {
  const g = [
    ['Gesamtergebnis', [
      ['Wie hoch ist das für die Eigenkapitalgeber erwirtschaftete Ergebnis?', 'Jahresüberschuss', 'absolut'],
      ['Wie viel Erfolg je Euro Umsatz?', 'ROS', 'relativ · Umsatzbezug'],
      ['Wie erfolgreich mit dem zur Verfügung gestellten Eigenkapital?', 'ROE', 'relativ · EK-Bezug'],
      ['Wie erfolgreich mit dem insgesamt investierten Kapital?', 'ROA', 'relativ · GK-Bezug']]],
    ['Ergebnis der operativen Geschäftstätigkeit', [
      ['Wie hoch ist das Ergebnis aus der operativen Tätigkeit?', 'EBIT', 'absolut'],
      ['Wie hoch ist das operative Ergebnis vor Investitionsaufwand? (Quellwortlaut)', 'EBITDA', 'absolut'],
      ['Wie erfolgreich mit dem gebundenen bzw. operativ eingesetzten Kapital?', 'ROCE', 'relativ']]],
  ];
  return (
    <Fig title="Sieben Fragen, sieben traditionelle Finanzkennzahlen · Abb. 7-3" source="PDF-Seite 3 · S. 183 · Hierarchie und sieben Fragen der Quelle">
      <div className="v2-ml1-frag">
        {g.map(([t, r]) => <div key={t}><p>{t}</p><dl>{r.map(([q, k, a]) => <div key={k}><dt>{q}</dt><dd><b>{k}</b>{a}</dd></div>)}</dl></div>)}
      </div>
    </Fig>
  );
}

export function Anspruchskette() {
  return (
    <Fig title="Woher der Renditeanspruch kommt" source="Weber/Schäffer 2016 · S. 184–185 · CAPM speist den Eigenkapitalkostensatz im WACC">
      <div className="v2-ml1-wacc">
        <div className="v2-ml1-wacc__e">
          <p><small>Risikoloser Zins</small>Als praktische Annäherung nennt die Quelle langfristige staatliche Schuldverschreibungen.</p>
          <i>+</i>
          <p><small>Beta · systematisches Risiko</small>Beta gewichtet die Marktrisikoprämie. Nicht börsennotierte Unternehmen können den Beta-Faktor eines vergleichbaren Unternehmens heranziehen.</p>
          <i>×</i>
          <p><small>Marktrisikoprämie</small>Differenz aus erwarteter Rendite des Marktportfolios, meist eines repräsentativen Aktienindex, und risikoloser Rendite.</p>
        </div>
        <div className="v2-ml1-wacc__k"><p>↓ Eigenkapitalkostensatz<b>EK</b><small>Gewicht EK / (EK + FK)</small></p><p>Fremdkapitalkostensatz ↓<b>FK</b><small>Gewicht FK / (EK + FK)</small></p></div>
        <p className="v2-ml1-wacc__s">WACC<small>gewichteter Anspruch beider Kapitalgeber</small></p>
      </div>
    </Fig>
  );
}

/* Jede Größe steckt in der vorherigen */
export function Zahlungsschachtel() {
  return (
    <Fig title="Drei Cashflows, drei Anspruchsgruppen" source="Weber/Schäffer 2016 · S. 185–186">
      <div className="v2-ml1-schach">
        <p><b>Betrieblicher Cashflow</b>Aus gewöhnlicher Geschäftstätigkeit stammende Mittel für Zahlungen an Dritte (Steuern/Fremdkapitalgeber), Erweiterungsinvestitionen und Ausschüttungen.</p>
        <div><p><b>Free-Cashflow · Entity-Ansatz</b>Der Teil, mit dem Zahlungsansprüche von Eigen- und Fremdkapitalgebern befriedigt werden können. Bewertung zunächst für sämtliche Kapitalgeber; anschließend Fremdkapitalwert abziehen.</p>
          <div><p><b>Netto-Cashflow · Equity-Ansatz</b>Nach Abzug der Ansprüche der Fremdkapitalgeber (Zinszahlungen) verbleibende Mittel für Eigentümer. Originärer Ansatz für den Shareholder Value; methodisch mit der deutschen Ertragswertmethode verwandt.</p></div>
        </div>
      </div>
    </Fig>
  );
}

export function DcfStrahl() {
  const j = [[128, '1'], [180, '2'], [232, 'n']];
  return (
    <Fig className="v2-ml1-svgm" title="Unternehmenswertberechnung nach DCF · Abb. 7-4" source="PDF-Seite 7 · S. 187 · nach Knorren 1998, S. 44">
      <svg viewBox="0 0 360 390" role="img" aria-label="Free-Cashflows der Jahre 1 bis n werden mit Kapitalkosten auf den Betrachtungszeitpunkt abgezinst und ergeben den Wert der Planungsperiode. Der typische Free-Cashflow wird perpetuiert und erneut abgezinst zum Wert der Restperiode. Beide ergeben den Gesamtkapitalwert; abzüglich Fremdkapitalwert folgt der Eigenkapitalwert.">
        <rect x="0" y="0" width="112" height="390" fill={soft(8)} />
        <Lines x={56} y={24} l={['Betrachtungs-', 'zeitpunkt']} w={650} />
        <text x="190" y="16" textAnchor="middle" fontSize="12" className="v2-ml1-mut">Planungsperiode</text><text x="324" y="16" textAnchor="middle" fontSize="12" className="v2-ml1-mut">Restperiode</text>
        <path d="M284 6V214" stroke="var(--color-text-muted)" strokeDasharray="4 4" />
        <g fill="none" stroke={INK} strokeWidth="1.5">
          <path d="M150 66V98H112M202 66V110H112M254 66V122H112M119 93 112 98 119 103M119 105 112 110 119 115M119 117 112 122 119 127" />
          <path d="M323 66V146M318 139 323 147 328 139M290 187H112M119 182 112 187 119 192" />
        </g>
        {j.map(([x, n]) => <g key={n}><rect x={x} y="26" width="44" height="40" fill={soft(26)} /><Lines x={x + 22} y={43} l={['FCF', n === 'n' ? 'Jahr n' : `Jahr ${n}`]} w={600} /></g>)}
        <text x="228" y="50" textAnchor="middle" fontSize="13">…</text>
        <rect x="292" y="26" width="64" height="40" fill={teal(28)} /><Lines x={324} y={43} l={['Typischer', 'FCF']} w={600} />
        <text x="270" y="138" textAnchor="end" fontSize="12" className="v2-ml1-mut">Abzinsung mit Kapitalkosten</text>
        <rect x="290" y="148" width="68" height="78" fill={teal(18)} /><Lines x={324} y={165} l={['Ewige', 'Rente /', 'Konvergenz-', 'verfahren']} size={11.5} />
        <text x="284" y="206" textAnchor="end" fontSize="12" className="v2-ml1-mut">erneute Abzinsung</text>
        <rect x="6" y="84" width="104" height="50" fill={soft(26)} /><Lines x={58} y={105} l={['Wert der', 'Planungsperiode']} w={600} />
        <text x="56" y="152" textAnchor="middle" fontSize="16" fontWeight="700">+</text>
        <rect x="6" y="162" width="104" height="50" fill={teal(28)} /><Lines x={58} y={183} l={['Wert der', 'Restperiode']} w={600} />
        <path d="M6 232H350" stroke={TXT} strokeWidth="1.5" />
        <text x="10" y="258" fontSize="15" fontWeight="650">= Gesamtkapitalwert</text>
        <text x="10" y="290" fontSize="15">− Fremdkapitalwert</text>
        <path d="M6 306H350" stroke={TXT} />
        <text x="10" y="342" fontSize="21" fontWeight="700">= Eigenkapitalwert</text>
        <text x="10" y="368" fontSize="12" className="v2-ml1-mut">Perpetuierung vor der erneuten Abzinsung</text>
      </svg>
    </Fig>
  );
}

export function SpreadFlaeche() {
  return (
    <Fig className="v2-ml1-svgm" title="EVA als Fläche: Spread mal Kapital" source="Eigene symbolische Darstellung der Spread-Umformung (S. 188); nicht maßstäblich, gezeichnet für einen positiven Spread">
      <svg viewBox="0 0 360 250" role="img" aria-label="Rechteck mit Breite investiertes Kapital und Höhe NOPAT-Rendite. Der untere Teil bis WACC sind Kapitalkosten, der obere Streifen ist EVA.">
        <rect x="76" y="20" width="270" height="70" fill={INK} /><rect x="76" y="90" width="270" height="112" fill={soft(18)} />
        <text x="211" y="52" textAnchor="middle" fontSize="20" fontWeight="700" style={{ fill: 'var(--learning-sheet-bg)' }}>EVA</text><text x="211" y="73" textAnchor="middle" fontSize="13" style={{ fill: 'var(--learning-sheet-bg)' }}>Spread · IK</text>
        <Lines x={211} y={142} l={['Kapitalkosten', 'WACC · IK']} size={14} gap={20} w={600} />
        <text x="70" y="25" textAnchor="end" fontSize="13" fontWeight="650">NOPAT/IK</text><text x="70" y="94" textAnchor="end" fontSize="13" fontWeight="650">WACC</text><text x="70" y="206" textAnchor="end" fontSize="13">0</text>
        <path d="M76 214H346M76 209V219M346 209V219" stroke={TXT} /><text x="211" y="236" textAnchor="middle" fontSize="13">Investiertes Kapital (IK)</text>
      </svg>
    </Fig>
  );
}

/* Ansparplan: gleiche Rate, wachsender Topf */
export function Ersatzruecklage() {
  const rate = (0.17 * 900) / (1.17 ** 10 - 1);
  const v = Array.from({ length: 10 }, (_, i) => (rate * (1.17 ** (i + 1) - 1)) / 0.17);
  return (
    <Fig className="v2-ml1-svgm" title="Die Rücklage wächst durch Verzinsung auf 900 TEUR" source="Eigene Herleitung aus den gedruckten Parametern (900 TEUR, 10 Jahre, 17 %); Jahresstände auf volle TEUR gerundet, keine Quellenwerte">
      <svg viewBox="0 0 360 230" role="img" aria-label={`Stand der Rücklage am Jahresende: ${v.map(x => Math.round(x)).join(', ')} TEUR.`}>
        {v.map((x, i) => {
          const own = rate * (i + 1) * 0.19; const h = x * 0.19;
          return <g key={i}><rect x={6 + i * 35} y={200 - h} width="28" height={h} fill={soft(28)} /><rect x={6 + i * 35} y={200 - own} width="28" height={own} fill={INK} /><text x={20 + i * 35} y={194 - h} textAnchor="middle" fontSize="12" fontWeight="650">{Math.round(x)}</text><text x={20 + i * 35} y="216" textAnchor="middle" fontSize="12" className="v2-ml1-mut">{i + 1}</text></g>;
        })}
        <path d="M2 200H358" stroke={TXT} strokeWidth="1.5" /><text x="6" y="18" fontSize="12" className="v2-ml1-mut">TEUR am Ende des Jahres</text>
      </svg>
      <p className="v2-ml1-src">Dunkel: eingezahlte Raten. Hell: Verzinsung.</p>
    </Fig>
  );
}

export function RenditeGegenBetrag() {
  return (
    <Fig className="v2-ml1-svgm" title="Breite Kapitaleinsatz, Höhe CFROI, Fläche Gewinngröße" source="Weber/Schäffer 2016 · S. 190 · gedruckte Werte, Flächen maßstäblich zueinander">
      <svg viewBox="0 0 360 230" role="img" aria-label="Alternative A: 15 Prozent auf 10.000 Euro ergeben 1.500 Euro. Alternative B: 11 Prozent auf 30.000 Euro ergeben 3.300 Euro.">
        <rect x="6" y="38" width="76" height="150" fill={soft(30)} /><rect x="122" y="78" width="228" height="110" fill={teal(30)} />
        <text x="44" y="28" textAnchor="middle" fontSize="15" fontWeight="700">A · 15 %</text><text x="236" y="68" textAnchor="middle" fontSize="15" fontWeight="700">B · 11 %</text>
        <text x="44" y="118" textAnchor="middle" fontSize="16" fontWeight="700">1.500 €</text><text x="236" y="140" textAnchor="middle" fontSize="24" fontWeight="700">3.300 €</text>
        <path d="M2 188H354" stroke={TXT} strokeWidth="1.5" /><text x="44" y="208" textAnchor="middle" fontSize="13">10.000 €</text><text x="236" y="208" textAnchor="middle" fontSize="13">30.000 €</text>
      </svg>
    </Fig>
  );
}

export function CvaSchema() {
  return (
    <Fig className="v2-ml1-svgm" title="Ermittlung des CVA · Lufthansa Abb. 1" source="PDF-Seite 11 · S. 191 · unskaliertes Schema wie in der Quelle, keine Geldbeträge gedruckt">
      <svg viewBox="0 0 360 220" role="img" aria-label="Wasserfall: Ist-Cashflow minus Mindest-Cashflow ergibt CVA als oberen Rest.">
        <rect x="10" y="36" width="96" height="156" fill={soft(14)} stroke="var(--color-text-muted)" /><rect x="132" y="36" width="96" height="48" fill={INK} /><rect x="254" y="84" width="96" height="108" fill={soft(14)} stroke="var(--color-text-muted)" />
        <path d="M106 36H132M228 84H254" stroke="var(--color-text-muted)" strokeDasharray="4 3" /><path d="M2 192H358" stroke={TXT} strokeWidth="1.5" />
        <text x="58" y="26" textAnchor="middle" fontSize="13" fontWeight="650">Ist-Cashflow</text><text x="180" y="26" textAnchor="middle" fontSize="13" fontWeight="650">CVA</text><text x="302" y="72" textAnchor="middle" fontSize="12.5" fontWeight="650">Mindest-Cashflow</text>
      </svg>
    </Fig>
  );
}

export function EkKostenTreppe() {
  const b = [[0, 3.2, '3,2 %', ['Risikoloser', 'Zins']], [3.2, 8.3, '5,1 %', ['Markt-', 'risiko-', 'prämie']], [0, 8.3, '8,3 %', ['Durchschn.', 'erwartete', 'Verzinsung']], [8.3, 8.8, '0,5 %', ['Lufthansa-', 'spezif.', 'Risiko']], [0, 8.8, '8,8 %', ['Lufthansa-', 'EK-Kosten']]];
  return (
    <Fig className="v2-ml1-svgm" title="Ermittlung der Eigenkapitalkosten · Lufthansa Abb. 2" source="PDF-Seite 13 · S. 193 · alle fünf gedruckten Werte in Originalreihenfolge; Stufen ergeben sich aus den gedruckten Summanden. Die 0,5 % sind als Prozentpunkte zu lesen">
      <svg viewBox="0 0 360 280" role="img" aria-label="Risikoloser Zins 3,2 Prozent plus Marktrisikoprämie 5,1 ergibt durchschnittlich erwartete Verzinsung 8,3; plus Lufthansa-spezifisches Risiko 0,5 ergibt Lufthansa-Eigenkapitalkosten 8,8 Prozent.">
        {b.map(([a, z, d, l], i) => {
          const y = 222 - z * 22; const sum = i === 2 || i === 4;
          return <g key={d}><rect x={6 + i * 71} y={y} width="62" height={(z - a) * 22} fill={sum ? INK : soft(30)} /><text x={37 + i * 71} y={y - 7} textAnchor="middle" fontSize="14" fontWeight="700">{d}</text>{i < 4 && <path d={`M${68 + i * 71} ${y}H${77 + i * 71}`} stroke={TXT} />}<Lines x={37 + i * 71} y={240} l={l} size={11.5} gap={14} /></g>;
        })}
        <path d="M2 222H358" stroke={TXT} strokeWidth="1.5" />
      </svg>
    </Fig>
  );
}

export function Wertpapierlinie() {
  const X = b => 46 + b * 230; const Y = k => 262 - k * 24;
  const p = [[1, 8.3, '1,0', '8,3 %', 'Technik / IT'], [1.1, 8.8, '1,1', '8,8 %', 'Airlines / Catering'], [1.2, 9.3, '1,2', '9,3 %', 'Cargo']];
  return (
    <Fig title="Geschäftsfeldspezifische Kapitalkosten · Lufthansa Abb. 3" source="PDF-Seite 14 · S. 194 · gedruckte Beta-/Kostensätze; die Linie verbindet die Druckwerte, keine geschätzten Zwischenwerte">
      <div className="v2-ml1-wpl">
        <svg viewBox="0 0 360 304" role="img" aria-label="Wertpapierlinie von 3,2 Prozent bei Beta 0 über 8,3 Prozent bei 1,0 und 8,8 Prozent bei 1,1 bis 9,3 Prozent bei 1,2.">
          {p.map(([b, k]) => <path key={b} d={`M46 ${Y(k)}H${X(b)}V262`} fill="none" stroke="var(--color-text-muted)" strokeDasharray="3 4" />)}
          <path d="M46 10V262H352" fill="none" stroke={TXT} strokeWidth="1.5" /><path d={`M46 ${Y(3.2)}L${X(1.2)} ${Y(9.3)}`} stroke={INK} strokeWidth="2.5" />
          {p.map(([b, k, , , n], i) => <g key={n}><circle cx={X(b)} cy={Y(k)} r="9" fill={INK} /><text x={X(b)} y={Y(k) + 4} textAnchor="middle" fontSize="12" fontWeight="700" style={{ fill: 'var(--learning-sheet-bg)' }}>{i + 1}</text></g>)}
          {[['9,3', 41], ['8,8', 55], ['8,3', 69], ['3,2', Y(3.2) + 4]].map(([t, y]) => <text key={t} x="40" y={y} textAnchor="end" fontSize="12">{t}</text>)}
          {p.map(([b, , t]) => <text key={t} x={X(b)} y="278" textAnchor="middle" fontSize="12">{t}</text>)}
          <text x="352" y="298" textAnchor="end" fontSize="12" className="v2-ml1-mut">Risiko (Beta-Faktor)</text><text x="52" y="18" fontSize="12" className="v2-ml1-mut">Kapitalkosten in %</text><text x="150" y="166" fontSize="13" fontWeight="650">Wertpapierlinie</text>
        </svg>
        <ol>{p.map(([, , b, k, n]) => <li key={n}><b>{n}</b><span>Beta {b}</span><strong>{k}</strong></li>)}</ol>
      </div>
    </Fig>
  );
}

export function Mindestsaeule() {
  return (
    <Fig className="v2-ml1-svgm" title="Ermittlung des Mindest-EBITDAplus · Lufthansa Abb. 4" source="PDF-Seite 15 · S. 195 · gleiche Komponenten und Klammerbezüge wie in der Quelle; Flächen und Höhen sind keine gedruckten Vermögensbeträge">
      <svg viewBox="0 0 360 440" role="img" aria-label="Abschreibbares Vermögen, nicht abschreibbares Vermögen und Finanzanlagen abzüglich zinslosen Fremdkapitals bilden die verzinsende Kapitalbasis, multipliziert mit WACC plus T. Das abschreibbare Vermögen ist die wiederzugewinnende Kapitalbasis, multipliziert mit KWF. Beides addiert ergibt Mindest-EBITDAplus.">
        <rect x="116" y="8" width="124" height="136" fill={soft(32)} /><rect x="116" y="146" width="124" height="66" fill={teal(26)} /><rect x="116" y="214" width="124" height="46" fill={soft(16)} />
        <rect x="116.5" y="270.5" width="123" height="44" fill="none" stroke="var(--color-warning)" strokeDasharray="5 4" strokeWidth="1.5" />
        <Lines x={178} y={72} l={['Abschreibbares', 'Vermögen']} size={13} w={650} /><Lines x={178} y={175} l={['Nicht abschreib-', 'bares Vermögen']} size={13} w={650} /><text x="178" y="242" textAnchor="middle" fontSize="13" fontWeight="650">Finanzanlagen</text><Lines x={178} y={289} l={['./. zinsloses', 'Fremdkapital']} size={13} w={650} />
        <path d="M110 8H102V144H110M246 8H254V314H246" fill="none" stroke={TXT} strokeWidth="1.5" />
        <Lines x={96} y={48} l={['wieder-', 'zugewinnende', 'Kapitalbasis']} a="end" /><Lines x={96} y={104} l={['× KWF']} a="end" size={15} w={700} />
        <Lines x={261} y={136} l={['verzinsende', 'Kapitalbasis']} a="start" /><Lines x={261} y={178} l={['× (WACC + T)']} a="start" size={14} w={700} />
        <path d="M50 116V348M306 188V348M44 340 50 349 56 340M300 340 306 349 312 340" fill="none" stroke={INK} strokeWidth="2.5" />
        <rect x="2" y="352" width="356" height="82" fill={INK} /><g style={{ '--color-text-primary': 'var(--learning-sheet-bg)' }}><Lines x={180} y={378} l={['Mindest-EBITDAplus =']} size={16} w={700} /><Lines x={180} y={400} l={['Kapitalbasis × (WACC + T)', '+ Kapitalwiedergewinnung']} size={14} gap={20} w={600} /></g>
      </svg>
      <p className="v2-ml1-src">KWF: Kapitalwiedergewinnungsfaktor. T: Steuerzuschlag, gedruckt {de(0.6)} %.</p>
    </Fig>
  );
}
