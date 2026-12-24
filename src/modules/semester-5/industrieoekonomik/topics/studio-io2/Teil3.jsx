import { ReadingGraphic } from '@/components/learning/visuals/ReadingWindow.jsx'
import { farbe } from './geo.js';
import { Plot, Text } from './Kit.jsx';

/* ---------- Folien 67 und 69: Erlöstabellen mit Preis- und Grenzerlöshöhe ---------- */

const mengen = [0, 1, 2, 3, 4, 5, 6, 7];
const tabellen = {
  konkurrenz: { titel: 'Vollkommene Konkurrenz · Folie 67', p: mengen.map(() => 20), ge: [null, 20, 20, 20, 20, 20, 20, 20] },
  monopol: { titel: 'Monopol · Folie 69', p: mengen.map(x => 20 - 2 * x), ge: [null, 18, 14, 10, 6, 2, -2, -6] },
};
const minus = v => String(v).replace('-', '−');

export function ErloesTabelle({ art }) {
  const { titel, p, ge } = tabellen[art];
  const je = 5;
  const null0 = 104;
  return (
    <table className="v2-io2-erloes">
      <caption style={{ textAlign: 'left', fontWeight: 650, fontSize: '1rem', paddingBottom: '.6rem' }}>{titel}</caption>
      <tbody>
        <tr className="v2-io2-erloes-bild" aria-hidden="true">
          <th><span style={{ color: 'var(--color-on-accent-subtle)' }}>Linie: Preis</span><br />Säule: Grenz&shy;erlös</th>
          {mengen.map((x, i) => (
            <td key={x}>
              {ge[i] !== null && <i style={{ background: ge[i] < 0 ? farbe('rot') : farbe('gruen'), opacity: 0.7, top: ge[i] < 0 ? null0 : null0 - ge[i] * je, height: Math.abs(ge[i]) * je }} />}
              <i className="v2-io2-erloes-preis" style={{ top: null0 - p[i] * je - 1 }} />
              <i className="v2-io2-erloes-null" style={{ top: null0 }} />
            </td>
          ))}
        </tr>
        <tr><th scope="row">Menge</th>{mengen.map(x => <th key={x} scope="col">{x}</th>)}</tr>
        <tr><th scope="row">Preis</th>{p.map((v, i) => <td key={i}>{v}</td>)}</tr>
        <tr><th scope="row">Umsatz</th>{p.map((v, i) => <td key={i}>{v * i}</td>)}</tr>
        <tr><th scope="row">Grenzerlös</th>{ge.map((v, i) => <td key={i} style={{ fontWeight: 650 }}>{v === null ? '—' : minus(v)}</td>)}</tr>
      </tbody>
    </table>
  );
}

export function PreiseffektBild() {
  return (
    <Plot w={440} h={330} xMax={5} yMax={21} xt={[[2, '2'], [3, '3']]} yt={[[14, '14'], [16, '16']]}
      alt="Übergang von Menge 2 zu Menge 3: Das dritte Stück bringt 14, die Preissenkung von 16 auf 14 kostet auf den ersten beiden Stücken zusammen 4. Der Grenzerlös beträgt 10."
      flaechen={[{ p: [[2, 0], [2, 14], [3, 14], [3, 0]], ton: 'gruen', art: 'voll' }, { p: [[0, 14], [0, 16], [2, 16], [2, 14]], ton: 'rot', art: 'schraffur' }]}
      linien={[{ p: [[0.3, 19.4], [4.8, 10.4]], ton: 'blau', w: 3 }]}
      punkte={[{ at: [2, 16], ton: 'blau' }, { at: [3, 14], ton: 'blau' }]}
      texte={[
        { at: [2.5, 7], t: '+ 14', ton: 'gruen', fett: true, anker: 'middle', gr: 16 }, { at: [1, 14.55], t: '− 2 · 2', ton: 'rot', fett: true, anker: 'middle', gr: 15 },
        { at: [3.15, 6], t: 'drittes Stück\nzum Preis 14', ton: 'gruen' }, { at: [0.12, 11.6], t: 'zwei bisherige Stücke\nje 2 billiger', ton: 'rot' },
        { at: [3.25, 16.6], t: 'GE = 14 − 4 = 10', fett: true, gr: 14 },
      ]}
      notiz="Eigene Zerlegung der Quellwerte von Folie 69 beim Schritt von Menge 2 (Umsatz 32) zu Menge 3 (Umsatz 42)." />
  );
}

