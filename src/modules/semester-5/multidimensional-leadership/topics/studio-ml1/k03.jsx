import { Fig, Tree } from './kit.jsx';
import './k03.css';

const S = ({ x, y, w, h, l, r = 4, strong, round }) => (
  <g>
    <rect x={x} y={y} width={w} height={h} rx={round ? h / 2 : r} fill={strong ? 'var(--mlx-tint-strong)' : 'var(--learning-sheet-bg)'} stroke={strong ? 'var(--mlx-ink)' : 'var(--color-text-muted)'} strokeWidth="1.3" />
    {l.map((t, i) => <text key={t} x={x + w / 2} y={y + h / 2 + 4.5 + (i - (l.length - 1) / 2) * 14.5} textAnchor="middle" fontSize="12" fontWeight={i === 0 ? 650 : 400}>{t}</text>)}
  </g>
);

export function Zielkasten() {
  const r = [
    ['Zielsetzungsinstanz', ['Individuelle Ziele', 'Institutionelle Ziele']], ['Zielinhalt', ['Mengengrößen: Sachziele', 'Geldgrößen: Formalziele']], ['Zielausmaß', ['Begrenzte Ziele', 'Unbegrenzte Ziele']],
    ['Zeitbezug', ['Kurzfristige Ziele', 'Langfristige Ziele']], ['Zielbeziehungen', ['Komplementäre Ziele', 'Konkurrierende Ziele', 'Indifferente Ziele']], ['Rangordnung', ['Oberziele', 'Zwischenziele', 'Unterziele']],
  ];
  return (
    <Fig title="Ein Ziel sechsfach bestimmen: je Merkmal eine Ausprägung · Zielfacetten I · S 33">
      <dl className="v2-ml1-morph">{r.map(([m, a], i) => <div key={m}><dt><i>{i + 1}</i>{m}</dt>{a.map(x => <dd key={x}>{x}</dd>)}</div>)}</dl>
    </Fig>
  );
}

export function Sichtenschnitt() {
  return (
    <Fig title="Vom Prinzip hinab zur Handlung · Zielfacetten II · S 34" source="PDF-Seite 35 · S 34 · Horvath 2015, S. 52, nach Dellmann/Pedell 1994, S. 2">
      <div className="v2-ml1-schnitt">
        <div><span>Allgemeines Rationalprinzip</span><div><p>Wirtschaftlichkeit</p>Mehrdimensionales Kriterium für zielgerichtete Beurteilung von Dispositionen und Prozessen</div></div>
        <div><span>Finanzwirtschaftliche Sicht</span><div><p>Finanzwirtschaftliche Mehrperiodenbetrachtung</p>Kapitalwert: Diskontierte Einzahlungen − diskontierte Auszahlungen</div></div>
        <div><span>Güterwirtschaftliche Sicht</span><div><p>Güterwirtschaftliche Einperiodenbetrachtung</p>Ergebnis: Ertrag − Aufwand<br />Leistungen − Kosten</div></div>
        <div><span>Handlungsebene</span><div className="v2-ml1-schnitt__2"><div><p>Produktivität</p>Mengenmäßige Messung von Output und Input</div><div><p>Preise</p>Absatzpreise<br />Beschaffungspreise</div></div></div>
      </div>
    </Fig>
  );
}

export function Zielstraenge() {
  return (
    <Fig title="Zieldimensionen: von Leistungszielen zu Sach- und Formalzielen" source="PDF-Seite 36 · S 35 · Horvath 2015, S. 53, nach Berthel 1995, S. 1075">
      <div className="v2-ml1-strang">
        <p className="v2-ml1-strang__z">Zielkonzeption</p>
        <p className="v2-ml1-strang__s">Sachziele</p><p className="v2-ml1-strang__f">Formalziele</p>
        <div className="v2-ml1-strang__1"><Tree node={{ t: 'Produktziele', kids: [{ t: 'Absatz', s: '↑ aus der Produktion' }, { t: 'Produktion', s: '↑ aus der Beschaffung' }, { t: 'Beschaffung', s: '↑ aus den Leistungszielen' }] }} /></div>
        <div className="v2-ml1-strang__2"><Tree node={{ t: 'Erfolgsziele', kids: [{ t: 'Kapital-Rentabilität', s: 'Gewinn / Kapital', kids: [
          { op: '×', t: 'Kapitalumsatz', s: 'Umsatz / Kapital', kids: [{ t: 'Umsatz' }, { op: '+', t: 'Anlagevermögen' }, { op: '+', t: 'Umlaufvermögen' }] },
          { op: '×', t: 'Umsatzgewinn', s: 'Gewinn / Umsatz', kids: [{ t: 'Umsatz' }, { op: '+', t: 'Erlös' }, { op: '−', t: 'Aufwand' }] },
        ] }] }} /></div>
        <div className="v2-ml1-strang__3"><Tree node={{ t: 'Liquiditätsziele', kids: [{ t: 'Kapital-Liquidität', s: 'Liquidität / Kapital', kids: [
          { op: '×', t: 'Einnahmen-Liquidität', s: 'Liquidität / Einnahmen', kids: [{ op: '+', t: 'Zahlungsmittelbestand' }, { op: '+', t: 'Einnahmen' }, { op: '−', t: 'Ausgaben' }, { op: '−', t: 'Schulden' }] },
          { op: '×', t: 'Finanz. Kapitalumschlag', s: 'Einnahmen / Kapital', kids: [{ t: 'Einnahmen' }, { op: '+', t: 'Anlagevermögen' }, { op: '+', t: 'Umlaufvermögen' }] },
        ] }] }} /></div>
        <p className="v2-ml1-strang__l"><span>Ökologische Ziele als Nebenbedingung →</span><b>Leistungsziele</b><span>← Soziale Ziele als Nebenbedingung</span></p>
      </div>
    </Fig>
  );
}

