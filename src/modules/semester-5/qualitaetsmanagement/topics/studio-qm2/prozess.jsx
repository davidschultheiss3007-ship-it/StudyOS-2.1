import { Fragment } from 'react';
import { ReadingWindow } from '@/components/learning/visuals/ReadingWindow.jsx';
import { col, tint } from './farben.js';
import { Draw, T, L, Box, Dia, Circ, Chev, Cyl, Graete } from './kit.jsx';
import './prozess.css';

/* ------------------------------------------------ 1 · Prozessbegriff */
export function ProzessStrecke() {
  const ticks = x => Array.from({ length: 12 }, (_, i) => <L key={i} d={`M${x + i * 10} 206 v${i % 5 ? 6 : 11}`} c="teal" w={1.2} />);
  return (
    <Draw w={1000} h={318} label="Lieferant liefert Input über die erste Prozessgrenze; Tätigkeit fügt Werte hinzu; Output geht über die zweite Prozessgrenze an den Kunden. Der Ablauf ist wiederholbar." src="PDF 176 · gedruckte Folie 196 · Benes, Groh 2011">
      <rect x="212" y="42" width="576" height="232" fill={tint('teal', 0.07)} />
      <L d="M212 26 V290" c="teal" w={2.4} dash="9 6" />
      <L d="M788 26 V290" c="teal" w={2.4} dash="9 6" />
      <T x={500} y={20} c="teal" b={700}>Prozess – zwischen den Prozessgrenzen</T>
      <L d="M144 165 H246" c="ink" w={2.4} to />
      <L d="M360 165 H436" c="ink" w={2.4} to />
      <L d="M562 165 H636" c="ink" w={2.4} to />
      <L d="M752 165 H852" c="ink" w={2.4} to />
      <L d="M694 132 C660 52 340 52 306 130" c="orange" w={1.8} dash to />
      <T x={500} y={56} s={14} b={650} c="orange">wiederholbar</T>
      <Circ x={92} y={165} r={52} c="muted">Lieferant</Circ>
      <Box x={250} y={136} w={110} h={58} c="teal" s={17}>Input</Box>
      <Circ x={500} y={165} r={62} c="teal" f={0.2} s={17}>Tätigkeit</Circ>
      <Box x={640} y={136} w={112} h={58} c="teal" s={17}>Output</Box>
      <Circ x={906} y={165} r={52} c="muted">Kunde</Circ>
      {ticks(250)}{ticks(641)}
      <T x={305} y={234} c="teal">messbar</T>
      <T x={696} y={244} c="teal">messbar · materielles oder|immaterielles Produkt</T>
      <T x={500} y={250} c="teal">einzeln oder zusammengesetzt|fügt Werte hinzu</T>
      <T x={906} y={250} s={13} c="muted">stellt die Anforderungen,|denen das Produkt entspricht</T>
    </Draw>
  );
}

export function Kundenanfrage() {
  return (
    <Draw w={1000} h={478} label="Kundenanfrage im Service- und Wartungsprozess. Innerhalb der gestrichelten Prozessgrenze: Kundenanfrage, Service, Konzeptentscheidung, Auftrag eingeben, Planung Personal und Termin, sonst Konzept mit Kunden erstellen und Angebot erstellen. Außerhalb: Auftragsvergabe, Durchführung und Angebotsversand zurück zum Kunden." src="PDF 177 · gedruckte Folie 197 · Benes, Groh 2011. Die gestrichelte Grenze überträgt die Abgrenzung aus dem Quelltext in das Bild.">
      <rect x="152" y="98" width="838" height="290" rx="10" fill={tint('teal', 0.06)} stroke={col('teal')} strokeWidth="2" strokeDasharray="9 6" />
      <T x={978} y={372} a="end" s={13} c="teal" b={650}>abgegrenzter Prozess laut Quelltext</T>
      <Box x={18} y={30} w={92} h={426} c="ink" f={0.05} r={8} s={18}>Kunde</Box>
      <L d="M110 52 H166" c="ink" to /><Box x={170} y={30} w={140} h={44}>Auftragsvergabe</Box>
      <L d="M310 52 H388 V161" c="ink" to />
      <L d="M110 190 H166" c="teal" w={2.4} to /><Box x={170} y={166} w={140} h={48} c="teal" f={0.16}>Kundenanfrage</Box>
      <L d="M310 190 H366" c="teal" w={2.4} to /><Box x={370} y={165} w={130} h={50} c="teal" f={0.16}>Service /|Wartung</Box>
      <Cyl x={410} y={108} w={88} h={34}>Datenbank</Cyl><L d="M454 142 V164" />
      <L d="M500 190 H521" c="teal" w={2.4} to /><Dia x={590} y={190} rx={66} ry={40} s={14}>Konzept</Dia>
      <L d="M656 190 H688" c="teal" w={2.4} to /><T x={670} y={176} s={13} b={700}>ja</T>
      <path d="M704 166 H826 L812 214 H690 Z" fill={tint('teal', 0.16)} stroke={col('teal')} strokeWidth="1.5" /><T x={758} y={190} b={600} c="teal" s={13.5}>Auftrag eingeben</T>
      <L d="M820 190 H844" c="teal" w={2.4} to /><Box x={848} y={162} w={130} h={56} c="teal" f={0.16}>Planung|Personal / Termin</Box>
      <L d="M913 162 V80" c="ink" to /><rect x="848" y="30" width="130" height="46" rx="23" fill={tint('ink', 0.08)} stroke={col('ink')} strokeWidth="1.5" /><T x={913} y={53} b={600}>Durchführung</T>
      <L d="M590 230 V290" c="orange" w={2.2} to /><T x={610} y={256} s={13} b={700}>nein</T>
      <Box x={515} y={294} w={150} h={52} c="orange">Konzept mit|Kunden erstellen</Box>
      <L d="M665 320 H706" /><Box x={708} y={296} w={140} h={48} c="muted" dash s={13}>Falls nötig|Kundenbesuch</Box>
      <L d="M515 320 H484" c="orange" w={2.2} to /><Box x={350} y={296} w={130} h={48} c="orange">Angebot erstellen</Box>
      <Cyl x={196} y={302} w={92} h={36}>Datenbank</Cyl><L d="M288 320 H350" />
      <L d="M415 344 V432 H314" c="orange" w={2.2} to /><Box x={170} y={410} w={140} h={44} c="orange">Angebot versenden</Box>
      <L d="M170 432 H114" c="orange" w={2.2} to />
      {[['a', 356, 152], ['b', 152, 98], ['c', 832, 53]].map(([n, x, y]) => <g key={n}><circle cx={x} cy={y} r="11" fill={col('ink')} /><text x={x} y={y + 4.5} fontSize="13" fontWeight="700" textAnchor="middle" fill="var(--learning-sheet-bg)">{n}</text></g>)}
    </Draw>
  );
}

export function IsoModell() {
  return (
    <Draw w={1000} h={470} label="ISO-9000:2005-Modell: Leitung, Ressourcen, Produktrealisierung und Messung bilden den Kreislauf der ständigen Verbesserung. Anforderungen der Kunden gehen in die Produktrealisierung, das Produkt geht an die Kunden; Informationen fließen gestrichelt." src="PDF 178 · gedruckte Folie 198 · ISO 9000:2005">
      <rect x="180" y="16" width="606" height="400" rx="200" fill={tint('teal', 0.06)} />
      <T x={483} y={222} s={17} b={700} c="teal">Ständige Verbesserung|des Qualitätsmanagement-|systems</T>
      <L d="M392 92 C300 98 252 140 250 196" c="teal" w={5} to />
      <L d="M250 266 C252 320 300 352 384 358" c="teal" w={5} to />
      <L d="M580 352 C660 344 704 312 710 266" c="teal" w={5} to />
      <L d="M708 196 C700 138 656 100 580 92" c="teal" w={5} to />
      <Box x={394} y={62} w={184} h={56} c="teal" f={0.16}>Verantwortung|der Leitung</Box>
      <Box x={184} y={202} w={150} h={60} c="teal" f={0.16}>Management|von Ressourcen</Box>
      <Box x={634} y={202} w={146} h={60} c="teal" f={0.16}>Messung, Analyse|und Verbesserung</Box>
      <Box x={388} y={338} w={190} h={56} c="accent" f={0.18}>Produktrealisierung</Box>
      <Box x={14} y={50} w={96} h={352} c="ink" f={0.05} r={8} />
      <T x={62} y={74} b={700}>Kunden</T><T x={62} y={366} s={12.5} b={650} c="accent">Anforde-|rungen</T>
      <Box x={892} y={50} w={96} h={352} c="ink" f={0.05} r={8} />
      <T x={940} y={74} b={700}>Kunden</T><T x={940} y={236} s={12.5} b={650} c="accent">Zufrieden-|heit</T>
      <L d="M110 376 H384" c="accent" w={3} to /><T x={156} y={360} s={13} c="accent">Eingabe</T>
      <L d="M578 376 H790" c="accent" w={3} to /><Box x={794} y={354} w={66} h={44} c="accent" s={13}>Produkt</Box>
      <L d="M860 376 H890" c="accent" w={3} to /><T x={846} y={340} s={13} c="accent">Ergebnis</T>
      <L d="M112 90 H390" dash from to c="ink" /><L d="M782 232 H890" dash from to c="ink" />
      <L d="M130 446 H176" c="accent" w={3} to /><T x={186} y={446} a="start" s={13}>Wertschöpfung</T>
      <L d="M360 446 H406" c="ink" dash from to /><T x={418} y={446} a="start" s={13}>Information</T>
      <L d="M570 446 H616" c="teal" w={5} to /><T x={630} y={446} a="start" s={13}>Kreislauf der vier Prozessbereiche</T>
    </Draw>
  );
}