/* ---------- Monopoldiagramme mit waagrechten GK (Folien 73, 74, 81–83, Vertiefung) ---------- */

const A = 280;
const GK = 117;
const PM = 198.5;
const XM = 89.5;
const XS = 179;
const quelle = 'Geometrie aus der Folienzeichnung übernommen (symbolische Achsen, keine Zahlenwerte). Wie in der Quelle: GE hat die doppelte Steigung der Nachfrage, x_m liegt bei GE = GK, x* bei Nachfrage = GK.'.replace('x_m', 'xₘ');

const nachfrage = { p: [[0, A], [235, 66]], ton: 'blau', w: 3 };
const erloes = { p: [[0, A], [150, 6.8]], ton: 'teal', w: 2.6 };
const kosten = { p: [[0, GK], [280, GK]], ton: 'rot', w: 3 };
const monoLote = [[[0, PM], [XM, PM], [XM, 0]], [[XS, GK], [XS, 0]]];
const monoTexte = [
  { at: [158, 14], t: 'Grenzerlös', ton: 'teal', fett: true }, { at: [282, 125], t: 'Grenzkosten', ton: 'rot', fett: true, anker: 'end' },
  { at: [238, 62], t: 'Nachfrage =\nDurchschnittserlös', ton: 'blau', fett: true, anker: 'middle' },
];

export function KonkurrenzGrafik() {
  const a = 158.586;
  return (
    <Plot h={330} xMax={214} yMax={176} yName="p, GK" titel="Konkurrenzgleichgewicht · Folie 73" yt={[[a, 'a'], [67.636, 'p*']]} xt={[[112.176, 'x*']]}
      alt="Fallende Preis-Absatz-Funktion und waagrechte Grenzkosten; der Schnittpunkt bestimmt p* und x*."
      lote={[[[112.176, 67.636], [112.176, 0]]]}
      linien={[{ p: [[0, a], [194.786, 0]], ton: 'blau', w: 3 }, { p: [[0, 67.636], [176.546, 67.636]], ton: 'rot', w: 3 }]}
      punkte={[{ at: [112.176, 67.636], ton: 'ink', t: 'Preis = Grenzkosten', dx: 8, dy: -12 }]}
      texte={[{ at: [50, 124], t: 'Preis-Absatz-Funktion', ton: 'blau', fett: true }, { at: [180, 64], t: 'GK', ton: 'rot', mathe: true, gr: 16 }]}
      notiz="Geometrie aus PDF-Vektorkoordinaten rekonstruiert; symbolische Achsen, keine zusätzlichen ökonomischen Zahlen." />
  );
}

export function MonopolGrafik({ titel = 'Der Monopolist – grafisch · Folie 74', folie = 'Folie 74' }) {
  return (
    <Plot h={330} xMax={300} yMax={300} yName="p, GK" titel={titel} yt={[[PM, 'p_m']]} xt={[[XM, 'x_m'], [XS, 'x*']]}
      alt="Monopoldiagramm: fallende Nachfrage p = a − bx, doppelt so steile Grenzerlöskurve a − 2bx und waagrechte Grenzkosten. Der Schnitt GE = GK bestimmt xₘ; senkrecht darüber auf der Nachfrage liegt pₘ. Die Konkurrenzmenge x* liegt weiter rechts."
      lote={monoLote} linien={[nachfrage, erloes, kosten]}
      pfeile={[{ von: [XM, GK + 8], nach: [XM, PM - 7], ton: 'ink', w: 2 }]}
      punkte={[{ at: [XM, GK], ton: 'ink', t: '1', dx: -14, dy: 18 }, { at: [XM, PM], ton: 'ink', t: '2', dx: 6, dy: -10 }]}
      texte={[...monoTexte, { at: [130, 262], t: 'p = a − bx', ton: 'blau', mathe: true, gr: 16 }, { at: [130, 236], t: 'GE = a − 2bx', ton: 'teal', mathe: true, gr: 16 }]}
      notiz={`${folie} · nachgebaut; ${quelle}`} />
  );
}

