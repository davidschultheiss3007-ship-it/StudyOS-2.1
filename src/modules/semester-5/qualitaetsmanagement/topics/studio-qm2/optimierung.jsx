import { Fragment } from 'react';
import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';
import { col, tint, txt } from './farben.js';
import { Draw, T, L, Box, Circ, Chev, Graete } from './kit.jsx';
import './optimierung.css';

// Normalverteilungsform als Pfad: s ist die Standardabweichung in Pixeln.
const glocke = (cx, base, s, h, n = 3.6) => Array.from({ length: 61 }, (_, i) => {
  const z = -n + (i * 2 * n) / 60;
  return `${i ? 'L' : 'M'}${(cx + z * s).toFixed(1)} ${(base - h * Math.exp((-z * z) / 2)).toFixed(1)}`;
}).join(' ');

/* ------------------------------------------------ 1 · Ziele */
export function Zielbaum() {
  const kette = (y, hot) => [0, 1, 2].map(i => <Chev key={i} x={232 + i * 84} y={y} w={92} h={44} c={hot === undefined || hot === i ? 'teal' : 'muted'} f={hot === undefined || hot === i ? 0.26 : 0.06} />);
  return (
    <Draw w={1000} h={366} label="Ziele mit zwei Betrachtungsebenen: Der gesamtheitliche Fokus Prozessgestaltung führt zu KVP, Six Sigma, P-Wirkungsgrad, Just in Time usw.; der prozessinterne Fokus zu Q7-Werkzeugen, 3-Mu-Checkliste, 5S-Bewegung, Qualitätszirkel usw." src="PDF 196–197 · Folien 226–227 · Abbildung: Benes, Groh 2014 · die Prozesskette ist eigenes Bildmittel für den jeweiligen Blickausschnitt">
      <Circ x={76} y={183} r={58} c="ink" s={20}>Ziele</Circ>
      <L d="M128 156 C160 130 165 98 204 98" c="ink" w={2.2} to /><L d="M128 210 C160 236 165 280 204 280" c="ink" w={2.2} to />
      <rect x="212" y="60" width="306" height="76" rx="38" fill={tint('teal', 0.08)} stroke={col('teal')} strokeWidth="2.6" />{kette(76)}
      <T x={365} y={26} s={16} b={700}>Gesamtheitlicher Fokus</T><T x={365} y={46} s={14}>Prozessgestaltung</T>
      {kette(258, 1)}<circle cx="364" cy="280" r="54" fill="none" stroke={col('teal')} strokeWidth="2.6" /><L d="M403 318 L432 346" c="teal" w={6} />
      <T x={365} y={206} s={16} b={700}>Prozessinterner Fokus</T>
      <L d="M526 98 H596" c="teal" w={2.4} to /><L d="M526 280 H596" c="teal" w={2.4} to />
      <T x={616} y={98} a="start" s={17} b={620} lh={1.5}>KVP|Six Sigma|P-Wirkungsgrad|Just in Time|usw.</T>
      <T x={616} y={280} a="start" s={17} b={620} lh={1.5}>Q7-Werkzeuge|3-Mu-Checkliste|5S-Bewegung|Qualitätszirkel|usw.</T>
      <L d="M806 34 V344" c="line" /><T x={824} y={189} a="start" s={16} b={650} c="muted">Strategien|und Methoden</T>
    </Draw>
  );
}

export function Beziehungsnetz() {
  return (
    <Draw w={1000} h={470} label="Forderungen, Produktqualität, Prozessqualität und 6M-Einflussfaktoren stehen paarweise in Wechselwirkung; alle sechs Beziehungen verlaufen in beide Richtungen." src="PDF 198 · Folie 228 · Benes, Groh 2011">
      <path d="M500 60 L180 236 L500 412 L820 236 Z" fill={tint('teal', 0.06)} />
      <L d="M388 106 L262 186" c="ink" from to /><L d="M612 106 L738 186" c="ink" from to />
      <L d="M262 286 L388 366" c="ink" from to /><L d="M738 286 L612 366" c="ink" from to />
      <L d="M500 110 V360" c="ink" from to />
      <L d="M318 236 H682" c="orange" w={5} from to />
      <T x={594} y={214} s={14} b={650} c="orange">beeinflussen sich</T><T x={594} y={257} s={14} b={650} c="orange">gegenseitig</T>
      <Box x={290} y={14} w={420} h={90} c="ink" f={0.05} /><T x={500} y={42} s={20} b={720}>Forderungen</T><T x={500} y={74} s={15}>Kunde · Allgemeinheit · Hersteller/Anbieter</T>
      <Box x={60} y={190} w={254} h={92} c="teal" f={0.18} /><T x={187} y={218} s={14} c="muted">Produkte</T><T x={187} y={250} s={21} b={720} c="teal">Produktqualität</T>
      <Box x={686} y={190} w={254} h={92} c="accent" f={0.18} /><T x={813} y={218} s={14} c="muted">Prozesse</T><T x={813} y={250} s={21} b={720} c="accent">Prozessqualität</T>
      <Box x={290} y={366} w={420} h={92} c="ink" f={0.05} /><T x={500} y={390} s={18} b={720}>6M-Einflussfaktoren</T><T x={500} y={430} s={15}>Mensch · Maschine · Material|Management · Methode · Messbarkeit</T>
    </Draw>
  );
}

/* ------------------------------------------------ 2 · KVP */
export function KvpThemen() {
  const t = [['Verbesserung und Eigenverantwortung'], ['Grundlagen des KVP'], ['Prozessorientierung und Standardisierung', 'Folie 233'], ['3-Mu-Checkliste', 'Folie 234'], ['5-S-Bewegung', 'Folie 235'], ['7-M-Checkliste', 'Folie 237'], ['7-W-Checkliste', 'Folie 238'], ['Qualitätszirkel']];
  return (
    <ul className="v2-qm2-themen">
      {t.map(([n, f]) => <li key={n} data-belegt={f ? '' : undefined}><strong>{n}</strong><span>{f ?? 'nur in der Agenda genannt'}</span></li>)}
    </ul>
  );
}

export function SdcaTausch() {
  const x = [130, 380, 630, 880];
  const p = [['P', 'Planung'], ['D', 'Tätigkeit'], ['C', 'Kontrolle'], ['A', 'Verbesserung']];
  const s = [['S', 'Standardisieren', 'Arbeitsablauf festlegen'], ['D', 'DO', 'Ablauf ausführen'], ['C', 'Check', 'Ablauf überprüfen'], ['A', 'ACT', 'Ablauf festschreiben']];
  return (
    <Draw w={1000} h={372} label="Aus PDCA mit Planung, Tätigkeit, Kontrolle, Verbesserung wird SDCA mit Standardisieren, Do, Check, Act. Der Zyklus läuft von Act zurück zu Standardisieren." src="PDF 200 · Folie 233 · nach Deming">
      <rect x="20" y="10" width="220" height="292" rx="8" fill={tint('orange', 0.13)} />
      {p.map(([l, t], i) => <g key={l}><T x={x[i] - 46} y={56} s={44} b={700} c="muted">{l}</T><T x={x[i] - 20} y={58} a="start" s={15} c="muted">{t}</T>{i < 3 && <L d={`M${x[i] + 92} 58 h56`} c="line" to />}</g>)}
      <L d="M84 88 V126" c="orange" w={3.4} to /><T x={100} y={108} a="start" b={700} c="orange">wird ersetzt</T>
      {[1, 2, 3].map(i => <L key={i} d={`M${x[i] - 46} 88 V126`} c="line" to />)}
      {s.map(([l, t, u], i) => (
        <g key={l}>
          <Box x={x[i] - 96} y={132} w={196} h={140} c={i ? 'teal' : 'orange'} f={i ? 0.1 : 0.22} r={6} />
          <T x={x[i]} y={172} s={50} b={740} c={i ? 'teal' : 'orange'}>{l}</T><T x={x[i]} y={218} s={17} b={680}>{t}</T><T x={x[i]} y={243} s={14}>{u}</T>
          {i < 3 && <L d={`M${x[i] + 102} 202 h46`} c="ink" w={2.6} to />}
        </g>
      ))}
      <L d="M880 276 V338 H130 V278" c="ink" w={2.6} to /><T x={505} y={355} s={14}>der Zyklus beginnt von vorn</T>
    </Draw>
  );
}

