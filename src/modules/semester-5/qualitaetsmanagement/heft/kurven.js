// Kurvenpfade für die Heftfiguren.
const gauss = (x, mu, s) => Math.exp(-0.5 * ((x - mu) / s) ** 2);

// Pfad durch eine Funktion y = f(x) in Zeichenkoordinaten.
export function kurve(f, x0, x1, schritte = 60) {
  let d = '';
  for (let i = 0; i <= schritte; i++) {
    const x = x0 + (i / schritte) * (x1 - x0);
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${f(x).toFixed(1)} `;
  }
  return d;
}

export const glocke = (x0, x1, basis, hoehe, mu, s) => kurve(x => basis - hoehe * gauss(x, mu, s), x0, x1);

// Liegende Glocke: y läuft von y0 bis y1, Ausschlag nach rechts ab x = basis.
export function liegendeGlocke(y0, y1, basis, hoehe, mu, s, schritte = 60) {
  let d = '';
  for (let i = 0; i <= schritte; i++) {
    const y = y0 + (i / schritte) * (y1 - y0);
    d += `${i ? 'L' : 'M'}${(basis + hoehe * gauss(y, mu, s)).toFixed(1)} ${y.toFixed(1)} `;
  }
  return d;
}

// Glocke mit verschiedener Breite links und rechts vom Gipfel.
export const schiefeGlocke = (x, hoehe, mu, links, rechts) => hoehe * gauss(x, mu, x < mu ? links : rechts);

export const komma = v => String(v).replace('.', ',');