export function RentenGrafik({ art }) {
  const punkte = [
    { at: [0, A], t: 'A', dx: -24, dy: 5 }, { at: [0, PM], t: 'B', dx: -24, dy: 5 }, { at: [0, GK], t: 'H', dx: -24, dy: 5 },
    { at: [XM, PM], t: 'E' }, { at: [XM, GK], t: 'G', dx: -17, dy: 18 }, { at: [XS, GK], t: 'D', dx: 6, dy: -9 },
  ].map(q => ({ ...q, ton: 'ink' }));
  const verlust = { p: [[XM, PM], [XM, GK], [XS, GK]], ton: 'rot', art: 'kreuz' };
  const kr = { p: [[0, A], [0, PM], [XM, PM]], ton: 'gruen', art: 'schraffur' };
  const pr = { p: [[0, GK], [0, PM], [XM, PM], [XM, GK]], ton: 'orange', art: 'schraffur', dreh: -45 };
  const gemeinsam = { xMax: 300, yMax: 300, yName: 'p, GK', xt: [[XM, 'x_m'], [XS, 'x*']], lote: monoLote, linien: [nachfrage, erloes, kosten] };
  if (art === 'leer') {
    return <Plot {...gemeinsam} w={440} h={340} yt={[[PM, 'p_m'], [GK, 'p*']]} texte={monoTexte}
      alt="Unmarkiertes Monopoldiagramm aus Vertiefung Teil 3, Aufgabe 5: pₘ und xₘ im Monopolfall, p* und x* im Fall vollkommener Konkurrenz, fallende Nachfrage und Grenzerlös sowie waagrechte GK."
      notiz="Grafik der Aufgabe 5 · Nachbau ohne eingezeichnete Renten, zum Eintragen im Ausdruck geeignet." />;
  }
  if (art === 'rente') {
    return <Plot {...gemeinsam} h={330} titel="Rente des Monopolisten · Folie 81" yt={[[PM, 'p_m'], [GK, 'p*']]} flaechen={[pr]}
      texte={[...monoTexte, { at: [XM / 2, 152], t: 'Produzenten-\nrente', ton: 'orange', fett: true, anker: 'middle' }]}
      alt="Monopol-Produzentenrente als schraffiertes Rechteck zwischen Monopolpreis pₘ und konstanten GK beziehungsweise Konkurrenzpreis p*, von Menge null bis xₘ. Nachfrage, Grenzerlös und Konkurrenzmenge x* bleiben sichtbar."
      notiz={`Folie 81 · nachgebaut; ${quelle}`} />;
  }
  if (art === 'verlust') {
    return <Plot {...gemeinsam} w={360} h={290} titel="Allein der Verlust · Folie 83" flaechen={[verlust]} punkte={punkte} texte={[{ at: [150, 200], t: 'Wohlfahrtsverlust\n(GED)', ton: 'rot', fett: true }]}
      alt="Folie 83 hebt allein das Verlustdreieck GED zwischen Nachfrage und Grenzkosten im Mengenintervall xₘ bis x* hervor."
      notiz="Folie 83 · nachgebaut, dieselbe Geometrie." />;
  }
  return <Plot {...gemeinsam} w={500} h={400} titel="Wohlfahrtsvergleich Monopol vs. vollkommene Konkurrenz · Folie 82" flaechen={[kr, pr, verlust]} punkte={punkte}
    texte={[...monoTexte, { at: [6, 209], t: 'KR (ABE)', ton: 'gruen', fett: true }, { at: [16, 152], t: 'PR (HBEG)', ton: 'orange', fett: true }, { at: [146, 205], t: 'Wohlfahrtsverlust (GED)', ton: 'rot', fett: true }]}
    alt="A am Nachfrageachsenabschnitt, B am Monopolpreis, E auf der Nachfrage über xₘ, H am GK-Achsenabschnitt, G unter E auf GK und D im Konkurrenzgleichgewicht. ABE ist Konsumentenrente, HBEG Produzentenrente und GED Wohlfahrtsverlust."
    notiz={`Folie 82 · nachgebaut; ${quelle} Punktbezeichnungen A–H wie im Original; bei D liegt zugleich der Preis bei vollkommener Konkurrenz.`} />;
}