/* ------------------------------------------------ 2 · Organisation */
export function OrgaPfade() {
  const abt = [['Abteilung I', 230], ['Abteilung II', 510], ['Abteilung III', 790]];
  const p1 = [[204, 137], [295, 210], [280, 300], [300, 210], [320, 300], [445, 210], [575, 300], [725, 210], [725, 300], [855, 210]];
  const p2 = [[165, 210], [165, 300], [295, 210], [280, 300], [280, 390], [425, 210], [575, 210], [575, 300], [445, 390], [575, 390], [725, 300], [855, 300]];
  const pfad = pts => pts.map((p, i) => `${i ? 'L' : 'M'}${p[0]} ${p[1]}`).join(' ');
  return (
    <Draw w={1000} h={470} label="Organigramm mit Geschäftsleitung und drei Abteilungen. Zwei Prozesspfade laufen quer durch alle Abteilungen; an drei markierten Stellen treffen sich beide." src="PDF 179 · gedruckte Folie 200 · Benes, Groh 2014 · unbeschriftete Stellen bleiben unbeschriftet">
      {abt.map(([n, x]) => (
        <g key={n}>
          <rect x={x - 130} y="94" width="260" height="334" rx="6" fill={tint('ink', 0.035)} />
          <L d={`M510 56 V78 H${x} V100 M${x} 146 V164 M${x - 65} 185 V164 H${x + 65} V185 M${x - 65} 235 V275 M${x + 65} 235 V275 M${x + 65} 325 V365`} c="line" w={1.6} />
          <Box x={x - 65} y={100} w={130} h={46} c="muted">{n}</Box>
          {[[-65, 185], [-65, 275], [65, 185], [65, 275], [65, 365]].map(([dx, y]) => <Box key={`${dx}${y}`} x={x + dx - 52} y={y} w={104} h={50} c="line" f={0.2} />)}
        </g>
      ))}
      <Box x={420} y={12} w={180} h={44} c="muted">Geschäftsleitung</Box>
      <L d={`M40 137 ${pfad(p1).replace('M', 'L')} L966 210`} c="accent" w={3.4} to />
      <L d={`M40 210 ${pfad(p2).replace('M', 'L')} L966 300`} c="orange" w={3.4} dash="10 6" to />
      {p1.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={col('accent')} />)}
      {p2.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="4.5" fill={col('orange')} />)}
      <T x={40} y={118} a="start" b={700} s={16} c="accent">Prozess 1</T>
      <T x={40} y={191} a="start" b={700} s={16} c="orange">Prozess 2</T>
      {[[295, 210], [575, 300], [725, 300]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="17" fill="none" stroke={col('red')} strokeWidth="3" />)}
      <L d="M375 172 L312 201" c="red" to /><T x={380} y={164} a="start" s={13} b={650} c="red">Schnittstelle|zweier Prozesse</T>
      <L d="M640 444 L586 317 M690 444 L720 318" c="red" /><T x={665} y={456} s={13} b={650} c="red">Schnittstelle zweier Prozesse</T>
    </Draw>
  );
}

export function AuditFluss() {
  return (
    <Draw w={1000} h={490} label="Auditablauf: planmäßiges oder außerplanmäßiges Audit, Vorbereitung, Durchführung, Bericht. Bei Defiziten Maßnahmenplan und Wirksamkeitsprüfung mit Rückschleife, sonst Frage nach weiteren Audits mit Auditplan und Rückkehr zum Start." src="PDF 180 · gedruckte Folie 202">
      <rect x="20" y="206" width="92" height="44" rx="22" fill={tint('teal', 0.18)} stroke={col('teal')} strokeWidth="1.5" /><T x={66} y={228} b={700} c="teal">Start</T>
      <L d="M66 206 V152 H156" c="ink" to /><L d="M112 236 H132 V294 H156" c="ink" to />
      <Box x={160} y={126} w={138} h={52}>Planmäßiges|Audit</Box><Box x={160} y={268} w={138} h={52}>Außerplan-|mäßiges Audit</Box>
      <L d="M298 152 H324 V214 H350" c="ink" to /><L d="M298 294 H324 V238 H350" c="ink" to />
      <Box x={354} y={198} w={150} h={56}>Vorbereitung und|Dokumentation</Box>
      <L d="M504 226 H544" c="ink" to /><Box x={548} y={198} w={122} h={56} c="teal" f={0.16}>Durchführung</Box>
      <L d="M670 226 H704" c="ink" dash to /><Box x={708} y={198} w={154} h={56}>Auditbericht und|Dokumentation</Box>
      <L d="M785 254 V300" c="ink" to /><Dia x={785} y={342} rx={74} ry={38}>Defizite?</Dia>
      <L d="M859 342 H876" c="orange" w={2.4} to /><T x={864} y={324} s={13} b={700}>ja</T>
      <Box x={880} y={314} w={104} h={56} c="orange">Maßnahmen-|plan</Box>
      <L d="M925 370 V398" c="orange" dash to /><Dia x={905} y={440} rx={76} ry={40}>Wirksamkeit|i. O.?</Dia>
      <L d="M981 440 H994 V376 H972 V373" c="orange" w={2.4} to /><T x={968} y={412} s={13} b={700}>nein</T>
      <L d="M829 440 H632" c="teal" w={2.4} to /><T x={810} y={426} s={13} b={700}>ja</T>
      <rect x="532" y="418" width="96" height="44" rx="22" fill={tint('teal', 0.18)} stroke={col('teal')} strokeWidth="1.5" /><T x={580} y={440} b={700} c="teal">Ende</T>
      <L d="M711 342 H684" c="ink" to /><T x={700} y={326} s={13} b={700}>nein</T>
      <Dia x={580} y={342} rx={100} ry={46}>Weitere Audits|erforderlich?</Dia>
      <L d="M580 388 V414" c="teal" w={2.4} to /><T x={604} y={401} s={13} b={700}>nein</T>
      <L d="M480 342 H400 V440 H356" c="orange" w={2.4} to /><T x={466} y={326} s={13} b={700}>ja</T>
      <Box x={214} y={414} w={138} h={52} c="orange">Auditplan|erstellen / ändern</Box>
      <L d="M214 440 H66 V254" c="orange" w={2.4} to />
    </Draw>
  );
}