export function Unternehmenssystem() {
  return (
    <Fig title="Koordinationsbasiertes Controlling im Unternehmenssystem" source="PDF-Seite 37 · S 36 · Horvath 2015, S. 57">
      <div className="v2-ml1-usys">
        <p className="v2-ml1-usys__x"><b>Unternehmensinterne und externe Einflussfaktoren</b><span>wirken auf Unternehmensziele, Führungsziel und Controllingziel →</span></p>
        <div className="v2-ml1-usys__u">
          <p className="v2-ml1-usys__k">Unternehmen</p>
          <p className="v2-ml1-usys__ziel"><b>Unternehmensziele</b></p>
          <p className="v2-ml1-usys__pf"><span>↓</span><small>↓ ↑ Informationen zwischen Unternehmenszielen und Informationsversorgungssystem</small></p>
          <div className="v2-ml1-usys__f">
            <p className="v2-ml1-usys__k">Führungssystem</p>
            <p className="v2-ml1-usys__ziel"><b>Führungsziel</b>Spezifikation und Umsetzung der Unternehmensziele</p>
            <p className="v2-ml1-usys__pf"><span>↓</span></p>
            <p className="v2-ml1-usys__ziel"><b>Controllingziel</b>Sicherung und Erhaltung der Koordinations-, Reaktions- und Adaptionsfähigkeit der Führung</p>
            <p className="v2-ml1-usys__pf"><span>↓</span></p>
            <div className="v2-ml1-usys__c">
              <p>Planungs- und Kontrollsystem</p>
              <div><b>Controllingsystem</b><span>Zielorientierte Koordination</span><span>systembildend + systemkoppelnd</span><i>⇠ ⇢</i><small>gestrichelt in der Quelle: Verbindung beider Systeme durch das Controlling</small></div>
              <p>Informations&shy;versorgungs&shy;system</p>
            </div>
          </div>
          <p className="v2-ml1-usys__fl"><span>↓ aus Planung und Kontrolle</span><b>Informationen</b><span>↑ in die Informationsversorgung</span></p>
          <div className="v2-ml1-wk">
            <span className="v2-ml1-wk__l">Unterstützende Aktivitäten</span>
            {['Unternehmensinfrastruktur', 'Personalmanagement', 'Technologie- und Verfahrensmanagement', 'Beschaffung'].map(x => <span key={x} className="v2-ml1-wk__r">{x}</span>)}
            {['Unternehmensinterne Logistik', 'Produktion', 'Unternehmensexterne Logistik', 'Marketing', 'Service'].map(x => <span key={x} className="v2-ml1-wk__b"><span>{x}</span></span>)}
            <span className="v2-ml1-wk__g"><span>Gewinnspanne</span></span>
            <span className="v2-ml1-wk__l">↔ Basisaktivitäten</span>
          </div>
        </div>
      </div>
    </Fig>
  );
}