// Aufteilung des Konkurrenzdreiecks ADH; Anteile folgen aus linearer Nachfrage und konstanten GK.
export function AufteilungBild() {
  const stuecke = [
    [0, 1, 'ABE', 'bleibt Konsumenten', 'gruen'], [1, 2, 'HBEG', 'geht an Produzent', 'orange'], [3, 1, 'GED', 'geht verloren', 'rot'],
  ];
  return (
    <figure className="v2-io2-fig">
      <ReadingGraphic viewBox="0 0 440 236" role="img" aria-label="Die Konsumentenrente ADH der Konkurrenz teilt sich im Monopol auf: ein Viertel ABE bleibt bei den Konsumenten, die Hälfte HBEG wird Produzentenrente, ein Viertel GED geht verloren.">
        <rect x="4" y="30" width="432" height="44" fill={farbe('gruen')} fillOpacity=".25" stroke={farbe('gruen')} />
        <Text x={220} y={58} t="ADH" fett anker="middle" gr={16} />
        <Text x={4} y={20} t="Vollkommene Konkurrenz: alles Konsumentenrente" fett />
        {stuecke.map(([s, n, name, text, ton]) => (
          <g key={name}>
            <path d={`M${4 + s * 108} 76L${4 + s * 108} 138H${4 + (s + n) * 108}V76Z`} fill={farbe(ton)} fillOpacity=".1" />
            <rect x={5 + s * 108} y="138" width={n * 108 - 2} height="44" fill={farbe(ton)} fillOpacity=".25" stroke={farbe(ton)} />
            <Text x={4 + (s + n / 2) * 108} y={158} t={name} fett anker="middle" gr={15} />
            <Text x={4 + (s + n / 2) * 108} y={174} t={n === 2 ? '½' : '¼'} anker="middle" />
            <Text x={4 + (s + n / 2) * 108} y={200} t={text.replace(' ', '\n')} ton={ton} fett anker="middle" gr={12.5} />
          </g>
        ))}
      </ReadingGraphic>
      <p className="v2-io2-notiz">Eigene Umrechnung: Bei linearer Nachfrage und konstanten GK liegt xₘ bei der Hälfte von x*; daraus folgen die Flächenanteile ¼, ½ und ¼.</p>
    </figure>
  );
}

/* ---------- Rechenbeispiel (Folien 75–77) ---------- */

export function MarktgroesseBild() {
  return (
    <Plot w={640} h={370} xMax={1060} yMax={112} yt={[[100, '100'], [60, '60'], [20, '20']]} xt={[[80, '80'], [200, '200'], [400, '400'], [1000, '1000']]}
      alt="Zwei Preis-Absatz-Funktionen mit gleichem Achsenabschnitt 100. Bei b = 0,5 liegt das Optimum bei Menge 80, bei b = 0,1 bei Menge 400; der Preis ist beide Male 60. Die Gewinnrechtecke zeigen 3200 und 16000."
      flaechen={[{ p: [[0, 20], [0, 60], [400, 60], [400, 20]], ton: 'gruen', art: 'schraffur' }, { p: [[0, 20], [0, 60], [80, 60], [80, 20]], ton: 'blau', art: 'voll' }]}
      lote={[[[80, 20], [80, 0]], [[400, 20], [400, 0]]]}
      linien={[{ p: [[0, 100], [1000, 0]], ton: 'gruen', w: 3 }, { p: [[0, 100], [200, 0]], ton: 'blau', w: 3 }, { p: [[0, 20], [1040, 20]], ton: 'rot', w: 2.6 }]}
      punkte={[{ at: [80, 60], ton: 'blau' }, { at: [400, 60], ton: 'gruen', t: 'x_m = 400, p_m = 60' }]}
      texte={[
        { at: [40, 37], t: '3.200', ton: 'blau', fett: true, anker: 'middle' }, { at: [270, 37], t: '16.000', ton: 'gruen', fett: true, anker: 'middle', gr: 17 },
        { at: [600, 46], t: 'b = 0,1', ton: 'gruen', mathe: true, gr: 17 }, { at: [180, 5], t: 'b = 0,5', ton: 'blau', mathe: true, gr: 15, anker: 'end' }, { at: [1040, 24], t: 'GK', ton: 'rot', mathe: true, gr: 16, anker: 'end' },
      ]}
      notiz="Eigene Grafik, maßstäblich aus den Ergebnissen der Folie 76. Die Rechteckflächen sind die Gewinne ohne Fixkosten." />
  );
}

