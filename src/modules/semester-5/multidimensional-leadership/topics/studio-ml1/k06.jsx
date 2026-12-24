import { Fig } from './kit.jsx';
import './k02.css';
import './k04.css';
import './k05.css';
import './k06.css';

const INK = 'var(--mlx-ink)';
const TXT = 'var(--color-text-primary)';
const MUT = 'var(--color-text-muted)';
const BG = 'var(--learning-sheet-bg)';
const grey = 'color-mix(in srgb, var(--color-text-muted) 45%, var(--learning-sheet-bg))';
const sgn = v => (v > 0 ? `+${v}` : `${v}`.replace('-', '−'));
const QU = 'Weber/Schäffer (2016)';

const A = ({ t, s, w, l }) => <div><p>{t}</p><ol>{l.map((x, i) => <li key={x} data-c={x.startsWith('Schluss') || undefined}>{i ? '→ ' : ''}{x}</li>)}</ol><p><b>{w}</b> {s}</p></div>;

const P = ({ t, n, children }) => <div className="v2-ml1-seite"><b>{t}</b>{children || <i aria-hidden="true" />}<small>{n}</small></div>;

export function Berichtsnabe() {
  const d = [
    ['inhalt', 'Inhalt', 'Struktur, Gegenstand, Art und Bezug der Information'],
    ['termin', 'Termin', 'Zyklus und Erscheinungsdatum'],
    ['form', 'Form', 'Umfang, Aufmachung und Darstellungsform'],
    ['empf', 'Empfänger', 'primär Management'],
    ['traeger', 'Träger', 'primär Controller'],
    ['typ', 'Typ', 'Standard-, Abweichungs- oder Bedarfsbericht'],
  ];
  return (
    <Fig title="Abb. 9-1 · Sieben Gestaltungsdimensionen · S. 238" source={`${QU} · Anordnung der Quelle: Zweck im Zentrum, alle Dimensionen verbunden; Stichworte aus den folgenden Abschnitten`}>
      <div className="v2-ml1-nabe">
        <div data-n="zweck"><b>Zweck</b><span>Dokumentation</span><span>Planung</span><span>Kontrolle</span></div>
        {d.map(([k, t, s]) => <p key={k} data-n={k}><b>{t}</b>{s}</p>)}
      </div>
    </Fig>
  );
}

/* Auslöser → Typ → Gestaltung → Nutzung, Strichstärke = Arbeitszeitanteil */
export function Ausloeser() {
  const r = [
    ['Fester Zeitpunkt', 'Standardbericht', 'Inhalt, Form und Erscheinungstermin vorab normiert; Informationsbedarf und Gestaltung sorgfältig analysieren.', 'passt häufig zu diagnostischer Nutzung', 50],
    ['Über-/Unterschreitung eines Schwellenwerts', 'Abweichungsbericht', 'Lenkt Aufmerksamkeit auf kontrollbedürftige Sachverhalte; Schwelle zwischen Berichtflut und verspätetem Warnsignal wählen.', 'eignet sich häufig für interaktive Nutzung – verlangt starke Selektion', 21],
    ['Fallweise Anforderung des Managements', 'Bedarfsbericht', 'Konkreter Analyse-/Informationsbedarf über Standard-/Abweichungsberichte hinaus; Anzahl und Rhythmus schwanken.', 'konkreter Analysebedarf über Standard und Abweichung hinaus', 23],
  ];
  return (
    <Fig title="Der Auslöser bestimmt den Berichtstyp, die Nutzung seine Gestalt" source={`${QU}, Kapitel 9 · Berichtstypen S. 239–240, Nutzungsarten S. 252–255 · Arbeitszeitanteile Abb. 9-2, WHU Controller Panel 2015`}>
      <div className="v2-ml1-ausl">
        {r.map(([a, t, g, n, p]) => (
          <div key={t}>
            <p className="v2-ml1-ausl__a"><small>Auslöser</small>{a}</p>
            <span aria-hidden="true" style={{ height: `${p / 2}px` }} />
            <div><p className="v2-ml1-ausl__t">{t}</p><p>{g}</p><p><small>Nutzung</small>{n}</p></div>
            <p className="v2-ml1-ausl__p"><b>{p} %</b>der Arbeitszeit im Berichtswesen</p>
          </div>
        ))}
        <p className="v2-ml1-ausl__r"><b>6 %</b> entfallen auf Sonstige. Die Höhe der Pfeile ist maßstäblich zum Arbeitszeitanteil 2015.</p>
      </div>
    </Fig>
  );
}

