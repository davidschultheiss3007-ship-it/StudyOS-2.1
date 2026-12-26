// Zeichenhilfen für Preis-Mengen- und Reaktionsdiagramme. Koordinaten sind Modellwerte, keine Pixel:
// Wer a = 100, b = 0,5 und GK = 20 einsetzt, bekommt die Schnittpunkte aus dem Rechenbeispiel.
import { Fig, T } from '@/components/learning/notebook/Zeichnen.jsx';

const RAND = { links: 46, rechts: 110, oben: 32, unten: 40 };

// Ein Koordinatenfeld in einer Fig. (ox, oy) ist der Ursprung, b × h die Fläche in Zeicheneinheiten,
// xm und ym sind die größten Modellwerte. children erhält { X, Y, pfeil }.
export function Feld({ pfeil, ox, oy, b, h, xm, ym, x = 'x', y = 'p', children }) {
  const X = v => ox + (v / xm) * b;
  const Y = v => oy - (v / ym) * h;
  return (
    <g>
      {children({ X, Y, pfeil })}
      <path d={`M${ox} ${oy} H${ox + b + 14}`} className="ax" markerEnd={pfeil('ink')} />
      <path d={`M${ox} ${oy} V${oy - h - 12}`} className="ax" markerEnd={pfeil('ink')} />
      <T x={ox + b + 20} y={oy + 4} c="t-b" t={x} />
      <T x={ox - 6} y={oy - h - 17} a={y.length > 2 ? 'start' : 'end'} c="t-b" t={y} />
    </g>
  );
}

// Einzelnes Diagramm mit Standardrand.
export function Achsen({ label, title, note, w = 460, h = 290, max = 560, ...feld }) {
  return (
    <Fig label={label} title={title} note={note} w={w} h={h} max={max}>
      {pfeil => <Feld {...feld} pfeil={pfeil} ox={RAND.links} oy={h - RAND.unten} b={w - RAND.links - RAND.rechts} h={h - RAND.oben - RAND.unten} />}
    </Fig>
  );
}

// Kurve durch y = f(x) zwischen zwei Modellwerten, Beschriftung am rechten Ende.
export function Kurve({ s, f, von, bis, c = 'ln-blau dick', t, tc = 't-b', dx = 6, dy = 4 }) {
  const punkte = Array.from({ length: 61 }, (_, i) => von + (i / 60) * (bis - von));
  return (
    <g>
      <path d={punkte.map((v, i) => `${i ? 'L' : 'M'}${s.X(v).toFixed(1)} ${s.Y(f(v)).toFixed(1)}`).join(' ')} className={c} />
      {t ? <T x={s.X(bis) + dx} y={s.Y(f(bis)) + dy} c={tc} t={t} /> : null}
    </g>
  );
}

// Gerade von Punkt zu Punkt, Beschriftung am Endpunkt.
export function Linie({ s, von, bis, c = 'ln-blau dick', t, tc = 't-b', dx = 6, dy = 4 }) {
  return (
    <g>
      <path d={`M${s.X(von[0])} ${s.Y(von[1])} L${s.X(bis[0])} ${s.Y(bis[1])}`} className={c} />
      {t ? <T x={s.X(bis[0]) + dx} y={s.Y(bis[1]) + dy} c={tc} t={t} /> : null}
    </g>
  );
}

// Gestrichelte Hilfslinien von einem Punkt zu den Achsen, mit Achsenbeschriftung.
export function Lot({ s, p: [x, y], tx, ty }) {
  return (
    <g>
      {tx ? <path d={`M${s.X(x)} ${s.Y(y)} V${s.Y(0)}`} className="ln-hell strich" /> : null}
      {ty ? <path d={`M${s.X(x)} ${s.Y(y)} H${s.X(0)}`} className="ln-hell strich" /> : null}
      {tx ? <T x={s.X(x)} y={s.Y(0) + 17} a="middle" c="t-b" t={tx} /> : null}
      {ty ? <T x={s.X(0) - 6} y={s.Y(y) + 4} a="end" c="t-b" t={ty} /> : null}
    </g>
  );
}

// Fläche mit Beschriftung im Schwerpunkt der Ecken oder an der Stelle tp.
export function Flaeche({ s, ecken, c, t, tp }) {
  const mitte = i => tp?.[i] ?? ecken.reduce((n, e) => n + e[i], 0) / ecken.length;
  return (
    <g>
      <polygon points={ecken.map(([x, y]) => `${s.X(x)},${s.Y(y)}`).join(' ')} className={c} />
      {t ? <T x={s.X(mitte(0))} y={s.Y(mitte(1)) + 4} a="middle" c="t-b" t={t} /> : null}
    </g>
  );
}

export function Punkt({ s, p: [x, y], t, dx = 7, dy = -7 }) {
  return (
    <g>
      <circle cx={s.X(x)} cy={s.Y(y)} r="4" className="fill-ink" />
      {t ? <T x={s.X(x) + dx} y={s.Y(y) + dy} c="t-b" t={t} /> : null}
    </g>
  );
}