export function Schwimmbahn() {
  const bahn = [['Geschäftsleitung', 15, 305], ['Entwicklung und|Konstruktion', 330, 310], ['Produktmanagement', 650, 335]];
  return (
    <Draw w={1000} h={762} label="Drei Schwimmbahnen Geschäftsleitung, Entwicklung und Konstruktion, Produktmanagement mit Produktplanung, Produktfindung, Entwicklungsvorschlag, Entscheidung, Produktentwicklung, Verfolgung, Überwachung und Freigabe samt Rückwegen." src="PDF 180 · gedruckte Folie 202 · orange: Rückwege bei „nein“">
      {bahn.map(([n, x, w], i) => (
        <g key={n}>
          <rect x={x} y="0" width={w} height="762" fill={tint(i === 1 ? 'teal' : 'ink', i === 1 ? 0.08 : 0.035)} />
          <T x={x + w / 2} y={32} s={17} b={700} c={i === 1 ? 'teal' : 'ink'}>{n}</T>
        </g>
      ))}
      <L d="M820 125 V161" c="ink" to />
      <L d="M720 183 H584" c="ink" to /><L d="M580 195 H716" c="ink" to />
      <L d="M720 174 H36 V267 H51" c="ink" to />
      <L d="M485 206 V241" c="ink" to /><L d="M375 267 H279" c="ink" to />
      <L d="M485 290 V326" c="ink" to /><L d="M165 290 V365 H381" c="ink" to />
      <L d="M165 365 V647 H386" c="ink" to />
      <L d="M490 400 V451" c="teal" w={2.6} to /><T x={510} y={428} s={14} b={700}>ja</T>
      <L d="M595 365 H660 V228 H800 V209" c="orange" w={2.6} to /><T x={625} y={350} s={14} b={700}>nein</T>
      <L d="M590 647 H684 V236 H830 V209" c="orange" w={2.6} to /><T x={626} y={632} s={14} b={700}>nein</T>
      <L d="M910 185 H955 V424 H820 V451" c="ink" to />
      <L d="M710 478 H604" c="ink" to /><L d="M820 500 V541" c="ink" to />
      <L d="M720 570 H640 V520 H560 V504" c="ink" to />
      <L d="M490 500 V611" c="ink" to />
      <L d="M490 680 V696" c="teal" w={2.6} to /><T x={516} y={687} s={14} b={700}>ja</T>
      <Box x={740} y={85} w={160} h={40}>Portfolio</Box>
      <Box x={720} y={165} w={190} h={40}>Produktplanung</Box>
      <Box x={390} y={165} w={190} h={40} c="teal">Produktfindung</Box>
      <Box x={375} y={245} w={220} h={45} c="teal">Entwicklungsvorschlag</Box>
      <Box x={55} y={245} w={220} h={45}>Geschäftsleitung</Box>
      <Dia x={490} y={365} rx={105} ry={36} s={14}>Entscheidung</Dia>
      <Box x={370} y={455} w={230} h={45} c="teal">Produktentwicklung</Box>
      <Box x={710} y={455} w={220} h={45}>Produktverfolgung</Box>
      <Box x={724} y={545} w={206} h={50}>Produktüberwachung</Box>
      <Dia x={490} y={647} rx={100} ry={33} s={14}>Freigabe</Dia>
      <Box x={410} y={700} w={160} h={40} c="teal" f={0.24}>Freigabe</Box>
    </Draw>
  );
}

/* ------------------------------------------------ 3 · Phasen und Ebenen */
export function Phasentreppe() {
  const p = [
    ['Identifikation und Abgrenzung'],
    ['Analyse „Ist“-Prozesse'],
    ['Konzeption „Soll“-Prozesse', 'Prozesse bewerten', 'Folie 211'],
    ['Realisierung „Verbesserungspotential“', 'Prozesse lenken und überwachen', 'Folie 213'],
    ['Validierung der Ergebnisse'],
  ];
  return (
    <figure className="v2-qm2-fig">
      <div className="v2-qm2-treppe">
        <span className="v2-qm2-treppe__y">Prozessorientierung →</span>
        <ol>
          {p.map(([t, d, f], i) => (
            <li key={t} style={{ '--i': i }}>
              <span>Phase {i + 1}</span>
              <strong>{t}</strong>
              {d && <em>Detailfolie: {d}<small>{f}</small></em>}
              {i === 4 && <em>im Ausschnitt nicht weiter ausgeführt</em>}
            </li>
          ))}
        </ol>
        <span className="v2-qm2-treppe__x">Phasen →</span>
      </div>
      <figcaption className="v2-qm2-cap">Die 5-Phasen-Methode der Prozessdefinition. <i>PDF 181 · gedruckte Folie 203 · Wag01</i></figcaption>
    </figure>
  );
}

export function Systemebenen() {
  const netz = x0 => (
    <g key={x0}>
      <rect x={x0} y="300" width="250" height="110" rx="4" fill={tint('teal', 0.1)} stroke={col('teal')} strokeWidth="1.4" />
      {[0, 1, 2].map(i => <Fragment key={i}><Box x={x0 + 22 + i * 78} y={338} w={50} h={34} c="teal" f={0.24} />{i < 2 && <L d={`M${x0 + 72 + i * 78} 355 h24`} c="teal" to />}</Fragment>)}
    </g>
  );
  return (
    <Draw w={1000} h={432} label="Ebene A: System als Blackbox zwischen zwei Umsystemen. Ebene B: drei Unter-Systeme. Ebene C: je ein Detailnetzwerk ohne benannte Tätigkeiten. Der Detaillierungsgrad steigt nach unten." src="PDF 182 · gedruckte Folie 204 · Schö00 · unbeschriftete Teilschritte bleiben unbeschriftet">
      <path d="M430 88 L240 168 H790 L600 88 Z" fill={tint('teal', 0.07)} />
      {[[264, 100], [438, 390], [612, 680]].map(([a, b]) => <path key={a} d={`M${a} 226 L${b} 300 H${b + 250} L${a + 154} 226 Z`} fill={tint('teal', 0.07)} />)}
      <T x={18} y={58} a="start" b={700} s={16}>Ebene A</T><T x={18} y={197} a="start" b={700} s={16}>Ebene B</T><T x={18} y={355} a="start" b={700} s={16}>Ebene C</T>
      <Box x={200} y={34} w={130} h={48} c="muted">Umsystem</Box><L d="M330 58 H426" c="ink" to />
      <rect x="430" y="28" width="170" height="60" rx="3" fill={col('ink')} /><text x="515" y="64" textAnchor="middle" fontSize="17" fontWeight="700" fill="var(--learning-sheet-bg)">System</text>
      <L d="M600 58 H696" c="ink" to /><Box x={700} y={34} w={130} h={48} c="muted">Umsystem</Box>
      <rect x="240" y="168" width="550" height="58" fill={tint('teal', 0.12)} stroke={col('teal')} strokeWidth="1.4" />
      {[264, 438, 612].map((x, i) => <Fragment key={x}><Box x={x} y={177} w={148} h={40} c="teal" f={0.24}>Unter-System</Box>{i < 2 && <L d={`M${x + 148} 197 h22`} c="teal" to />}</Fragment>)}
      {[100, 390, 680].map(netz)}
      <L d="M968 34 V404" c="orange" w={2.6} to /><T x={986} y={219} r={90} s={14} b={650} c="orange">Detaillierungsgrad</T>
    </Draw>
  );
}

const glyph = [
  { chev: [0, 1, 0, 0] },
  { chev: [1, 0, 0] },
  { bahn: ['A I', 'A II', 'A III'], box: [[170, 1], [270, 2], [370, 1, 1], [470, 1], [470, 0, 1], [550, 2, 1]], weg: ['M140 0 L190 1 L290 2 L390 1 L490 1 L575 0', 'M415 1 H448 V0 H470', 'M515 0 H535 V2 H550', 'M515 1 H535 V2'] },
  { bahn: ['B I', 'B II', 'B III'], box: [[230, 1], [330, 0], [430, 1, 1], [530, 1], [530, 2, 1]], weg: ['M140 0 L250 1 L350 0 L450 1 L550 1 L575 0', 'M475 1 H505 V2 H530', 'M575 2 H600 V0'] },
  { box: [[170, 0], [270, 1], [370, 0, 1], [470, 0]], weg: ['M140 0 L190 0 L290 1 L390 0 L490 0 L575 0'] },
  { box: [[170, 0], [270, 1], [370, 1, 1], [470, 0]], weg: ['M140 0 L190 0 L290 1 L390 1 L490 0 L575 0'] },
];
const zeile = y => 18 + y * 28;
// Zeilennummern im Pfad in Koordinaten übersetzen.
const wegD = d => d.replace(/([ML])(\d+) (\d)(?= |$)/g, (_, k, x, y) => `${k}${x} ${zeile(+y)}`).replace(/V(\d)(?= |$)/g, (_, y) => `V${zeile(+y)}`);