export function Frequenz() {
  const r = [['Wöchentlich', 11], ['Monatlich', 80], ['Quartalsweise', 5], ['Halbjährlich', 1], ['Jährlich', 0], ['Sonstige', 3]];
  return (
    <Fig title="Abb. 9-2 · Frequenz des steuerungsrelevantesten Berichts 2015" source={`${QU} · S. 239 · Prozent der Unternehmen`}>
      <ul className="v2-ml1-freq">{r.map(([n, v]) => <li key={n} data-top={v === 80 || undefined}><span>{n}</span><i><u style={{ width: `${v}%` }} /></i><b>{v} %</b></li>)}</ul>
    </Fig>
  );
}

/* Jedes Segment zeigt Einsparung und Einmalkosten auf derselben Jahresachse */
export function Chemiebericht() {
  const r = [['Segment A', 106, 160, 25, 108], ['Segment B', 164, 209, 111, 245], ['Segment C', 215, 357, 73, 162], ['Segment D', 50, 88, 16, 29], ['Segment E', 18, 25, 4, 6], ['Segment F', 10, 13, 4, 7], ['Konzern', 563, 852, 233, 566]];
  const bar = (l, i, j) => {
    const p = i / j * 100;
    return <div data-k={l[0]}><span>{l}</span><i><u style={{ width: `${p}%` }} /></i><b>{i} <small>von {j}</small></b><em>{p.toLocaleString('de-DE', { minimumFractionDigits: 1, maximumFractionDigits: 1 })} %</em></div>;
  };
  return (
    <Fig title="Abb. 9-4 · Chemie-Monatsbericht August 2003 · Ist und Jahreswert in Mio. EUR · S. 242" source={`${QU} · Beträge gedruckt; Prozentanteile abgeleitet als Ist ÷ Jahreswert × 100, der helle Rest ist die Restperiode`}>
      <div className="v2-ml1-chem">
        <p className="v2-ml1-chem__k"><span>Senkrechte Marke: 67 % des Jahres (Skala der Quelle in Zwölfteln: 0, 8, 17, 25, 33, 42, 50, 58, 67, 75, 83, 92, 100)</span></p>
        {r.map(([n, a, b, c, d]) => <section key={n} data-sum={n === 'Konzern' || undefined}><p>{n}</p>{bar('Brutto Savings', a, b)}{bar('One-Time Costs', c, d)}</section>)}
      </div>
    </Fig>
  );
}