export function DreiMu() {
  const f = [['Mitarbeiter', 170, 42], ['Vorrichtungen und|Werkzeuge', 392, 42], ['Produktions-|volumen', 614, 42], ['Zeit', 832, 42], ['Material', 914, 222], ['Art zu denken', 832, 404], ['Umlauf', 614, 404], ['Möglichkeit', 392, 404], ['Methode', 170, 404], ['Technik', 86, 222]];
  return (
    <Draw w={1000} h={446} label="Drei Ursachen für Verschwendung: Mura Abweichung, Muri Überlastung, Muda Verschwendung. Ringsum zehn betrachtete Einflussbereiche." src="PDF 201 · Folie 234 · Benes, Groh 2011 · räumliche Anordnung schematisch">
      <rect x="86" y="42" width="828" height="362" rx="90" fill={tint('ink', 0.03)} stroke={col('line')} strokeWidth="2" />
      {[['Mura', 'Abweichung', 'Unregelmäßigkeit|der Prozesse', 310, 'accent'], ['Muri', 'Überlastung', 'der Mitarbeiter|und Maschinen', 500, 'orange'], ['Muda', 'Verschwendung', 'sieben Verschwendungs-|arten', 690, 'red']].map(([n, d, z, x, c]) => (
        <g key={n}><circle cx={x} cy="222" r="108" fill={col(c)} fillOpacity="0.15" stroke={col(c)} strokeWidth="2" /><T x={x} y={176} s={31} b={740} c={c}>{n}</T><T x={x} y={212} s={17} b={680}>{d}</T><T x={x} y={250} s={13}>{z}</T></g>
      ))}
      {f.map(([n, x, y]) => <Box key={n} x={x - 80} y={y - 25} w={160} h={50} r={25} c="ink" f={0.06} s={14.5}>{n}</Box>)}
    </Draw>
  );
}

export function FuenfS() {
  const d = [['1', 'Sortieren', 'seiri', 'Selten benutzte Dinge entfernen;|Gegenstände markieren,|z. B. rote Aufkleber'], ['2', 'Ordnungsliebe', 'seiton', 'Aufenthaltsort des Gegenstands/|Artikels organisieren|und beschriften'], ['3', 'Sauberkeit', 'seido', 'Regelmäßig saubermachen']];
  return (
    <Draw w={1000} h={520} label="5S-Zyklus: Sortieren, Ordnungsliebe, Sauberkeit; Standardisieren stabilisiert die ersten drei; Disziplin kontrolliert die Beibehaltung und führt zurück zum Sortieren. Alle fünf dienen der Beseitigung von Verschwendung." src="PDF 202 · Folie 235 · BrFr08 · Zyklusstruktur erhalten">
      <rect x="4" y="4" width="992" height="512" rx="10" fill={tint('green', 0.09)} />
      <T x={500} y={32} s={20} b={720} c="green">Beseitigung von Verschwendung</T>
      {d.map(([n, t, j, e], i) => (
        <g key={n}>
          <Box x={78 + i * 298} y={62} w={262} h={158} c="teal" f={0.12} r={5} />
          <T x={96 + i * 298} y={96} a="start" s={36} b={740} c="teal">{n}</T><T x={128 + i * 298} y={96} a="start" s={19} b={700}>{t}</T>
          <T x={96 + i * 298} y={128} a="start" s={15} c="muted">({j})</T><T x={96 + i * 298} y={176} a="start" s={14}>{e}</T>
          {i < 2 && <L d={`M${342 + i * 298} 141 h30`} c="ink" w={2.6} to />}
          <L d={`M${209 + i * 298} 276 V226`} c="orange" w={2} dash to />
        </g>
      ))}
      <Box x={78} y={280} w={858} h={92} c="orange" f={0.16} r={5} />
      <T x={96} y={316} a="start" s={36} b={740} c="orange">4</T><T x={128} y={316} a="start" s={19} b={700}>Standardisieren / Regeln schaffen</T><T x={96} y={350} a="start" s={14}>Regeln zur Stabilisierung der ersten drei S</T><T x={428} y={316} a="start" s={15} c="muted">(seiketsu)</T>
      <L d="M940 141 H966 V326 H940" c="ink" w={2.6} to /><L d="M507 374 V404" c="ink" w={2.6} to />
      <Box x={78} y={408} w={858} h={92} c="accent" f={0.14} r={5} />
      <T x={96} y={444} a="start" s={36} b={740} c="accent">5</T><T x={128} y={444} a="start" s={19} b={700}>Disziplin</T><T x={218} y={444} a="start" s={15} c="muted">(shitsuke)</T><T x={96} y={478} a="start" s={14}>Regelmäßige Überprüfungen zur Kontrolle der Beibehaltung durchführen</T>
      <L d="M78 454 H36 V141 H74" c="ink" w={2.6} to />
    </Draw>
  );
}

/* ------------------------------------------------ 3 · Prozessanalyse */
const ruest = [
  ['Auftrag lesen', 0, 5, 'auftragsbezogen'], ['Weg zur Bereitstellung|des Rüstvorgangs', 0, 5, '', 'Durch räumliche Änderung reduzieren'], ['Bereiten der Werkzeuge', 0, 11, '', 'Durch Kanban reduzieren'], ['Weg zur Maschine', 0, 5, '', 'Durch räumliche Änderung reduzieren'],
  ['Rüsten', 1, 15], ['Werkzeugwechsel', 1, 9], ['Weg zum Prüfmittel und zurück', 0, 9, '', 'Durch räumliche Änderung reduzieren'], ['Prüfplan besorgen', 0, 8, '', 'Durch ortsnahe Bereitstellung entfallen lassen'],
  ['Prüfen', 0, 10, '100 % Kontrolle', 'Vorrichtung zur Selbstjustierung verwenden'], ['Nachjustieren', 0, 5, 'Geometrische Abweichungen', 'Vorgang entfällt'], ['Prüfen', 0, 8, '100 % Kontrolle', 'Vorgang entfällt'], ['Werkzeug wegräumen', 0, 10, '', 'Durch räumliche Änderung reduzieren'],
];

export function Ruestvorgang() {
  const X = v => 268 + v * 3.7;
  const zeilen = ruest.map((r, i) => ({ r, von: ruest.slice(0, i).reduce((a, b) => a + b[2], 0), y: 62 + i * 42 }));
  return (
    <Draw w={1000} h={646} label="Zeitband des Rüstvorgangs mit zwölf Schritten. Wertschöpfend sind nur Rüsten 15 Prozent und Werkzeugwechsel 9 Prozent, zusammen 24 Prozent; 76 Prozent sind nicht wertschöpfend." src="PDF 203 · Folie 236 · Baz03 · WS = wertschöpfend, NWS = nicht wertschöpfend · zeitliche Staffelung aus den Zeitanteilen gebildet">
      <T x={12} y={16} a="start" b={700}>Arbeitsschritt</T><T x={X(50)} y={16} b={700}>Zeitanteil</T><T x={660} y={16} a="start" b={700}>Problem</T><T x={740} y={16} a="start" b={700} c="green">→ Lösungsvorschlag</T>
      {[0, 25, 50, 75, 100].map(v => <g key={v}><L d={`M${X(v)} 40 V552`} c="line" w={1} /><T x={X(v)} y={34} s={12} c="muted">{v} %</T></g>)}
      {zeilen.map(({ r: [n, ws, z, p, l], von, y }, i) => {
        const weg = l === 'Vorgang entfällt'; const c = ws ? 'teal' : 'orange';
        return (
          <g key={i}>
            <T x={12} y={y} a="start" b={700} c="muted">{i + 1}</T><T x={38} y={y} a="start" s={n.includes('|') ? 13 : 14}>{n}</T>
            <rect x={X(von)} y={y - 14} width={z * 3.7} height="28" fill={weg ? 'var(--learning-sheet-bg)' : tint(c, ws ? 0.62 : 0.34)} stroke={col(c)} strokeWidth="1.5" strokeDasharray={weg ? '4 3' : undefined} />
            <T x={von > 78 ? X(von) - 6 : X(von + z) + 6} y={y} a={von > 78 ? 'end' : 'start'} s={13.5} b={700} c={c}>{z} %{ws ? ' WS' : ''}</T>
            {p && l ? <><T x={660} y={y - 8} a="start" s={13}>{p}</T><T x={660} y={y + 10} a="start" s={13.5} c="green" b={weg ? 700 : 550}>{`→ ${l}`}</T></> : p ? <T x={660} y={y} a="start" s={13}>{p}</T> : l ? <T x={660} y={y} a="start" s={13.5} c="green">{`→ ${l}`}</T> : <T x={660} y={y} a="start" s={13} c="muted">—</T>}
          </g>
        );
      })}
      <T x={12} y={594} a="start" b={720} s={16}>Summe 100 %</T>
      <rect x={X(0)} y="572" width={24 * 3.7} height="44" fill={tint('teal', 0.62)} /><rect x={X(24)} y="572" width={76 * 3.7} height="44" fill={tint('orange', 0.34)} />
      <T x={X(12)} y={594} s={15} b={740}>WS 24 %</T><T x={X(62)} y={594} s={18} b={740}>NWS 76 %</T>
    </Draw>
  );
}