/* ---------- Folie 80 ---------- */

export function RenteAllgemeinBild() {
  return (
    <Plot h={330} xMax={690} yMax={570} titel="Allgemeine Darstellung · Folie 80" yt={[[376, 'p*'], [229, 'GK']]} xt={[[187, 'x'], [350, 'x*']]}
      alt="Preis-Absatz-Funktion, tatsächlicher Preis p*, waagrechte GK und schraffierte Produzentenrente zwischen Preis und GK bis zur angebotenen Menge x."
      flaechen={[{ p: [[0, 229], [0, 376], [187, 376], [187, 229]], ton: 'orange', art: 'schraffur', dreh: -45 }]}
      lote={[[[187, 229], [187, 0]], [[350, 229], [350, 0]]]}
      linien={[{ p: [[0, 545], [603, 0]], ton: 'blau', w: 3 }, { p: [[0, 229], [530, 229]], ton: 'rot', w: 3 }]}
      texte={[{ at: [93, 285], t: 'Komfort-\nniveau', ton: 'orange', fett: true, anker: 'middle' }, { at: [200, 440], t: 'Preis-Absatz-Funktion', ton: 'blau', fett: true }, { at: [390, 250], t: 'GK = p bei vollk.\nKonkurrenz', ton: 'rot' }]}
      notiz="Folie 80 · Nachbau, Geometrie aus der Folie abgenommen, symbolische Achsen." />
  );
}

/* ---------- Exkurs: steigende Grenzkosten (Folien 84–86) ---------- */

export function StandardfallBild() {
  return (
    <Plot h={360} xMax={560} yMax={580} titel="Standardfall · Folie 84" yt={[[302, 'p*']]} xt={[[273, 'y*']]} xName="y"
      alt="Steigendes Angebot und fallende Nachfrage schneiden sich bei p* und y*. Die Konsumentenrente liegt oberhalb des Preises und unter der Nachfrage, die Produzentenrente unterhalb des Preises und oberhalb des Angebots."
      flaechen={[{ p: [[0, 547], [0, 302], [273, 302]], ton: 'gruen', art: 'schraffur' }, { p: [[0, 55], [0, 302], [273, 302]], ton: 'orange', art: 'schraffur', dreh: -45 }]}
      lote={[[[273, 302], [273, 0]]]}
      linien={[{ p: [[0, 547], [493, 104]], ton: 'blau', w: 3 }, { p: [[0, 55], [489, 498]], ton: 'rot', w: 3 }]}
      punkte={[{ at: [273, 302], ton: 'ink' }]}
      texte={[{ at: [20, 350], t: 'Konsumenten-\nrente', ton: 'gruen', fett: true }, { at: [20, 235], t: 'Produzenten-\nrente', ton: 'orange', fett: true }, { at: [500, 510], t: 'Angebot', ton: 'rot', fett: true, anker: 'end' }, { at: [510, 125], t: 'Nachfrage', ton: 'blau', fett: true, anker: 'end' }]}
      notiz="Folie 84 · Nachbau, Geometrie aus der Folie abgenommen." />
  );
}

