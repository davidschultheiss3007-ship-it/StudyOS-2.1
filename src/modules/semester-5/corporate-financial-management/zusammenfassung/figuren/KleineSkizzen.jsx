// Kleine Skizzen: höchstens acht Beschriftungen. Das Prüfskript zählt sie mit zwei Minuten.
import { Box, Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';
import { Achsen, Flaeche, Kurve, Lot } from '@/components/learning/notebook/Achsen.jsx';

// Portfoliorisiko fällt mit der Zahl der Wertpapiere bis auf das Marktrisiko (4.18). Schematisch.
export function Diversifikation({ title }) {
  const f = n => 2 + 6 * Math.exp(-n / 5);
  const ecken = Array.from({ length: 41 }, (_, i) => [i / 2, f(i / 2)]);
  return (
    <Achsen title={title} x="Anzahl Papiere" y="Risiko" xm={20} ym={8.5} h={230}
      label="Das Portfoliorisiko fällt mit der Anzahl verschiedener Wertpapiere und nähert sich dem systematischen Risiko, das als Sockel bleibt.">
      {s => (
        <>
          <Flaeche s={s} ecken={[[0, 2], ...ecken, [20, 2]]} c="fill-oks" />
          <Flaeche s={s} ecken={[[0, 0], [0, 2], [20, 2], [20, 0]]} c="voll-ton" t="systematisch = Markt" />
          <Kurve s={s} f={f} von={0} bis={20} />
          <T x={s.X(0.6)} y={s.Y(2.5)} c="t-b t-ok" t="unsystematisch" />
          <T x={s.X(6)} y={s.Y(4.9)} t="mehr Papiere → Firmenrisiko streut sich weg" />
        </>
      )}
    </Achsen>
  );
}

// Zieldreieck (1.13): jede Seite ist ein Zielkonflikt, Unabhängigkeit kommt dazu.
export function Zieldreieck({ title }) {
  return (
    <Fig title={title} w={460} h={150} max={520}
      label="Liquidität, Sicherheit und Rentabilität stehen paarweise in Wechselwirkung. Unabhängigkeit ergänzt das Dreieck.">
      {p => (
        <>
          <Box x={110} y={6} w={100} h={32} t="Liquidität" c="box-ton" tc="t-b" />
          <Box x={10} y={108} w={110} h={32} t="Sicherheit" c="box-ton" tc="t-b" />
          <Box x={200} y={108} w={110} h={32} t="Rentabilität" c="box-ton" tc="t-b" />
          <path d="M138 42 L82 104" className="ln-ton" markerEnd={p('ton')} markerStart={p('ton')} />
          <path d="M182 42 L238 104" className="ln-ton" markerEnd={p('ton')} markerStart={p('ton')} />
          <path d="M124 124 H196" className="ln-ton" markerEnd={p('ton')} markerStart={p('ton')} />
          <T x={330} y={86} a="middle" c="t-xl t-b" t="+" />
          <Box x={350} y={64} w={105} h={32} t="Unabhängigkeit" c="box" tc="t-b" />
        </>
      )}
    </Fig>
  );
}

// Veränderung der Barmittel von Global 2018 als Treppe (2.22), Werte in Mio. €.
export function Cashbruecke({ title }) {
  const Y = v => 100 - v * 5;
  const balken = (x, von, bis, c) => <rect x={x} y={Math.min(Y(von), Y(bis))} width={74} height={Math.max(2, Math.abs(Y(von) - Y(bis)))} className={c} />;
  return (
    <Fig title={title} w={520} h={250} max={600}
      label="Operativer Cashflow minus 1,2, Investitionen minus 21,0, Finanzierung plus 23,9, zusammen plus 1,7 Millionen Euro.">
      <path d={`M20 ${Y(0)} H510`} className="ax" />
      {balken(40, 0, -1.2, 'box-err')}
      {balken(165, -1.2, -22.2, 'box-err')}
      {balken(290, -22.2, 1.7, 'box-ok')}
      {balken(415, 0, 1.7, 'voll-ton')}
      <path d={`M114 ${Y(-1.2)} H165 M239 ${Y(-22.2)} H290 M364 ${Y(1.7)} H415`} className="ln strich" />
      <T x={77} y={74} a="middle" c="t-b" t={['Operativ', '−1,2']} />
      <T x={202} y={74} a="middle" c="t-b" t={['Investition', '−21,0']} />
      <T x={327} y={62} a="middle" c="t-b" t={['Finanzierung', '+23,9']} />
      <T x={452} y={62} a="middle" c="t-b" t={['Barmittel', '+1,7']} />
      <T x={376} y={170} c="t-m" t="Kredit gleicht alles aus" />
    </Fig>
  );
}

// Prinzipal-Agent-Beziehung (7.6).
export function PrinzipalAgent({ title }) {
  return (
    <Fig title={title} w={560} h={180} max={640}
      label="Der Prinzipal beauftragt den Agenten, der Agent leistet für den Prinzipal. Beide maximieren ihren eigenen Nutzen. Der Agent hat einen Informationsvorsprung.">
      {p => (
        <>
          <Box x={70} y={55} w={130} h={52} t={['Prinzipal', 'z. B. Aktionäre']} kopf rund={24} c="box-ton" />
          <Box x={360} y={55} w={130} h={52} t={['Agent', 'z. B. Management']} kopf rund={24} c="box-warn" />
          <path d="M170 53 C230 22 330 22 390 53" className="ln" markerEnd={p('ink')} />
          <path d="M390 109 C330 140 230 140 170 109" className="ln" markerEnd={p('ink')} />
          <T x={280} y={20} a="middle" c="t-b" t="beauftragt" />
          <T x={280} y={150} a="middle" c="t-b" t="leistet" />
          <T x={280} y={77} a="middle" c="t-b t-err" t={['Agent weiß mehr', '(asymmetrisch)']} />
          <path d="M80 57 C10 25 10 137 78 107" className="ln" markerEnd={p('ink')} />
          <path d="M480 57 C550 25 550 137 482 107" className="ln" markerEnd={p('ink')} />
          <T x={280} y={174} a="middle" c="t-m" t="Schleifen: jeder maximiert eigenen Nutzen" />
        </>
      )}
    </Fig>
  );
}

// J-Curve (8.27): Jahreszahlungen aus der Folie abgelesen, Kurve = laufende Summe.
export function JKurve({ title }) {
  const abruf = [15, 35, 25, 15, 10], rueck = [0, 0, 0, 0, 12, 16, 32, 48, 35, 25, 14, 3];
  const summe = rueck.reduce((l, z, i) => [...l, (l.at(-1) ?? 0) + z - (abruf[i] ?? 0)], []);
  const X = j => 45 + j * 37, Y = v => 100 - v * 0.8;
  return (
    <Fig title={title} w={540} h={205} max={640}
      label="Schema: Kapitalabrufe in den Jahren eins bis fünf, Ausschüttungen ab Jahr fünf. In Jahr fünf gibt es beides. Der kumulierte Cashflow fällt bis Jahr vier und wird etwa in Jahr acht positiv.">
      <path d={`M45 ${Y(0)} H515 M45 20 V185`} className="ax" />
      {abruf.map((z, i) => <rect key={i} x={X(i + 1) - 8} y={Y(0)} width={16} height={z * 0.8} className="box-err" />)}
      {rueck.map((z, i) => z ? <rect key={i} x={X(i + 1) - 8} y={Y(z)} width={16} height={z * 0.8} className="box-blau" /> : null)}
      <path d={'M' + [0, ...summe].map((v, i) => `${X(i)} ${Y(v)}`).join(' L')} className="ln-ton dick" />
      <T x={8} y={14} c="t-m" t="Mio." />
      <T x={515} y={Y(0) + 16} a="end" c="t-m" t="12 Jahre" />
      <T x={X(1) + 5} y={Y(0) - 10} c="t-b t-err" t="Kapitalabrufe" />
      <T x={X(6) - 6} y={Y(0) - 46} a="middle" c="t-b t-blau" t="Ausschüttungen" />
      <T x={X(5)} y={Y(0) + 30} a="middle" c="t-b" t="Jahr 5: beides" />
      <T x={X(4)} y={Y(-90) + 22} a="middle" c="t-b" t="Tief: Jahr 4" />
      <T x={X(12) + 4} y={Y(85) - 8} a="end" c="t-b" t="Cashflow kumuliert" />
    </Fig>
  );
}

// Bürgschaft mit Reihenfolge und Zahlungsrichtungen (10.24). Gestrichelt = nur bei Ausfall.
export function Buergschaft({ title }) {
  return (
    <Fig title={title} w={560} h={190} max={640}
      label="Eins: Der Bürge übernimmt gegenüber dem Kreditgeber die Bürgschaft. Zwei: Kreditgewährung. Drei: Kreditrückzahlung. Vier a: Bei Nichtleistung zahlt der Bürge an den Kreditgeber. Vier b: Der Kreditnehmer erstattet dem Bürgen den Betrag.">
      {p => (
        <>
          <Box x={20} y={25} w={130} h={42} t="Kreditgeber" c="box-ton" tc="t-b" />
          <Box x={400} y={25} w={130} h={42} t="Kreditnehmer" c="box-warn" tc="t-b" />
          <Box x={215} y={135} w={120} h={42} t="Bürge" c="box-teal" tc="t-b" />
          <path d="M398 36 H153" className="ln" markerEnd={p('ink')} />
          <path d="M152 56 H397" className="ln" markerEnd={p('ink')} />
          <T x={275} y={29} a="middle" t="3 Rückzahlung" />
          <T x={275} y={74} a="middle" t="2 Kredit" />
          <path d="M213 166 H45 V70" className="ln" markerEnd={p('ink')} />
          <path d="M213 146 H105 V70" className="ln-err strich" markerEnd={p('err')} />
          <path d="M465 67 V156 H338" className="ln-err strich" markerEnd={p('err')} />
          <T x={129} y={184} a="middle" t="1 Bürgschaft" />
          <T x={113} y={112} c="t-err" t="4a zahlt bei Ausfall" />
          <T x={457} y={112} a="end" c="t-err" t="4b erstattet dem Bürgen" />
        </>
      )}
    </Fig>
  );
}

// Merton: Auszahlung an EK und FK am Ende der Laufzeit (12.11 bis 12.14). Schematisch, F = 90, Höchstwert 200.
export function Merton({ title }) {
  const X = v => 50 + v * 2, Y = v => 170 - v * 1.2, F = 90;
  return (
    <Fig title={title} w={520} h={205} max={620}
      label="Das Fremdkapital erhält den Unternehmenswert, höchstens aber F. Das Eigenkapital erhält unterhalb von F nichts und darüber den Rest.">
      <path d={`M50 20 V${Y(0)} H470`} className="ax" />
      <path d={`M${X(F)} ${Y(F)} V${Y(0)}`} className="ln-hell strich" />
      <path d={`M${X(0)} ${Y(0)} L${X(F)} ${Y(F)} H${X(200)}`} className="ln-blau dick" />
      <path d={`M${X(0)} ${Y(0)} H${X(F)} L${X(200)} ${Y(110)}`} className="ln-ok dick" />
      <T x={6} y={16} c="t-m" t="Zahlung" />
      <T x={470} y={198} a="end" c="t-m" t="Unternehmenswert UW" />
      <T x={X(F)} y={188} a="middle" c="t-b" t="F" />
      <T x={140} y={48} a="middle" c="t-b t-err" t="Insolvenz" />
      <T x={X(118)} y={52} a="middle" c="t-b" t="FK: höchstens F" />
      <T x={X(160)} y={118} c="t-b t-ok" t="EK: Rest" />
    </Fig>
  );
}

// Credit Default Swap: Zahlungsrichtungen ohne und mit Kreditereignis (12.20).
export function CDS({ title }) {
  return (
    <Fig title={title} w={600} h={170} max={700}
      label="Der Sicherungsnehmer zahlt dem Sicherungsgeber laufend die Prämie. Ohne Kreditfall zahlt der Geber nichts, im Kreditfall leistet er die Ausgleichszahlung.">
      {p => (
        <>
          <Box x={10} y={25} w={165} h={64} t={['Sicherungsgeber', 'Protection-Verkäufer']} kopf c="box-ton" />
          <Box x={425} y={25} w={165} h={64} t={['Sicherungsnehmer', 'Protection-Käufer']} kopf c="box-warn" />
          <Box x={425} y={125} w={165} h={34} t="Referenzschuldner" />
          <path d="M423 40 H178" className="ln" markerEnd={p('ink')} />
          <path d="M177 74 H422" className="ln-err" markerEnd={p('err')} />
          <path d="M507 91 V123" className="ln" markerEnd={p('ink')} markerStart={p('ink')} />
          <T x={300} y={32} a="middle" c="t-b" t="Prämie (CDS-Spread)" />
          <T x={300} y={66} a="middle" c="t-b t-err" t="Kreditfall: Ausgleich" />
          <T x={300} y={95} a="middle" c="t-m" t="kein Kreditfall: null" />
        </>
      )}
    </Fig>
  );
}

// Wert einer Wandelanleihe (13.10): 15 Aktien × Kurs gegen 1.000 €. Kurve vor Fälligkeit schematisch.
export function Wandelanleihe({ title }) {
  const X = k => 50 + (k - 30) * 3.6, Y = w => 180 - w * 0.075;
  const vor = k => 500 + 7.5 * k + Math.sqrt((7.5 * k - 500) ** 2 + 90 ** 2);
  const ks = Array.from({ length: 24 }, (_, i) => 30 + i * 5);
  return (
    <Fig title={title} w={520} h={215} max={620}
      label="Unter einem Kurs von 66,67 Euro ist die Anleihe mit 1.000 Euro mehr wert, darüber die 15 Aktien. Vor Fälligkeit liegt die Wandelanleihe über beiden.">
      <path d={`M50 10 V${Y(0)} H480`} className="ax" />
      <path d={`M${X(66.67)} ${Y(1000)} V${Y(0)}`} className="ln-hell strich" />
      <path d={`M${X(30)} ${Y(1000)} H${X(145)}`} className="ln-blau" />
      <path d={`M${X(30)} ${Y(450)} L${X(145)} ${Y(2175)}`} className="ln-ok" />
      <path d={'M' + ks.map(k => `${X(k)} ${Y(vor(k))}`).join(' L')} className="ln-ton dick" />
      <T x={X(140)} y={Y(1000) + 17} a="end" c="t-b" t="Anleihe 1.000 €" />
      <T x={X(43)} y={Y(500) + 14} c="t-b t-ok" t="15 Aktien" />
      <T x={X(92)} y={Y(1700)} a="end" c="t-b" t="Wandelanleihe vor Fälligkeit" />
      <T x={X(66.67)} y={197} a="middle" c="t-b" t="66,67" />
      <T x={480} y={208} a="end" c="t-m" t="Aktienkurs €" />
    </Fig>
  );
}

// Factoring mit drei Beteiligten (13.24).
export function Factoring({ title }) {
  return (
    <Fig title={title} w={580} h={205} max={660}
      label="Das Unternehmen liefert auf Ziel an den Kunden und verkauft die Forderung an den Factor. Der Factor zahlt einen Vorschuss und erhält später die Zahlung des Kunden. Er prüft die Bonität beider.">
      {p => (
        <>
          <Box x={210} y={6} w={160} h={46} t={['Factor', 'prüft Bonität beider']} kopf c="box-ton" />
          <Box x={10} y={145} w={150} h={46} t={['Kunde', 'Drittschuldner']} kopf c="box-warn" />
          <Box x={420} y={145} w={150} h={46} t={['Unternehmen', 'Klient']} kopf c="box-teal" />
          <path d="M418 160 H163" className="ln" markerEnd={p('ink')} />
          <T x={290} y={152} a="middle" t="1 liefert auf Ziel" />
          <path d="M530 143 V20 H373" className="ln" markerEnd={p('ink')} />
          <T x={455} y={14} a="middle" t="2 Forderung" />
          <path d="M373 42 H470 V143" className="ln-ok" markerEnd={p('ok')} />
          <T x={462} y={95} a="end" c="t-ok" t="3 Vorschuss" />
          <path d="M85 143 V28 H207" className="ln-ok" markerEnd={p('ok')} />
          <T x={95} y={95} c="t-ok" t="4 Zahlung" />
        </>
      )}
    </Fig>
  );
}

// Kapitalkosten im vollkommenen Markt (14.15) mit den Werten des Beispiels: r_EK = 15 % + 10 % × FK/EK.
export function WaccVerlauf({ title }) {
  return (
    <Achsen title={title} x="FK/EK" y="Kosten in %" xm={1.4} ym={31} h={230}
      label="Mit steigendem Verschuldungsgrad steigen die Eigenkapitalkosten von 15 Prozent linear auf 25 Prozent bei FK gleich EK. WACC bleibt bei 15 und der Fremdkapitalzins bei 5 Prozent.">
      {s => (
        <>
          <Kurve s={s} f={v => 15 + 10 * v} von={0} bis={1.4} t="r(EK)" />
          <Kurve s={s} f={() => 15} von={0} bis={1.4} c="ln-ok dick" t="WACC 15" tc="t-b t-ok" />
          <Kurve s={s} f={() => 5} von={0} bis={1.4} c="ln-warn dick" t="i = 5" />
          <Lot s={s} p={[1, 25]} tx="1" ty="25" />
        </>
      )}
    </Achsen>
  );
}

// Trade-Off-Kurven (14.25): V = 20 + 0,5 D − k D³, schematisch. Maximum bei D* = √(0,5 / 3k).
export function OptimaleVerschuldung({ title }) {
  const v = (k, d) => 20 + 0.5 * d - k * d ** 3;
  const gering = 0.5 / 3 / 70 ** 2, hoch = 0.5 / 3 / 42 ** 2;
  const nurSteuer = d => (d < 72 ? 20 + 0.5 * d : 56 + 0.5 * (d - 72) - 0.5 * (d - 72) ** 2 / 56);
  return (
    <Achsen title={title} x="FK D" y="V mit Schulden" xm={100} ym={66} w={560} h={270} max={660}
      label="Schema: Ohne Insolvenzkosten steigt der Wert zunächst um den Steuersatz mal Fremdkapital, bis die Zinsen das EBIT übersteigen. Mit Insolvenzkosten hat jede Kurve ein Maximum, bei hohen Kosten schon bei geringerer Verschuldung.">
      {s => (
        <>
          <Kurve s={s} f={nurSteuer} von={0} bis={100} c="ln-ok dick" t={['Steuervorteil,', 'anfangs τD']} tc="t-b t-ok" />
          <Kurve s={s} f={d => v(gering, d)} von={0} bis={100} t={['geringe In-', 'solvenzkosten']} />
          <Kurve s={s} f={d => v(hoch, d)} von={0} bis={78} c="ln-err dick" t="hohe Insolvenzkosten" tc="t-b t-err" />
          <Lot s={s} p={[70, v(gering, 70)]} tx="D* gering" />
          <Lot s={s} p={[42, v(hoch, 42)]} tx="D* hoch" />
          <T x={s.X(0) - 6} y={s.Y(20) + 4} a="end" c="t-b" t="V(U)" />
        </>
      )}
    </Achsen>
  );
}

// Finanzierungsstufen der Pecking-Order-Theorie (14.34), schematisch.
export function PeckingTreppe({ title }) {
  return (
    <Achsen title={title} x="Volumen" y="Kapital- und Informationskosten" xm={90} ym={40} h={210}
      label="Innenfinanzierung hat die niedrigsten Kosten, danach folgen Fremdkapital und auf der höchsten Stufe Eigenkapital.">
      {s => (
        <>
          <path d={`M${s.X(30)} ${s.Y(10)} V${s.Y(22)} M${s.X(60)} ${s.Y(22)} V${s.Y(34)}`} className="ln-hell strich" />
          <path d={`M${s.X(0)} ${s.Y(10)} H${s.X(30)}`} className="ln-ok dick" />
          <path d={`M${s.X(30)} ${s.Y(22)} H${s.X(60)}`} className="ln-blau dick" />
          <path d={`M${s.X(60)} ${s.Y(34)} H${s.X(90)}`} className="ln-err dick" />
          <T x={s.X(15)} y={s.Y(10) + 18} a="middle" c="t-b" t="1 innen" />
          <T x={s.X(45)} y={s.Y(22) + 18} a="middle" c="t-b" t="2 FK" />
          <T x={s.X(75)} y={s.Y(34) + 18} a="middle" c="t-b" t="3 EK" />
        </>
      )}
    </Achsen>
  );
}

// Aktienkurs nach Ausschüttungsquote (14.43). Endwerte 43 und 16 aus dem Diagramm abgelesen.
export function DividendenTheorien({ title }) {
  return (
    <Achsen title={title} x="Quote" y="Kurs €" xm={100} ym={46} h={230} w={500} max={600}
      label="Ausgehend von 30 Euro steigt der Kurs bei Bird-in-Hand mit der Ausschüttungsquote, bleibt nach Modigliani-Miller gleich und fällt bei Steuerpräferenz.">
      {s => (
        <>
          <Kurve s={s} f={q => 30 + 0.13 * q} von={0} bis={100} c="ln-ok dick" t="Bird-in-Hand" tc="t-b t-ok" />
          <Kurve s={s} f={() => 30} von={0} bis={100} t="MM: egal" />
          <Kurve s={s} f={q => 30 - 0.14 * q} von={0} bis={100} c="ln-err dick" t={['Steuer:', 'je nach Anleger']} tc="t-b t-err" />
          <T x={s.X(0) - 6} y={s.Y(30) + 4} a="end" c="t-b" t="30" />
          <T x={s.X(100)} y={s.Y(0) + 17} a="middle" c="t-b" t="100 %" />
        </>
      )}
    </Achsen>
  );
}