const siebenM = [
  ['Mensch', ['Erfüllt er die Standards?', 'Arbeitseffizienz', 'Problembewusstsein', 'Verantwortungsbewusstsein'], ['Qualifikation, Erfahrung', 'Eignung des Arbeitsplatzes', 'Verbesserungspotenzial', 'soziales Umfeld, Gesundheit']],
  ['Maschine', ['Erfüllt sie die Forderungen der Produktion?', 'Erfüllt sie die Forderungen des Prozesses?', 'Schmierung, Inspektion/Wartung'], ['Anzahl ausreichend, Reihenfolge im Prozess?', 'Warum Maschinenstillstand?', 'Standort, Genauigkeit, Geräusche']],
  ['Material', ['Materialverschwendung?', 'Abweichungen bei Qualität, Qualitätsstandard?'], ['Höhe der Umlaufmenge', 'Materialart, Lagerung, Transport']],
  ['Methode', ['Standards, Änderung der Standards', 'Methodensicherheit, Effizienz', 'Reihenfolge/Anzahl der Arbeitsschritte'], ['Umgebungseinflüsse (Temperatur, Druck usw.)', 'Beleuchtung, Belüftung', 'Schnittstellen zu anderen Prozessen/Methoden']],
];

export function SiebenMCheckliste() {
  return (
    <figure className="v2-qm2-fig">
      <div className="v2-qm2-siebenm">
        {siebenM.map(([n, a, b]) => <section key={n}><h5>{n}</h5><ul>{a.map(q => <li key={q}>{q}</li>)}</ul><ul>{b.map(q => <li key={q}>{q}</li>)}</ul></section>)}
        <p>Laut Folie erweitert durch <strong>Management, Messbarkeit bzw. Mitwelt</strong>.</p>
      </div>
      <figcaption className="v2-qm2-cap"><i>Produktionsfaktoren und Aspekte der Qualitätsverbesserung · PDF 204 · Folie 237 · Benes, Groh 2012</i></figcaption>
    </figure>
  );
}

const sechsW = [
  ['I', 'Wer', ['Wer macht es?', 'Wer macht es gerade?', 'Wer soll es machen?', 'Wer kann es noch machen?', 'Wer soll es noch machen?', 'Wer macht die 3 Mu?']],
  ['II', 'Was', ['Was ist zu tun?', 'Was wird gerade getan?', 'Was sollte getan werden?', 'Was kann noch gemacht werden?', 'Was soll noch gemacht werden?', 'Welche 3 Mu werden gemacht?']],
  ['III', 'Wo', ['Wo soll es getan werden?', 'Wo wird es getan?', 'Wo sollte es getan werden?', 'Wo kann es noch gemacht werden?', 'Wo soll es noch gemacht werden?', 'Wo werden die 3 Mu gemacht?']],
  ['IV', 'Wann', ['Wann wird es gemacht?', 'Wann wird es wirklich gemacht?', 'Wann soll es gemacht werden?', 'Wann kann es sonst gemacht werden?', 'Wann soll es noch gemacht werden?', 'Gibt es die 3 Mu?']],
  ['V', 'Warum', ['Warum macht er es?', 'Warum soll es gemacht werden?', 'Warum soll es hier gemacht werden?', 'Warum wird es dann gemacht?', 'Warum wird es so gemacht?', 'Gibt es 3 Mu in der Art zu denken?']],
  ['VI', 'Wie', ['Wie wird es gemacht?', 'Wie wird es wirklich gemacht?', 'Wie soll es gemacht werden?', 'Kann diese Methode auch in anderen Bereichen angewendet werden?', 'Wie kann es noch gemacht werden?', 'Gibt es 3 Mu in der Methode?']],
];

export function SechsW() {
  return (
    <figure className="v2-qm2-fig">
      <div className="v2-qm2-sechsw">
        {sechsW.map(([r, w, q]) => <div key={w}><h5><span>{r}.</span> {w}</h5><ol>{q.map(f => <li key={f}>{f}</li>)}</ol></div>)}
      </div>
      <p className="v2-qm2-siebte"><span>Siebte Frage</span>„Wieso wird es nicht anders gemacht?“</p>
      <figcaption className="v2-qm2-cap">Frage 6 jeder Spalte richtet den Blick auf die 3 Mu. Die Agenda nennt eine 7W-Checkliste; die Detailfolie zeigt die 6W-Tabelle und ergänzt diese siebte Frage separat. <i>PDF 205 · Folie 238 · BrFr08</i></figcaption>
    </figure>
  );
}

/* ------------------------------------------------ 4 · Six Sigma */
export function StreuungSenken() {
  const faktor = (y, name) => (
    <g>
      <path d={`${glocke(200, y + 88, 38, 40, 3)} Z`} fill={col('red')} fillOpacity="0.14" stroke={col('red')} strokeWidth="1.8" />
      <path d={`${glocke(200, y + 88, 14, 76, 3)} Z`} fill={col('teal')} fillOpacity="0.24" stroke={col('teal')} strokeWidth="2.2" />
      <T x={200} y={y - 8} s={17} b={700}>{name}</T><T x={96} y={y + 60} s={13.5} c="red">Streuung</T>
    </g>
  );
  return (
    <Draw w={1000} h={500} label="Six Sigma setzt an der Streuung der 6M-Lenkungsfaktoren, der 6M-Störfaktoren und des Ergebnisses an. Breite Verteilungen werden schmal, der Ergebnisverlauf schwankt weniger." src="PDF 207 · Folie 240 · Benes, Groh 2011 · Kurven schematisch">
      {faktor(26, '6M-Lenkungsfaktoren')}{faktor(388, '6M-Störfaktoren')}
      <L d="M200 122 V182" c="ink" w={2.4} to /><L d="M200 366 V318" c="ink" w={2.4} to />
      <Chev x={60} y={188} w={290} h={124} k={42} c="orange" f={0.2} s={24}>Prozess</Chev>
      <rect x="364" y="184" width="256" height="132" fill={tint('ink', 0.04)} />
      <L d="M364 250 L384 192 L404 288 L426 206 L448 308 L470 216 L492 300 L514 198 L536 282 L560 212 L584 304 L610 240" c="red" w={1.8} />
      <L d="M364 250 L384 240 L404 259 L426 242 L448 260 L470 243 L492 257 L514 241 L536 256 L560 244 L584 258 L610 250" c="teal" w={3} />
      <T x={492} y={170} s={17} b={700}>Ergebnis</T><T x={492} y={336} s={14} b={650} c="teal">Verminderung der Streuung</T>
      <Box x={736} y={58} w={250} h={386} c="teal" f={0.14} r={6} /><T x={861} y={100} s={28} b={740} c="teal">Six Sigma</T>
      <T x={764} y={262} a="start" s={18} b={600} lh={1.72}>Kunde|DMAIC|Statistik – 6σ|Toolbox|Qualifizierung|und Rollen</T>
      <L d="M736 84 H320" c="teal" w={5} to /><L d="M736 420 H320" c="teal" w={5} to /><L d="M736 250 H626" c="teal" w={5} to />
      <T x={530} y={64} s={14} b={650} c="teal">Verminderung der Streuung</T><T x={530} y={440} s={14} b={650} c="teal">Verminderung der Streuung</T>
    </Draw>
  );
}

export function Dmaic() {
  const p = [['DEFINE', 'definieren', 'Definitionsphase'], ['MEASURE', 'messen', 'Messphase'], ['ANALYZE', 'analysieren', 'Analysephase'], ['IMPROVE', 'verbessern', 'Verbesserungsphase'], ['CONTROL', 'kontrollieren', 'Kontrollphase']];
  return (
    <Draw w={1000} h={214} label="DMAIC-Zyklus: Define, Measure, Analyze, Improve, Control und zurück zu Define. Die Messphase ist hervorgehoben." src="PDF 206, 208 · Folien 239, 241 · Pfei04">
      {p.map(([a, b, c], i) => (
        <g key={a}>
          <Chev x={8 + i * 194} y={i === 1 ? 8 : 20} w={208} h={i === 1 ? 142 : 118} k={28} first={!i} c={i === 1 ? 'orange' : 'teal'} f={i === 1 ? 0.3 : 0.12} />
          <T x={(i ? 124 : 104) + i * 194} y={52} s={18} b={740} c={i === 1 ? 'orange' : 'teal'}>{a}</T><T x={(i ? 124 : 104) + i * 194} y={80} s={15} b={600}>{b}</T><T x={(i ? 124 : 104) + i * 194} y={106} s={13.5}>{c}</T>
        </g>
      ))}
      <L d="M900 146 V188 H92 V144" c="ink" w={2.6} to />
    </Draw>
  );
}