export function StandardMonopolBild() {
  const q = (at, t, dx, dy) => ({ at, t, dx, dy, ton: 'ink' });
  return (
    <Plot h={360} xMax={560} yMax={580} titel="Monopol bei steigenden GK · Folien 85 und 86" xt={[[190, 'y_m'], [272, 'y*']]} xName="y" yName=""
      alt="Steigende GK, fallende Nachfrage und Grenzerlös, Monopolmenge yₘ und Konkurrenzmenge y*. Schraffiert sind Konsumentenrente ABE und Produzentenrente HBEG im Monopol sowie der Verlust GED; gestrichelt die Renten ACD und HDC des Standardfalls."
      flaechen={[
        { p: [[0, 548], [0, 377], [190, 377]], ton: 'gruen', art: 'schraffur' }, { p: [[0, 56], [0, 377], [190, 377], [190, 229]], ton: 'orange', art: 'schraffur', dreh: -45 },
        { p: [[190, 377], [190, 229], [272, 303]], ton: 'rot', art: 'voll' },
        { p: [[0, 548], [0, 303], [272, 303]], ton: 'gruen', art: 'umriss' }, { p: [[0, 56], [0, 303], [272, 303]], ton: 'orange', art: 'umriss' },
      ]}
      lote={[[[190, 377], [190, 0]], [[272, 303], [272, 0]], [[0, 229], [190, 229]], [[272, 303], [545, 303]]]}
      linien={[{ p: [[0, 548], [493, 104]], ton: 'blau', w: 3 }, { p: [[0, 56], [488, 500]], ton: 'rot', w: 3 }, { p: [[0, 548], [306, 33]], ton: 'teal', w: 2.4 }]}
      punkte={[q([0, 548], 'A', -20, 5), q([0, 377], 'B', -20, 5), q([0, 303], 'C', -20, 5), q([0, 229], 'I', -17, 5), q([0, 56], 'H', -21, 5), q([190, 377], 'E'), q([190, 303], 'F', -15, -6), q([190, 229], 'G', -7, 22), q([272, 303], 'D', 6, 20)]}
      texte={[{ at: [500, 512], t: 'Grenzkosten', ton: 'rot', fett: true, anker: 'end' }, { at: [545, 172], t: 'Nachfrage =\nDurchschnittserlös', ton: 'blau', fett: true, anker: 'end' }, { at: [312, 40], t: 'Grenzerlös im Monopolfalle', ton: 'teal' }]}
      notiz="Folien 85 und 86 zusammengeführt · Nachbau, Geometrie aus der Folie abgenommen. Gestrichelt: Renten im Standardfall; schraffiert: Renten beim Monopol; voll: Wohlfahrtsverlust." />
  );
}

/* ---------- Preisdiskriminierung ---------- */

export function EinheitspreisBild() {
  return (
    <Plot h={330} xMax={640} yMax={410} yName="Preis" titel="Keine Preisdiskriminierung – gleicher Preis für alle" yt={[[82, '10']]} xt={[[238, '350'], [474, '700']]}
      alt="Nachfrage und Grenzerlös mit waagrechter Linie bei 10. Der Grenzerlös schneidet sie bei 350, die Nachfrage bei 700. Punkt C liegt über 350 auf der Nachfrage, Punkt A bei 700 auf der Linie, B dazwischen."
      lote={[[[0, 223], [238, 223], [238, 0]], [[474, 82], [474, 0]]]}
      linien={[{ p: [[0, 365], [612, 0]], ton: 'blau', w: 3 }, { p: [[0, 365], [306, 0]], ton: 'teal' }, { p: [[0, 82], [590, 82]], ton: 'rot' }]}
      punkte={[{ at: [238, 223], t: 'C', ton: 'ink' }, { at: [474, 82], t: 'A', ton: 'ink' }]}
      texte={[{ at: [372, 158], t: 'B', fett: true }, { at: [318, 14], t: 'Grenzerlös', ton: 'teal', fett: true }]}
      notiz="Folie 89, linke Hälfte · Nachbau. Gedruckt sind nur die Werte 10, 350 und 700." />
  );
}