/* Praxis-Abb. 2: Längen aus der Vektorgeometrie der Quelle, keine Messwerte */
export function Notation() {
  const g = [
    ['∆VJ', 'VJ grau · IST dunkel', [[151, 250, 104, 65], [205, 131, -74, -32]], 'vj'],
    ['∆BUD', 'BUD Umriss · IST dunkel', [[170, 213, 50, 24], [200, 121, -66, -43]], 'bud'],
    ['∆FC', 'BUD Umriss · FC schraffiert', [[170, 252, 83, 40], [200, 122, -73, -44]], 'fc'],
  ];
  const k = 0.5;
  return (
    <Fig className="v2-ml1-svgm" title="Praxis-Abb. 2 · Einheitliche Formen für Vergleiche und Abweichungen" source={`${QU} · S. 244 · schematische Darstellung nach der Quelle; die Geometrie enthält keine geschätzten Messdaten. Text der Quelle: „Rote (hier schwarz) negative und grüne (hier hellgrau) positive Abweichungen erleichtern im Original das Verständnis.“`}>
      <svg viewBox="0 0 360 306" role="img" aria-label="Drei Vergleiche für UK und USA: Ist gegen Vorjahr, Ist gegen Budget und Forecast gegen Budget. Links die Vergleichsbalken, in der Mitte absolute Abweichungen als Balken, rechts prozentuale Abweichungen als dünne Nadeln mit Kopf. UK weicht jeweils positiv, USA jeweils negativ ab.">
        <defs><pattern id="v2ml1-schraff" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)"><path d="M0 0V6" stroke={TXT} strokeWidth="2.4" /></pattern></defs>
        <text x="36" y="14" fontSize="13" fontWeight="650">Vergleiche</text><text x="196" y="14" fontSize="13" fontWeight="650">Abweichungen</text>
        <text x="196" y="30" fontSize="12" className="v2-ml1-mut">Absolut</text><text x="298" y="30" fontSize="12" className="v2-ml1-mut">Prozent</text>
        {g.map(([d, l, rows, t], gi) => {
          const y = 40 + gi * 90;
          return (
            <g key={d}>
              <text x="36" y={y + 10} fontSize="12" className="v2-ml1-mut">{l}</text>
              <text x="196" y={y + 10} fontSize="12" fontWeight="650">{d}</text><text x="298" y={y + 10} fontSize="12" fontWeight="650">{d}%</text>
              {rows.map(([v, ist, a, p], i) => {
                const yy = y + 20 + i * 28;
                const neg = a < 0;
                const fill = t === 'fc' ? 'url(#v2ml1-schraff)' : neg ? TXT : grey;
                return (
                  <g key={i}>
                    <text x="0" y={yy + 15} fontSize="12">{i ? 'USA' : 'UK'}</text>
                    <rect x="36" y={yy} width={v * k} height="13" fill={t === 'vj' ? grey : BG} stroke={t === 'vj' ? 'none' : TXT} />
                    <rect x="36" y={yy + 7} width={ist * k} height="11" fill={BG} /><rect x="36" y={yy + 7} width={ist * k} height="11" fill={t === 'fc' ? 'url(#v2ml1-schraff)' : TXT} stroke={TXT} />
                    <rect x={232 + (neg ? a * k : 0)} y={yy + 3} width={Math.abs(a) * k} height="11" fill={fill} stroke={t === 'fc' ? TXT : 'none'} />
                    <path d={`M322 ${yy + 8}h${p * k}`} stroke={neg ? TXT : t === 'vj' ? grey : TXT} strokeWidth="2.5" />
                    {t === 'fc'
                      ? <rect x="-5" y="-5" width="10" height="10" transform={`translate(${322 + p * k} ${yy + 8}) rotate(45)`} fill={BG} stroke={TXT} strokeWidth="1.5" />
                      : <rect x={322 + p * k - 4.5} y={yy + 3.5} width="9" height="9" fill={neg ? TXT : grey} />}
                  </g>
                );
              })}
              {[36, 232, 322].map(x => <path key={x} d={t === 'vj' ? `M${x} ${y + 17}v54` : `M${x - 1.5} ${y + 17}v54M${x + 1.5} ${y + 17}v54`} stroke={TXT} strokeWidth="1" />)}
            </g>
          );
        })}
      </svg>
    </Fig>
  );
}

const slice = (cx, cy, r, f) => {
  const a = f * 2 * Math.PI;
  return `M${cx} ${cy}V${cy - r}A${r} ${r} 0 ${f > 0.5 ? 1 : 0} 1 ${cx + r * Math.sin(a)} ${cy - r * Math.cos(a)}Z`;
};
const Torte = ({ x, y, r, f }) => <g><circle cx={x} cy={y} r={r} fill={BG} stroke={TXT} strokeWidth="1.2" />{f > 0 && <path d={slice(x, y, r, f)} fill={INK} />}</g>;