export function SigmaShift() {
  const c = 500; const s = 60; const b = 350;
  return (
    <Draw w={1000} h={458} label="Normalverteilung zwischen unterer und oberer Grenze bei minus und plus 6 Sigma. Kurzfristig liegt der Mittelwert auf dem Sollwert, langfristig verschiebt er sich um bis zu 1,5 Sigma; bis zur Grenze bleiben 4,5 Sigma. Beide Ränder sind mit 3,4 ppm beschriftet." src="PDF 209 · Folie 242 · Ren03 · Profile schematisch, keine berechneten Dichten">
      <rect x="140" y="62" width="720" height={b - 62} fill={tint('green', 0.07)} /><rect x="30" y="62" width="110" height={b - 62} fill={tint('red', 0.09)} /><rect x="860" y="62" width="110" height={b - 62} fill={tint('red', 0.09)} />
      {[-90, 90].map(d => <path key={d} d={glocke(c + d, b, s, 208, 4.6)} fill={col('orange')} fillOpacity="0.1" stroke={col('orange')} strokeWidth="2" strokeDasharray="7 5" />)}
      <path d={glocke(c, b, s, 208, 4.6)} fill={col('teal')} fillOpacity="0.2" stroke={col('teal')} strokeWidth="3" />
      <L d={`M140 52 V${b} M860 52 V${b}`} c="red" w={3} /><T x={140} y={36} s={15} b={700} c="red">Untere Grenze</T><T x={860} y={36} s={15} b={700} c="red">Obere Grenze</T>
      <L d={`M500 48 V${b}`} c="ink" w={2} /><T x={500} y={32} s={16} b={720}>Sollwert</T>
      <L d={`M410 76 V${b} M590 76 V${b}`} c="orange" dash />
      <L d="M498 88 H412" c="orange" w={2} from to /><L d="M502 88 H588" c="orange" w={2} from to /><T x={404} y={88} a="end" s={14} b={650} c="orange">Shift −1,5σ</T><T x={598} y={88} a="start" s={14} b={650} c="orange">Shift +1,5σ</T>
      <T x={500} y={292} s={14} b={700} c="teal">kurzfristig</T><T x={262} y={214} s={14} b={650} c="orange">Langfristig|1,5σ Shift</T><T x={738} y={214} s={14} b={650} c="orange">Langfristig|1,5σ Shift</T>
      <L d="M592 296 H858" c="ink" w={2.2} from to /><T x={762} y={280} s={17} b={740}>4,5σ</T><L d="M408 296 H142" c="ink" w={2.2} from to /><T x={238} y={280} s={17} b={740}>4,5σ</T>
      <L d={`M30 ${b} H972`} c="ink" to />
      {Array.from({ length: 13 }, (_, i) => i - 6).map(v => <g key={v}><L d={`M${c + v * s} ${b} v8`} c="ink" /><T x={c + v * s} y={b + 23} s={14}>{v ? `${v}σ`.replace('-', '−') : '0'}</T></g>)}
      <L d="M142 408 H858" c="teal" w={2.4} from to /><rect x="466" y="393" width="68" height="30" fill="var(--learning-sheet-bg)" /><T x={500} y={408} s={18} b={740} c="teal">±6σ</T>
      <T x={78} y={408} s={17} b={740} c="red">3,4 ppm</T><T x={922} y={408} s={17} b={740} c="red">3,4 ppm</T>
    </Draw>
  );
}

export function SigmaNiveau() {
  const r = [['1', '691.462,0', 691462, '30,85375'], ['2', '308.538,0', 308538, '69,14625'], ['3', '066.807,0', 66807, '93,31928'], ['4', '006.210,0', 6210, '99,37903'], ['5', '000.233,0', 233, '99,97673'], ['6', '000.003,4', 3.4, '99,99966'], ['7', '000.000,019', 0.019, '99,9999981']];
  const X = v => 250 + (Math.log10(v) + 2) * 60;
  return (
    <Draw w={1000} h={400} label={`Sigma-Level und Fehleranteil pro Million Einheiten: ${r.map(q => `${q[0]} Sigma ${q[1]}, fehlerfrei ${q[3]} Prozent`).join('; ')}.`} src="Sigma-Level bewertet die Prozessqualität · PDF 210 · Folie 243 · Ren03 · Zahlen wie gedruckt; Balken auf logarithmischer Skala als eigene Darstellung">
      <T x={40} y={16} b={700}>Sigma</T><T x={226} y={16} a="end" b={700}>Fehler pro Mio.</T><T x={490} y={16} b={700}>Fehleranteil, jede Teilung = Faktor 10</T><T x={984} y={16} a="end" b={700}>fehlerfreie Einheiten in %</T>
      {[-2, -1, 0, 1, 2, 3, 4, 5, 6].map(e => <g key={e}><L d={`M${X(10 ** e)} 38 V370`} c="line" w={1} /><T x={X(10 ** e)} y={386} s={12} c="muted">{(10 ** e).toLocaleString('de-DE')}</T></g>)}
      {r.map(([s, f, v, g], i) => {
        const y = 62 + i * 45; const hot = s === '6';
        return <g key={s}>{hot && <rect x="6" y={y - 21} width="988" height="42" fill={tint('teal', 0.16)} />}<T x={40} y={y} s={24} b={740} c={hot ? 'teal' : 'ink'}>{`${s}σ`}</T><T x={226} y={y} a="end" s={16} b={620}>{f}</T><rect x={250} y={y - 11} width={X(v) - 250} height="22" fill={col(hot ? 'teal' : 'red')} fillOpacity={hot ? 0.75 : 0.5} /><T x={984} y={y} a="end" s={16} b={620}>{g}</T></g>;
      })}
    </Draw>
  );
}

export function Fehlerquoten() {
  const r = [['Verlorene Postsendungen', '20.000', 'pro Stunde', '7', 'pro Stunde'], ['Unsauberes Trinkwasser', '15 Minuten', 'pro Tag', '1,8 Minuten', 'pro Jahr'], ['Falsche Rezepte', '200.000', 'pro Jahr', '68', 'pro Jahr'], ['Inkorrekte Operationen', '5.000', 'pro Woche', '1,7', 'pro Woche']];
  return (
    <figure className="v2-qm2-fig">
      <table className="v2-qm2-quoten">
        <thead><tr><td /><th scope="col">Niveau 3,8σ<small>Fehleranteil 1 %</small></th><th scope="col">Niveau 6σ<small>Fehleranteil 0,00034 %</small></th></tr></thead>
        <tbody>{r.map(([n, a, ae, b, be]) => <tr key={n}><th scope="row">{n}</th><td><b>{a}</b> {ae}</td><td><b>{b}</b> {be}</td></tr>)}</tbody>
      </table>
      <figcaption className="v2-qm2-cap"><i>Fehlerquoten: Beispiele aus Gesamtsicht in Deutschland gemäß Quelle, keine aktuellen Statistiken · PDF 211 · Folie 244 · Top04</i></figcaption>
    </figure>
  );
}