export function StufenBild() {
  const n = 14;
  const b = 474 / n;
  const hoehe = i => 365 - 365 * (i + 0.5) * b / 612;
  return (
    <Plot h={330} xMax={640} yMax={410} yName="Preis" titel="Perfekt: jede Einheit bekommt ihren eigenen Preis" yt={[[82, '10']]} xt={[[474, '700']]}
      alt="Die Nachfrage ist in viele schmale Balken aufgelöst. Jeder Balken reicht von 10 bis zum individuellen Preis; die Konsumentenrente wird vollständig abgeschöpft."
      flaechen={Array.from({ length: n }, (_, i) => ({ p: [[i * b, 82], [i * b, hoehe(i)], [(i + 1) * b, hoehe(i)], [(i + 1) * b, 82]], ton: 'orange', art: 'voll' }))}
      linien={[{ p: [[474, 82], [612, 0]], ton: 'blau', w: 2, strich: true }, { p: [[0, 82], [590, 82]], ton: 'rot' }]}
      punkte={[{ at: [474, 82], t: 'A', ton: 'ink' }]}
      texte={[{ at: [255, 300], t: 'KR wird komplett\nabgeschöpft', ton: 'orange', fett: true }]}
      notiz="Folie 89, rechte Hälfte (unter der Lupe) · Nachbau: Nachfragekurve mit infinitesimal kleinen Sprüngen, jeder einzelne Konsument erhält einen eigenen Preis. Stufenzahl schematisch." />
  );
}

export function GradZeichen({ grad }) {
  const balken = grad === 1 ? [70, 62, 54, 46, 38, 30, 22] : grad === 2 ? [66, 66, 46, 46, 46, 28, 28] : [64, 64, 64, 40, 40, 40, 40];
  const text = { 1: ['jede Einheit'], 2: ['wenig', 'mehr', 'viel'], 3: ['Gruppe 1', 'Gruppe 2'] }[grad];
  const ort = { 1: [88], 2: [22, 88, 154], 3: [40, 126] }[grad];
  return (
    <ReadingGraphic viewBox="0 0 180 100" role="img" aria-label={`Preisstufen ${grad}. Grades: ${text.join(', ')}`}>
      {balken.map((h, i) => <rect key={i} x={4 + i * 25} y={78 - h} width="22" height={h} fill={farbe(['blau', 'orange', 'gruen'][grad - 1])} fillOpacity={grad === 3 && i > 2 ? 0.32 : 0.65} />)}
      <path d="M2 78.5H178" stroke={farbe('ink')} />
      {text.map((t, i) => <Text key={t} x={ort[i]} y={95} t={t} anker="middle" gr={13} />)}
    </ReadingGraphic>
  );
}

/* ---------- Folien 92 und 93: ein Modell, fünf Preisregime ---------- */

const a = 330;
const g = 75;
const m = 403;
const N = x => a - (a - g) * x / m;

