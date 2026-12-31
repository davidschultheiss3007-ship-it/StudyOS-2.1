// Große Skizzen: mehr als acht Beschriftungen oder mehrere Teile. Das Prüfskript zählt sie mit vier Minuten.
import { Box, Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';
import { Achsen, Kurve, Linie, Lot, Punkt } from '@/components/learning/notebook/Achsen.jsx';

// Pfeil entlang eines Pfads. p = pfeil-Funktion aus Fig, f = Farbe von Linie und Spitze.
const Pf = ({ d, p, f, strich }) => <path d={d} className={`${f ? 'ln-' + f : 'ln'}${strich ? ' strich' : ''}`} markerEnd={p(f ?? 'ink')} />;

// Tiefgestellter Index in SVG-Text.
const tief = (a, b) => <>{a}<tspan baselineShift="sub" fontSize="9">{b}</tspan></>;

// Werttreiberbaum (4.10): Pfeile und Zuordnung wie im Skript.
export function Werttreiber({ title }) {
  return (
    <Fig title={title} w={640} h={318} max={760}
      label="Operating beeinflusst Umsatzwachstum, Gewinnmarge und Steuersatz, Investition das Umlauf- und Anlagevermögen, Finanzierung die Kapitalkosten und das Fremdkapital. Die Werttreiber wirken über betrieblichen Cashflow, risikofreien Zins und Fremdkapital auf den Shareholder Value und damit auf die Eigentümerrendite.">
      {p => (
        <>
          <Box x={175} y={8} w={150} h={42} t={['Geschaffener', 'Shareholder Value']} c="box-ok" tc="t-b" />
          <Box x={430} y={8} w={170} h={42} t={['Eigentümerrendite', 'Dividenden, Kursgewinne']} kopf rund={20} c="box-ton" />
          <Pf p={p} d="M325 29 H428" />
          <Box x={175} y={100} w={130} h={40} t={['Betrieblicher', 'Cashflow']} c="box-ton" tc="t-b" />
          <Box x={360} y={100} w={110} h={40} t={['Risikofreier', 'Zins']} c="box-ton" tc="t-b" />
          <Box x={510} y={100} w={90} h={40} t={['Fremd-', 'kapital']} c="box-ton" tc="t-b" />
          <Pf p={p} d="M235 100 V52" />
          <Pf p={p} d="M415 100 V84 H265 V52" />
          <Pf p={p} d="M555 100 V70 H295 V52" />
          <Box x={5} y={190} w={105} h={62} t={['Dauer der', 'Wert-', 'steigerung']} />
          <Box x={125} y={190} w={170} h={62} t={['Umsatzwachstum', 'betriebl. Gewinnmarge', 'Gewinnsteuersatz']} />
          <Box x={310} y={190} w={140} h={62} t={['Investitionen in', 'Umlauf- und', 'Anlagevermögen']} />
          <Box x={465} y={190} w={95} h={62} t={['Kapital-', 'kosten']} />
          <Pf p={p} d="M57 190 V165 H200 V142" />
          <Pf p={p} d="M235 190 V142" />
          <Pf p={p} d="M370 190 V165 H280 V142" />
          <Pf p={p} d="M512 190 V165 H415 V142" />
          <Box x={160} y={280} w={100} h={28} t="Operating" rund={14} c="box-warn" />
          <Box x={330} y={280} w={100} h={28} t="Investition" rund={14} c="box-warn" />
          <Box x={462} y={280} w={100} h={28} t="Finanzierung" rund={14} c="box-warn" />
          <Pf p={p} d="M210 280 V254" />
          <Pf p={p} d="M380 280 V254" />
          <Pf p={p} d="M512 280 V254" />
          <Pf p={p} d="M562 294 H620 V120 H602" />
        </>
      )}
    </Fig>
  );
}

// Kapitalmarktlinie r = 3 + 0,4σ als Tangente an die Effizienzkurve in M (σ = 5, r = 5) (4.20). Schematische Werte.
export function Kapitalmarktlinie({ title }) {
  const eff = x => 5 + 1.6 * Math.log((x - 1) / 4);
  return (
    <Achsen title={title} x="Risiko σ" y="Rendite r" xm={10} ym={7.4} w={560} h={310} max={680}
      label="Die Kapitalmarktlinie startet beim risikolosen Zins in A und berührt die Effizienzkurve im Marktportfolio M. B liegt auf der Linie zwischen A und M, X liegt bei gleichem Risiko darunter, C liegt auf der Linie rechts von M.">
      {s => (
        <>
          <Lot s={s} p={[5, 5]} tx={tief('σ', 'M')} ty={tief('r', 'M')} />
          <path d={`M${s.X(0)} ${s.Y(3)} H${s.X(9.5)}`} className="ln-hell strich" />
          <path d={`M${s.X(9.2)} ${s.Y(3.05)} V${s.Y(4.95)}`} className="ln-ok" markerEnd={s.pfeil('ok')} markerStart={s.pfeil('ok')} />
          <path d={`M${s.X(5)} ${s.Y(5)} H${s.X(9.5)}`} className="ln-hell strich" />
          <T x={s.X(9.2) + 8} y={s.Y(4.2)} c="t-b t-ok" t={<>{tief('r', 'M')} − {tief('r', 'f')}</>} />
          <T x={s.X(9.2) + 8} y={s.Y(3.45)} c="t-b t-ok" t="Risikoprämie" />
          <Kurve s={s} f={eff} von={1.25} bis={8.4} c="ln-pur dick" t="Effizienzkurve" tc="t-b t-pur" dy={12} />
          <Linie s={s} von={[0, 3]} bis={[9.6, 6.84]} t="Kapitalmarktlinie" tc="t-b t-blau" dx={-20} dy={-8} />
          <T x={s.X(0) - 6} y={s.Y(3) + 4} a="end" c="t-b" t={tief('r', 'f')} />
          <Punkt s={s} p={[0, 3]} t="A" dy={16} />
          <Punkt s={s} p={[3, 4.2]} t="B" dx={-12} dy={-8} />
          <Punkt s={s} p={[3, 3.45]} t="X" dy={12} />
          <Punkt s={s} p={[5, 5]} t="M" dx={-6} dy={-10} />
          <Punkt s={s} p={[8, 6.2]} t="C" dx={-4} dy={-10} />
          <T x={s.X(0.35)} y={s.Y(4.5)} c="t-m" t="EK-Finanzierung" />
          <T x={s.X(4.6)} y={s.Y(6.3)} c="t-m" t="FK-Finanzierung" />
        </>
      )}
    </Achsen>
  );
}

// Zusammenhang der drei Rechnungen (1.14).
export function Abschluss({ title }) {
  const zeile = (x, y, w, h, t, c = 'box') => <Box x={x} y={y} w={w} h={h} t={t} c={c} rund={0} />;
  return (
    <Fig title={title} w={620} h={262} max={740}
      label="Die Veränderung der liquiden Mittel aus der Kapitalflussrechnung fließt in die liquiden Mittel der Bilanz, der Jahresüberschuss der GuV in das Eigenkapital. Kapitalfluss und Aktiva ergeben Liquiditätskennzahlen, Passiva und GuV Rentabilitätskennzahlen.">
      {p => (
        <>
          <T x={70} y={14} a="middle" c="t-b" t="Kapitalflussrechnung" />
          {zeile(5, 22, 130, 28, 'Einzahlungen')}{zeile(5, 50, 130, 28, '− Auszahlungen')}{zeile(5, 78, 130, 38, ['= Veränderung', 'liquider Mittel'], 'box-teal')}
          <T x={310} y={34} a="middle" c="t-b" t="Bilanz" />
          {zeile(190, 42, 120, 96, ['Anlage- und', 'Umlaufvermögen'])}{zeile(190, 138, 120, 34, 'Liquide Mittel', 'box-teal')}
          {zeile(310, 42, 120, 44, 'Eigenkapital')}{zeile(310, 86, 120, 34, 'Jahresüberschuss', 'box-pur')}{zeile(310, 120, 120, 52, 'Fremdkapital')}
          <T x={550} y={14} a="middle" c="t-b" t="GuV" />
          {zeile(485, 22, 130, 28, 'Erträge')}{zeile(485, 50, 130, 28, '− Aufwendungen')}{zeile(485, 78, 130, 38, '= Jahresüberschuss', 'box-pur')}
          <Pf p={p} f="teal" d="M70 116 V155 H187" />
          <Pf p={p} f="pur" d="M485 103 H433" />
          <path d="M5 186 V194 H308 V186 M312 186 V194 H615 V186" className="ln" />
          <Box x={70} y={212} w={180} h={32} t="Liquiditätskennzahlen" c="box-teal" tc="t-b" />
          <Box x={370} y={212} w={180} h={32} t="Rentabilitätskennzahlen" c="box-pur" tc="t-b" />
          <path d="M160 194 V212 M460 194 V212" className="ln" />
        </>
      )}
    </Fig>
  );
}

// Baum der Finanzmärkte und Kreislauf Unternehmen – Kapitalmarkt (7.16).
export function Finanzmaerkte({ title }) {
  return (
    <Fig title={title} w={700} h={250} max={820}
      label="Finanzmärkte gliedern sich in Geld-, Kapital- und Währungsmärkte, Kapitalmärkte in außerbörsliche mit Eigen- und Fremdkapitalmarkt und Börsen mit Aktien- und Anleihenmarkt. Kapitalmärkte stellen Unternehmen Kapital bereit und erhalten dafür die erwartete Rendite.">
      {p => (
        <>
          <Box x={140} y={5} w={130} h={30} t="Finanzmärkte" c="box-ton" tc="t-b" />
          <path d="M205 35 V56 M50 75 V56 H360 V75 M205 56 V75" className="ln" />
          <Box x={5} y={75} w={95} h={30} t="Geldmarkt" />
          <Box x={145} y={75} w={120} h={30} t="Kapitalmarkt" c="box-ton" tc="t-b" />
          <Box x={305} y={75} w={115} h={30} t="Währungsmarkt" />
          <path d="M205 105 V122 M108 140 V122 H308 V140" className="ln" />
          <Box x={45} y={140} w={126} h={30} t="außerbörslich" />
          <Box x={240} y={140} w={136} h={30} t="organisiert (Börse)" />
          <path d="M108 170 V187 M52 205 V187 H158 V205 M308 170 V187 M258 205 V187 H362 V205" className="ln" />
          <Box x={5} y={205} w={94} h={30} t="EK-Markt" />
          <Box x={110} y={205} w={94} h={30} t="FK-Markt" />
          <Box x={214} y={205} w={94} h={30} t="Aktien" />
          <Box x={318} y={205} w={94} h={30} t="Anleihen" />
          <Box x={515} y={12} w={120} h={34} t="Unternehmen" c="box-teal" tc="t-b" />
          <Box x={515} y={196} w={120} h={34} t="Kapitalmarkt" c="box-ton" tc="t-b" />
          <path d="M548 46 V194" className="ln" markerEnd={p('ink')} />
          <path d="M602 196 V48" className="ln" markerEnd={p('ink')} />
          <T x={540} y={96} a="end" t={['erwartete', 'Rendite']} />
          <T x={610} y={96} t={['Kapital']} />
          <path d="M515 213 H458 V29 H513" className="ln-hell strich" markerEnd={p('ink')} />
          <path d="M635 29 H692 V213 H637" className="ln-hell strich" markerEnd={p('ink')} />
          <T x={466} y={140} c="t-m" t={['Preise,', 'Risiken']} />
          <T x={685} y={140} a="end" c="t-m" t={['Strategie,', 'Erfolg']} />
        </>
      )}
    </Fig>
  );
}

// Finanzierungs- und Unternehmensphasen mit Kurven und Quellen (8.18). Kurven schematisch nach der Folie.
export function Phasen({ title }) {
  const sp = [[95, 100, 'Seed'], [200, 110, 'Start-up'], [315, 145, 'Later Stage'], [465, 105, 'Buy-out'], [575, 110, 'Divesting']];
  const inhalt = [['Konzept', 'F&E'], ['Gründung', 'Markteinführung'], ['Expansion, Bridge', 'Akquisition, Turnaround'], ['Spin-off', 'MBO, MBI'], ['IPO, Trade Sale', 'Liquidation']];
  const quelle = (y, x1, x2, t, c) => <><rect x={x1} y={y} width={x2 - x1} height={19} className={c} /><T x={(x1 + x2) / 2} y={y + 14} a="middle" t={t} /></>;
  return (
    <Fig title={title} w={690} h={345} max={820}
      label="Seed und Start-up sind Early Stage, danach Later Stage, Buy-out und Divesting. Das Risiko ist früh am höchsten, der Kapitalbedarf in der Start-up- und Later-Phase, der Gewinn wird erst später positiv. Eigene Mittel und Fördermittel finanzieren früh, Private Equity fast durchgehend, Mezzanine, Börse und Fremdkapital später.">
      <T x={5} y={26} c="t-b" t="Phase" />
      {sp.map(([x, w, t], i) => <g key={t}><Box x={x} y={6} w={w} h={30} t={t} c={i < 2 ? 'box-warn' : 'box-ton'} tc="t-b" rund={0} /><Box x={x} y={36} w={w} h={48} t={inhalt[i]} rund={0} /></g>)}
      <T x={5} y={64} c="t-b" t="Unternehmen" />
      <T x={5} y={155} c="t-b" t="Verlauf" />
      <path d="M95 155 H685 M95 96 V214" className="ax" />
      <path d="M95 155 C115 95 145 95 175 100 C260 112 330 140 425 148" className="ln-err dick" />
      <path d="M95 155 C160 120 220 112 270 115 C330 118 380 132 425 142" className="ln-warn dick strich" />
      <path d="M95 155 C115 200 140 208 170 208 C260 205 300 160 350 145 C420 120 540 108 640 104" className="ln-ok dick" />
      <T x={182} y={96} c="t-b t-err" t="Risiko" />
      <T x={315} y={112} c="t-b t-warn" t="Kapitalbedarf" />
      <T x={245} y={204} c="t-b t-ok" t="Gewinn/Verlust" />
      <T x={5} y={278} c="t-b" t="Quellen" />
      {quelle(228, 95, 255, 'Eigene Mittel', 'box-warn')}
      {quelle(251, 95, 255, 'Fördermittel', 'box-warn')}
      {quelle(228, 335, 685, 'Fremdkapital', 'box-ton')}
      {quelle(251, 365, 685, 'Börse', 'box-ton')}
      {quelle(274, 200, 685, 'Mezzanine', 'box-ton')}
      {quelle(297, 135, 685, 'Private Equity', 'box-pur')}
      <T x={390} y={338} a="middle" c="t-m" t="Unternehmensreife nimmt zu →" />
    </Fig>
  );
}

// Private-Equity-Struktur mit Beteiligten und Kapitalfluss (8.20, 8.21).
export function PEStruktur({ title }) {
  return (
    <Fig title={title} w={640} h={330} max={760}
      label="Investoren beteiligen sich indirekt über Private-Equity-Firma und Fonds, auch über Dachfonds, oder direkt. Das Kapital geht in Seed-, Venture- und Private-Equity-Beteiligungen. Der Exit zahlt an die Investoren zurück.">
      {p => (
        <>
          <Box x={90} y={8} w={400} h={44} t={['Investoren = Limited Partners (LP)', 'Pensionsfonds, Versicherungen, Stiftungen, Family Offices, Private']} kopf c="box-teal" />
          <rect x={20} y={100} width={520} height={122} className="ln-hell strich" fill="none" />
          <T x={530} y={118} a="end" c="t-m" t="Vehikel" />
          <Box x={60} y={110} w={170} h={36} t={['PE-Firma', 'General Partner (GP)']} kopf c="box-ton" />
          <Box x={60} y={176} w={170} h={36} t="PE-Fonds" c="box-ton" tc="t-b" />
          <Box x={320} y={110} w={130} h={102} t={['Private', 'Equity']} c="box-pur" tc="t-b" />
          <Pf p={p} d="M145 52 V108" />
          <Pf p={p} d="M385 52 V108" />
          <T x={152} y={80} t="indirekt, auch über Dachfonds" />
          <T x={392} y={80} t="direkt" />
          <Pf p={p} d="M145 146 V174" />
          <path d="M233 128 H317" className="ln" markerEnd={p('ink')} markerStart={p('ink')} />
          <path d="M233 194 H317" className="ln" markerEnd={p('ink')} markerStart={p('ink')} />
          <path d="M385 212 V246 M115 266 V246 H385 M250 246 V266 M385 246 V266" className="ln" />
          <Box x={55} y={266} w={120} h={32} t="Seed" />
          <Box x={190} y={266} w={120} h={32} t="Venture Capital" />
          <Box x={325} y={266} w={120} h={32} t="PE (Later)" />
          <T x={250} y={320} a="middle" c="t-m" t="Portfoliounternehmen: Early → Growth → Later Stage" />
          <Pf p={p} d="M445 282 H508" />
          <Box x={510} y={264} w={70} h={36} t="Exit" c="box-warn" tc="t-b" />
          <Pf p={p} f="ok" d="M580 282 H610 V30 H492" />
          <T x={602} y={160} a="end" c="t-b t-ok" t="Geld" />
        </>
      )}
    </Fig>
  );
}

// Struktur einer ABS-Transaktion mit Forderungs- und Geldrichtung (13.33).
export function ABSStruktur({ title }) {
  return (
    <Fig title={title} w={660} h={300} max={780}
      label="Der Originator hat Forderungen gegen Drittschuldner und verkauft sie an die Zweckgesellschaft, von der er liquide Mittel erhält. Sicherungsgeber stellen Sicherheiten, Agenturen das Rating. Das Bankenkonsortium übernimmt die ABS und platziert sie bei Investoren, der Emissionserlös fließt zurück.">
      {p => (
        <>
          <Box x={5} y={12} w={130} h={36} t="Drittschuldner" />
          <Box x={245} y={8} w={170} h={44} t={['Originator', 'verkauft Forderungen']} kopf c="box-warn" />
          <Box x={245} y={92} w={170} h={44} t={['Zweckgesellschaft', 'SPV mit Asset-Pool']} kopf c="box-ton" />
          <Box x={245} y={176} w={170} h={36} t="Bankenkonsortium" tc="t-b" />
          <Box x={245} y={252} w={170} h={36} t="Investoren" c="box-teal" tc="t-b" />
          <Box x={5} y={96} w={130} h={36} t="Sicherungsgeber" />
          <Box x={525} y={96} w={130} h={36} t="Ratingagentur" />
          <Pf p={p} d="M243 30 H138" />
          <T x={190} y={24} a="middle" t="Forderung" />
          <Pf p={p} d="M137 114 H243" />
          <T x={190} y={108} a="middle" t="Sicherheit" />
          <Pf p={p} d="M523 114 H418" />
          <T x={470} y={108} a="middle" t="Rating" />
          <Pf p={p} d="M300 52 V90" /><Pf p={p} f="ok" d="M360 92 V54" />
          <T x={292} y={76} a="end" t="Forderungen" /><T x={368} y={76} c="t-ok" t="Geld" />
          <Pf p={p} d="M300 136 V174" /><Pf p={p} f="ok" d="M360 176 V138" />
          <T x={292} y={160} a="end" t="ABS" /><T x={368} y={160} c="t-ok" t="Emissionserlös" />
          <Pf p={p} d="M300 212 V250" /><Pf p={p} f="ok" d="M360 252 V214" />
          <T x={292} y={236} a="end" t="ABS platziert" /><T x={368} y={236} c="t-ok" t="Emissionserlös" />
        </>
      )}
    </Fig>
  );
}