export function Dichte() {
  const c = [[576, 323, 27, 0], [574, 202, 12, 0.68], [636, 195.5, 33, 0.33], [710, 277, 12.7, 0.5], [592, 221.6, 5.4, 0.5], [716, 332, 5.4, 0.5], [808, 328, 5.4, 0], [808, 289, 5.4, 0.25], [763, 311.6, 29, 0.14], [740.5, 290.6, 9, 0.1], [726, 205, 32, 0.17], [619.5, 298, 15.5, 0.25], [665, 265.4, 5.4, 0], [580.6, 298, 16.6, 0.5], [717, 231, 14, 0], [796.5, 208.5, 11, 0]];
  const b = [[0, 44, 68], [0.0, 44, 100], [0, 60, 76]];
  return (
    <Fig title="Praxis-Abb. 3 · Möglichst drei und mehr Dimensionen zeigen" source={`${QU} · S. 245 · schematische Darstellung nach der Quelle; Balken, Kreise und Kreisanteile sind keine Messdaten`}>
      <div className="v2-ml1-split">
        <div>
          <p className="v2-ml1-tag">Eine Dimension</p>
          <svg viewBox="0 0 360 170" role="img" aria-label="Zwei Folien mit je einer Dimension: zwei einfache Balken und ein Kreisdiagramm">
            <rect x="1" y="1" width="205" height="130" fill={BG} stroke={TXT} /><rect x="22" y="28" width="140" height="24" fill={TXT} /><rect x="22" y="70" width="98" height="24" fill={TXT} /><path d="M22 16V106" stroke={TXT} strokeWidth="3" />
            <rect x="190" y="26" width="168" height="142" fill={BG} stroke={TXT} /><Torte x={274} y={97} r={58} f={0.3} />
          </svg>
        </div>
        <div>
          <p className="v2-ml1-tag">Drei und fünf Dimensionen</p>
          <svg viewBox="440 74 392 286" role="img" aria-label="Zwei Folien mit dichter Information: gruppierte gestapelte Balken und ein Vierfelderportfolio mit unterschiedlich großen Kreisen, die zusätzlich Anteile zeigen">
            <rect x="459" y="78" width="285" height="211" fill={BG} stroke={TXT} strokeWidth="1.4" />
            {[[482, 95], [482, 197]].map(([x, y]) => <g key={y}>{b.map(([, m, s], i) => <g key={i}><rect x={x} y={y + i * 27} width={m} height="17" fill={grey} /><rect x={x + m} y={y + i * 27} width={s - m} height="17" fill={TXT} /></g>)}<path d={`M${x} ${y - 6}v84`} stroke={TXT} strokeWidth="3" /></g>)}
            {[[44, 68], [63, 100]].map(([m, s], i) => <g key={m}><rect x="633" y={95 + i * 27} width={m} height="17" fill={grey} /><rect x={633 + m} y={95 + i * 27} width={s - m} height="17" fill={TXT} /></g>)}<path d="M633 89v54" stroke={TXT} strokeWidth="3" />
            <rect x="541" y="143" width="284" height="211" fill={BG} stroke={TXT} strokeWidth="1.4" /><path d="M682 143V354M541 248.500H825" stroke={TXT} />
            {c.map(([x, y, r, f], i) => <Torte key={i} x={x} y={y} r={r} f={f} />)}
          </svg>
        </div>
      </div>
    </Fig>
  );
}

export function Achsenbruch() {
  const L = [147, 117.500, 82, 25];
  const R = [28.600, 23, 16, 5];
  const col = (h, i, x0, k) => <rect key={i} x={x0 + i * 33} y={186 - h * k} width="20" height={h * k} fill={INK} />;
  return (
    <Fig title="Praxis-Abb. 4 · Keine Achsen abschneiden, keine Darstellungsobjekte manipulieren" source={`${QU} · S. 245 · schematische Darstellung nach der Quelle, keine Messdaten`}>
      <div className="v2-ml1-bruch">
        <svg viewBox="0 0 180 200" role="img" aria-label="Durchgestrichenes Diagramm: Der erste Balken ist unterbrochen, dadurch wirken die übrigen vier fast vergleichbar hoch. Text im Diagramm: Ich lüge dich an!">
          <rect x="4" y="22" width="20" height="164" fill={INK} /><path d="M-4 66 34 28v10L-4 76Z" fill={BG} />
          {L.map((h, i) => col(h, i, 38, 0.557))}<path d="M0 186H176" stroke={TXT} strokeWidth="1.5" />
          <text x="40" y="60" fontSize="14" fontWeight="650">„Ich lüge dich an!“</text><path d="M0 198 178 4" stroke="var(--color-warning)" strokeWidth="2.5" />
        </svg>
        <svg viewBox="0 0 180 200" role="img" aria-label="Dieselben fünf Balken ohne Achsenbruch: Der erste Balken überragt die übrigen vier um ein Vielfaches.">
          <rect x="4" y="22" width="20" height="164" fill={INK} />{R.map((h, i) => col(h, i, 38, 0.557))}<path d="M0 186H176" stroke={TXT} strokeWidth="1.5" />
        </svg>
      </div>
    </Fig>
  );
}

