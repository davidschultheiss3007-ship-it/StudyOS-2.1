import { farbe } from './geo.js';
import { Plot, Matrix } from './Kit.jsx';

/* ---------- Gliederung des Skripts (Folien 2–5) ---------- */

const plan = [
  ['I. Theorie der Industrieökonomik · Folien 2–4', [
    [1, 'Einführung', '', '1'],
    [2, 'Propädeutik', 'Ableitungsregeln; Maximalbedingungen; Grundlagen der Unternehmenstheorie; Preis-Absatz-Funktion.', '1'],
    [3, 'Vollkommene Konkurrenz', 'Annahmen im Vergleich; Beispiele; Funktionsweise; formale Darstellung; von Grenzkosten zur Angebotsfunktion; grafisches Gesamtmodell; Rechenbeispiel; Wohlfahrtsmessung und Konsumentenrente; Wohlfahrt bei vollkommener Konkurrenz.', '1–2'],
    [4, 'Monopol', 'Annahmen; Beispiele; Funktionsweise; formale Darstellung; Ergebnisvergleich mit vollkommener Konkurrenz; grafische Darstellung; Rechenbeispiel; Wohlfahrtsmessung und Produzentenrente; Wohlfahrtsvergleich und Beurteilung. Exkurs 1: Wohlfahrt und Rente im Standardfall und im Vergleich.', '2–3'],
    [5, 'Preisdiskriminierung', 'Vorbemerkungen; perfekte Preisdiskriminierung; Arten; allgemeine Funktionsweise; Wohlfahrtseffekte im Vergleich; Gesamtbeurteilung des Monopols.', '3'],
    [6, 'Monopolistische Konkurrenz', 'Annahmen; Beispiele; Funktionsweise; grafische Darstellung; Ergebnisvergleich mit vollkommener Konkurrenz und Monopol.', '4'],
    [7, 'Einführung zur Marktform des Oligopols', 'Annahmen; Beispiele; Funktionsweise.', '4'],
    [8, 'Simultane Mengenentscheidungen nach Cournot', 'Annahmen; Beispiele; Funktionsweise; formale Darstellung mit Reaktionsfunktion, grafischer Reaktionsfunktion sowie Mengen, Preisen und Gewinnen; Ergebnisvergleich mit Monopol und vollkommener Konkurrenz; Rechenbeispiel; erneuter Ergebnisvergleich; Wohlfahrtsvergleich.', '5'],
    [9, 'Oligopole und spieltheoretische Behandlung', 'Warum sprechen sich Oligopolisten nicht ab? Entscheidungsproblem als Spiel; Gefangenendilemma; bekannte Strategien; Erkenntnis von Nash und Cournot. Exkurs 2: Einordnung der Erkenntnisse von Cournot und Nash in die volkswirtschaftlichen Theorien.', '6'],
    [10, 'Mengenentscheidung bei Produktdifferenzierung', 'Annahmen; Beispiele; Funktionsweise; Erweiterung des Grundmodells; Rechenbeispiel; Vergleich mit Monopol, vollkommenem Wettbewerb und Oligopol.', '7'],
    [11, 'Oligopol mit sequentieller Mengenentscheidung', 'Annahmen; Beispiele; Funktionsweise; formale Darstellung; Ergebnisvergleich mit Monopol, vollkommenem Wettbewerb und klassischem Oligopol; Rechenbeispiel; erneuter Ergebnisvergleich; Wohlfahrtsvergleich.', '7'],
    [12, 'Oligopol und Preiskampf', 'Annahmen; Beispiele; Funktionsweise; formale Darstellung mit Reaktionsfunktion, grafischer Reaktionsfunktion und Bertrand-Paradoxon im Angebots-Nachfrage-Diagramm; Auswege über Bestpreisgarantie, Produktdifferenzierung (formale Darstellung, Reaktionsfunktion und deren Veränderung) sowie Quersubventionierung.', '7–8'],
  ]],
  ['II. Praktische Fragen · Folien 4–5', [
    [13, 'Produktwettbewerb und Marktzutritt', 'Kosten-, nachfrage-, wettbewerbs- und kundenorientierte Preispolitik; Produktdifferenzierung; Marktzutritt.', '9'],
    [14, 'Zweiseitige Märkte', 'Vorbemerkungen; Kreditkartenmarkt; direkte/indirekte Netzwerkeffekte; zwei Effekte indirekter Netzwerkeffekte; Rolle des Intermediärs; Vorab-Zusammenfassung; Effekte zweiseitiger Märkte.', '9 · a–d'],
    [15, 'Forschung und Entwicklung', 'Vorbemerkung; Prozessinnovation und Marktstruktur mit Wirkungen in beide Richtungen, Beispiel drastischer Innovation und grafischer Darstellung; Produktinnovation und Marktstruktur.', null],
  ]],
  ['III. Wettbewerbsbeschränkungen und -politik · Folie 5', [
    [16, 'Wettbewerbsbeschränkungen', 'Vorbemerkungen; Kartelle und kollusive Absprachen; Anbieterkonzentration und Fusion; Marktzutrittsabschreckung und Verdrängungswettbewerb.', null],
    [17, 'Wettbewerbspolitik', 'Vorbemerkungen; gesetzliche Grundlagen; Kartellverbot; marktbeherrschende Stellung; Kartellamt; Monopolkommission.', null],
  ]],
];