function EbenenBild({ g }) {
  return (
    <svg viewBox="80 0 540 92" aria-hidden="true" className="v2-qm2-ebenen__bild">
      {g.chev?.map((hot, i) => <Chev key={i} x={96 + i * 122} y={22} w={122} h={48} c={hot ? 'orange' : 'teal'} f={hot ? 0.45 : 0.14} />)}
      {g.bahn?.map((n, i) => <g key={n}><rect x="80" y={4 + i * 28} width="536" height="28" fill={tint('ink', i % 2 ? 0.08 : 0.04)} /><T x={90} y={18 + i * 28} a="start" s={14} c="muted">{n}</T></g>)}
      {g.weg?.map((d, i) => <path key={i} d={wegD(d)} fill="none" stroke={col('muted')} strokeWidth="2" />)}
      {g.box?.map(([x, y, hot], i) => <rect key={i} x={x} y={zeile(y) - 10} width="45" height="20" rx="2" fill={tint(hot ? 'orange' : 'teal', hot ? 0.45 : 0.24)} stroke={col(hot ? 'orange' : 'teal')} strokeWidth="1.6" />)}
    </svg>
  );
}

export function SechsEbenen() {
  const e = [
    ['Darstellung der obersten Prozesslandschaft', 'Pfeilkette'],
    ['Darstellung der wertschöpfenden Prozesse', 'Pfeilkette'],
    ['Darstellung der Verknüpfung, Zuständigkeiten, Rollen, Lenkung', 'Schwimmbahnendiagramm'],
    ['Detaildarstellung der Verknüpfung, Zuständigkeiten, Rollen, Lenkung', 'Schwimmbahnendiagramm'],
    ['Prozessablauf, operative Prozessschritte', 'Flussdiagramm'],
    ['Teilprozessablauf, operative Prozessschritte, Verfahrensanweisungen', 'Flussdiagramm'],
  ];
  return (
    <figure className="v2-qm2-fig">
      <ol className="v2-qm2-ebenen">
        {e.map(([z, f], i) => (
          <li key={z}>
            <b aria-label={`Ebene ${i + 1}`}>{i + 1}</b>
            <EbenenBild g={glyph[i]} />
            <p><strong>{f}</strong>{z}</p>
          </li>
        ))}
      </ol>
      <figcaption className="v2-qm2-cap">Zunehmende Detaillierung von 1 nach 6: Der orange markierte Ausschnitt einer Ebene wird auf der nächsten aufgelöst. <i>PDF 183 · gedruckte Folie 205 · AUDI AG-intern</i></figcaption>
    </figure>
  );
}

/* ------------------------------------------------ 4 · Prozesslandschaft */
export function Prozesslandschaft() {
  const f = ['11|Strategieprozess', '12|Personalplanung', '13|Finanzplanung', '14|Operatives Führen', '15|Managementsystem'];
  const u = ['31|Logistik', '32|Personalmanagement', '33|Infrastruktur', '34|Rechnungswesen', '35|Finanzen und Controlling'];
  const k = [[55, 262, 172, '21 Akquisition'], [100, 384, 500, '22 Bereitstellung Dienstleistung'], [190, 344, 520, '23 Individuelle Kundenlösungen'], [330, 304, 520, '24 Produkt bereitstellen'], [440, 264, 470, '25 Produktentwicklung']];
  return (
    <Draw w={1000} h={640} label="Prozesslandschaft: oben Führungsprozesse 11 bis 15, in der Mitte Kernprozesse 21 bis 25 als gestaffelte Pfeile, unten Unterstützungsprozesse 31 bis 35. Drei senkrechte Bänder 41 Zielvereinbarungsprozess, 42 Berichtswesen und Reviews, 43 Kommunikation und Informationsmanagement verbinden die Bereiche." src="PDF 184 · gedruckte Folie 207 · Benes, Groh 2014">
      {[[70, 210], [395, 210], [720, 210]].map(([x, w]) => <rect key={x} x={x} y="8" width={w} height="624" fill={tint('purple', 0.2)} />)}
      <rect x="14" y="26" width="972" height="112" rx="5" fill={tint('orange', 0.13)} />
      <T x={32} y={46} a="start" s={18} b={700} c="orange">Führungsprozesse</T>
      {f.map((t, i) => <Box key={t} x={28 + i * 190} y={64} w={182} h={60} c="orange" f={0.06} s={13.5}>{t}</Box>)}
      <T x={175} y={172} b={700} s={15} c="purple">41 Zielvereinbarungs-|prozess</T>
      <T x={500} y={172} b={700} s={15} c="purple">42 Berichtswesen,|Reviews</T>
      <T x={825} y={172} b={700} s={15} c="purple">43 Kommunikation|und</T>
      <path d="M14 212 H942 L986 332 L942 452 H14 L52 332 Z" fill={tint('teal', 0.13)} />
      <T x={52} y={236} a="start" s={18} b={700} c="teal">Kernprozesse</T>
      {k.map(([x, y, w, t]) => <Chev key={t} x={x} y={y} w={w} h={46} k={20} c="teal" f={0.24} s={14}>{t}</Chev>)}
      <T x={825} y={482} b={700} s={15} c="purple">Informations-|management</T>
      <rect x="14" y="510" width="972" height="112" rx="5" fill={tint('accent', 0.12)} />
      {u.map((t, i) => <Box key={t} x={28 + i * 190} y={524} w={182} h={60} c="accent" f={0.06} s={13.5}>{t}</Box>)}
      <T x={32} y={603} a="start" s={18} b={700} c="accent">Unterstützungsprozesse</T>
    </Draw>
  );
}

export function Angebotsphase() {
  const a = ['Konzeptdetaillierung', 'Qualitätsforderungen ermitteln', 'QM-Plan erstellen', 'FMEA starten und aktualisieren', 'Risikoanalyse durchführen', 'Lieferantenauswahl', 'Fertigungspartnerauswahl', 'Logistik- und Produktionskonzept|festlegen', 'Logistikkonzeptplanung', 'Prüfbarkeit sicherstellen Muster und|Prüfplanung erstellen (grob)'];
  return (
    <Draw w={1000} h={640} label="Oberste Ebene: Kundenlastenheft oder Kundenanfragen führen über die Angebotsphase zu Angebot, Zielpreis, Prototyp und Serienauftrag. Zweite Ebene: Nach der Machbarkeitsprüfung laufen zehn Aufgaben parallel, münden in die Detailkalkulation, danach Angebotsfreigabe und Beauftragung." src="PDF 185 · gedruckte Folie 208 · Benes, Groh 2012">
      <T x={14} y={14} a="start" s={13} b={700} c="orange">Oberste Ebene des Projekts</T>
      <Box x={14} y={34} w={196} h={62} c="ink">Kundenlastenheft /|Kundenanfragen</Box><L d="M210 65 H286" c="ink" w={2.2} to />
      <Chev x={290} y={26} w={400} h={78} k={30} c="orange" f={0.22} s={22}>Angebotsphase</Chev>
      <L d="M690 65 H756" c="ink" w={2.2} to /><Box x={760} y={34} w={226} h={62} c="ink">Angebot / Zielpreis /|Prototyp / Serienauftrag</Box>
      <L d="M290 128 H690" c="orange" from to /><T x={280} y={128} a="end" s={13}>Projektstart</T><T x={700} y={128} a="start" s={13}>Projektende</T>
      <T x={490} y={146} s={13} c="orange">Produktangebotskonzept / Zielpreisfindung</T>
      <path d="M290 160 L6 208 H994 L690 160 Z" fill={tint('orange', 0.1)} />
      <rect x="6" y="208" width="988" height="426" fill={tint('orange', 0.045)} />
      <T x={18} y={228} a="start" s={13} b={700} c="orange">Zweite Ebene: logische Abfolge mit Schnittstellen</T>
      {a.map((t, i) => {
        const y = 266 + i * 39;
        return <g key={t}><L d={`M170 420 C200 420 196 ${y} 232 ${y}`} to c="teal" w={1.5} /><L d={`M514 ${y} C556 ${y} 544 420 582 420`} to={i === 4} c="teal" w={1.5} /><Box x={236} y={y - 16} w={278} h={33} c="teal" s={13} b={550}>{t}</Box></g>;
      })}
      <Box x={18} y={366} w={152} h={108} c="ink" f={0.1}>Kundenlastenheft|analysieren /|Machbarkeit|überprüfen</Box>
      <Box x={586} y={380} w={130} h={80} c="ink" f={0.1}>Detail-|kalkulation|durchführen</Box>
      <L d="M716 420 H738" c="ink" w={2.2} to /><Box x={742} y={372} w={116} h={96} c="ink" f={0.1}>Angebotsfreigabe /|Angebotsabgabe /|Verhandlung</Box>
      <L d="M858 420 H872" c="ink" w={2.2} to /><Box x={876} y={366} w={112} h={108} c="green" f={0.16} s={13}>Beauftragung|vom Kunden|für Serien-|entwicklung</Box>
      <L d="M514 617 H606" c="orange" w={2.2} to /><Box x={610} y={596} w={126} h={33} c="orange" s={13}>Muster erstellen</Box><L d="M736 612 H800 V472" c="orange" w={2.2} to />
    </Draw>
  );
}