export function CtqBaum() {
  const d = [
    ['Echtzeiterfassung und|Auswertung von|Qualitätsdaten', [['Nachträgliche u. nicht kontinu-|ierliche Dokumentation', 'Zeit', 'Daten- bzw.|Informationsgewinn'], ['Keine zeitnahe|Ergebniserfassung', 'Zeit', 'Daten- bzw.|Informationsgewinn']]],
    ['Qualitätsdatenerfassung|systemorientiert', [['Unvollständige|Informationen', 'Anzahl der|Daten eingehend', 'Daten- bzw.|Informationsgewinn'], ['Manuelle Papierablage', 'El. Daten-|speicherung', 'Archivierung|der Dokumente']]],
    ['Ergebniserfassung und|Archivierung aller|Prüfergebnisse', [['Dezentrale Speicherung der|digital. Informationen', 'Zentrale|Datenbank', 'Speicherort'], ['Administrativer Aufwand', 'Zeit', 'Datenübertragung/|-digitalisierung']]],
    ['Statische Prozess-|steuerung anhand von|Qualitätsdaten', [['Verzögerte Prozesssteuerung|durch man. Datenerfassung', 'Zeit', 'Zeitnahe Datenerfassungs-|u. Digitalisierungsmethode']]],
    ['Eskalationsmanagement|(Warn- und Eingreifgrenze)', [['Keine schnelle|Reaktionsmöglichkeit', 'Zeit', 'Zeitnahe Datenerfassungs-|u. Digitalisierungsmethode']]],
  ];
  const start = d.map((_, i) => d.slice(0, i).reduce((a, q) => a + q[1].length * 64 + 12, 58));
  return (
    <Draw w={1000} h={632} label="CTQ-Treiberbaum von der Kundenforderung Aktuelle Prozesssteuerung über fünf Treiber und acht CTQ-Merkmale zu Messgrößen und Zielen." src="PDF 212 · Folie 245 · Benes, Groh 2014">
      {[['Forderung', 62], ['Treiber', 240], ['CTQ-Merkmal', 484], ['Messgröße', 694], ['Ziel', 892]].map(([n, x]) => <T key={n} x={x} y={18} s={15} b={720} c="muted">{n}</T>)}
      <rect x="606" y="36" width="392" height="590" fill={tint('teal', 0.08)} />
      {d.map(([t, m], i) => {
        const y0 = start[i]; const my = y0 + (m.length * 64 - 10) / 2;
        return (
          <g key={t}>
            <L d={`M114 330 C134 330 126 ${my} 144 ${my}`} c="orange" to />
            <Box x={148} y={my - 34} w={186} h={68} c="orange" f={0.14} s={13}>{t}</Box>
            {m.map(([a, b, c], k) => {
              const y = y0 + k * 64 + 27;
              return <g key={k}><L d={`M334 ${my} C352 ${my} 346 ${y} 368 ${y}`} c="orange" to /><Box x={372} y={y - 25} w={222} h={50} c="ink" f={0.05} s={13}>{a}</Box><L d={`M594 ${y} H624`} c="teal" to /><Box x={628} y={y - 25} w={132} h={50} c="teal" f={0.24} s={13}>{b}</Box><L d={`M760 ${y} H790`} c="teal" to /><T x={892} y={y} s={13} b={620}>{c}</T></g>;
            })}
          </g>
        );
      })}
      <Box x={8} y={250} w={106} h={160} c="ink" f={0.12} s={14}>Kunden-|forderung:|Aktuelle|Prozess-|steuerung</Box>
    </Draw>
  );
}

export function Prozesslandkarte() {
  const r = [
    ['Lötpastendruck', 1, 'Leiterplatte|Lötpaste', '', 'Lp-Marken|Schablone|Temperatur', 'Arbeitsanweisung', 'Regelkarte Lötpastendruck'],
    ['SMT-Automaten-|bestückung', 1, 'Bauteile', 'Bestück.-pro.|BE-Nachversorg.', 'Druckluft|Wartungszustand', 'Arbeitsanweisung', 'Rüstkontrolldaten'],
    ['Reflowlöten', 1, 'Hilfsstoffe', 'Lötprofil/Programm', 'Wartungsstand|Ofen-|verschmutzung', '', 'Lötqualität'],
    ['SPC-Prüfung', 0, 'Kontrollfolie', 'Regelkreisinfo', '', 'Prüfanweisung', 'Prüfergebnis|Regelkreisinfo an SMD-|Siebdruck, ggf. Linienstop'],
    ['THT-Bestückung', 1, 'Bauteile', '', 'Mitarbeiter', 'Roy.-Prog.|Bestückungs-|anweisung', 'Bestückungsqualität'],
    ['Schwalllöten', 1, 'Hilfsstoffe|Lötmaske', 'Lötparameter|Parameter für|Hilfsstoffe', 'Wartungszustand', '', 'Lötqualität'],
    ['ICT-Prüfung', 0, '', 'Lötprogramm', 'Adapter|Netzwerk', '', 'go/nogo|Fehleranzahl|Fehlerzettel|Diagnoseergebnis'],
  ];
  const Y = i => 124 + i * 104 + (i ? 34 : 0);
  const sp = [['□', 'Material', 18], ['○', 'Prozessparameter', 134], ['⇧', 'Störgrößen', 296], ['★', 'Arbeitsanweisung', 432]];
  return (
    <Draw w={1000} h={846} label="Prozesslandkarte der Leiterplattenfertigung mit sieben Schritten, ihren Materialien, Prozessparametern, Störgrößen, Arbeitsanweisungen und Ergebnissen. Die SPC-Prüfung meldet Regelkreisinfo an den Lötpastendruck zurück." src="PDF 213 · Folie 246 · Pea02 · WS wertschöpfend, NWS nicht wertschöpfend · Abkürzungen nach Quelle · „—“: kein Eintrag">
      {sp.map(([s, n, x]) => <T key={n} x={x} y={20} a="start" s={14} b={700}>{`${s} ${n}`}</T>)}<T x={682} y={20} s={14} b={700}>Schritt</T><T x={806} y={20} a="start" s={14} b={700}>Ergebnis / Ausgang</T>
      <L d={`M682 70 V${Y(6)}`} c="ink" w={5} />
      {r.map(([n, ws, ...z], i) => {
        const y = Y(i); const c = ws ? 'teal' : 'orange';
        return (
          <g key={n}>
            {i > 0 && <L d={`M14 ${y - 54} H574 M796 ${y - 54} H986`} c="line" w={1} />}
            {sp.map(([, , x], k) => <T key={x} x={x} y={y} a="start" s={13} lh={1.4} c={z[k] ? 'ink' : 'muted'}>{z[k] || '—'}</T>)}
            <L d={`M560 ${y} H586`} c={c} w={2.4} to />
            <Box x={590} y={y - 34} w={184} h={68} c={c} f={0.2} r={4} /><T x={682} y={y - 9} s={15} b={700} c={c}>{n}</T><T x={682} y={y + 20} s={12.5} b={650} c={c}>{ws ? 'WS' : 'NWS'}</T>
            <L d={`M774 ${y} H798`} c={c} w={2.4} to /><T x={806} y={i ? y : y - 42} a="start" s={13.5} lh={1.34}>{z[4]}</T>
          </g>
        );
      })}
      <L d={`M984 ${Y(3)} H992 V48 H682 V86`} c="orange" w={2.4} dash to />
      <rect x="806" y="102" width="118" height="72" fill={tint('teal', 0.07)} /><L d="M806 108 H924 M806 168 H924" c="red" w={1.8} /><L d="M806 138 H924" c="teal" w={2} dash />
      <T x={930} y={108} a="start" s={13} c="red">180 oben</T><T x={930} y={138} a="start" s={13} b={700} c="teal">150 Ziel</T><T x={930} y={168} a="start" s={13} c="red">120 unten</T>
      <T x={806} y={186} a="start" s={12.5} c="muted">Regelgröße, ohne Einheit</T>
    </Draw>
  );
}

export function LoetGraete() {
  return (
    <Graete
      w={1000} h={600} kopf="zu geringe|Ausbeute bei|der Leiter-|platten-|Produktion" label="Fischgräte zur geringen Ausbeute bei der Leiterplattenproduktion mit Methode, Mensch, Mitwelt, Material und Maschine samt Ursachen und Unterursachen."
      cap="Links die Ursachen, rechts die Wirkung. Der linke Zweig unter Methode trägt in der Quelle nur die Unterursachen „Hand“ und „Automatisch“, keine eigene Beschriftung." src="PDF 214 · Folie 247 · Benes, Groh 2011"
      ribs={[
        { n: 'Methode', x: 330, up: true, c: 'accent', l: [{ t: '', sub: ['Hand', 'Automatisch'] }], r: [{ t: 'Löten', sub: ['Schwall', 'Reflow'] }] },
        { n: 'Mensch', x: 700, up: true, c: 'purple', l: ['Gruppenarbeit', 'Abteilung Training'], r: ['Abteilung|Löten', 'Abteilung|Testen'] },
        { n: 'Mitwelt', x: 270, c: 'green', l: ['Temperatur', 'Luftfeuchte'], r: ['Feiertag', 'Kurzarbeit'] },
        { n: 'Material', x: 560, c: 'orange', l: [{ t: 'Bauelemente', sub: ['fehlen', 'falsch'] }], r: ['Leiterplatten'] },
        { n: 'Maschine', x: 850, c: 'teal', l: [{ t: 'Tester', sub: ['Aufnahme', 'Programm'] }], r: ['Reflowofen', 'Siebdrucker'] },
      ]}
    />
  );
}