export function Umsetzung() {
  const s = [['A', 'Notationskonzept entwickeln', 496.080, 635.720], ['B', 'Software auswählen', 546.530, 607.120], ['C', 'Templates entwickeln', 588.970, 712], ['D', 'Berichte und Präsentationen testen', 668.320, 739.990], ['E', 'Konzept und Werkzeug ausrollen', 743.680, 822.730]];
  const p = x => (x - 496) / 327 * 100;
  return (
    <Fig title="Praxis-Abb. 5 · Implementierung: definierte, teilweise überlappende Umsetzungsschritte" source={`${QU} · S. 245 · Balkenlage nach der Quelle, ohne Zeitangaben`}>
      <ol className="v2-ml1-ums">{s.map(([k, t, a, b]) => <li key={k}><span><b>{k}</b> {t}</span><i><u style={{ marginLeft: `${p(a)}%`, width: `${p(b) - p(a)}%` }} /></i></li>)}</ol>
    </Fig>
  );
}

export function Rundung() {
  const d = [['1', 39.459, '39.459', '39,5'], ['2', 52.231, '52.231', '52,2'], ['3', 27.896, '27.896', '27,9']];
  const t = [['366 123 456', '366,1'], ['237 418 412', '237,4'], ['16 689 054', '16,7'], ['6 148 234', '6,1'], ['211 332 776', '211,3'], ['4 567 199', '4,6']];
  return (
    <Fig title="Praxis-Abb. 6 · Lange Zahlen kürzen" source={`${QU} · S. 246 · gedruckte Rundungen`}>
      <div className="v2-ml1-rund">
        <svg viewBox="0 0 360 190" role="img" aria-label="Zwei gleiche Säulendiagramme: links mit 39.459, 52.231 und 27.896 beschriftet, rechts mit 39,5, 52,2 und 27,9">
          {[0, 1].map(s => <g key={s} transform={`translate(${s * 190} 0)`}>
            <text x="0" y="12" fontSize="12" className="v2-ml1-mut">{s ? 'gerundet' : 'Originalbeschriftung'}</text>
            {d.map(([n, v, a, b], i) => <g key={n}><rect x={i * 58} y={168 - v * 2.4} width="42" height={v * 2.4} fill={s ? INK : grey} /><text x={i * 58 + 21} y={162 - v * 2.4} textAnchor="middle" fontSize={s ? 15 : 12} fontWeight={s ? 650 : 400}>{s ? b : a}</text><text x={i * 58 + 21} y="184" textAnchor="middle" fontSize="12">{n}</text></g>)}
            <path d="M0 168H160" stroke={TXT} />
          </g>)}
        </svg>
        <table><thead><tr><th scope="col">EUR</th><th scope="col">Mio. EUR</th></tr></thead><tbody>{t.map(([a, b]) => <tr key={a}><td>{a}</td><td>{b}</td></tr>)}</tbody></table>
      </div>
    </Fig>
  );
}

export function Seitenfolge() {
  return (
    <Fig title="Praxis-Abb. 7 · Bericht mit hierarchischer Struktur" source={`${QU} · S. 246 · schematische Darstellung nach der Quelle; nummeriert sind die Seiten wie gedruckt`}>
      <div className="v2-ml1-seiten">
        <P t="Titelseite" />
        <P t="Inhalt"><dl><div><dt>Seite</dt></div><div><dt>Zusammenfassung</dt><dd>2</dd></div><div><dt>Dashboard</dt><dd>3</dd></div><div><dt>1</dt><dd>4</dd></div><div><dt>2</dt><dd>9</dd></div><div><dt>3</dt><dd>22</dd></div></dl></P>
        <P t="Zusammenfassung" n="2" /><P t="Dashboard" n="3" />
        <P t="1" n="4"><span>1.1</span></P><P t="" n="5" /><p aria-label="weitere Seiten">…</p><P t="2" n="9"><span>2.1</span></P>
      </div>
    </Fig>
  );
}