/* ------------------------------------------------ 5 · Turtle */
export function Turtle() {
  const bein = (x, y, r, t) => (
    <g>
      <g transform={`rotate(${r} ${x} ${y})`}><ellipse cx={x} cy={y} rx="146" ry="76" fill={tint('green', 0.12)} stroke={col('green')} strokeWidth="1.6" /></g>
      <T x={x} y={y - 34 + (t.split('|').length < 3 ? 12 : 0)} s={19} b={720} c="green">{t.split('|')[0]}</T>
      <T x={x} y={y + 14 + (t.split('|').length < 3 ? 4 : 0)} s={14.5}>{t.split('|').slice(1).join('|')}</T>
    </g>
  );
  const pl = 'M500 210 L572 252 V332 L500 374 L428 332 V252 Z M500 210 V166 M572 252 L640 222 M572 332 L640 364 M500 374 V420 M428 332 L360 364 M428 252 L360 222';
  return (
    <Draw w={1000} h={584} label="Turtle-Modell als Schildkröte: Schwanz ist Input, Panzer ist der Prozess mit Prozessrisiken und Prozessverantwortlichem, Kopf ist Output. Vier Beine: Womit mit Ausrüstung und Einrichtung, Mit wem mit Schulung, Wissen und Fähigkeiten, Womit mit Leistungsindikatoren, Wie mit Methoden, Verfahren und Anweisungen." src="PDF 186 · gedruckte Folie 209 · Benes, Groh 2014 · die Schildkröte ist im Original Hintergrundmotiv, hier trägt sie die Felder">
      {bein(282, 104, 24, 'Womit?|Ausrüstung|Einrichtung')}
      {bein(718, 104, -24, 'Mit wem?|Schulung|Wissen|Fähigkeiten')}
      {bein(282, 480, -24, 'Womit?|Leistungsindikatoren')}
      {bein(718, 480, 24, 'Wie?|Methoden|Verfahren|Anweisungen')}
      <path d="M66 292 C120 222 240 214 330 250 V334 C240 370 120 362 66 292 Z" fill={tint('accent', 0.14)} stroke={col('accent')} strokeWidth="1.6" />
      <path d="M670 250 C720 196 930 200 936 292 C930 384 720 388 670 334 Z" fill={tint('accent', 0.14)} stroke={col('accent')} strokeWidth="1.6" />
      <ellipse cx="500" cy="292" rx="200" ry="128" fill={tint('green', 0.26)} stroke={col('green')} strokeWidth="2.6" />
      <path d={pl} fill="none" stroke={col('green')} strokeOpacity="0.28" strokeWidth="2" />
      <T x={500} y={252} s={27} b={760} c="green">Prozess</T>
      <T x={500} y={306} s={17} b={650}>Prozessrisiken|Prozessverantwortlicher</T>
      <T x={210} y={254} s={17} b={720} c="accent">Input (Eingaben)</T><T x={206} y={304} s={14}>Was muss in welcher|Qualität zu Beginn|vorhanden sein?</T>
      <T x={802} y={248} s={17} b={720} c="accent">Output (Resultat)</T><T x={806} y={306} s={14}>Was muss der interne bzw.|externe Kunde in welcher|Qualität erhalten?</T>
      <T x={34} y={264} b={700}>Kunde</T><L d="M4 292 H62" c="ink" w={2.4} to />
      <T x={968} y={264} b={700}>Kunde</T><L d="M940 292 H996" c="ink" w={2.4} to />
    </Draw>
  );
}

/* ------------------------------------------------ 6 · Bewertung */
const krit = [['Prozess-|geschwindigkeit', 9], ['Prozess-|flexibilität', 5], ['Kunden-|zufriedenheit', 7], ['Prozesskosten', 4], ['Prozessqualität', 7], ['Prozessstabilität', 7], ['Prozesseffizienz', 5], ['Qualitätsnachweis', 8], ['Prozessmessung', 9], ['Prozessabstimmung', 3], ['Prozessgestaltung', 4], ['Prozessführung', 7]];

export function Bewertungsprofil() {
  const cx = 500, cy = 316, R = 218;
  const pt = (i, v) => { const a = ((-90 + 30 * i) * Math.PI) / 180; return [cx + Math.cos(a) * R * (v / 10), cy + Math.sin(a) * R * (v / 10)]; };
  const sektor = (von, bis, r) => { const p = g => { const a = (g * Math.PI) / 180; return `${cx + Math.cos(a) * r} ${cy + Math.sin(a) * r}`; }; return `M${cx} ${cy} L${p(von)} A${r} ${r} 0 ${bis - von > 180 ? 1 : 0} 1 ${p(bis)} Z`; };
  const poly = krit.map(([, v], i) => pt(i, v).join(',')).join(' ');
  return (
    <Draw w={1000} h={640} label={`Radarprofil auf Skala 0 bis 10. ${krit.map(([n, v]) => `${n.replace('-|', '')} ${v}`).join(', ')}. Rechts sieben Ergebniskriterien, links fünf Managementkriterien.`} src="PDF 187 / Folie 211 · Ben9.1 · Rasterprofil anhand der Achsenticks kalibriert; auf sichtbare Einerschritte gerundet, keine gedruckten Einzelwerte">
      <path d={sektor(-105, 105, R + 16)} fill={tint('accent', 0.1)} /><path d={sektor(105, 255, R + 16)} fill={tint('purple', 0.13)} />
      {[2, 4, 5, 6, 8, 10].map(v => <polygon key={v} points={krit.map((_, i) => pt(i, v).join(',')).join(' ')} fill="none" stroke={col('muted')} strokeOpacity={v % 5 ? 0.28 : 0.75} strokeWidth={v % 5 ? 1 : 1.5} />)}
      {krit.map((_, i) => <path key={i} d={`M${cx} ${cy} L${pt(i, 10).join(' ')}`} stroke={col('muted')} strokeOpacity="0.4" />)}
      <polygon points={poly} fill={col('teal')} fillOpacity="0.22" stroke={col('teal')} strokeWidth="3" strokeLinejoin="round" />
      <T x={cx - 10} y={cy + 13} s={12} a="end" c="muted">0</T><T x={cx - 8} y={cy - R / 2} s={12} a="end" c="muted">5</T><T x={cx - 8} y={cy - R + 6} s={12} a="end" c="muted">10</T>
      {krit.map(([n, v], i) => {
        const [x, y] = pt(i, v); const [lx, ly] = pt(i, 11.6); const c = i < 7 ? 'accent' : 'purple';
        const a = Math.abs(lx - cx) < 20 ? 'middle' : lx > cx ? 'start' : 'end';
        return <g key={n}><circle cx={x} cy={y} r="13" fill={tint(c, 0.2)} stroke={col(c)} strokeWidth="2" /><T x={x} y={y} s={13} b={750}>{v}</T><T x={lx} y={i === 0 ? ly - 10 : ly + (i === 6 ? 8 : 0)} s={15} b={620} a={a} c={c}>{n}</T></g>;
      })}
      <T x={14} y={52} a="start" s={21} b={740} c="purple">Management|des Prozesses</T><T x={986} y={52} a="end" s={21} b={740} c="accent">Ergebnisse|des Prozesses</T>
    </Draw>
  );
}

export function NeueTechnologie() {
  return (
    <div className="v2-qm2-technik">
      <p><strong>Neues Produkt entwickeln</strong>Dabei wird häufig eine neue Produktionstechnologie eingesetzt.</p>
      <p><strong>Prozessverantwortlichen rechtzeitig informieren</strong>Die geänderten Prozessforderungen müssen rechtzeitig bekannt sein.</p>
      <div>
        <strong>Maßnahmen veranlassen</strong>
        <ul><li>Investitionsmaßnahme</li><li>Installationsmaßnahme</li><li>Weiterbildungsmaßnahme für die betroffenen Mitarbeiter</li></ul>
      </div>
      <p className="v2-qm2-technik__ziel">Die <b>Art und Weise dieser Maßnahme</b> fällt im Beispiel unter das Kriterium <strong>Prozessführung</strong></p>
    </div>
  );
}

