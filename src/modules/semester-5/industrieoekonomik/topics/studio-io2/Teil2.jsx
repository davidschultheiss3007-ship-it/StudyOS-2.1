import { Plot } from './Kit.jsx';

/* Folie 48: Gewinn und Verlust, Verläufe aus den Folienabbildungen abgenommen. */
export function UeberlebenBild({ fall }) {
  const g = fall === 'gewinn';
  const [y, p, k] = g ? [316, 198, 150] : [233, 176, 212];
  return (
    <Plot w={440} h={350} xMax={470} yMax={450} xName="y" yName="" xt={[[y, 'y*']]} yt={[[p, 'p']]}
      titel={g ? 'Preis über ATC: Gewinn' : 'Preis unter ATC: Verlust'}
      alt={g ? 'Gewinnfall: MC steigt, ATC ist U-förmig. Bei y* gilt MC gleich Preis p. ATC liegt dort unter p; die grüne Fläche zeigt den Gewinn über den grauen Kosten.' : 'Verlustfall: MC schneidet die Preislinie p bei y*. Die ATC-Kurve liegt dort oberhalb des Preises. Blau markiert ist der Umsatz, rot der Verlust zwischen Preis und Durchschnittskosten.'}
      flaechen={g
        ? [{ p: [[0, 0], [0, k], [y, k], [y, 0]], ton: 'grau', art: 'voll' }, { p: [[0, k], [0, p], [y, p], [y, k]], ton: 'gruen', art: 'schraffur' }]
        : [{ p: [[0, 0], [0, p], [y, p], [y, 0]], ton: 'blau', art: 'voll' }, { p: [[0, p], [0, k], [y, k], [y, p]], ton: 'rot', art: 'schraffur' }]}
      linien={[
        { p: [[0, p], [g ? 420 : 405, p]], ton: 'lila', strich: true },
        { p: g ? [[82, 443], [95, 350], [120, 250], [140, 200], [165, 162], [195, 143], [237, 136], [280, 141], [316, 150], [370, 168], [427, 187]] : [[34, 413], [70, 345], [110, 282], [150, 240], [190, 223], [233, 212], [275, 209], [320, 215], [370, 232], [421, 259]], ton: 'blau', w: 3, glatt: true },
        { p: g ? [[0, 0], [423, 263]] : [[0, 0], [377, 282]], ton: 'rot', w: 3 },
      ]}
      punkte={[{ at: [y, p], ton: 'ink', t: '1', dx: -5, dy: -12 }, { at: [y, k], ton: 'blau', t: '2', dx: 10, dy: g ? 17 : -9 }]}
      texte={[
        { at: g ? [428, 275] : [382, 292], t: 'MC', ton: 'rot', fett: true }, { at: g ? [434, 180] : [428, 262], t: 'ATC', ton: 'blau', fett: true },
        { at: [y / 2, g ? 60 : 75], t: g ? 'Kosten' : 'Umsatz', anker: 'middle', fett: true },
        { at: [y / 2, g ? 166 : 186], t: g ? 'Gewinn' : 'Verlust', anker: 'middle', fett: true, ton: g ? 'gruen' : 'rot' },
      ]} />
  );
}

export function AngebotBild() {
  const x = [33.774, 62.715, 99.575, 145.145];
  const p = [45.488, 53.138, 63.258, 74.848];
  return (
    <Plot w={520} h={390} xMax={208} yMax={100} yName="p, GK"
      xt={x.map((v, i) => [v, `x_${i + 1}`])} yt={p.map((v, i) => [v, `p_${i + 1}`])}
      alt="Steigende Grenzkostenlinie. Vier Preise p₁ bis p₄ werden waagrecht zur Grenzkostenlinie und von dort senkrecht zu den Mengen x₁ bis x₄ projiziert."
      linien={[{ p: [[0, 36.255], [178.135, 83.538]], ton: 'rot', w: 3.2 }]}
      pfeile={x.flatMap((v, i) => [{ von: [0, p[i]], nach: [v, p[i]], ton: 'blau', w: 1.3 }, { von: [v, p[i]], nach: [v, 0.6], ton: 'blau', w: 1.3 }])}
      texte={[{ at: [181, 86], t: 'GK', ton: 'rot', mathe: true, gr: 18 }]}
      notiz="Symbolische Geometrie aus den PDF-Vektorkoordinaten von Folie 50 rekonstruiert; keine numerischen Preis-/Mengenwerte. GK-Linie und vier p-/x-Projektionen wie in der Quelle." />
  );
}