/* ------------------------------------------------ 5 · Leistungsarten */
function Lf({ x, y, n }) {
  const i = <tspan dy="5" fontSize="12">{n}</tspan>;
  return <text x={x} y={y} fontSize="18" fontWeight="650" fill={txt('ink')}>L{i}<tspan dy="-5"> = t</tspan>{i}<tspan dy="-5"> × K</tspan>{i}</text>;
}

export function Leistungsarten() {
  const a = [['Nutzleistung', 'green', 'Der wertschöpfende Prozess', 'z. B. Fräsen, Montieren, Bestellung aufnehmen', 'Nutz'], ['Stützleistung', 'teal', 'Notwendige unterstützende Prozesse', 'z. B. Entspanen, Ausrichten, Ablage', 'Stütz'], ['Blindleistung', 'orange', 'Nicht geplant und nicht werterhöhend', 'z. B. stehende Maschine, verkehrte Tätigkeit', 'Blind'], ['Fehlleistung', 'red', 'Nicht geplant und nicht werterhöhend', 'z. B. Kosten für Nacharbeit, Ausschuss,|Rückrufaktionen, Reklamation']];
  const y = [62, 172, 292, 402];
  const band = (d, c) => <path d={d} fill="none" stroke={col(c)} strokeOpacity="0.32" strokeWidth="30" />;
  return (
    <Draw w={1000} h={464} label="Leistungskriterien: geplant und werterhöhend ist Nutzleistung, geplant und nicht werterhöhend ist Stützleistung, beide optimierbar. Nicht geplant und nicht werterhöhend sind Blindleistung und Fehlleistung, beide vermeidbar." src="PDF 217–218 · Folien 250–251 · Benes, Groh 2014 · Bandbreiten ohne Mengenaussage">
      <rect x="0" y="8" width="1000" height="218" fill={tint('teal', 0.07)} /><rect x="0" y="238" width="1000" height="218" fill={tint('red', 0.08)} />
      <T x={982} y={117} r={90} s={15} b={700} c="teal">optimierbar</T><T x={982} y={347} r={90} s={15} b={700} c="red">vermeidbar</T>
      {band('M118 117 C170 117 150 62 210 62 H372', 'green')}{band('M118 117 C170 117 150 172 210 172 H372', 'teal')}
      {band('M118 347 H214 C330 347 320 292 372 292', 'orange')}{band('M118 347 H214 C330 347 320 402 372 402', 'red')}
      <Box x={14} y={86} w={108} h={62} c="teal" s={17}>geplant</Box><Box x={14} y={316} w={108} h={62} c="red" s={16}>nicht|geplant</Box>
      <T x={258} y={62} b={650}>werterhöhend</T><T x={258} y={172} b={650}>nicht werterhöhend</T><T x={222} y={347} b={650}>nicht werterhöhend</T>
      {a.map(([n, c, d, z, k], i) => (
        <g key={n}>
          <Box x={372} y={y[i] - 32} w={150} h={64} c={c} f={0.28} s={18} tc="ink">{n}</Box>
          <T x={544} y={y[i] - 26} a="start" s={15} b={650}>{d}</T><T x={544} y={y[i] + (k ? 0 : 6)} a="start" s={13.5} c="muted">{z}</T>
          {k ? <Lf x={544} y={y[i] + 34} n={k} /> : <T x={544} y={y[i] + 36} a="start" s={13} c="muted">keine zusätzliche Formel abgedruckt</T>}
        </g>
      ))}
    </Draw>
  );
}

export function BruchBild() {
  const teile = [['Nutzleistung', 'green', 250], ['Stützleistung', 'teal', 118], ['Fehlleistung', 'red', 112], ['Blindleistung', 'orange', 112]];
  let x = 20;
  return (
    <Draw w={640} h={186} min={560} label="Prozesswirkungsgrad als Verhältnis: oben nur die Nutzleistung, unten Nutz-, Stütz-, Fehl- und Blindleistung zusammen." src="Eigene Veranschaulichung der Formel · Längen ohne Messwert">
      <rect x="20" y="16" width="250" height="52" fill={tint('green', 0.42)} /><T x={145} y={42} s={16} b={680}>Nutzleistung</T>
      <L d="M12 86 H628" c="ink" w={3} />
      {teile.map(([n, c, w]) => { const q = x; x += w; return <g key={n}><rect x={q} y="104" width={w - 2} height="52" fill={tint(c, 0.42)} /><T x={q + w / 2} y={130} s={15} b={620}>{n}</T></g>; })}
    </Draw>
  );
}

export function Prozesskette() {
  const w = [['0,9', 100, 90], ['0,8', 90, 72], ['0,9', 72, 64.8]];
  const H = v => v * 1.9; const m = 128;
  return (
    <Draw w={1000} h={286} label="Kette aus drei Teilprozessen mit den Wirkungsgraden 0,9, 0,8 und 0,9. Aus 100 Prozent werden 90, dann 72, am Ende 64,8 Prozent; das Produkt ist 0,648." src="Eigenes Rechenbeispiel zur Multiplikationsregel der Folie 252 · keine Werte der Quelle">
      <rect x="10" y={m - H(100) / 2} width="110" height={H(100)} fill={tint('teal', 0.4)} /><T x={65} y={m} s={20} b={720}>100 %</T>
      {w.map(([e, a, b], i) => {
        const x = 120 + i * 262;
        return (
          <g key={i}>
            <path d={`M${x} ${m - H(a) / 2} L${x + 152} ${m - H(b) / 2} V${m + H(b) / 2} L${x} ${m + H(a) / 2} Z`} fill={tint('orange', 0.24)} />
            <T x={x + 76} y={m - 14} s={15} b={600}>Teilprozess {i + 1}</T><T x={x + 76} y={m + 14} s={20} b={740} c="orange">{`η = ${e}`}</T>
            <rect x={x + 152} y={m - H(b) / 2} width="110" height={H(b)} fill={tint('teal', 0.4)} /><T x={x + 207} y={m} s={20} b={720}>{`${String(b).replace('.', ',')} %`}</T>
          </g>
        );
      })}
      <T x={500} y={262} s={20} b={720}>0,9 · 0,8 · 0,9 = 0,648</T>
    </Draw>
  );
}

/* ------------------------------------------------ 6 · Qualitätskosten */
export function BabynahrungWeg() {
  return (
    <ol className="v2-qm2-weg">
      <li><strong>Ausgangslage und Ziel</strong>Hohe Anforderungen an die Qualität der Babynahrung verursachen <b>sehr hohe Qualitätskosten</b>. Ziel: <b>Qualitätskosten ohne Einbußen an der Qualität senken</b>.</li>
      <li data-sackgasse=""><strong>Kostenanalyse</strong>Eine Kostenanalyse aller im Produktionsbereich aufgetretenen Qualitätskosten lieferte wegen der Komplexität der wechselseitigen Abhängigkeiten <b>kein befriedigendes Ergebnis</b>.</li>
      <li><strong>Prozesswirkungsgradanalyse</strong>Daher wurde sie eingesetzt: einzelne Schritte anhand der definierten Prozesslandkarte analysieren, Daten erfassen und auswerten.</li>
    </ol>
  );
}

const konto = [
  ['Nutzleistung', 'green', null, [['Abfüllung', '23.104', '—', '66,97', '38.988,00']]],
  ['Stützleistung', 'teal', ['4.516', '100,00', '13,09', '7.480,14'], [['Rüsten', '350', '7,75', '1,02', '590,63'], ['Reinigung', '1.160', '25,69', '3,36', '1.957,50'], ['Formatwechsel', '670', '14,84', '1,94', '1.130,63'], ['Produktwechsel', '720', '15,94', '2,09', '1.215,00'], ['Rollenwechsel', '866', '19,18', '2,51', '1.461,38'], ['Qualitätsprüfung', '750', '16,60', '2,17', '1.125,00']]],
  ['Blindleistung', 'orange', ['3.830', '100,00', '11,10', '6.463,13'], [['Kein Produkt', '60', '1,57', '0,17', '101,25'], ['Kein Packstoff', '0', '0,00', '0,00', '0,00'], ['Kein Auftrag', '3.770', '98,43', '10,93', '6.361,88']]],
  ['Fehlleistung', 'red', ['3.050', '100,00', '8,84', '5.146,88'], [['Technische Störung', '2.180', '71,48', '6,32', '3.678,75'], ['Stillstand', '870', '28,52', '2,52', '1.468,13']]],
];
const zahl = s => Number(s.replace(/\./g, '').replace(',', '.'));