/* ------------------------------------------------ 7 · Lenkung */
export function Lenkungskreis() {
  return (
    <Draw w={1000} h={490} label="Prozessdefinition, Prozessausführung und Prozessabschluss laufen von Kunde zu Kunde. Darunter der Lenkungskreis: Planung gibt Soll vor, Kontrolle vergleicht mit Ist, Abweichungen gehen an die Steuerung, diese veranlasst Maßnahmen und Änderungen." src="PDF 189 · gedruckte Folie 213 · Bur07">
      <rect x="112" y="196" width="776" height="288" rx="14" fill={tint('teal', 0.05)} />
      <L d="M88 74 H120 M880 74 H910" c="ink" w={2} />
      <Circ x={52} y={74} r={38}>Kunde</Circ><Circ x={948} y={74} r={38}>Kunde</Circ>
      <Chev x={120} y={40} w={246} h={68} k={24} c="ink" f={0.08} s={16}>Prozessdefinition</Chev>
      <Chev x={376} y={40} w={256} h={68} k={24} c="ink" f={0.08} s={16}>Prozessausführung</Chev>
      <Chev x={642} y={40} w={240} h={68} k={24} c="ink" f={0.08} s={16}>Prozessabschluss</Chev>
      <L d="M190 108 V230" c="accent" w={2.4} to /><T x={200} y={156} a="start" c="accent">Mengengerüst</T>
      <L d="M306 234 V170 H440 V112" c="accent" w={2.4} to /><T x={374} y={158} b={700} c="accent">Soll</T>
      <L d="M352 264 H650" c="accent" w={2.4} to /><T x={420} y={250} b={700} c="accent">Soll</T>
      <L d="M600 108 V170 H704 V230" c="accent" w={2.4} to /><T x={650} y={158} b={700} c="accent">Ist</T>
      <L d="M820 234 V112" c="accent" w={2.4} to /><T x={830} y={172} a="start" c="accent">Messdaten</T>
      <L d="M770 294 V420 H650" c="orange" w={2.6} to /><T x={780} y={360} a="start" b={650} c="orange">Abweichungen</T>
      <L d="M372 420 H238 V298" c="orange" w={2.6} to /><T x={228} y={360} a="end" b={650} c="orange">Änderungen</T>
      <L d="M520 372 V112" c="orange" w={2.6} to />
      <rect x="462" y="306" width="116" height="34" rx="17" fill={tint('orange', 0.2)} stroke={col('orange')} strokeWidth="1.5" /><T x={520} y={323} b={700} c="orange">Maßnahmen</T>
      <Box x={150} y={234} w={202} h={60} c="teal" f={0.18} s={17}>Prozessplanung</Box>
      <Box x={654} y={234} w={202} h={60} c="teal" f={0.18} s={17}>Prozesskontrolle</Box>
      <Box x={376} y={376} w={270} h={92} c="teal" f={0.18} s={17} /><T x={511} y={402} s={17} b={650} c="teal">Prozesssteuerung</T><T x={511} y={438} s={13.5}>Lösungssuche, -bewertung,|Entscheidung</T>
    </Draw>
  );
}

export function Eingriffszeitpunkt() {
  return (
    <Draw w={1000} h={510} label="Kontrollgröße über Phasen. Sollverlauf gestrichelt bis 100 Prozent. Istverlauf 1 mit frühem Eingriff nähert sich 100 Prozent, Verlauf 2 mit spätem Eingriff endet darüber, Verlauf 3 ohne Kontrolle steigt am weitesten." src="PDF 190 · gedruckte Folie 214 · Bur07 · qualitative Kurven">
      <rect x="155" y="40" width="35" height="386" fill={tint('teal', 0.2)} /><rect x="300" y="40" width="55" height="386" fill={tint('orange', 0.2)} />
      <L d="M90 426 H648" c="ink" to /><L d="M90 426 V22" c="ink" to />
      <T x={102} y={26} a="start" b={650}>Kontrollgröße</T><T x={632} y={446} b={650}>Phasen</T>
      <L d="M90 170 H630" c="ink" w={1.3} /><T x={80} y={170} a="end" b={700}>100 %</T>
      <L d="M90 426 C210 230 330 195 620 170" c="green" w={3} dash="9 6" />
      <L d="M90 426 C160 280 225 225 310 195 C395 174 500 173 620 170" c="teal" w={3.6} />
      <L d="M90 426 C170 260 250 160 340 135 C425 112 520 112 620 105" c="orange" w={3.6} />
      <L d="M90 426 C170 260 250 165 340 135 C430 85 520 70 620 50" c="red" w={3.6} />
      <L d="M155 474 V292" c="ink" to /><L d="M300 474 V172" c="ink" to />
      <L d="M157 366 H188" c="ink" from to /><L d="M302 366 H353" c="ink" from to />
      <T x={246} y={384} s={13} b={650}>Verzögerungszeit</T><T x={120} y={492} a="start" s={14} b={650}>Erkennungszeitpunkt der Planabweichung</T>
      <T x={478} y={214} s={13.5} c="green" b={650}>Sollverlauf</T>
      {[[50, 'red', '3', 'Unkontrolliert', 'Ohne Eingriff steigt die Kontrollgröße|im Quellbild am weitesten an.', 50], [105, 'orange', '2', 'Zu späte Maßnahmenergreifung', 'Die Wirkung setzt erst nach Überschreitung|des Zielniveaus ein. Der Verlauf endet|oberhalb der 100 %-Linie.', 166], [170, 'teal', '1', 'Frühzeitige Maßnahmenergreifung', 'Nach der Erkennung vergeht eine|Verzögerungszeit bis zur Wirkung.|Der Istverlauf nähert sich im Quellbild|der 100 %-Linie.', 300]].map(([y, c, n, t, d, ty]) => (
        <g key={n}>
          <L d={`M622 ${y} L678 ${ty}`} c={c} w={1.6} /><circle cx="692" cy={ty} r="14" fill={col(c)} /><text x="692" y={ty + 5} textAnchor="middle" fontSize="15" fontWeight="750" fill="var(--learning-sheet-bg)">{n}</text>
          <T x={716} y={ty} a="start" s={16} b={700} c={c}>{t}</T>
          <T x={716} y={ty + 18 + d.split('|').length * 9} a="start" s={13.5} c="muted">{d}</T>
        </g>
      ))}
    </Draw>
  );
}

/* ------------------------------------------------ 8 · Regelung und SPC */
function Verfahren({ kurz, name, stich, regel }) {
  const pruef = stich ? 'Stichproben-|prüfung' : '100 %-|Prüfung';
  return (
    <div className="v2-qm2-verf__zelle">
      <p><strong>{kurz}</strong> {name}</p>
      <svg viewBox="0 0 460 176" role="img" aria-label={`${kurz}: ${regel ? 'Prüfung, Auswertung und Rückkopplung zum Prozess' : 'Prüfung mit Zuordnung gut oder schlecht'}`}>
        {regel ? (
          <>
            <path d="M118 46 H376" stroke={col('muted')} strokeWidth={stich ? 2 : 6} />
            <path d="M332 46 V104 M256 134 H206 M88 134 H52 V78" fill="none" stroke={col('orange')} strokeWidth="3" />
            <path d="M326 98 L332 110 L338 98 Z M212 128 L200 134 L212 140 Z M46 84 L52 72 L58 84 Z" fill={col('orange')} />
            <Box x={258} y={112} w={146} h={46} c="accent">{pruef}</Box>
            <Box x={88} y={112} w={112} h={46} c="orange" s={13}>Auswertung /|Rückkopplung</Box>
          </>
        ) : stich ? (
          <>
            <path d="M118 46 H256" stroke={col('muted')} strokeWidth="2" /><path d="M66 72 V134 H88 M218 134 H238 M350 134 H372 M300 110 V84" fill="none" stroke={col('accent')} strokeWidth="2.4" />
            <Box x={84} y={112} w={134} h={46} c="accent">{pruef}</Box><Box x={238} y={112} w={122} h={46} c="accent">Auswertung</Box>
          </>
        ) : (
          <><path d="M118 46 H256" stroke={col('muted')} strokeWidth="6" /><Box x={136} y={16} w={104} h={60} c="accent" s={13}>Prüfautomat /|100 %-Prüfung</Box></>
        )}
        <Box x={8} y={20} w={110} h={52} c="ink" f={0.12} s={15}>Prozess</Box>
        {!regel && <><path d="M344 46 H362 M362 26 V66 M362 26 H376 M362 66 H376" stroke={col('muted')} strokeWidth="2" fill="none" /><Dia x={300} y={46} rx={54} ry={34}>Zuordnung</Dia><Circ x={414} y={82} r={40} ry={19} c="red" f={0.14}>schlecht</Circ></>}
        <Circ x={414} y={regel ? 46 : 26} r={38} ry={19} c="green" f={0.16}>gut</Circ>
      </svg>
    </div>
  );
}