/* Folien 51 und 53: identische Nachfrage und identisches x*, nur der GK-Verlauf wechselt. */
export function GesamtmodellBild({ art }) {
  const st = art === 'steigend';
  const p = st ? 197.8 : 199;
  return (
    <Plot w={440} h={370} xMax={640} yMax={540} yName="p, GK" yt={[[472, 'a'], [p, 'p*']]} xt={[[337, 'x*']]}
      titel={st ? 'Gesamtmodell mit steigenden GK · Folie 51' : 'Gesamtmodell mit konstanten GK · Folie 53'}
      alt={`Fallende Nachfrage mit Achsenabschnitt a und Steigung minus b sowie ${st ? 'steigende' : 'waagrechte'} Grenzkosten. Der Schnittpunkt bestimmt p* und x*; der Schnitt der Nachfrage mit der Mengenachse ist die finale Marktgröße.`}
      lote={[[[0, p], [337, p], [337, 0]]]}
      linien={[{ p: [[0, 472], [580, 0]], ton: 'blau', w: 3 }, { p: st ? [[0, 108], [535, 250]] : [[0, 199], [530, 199]], ton: 'rot', w: 3 }]}
      punkte={[{ at: [337, p], ton: 'ink' }, { at: [580, 0], ton: 'blau' }, ...(st ? [{ at: [0, 108], ton: 'grau', leer: true, t: 'hier steht p* auf der Folie', dx: 12, dy: 12 }] : [])]}
      pfeile={[{ von: [592, 118], nach: [582, 14], ton: 'grau' }]}
      texte={[
        { at: [175, 360], t: 'Steigung −b', ton: 'blau', fett: true }, { at: st ? [545, 252] : [540, 206], t: 'GK', ton: 'rot', mathe: true, gr: 17 },
        { at: [330, 26], t: 'gewinnmaximale Menge', anker: 'end' }, { at: [636, 132], t: 'Finale Marktgröße', anker: 'end' },
      ]} />
  );
}

export function KostenverlaufBild({ art }) {
  const st = art === 'steigend';
  return (
    <Plot w={440} h={270} xMax={640} yMax={330} xName="Output" yName="Kosten, Grenzkosten"
      titel={st ? 'Annäherung an die Kapazitätsgrenze · Folie 52' : 'Ohne Annäherung an die Kapazitätsgrenze · Folie 52'}
      alt={st ? 'Variable Kosten steigen zunehmend steil; auch die Grenzkosten steigen mit dem Output.' : 'Variable Kosten sind eine steigende Gerade, Grenzkosten eine waagrechte Linie.'}
      linien={[
        { p: st ? [[0, 0], [80, 6], [160, 18], [230, 42], [295, 76], [350, 125], [420, 208], [475, 281]] : [[0, 0], [412, 280]], ton: 'orange', w: 3, glatt: st },
        { p: st ? [[0, 0], [589, 150]] : [[0, 93], [552, 93]], ton: 'rot', w: 3 },
        { p: st ? [[350, 125], [420, 125]] : [[265, 180], [388, 180]], ton: 'ink', w: 1.8 },
      ]}
      pfeile={[{ von: st ? [420, 125] : [388, 180], nach: st ? [420, 205] : [388, 261], beide: true, ton: 'ink', w: 1.8 }]}
      texte={[
        { at: st ? [488, 285] : [425, 285], t: 'Variable Kosten', ton: 'orange', fett: true },
        { at: st ? [432, 158] : [400, 212], t: st ? 'Zuwachs' : 'Zuwachs = GK', ton: 'grau' },
        { at: [600, st ? 105 : 62], t: 'Grenzkosten', ton: 'rot', fett: true, anker: 'end' },
      ]} />
  );
}

export function RechenBild() {
  return (
    <Plot w={500} h={400} xMax={222} yMax={112} yt={[[100, '100'], [80, '80'], [20, '20']]} xt={[[120, '120'], [160, '160'], [200, '200']]}
      alt="Preis-Absatz-Funktion 100 minus 0,5x und Grenzkosten 20 schneiden sich bei Menge 160 und Preis 20. Mit Reservationspreis 80 liegt der Schnitt bei Menge 120."
      lote={[[[160, 20], [160, 0]], [[120, 20], [120, 0]]]}
      linien={[{ p: [[0, 100], [200, 0]], ton: 'blau', w: 3 }, { p: [[0, 80], [160, 0]], ton: 'orange', w: 2.6, strich: true }, { p: [[0, 20], [210, 20]], ton: 'rot', w: 3 }]}
      pfeile={[{ von: [156, 11], nach: [125, 11], ton: 'orange', w: 2 }]}
      punkte={[{ at: [160, 20], ton: 'blau', t: 'a) x* = 160, b) p* = 20', dx: 0, dy: -30, anker: 'middle' }, { at: [120, 20], ton: 'orange', t: 'd) 120', dx: -8, dy: 22, anker: 'end' }]}
      texte={[{ at: [62, 76], t: 'p = 100 − 0,5x', ton: 'blau', mathe: true, gr: 17 }, { at: [12, 58], t: 'p = 80 − 0,5x', ton: 'orange', mathe: true, gr: 15 }, { at: [10, 24], t: 'GK = 20', ton: 'rot', mathe: true, gr: 16 }]}
      notiz="Eigene Grafik, maßstäblich aus den Zahlen der Folien 54–55. Der Schnitt bei 200 ist die Menge bei p = 0." />
  );
}