export function AllgemeineKreise() {
  return (
    <div className="v2-ml1-kreise">
      <Fig title="Entscheidungen, Realisierung und Rückkopplung · S 37" source="PDF-Seite 38 · S 37 · in Anlehnung an dasWirtschaftslexikon.com, 18.08.2016">
        <svg viewBox="0 0 360 430" role="img" aria-label="Verbindungen: Entscheiden mit Planen, Realisieren und Zielsetzung; Zielsetzung mit Planen und Realisieren; Planen mit Steuern; Realisieren und Steuern mit Kontrolle; Steuern und Kontrolle mit dem zweiten Entscheiden; Störfaktoren mit Realisieren und Entscheiden; Unternehmen mit Kontrolle und Entscheiden.">
          <g fill="none" stroke="var(--color-text-muted)" strokeWidth="1.4">
            <path d="M125 26 50 118M178 26V80M178 26 232 118M130 92 75 118M205 92 232 118M50 135V255M50 270H190M232 135V255M50 285 120 355M232 285 150 355" />
            <path d="M290 178 255 150M335 205V408H135V384M300 340 250 284M262 368H185" stroke="var(--color-warning)" strokeDasharray="5 4" />
          </g>
          <S x={120} y={10} w={116} h={32} l={['Entscheiden']} strong round />
          <S x={125} y={72} w={106} h={32} l={['Zielsetzung']} strong />
          <S x={6} y={118} w={96} h={34} l={['Planen']} /><S x={184} y={118} w={96} h={34} l={['Realisieren']} />
          <S x={6} y={253} w={96} h={34} l={['Steuern']} /><S x={184} y={253} w={96} h={34} l={['Kontrolle']} />
          <S x={78} y={352} w={116} h={34} l={['Entscheiden']} strong round />
          <S x={276} y={168} w={80} h={48} l={['Störfaktoren', 'Umwelt/Umfeld']} /><S x={246} y={340} w={86} h={40} l={['Unternehmen']} />
          <text x="142" y="194" textAnchor="middle" fontSize="13" fontWeight="650">Informieren</text><text x="142" y="216" textAnchor="middle" fontSize="13" fontWeight="650">Analysieren</text>
        </svg>
        <p className="v2-ml1-src">Informieren und Analysieren sind Teil des Kreises, tragen in der vorliegenden Rekonstruktion aber keine eigene Verbindungslinie.</p>
      </Fig>
      <Fig title="Information im Zentrum von Planung, Kontrolle und Steuerung · S 38" source="PDF-Seite 39 · S 38 · in Anlehnung an dasWirtschaftslexikon.com, 18.08.2016">
        <svg viewBox="0 0 360 196" role="img" aria-label="Planung führt zur Kontrolle und zur Steuerung, Kontrolle führt zur Steuerung. Steuerung und Information sind wechselseitig verbunden.">
          <g fill="none" stroke="var(--mlx-ink)" strokeWidth="1.6">
            <path d="M105 86H122M116 81 123 86 116 91M233 86H250M244 81 251 86 244 91" />
            <path d="M54 60C80 8 280 8 306 58M299 51 306 59 311 49" /><path d="M306 114V190M301 121 306 113 311 121M301 184 306 192 311 184" />
          </g>
          {['Planung', 'Kontrolle', 'Steuerung'].map((t, i) => <S key={t} x={4 + i * 128} y={60} w={100} h={52} l={[t, 'Analyse']} />)}
        </svg>
        <div className="v2-ml1-info"><p>Information</p><span>Bestände / Personal / Investitionen / Finanzen<br />Ergebnis / Kosten / Umsatz</span><span>Mengen, Werte, Maßnahmen, Termine</span></div>
      </Fig>
    </div>
  );
}

/* Gemeinsame Mittelspur, zwei Belegungen */
export function Doppelkreis() {
  const r = [
    ['Zielsetzung', 'durch Unternehmensleitung', ['Existenzsicherung'], ['Gewinnmaximierung']],
    ['Planung', '', ['Engpassorientierung', 'Potenzialorientierung'], ['Erträge / Absatz', 'Kosten / Verbräuche']],
    ['SOLL'], ['Steuerung', '', ['Anpassung an operatives Controlling'], ['Gewinnsteuerung']],
    ['IST'], ['Analyse', '', ['Soll-IST-Vergleich'], ['Soll-IST-Vergleich']],
  ];
  return (
    <Fig title="Ein Regelkreis, zwei Belegungen" source="PDF-Seiten 41–42 · S 40–41 · in Anlehnung an dasWirtschaftslexikon.com, 18.08.2016; Zusammenführung beider Quellregelkreise">
      <div className="v2-ml1-doppel">
        <div className="v2-ml1-doppel__k"><b>Strategisches Controlling <small>S 40</small></b><b>Operatives Controlling <small>S 41</small></b></div>
        <ol>
          {r.map(([t, s, a, b]) => (
            <li key={t} data-wert={!a || undefined}>
              {a && <span>{a.map(x => <span key={x}>{x}</span>)}</span>}<b>{t}{s && <small>{s}</small>}</b>{b && <span>{b.map(x => <span key={x}>{x}</span>)}</span>}
            </li>
          ))}
        </ol>
        <p className="v2-ml1-doppel__z">↺ von der Analyse zurück zur Planung</p>
        <div className="v2-ml1-doppel__i"><span>Strategisches Berichtwesen</span><b>Information<small>wechselseitig verbunden mit Planung, Steuerung und Analyse</small></b><span>Berichtwesen / Maßnahmen</span></div>
      </div>
    </Fig>
  );
}