export function VerfahrenMatrix() {
  return (
    <figure className="v2-qm2-fig">
      <div className="v2-qm2-verf">
        <div className="v2-qm2-verf__kopf"><strong>Regelung</strong> Auswertung → Rückkopplung zum Prozess</div>
        <Verfahren kurz="SPC" name="Statistische Prozessregelung" stich regel />
        <Verfahren kurz="KPR" name="Kontinuierliche Prozessregelung" regel />
        <div className="v2-qm2-verf__kopf"><strong>Überwachung</strong> Zuordnung gut / schlecht</div>
        <Verfahren kurz="SQÜ" name="Statistische Prozessüberwachung" stich />
        <Verfahren kurz="KQÜ" name="Kontinuierliche Prozessüberwachung" />
      </div>
      <figcaption className="v2-qm2-cap">Linke Spalte Stichprobenprüfung, rechte Spalte 100 %-Prüfung. Maschinen, Messgeräte und Personen sind im Original Funktionssymbole; ihre Funktion steht hier im jeweiligen Schema. <i>Eigene Matrixanordnung der vier Ablaufbilder von PDF 191 · gedruckte Folie 216 · Benes, Groh 2011</i></figcaption>
    </figure>
  );
}

export function Regelkreis() {
  return (
    <Draw w={1000} h={660} label="Regelkreis der statistischen Prozessregelung: Störgröße wirkt auf die Regelstrecke, das Maßsystem misst das Werkstück, die Regelgröße wird mit Führungsgröße und Prüfplan verglichen, der Regler stellt über die Stellgröße nach. Darunter die Reglerarbeit: Regelkarte führen, analysieren, Stellgröße ermitteln." src="PDF 192 · gedruckte Folie 217 · Benes, Groh 2011 · unskalierte Mini-Kurven">
      <T x={400} y={22} s={15} b={720} c="red">Störgröße</T><T x={400} y={43} s={13}>Material / Vorschub / Drehzahl / …</T><L d="M400 58 V96" c="red" w={3} to />
      <Box x={290} y={100} w={220} h={118} c="ink" f={0.06} r={6} /><T x={400} y={202} b={700}>Regelstrecke</T>
      <path d="M306 128 H352 V164 H306 Z M352 136 H452 V156 H352 Z" fill={tint('teal', 0.25)} stroke={col('teal')} strokeWidth="1.5" /><path d="M412 182 L418 158 L424 182 Z" fill={tint('orange', 0.5)} stroke={col('orange')} strokeWidth="1.5" /><L d="M430 176 H476" c="orange" to />
      <L d="M510 158 H586" c="ink" w={2.6} to /><Box x={590} y={100} w={176} h={118} c="ink" f={0.06} r={6} /><T x={678} y={202} b={700}>Maßsystem</T>
      <path d="M614 126 H736 M640 126 V176 M690 126 V176 M640 176 l8 -14 M690 176 l-8 -14" stroke={col('accent')} strokeWidth="4" fill="none" /><rect x="652" y="142" width="26" height="26" fill={tint('teal', 0.35)} stroke={col('teal')} />
      <L d="M766 158 H836" c="ink" w={2.6} to /><Box x={840} y={124} w={148} h={68} c="teal" f={0.18} s={16}>Werkstück</Box>
      <L d="M678 218 V304" c="accent" w={3} to /><T x={692} y={250} a="start" b={720} c="accent">Regelgröße</T><T x={692} y={269} a="start" s={13}>Durchmesser / Rauhtiefe / …</T>
      <Circ x={678} y={342} r={50} ry={36} c="accent" f={0.18}>Vergleich</Circ>
      <Cyl x={888} y={290} w={92} h={42} c="muted">Prüfplan</Cyl><L d="M888 312 L728 332" c="muted" to />
      <L d="M880 372 L726 354" c="accent" /><T x={890} y={366} a="start" s={14} b={720} c="accent">Führungs-|größe</T><T x={890} y={402} a="start" s={13}>Sollwert / …</T>
      <L d="M628 342 H514" c="orange" w={3} to /><Box x={400} y={308} w={110} h={68} c="orange" f={0.18} s={17}>Regler</Box>
      <L d="M400 342 H104 V158 H286" c="orange" w={3} to /><rect x="22" y="222" width="190" height="66" rx="4" fill="var(--learning-sheet-bg)" /><T x={116} y={238} b={720} c="orange">Stellgröße</T><T x={116} y={264} s={13}>Vorschub / Drehzahl /|Kühlung / …</T>
      <path d="M400 376 L20 432 H980 L510 376 Z" fill={tint('orange', 0.1)} /><rect x="20" y="432" width="960" height="216" fill={tint('orange', 0.06)} />
      <L d="M720 540 H646" c="orange" w={3} to /><L d="M370 540 H296" c="orange" w={3} to />
      <L d="M60 604 H280 M60 604 V466" c="ink" /><L d="M66 598 C140 582 204 544 262 474" c="red" w={3} />
      <Box x={388} y={478} w={236} h={110} c="ink" f={0.04} s={17}>Auswertung der|Regelkarte</Box>
      <L d="M734 604 H956 M734 604 V466" c="ink" /><L d="M734 492 H950 M734 590 H950" c="red" dash /><L d="M740 576 L764 536 L806 558 L850 516 L880 546 L908 530 L944 568" c="accent" w={2.6} />
      <T x={170} y={628} b={700} c="orange">Stellgröße ermitteln</T><T x={506} y={628} b={700} c="orange">Regelkarte analysieren</T><T x={846} y={628} b={700} c="orange">Regelkarte führen</T>
      <T x={32} y={448} a="start" s={13} b={700} c="orange">Reglerarbeit im Detail</T>
    </Draw>
  );
}

export function Verschleisskarte() {
  const d = [[3, '08:30', 29.6], [4, '08:45', 29.5], [5, '09:00', 29.54], [6, '09:15', 29.44], [7, '09:30', 29.5], [8, '09:45', 29.4], [9, '10:00', 29.36], [10, '10:15', 29.3]];
  const X = n => 120 + (n - 3) * 88; const Y = v => 372 - ((v - 29.1) / 0.8) * 340; const de = v => v.toFixed(2).replace('.', ',');
  return (
    <Draw w={1000} h={450} label={`Qualitätsregelkarte. Rekonstruierte Stichprobenmittelwerte: ${d.map(([n, z, v]) => `Nr. ${n}, ${z} Uhr, ${de(v)}`).join('; ')}. Obere Linie bei etwa 29,733, gedruckt 29,736 OEG. Untere Linie bei etwa 29,218, gedruckt 29,264 UEG.`} src="PDF 193 / Folie 218 · Benes, Groh 2011 · Punktwerte und geometrische Linienlagen aus kalibriertem Raster rekonstruiert, gedruckte Grenzlabels unverändert">
      <rect x="84" y={Y(29.733)} width="676" height={Y(29.218) - Y(29.733)} fill={tint('green', 0.08)} />
      {[29.2, 29.4, 29.6, 29.8].map(v => <g key={v}><L d={`M84 ${Y(v)} H760`} c="line" w={1} /><T x={76} y={Y(v)} a="end" s={13}>{v.toFixed(1).replace('.', ',')}</T></g>)}
      <L d="M84 372 H772" c="ink" to /><L d="M84 372 V18" c="ink" to /><T x={64} y={24} b={700}>x̄</T>
      <L d={`M84 ${Y(29.733)} H760`} c="red" w={2.6} /><L d={`M84 ${Y(29.218)} H760`} c="red" w={2.6} />
      <L d={`M690 ${Y(29.264)} H790`} c="amber" w={2} dash />
      <L d={d.map(([n, , v], i) => `${i ? 'L' : 'M'}${X(n)} ${Y(v)}`).join(' ')} c="accent" w={3} />
      {d.map(([n, z, v]) => <g key={n}><circle cx={X(n)} cy={Y(v)} r="6" fill={col('accent')} /><T x={X(n)} y={Y(v) - 17} s={13.5} b={700}>{de(v)}</T><L d={`M${X(n)} 372 v6`} c="ink" /><T x={X(n)} y={391} s={14} b={700}>{n}</T><T x={X(n)} y={409} s={12.5} c="muted">{z}</T></g>)}
      <T x={430} y={434} s={13}>Nr. / Zeit</T>
      <T x={776} y={Y(29.733) - 4} a="start" s={16} b={720} c="red">29,736 OEG</T><T x={776} y={Y(29.733) + 18} a="start" s={13} c="muted">gezeichnet bei ≈ 29,733</T>
      <T x={798} y={Y(29.264) - 12} a="start" s={13} c="amber" b={650}>hier läge der Zahlenwert 29,264</T>
      <T x={776} y={Y(29.218) + 12} a="start" s={16} b={720} c="red">29,264 UEG</T><T x={776} y={Y(29.218) + 33} a="start" s={13} c="muted">gezeichnet bei ≈ 29,218</T>
    </Draw>
  );
}