/* Post: Baum, Wert und Abweichung in einem Knoten wie in der Quelle */
function PostKnoten({ n }) {
  const [op, t, v, d, pp, kids] = n;
  const w = pp ? v / 10 * 100 : Math.min(Math.abs(v) / 9000 * 100, 100);
  const wd = pp ? Math.abs(d) / 10 * 100 : Math.abs(d) / 9000 * 100;
  return (
    <li>
      <div className="v2-ml1-post__n" data-pp={pp || undefined}>
        <p>{op && <i>{op}</i>}{t}</p>
        <p><b>{pp ? `${v.toLocaleString('de-DE')} %` : `${v}`.replace('-', '−')}</b><span>Δ {sgn(d).replace('.', ',')} {pp ? 'PP' : ''}</span></p>
        <div aria-hidden="true"><u style={{ width: `${w}%` }} /><s style={{ width: `${wd}%` }} /></div>
      </div>
      {kids && <ul>{kids.map(k => <PostKnoten key={k[1]} n={k} />)}</ul>}
    </li>
  );
}
export function PostBaum() {
  const n = ['', 'Unternehmensmehrwert', 308, -82, 0, [
    ['', 'Bereinigtes Betriebsergebnis (NOPAT)', 862, -47, 0, [
      ['', 'Betriebsergebnis', 890, -18, 0, [['', 'Betriebsertrag', 8582, -17, 0], ['−', 'Betriebsaufwand', 7692, 1, 0]]],
      ['+', 'Steuern / Adjustment', -28, -29, 0]]],
    ['−', 'Kapitalkosten', 554, 35, 0, [
      ['', 'Ø gewichteter Kapitalkostensatz', 7.4, -1.1, 1, [['', 'Kapitalkostensatz Logistik', 6.5, -0.9, 1], ['', 'Kapitalkostensatz PostFinance', 8.5, -1.5, 1]]],
      ['×', 'Ø investiertes Kapital', 7497, 1419, 0]]]]];
  return (
    <Fig title="Praxis-Abb. 8 · Werttreiberbaum 2012 mit Vorjahresabweichung · S. 247" source={`${QU}, S. 247 · gedruckte Werte · Balken: oben 2012, unten Betrag der Abweichung Δ Vorjahr`}>
      <p className="v2-ml1-post__k"><span>Mio. CHF, eine Skala bis 9.000</span><span data-pp>Prozent bzw. Prozentpunkte (PP), eigene Skala bis 10</span></p>
      <ul className="v2-ml1-post"><PostKnoten n={n} /></ul>
    </Fig>
  );
}