export function Organigramme() {
  return (
    <div className="v2-ml1-kreise">
      <Fig title="Divisional: Controlling in jeder Sparte · S 42" source="PDF-Seite 43 · S 42; gestrichelte fachliche Linie nach der Texteinordnung auf S 43 ergänzt">
        <svg viewBox="0 0 360 340" role="img" aria-label="Unternehmensleitung mit Zentralbereichen Controlling, Juristische Fachabteilung und weiteren; darunter Kosmetik, Hygiene, Landwirtschaft und weitere Sparten mit jeweiligem Spartencontrolling.">
          <g fill="none" stroke="var(--color-text-primary)" strokeWidth="1.4"><path d="M180 38V56M180 146V176M48 188V176H312V188M136 176V188M224 176V188M48 222V244M136 222V244M224 222V244M312 222V244" /></g>
          <rect x="18" y="56" width="338" height="90" rx="6" fill="none" stroke="var(--color-text-muted)" />
          <path d="M26 104H8V326H312V304M48 326V304M136 326V304M224 326V304" fill="none" stroke="var(--mlx-ink)" strokeWidth="1.8" strokeDasharray="4 4" />
          <S x={106} y={8} w={148} h={30} l={['Unternehmensleitung']} />
          <text x="28" y="72" fontSize="12" className="v2-ml1-mut">Zentralbereiche</text>
          <S x={26} y={78} w={160} h={60} l={['Controlling', 'Budgetierung / Reporting', '/ Bewertung / …']} strong r={24} />
          <S x={194} y={84} w={106} h={48} l={['Juristische', 'Fachabteilung']} r={20} /><S x={308} y={84} w={42} h={48} l={['…']} r={20} />
          {['Kosmetik', 'Hygiene', 'Landwirt-', '…'].map((t, i) => <S key={t} x={6 + i * 88} y={188} w={84} h={36} l={t === 'Landwirt-' ? [t, 'schaft'] : [t]} />)}
          {['Kos.', 'Hyg.', 'LW', '…'].map((t, i) => <S key={t} x={6 + i * 88} y={244} w={84} h={60} l={['Sparten-', 'controlling', t]} strong />)}
        </svg>
      </Fig>
      <Fig title="Zentral-dezentral: Dotted-Line-Prinzip · S 44" source="PDF-Seite 45 · S 44 · controllingportal.de, Quellenabruf 18.08.2016">
        <svg viewBox="0 0 360 340" role="img" aria-label="Unternehmensleitung mit Unternehmenscontrolling zentral und Abteilungen 1 bis 3. Zentralem Controlling unterstehen Projektcontrolling, Personalcontrolling und weitere. Projekte 1 bis 3 hängen an Abteilung 2. Projektcontrolling ist per Dotted Line mit den Projekten verbunden.">
          <g fill="none" stroke="var(--color-text-primary)" strokeWidth="1.4"><path d="M180 38V67M134 67H247V166M247 150H173V166M247 150H321V166M70 88V106M70 134V142M70 170V178" /><path d="M247 196V232M151 252V232H313V252M232 232V252" /></g>
          <path d="M8 120H4V268H108" fill="none" stroke="var(--mlx-ink)" strokeWidth="2" strokeDasharray="4 4" />
          <S x={106} y={8} w={148} h={30} l={['Unternehmensleitung']} />
          <S x={8} y={46} w={126} h={42} l={['Unternehmens-', 'controlling zentral']} strong />
          <S x={8} y={106} w={124} h={28} l={['Projektcontrolling']} strong /><S x={8} y={142} w={124} h={28} l={['Personalcontrolling']} /><S x={8} y={178} w={124} h={26} l={['…']} />
          {[1, 2, 3].map((n, i) => <S key={n} x={138 + i * 74} y={166} w={70} h={30} l={[`Abteilung ${n}`]} />)}
          <rect x="108" y="240" width="248" height="62" rx="6" fill="none" stroke="var(--color-text-muted)" /><text x="116" y="318" fontSize="12" className="v2-ml1-mut">Projekte</text>
          {[1, 2, 3].map((n, i) => <S key={n} x={114 + i * 81} y={252} w={74} h={34} l={[`Projekt ${n}`]} round />)}
        </svg>
      </Fig>
    </div>
  );
}