export function Leistungskonto() {
  const anteil = konto.map(([n, c, s, p]) => [n, c, s ? s[2] : p[0][3]]);
  return (
    <figure className="v2-qm2-fig">
      <div className="v2-qm2-eta">
        <p><b>η<sub>p</sub> = 0,67</b></p>
        <div>
          <div className="v2-qm2-eta__band" role="img" aria-label={anteil.map(([n, , v]) => `${n} ${v} Prozent`).join(', ')}>{anteil.map(([n, c, v]) => <span key={n} style={{ flexGrow: zahl(v), background: tint(c, 0.6) }} />)}</div>
          <ul>{anteil.map(([n, c, v]) => <li key={n}><i style={{ background: tint(c, 0.6) }} />{n} <b>{v} %</b></li>)}</ul>
        </div>
      </div>
      <ReadingWindow className="overflow-x-auto">
        <table className="v2-qm2-konto">
          <thead><tr><th scope="col">Position</th><th scope="col">Zeit (min)</th><th scope="col">Leistung (%) innerhalb der Art</th><th scope="col">Gesamt (%)</th><th scope="col" aria-label="Anteil an der Gesamtzeit als Balken" /><th scope="col">Kosten (€)</th></tr></thead>
          {konto.map(([n, c, s, p]) => (
            <tbody key={n}>
              <tr className="v2-qm2-konto__art"><th scope="rowgroup" colSpan={6} style={{ color: txt(c) }}>{n}</th></tr>
              {p.map(q => <tr key={q[0]}><th scope="row">{q[0]}</th><td>{q[1]}</td><td>{q[2]}</td><td>{q[3]}</td><td><i style={{ width: `${zahl(q[3])}%`, background: tint(c, 0.6) }} /></td><td>{q[4]}</td></tr>)}
              {s && <tr className="v2-qm2-konto__summe"><th scope="row">Summe</th><td>{s[0]}</td><td>{s[1]}</td><td>{s[2]}</td><td><i style={{ width: `${zahl(s[2])}%`, background: tint(c, 0.6) }} /></td><td>{s[3]}</td></tr>}
            </tbody>
          ))}
          <tfoot><tr><th scope="row">Summe gesamt</th><td>34.500</td><td>100,00</td><td>100,00</td><td /><td>58.078,15</td></tr></tfoot>
        </table>
      </ReadingWindow>
      <figcaption className="v2-qm2-cap"><i>Leistungsanteile im Abfüllprozess · PDF 220–221 · Folien 253–254 · BESC05 · gedruckte Originalwerte; Balkenlänge = Anteil an der Gesamtzeit</i></figcaption>
    </figure>
  );
}

const anlagen = [
  ['Rovema', '30', '50,70', [['Begasung', '30', '50,70']]],
  ['Kartonierer', '590', '997,10', [['Auslauf', '70', '118,30'], ['Offene Laschen', '50', '84,50'], ['Faltschachtel', '370', '625,30'], ['Einschub', '100', '169,00']]],
  ['Transnova', '1.140', '1.926,60', [['Sonstiges', '170', '287,30'], ['Tray offen', '30', '50,70'], ['Abzug', '820', '1.385,80'], ['Feineinstellung', '50', '84,50'], ['Kartonhalterung', '10', '16,90'], ['Stapler', '60', '101,40']]],
  ['Pagomat', '420', '709,80', [['Stempelwechsel', '30', '50,70'], ['Etikettieren', '10', '16,90'], ['Störung', '330', '557,70'], ['Tintenstrahler', '50', '84,50']]],
];

export function StoerungsAnalyse() {
  return (
    <figure className="v2-qm2-fig">
      <ol className="v2-qm2-anlagen">
        {anlagen.map(([n, z, k, p]) => (
          <li key={n}>
            <header><strong>{n}</strong><span><b>{k} €</b> {z} min</span></header>
            <div className="v2-qm2-anlagen__saeule" aria-hidden="true"><i style={{ height: `${(zahl(k) / 1926.6) * 100}%` }} /></div>
            <ul>{p.map(([q, m, e]) => <li key={q} data-hot={q === 'Abzug' ? '' : undefined}><span>{q}</span><b>{e} €</b><small>{m} min</small><i style={{ width: `${(zahl(e) / 1385.8) * 100}%` }} /></li>)}</ul>
          </li>
        ))}
      </ol>
      <figcaption className="v2-qm2-cap">Anlagen in der Reihenfolge des Abfüllprozesses; Säulen vergleichen die Kosten je Anlage, Balken die Positionen über alle Anlagen. <i>Analyse der Position technische Störung · PDF 222–223 · Folien 255–256 · BESC05</i></figcaption>
    </figure>
  );
}

export function AbzugAbwaegung() {
  return (
    <div className="v2-qm2-abzug">
      <p className="v2-qm2-abzug__wert"><strong>Abzug Transnova</strong>1.385,80 €</p>
      <div><strong>Gründe für mangelhafte Funktion des Abzugs</strong><p>Die Ursache-Wirkungs-Analyse lieferte:</p><ul><li>Schlechte Positionierung des Kartons in der Führung.</li><li>Unsaubere Stanzung.</li></ul></div>
      <div><strong>Darstellung in der Kosten-Nutzen-Analyse</strong>
        <dl><div><dt>Aufwand</dt><dd>Höhere Einkaufspreise für exakte Kartonstanzung.</dd></div><div><dt>Nutzen</dt><dd>Monetär bewertete Auswirkungen der Fehlerbeseitigung.</dd></div></dl>
        <p>Betrachtet wird das Verhältnis des höheren Einkaufspreises für Kartons zur Vermeidung der Fehlerkosten beim Abzug Transnova.</p>
      </div>
    </div>
  );
}

export function NeunTeilprozesse() {
  const d = [['Hesser A', 60, 65, 66, 72], ['Hesser B', 66, 65, 68, 71], ['Hesser C', 48, 54, 58, 61], ['Hesser 4', 38, 48, 52, 55], ['Rovema A+B', 70, 65, 68, 67], ['MKA', 60, 67, 68, 65], ['Rundo', 48, 47, 54, 54], ['Höller 1', 63, 60, 67, 66], ['Höller 3', 63, 60, 67, 68]];
  return (
    <Draw w={1000} h={560} label={`Prozesswirkungsgrad 2000 bis 2003 in Prozent: ${d.map(q => `${q[0]} ${q.slice(1).join(', ')}`).join('; ')}.`} cap="Zeitliche Veränderung des Prozesswirkungsgrades ηpl (%) von neun Teilprozessen, alle Felder auf derselben Skala von 35 bis 80." src="PDF 225 · Folie 258 · BESC05 · aus kalibrierter Rastergrafik rekonstruiert, auf ganze Prozentpunkte gerundet; etwa 1 Prozentpunkt Unsicherheit">
      {d.map(([n, ...v], i) => {
        const x0 = 14 + (i % 3) * 334; const y0 = 6 + Math.floor(i / 3) * 186;
        const X = k => x0 + 54 + k * 72; const Y = q => y0 + 152 - ((q - 35) / 45) * 112;
        return (
          <g key={n}>
            <rect x={x0} y={y0} width="306" height="176" fill={tint('ink', 0.035)} />
            {[40, 60, 80].map(q => <g key={q}><L d={`M${x0 + 30} ${Y(q)} H${x0 + 296}`} c="line" w={1} /><T x={x0 + 25} y={Y(q)} a="end" s={12} c="muted">{q}</T></g>)}
            <T x={x0 + 30} y={y0 + 16} a="start" s={16} b={720}>{n}</T>
            <L d={v.map((q, k) => `${k ? 'L' : 'M'}${X(k)} ${Y(q)}`).join(' ')} c="teal" w={2.6} />
            {v.map((q, k) => <g key={k}><circle cx={X(k)} cy={Y(q)} r="4.5" fill={col('teal')} /><T x={X(k)} y={Y(q) - 14} s={13.5} b={700}>{q}</T><T x={X(k)} y={y0 + 165} s={12} c="muted">{2000 + k}</T></g>)}
          </g>
        );
      })}
    </Draw>
  );
}