/* Alpha: eine Zeile = Beträge, Lage, absolute und relative Abweichung */
export function AlphaGuv() {
  const r = [
    ['Lizenzerlöse', 713, 877, 164, 23, 0, 0, 1], ['Beratungserlöse', 72, 90, 18, 25], ['Wartungserlöse', 22, 15, -7, -31], ['Sonstige Erlöse', 6, 55, 49, 817],
    ['Umsatzerlöse', 812, 1037, 225, 28, 0, 0, 0, 1], ['Sonst. betriebliche Erträge', 45, 32, -13, -29],
    ['Fremdbezug', 344, 389, 45, 13, 513, 680, 2], ['Materialaufwand', 31, 54, 23, 74, 482, 626], ['Personalaufwand', 76, 127, 51, 67, 406, 499, 3], ['Abschreibungen', 56, 120, 64, 114, 350, 379], ['Sonstige betriebl. Aufwand', 78, 145, 67, 86, 272, 234],
    ['Operatives Ergebnis', 272, 234, -38, -14, 0, 0, 0, 1], ['Beteiligungsergebnis', -17, 37, 54, 318, 0, 0, 4], ['Finanzergebnis', 133, 85, -48, -36],
    ['Ergebnis vor Ertragsteuern', 388, 356, -32, -8, 0, 0, 0, 1], ['Ertragsteuern', 62, 33, -33, -50], ['Periodenergebnis', 322, 323, 1, 0, 0, 0, 0, 1], ['Anteil anderer Gesellschafter', 89, 55, -34, -38], ['Konzernergebnis', 233, 268, 35, 15, 0, 0, 0, 1],
  ];
  const x = v => (v + 20) / 1100 * 100;
  const lane = (v, s = 0) => ({ left: `${x(v < 0 ? v : s)}%`, width: `${Math.abs(v) / 11}%` });
  return (
    <Fig title="Praxis-Abb. 9 · Gewinn- und Verlustrechnung 2009 und 2010 in Mio. EUR · S. 248" source={`${QU}, S. 248 · Beschriftung = gedruckter Wert; Balkenlage der fünf Aufwandspositionen aus gedruckten Werten abgeleitet (Umsatzerlöse + sonst. betriebliche Erträge, schrittweise minus Aufwand bis zum operativen Ergebnis)`}>
      <div className="v2-ml1-guv" role="region" aria-label="Gewinn- und Verlustrechnung mit Balken" tabIndex={0}>
        <table>
          <thead><tr><th scope="col">Position</th><th scope="col">2009</th><th scope="col">2010</th><th scope="col">Lage: grau 2009, farbig 2010</th><th scope="col">ΔVJ</th><th scope="col">ΔVJ %</th></tr></thead>
          <tbody>{r.map(([n, a, b, d, p, s9 = 0, s10 = 0, note, sum]) => (
            <tr key={n} data-sum={sum || undefined}>
              <th scope="row">{n}{note ? <sup>{note}</sup> : null}</th><td>{`${a}`.replace('-', '−')}</td><td>{b}</td>
              <td className="v2-ml1-guv__b"><i aria-hidden="true"><u style={lane(a, s9)} /><s style={lane(b, s10)} /><em style={{ left: `${x(0)}%` }} /></i></td>
              <td className="v2-ml1-guv__d"><i aria-hidden="true"><u data-neg={d < 0 || undefined} style={d < 0 ? { right: '78%', width: `${-d / 3}%` } : { left: '22%', width: `${d / 3}%` }} /></i>{sgn(d)}</td>
              <td className="v2-ml1-guv__d"><i aria-hidden="true"><u data-pct data-neg={p < 0 || undefined} style={p < 0 ? { right: '92%', width: `${-p / 9.500}%` } : { left: '8%', width: `${p / 9.500}%` }} /></i>{p === 0 ? '+0' : sgn(p)} %</td>
            </tr>))}</tbody>
        </table>
      </div>
    </Fig>
  );
}

export function Vorlage() {
  return (
    <Fig title="Vom Ultimo bis zur Vorlage · historische Praxis" source={`${QU} · S. 248 · Lage in Arbeitstagen nach Ultimo`}>
      <div className="v2-ml1-vorl">
        <ol aria-hidden="true">{['Ultimo', 1, 2, 3, 4, 5, 6, 7, 8].map(d => <li key={d} data-m={d === 3 || d === 8 || undefined}>{d}</li>)}</ol>
        <div><p><b>oft um den 3. Arbeitstag</b>vorläufige Umsatzmeldung</p><p><b>um den 8. Arbeitstag</b>Monatsbericht; etwa drei Manntage Erstellung</p></div>
      </div>
    </Fig>
  );
}

export function Konsolidierung() {
  const m = ['Konzern', 'Division', 'Business Unit', 'Segment', 'Sub-Segment', 'Sparten'];
  return (
    <Fig title="Continental-Abb. 2 · Gesellschaftsmeldedaten und zwei Konsolidierungspfade · S. 251" source={`${QU} · S. 251 · schematisch nach der Quelle, von unten (Eingabe) nach oben (Bericht) zu lesen`}>
      <div className="v2-ml1-kons">
        <p className="v2-ml1-kons__l">Reporting Level</p>
        <div><p><b>Legale Sicht</b>(Actual, Forecast, Budget)</p><ol><li>Konzern</li><li>Gesellschaft</li></ol><em>Manuelle Buchungen</em></div>
        <div data-m><p><b>Management-Sicht</b>(Actual, Forecast, Budget)</p><ol>{m.map((t, i) => <li key={t} style={{ marginRight: `${i * 7}%` }}>{t}</li>)}</ol><em>Manuelle Buchungen</em></div>
        <p className="v2-ml1-kons__l">Input Level</p>
        <p className="v2-ml1-kons__i">↑ Legale Konsolidierung</p><p className="v2-ml1-kons__i" data-m>↑ Management Konsolidierung</p>
      </div>
    </Fig>
  );
}