export function Kursplan() {
  return (
    <div className="v2-io2">
      <div className="v2-io2-kursplan">
        {plan.map(([titel, kapitel]) => (
          <div key={titel}>
            <h5>{titel}</h5>
            <ol>
              {kapitel.map(([nr, name, inhalt, teil]) => (
                <li key={nr} aria-current={nr < 4 ? 'step' : undefined}>
                  <b>{nr}</b>
                  <span><strong>{name}</strong> <i>{teil ? `Teil ${teil}` : 'angekündigt'}</i>{inhalt && <><br />{inhalt}</>}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
      <p className="v2-io2-notiz">Farbig: Kapitel, die in Teil 1 behandelt werden oder beginnen. Die Zuordnung zu den Teilen folgt den vorliegenden Topics dieses Moduls; Kapitel ohne Teilangabe sind angekündigt, aber noch nicht als Skript vorhanden.</p>
    </div>
  );
}

/* ---------- Marktformen ---------- */

const f = farbe('blau');
const formBild = {
  vk: <g fill={f}>{Array.from({ length: 24 }, (_, i) => <circle key={i} cx={10 + (i % 8) * 13} cy={12 + Math.floor(i / 8) * 13} r="3.6" />)}</g>,
  mk: <g fill="none" stroke={f} strokeWidth="2">{Array.from({ length: 15 }, (_, i) => {
    const x = 12 + (i % 5) * 21;
    const y = 11 + Math.floor(i / 5) * 15;
    return i % 3 === 0 ? <circle key={i} cx={x} cy={y} r="4.6" /> : i % 3 === 1
      ? <rect key={i} x={x - 4.2} y={y - 4.2} width="8.4" height="8.4" />
      : <path key={i} d={`M${x} ${y - 5}l5 9h-10z`} />;
  })}</g>,
  ol: <g stroke={f} strokeWidth="1.8"><path d="M20 38L55 12L90 38Z" fill="none" />{[[20, 38], [55, 12], [90, 38]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="9" fill={f} />)}</g>,
  mo: <circle cx="28" cy="26" r="21" fill={f} />,
};
const kopf = (id, name) => ({
  name,
  kopf: <><svg viewBox="0 0 112 52" width="112" height="52" aria-hidden="true" style={{ display: 'block', marginBottom: '.5rem' }}>{formBild[id]}</svg>{name}</>,
});

export function MarktformenMatrix() {
  return (
    <div className="v2-io2">
    <Matrix
      ecke="Merkmal"
      spalten={[kopf('vk', 'Vollkommene Konkurrenz'), kopf('mk', 'Monopolistische Konkurrenz'), kopf('ol', 'Oligopol'), kopf('mo', 'Monopol')]}
      zeilen={[
        { gruppe: 'Marktstruktur' },
        { k: 'Anbieter', z: ['Unendlich viele kleine', 'Viele kleine', 'Einige wenige', 'Einer'] },
        { k: 'Produkte', z: ['Vollkommen substituierbar', 'Unterscheiden sich in gewissen Merkmalen, aber begrenzt substituierbar: Produktdifferenzierung.', 'Vollkommen oder begrenzt substituierbar: homogenes oder inhomogenes Oligopol.', 'Nur ein Produkt'] },
        { k: 'Markteintritts\u00ADbarrieren', z: ['Keine', 'Geringe', 'Hohe', 'Hohe; unter anderem hohe Fixkosten'] },
        { gruppe: 'Marktverhalten' },
        { k: 'Preissetzungs\u00ADmöglichkeit', z: ['Keine', 'Monopolistischer Spielraum', 'Reaktionsverbundenheit / Strategieinterdependenz', 'Komplett; Preisdiskriminierung möglich'] },
        { k: 'Regel', z: ['(Grenzerlös =) Preis = Grenzkosten', 'Innerhalb des monopolistischen Spielraums GE = GK, außerhalb P = GK. Preisabsprachen nicht möglich: Produkte zu differenziert.', 'Nash-Gleichgewicht, Stackelberg. Achtung: Preisabsprachen möglich, Produkte sehr ähnlich.', 'Grenzerlös = Grenzkosten'] },
        { gruppe: 'Marktergebnis' },
        { k: 'Gewinn\u00ADmechanismus', z: ['Unternehmerlohn als Kostenbestandteil, grob: Geschäftsführergehalt.', 'Gewinn wie ein Monopolist innerhalb des Spielraums, wenn sich das Produkt genügend abhebt.', 'Gewinn hängt von den Strategien ab, mit denen andere Oligopolmitglieder auf den einzelnen Unternehmer reagieren.', 'Unternehmerlohn und als einziger Anbieter zusätzlich Überschussgewinn möglich.'] },
        { k: 'Ergebnis', z: ['Kein Überschussgewinn', 'Überschussgewinn nur im monopolistischen Spielraum', 'Gewinn abhängig von der Reaktion der anderen', 'Überschussgewinn'] },
      ]}
    />
    <p className="v2-io2-notiz">Folie 12: Anbieter, Produkte, Preissetzungsmöglichkeit, Regel. Folie 13: Markteintrittsbarrieren, Gewinnmechanismus, Ergebnis. Die vier Marktformen stehen in der Reihenfolge der Folien; die Gruppierung nach Struktur, Verhalten und Ergebnis greift die Kette von Folie 6 auf.</p>
    </div>
  );
}

/* ---------- Maximum und Grenzbetrachtung ---------- */

export function MaximumBild() {
  const p = Array.from({ length: 21 }, (_, i) => [i * 0.2, 4 * i * 0.2 - (i * 0.2) ** 2]);
  return (
    <Plot xMax={4.5} yMax={5.2} yName="π" h={285} xt={[[2, 'x*']]} lote={[[[2, 4], [2, 0]]]}
      alt="Nach unten geöffnete Parabel des Gewinns. Links steigt die Tangente, am Gipfel bei x Stern liegt sie waagrecht, rechts fällt sie."
      linien={[{ p, ton: 'blau', w: 3 }, { p: [[0.35, 1.48], [1.25, 3.64]], ton: 'grau', w: 1.8 }, { p: [[1.2, 4], [2.8, 4]], ton: 'gruen', w: 3 }, { p: [[2.75, 3.64], [3.65, 1.48]], ton: 'grau', w: 1.8 }]}
      punkte={[{ at: [2, 4], ton: 'gruen' }]}
      texte={[{ at: [2, 4.45], t: 'Steigung 0', ton: 'gruen', anker: 'middle', fett: true }, { at: [0.62, 3.1], t: 'steigt', anker: 'end', ton: 'grau' }, { at: [3.45, 2.95], t: 'fällt', ton: 'grau' }, { at: [2.1, 1.6], t: 'π = ax − bx²', mathe: true, gr: 15 }]}
      notiz="Eigene Skizze zur Aufgabenfunktion der Folie 18; ohne Zahlenwerte." />
  );
}

export function GrenzBild() {
  const gk = [1.2, 1.6, 2, 2.5, 3, 4.1, 4.7, 5.3];
  return (
    <Plot w={520} xMax={9} yMax={6} xName="Stück" yName="je zusätzlichem Stück" xt={gk.map((_, i) => [i + 0.6, String(i + 1)])}
      alt="Acht Säulen zeigen steigende Grenzkosten je zusätzlichem Stück. Die Grenzerlöslinie liegt bis zum fünften Stück darüber, ab dem sechsten darunter."
      flaechen={gk.map((h, i) => ({ p: [[i + 0.25, 0], [i + 0.25, h], [i + 0.95, h], [i + 0.95, 0]], ton: i < 5 ? 'gruen' : 'rot', art: i < 5 ? 'voll' : 'schraffur' }))}
      linien={[{ p: [[0.1, 4.68], [8.4, 3.02]], ton: 'blau', w: 3 }]}
      texte={[{ at: [0.35, 5.0], t: 'Grenzerlös', ton: 'blau', fett: true }, { at: [2.6, 0.45], t: 'ausdehnen', anker: 'middle', fett: true, ton: 'gruen' }, { at: [6.6, 0.45], t: 'nicht mehr', anker: 'middle', fett: true, ton: 'rot' }, { at: [8.2, 5.5], t: 'Grenzkosten', anker: 'end', ton: 'rot', fett: true }]}
      notiz="Eigene Skizze zu den Folien 21–23, Säulenhöhen ohne Quellwerte. Gezeigt ist der Fall steigender Zusatzkosten." />
  );
}

/* ---------- Produktion ---------- */

const ertrag = [[0, 0], [32, 12], [72, 50], [95, 75], [119, 117], [140, 153.5], [162, 184], [195, 206], [228, 213], [267, 200], [309, 167]];

export function ErtragsBild() {
  return (
    <Plot w={560} h={350} rand={[26, 18, 58, 34]} xMax={385} yMax={262} xName="v_1" yName="x"
      alt="Ertragsfunktion x = f(v1, v2) mit Phasen I bis IV. A ist der Wendepunkt mit Tangente, B der Berührpunkt des Strahls aus dem Ursprung, C das Maximum mit waagrechter Tangente. Ein Rahmen von A bis C kennzeichnet den neoklassischen Bereich."
      flaechen={[{ p: [[119, 0], [119, 234], [228, 234], [228, 0]], ton: 'blau', art: 'voll' }]}
      linien={[
        { p: [[0, 0], [214, 243]], ton: 'grau', w: 1.4 }, { p: [[86, 59.5], [152, 174.5]], ton: 'grau', w: 1.4 }, { p: [[150, 213], [310, 213]], ton: 'grau', w: 1.4 },
        { p: ertrag, ton: 'ink', w: 3.2, glatt: true },
      ]}
      lote={[[[119, 117], [119, -52]], [[162, 184], [162, -52]], [[228, 213], [228, -52]]]}
      punkte={[{ at: [119, 117], t: 'A', dx: 9, dy: 10 }, { at: [162, 184], t: 'B', dx: 10, dy: 8 }, { at: [228, 213], t: 'C', dx: 4, dy: -11 }]}
      texte={[
        { at: [60, -42], t: 'I', anker: 'middle', gr: 17 }, { at: [140, -42], t: 'II', anker: 'middle', gr: 17 }, { at: [195, -42], t: 'III', anker: 'middle', gr: 17 }, { at: [300, -42], t: 'IV', anker: 'middle', gr: 17 },
        { at: [173, 243], t: 'neoklassischer Bereich', anker: 'middle', ton: 'blau', fett: true },
        { at: [288, 118], t: 'Ertragsfunktion' }, { at: [288, 98], t: 'x = f(v_1, v_2)', mathe: true, gr: 15 },
      ]}
      notiz="Folien 24 und 25 · Nachbau. Kurve, Punkte A–C, Hilfslinien und Phasen nach der Folienabbildung; der Verlauf um A ist geglättet und die Tangente in A an die Kurve angepasst, im Original ist diese Hilfslinie steiler. Der Rahmen ist die Markierung von Folie 25." />
  );
}

const konkav = [[0, 0], [15, 72], [37, 143], [75, 229], [125, 292], [195, 330], [265, 350], [302, 359], [401, 380]];

export function Konkav({ xName, yName, eins = '1', t1, t2, titel, notiz, zusatz, alt, h = 290 }) {
  return (
    <Plot titel={titel} notiz={notiz} h={h} xMax={440} yMax={430} xName={xName} yName={yName} alt={alt}
      lote={[[[37, 0], [37, 143], [75, 143], [75, 0]], [[265, 0], [265, 350], [302, 350], [302, 0]]]}
      flaechen={[{ p: [[37, 0], [37, 143], [75, 143], [75, 0]], ton: 'grau', art: 'voll' }, { p: [[265, 0], [265, 350], [302, 350], [302, 0]], ton: 'grau', art: 'voll' }]}
      linien={[{ p: konkav, ton: 'blau', glatt: true, w: 3 }, { p: [[75, 143], [75, 229]], ton: 'orange', w: 5 }, { p: [[302, 350], [302, 359]], ton: 'orange', w: 5 }]}
      texte={[
        { at: [56, 45], t: eins, anker: 'middle', fett: true }, { at: [283, 45], t: eins, anker: 'middle', fett: true },
        { at: [88, 176], t: t1, ton: 'orange', fett: true }, { at: [310, 318], t: t2, ton: 'orange', fett: true },
        ...(zusatz ? [{ at: [120, 392], t: zusatz, mathe: true, gr: 15 }] : []),
      ]} />
  );
}

export function KostenInvertiert({ titel, notiz }) {
  return (
    <Plot titel={titel} notiz={notiz} h={290} xMax={440} yMax={430} xName="Output" yName="Inputkosten"
      alt="Konvexe Kostenfunktion über dem Output. Zwei gleich hohe Kostenschritte führen unten zu einem großen, oben nur zu einem sehr kleinen Outputzuwachs."
      lote={[[[0, 37], [143, 37], [143, 75]], [[0, 75], [143, 75]], [[0, 265], [350, 265], [350, 302]], [[0, 302], [350, 302]]]}
      linien={[{ p: konkav.map(([x, y]) => [y, x]), ton: 'rot', glatt: true, w: 3 }, { p: [[143, 75], [229, 75]], ton: 'orange', w: 5 }, { p: [[350, 302], [359, 302]], ton: 'orange', w: 5 }]}
      pfeile={[{ von: [28, 37], nach: [28, 75], ton: 'grau', beide: true }, { von: [28, 265], nach: [28, 302], ton: 'grau', beide: true }]}
      texte={[{ at: [42, 48], t: '1', fett: true }, { at: [42, 276], t: '1', fett: true }, { at: [186, 98], t: 'viel Output', anker: 'middle', ton: 'orange', fett: true }, { at: [338, 322], t: 'kaum Output', anker: 'end', ton: 'orange', fett: true }]} />
  );
}

export function FaktorBild({ art }) {
  const sub = art === 'sub';
  return (
    <Plot w={300} h={220} xMax={5} yMax={5} xName="Faktor 1" yName="Faktor 2"
      alt={sub ? 'Gleiche Outputmenge bei gleitendem Austausch der Faktoren: konvexe Kurve mit zwei möglichen Kombinationen.' : 'Gleiche Outputmenge bei festem Einsatzverhältnis: rechtwinklige Kurve mit einer sinnvollen Kombination an der Ecke.'}
      linien={sub ? [{ p: [[0.75, 4.4], [1.1, 3], [1.8, 1.85], [3, 1.1], [4.5, 0.74]], ton: 'blau', glatt: true, w: 3 }] : [{ p: [[1.9, 4.4], [1.9, 1.7], [4.5, 1.7]], ton: 'lila', w: 3 }]}
      lote={sub ? [] : [[[0, 0], [1.9, 1.7]]]}
      punkte={sub ? [{ at: [1.1, 3], ton: 'blau' }, { at: [3, 1.1], ton: 'blau' }] : [{ at: [1.9, 1.7], ton: 'lila' }]}
      texte={sub ? [{ at: [1.9, 2.7], t: 'gleicher Output,\nandere Mischung', ton: 'blau' }] : [{ at: [2.1, 2.6], t: 'mehr von nur einem\nFaktor hilft nicht', ton: 'lila' }]} />
  );
}

export function SkalenBild({ art }) {
  const e = { steigend: 1.75, konstant: 1, fallend: 0.5 }[art];
  const ton = { steigend: 'gruen', konstant: 'blau', fallend: 'orange' }[art];
  // Alle Kurven starten im selben Punkt „1“ auf der proportionalen Geraden.
  const y = x => 1.25 * (x / 1.25) ** e;
  const ende = art === 'steigend' ? 2.7 : 3.15;
  return (
    <Plot w={300} h={225} xMax={4.6} yMax={5} xName="alle Faktoren" yName="Output" xt={[[1.25, '1'], [2.5, '2×']]}
      alt={`Outputkurve bei gemeinsamer Verdopplung aller Faktoren, ${art}e Skalenerträge im Vergleich zur proportionalen Geraden.`}
      lote={[[[1.25, 0], [1.25, y(1.25)]], [[2.5, 0], [2.5, y(2.5)]]]}
      linien={[{ p: [[0, 0], [4.2, 4.2]], ton: 'grau', w: 1.4, strich: true }, { p: Array.from({ length: 31 }, (_, i) => [(i / 30) * ende, y((i / 30) * ende)]), ton, w: 3 }]}
      punkte={[...(art === 'konstant' ? [] : [{ at: [2.5, 2.5], ton: 'grau', leer: true }]), { at: [1.25, y(1.25)], ton }, { at: [2.5, y(2.5)], ton }]} />
  );
}

/* ---------- Kosten ---------- */

export function GrenzkostenPaar() {
  return (
    <>
      <Plot xMax={11.6} yMax={9} xName="Output" yName="Kosten" titel="Verhalten der Kosten bei einer zusätzlichen Einheit Output"
        xt={[[8, '8'], [9, '9']]} yt={[[3, '3'], [5, '5']]}
        alt="Die Kostenkurve steigt zwischen Output 8 und 9 von 3 auf 5. Der markierte Kostenzuwachs beträgt 2."
        lote={[[[0, 3], [8, 3], [8, 0]], [[0, 5], [9, 5]], [[9, 3], [9, 0]]]}
        linien={[{ p: [[0, 0], [2.5, 0.55], [5, 1.35], [6.8, 2.2], [8, 3], [9, 5], [9.9, 8.4]], ton: 'rot', glatt: true, w: 3 }, { p: [[8, 3], [9, 3]], ton: 'orange', w: 2.5 }, { p: [[9, 3], [9, 5]], ton: 'orange', w: 5 }]}
        texte={[{ at: [8.5, 2.35], t: '1', anker: 'middle', fett: true }, { at: [9.2, 3.8], t: 'Zuwachs 2', ton: 'orange', fett: true }]} />
      <Plot xMax={17.5} yMax={9} xName="Output" yName="Grenzkosten" titel="Verhalten der Zusatzkosten bei einer zusätzlichen Einheit Output"
        xt={[[8, '8'], [9, '9']]} yt={[[2, '2'], [3, ''], [4, ''], [5, '']]}
        alt="Die Grenzkostengerade hat bei Output 9 den Wert 2, also genau den im Kostendiagramm markierten Zuwachs."
        lote={[[[0, 2], [9, 2]]]}
        linien={[{ p: [[0, 0], [16.2, 3.6]], ton: 'rot', w: 3 }, { p: [[9, 0], [9, 2]], ton: 'orange', w: 5 }]}
        punkte={[{ at: [9, 2], ton: 'orange', t: 'dieselbe 2', dx: -4, dy: -14, anker: 'end' }]}
        texte={[{ at: [15.8, 4.2], t: 'GK', ton: 'rot', mathe: true, gr: 16, anker: 'end' }]} />
    </>
  );
}

const kv = [[0, 0], [98, 15], [178, 52], [250, 104], [298, 175], [350, 270], [418, 445], [475, 607]];

export function GesamtkostenBild() {
  return (
    <Plot w={460} h={400} xMax={590} yMax={650} xName="Output" yName="Kosten" yt={[[100, 'FK']]}
      titel="Gesamtkosten: variable Kosten um den Fixkostenblock angehoben"
      alt="Variable Kosten steigen konvex vom Ursprung. Die Gesamtkosten verlaufen um den konstanten Fixkostenbetrag darüber. Ein Schritt um eine Outputeinheit markiert die Grenzkosten."
      flaechen={[{ p: [[0, 0], [0, 100], [560, 100], [560, 0]], ton: 'grau', art: 'schraffur' }]}
      linien={[
        { p: [[0, 100], [560, 100]], ton: 'grau', w: 3 }, { p: kv, ton: 'rot', w: 3, glatt: true },
        { p: [[0, 100], [98, 115], [178, 152], [250, 204], [298, 275], [350, 370], [437, 607]], ton: 'blau', w: 3, glatt: true },
        { p: [[350, 270], [418, 270]], ton: 'orange', w: 2.5 },
      ]}
      pfeile={[{ von: [418, 270], nach: [418, 440], ton: 'orange', beide: true, w: 2.5 }]}
      texte={[
        { at: [385, 240], t: '1', anker: 'middle', fett: true }, { at: [432, 340], t: 'Grenzkosten', ton: 'orange', fett: true },
        { at: [410, 575], t: 'Gesamtkosten', ton: 'blau', fett: true, anker: 'end' }, { at: [484, 560], t: 'Variable\nKosten', ton: 'rot', fett: true },
        { at: [545, 118], t: 'Fixe Kosten', ton: 'grau', fett: true, anker: 'end' }, { at: [290, 45], t: 'fallen auch bei Output 0 an', ton: 'grau', anker: 'middle' },
      ]}
      notiz="Folie 34 · Nachbau, Verläufe aus der Folie abgenommen, keine Zahlenskala." />
  );
}

export function DurchschnittskostenBild() {
  return (
    <Plot w={460} h={400} xMax={640} yMax={650} xName="Output" yName="Kosten" xt={[[288, 'Minimalkostenmenge']]}
      titel="Durchschnittskosten: Tiefpunkt der ATC"
      alt="MC und AVC steigen, AFC fällt, ATC ist U-förmig. MC schneidet ATC im Tiefpunkt; eine senkrechte Linie markiert dort die Minimalkostenmenge."
      lote={[[[288, 0], [288, 300]]]}
      linien={[
        { p: [[33, 600], [60, 420], [95, 300], [140, 210], [210, 134], [285, 95], [370, 73], [460, 58], [567, 48]], ton: 'grau', glatt: true },
        { p: [[0, 0], [563, 124]], ton: 'orange' }, { p: [[0, 0], [550, 340]], ton: 'rot', w: 3 },
        { p: [[105, 600], [125, 450], [150, 340], [190, 246], [235, 196], [288, 178], [340, 182], [400, 194], [480, 215], [553, 241]], ton: 'blau', glatt: true, w: 3 },
      ]}
      punkte={[{ at: [288, 178], ton: 'blau' }]}
      texte={[{ at: [560, 345], t: 'MC', ton: 'rot', fett: true }, { at: [562, 245], t: 'ATC', ton: 'blau', fett: true }, { at: [572, 125], t: 'AVC', ton: 'orange', fett: true }, { at: [574, 38], t: 'AFC', ton: 'grau', fett: true }]}
      notiz="Folie 35 · Nachbau, Verläufe aus der Folie abgenommen, keine Zahlenskala. Die Vorlage ist schematisch: Rechnerisch gilt ATC = AVC + AFC, die gezeichneten Höhen addieren sich aber nicht genau dazu." />
  );
}

export function GewinnBild() {
  const K = x => 0.5 + x * x / 12;
  const s = Array.from({ length: 23 }, (_, i) => i / 2);
  return (
    <Plot h={330} xMax={12.5} yMax={11.5} yName="Erlös, Kosten" xt={[[6, 'x*']]}
      alt="Erlösgerade und konvexe Kostenkurve. Der senkrechte Abstand, der Gewinn, ist dort am größten, wo die Kostenkurve dieselbe Steigung wie die Erlösgerade hat."
      flaechen={[{ p: [...s.slice(1).map(x => [x, x]), ...s.slice(1).reverse().map(x => [x, K(x)])], ton: 'gruen', art: 'schraffur' }]}
      lote={[[[6, 3.5], [6, 0]]]}
      linien={[{ p: [[0, 0], [11, 11]], ton: 'blau', w: 3 }, { p: s.map(x => [x, K(x)]), ton: 'rot', w: 3 }, { p: [[3.4, 0.9], [9, 6.5]], ton: 'grau', w: 1.6, strich: true }]}
      pfeile={[{ von: [6, 3.6], nach: [6, 5.9], ton: 'gruen', beide: true, w: 2.4 }]}
      texte={[{ at: [6.25, 4.85], t: 'π', mathe: true, ton: 'gruen', gr: 18 }, { at: [7.6, 9.2], t: 'Erlös p · x', ton: 'blau', fett: true, anker: 'end' }, { at: [10.2, 7.2], t: 'Kosten K(x)', ton: 'rot', fett: true }, { at: [7.4, 3.4], t: 'gleiche Steigung:\nGrenzerlös = Grenzkosten', ton: 'grau' }]}
      notiz="Eigene Skizze mit gegebenem Preis und steigenden Grenzkosten; Größen ohne Quellwerte." />
  );
}

/* ---------- Nachfrage ---------- */

export function RichtungsBild() {
  return (
    <Plot w={500} h={320} xMax={11.5} yMax={6}
      alt="Dieselbe fallende Gerade wird in zwei Richtungen gelesen: von einem Preis waagrecht zur Kurve und hinunter zur Menge, oder von einer Menge senkrecht zur Kurve und waagrecht zum Preis."
      linien={[{ p: [[0, 5], [10, 0]], ton: 'ink', w: 3 }]}
      pfeile={[{ von: [0, 3.6], nach: [2.75, 3.6], ton: 'blau', w: 2.4 }, { von: [2.8, 3.6], nach: [2.8, 0.1], ton: 'blau', w: 2.4 }, { von: [7, 0], nach: [7, 1.42], ton: 'lila', w: 2.4 }, { von: [7, 1.5], nach: [0.1, 1.5], ton: 'lila', w: 2.4 }]}
      texte={[{ at: [0.25, 3.2], t: 'Preis\ngegeben', ton: 'blau', fett: true }, { at: [2.95, 0.35], t: 'Menge x(p)', ton: 'blau', fett: true }, { at: [6.85, 0.75], t: 'Menge\ngegeben', ton: 'lila', fett: true, anker: 'end' }, { at: [0.25, 1.1], t: 'erzielbarer\nPreis p(x)', ton: 'lila', fett: true }]}
      notiz="Eigene Skizze zu Folie 40." />
  );
}

export function AnatomieBild() {
  return (
    <Plot w={520} h={360} rand={[28, 20, 40, 40]} xMax={11.5} yMax={5.8} yt={[[5, 'a']]}
      alt="Preis-Absatz-Funktion p = 5 − x/2 mit Reservationspreis a auf der Preisachse, Sättigungsmenge auf der Mengenachse und Steigungsdreieck: eine Mengeneinheit mehr senkt den Preis um eine halbe Einheit."
      linien={[{ p: [[0, 5], [10, 0]], ton: 'blau', w: 3.2 }, { p: [[2, 4], [2, 3.5], [3, 3.5]], ton: 'orange', w: 2.4 }]}
      punkte={[{ at: [0, 5], ton: 'blau', t: 'Reservationspreis', dx: 12, dy: -4 }, { at: [10, 0], ton: 'teal', t: 'Sättigungsmenge', dx: 4, dy: -14, anker: 'end' }]}
      texte={[{ at: [1.85, 3.62], t: 'Δp = −½', ton: 'orange', anker: 'end', mathe: true, gr: 15 }, { at: [2.5, 3.1], t: 'Δx = 1', ton: 'orange', anker: 'middle', mathe: true, gr: 15 }, { at: [5.3, 2.75], t: 'p = 5 − ½x', ton: 'blau', mathe: true, gr: 18 }]}
      notiz="Rekonstruiert aus der gedruckten Gleichung p = 5 − x/2 auf Folie 41; die beiden Stützpunkte sind algebraisch abgeleitet, keine zusätzlich erhobenen Marktdaten. Das Steigungsdreieck ist passend zur Annotation Δx = 1 neu gezeichnet; auf der Folie ist es breiter. Seine Lage ist keine zusätzliche Marktmessung. Die Quelle beschriftet die Ordinate mit a und zeigt keine numerische Tickskala." />
  );
}

export function VerschiebungBild({ art }) {
  const b = art === 'b';
  return (
    <Plot xMax={13} yMax={6} yt={[[5, 'a']]}
      titel={b ? 'b sinkt: Drehung der PAF · Folie 42' : 'a sinkt: Parallelverschiebung der PAF · Folie 43'}
      alt={b ? 'Ausgangs-PAF p = 5 − x/2 und eine gestrichelte, flachere PAF mit demselben Ordinatenabschnitt a, die die Mengenachse weiter rechts schneidet.' : 'Ausgangs-PAF p = 5 − x/2 und eine parallel nach links unten verschobene, gestrichelte PAF mit kleinerem Ordinatenabschnitt.'}
      flaechen={[{ p: b ? [[0, 5], [10, 0], [11.6, 0]] : [[0, 5], [10, 0], [7.2, 0], [0, 3.6]], ton: b ? 'gruen' : 'orange', art: 'schraffur' }]}
      linien={[{ p: [[0, 5], [10, 0]], ton: 'blau', w: 3 }, { p: b ? [[0, 5], [11.6, 0]] : [[0, 3.6], [7.2, 0]], ton: b ? 'gruen' : 'orange', w: 3, strich: true }]}
      pfeile={b ? [{ von: [9.4, 0.42], nach: [10.5, 0.42], ton: 'gruen', w: 2 }] : [{ von: [3.6, 3.17], nach: [0.92, 3.17], ton: 'orange', w: 2 }]}
      texte={[{ at: [0.4, 1.35], t: 'p = a − bx', mathe: true, gr: 15 }, { at: [0.4, 0.55], t: 'p = 5 − ½x', mathe: true, gr: 15 }, b ? { at: [9.2, 1.45], t: 'b ↓', ton: 'gruen', fett: true, gr: 16 } : { at: [1.4, 2.35], t: 'a ↓', ton: 'orange', fett: true, gr: 16, anker: 'end' }, { at: [5.4, 2.6], t: 'PAF', ton: 'blau', fett: true }]}
      notiz={b ? 'Folie 42 · nachgebaut. Ausgangskurve aus der gedruckten Gleichung p = 5 − x/2; für die gestrichelte Kurve nennt die Quelle nur b < 1/2, ihr Achsenschnitt ist aus der Folienzeichnung übernommen (≈ 11,6).' : 'Folie 43 · nachgebaut. Ausgangskurve aus p = 5 − x/2; die verschobene Kurve ist parallel (gleiches b), ihr Ordinatenabschnitt (≈ 3,6) ist aus der Folienzeichnung übernommen – die Quelle nennt keinen Zahlenwert.'} />
  );
}

export function KonkurrenzBild() {
  return (
    <Plot w={440} h={360} xMax={11.4} yMax={11.4} yName="p, GK" yt={[[10, 'a'], [3, 'p*']]} xt={[[7, 'x*']]}
      alt="Fallende Preis-Absatz-Funktion und waagrechte Grenzkosten. Auf Höhe der Grenzkosten liegt p Stern, ihr Schnittpunkt mit der Preis-Absatz-Funktion liefert x Stern."
      lote={[[[7, 3], [7, 0]]]}
      linien={[{ p: [[0, 10], [10, 0]], ton: 'blau', w: 3 }, { p: [[0, 3], [10.6, 3]], ton: 'rot', w: 3 }]}
      punkte={[{ at: [7, 3], ton: 'ink', t: '(1.5)', dx: 8, dy: -10 }]}
      texte={[{ at: [3.2, 7.5], t: '(1.1)  p = a − bx', ton: 'blau', fett: true }, { at: [0.35, 3.35], t: '(1.4)  p* = GK', ton: 'rot', fett: true }, { at: [3.5, 1.4], t: '(1.6) Preis und GK fallen\nzusammen: kein Abstand', ton: 'grau', anker: 'middle' }]}
      notiz="Eigene Skizze zur Gleichungsfolge der Folie 47 mit konstanten Grenzkosten; Nummern wie in der Herleitung." />
  );
}