/* ------------------------------------------------ 7 · Strategien */
export function Steuerung({ art }) {
  const kb = art === 'kanban';
  const s = ['Rohmaterial', 'Roh-|bearbeitung', 'Fein-|bearbeitung', 'Vormontage', 'Endmontage'];
  const X = i => 14 + i * 196;
  return (
    <Draw
      w={1000} h={302} label={kb ? 'Kanban: Material läuft vorwärts von Rohmaterial bis Fertiglager; Rückinformation läuft von jedem Zwischenlager zur vorgelagerten Stufe. Die zentrale Steuerung informiert nur die Endmontage, das Fertiglager meldet zurück.' : 'Klassische PPS: Die zentrale Produktionssteuerung greift in alle fünf Stufen ein; alle Stufen und das Fertiglager melden zurück.'}
      src={kb ? 'PDF 231 · Folie 264 · GiKa07 · Zwischenlager zwischen den Prozessstufen' : 'PDF 230 · Folie 263 · GiKa07 · Zwischenlager als Dreiecke'}
    >
      <Box x={14} y={8} w={972} h={48} c={kb ? 'muted' : 'orange'} f={kb ? 0.05 : 0.2} dash={kb} s={17}>Zentrale Produktionssteuerung</Box>
      {s.map((n, i) => {
        const x = X(i); const last = i === 4;
        return (
          <Fragment key={n}>
            {!kb && <><L d={`M${x + 34} 58 V146`} c="orange" w={2.2} dash to /><L d={`M${x + 76} 148 V60`} c="accent" w={2} to />{i === 0 && <><T x={x + 28} y={98} r={-90} s={13} c="orange">Eingriff</T><T x={x + 92} y={102} r={-90} s={13} c="accent">Meldung</T></>}</>}
            {kb && last && <><L d={`M${x + 54} 58 V146`} c="orange" w={2.2} dash to /><T x={x + 46} y={102} a="end" s={13} c="orange">Information</T></>}
            <Box x={x} y={150} w={110} h={58} c="ink" f={0.09}>{n}</Box>
            <L d={`M${x + 110} 179 h16`} c="ink" w={3} to /><path d={`M${x + 128} 204 L${x + 151} 158 L${x + 174} 204 Z`} fill={tint('teal', 0.24)} stroke={col('teal')} strokeWidth="1.6" />
            {!last && <L d={`M${x + 172} 179 h20`} c="ink" w={3} to />}
            {kb && !last && <L d={`M${x + 151} 208 V244 H${x + 55} V212`} c="orange" w={3} to />}
          </Fragment>
        );
      })}
      <L d={`M${X(4) + 151} 156 V60`} c="accent" w={2.2} to /><T x={X(4) + 142} y={102} a="end" s={13} c="accent">Meldung</T><T x={X(4) + 151} y={222} s={13} b={650} c="teal">Fertiglager</T>
      {kb && <T x={X(0) + 103} y={258} s={13} b={650} c="orange">Rückinformation</T>}
      {!kb && <T x={X(0) + 151} y={222} s={13} c="teal">Zwischenlager</T>}
      <L d="M14 286 H70" c="ink" w={3} to /><T x={80} y={286} a="start" s={13.5}>Material</T>
      {kb ? <><L d="M240 286 H184" c="orange" w={3} to /><T x={250} y={286} a="start" s={13.5}>Information läuft dem Material entgegen</T></> : <><L d="M184 286 H240" c="orange" w={2.2} dash to /><T x={250} y={286} a="start" s={13.5}>zentraler Eingriff in jede Stufe</T></>}
    </Draw>
  );
}

export function PpsKanbanKontrast() {
  const r = [['Material- und Informationsfluss', 'gleichgerichtet', 'gegenläufig'], ['Produktion', 'planbezogen', 'kundenauftragsbezogen'], ['Lenkung', 'zentrale Eingriffe', 'Selbststeuerung']];
  return (
    <table className="v2-qm2-kontrast">
      <thead><tr><td /><th scope="col">Klassische PPS</th><th scope="col">Kanban</th></tr></thead>
      <tbody>{r.map(([m, a, b]) => <tr key={m}><th scope="row">{m}</th><td>{a}</td><td>{b}</td></tr>)}</tbody>
    </table>
  );
}

export function SimultanesEngineering() {
  const X = v => 30 + (v - 35) * 0.854;
  const n = [['Produkt-|findung', 'accent'], ['Produkt-|planung', 'teal'], ['Produkt-|entwicklung', 'orange'], ['Produktionsplanung|& Produktion', 'green'], ['Marketing- und|Vertriebsplanung', 'purple']];
  const alt = [35, 255, 475, 695, 915];
  const neu = [[35, 265, 300], [145, 390, 392], [275, 520, 484], [405, 685, 392], [555, 835, 300]];
  const paar = (xs, y) => xs.map(x => <L key={x} d={`M${X(x)} ${y} v26`} c="red" from to />);
  return (
    <Draw w={1000} h={624} label="Oben folgen fünf Phasen nacheinander, Korrekturschleifen greifen in alle früheren Phasen zurück. Unten überlappen dieselben Phasen, Korrekturschleifen verbinden benachbarte Phasen. Die Markteinführung liegt früher, der Abstand ist der Zeitgewinn." src="PDF 232 · Folie 265 · Benes, Groh 2011 · Zeitlängen rein schematisch, keine Zeiteinheit angegeben">
      <rect x={X(835)} y="262" width={X(1135) - X(835)} height="310" fill={tint('green', 0.14)} />
      <T x={30} y={18} a="start" s={18} b={720}>Konventioneller Entwicklungsverlauf</T><T x={30} y={242} a="start" s={18} b={720}>Simultaneous Engineering</T>
      <L d={`M${X(1020)} 116 V72 H${X(145)}`} c="red" />{[145, 365, 585, 805].map(x => <L key={x} d={`M${X(x)} 72 V112`} c="red" to />)}
      <T x={X(695)} y={56} s={14} b={650} c="red">Korrekturschleifen</T>
      {n.map(([t, c], i) => <Chev key={t} x={X(alt[i])} y={118} w={186} h={64} k={18} c={c} f={0.2} s={14}>{t}</Chev>)}
      {n.map(([t, c], i) => <Chev key={t} x={X(neu[i][0])} y={neu[i][2]} w={X(neu[i][1]) - X(neu[i][0])} h={62} k={18} c={c} f={0.2} s={14}>{t}</Chev>)}
      {paar([185, 210, 235], 364)}{paar([300, 325, 350], 456)}{paar([445, 470, 495], 456)}{paar([590, 615, 640], 364)}
      <T x={X(395)} y={377} s={14} b={650} c="red">Korrekturschleifen</T>
      <L d="M30 96 V600" c="muted" dash /><L d={`M${X(835)} 262 V600`} c="green" w={2.4} /><L d={`M${X(1135)} 96 V600`} c="muted" w={2.4} />
      <T x={42} y={592} a="start" s={14} b={650}>Projektstart</T><T x={X(835) - 10} y={592} a="end" s={14} b={650} c="green">Markteinführung</T><T x={X(1135) - 10} y={204} a="end" s={14} b={650}>Markteinführung</T>
      <L d={`M${X(840)} 560 H${X(1130)}`} c="green" w={3} from to /><T x={X(985)} y={536} s={20} b={740} c="green">Zeitgewinn</T>
    </Draw>
  );
}

/* ------------------------------------------------ 8 · Aufgaben */
export function Gruppenauftrag() {
  return (
    <div className="v2-qm2-auftrag">
      <p><b>45</b> Minuten</p>
      <ol><li>Inhalte und Vorgehensweise in der Arbeitsgruppe <strong>diskutieren</strong></li><li>Ergebnis <strong>visualisieren und präsentieren</strong></li></ol>
      <small>Eine Musterlösung ist im bereitgestellten Material nicht enthalten.</small>
    </div>
  );
}

export function Shortpaper() {
  const v = [['Umfang', 'Mindestens 4 Seiten'], ['Recherche', 'Primärliteratur (Bibliothek, Online-Bibliothek)'], ['Diskussion', 'Im Gruppenforum und persönlich'], ['Ausarbeitung', 'Nach wissenschaftlicher Struktur als Word-Dokument; Bezug auf Vorlesungsinhalte'], ['Abgabe laut Skript', '08.01.26']];
  return (
    <figure className="v2-qm2-fig">
      <div className="v2-qm2-paper">
        <div>
          <span>Thema</span><p className="v2-qm2-paper__titel">Strategien zur Prozess- und Qualitätsoptimierung</p>
          <ul><li>Systeme/Methoden</li><li>Japanische Konzepte</li><li>Lean Management</li></ul>
          <p className="v2-qm2-paper__frage">Wann würden Sie welchen Ansatz wählen?</p><p>Recherche <strong>online/offline</strong>.</p>
        </div>
        <dl>{v.map(([a, b]) => <div key={a}><dt>{a}</dt><dd>{b}</dd></div>)}</dl>
      </div>
      <figcaption className="v2-qm2-cap"><i>Vorgaben gemäß PDF 234 · Folie 267</i></figcaption>
    </figure>
  );
}