/* ------------------------------------------------ Praxisunterlagen */
const feld = {
  name: [1, 'Prozessname', 'BESCHAFFUNG DURCHFÜHREN', 'Namenskonvention: Substantiv + Verb; Art und Inhalt sollen selbsterklärend sein.'],
  zweck: [2, 'Zweck', 'Sicherstellen, dass sämtliche von der Organisation benötigten externen Produkte bzw. Dienstleistungen zeitgerecht und in der geforderten Qualität zur Verfügung stehen.', 'Was soll erreicht werden, warum ist der Prozess wichtig, welchen Einfluss hat er?'],
  kunden: [3, 'Kunden', 'Anforderer', 'Für wen läuft der Prozess, wer sind seine Hauptkunden?'],
  erwart: [4, 'Erwartungen der Kunden', 'Zeitgerechte, wirtschaftliche und vollständige Zurverfügungstellung', 'Was erwarten die Kunden?'],
  outcome: [5, 'Outcome', 'Gelieferte Ware oder Leistung liegt beim Anforderer vor', 'Welcher charakteristische Ergebniszustand entsteht bei jedem Durchlauf?'],
  ausloeser: [6, 'Auslöser', 'Genehmigte Anforderung ist eingetroffen', 'Welches Startereignis löst den Prozess bei jedem Durchlauf aus?'],
  erster: [7, 'Erster Prozessschritt', 'Anforderung kategorisieren (Lagerentnahme, Standardprodukt, Rahmenvertrag …)', 'Wo beginnt der Ablauf?'],
  letzter: [8, 'Letzter Prozessschritt', 'Ware oder Leistung an den Anforderer liefern', 'Wo endet der Ablauf?'],
  ein: [9, 'Schnittstelle eingangsseitig', 'Genehmigungsprozess', 'Vorgelagerte Prozesse oder Stellen stoßen den Prozess mit ihrem Outcome an bzw. liefern initialen Input.'],
  aus: [10, 'Schnittstelle outcomeseitig', 'Installations- und Rechnungslegungsprozess', 'Nachgelagerte Prozesse oder Stellen werden angestoßen bzw. erhalten Produkte, Unterlagen, Informationen oder Dienstleistungen als Input.'],
  mensch: [11, 'Ressourcen: Mensch', 'Einkäufer, Logistiker und Warenübernehmer', 'Tätige und unbedingt erforderliche Personen.'],
  info: [12, 'Information, Unterlagen & Know-how', 'Beschaffungsrichtlinien, Lieferantenbewertung, Standards, Rahmenverträge', 'Standardmäßig benötigte Informationen und Unterlagen.'],
  umgebung: [13, 'Arbeitsumgebung, Betriebsmittel, Infrastruktur', 'Beschaffungssystem', 'Betriebsmittel und Infrastruktur.'],
  erfolg: [14, 'Erfolgsfaktoren', 'Auswahl geeigneter Lieferanten, zeitnahe Bestellnachverfolgung', 'Voraussetzungen für einen zufriedenstellenden Ablauf und Ansatzpunkte für künftige Prozessziele.'],
};
// Die Leervorlage beschriftet drei Felder etwas anders als das Beispiel.
const leerLabel = { kunden: 'Kunden des Prozesses', ein: 'Schnittstellen eingangsseitig', aus: 'Schnittstellen outcomeseitig' };
const anordnung = ['name', 'zweck', 'ein', 'ausloeser', 'erster', 'letzter', 'outcome', 'aus', 'kunden', 'erwart', 'mensch', 'info', 'umgebung', 'erfolg'];

export function Prozessblatt({ leer }) {
  return (
    <figure className="v2-qm2-fig">
      <dl className={`v2-qm2-blatt${leer ? ' v2-qm2-blatt--leer' : ''}`}>
        {anordnung.map(k => {
          const [n, l, v, q] = feld[k];
          return (
            <div key={k} data-feld={k}>
              <dt><span>{n}</span>{(leer && leerLabel[k]) || l}</dt>
              {leer ? <dd className="v2-qm2-blatt__zeile"><span className="sr-only">leeres Feld</span></dd> : <><dd>{v}</dd><dd className="v2-qm2-blatt__frage">{q}</dd></>}
            </div>
          );
        })}
      </dl>
      <figcaption className="v2-qm2-cap">
        {leer
          ? <>Leervorlage Schritt I mit denselben 14 Feldern. <i>Zusatzunterlagen Seite 2 · Nummern folgen der Feldreihenfolge der Quelle</i></>
          : <>Prozessidentifikation und -abgrenzung am ausgefüllten Beispiel; klein darunter die Leitfrage des Feldes. <i>Zusatzunterlagen Seite 1 · Nummern folgen der Feldreihenfolge der Quelle, die Anordnung zeigt den Durchlauf</i></>}
      </figcaption>
    </figure>
  );
}

// Schreibvorlage: leere Zellen, Skalen zum Ankreuzen, sonst nichts.
export function Bogen({ titel, kopf, spalten, zeilen, nummer, src }) {
  return (
    <figure className="v2-qm2-fig v2-qm2-bogen">
      <div className="v2-qm2-bogen__kopf"><strong>{titel}</strong>{kopf?.map(k => <span key={k}>{k}</span>)}</div>
      <ReadingWindow className="overflow-x-auto">
        <table style={{ minWidth: spalten.length > 5 ? 860 : 680 }}>
          <thead><tr>{nummer && <th scope="col">Nr.</th>}{spalten.map(s => <th key={s.l} scope="col" style={{ width: s.w }}>{s.l}{s.skala && <small>{s.skala}</small>}</th>)}</tr></thead>
          <tbody>{Array.from({ length: zeilen }, (_, i) => <tr key={i}>{nummer && <td>{i + 1}</td>}{spalten.map(s => <td key={s.l}><span aria-hidden="true" /></td>)}</tr>)}</tbody>
        </table>
      </ReadingWindow>
      <figcaption className="v2-qm2-cap"><i>{src}</i></figcaption>
    </figure>
  );
}

export function SiebenMVorlage() {
  return (
    <Graete
      w={900} h={360} kopf="Wirkung" kw={120} lauf={86} label="Fischgräte der Vorlage: oben Material, Maschine, Mensch; unten Management, Messbarkeit, Methode; Wirkung am Ende. Sechs beschriftete Äste."
      src="Handschriftliche Vorlage, Zusatzunterlagen Seite 5 · Titel „7-M-Methode“, sechs beschriftete Äste · Wirkung im Original links"
      ribs={[
        { n: 'Material', x: 250, up: true, c: 'teal' }, { n: 'Maschine', x: 480, up: true, c: 'teal' }, { n: 'Mensch', x: 710, up: true, c: 'teal' },
        { n: 'Management', x: 250, c: 'accent' }, { n: 'Messbarkeit', x: 480, c: 'accent' }, { n: 'Methode', x: 710, c: 'accent' },
      ]}
    />
  );
}