export function RegimeBild({ art, titel, buchstaben = false, klein = false }) {
  const grenzen = {
    konkurrenz: null, perfekt: null, monopol: [0.5], gering: [0.51, 0.82],
    fast: [0.05, 0.1, 0.18, 0.25, 0.37, 0.47, 0.6, 0.7, 0.81, 0.91],
  }[art]?.map(v => v * m);
  const fl = [];
  const linien = [{ p: [[0, a], [m * 1.24, N(m * 1.24)]], ton: 'blau', w: 2.6 }, { p: [[0, g], [m * 1.16, g]], ton: 'rot', w: 2.4 }];
  if (art === 'konkurrenz') fl.push({ p: [[0, a], [0, g], [m, g]], ton: 'gruen', art: 'schraffur' });
  if (art === 'perfekt') {
    const n = 20;
    for (let i = 0; i < n; i++) {
      const [l, r] = [i * m / n, (i + 1) * m / n];
      fl.push({ p: [[l, g], [l, N((l + r) / 2)], [r, N((l + r) / 2)], [r, g]], ton: 'orange', art: 'voll' });
    }
  }
  if (grenzen) {
    grenzen.forEach((r, i) => {
      const l = i ? grenzen[i - 1] : 0;
      fl.push({ p: [[l, N(l)], [l, N(r)], [r, N(r)]], ton: 'gruen', art: 'schraffur' }, { p: [[l, g], [l, N(r)], [r, N(r)], [r, g]], ton: 'orange', art: 'schraffur', dreh: -45 });
    });
    const e = grenzen.at(-1);
    fl.push({ p: [[e, N(e)], [e, g], [m, g]], ton: 'rot', art: 'voll' });
    linien.push({ p: [[0, a], [m * 0.6, a - 2 * (a - g) * 0.6]], ton: 'teal', w: 1.8 });
  }
  const b = [[0, a, 'A', -18, 5], [0, N(m / 2), 'B', -18, 5], [0, g, 'H', -19, 5], [m / 2, N(m / 2), 'E', 6, -8], [m / 2, g, 'G', 4, 18], [m, g, 'D', 3, -9]];
  const xt = art === 'konkurrenz' ? [[m, 'x*']] : art === 'monopol' ? [[m / 2, 'x_m'], [m, 'x*']] : [];
  return (
    <Plot w={360} h={klein ? 250 : 280} rand={[26, 16, 34, 36]} xMax={m * 1.34} yMax={350} titel={titel} xt={xt} yName={art === 'konkurrenz' ? 'p, GK' : 'p'}
      yt={art === 'konkurrenz' ? [[a, 'a'], [g, 'p*']] : art === 'perfekt' ? [[g, '10']] : []}
      alt={{
        konkurrenz: 'Konkurrenzfall mit waagrechten GK, fallender Nachfrage, grün schraffierter Konsumentenrente, Reservationspreis a und Preis p*.',
        perfekt: 'Fein gestufte Nachfrage mit ausgefüllten Preisbalken; die Konsumentenrente wird komplett abgeschöpft, Preisreferenz 10.',
        gering: 'Zwei Preisstufen mit zwei Rechtecken Produzentenrente und zwei Dreiecken Konsumentenrente; rechts bleibt ein Verlustdreieck.',
        fast: 'Zahlreiche fein gestufte Preise, große Produzentenrente, nur kleine Konsumentenrenten und eine kleine Restlücke ganz rechts.',
        monopol: 'Einheitspreis: Konsumentenrente oberhalb, Produzentenrente unterhalb des Monopolpreises, rechts der Wohlfahrtsverlust bis zur Konkurrenzmenge.',
      }[art]}
      flaechen={fl} linien={linien}
      lote={art === 'konkurrenz' ? [[[m, g], [m, 0]]] : grenzen && art !== 'fast' ? [[[grenzen[0], g], [grenzen[0], 0]]] : []}
      punkte={buchstaben ? b.map(([x, y, t, dx, dy]) => ({ at: [x, y], t, dx, dy, ton: 'ink' })) : []}
      texte={art === 'perfekt' ? [{ at: [m * 0.52, 285], t: 'KR wird komplett\nabgeschöpft!', ton: 'orange', fett: true }]
        : art === 'konkurrenz' ? [{ at: [m * 0.42, 265], t: 'Konsumentenrente', ton: 'gruen', fett: true }, { at: [m * 0.86, 150], t: 'Steigung −b', ton: 'blau' }]
          : art === 'fast' ? [] : [{ at: [m * 0.3, 292], t: 'Konsumentenrente', ton: 'gruen', fett: true }, { at: [m * 0.04, 125], t: art === 'monopol' ? 'Produzenten-\nrente' : 'Produzentenrente', ton: 'orange', fett: true }, { at: [m * 0.87, 150], t: art === 'monopol' ? 'Verlust' : 'Lücke', ton: 'rot', fett: true }]} />
  );
}

export function RentenLegende() {
  return (
    <p className="v2-io2-klein">
      {[['gruen', 'Konsumentenrente'], ['orange', 'Produzentenrente'], ['rot', 'Wohlfahrtsverlust']].map(([t, name]) => (
        <span key={t} style={{ marginRight: '1.2rem', whiteSpace: 'nowrap' }}><svg viewBox="0 0 14 14" width="14" height="14" aria-hidden="true" style={{ display: 'inline', verticalAlign: '-2px', marginRight: '.35rem' }}><rect width="14" height="14" fill={farbe(t)} fillOpacity=".45" stroke={farbe(t)} /></svg>{name}</span>
      ))}
    </p>
  );
}
