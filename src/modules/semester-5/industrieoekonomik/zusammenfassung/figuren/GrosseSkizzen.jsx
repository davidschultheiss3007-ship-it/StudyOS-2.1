// Große Skizzen: mehr als acht Beschriftungen oder mehrere Flächen. Das Prüfskript zählt sie mit vier Minuten.
import { Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';
import { Achsen, Feld, Flaeche, Kurve, Linie, Lot, Punkt } from '@/components/learning/notebook/Achsen.jsx';

// Monopol gegen vollkommene Konkurrenz, gezeichnet mit a = 100, b = 0,5, GK = 20 (F. 74, 81–83).
export function Monopol({ title }) {
  return (
    <Achsen title={title} xm={200} ym={100}
      label="Monopol: Grenzerlös gleich Grenzkosten bestimmt die Menge x m, darüber liegt an der Nachfrage der Preis p m. Konsumentenrente ABE, Produzentenrente HBEG, Wohlfahrtsverlust GED. Bei Konkurrenz ist die Rente ADH.">
      {s => (
        <>
          <Flaeche s={s} ecken={[[0, 100], [0, 60], [80, 60]]} c="fill-oks" t="KR" tp={[43, 67]} />
          <Flaeche s={s} ecken={[[0, 60], [80, 60], [80, 20], [0, 20]]} c="flaeche-ton2" t="PR" />
          <Flaeche s={s} ecken={[[80, 60], [160, 20], [80, 20]]} c="box-err" t="Verlust" />
          <Lot s={s} p={[80, 60]} tx="xₘ" ty="pₘ" />
          <Lot s={s} p={[160, 20]} tx="x*" ty="p*" />
          <Linie s={s} von={[0, 100]} bis={[186, 7]} t="Nachfrage" tc="t-b t-blau" />
          <Linie s={s} von={[0, 100]} bis={[94, 6]} c="ln-pur" t="GE" tc="t-b t-pur" />
          <Linie s={s} von={[0, 20]} bis={[200, 20]} c="ln-err dick" t="GK" tc="t-b t-err" />
          <Punkt s={s} p={[0, 100]} t="A" dx={-17} dy={5} />
          <Punkt s={s} p={[0, 60]} t="B" />
          <Punkt s={s} p={[80, 60]} t="E" />
          <Punkt s={s} p={[80, 20]} t="G" dx={-16} dy={16} />
          <Punkt s={s} p={[160, 20]} t="D" />
          <Punkt s={s} p={[0, 20]} t="H" dy={16} />
        </>
      )}
    </Achsen>
  );
}

// Kurzfristige Durchschnitts- und Grenzkosten aus K = 25 + x² (F. 35). ATC-Minimum bei x = 5, dort MC = ATC = 10.
export function Kostenkurven({ title }) {
  return (
    <Achsen title={title} x="Output" y="Kosten" xm={10} ym={21} w={520} h={320} max={620}
      label="Grenzkosten MC steigen als Gerade und schneiden die U-förmigen Durchschnittskosten ATC genau in deren Minimum. Durchschnittliche Fixkosten AFC fallen, durchschnittliche variable Kosten AVC steigen flacher.">
      {s => (
        <>
          <Lot s={s} p={[5, 10]} tx="Minimalkostenmenge" />
          <Kurve s={s} f={x => 25 / x} von={1.2} bis={10} c="ln dick" t="AFC (fix)" />
          <Kurve s={s} f={x => 25 / x + x} von={1.27} bis={10} t="ATC (gesamt)" tc="t-b t-blau" dy={0} />
          <Linie s={s} von={[0, 0]} bis={[10, 20]} c="ln-err dick" t="MC" tc="t-b t-err" />
          <Linie s={s} von={[0, 0]} bis={[10, 10]} c="ln-warn dick" t="AVC (variabel)" tc="t-b t-warn" dy={12} />
          <Punkt s={s} p={[5, 10]} t="MC = ATC" dx={12} dy={18} />
        </>
      )}
    </Achsen>
  );
}

// Standardfall mit steigenden Grenzkosten GK = 10 + 0,5x, Nachfrage 100 − 0,5x, GE = 100 − x (F. 84–86).
// Markt: D (90/55). Monopol: G (60/40), Preis E (60/70).
export function Standardfall({ title }) {
  return (
    <Achsen title={title} xm={160} ym={100} w={500} h={320} max={600}
      label="Steigende Grenzkosten und fallende Nachfrage schneiden sich in D. Das Monopol wählt die Menge bei Grenzerlös gleich Grenzkosten in G und den Preis B an der Nachfrage in E. Konsumentenrente ABE, Produzentenrente HBEG, Verlust GED.">
      {s => (
        <>
          <Flaeche s={s} ecken={[[0, 100], [0, 70], [60, 70]]} c="fill-oks" t="KR" tp={[13, 78]} />
          <Flaeche s={s} ecken={[[0, 70], [60, 70], [60, 40], [0, 10]]} c="flaeche-ton2" t="PR" tp={[30, 50]} />
          <Flaeche s={s} ecken={[[60, 70], [90, 55], [60, 40]]} c="box-err" t="Verlust" tp={[72, 55]} />
          <Lot s={s} p={[60, 70]} tx="xₘ" />
          <Lot s={s} p={[90, 55]} tx="x*" />
          <Linie s={s} von={[0, 55]} bis={[60, 55]} c="ln strich" />
          <Linie s={s} von={[0, 100]} bis={[155, 22.5]} t="Nachfrage" tc="t-b t-blau" />
          <Linie s={s} von={[0, 100]} bis={[92, 8]} c="ln-pur" t="GE" tc="t-b t-pur" />
          <Linie s={s} von={[0, 10]} bis={[155, 87.5]} c="ln-err dick" t="GK = Angebot" tc="t-b t-err" />
          {[['A', 100], ['B', 70], ['C', 55], ['H', 10]].map(([t, y]) => <T key={t} x={s.X(0) - 6} y={s.Y(y) + 4} a="end" c="t-b" t={t} />)}
          <Punkt s={s} p={[60, 70]} t="E" />
          <Punkt s={s} p={[90, 55]} t="D" dx={8} dy={4} />
          <Punkt s={s} p={[60, 40]} t="G" dx={8} dy={12} />
        </>
      )}
    </Achsen>
  );
}

// Vier Rentenbilder mit a = 100, b = 0,5, GK = 20 (F. 92, 93). Geringe Diskriminierung: zweiter Preis 40 für die Kunden 80 bis 120.
export function RentenVergleich({ title }) {
  const kr = 'box-ok', pr = 'voll-ton', weg = 'box-err';
  const bilder = [
    ['Vollkommene Konkurrenz', [[[0, 100], [160, 20], [0, 20]], kr, 'KR', [48, 42]]],
    ['Monopol, ein Preis', [[[0, 100], [80, 60], [0, 60]], kr, 'KR', [20, 71]], [[[0, 60], [80, 60], [80, 20], [0, 20]], pr, 'PR'], [[[80, 60], [160, 20], [80, 20]], weg, 'weg', [101, 30]]],
    ['Geringe Diskriminierung', [[[0, 100], [80, 60], [0, 60]], kr, 'KR', [20, 71]], [[[0, 60], [80, 60], [80, 20], [0, 20]], pr, 'PR'], [[[80, 60], [120, 40], [80, 40]], kr], [[[80, 40], [120, 40], [120, 20], [80, 20]], pr, 'PR'], [[[120, 40], [160, 20], [120, 20]], weg]],
    ['Perfekte Diskriminierung', [[[0, 100], [160, 20], [0, 20]], pr, 'nur PR', [48, 42]]],
  ];
  return (
    <Fig title={title} w={500} h={400} max={640}
      label="Vier Rentenbilder. Bei Konkurrenz ist alles Konsumentenrente. Beim Monopol gibt es Konsumentenrente, Produzentenrente und Verlust. Bei geringer Diskriminierung wachsen beide Renten, ein kleiner Verlust bleibt. Bei perfekter Diskriminierung ist alles Produzentenrente.">
      {pfeil => bilder.map(([kopf, ...flaechen], i) => (
        <g key={kopf}>
          <T x={i % 2 ? 280 : 28} y={i < 2 ? 14 : 214} c="t-b" t={kopf} />
          <Feld pfeil={pfeil} ox={i % 2 ? 280 : 28} oy={i < 2 ? 180 : 380} b={170} h={125} xm={200} ym={100} y="p">
            {s => (
              <>
                {flaechen.map(([ecken, c, t, tp], j) => <Flaeche key={j} s={s} ecken={ecken} c={c} t={t} tp={tp} />)}
                <Linie s={s} von={[0, 100]} bis={[195, 2.5]} />
                <Linie s={s} von={[0, 20]} bis={[195, 20]} c="ln-err" t="GK" tc="t-err" dx={-14} dy={-6} />
              </>
            )}
          </Feld>
        </g>
      ))}
    </Fig>
  );
}

// Monopolistische Konkurrenz in drei Zeitpunkten (F. 101–103). Kosten K = 12 + 2x + 0,5x², Nachfrage p = 14 − bx.
// b = 1, 1,5 und 2,5 ergibt Menge 4, 3, 2 und Preis 10, 9,5, 9. Beim dritten Fall berührt die Nachfrage ATC.
export function Eintritt({ title }) {
  const atc = x => 12 / x + 2 + x / 2;
  const bild = (pfeil, ox, kopf, b, alt) => {
    const x = 12 / (2 * b + 1), p = 14 - b * x;
    return (
      <Feld pfeil={pfeil} ox={ox} oy={225} b={175} h={170} xm={10} ym={15} x="X" y="P">
        {s => (
          <>
            {p - atc(x) > 0.01 ? <Flaeche s={s} ecken={[[0, p], [x, p], [x, atc(x)], [0, atc(x)]]} c="box-warn" /> : null}
            {alt ? <Linie s={s} von={[0, 14]} bis={[Math.min(10, 13 / alt), 14 - alt * Math.min(10, 13 / alt)]} c="ln strich" /> : null}
            <Lot s={s} p={[x, p]} tx="X*" />
            <Linie s={s} von={[0, 14]} bis={[Math.min(9.4, 13.6 / b), 14 - b * Math.min(9.4, 13.6 / b)]} t={b === 1 ? 'Nachfrage' : ''} tc="t-b t-blau" dx={-34} dy={16} />
            <Linie s={s} von={[0, 14]} bis={[13.4 / (2 * b), 0.6]} c="ln-pur" t="GE" tc="t-b t-pur" dx={3} />
            <Linie s={s} von={[0, 2]} bis={[10, 12]} c="ln-err dick" t="GK" tc="t-b t-err" />
            <Kurve s={s} f={atc} von={1.05} bis={10} c="ln-teal dick" t="ATC" tc="t-b t-teal" dy={8} />
            <Punkt s={s} p={[x, p]} t="C" />
            <T x={s.X(0) - 5} y={s.Y(p) + (b === 1.5 ? 0 : 4)} a="end" c="t-b" t={b === 2.5 ? 'P*=A' : 'P*'} />
            {b === 2.5 ? null : <T x={s.X(0) - 5} y={s.Y(atc(x)) + (b === 1.5 ? 8 : 4)} a="end" c="t-b" t="A" />}
            <T x={s.X(5)} y={18} a="middle" c="t-b" t={kopf} />
          </>
        )}
      </Feld>
    );
  };
  return (
    <Fig title={title} w={770} h={255} max={880}
      label="Drei Bilder. Erstes Unternehmen: Der Preis liegt über den Durchschnittskosten, das Rechteck ist Gewinn. Nach dem zweiten Eintritt dreht sich die Nachfrage nach innen, der Gewinn wird kleiner. Am Ende berührt die Nachfrage die Durchschnittskostenkurve, Gewinn null.">
      {pfeil => <>{bild(pfeil, 36, '1 · allein: hoher Gewinn', 1)}{bild(pfeil, 292, '2 · Eintritt: Gewinn kleiner', 1.5, 1)}{bild(pfeil, 548, '3 · Ende: Gewinn 0', 2.5, 1.5)}</>}
    </Fig>
  );
}

// Vier Marktformen auf einer Nachfragekurve, a = 100, b = 0,5, GK = 20 (F. 195–197).
export function VierFormen({ title }) {
  const punkte = [[80, 'H', 'D', 'M'], [320 / 3, 'G', 'C', 'C'], [120, 'F', 'B', 'S']];
  return (
    <Achsen title={title} xm={180} ym={100} w={680} h={310} max={760}
      label="Auf der Nachfragekurve liegen nacheinander Monopol H bei Menge 80, Cournot G bei 106,7, Stackelberg F bei 120 und Konkurrenz E bei 160. Die Verlustdreiecke HDE, GCE und FBE werden kleiner.">
      {s => (
        <>
          {punkte.map(([x], i) => (
            <Flaeche key={x} s={s} ecken={[[x, 100 - x / 2], [160, 20], [x, 20]]} c={['box-ton', 'box-warn', 'box-err'][i]} />
          ))}
          {punkte.map(([x, , , n]) => <Lot key={n} s={s} p={[x, 100 - x / 2]} tx={[`x ${n}`, n === 'C' ? '106,7' : String(x)]} ty={`p ${n}`} />)}
          <Lot s={s} p={[160, 20]} tx={['x K', '160']} ty="p K" />
          <Linie s={s} von={[0, 100]} bis={[180, 10]} t="Nachfrage" tc="t-b t-blau" />
          <Linie s={s} von={[0, 20]} bis={[180, 20]} c="ln-err dick" t="GK" tc="t-b t-err" dy={-3} />
          {punkte.map(([x, oben, unten]) => (
            <g key={oben}>
              <Punkt s={s} p={[x, 100 - x / 2]} t={oben} />
              <Punkt s={s} p={[x, 20]} t={unten} dx={-15} dy={16} />
            </g>
          ))}
          <Punkt s={s} p={[160, 20]} t="E" />
        </>
      )}
    </Achsen>
  );
}

// Preisreaktion im Bertrand-Modell. Beide Kurven liegen wegen ε knapp neben der 45°-Linie (F. 206–208).
export function Preisreaktion({ title }) {
  return (
    <Achsen title={title} x="p₂" y="p₁" xm={100} ym={100} w={500} h={400} max={600}
      label="Reaktionsfunktion von Unternehmen 1: waagerecht auf Höhe der Grenzkosten, dann mit 45 Grad knapp unter dem Preis von Unternehmen 2, ab dem Monopolpreis wieder waagerecht. Die Reaktionsfunktion von Unternehmen 2 ist gespiegelt.">
      {s => (
        <>
          <Lot s={s} p={[75, 75]} tx="pₘ" ty="pₘ" />
          <Lot s={s} p={[25, 25]} tx="GK" ty="GK" />
          <path d={`M${s.X(25)} ${s.Y(0)} V${s.Y(26.2)} L${s.X(75)} ${s.Y(76.2)} V${s.Y(98)}`} className="ln-ok dick" />
          <path d={`M${s.X(0)} ${s.Y(25)} H${s.X(26.2)} L${s.X(76.2)} ${s.Y(75)} H${s.X(97)}`} className="ln-blau dick" />
          <path d={`M${s.X(26)} ${s.Y(25)} H${s.X(48)}`} className="ln-hell strich" />
          <T x={s.X(36)} y={s.Y(27.5)} c="t-m" t="45°" />
          <T x={s.X(75) - 8} y={s.Y(92)} a="end" c="t-b t-ok" t="RF₂ gespiegelt" />
          <T x={s.X(97) + 6} y={s.Y(75) + 4} c="t-b t-blau" t="RF₁" />
          <T x={s.X(2)} y={s.Y(28)} c="t-blau" t="1 · GK" />
          <T x={s.X(55)} y={s.Y(46)} c="t-blau" t="2 · p₂ − ε unterbieten" />
          <T x={s.X(79)} y={s.Y(68)} c="t-blau" t="3 · höchstens pₘ" />
        </>
      )}
    </Achsen>
  );
}

// Preisreaktion mit Differenzierung, a = 100, GK = 20, γ = 0,5: p₁ = 35 + 0,25 · p₂, Schnittpunkt 46,67 (F. 217, 218).
export function FlachereReaktion({ title }) {
  return (
    <Achsen title={title} x="p₂" y="p₁" xm={90} ym={90} w={500} h={400} max={600}
      note="Eigene Zahlen: a = 100, GK = 20, γ = 0,5"
      label="Die alten Reaktionsfunktionen verlaufen gestrichelt mit 45 Grad ab den Grenzkosten. Mit Differenzierung starten beide höher, bei 35, und verlaufen flacher. Sie schneiden sich bei 46,67.">
      {s => (
        <>
          <path d={`M${s.X(0)} ${s.Y(20)} H${s.X(20)} L${s.X(60)} ${s.Y(60)} H${s.X(80)}`} className="ln strich" />
          <path d={`M${s.X(20)} ${s.Y(0)} V${s.Y(20)} M${s.X(60)} ${s.Y(60)} V${s.Y(80)}`} className="ln strich" />
          <Lot s={s} p={[140 / 3, 140 / 3]} tx="46,7" ty="46,7" />
          <Linie s={s} von={[0, 35]} bis={[88, 57]} t="RF₁ neu" tc="t-b t-blau" dy={8} />
          <Linie s={s} von={[35, 0]} bis={[56, 84]} c="ln-ok dick" />
          <T x={s.X(53)} y={s.Y(82)} a="end" c="t-b t-ok" t="RF₂ neu" />
          <T x={s.X(80) + 6} y={s.Y(60) - 8} t="alt: 45°" />
          <T x={s.X(0) - 6} y={s.Y(20) + 4} a="end" c="t-b" t="GK" />
          <T x={s.X(20)} y={s.Y(0) + 17} a="middle" c="t-b" t="GK" />
          <Punkt s={s} p={[0, 35]} />
          <T x={s.X(0) - 6} y={s.Y(35) + 4} a="end" c="t-b" t="35" />
          <Punkt s={s} p={[35, 0]} />
          <T x={s.X(35)} y={s.Y(0) + 17} a="middle" c="t-b" t="35" />
          <Punkt s={s} p={[140 / 3, 140 / 3]} t="Gleichgewicht" dx={12} dy={20} />
        </>
      )}
    </Achsen>
  );
}

// Weiche Kurve durch Stützpunkte (Catmull-Rom als Bézier).
const weich = p => p.map(([x, y], i) => {
  if (!i) return `M${x} ${y}`;
  const a = p[i - 2] ?? p[i - 1], b = p[i - 1], d = p[i + 1] ?? p[i];
  return `C${b[0] + (x - a[0]) / 6} ${b[1] + (y - a[1]) / 6} ${x - (d[0] - b[0]) / 6} ${y - (d[1] - b[1]) / 6} ${x} ${y}`;
}).join(' ');

// Produktlebenszyklus, Stützpunkte aus dem Bild auf F. 228 abgelesen. Schematisch, ohne Skala.
export function Lebenszyklus({ title }) {
  const X = v => 46 + (v - 100) * 1.55, Y = v => 330 - (1720 - v) * 1.45;
  const kurve = p => weich(p.map(([x, y]) => [X(x), Y(y)]));
  const band = (y, wechsel, links, rechts) => (
    <g key={y}>
      <path d={`M${X(103)} ${y} H${X(wechsel)} L${X(wechsel) + 8} ${y + 12} L${X(wechsel)} ${y + 24} H${X(103)} Z`} className="box-ok" />
      <path d={`M${X(wechsel) + 3} ${y} H${X(460)} L${X(460) + 8} ${y + 12} L${X(460)} ${y + 24} H${X(wechsel) + 3} L${X(wechsel) + 11} ${y + 12} Z`} className="box-err" />
      <T x={(X(103) + X(wechsel)) / 2} y={y + 16} a="middle" t={links} />
      <T x={(X(wechsel) + X(460)) / 2 + 5} y={y + 16} a="middle" t={rechts} />
    </g>
  );
  return (
    <Fig title={title} w={690} h={365} max={760} note="Schematisch nach F. 228. R = Erlös, q = Menge, p = Preis, e = Preiselastizität"
      label="Fünf Phasen: Einführung, Wachstum, Reife, Sättigung, Rückgang. Erlös R und Menge q steigen bis zum Ende der Reife und fallen dann. Der Preis p sinkt im Wachstum, bleibt in Reife und Sättigung etwa gleich und fällt im Rückgang. Darüber drei Bänder für Zahlungsbereitschaft a, Marktgröße 1/b und Preiselastizität e.">
      {pfeil => (
        <>
          {band(8, 258, 'Zahlungsbereitschaft a steigt', 'a sinkt')}
          {band(38, 320, 'Marktgröße 1/b steigt', '1/b geht zurück')}
          {band(68, 205, 'Elastizität e fällt', 'e steigt')}
          {[187, 252, 320, 382].map(x => <path key={x} d={`M${X(x)} 96 V330`} className="ln-hell strich" />)}
          {[['Einführung', 143], ['Wachstum', 219], ['Reife', 286], ['Sättigung', 351], ['Rückgang', 424]].map(([t, x]) => (
            <T key={t} x={X(x)} y={348} a="middle" c="t-b" t={t} />
          ))}
          <path d={kurve([[100, 1720], [130, 1712], [160, 1690], [187, 1655], [215, 1617], [252, 1592], [285, 1584], [320, 1582], [350, 1585], [382, 1594], [410, 1603], [445, 1621]])} className="ln-blau dick" />
          <path d={kurve([[100, 1720], [140, 1712], [187, 1680], [215, 1648], [252, 1622], [285, 1614], [320, 1612], [382, 1617], [420, 1628], [452, 1641]])} className="ln-ok dick" />
          <path d={kurve([[100, 1620], [130, 1621], [160, 1625], [187, 1630], [215, 1637], [235, 1645], [260, 1655], [285, 1658], [320, 1659], [360, 1657], [385, 1660], [410, 1666], [433, 1673]])} className="ln-err dick" />
          <path d={kurve([[388, 1719], [410, 1705], [440, 1675], [460, 1640], [485, 1605]])} className="ln strich" />
          <T x={X(300)} y={Y(1597)} c="t-b t-blau" t="R" />
          <T x={X(300)} y={Y(1627)} c="t-b t-ok" t="q" />
          <T x={X(300)} y={Y(1674)} c="t-b t-err" t="p" />
          <T x={X(463)} y={Y(1658)} t={['Nachfolge-', 'produkt']} />
          <path d="M46 330 H666" className="ax" markerEnd={pfeil('ink')} />
          <path d="M46 330 V112" className="ax" markerEnd={pfeil('ink')} />
          <T x={640} y={348} c="t-b" t="Zeit" />
        </>
      )}
    </Fig>
  );
}