export function KonsumentenBild() {
  return (
    <Plot w={540} h={420} xMax={650} yMax={540} yName="p, GK" yt={[[472, 'a'], [199, 'p*']]} xt={[[150, 'x'], [337, 'x*']]}
      alt="Konsumentenrente: Zwischen fallender Nachfrage mit Reservationspreis a und waagrechtem Preis p* beziehungsweise GK liegt bis zur optimalen Menge eine grün schraffierte Dreiecksfläche. An einer Beispielmenge x ist der maximale Preis in gezahlten Preis und Rente zerlegt."
      flaechen={[{ p: [[0, 199], [0, 472], [335.5, 199]], ton: 'gruen', art: 'schraffur' }]}
      lote={[[[337, 199], [337, 0]]]}
      linien={[{ p: [[0, 472], [580, 0]], ton: 'blau', w: 3 }, { p: [[0, 199], [560, 199]], ton: 'rot', w: 3 }]}
      pfeile={[{ von: [150, 4], nach: [150, 195], ton: 'ink', beide: true, w: 2 }, { von: [150, 204], nach: [150, 346], ton: 'gruen', beide: true, w: 2.6 }, { von: [605, 100], nach: [584, 10], ton: 'grau' }]}
      texte={[
        { at: [160, 105], t: 'muss man zahlen' }, { at: [160, 262], t: 'Rente', ton: 'gruen', fett: true },
        { at: [165, 358], t: 'wäre man maximal bereit zu zahlen', ton: 'blau', fett: true },        { at: [330, 26], t: 'gewinnmaximale Menge', anker: 'end' }, { at: [645, 115], t: 'Finale Marktgröße', anker: 'end' },
        { at: [500, 82], t: 'Steigung −b', ton: 'blau', anker: 'end' }, { at: [540, 212], t: 'GK', ton: 'rot', mathe: true, gr: 17 },
      ]}
      notiz="Folie 61 · Nachbau, Geometrie aus der Folie abgenommen, symbolische Achsen. Die Zerlegung an der Beispielmenge x ist ergänzt." />
  );
}

export function KorrekturBild({ art }) {
  const m = art === 'monopol';
  return (
    <Plot w={420} h={320} xMax={9} yMax={9.6} xt={[[4, 'x'], [5, 'x+1']]} yt={m ? [[6, 'p_1'], [5, 'p_2']] : [[6, 'p']]}
      titel={m ? 'Monopol: mehr Absatz senkt den Preis' : 'Vollkommene Konkurrenz: Preis bleibt'}
      alt={m ? 'Eine zusätzliche Einheit bringt Erlös in Höhe des neuen Preises, zugleich sinkt der Preis für alle bisherigen Einheiten.' : 'Eine zusätzliche Einheit bringt Erlös genau in Höhe des unveränderten Preises.'}
      flaechen={m
        ? [{ p: [[4, 0], [4, 5], [5, 5], [5, 0]], ton: 'gruen', art: 'voll' }, { p: [[0, 5], [0, 6], [4, 6], [4, 5]], ton: 'rot', art: 'schraffur' }]
        : [{ p: [[4, 0], [4, 6], [5, 6], [5, 0]], ton: 'gruen', art: 'voll' }]}
      lote={m ? [[[4, 5], [4, 0]]] : []}
      linien={[{ p: m ? [[0.8, 9.2], [8.6, 1.4]] : [[0, 6], [8.6, 6]], ton: 'blau', w: 3 }]}
      punkte={m ? [{ at: [4, 6], ton: 'blau' }, { at: [5, 5], ton: 'blau' }] : [{ at: [5, 6], ton: 'blau' }]}
      texte={[
        { at: [5.2, 2.2], t: 'zusätzliche Menge', ton: 'gruen', fett: true },
        ...(m ? [{ at: [0.2, 4.35], t: 'Preiswirkung auf alle\nbisherigen Einheiten', ton: 'rot', fett: true }, { at: [5.2, 6.3], t: 'gesamte Nachfrage', ton: 'blau', fett: true }] : [{ at: [0.3, 6.35], t: 'gesetzter Marktpreis', ton: 'blau', fett: true }]),
      ]} />
  );
}