export function FirePyramide() {
  return (
    <Fig title="Continental-Abb. 3 · Reportingfunktionalitäten in FIRE · S. 252" source={`${QU} · S. 252 · schematische Darstellung nach der Quelle`}>
      <div className="v2-ml1-fire">
        <p className="v2-ml1-fire__a"><b>↑ Aggregation</b>Aggregation von Ergebnissen<br />keine Überleitung notwendig</p>
        <div>
          <p>Effiziente Analysen</p>
          <p><span>Executive Management</span><span>Operatives Management</span><span>Kapitalmärkte</span></p>
          <p><span>Reporting-Know-how</span><span>Bewertungs-Know-how</span></p>
          <p>Einheitliche Bewertungs- und Reportingbasis</p>
          <p>Detaillierte Datenbasis: Produkte, Projekte, Pläne, etc.</p>
          <p>Unterstützung durch Standardsysteme</p>
        </div>
        <p className="v2-ml1-fire__a"><b>↓ Drill-down</b>vom verdichteten Ergebnis zurück zur Datenbasis</p>
      </div>
    </Fig>
  );
}

export function Signalmatrix() {
  const h = [['EBT', 'MTD'], ['EBT', 'YTD'], ['ROS', 'MTD'], ['ROS', 'YTD'], ['OPER EXP', 'MTD'], ['OPER EXP', 'YTD'], ['INVEN', 'MTD'], ['PEOPLE', 'YTD']];
  const r = [['Entity n', '●●■▲N▲●●'], ['Entity n+1', '▲▲●■▲▲▲▲'], ['Entity n+2', '●●■N●N▲▲'], ['Entity n+3', '●●●●●●●●'], ['Entity n+4', '▲▲■N▲N▲▲'], ['Entity n+5', '●●■N●N▲▲'], ['Entity n+ (angeschnitten)', ' ●■N●N  '], ['Fortsetzung (angeschnitten)', '  ●●●   ']];
  const L = { '●': 'trifft oder übertrifft Erwartungen', '■': 'weicht vom Ziel weniger als 5 % ab', '▲': 'weicht vom Ziel mehr als 5 % ab', N: 'Rechenergebnis nicht aussagefähig' };
  return (
    <Fig title="Abb. 9-6 · Monatsbericht eines Elektronik-Unternehmens · S. 253" source={`${QU} · S. 253 · alle Zellen wie gedruckt`}>
      <ul className="v2-ml1-sigk">{Object.entries(L).map(([k, t]) => <li key={k}><b data-s={k}>{k === 'N' ? 'N.M.' : k}</b>{t}</li>)}</ul>
      <div className="v2-ml1-sig" role="region" tabIndex={0} aria-label="Signalmatrix nach Einheit und Kennzahl">
        <table><thead><tr><th scope="col">ENTITY</th>{h.map(([a, b]) => <th key={a + b} scope="col">{a}<small>{b}</small></th>)}</tr></thead>
          <tbody>{r.map(([n, z]) => <tr key={n}><th scope="row">{n}</th>{[...z].map((s, i) => <td key={i} data-s={s === ' ' ? undefined : s} aria-label={L[s] || 'leer in der Quelle'}>{s === 'N' ? 'N.M.' : s}</td>)}</tr>)}</tbody></table>
      </div>
    </Fig>
  );
}

export function Argumentation() {
  return (
    <Fig title="Wo die Schlussfolgerung steht, hängt von der erwarteten Reaktion ab" source={`${QU} · S. 254–255`}>
      <div className="v2-ml1-argu">
        <A t="Positive/neutrale Reaktion" w="deduktiv:" s="Schlussfolgerungen zuerst; typisch für viele Monatsberichte." l={['Schlussfolgerungen', 'Sachverhalte']} />
        <A t="Negative Reaktion / Überzeugungsbedarf" w="induktiv:" s="Sachverhalte bzw. konkretes Beispiel zuerst; Schlussfolgerungen und Handlungsvorschläge am Ende." l={['Sachverhalte bzw. konkretes Beispiel', 'Schlussfolgerungen und Handlungsvorschläge']} />
      </div>
    </Fig>
  );
}

export const Trennlinie = () => <hr className="v2-ml1-hr" style={{ borderColor: MUT }} />;
