// Kleine Skizzen: höchstens acht Beschriftungen. Das Prüfskript zählt sie mit zwei Minuten.
import { Box, Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';
import { Achsen, Feld, Flaeche, Kurve, Linie, Lot, Punkt } from '@/components/learning/notebook/Achsen.jsx';

// Cournot-Reaktionsfunktionen, gezeichnet mit a = 100, b = 0,5, GK = 20 (F. 119).
export function Reaktionen({ title }) {
  return (
    <Achsen title={title} x="x₁" y="x₂" xm={170} ym={170}
      label="Reaktionsfunktionen im Cournot-Modell. Die Gerade RF 1 ist steil und trifft die x1-Achse bei der Monopolmenge, RF 2 ist flach. Ihr Schnittpunkt ist das Gleichgewicht.">
      {s => (
        <>
          <Linie s={s} von={[80, 0]} bis={[0, 160]} t="RF₁" tc="t-b t-blau" dx={14} />
          <Linie s={s} von={[0, 80]} bis={[160, 0]} c="ln-ok dick" t="RF₂" tc="t-b t-ok" dx={2} dy={-12} />
          <Lot s={s} p={[160 / 3, 160 / 3]} tx="x₁*" ty="x₂*" />
          <Punkt s={s} p={[160 / 3, 160 / 3]} t="Gleichgewicht" />
        </>
      )}
    </Achsen>
  );
}

// Verlustdreiecke, gezeichnet mit a = 100, b = 0,5, GK = 20 (F. 127). Cournot liegt im Monopoldreieck.
export function VerlustVergleich({ title }) {
  const c = [320 / 3, 140 / 3];
  return (
    <Achsen title={title} xm={200} ym={100}
      label="Wohlfahrtsverlust gegenüber vollkommener Konkurrenz. Das Dreieck des Cournot-Oligopols zwischen x c und x Stern ist ein Teil des größeren Monopoldreiecks zwischen x m und x Stern.">
      {s => (
        <>
          <Flaeche s={s} ecken={[[80, 60], [160, 20], [80, 20]]} c="fill-errs" />
          <Lot s={s} p={[80, 60]} tx="xₘ" ty="pₘ" />
          <Lot s={s} p={c} tx="x꜀" ty="p꜀" />
          <Lot s={s} p={[160, 20]} tx="x*" ty="p*" />
          <Flaeche s={s} ecken={[c, [160, 20], [c[0], 20]]} c="box-err" />
          <Linie s={s} von={[0, 100]} bis={[186, 7]} t="Nachfrage" tc="t-b t-blau" />
          <Linie s={s} von={[0, 20]} bis={[200, 20]} c="ln-err dick" t="GK" tc="t-b t-err" />
        </>
      )}
    </Achsen>
  );
}

// Ertragsgesetz x = 3v² − v³ (F. 24, 25). Wendepunkt A bei v = 1, Tangente aus dem Ursprung B bei 1,5, Maximum C bei 2.
export function Ertragsgesetz({ title }) {
  const f = v => 3 * v ** 2 - v ** 3;
  return (
    <Achsen title={title} x="Saatgut" y="Ertrag" xm={2.8} ym={4.4}
      label="S-förmige Ertragskurve. Bis Punkt A steigt der Ertrag überproportional, danach immer schwächer bis zum Maximum C, dann fällt er. Der eingerahmte Abschnitt von A bis C ist die neoklassische Produktionsfunktion.">
      {s => (
        <>
          <rect x={s.X(1)} y={s.Y(4.25)} width={s.X(2) - s.X(1)} height={s.Y(0) - s.Y(4.25)} className="box-ton" />
          <Kurve s={s} f={f} von={0} bis={2.65} />
          <Punkt s={s} p={[1, 2]} t="A" dx={-16} />
          <Punkt s={s} p={[1.5, f(1.5)]} t="B" dx={-16} />
          <Punkt s={s} p={[2, 4]} t="C" dx={8} />
          {[['I', 0.5], ['II', 1.25], ['III', 1.75], ['IV', 2.35]].map(([t, x]) => <T key={t} x={s.X(x)} y={s.Y(0) + 17} a="middle" t={t} />)}
          <path d={`M${s.X(1.5)} ${s.Y(f(1.5))} V${s.Y(0)}`} className="ln-hell strich" />
          <T x={s.X(2.25)} y={s.Y(4.2)} c="t-b t-ton" t={['neoklassischer', 'Abschnitt']} />
        </>
      )}
    </Achsen>
  );
}

// Ertragskurve x = √v und ihre Umkehrung K = x² mit denselben Punkten (F. 27, 31–33).
export function ErtragZuKosten({ title }) {
  const stufe = (s, a, b, c, d) => <path d={`M${s.X(a)} ${s.Y(b)} H${s.X(c)} V${s.Y(d)}`} className="ln-err" />;
  return (
    <Fig title={title} w={620} h={250} max={700}
      label="Links steigt der Output mit der Zahl der Angestellten immer langsamer. Nach dem Tausch der Achsen steigen rechts die Kosten mit dem Output immer schneller.">
      {pfeil => (
        <>
          <Feld pfeil={pfeil} ox={30} oy={205} b={185} h={155} xm={9} ym={3.2} x="" y="Output">
            {s => (
              <>
                <Kurve s={s} f={Math.sqrt} von={0} bis={9} />
                {stufe(s, 1, 1, 2, Math.SQRT2)}{stufe(s, 7, Math.sqrt(7), 8, Math.sqrt(8))}
                <T x={s.X(2) + 6} y={s.Y(1)} c="t-err" t="+1 bringt viel" />
                <T x={s.X(8)} y={s.Y(2.1)} a="middle" c="t-err" t="+1 bringt wenig" />
                <T x={s.X(4.5)} y={s.Y(0) + 20} a="middle" c="t-b" t="Anzahl Angestellte" />
              </>
            )}
          </Feld>
          <path d="M252 125 H352" className="ln-ton dick" markerEnd={pfeil('ton')} />
          <T x={300} y={98} a="middle" c="t-b t-ton" t={['× Gehalt,', 'Achsen tauschen']} />
          <Feld pfeil={pfeil} ox={395} oy={205} b={155} h={155} xm={3.2} ym={9} x="Output" y="Kosten">
            {s => (
              <>
                <Kurve s={s} f={x => x * x} von={0} bis={3} c="ln-err dick" />
                {stufe(s, 1, 1, 1.5, 2.25)}{stufe(s, 2.3, 5.29, 2.8, 7.84)}
                <T x={s.X(1.5) + 6} y={s.Y(1.2)} c="t-err" t="GK klein" />
                <T x={s.X(2.8) + 6} y={s.Y(6.3)} c="t-err" t="GK groß" />
              </>
            )}
          </Feld>
        </>
      )}
    </Fig>
  );
}

// Preis-Absatz-Funktion p = 5 − x/2 mit gedrehter und verschobener Lage (F. 41–43).
export function PafLage({ title }) {
  return (
    <Achsen title={title} xm={13} ym={5.6}
      label="Preis-Absatz-Funktion p gleich 5 minus einhalb x. Sinkt b, dreht sie sich um den Reservationspreis a nach außen. Sinkt a, verschiebt sie sich parallel nach innen.">
      {s => (
        <>
          <Linie s={s} von={[0, 5]} bis={[10, 0]} />
          <T x={s.X(4.2)} y={s.Y(1.95)} a="middle" c="t-b t-blau" t="PAF" />
          <Linie s={s} von={[0, 5]} bis={[12.5, 0]} c="ln-ok strich" />
          <Linie s={s} von={[0, 3.4]} bis={[6.8, 0]} c="ln-pur strich" />
          <path d={`M${s.X(9.2)} ${s.Y(0.4)} H${s.X(11.3)}`} className="ln-ok" markerEnd={s.pfeil('ok')} />
          <T x={s.X(10)} y={s.Y(1.5)} c="t-b t-ok" t="b ↓ Markt größer" />
          <path d={`M${s.X(3.3)} ${s.Y(3.35)} H${s.X(0.5)}`} className="ln-pur" markerEnd={s.pfeil('pur')} />
          <T x={s.X(0.4)} y={s.Y(0.6)} c="t-b t-pur" t="a ↓ Markt kleiner" />
          <T x={s.X(0) - 6} y={s.Y(5) + 4} a="end" c="t-b" t="a = 5" />
          <T x={s.X(10)} y={s.Y(0) + 17} a="middle" c="t-b" t="10 = a/b" />
        </>
      )}
    </Achsen>
  );
}

// Gewinn und Verlust bei p = GK (F. 48). Kosten K = FK + x², Preis 8, also Menge 4. FK = 9 ergibt Gewinn, FK = 25 Verlust.
export function GewinnVerlust({ title }) {
  const bild = (pfeil, ox, fk, gewinn) => (
    <Feld pfeil={pfeil} ox={ox} oy={205} b={175} h={160} xm={6.4} ym={15}>
      {s => (
        <>
          <Flaeche s={s} ecken={[[0, 8], [4, 8], [4, fk / 4 + 4], [0, fk / 4 + 4]]} c={gewinn ? 'box-ok' : 'box-err'} />
          <Lot s={s} p={[4, 8]} tx="x*" />
          <Kurve s={s} f={x => fk / x + x} von={gewinn ? 0.65 : 2.1} bis={6.4} t="ATC" tc="t-b t-blau" />
          <Linie s={s} von={[0, 0]} bis={[6.4, 12.8]} c="ln-err dick" t="MC" tc="t-b t-err" />
          <Linie s={s} von={[0, 8]} bis={[6.4, 8]} c="ln-pur strich" />
          <T x={s.X(0) - 6} y={s.Y(8) + 4} a="end" c="t-b" t="p" />
        </>
      )}
    </Feld>
  );
  return (
    <Fig title={title} w={560} h={240} max={680}
      label="Links liegt der Preis bei der Menge x Stern über den Durchschnittskosten, die Fläche dazwischen ist Gewinn. Rechts liegt er darunter, die Fläche ist Verlust.">
      {pfeil => (
        <>
          {bild(pfeil, 30, 9, true)}
          {bild(pfeil, 320, 25, false)}
          <T x={120} y={14} a="middle" c="t-b t-ok" t="p über ATC: Gewinn" />
          <T x={410} y={14} a="middle" c="t-b t-err" t="p unter ATC: Verlust" />
        </>
      )}
    </Fig>
  );
}

// Angebotskurve der einzelnen Firma: Zu jedem Preis liefert GK die Menge (F. 50).
export function Angebotskurve({ title }) {
  const gk = x => 2 + 0.6 * x;
  return (
    <Achsen title={title} y="p, GK" xm={10} ym={9} h={230}
      label="Steigende Grenzkosten. Preis p1 führt zur Menge x1, der höhere Preis p2 zur größeren Menge x2. Die Grenzkostenkurve ist die Angebotskurve.">
      {s => (
        <>
          <Lot s={s} p={[3, gk(3)]} tx="x₁" ty="p₁" />
          <Lot s={s} p={[7, gk(7)]} tx="x₂" ty="p₂" />
          <Linie s={s} von={[0, 2]} bis={[10, 8]} c="ln-err dick" t={['GK =', 'Angebot']} tc="t-b t-err" />
          <Punkt s={s} p={[3, gk(3)]} />
          <Punkt s={s} p={[7, gk(7)]} />
        </>
      )}
    </Achsen>
  );
}

// Gesamtmodell mit a = 100, b = 0,5. Links GK = 10 + 0,25x (Schnitt 120/40), rechts GK = 20 (Schnitt 160/20) (F. 51, 53).
export function KonkurrenzModell({ title }) {
  const bild = (pfeil, ox, x, gk0, gk1, kopf) => (
    <Feld pfeil={pfeil} ox={ox} oy={215} b={175} h={160} xm={200} ym={100} y="p, GK">
      {s => (
        <>
          <Lot s={s} p={[x, 100 - x / 2]} tx="x*" ty="p*" />
          <Linie s={s} von={[0, 100]} bis={[200, 0]} />
          <Linie s={s} von={[0, gk0]} bis={[200, gk1]} c="ln-err dick" t="GK" tc="t-b t-err" />
          <Punkt s={s} p={[x, 100 - x / 2]} />
          <T x={s.X(0) - 6} y={s.Y(100) + 4} a="end" c="t-b" t="a" />
          <T x={s.X(85)} y={s.Y(70)} c="t-b t-blau" t="Nachfrage" />
          <T x={s.X(200)} y={s.Y(0) + 17} a="middle" c="t-m" t="a/b" />
          <T x={s.X(100)} y={18} a="middle" c="t-b" t={kopf} />
        </>
      )}
    </Feld>
  );
  return (
    <Fig title={title} w={560} h={250} max={680}
      label="Links schneidet die Nachfrage steigende Grenzkosten, rechts waagerechte. Der Schnittpunkt bestimmt jeweils p Stern und x Stern.">
      {pfeil => <>{bild(pfeil, 34, 120, 10, 60, 'GK steigen')}{bild(pfeil, 324, 160, 20, 20, 'Vereinfachung: GK konstant')}</>}
    </Fig>
  );
}

// Konsumentenrente mit a = 100, b = 0,5, GK = 20 (F. 61).
export function Konsumentenrente({ title }) {
  return (
    <Achsen title={title} y="p, GK" xm={210} ym={100}
      label="Dreieck zwischen Nachfrage und Preis p Stern, von der Menge null bis x Stern, ist die Konsumentenrente.">
      {s => (
        <>
          <Flaeche s={s} ecken={[[0, 100], [160, 20], [0, 20]]} c="box-ok" t="Konsumentenrente" tp={[54, 42]} />
          <Lot s={s} p={[160, 20]} tx="x*" />
          <Linie s={s} von={[0, 100]} bis={[200, 0]} />
          <T x={s.X(90)} y={s.Y(66)} c="t-b t-blau" t="Nachfrage (Steigung −b)" />
          <Linie s={s} von={[0, 20]} bis={[210, 20]} c="ln-err dick" t="GK" tc="t-b t-err" />
          <T x={s.X(0) - 6} y={s.Y(100) + 4} a="end" c="t-b" t="a" />
          <T x={s.X(0) - 6} y={s.Y(20) + 4} a="end" c="t-b" t="p*" />
          <T x={s.X(200)} y={s.Y(0) + 17} a="middle" c="t-b" t="a/b" />
        </>
      )}
    </Achsen>
  );
}

// Perfekte Preisdiskriminierung: jeder Kunde zahlt seinen Höchstpreis, die Treppe folgt der Nachfrage bis GK (F. 89, 90).
export function Preistreppe({ title }) {
  return (
    <Achsen title={title} xm={200} ym={100} h={260}
      label="Schmale Säulen reichen von den Grenzkosten bis zur Nachfragekurve. Jede Säule ist ein Kunde mit eigenem Preis. Die letzte Einheit wird zu Grenzkosten verkauft.">
      {s => (
        <>
          {Array.from({ length: 15 }, (_, i) => (
            <Flaeche key={i} s={s} ecken={[[i * 10, 20], [i * 10, 95 - i * 5], [i * 10 + 10, 95 - i * 5], [i * 10 + 10, 20]]} c="voll-ton" />
          ))}
          <Lot s={s} p={[160, 20]} tx="x* wie bei Konkurrenz" />
          <Linie s={s} von={[0, 100]} bis={[196, 2]} t="Nachfrage" tc="t-b t-blau" dy={-4} />
          <Linie s={s} von={[0, 20]} bis={[200, 20]} c="ln-err dick" t="GK" tc="t-b t-err" dy={-6} />
          <T x={s.X(75)} y={s.Y(74)} c="t-b" t="je Kunde ein Preis" />
        </>
      )}
    </Achsen>
  );
}

// Durchschnittskosten ATC = 12/x + 2 + 0,5x mit den beiden Kräften (F. 100).
export function Umlage({ title }) {
  return (
    <Achsen title={title} y="Kosten" xm={12} ym={15} h={250}
      label="U-förmige Durchschnittskosten. Links vom Minimum überwiegt die Umlage der Fixkosten, rechts überwiegen steigende Grenzkosten.">
      {s => (
        <>
          <Lot s={s} p={[Math.sqrt(24), 2 + Math.sqrt(24)]} tx="Minimalkostenmenge" />
          <Kurve s={s} f={x => 12 / x + 2 + x / 2} von={1} bis={12} t="ATC" tc="t-b t-blau" />
          <Punkt s={s} p={[Math.sqrt(24), 2 + Math.sqrt(24)]} />
          <T x={s.X(1.8)} y={s.Y(12)} c="t-b t-ok" t={['Fixkosten verteilen', 'sich: ATC fällt']} />
          <T x={s.X(7.6)} y={s.Y(4.4)} c="t-b t-err" t={['GK steigen:', 'ATC steigt']} />
        </>
      )}
    </Achsen>
  );
}

// Langfristiges Gleichgewicht C (2/9) und Durchschnittskostenminimum Q, Werte wie in Eintritt (F. 104, 105).
export function PunktQ({ title }) {
  const q = Math.sqrt(24);
  return (
    <Achsen title={title} x="X" y="P" xm={9} ym={15}
      label="Die Nachfrage berührt die Durchschnittskosten in C, links vom Minimum Q. Dort wäre die Menge größer und der Preis niedriger.">
      {s => (
        <>
          <Lot s={s} p={[2, 9]} tx="X*" ty="P*" />
          <Lot s={s} p={[q, 2 + q]} tx="Menge bei Q" ty="min." />
          <Linie s={s} von={[0, 14]} bis={[5.4, 0.5]} />
          <T x={s.X(3.1)} y={s.Y(1.2)} a="end" c="t-b t-blau" t="Nachfrage" />
          <Linie s={s} von={[0, 2]} bis={[9, 11]} c="ln-err dick" t="GK" tc="t-b t-err" />
          <Kurve s={s} f={x => 12 / x + 2 + x / 2} von={1.05} bis={9} c="ln-teal dick" t="ATC" tc="t-b t-teal" />
          <Punkt s={s} p={[2, 9]} t="C" />
          <Punkt s={s} p={[q, 2 + q]} t="Q" dy={-10} dx={-4} />
        </>
      )}
    </Achsen>
  );
}

// Skala der Produktdifferenzierung: Gamma von 0 bis 1 (F. 172, 173, 175).
export function GammaSkala({ title }) {
  return (
    <Fig title={title} w={360} h={112} max={520}
      label="Skala für Gamma. Bei 0 sind die Produkte völlig verschieden und jedes Unternehmen ist Monopolist. Bei 1 sind sie gleich und es gilt Cournot. Nach rechts zählt die Menge des Konkurrenten immer stärker.">
      {pfeil => (
        <>
          <T x={180} y={20} a="middle" t="Konkurrenzmenge zählt immer mehr" />
          <path d="M80 32 H280" className="ln" markerEnd={pfeil('ink')} />
          <path d="M66 58 H294" className="ln-blau dick" />
          <circle cx={66} cy={58} r="5" className="fill-ink" />
          <circle cx={294} cy={58} r="5" className="fill-ink" />
          <T x={66} y={82} a="middle" c="t-b" t={['γ = 0: verschieden', 'wie Monopol']} />
          <T x={294} y={82} a="middle" c="t-b" t={['γ = 1: gleich', 'wie Cournot']} />
        </>
      )}
    </Fig>
  );
}

// Preiskampf im Marktbild, a = 100, b = 0,5, GK = 20, vier Preisstufen ab dem Monopolpreis 60 (F. 209).
export function Preisverfall({ title }) {
  return (
    <Achsen title={title} xm={200} ym={100}
      label="Vom Monopolpreis aus unterbieten sich die Unternehmen in Stufen. Das Gewinnrechteck wird breiter, aber immer flacher. Das Ende ist der Schnittpunkt der Nachfrage mit den Grenzkosten.">
      {s => (
        <>
          {[60, 50, 40, 30].map(p => (
            <Flaeche key={p} s={s} ecken={[[0, p], [200 - 2 * p, p], [200 - 2 * p, 20], [0, 20]]} c="box-warn" />
          ))}
          <T x={s.X(6)} y={s.Y(53)} c="t-b" t="Gewinn schrumpft" />
          <Lot s={s} p={[80, 60]} tx="xₘ" ty="pₘ" />
          <Lot s={s} p={[160, 20]} tx="x*" />
          <Linie s={s} von={[0, 100]} bis={[186, 7]} t="Nachfrage" tc="t-b t-blau" />
          <Linie s={s} von={[0, 20]} bis={[200, 20]} c="ln-err dick" t="GK" tc="t-b t-err" />
          <Punkt s={s} p={[160, 20]} t="Ende" />
        </>
      )}
    </Achsen>
  );
}

// Reaktionsfunktion mit Quersubvention: Der Mindestpreis liegt unter GK (F. 223).
export function Quersubvention({ title }) {
  return (
    <Achsen title={title} x="p₂" y="p₁" xm={100} ym={100} h={330}
      label="Die Reaktionsfunktion von Unternehmen 1 läuft über die Grenzkosten hinaus nach unten weiter bis zum quersubventionierten Preis. Der Abstand zu den Grenzkosten ist der nötige Zuschuss.">
      {s => (
        <>
          <Lot s={s} p={[80, 80]} tx="pₘ" ty="pₘ" />
          <Linie s={s} von={[0, 40]} bis={[100, 40]} c="ln-err strich" t="GK" tc="t-b t-err" />
          <path d={`M${s.X(0)} ${s.Y(18)} H${s.X(18)} L${s.X(80)} ${s.Y(80)} H${s.X(97)}`} className="ln-blau dick" />
          <T x={s.X(97) + 6} y={s.Y(80) + 4} c="t-b t-blau" t="RF₁" />
          <path d={`M${s.X(9)} ${s.Y(20)} V${s.Y(38)}`} className="ln-err dick" markerEnd={s.pfeil('err')} />
          <T x={s.X(3)} y={s.Y(46)} c="t-b t-err" t="Zuschuss" />
          <T x={s.X(22)} y={s.Y(14)} c="t-b t-blau" t="subventionierter Preis" />
        </>
      )}
    </Achsen>
  );
}

// Zweiseitiger Markt am Beispiel Kreditkarten (F. 235).
export function Kreditkarten({ title }) {
  return (
    <Fig title={title} w={560} h={190} max={680}
      label="Händler und Kunden treffen über das Kreditkartenunternehmen aufeinander. Mehr Kunden mit Karte machen das Akzeptieren für Händler attraktiver, mehr Händler machen die Karte für Kunden attraktiver. Händler zahlen einen Teil des Preises an das Kartenunternehmen.">
      {pfeil => (
        <>
          <Box x={10} y={72} w={110} h={46} t="Händler" c="box-ton" tc="t-b" />
          <Box x={215} y={66} w={130} h={58} t={['Intermediär', 'Kartenfirma']} kopf />
          <Box x={440} y={72} w={110} h={46} t="Kunden" c="box-ton" tc="t-b" />
          <path d="M120 95 H209" className="ln" markerEnd={pfeil('ink')} />
          <T x={165} y={87} a="middle" t="Gebühr" />
          <path d="M345 95 H434" className="ln" markerEnd={pfeil('ink')} />
          <T x={390} y={87} a="middle" t="Karte" />
          <path d="M495 72 C495 18 65 18 65 66" className="ln-ok dick" markerEnd={pfeil('ok')} />
          <T x={280} y={20} a="middle" c="t-b t-ok" t="mehr Karteninhaber → Akzeptieren lohnt sich" />
          <path d="M65 118 C65 172 495 172 495 124" className="ln-blau dick" markerEnd={pfeil('blau')} />
          <T x={280} y={180} a="middle" c="t-b t-blau" t="mehr Händler → Karte lohnt sich" />
        </>
      )}
    </Fig>
  );
}
