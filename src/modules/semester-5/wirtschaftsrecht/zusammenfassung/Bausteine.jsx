// Folienbeleg, Stationskopf und Normschema für Wirtschaftsrecht.
import { useCopyMode } from '@/components/learning/notebook/notebookMode.js';
import { SourceLink } from '@/components/learning/visuals/SourceNote.jsx';
import '@/components/learning/notebook/zusammenfassung.css';
import { references } from '../shared/quellen.js';
import './normschema.css';

const kurz = kennung => `F.\u00a0${kennung}`;

// Beleg am Stoff, z. B. „F. 6.23“ = Vorlesung 6, Folie 23. Bleibt auch im Abschreibmodus stehen.
export function Seite({ p }) {
  const copyMode = useCopyMode();
  return p.map(kennung => copyMode
    ? <span key={kennung} className="zf-seite">{kurz(kennung)}</span>
    : <SourceLink key={kennung} href={references[kennung].href} title={references[kennung].title} label={kurz(kennung)} />);
}

// Zusammenhängender Skriptbereich in Originalreihenfolge. Die Stationsnummer ist die des Skripts.
export function Station({ von, bis, children }) {
  const a = references[von];
  const b = references[bis];
  const nummern = Object.values(references)
    .filter(r => r.station && r.vorlesung === a.vorlesung && r.folie >= a.folie && r.folie <= b.folie)
    .map(r => r.station);
  return (
    <div className="zf-station">
      <p className="zf-marke">
        <b>Vorlesung {a.vorlesung}, {von === bis ? `Folie ${a.folie}` : `Folien ${a.folie}–${b.folie}`}</b>
        {nummern.length ? <span>{nummern.length > 1 ? `Stationen ${nummern[0]}–${nummern.at(-1)}` : `Station ${nummern[0]}`} im Skript</span> : null}
      </p>
      {children}
    </div>
  );
}

// Normschema: Paragraf, Voraussetzungen in Prüfreihenfolge, Rechtsfolge.
// wenn = Liste. Glieder gelten zusammen („+“), { oder: [a, b] } steht für Alternativen.
export function Norm({ p, beleg, wenn, dann }) {
  return (
    <div className="zf-norm" role="group" aria-label={typeof p === 'string' ? p : undefined}>
      <p className="zf-norm-kopf"><b>{p}</b> {beleg}</p>
      <ul className="zf-norm-wenn">
        {wenn.map((glied, i) => (
          <li key={i}>
            {i ? <i><span aria-hidden="true">+</span><span className="sr-only">und </span></i> : null}
            <span>{glied?.oder ? glied.oder.map((g, k) => <span key={k}>{k ? <em> oder </em> : null}{g}</span>) : glied}</span>
          </li>
        ))}
      </ul>
      <p className="zf-norm-dann"><i aria-hidden="true">→</i><span className="sr-only">Rechtsfolge: </span><span>{dann}</span></p>
    </div>
  );
}
