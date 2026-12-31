// Folienbeleg und Stationskopf für Corporate Financial Management.
import { useEffect, useRef, useState } from 'react';
import { useCopyMode } from '@/components/learning/notebook/notebookMode.js';
import { Formula as Formelkarte } from '@/components/learning/visuals/Formula.jsx';
import { SourceLink } from '@/components/learning/visuals/SourceNote.jsx';
import '@/components/learning/notebook/zusammenfassung.css';
import { references } from '../shared/quellen.js';

const kurz = kennung => `F.\u00a0${kennung}`;

// Beleg am Stoff, z. B. „F. 8.12“ = PDF 8, Folie 12. Bleibt auch im Abschreibmodus stehen.
export function Seite({ p }) {
  const copyMode = useCopyMode();
  return p.map(kennung => copyMode
    ? <span key={kennung} className="zf-seite">{kurz(kennung)}</span>
    : <SourceLink key={kennung} href={references[kennung].href} title={references[kennung].title} label={kurz(kennung)} />);
}

// Formelkarte mit Wischhinweis, sobald die Formel tatsächlich breiter ist als die Karte.
export function Formula(props) {
  const karte = useRef(null);
  const [breit, setBreit] = useState(false);
  useEffect(() => {
    const fenster = karte.current.querySelector('.overflow-x-auto');
    const messen = () => setBreit(fenster.scrollWidth > fenster.clientWidth + 2);
    const beobachter = new ResizeObserver(messen);
    beobachter.observe(fenster);
    beobachter.observe(fenster.firstElementChild);
    document.fonts?.ready.then(messen);
    return () => beobachter.disconnect();
  }, [props.expr]);
  return (
    <div ref={karte} className="zf-formel">
      <Formelkarte {...props} />
      {breit ? <span className="zf-wisch" aria-hidden="true">← Formel seitlich wischen →</span> : null}
    </div>
  );
}

// Zusammenhängender Skriptbereich in Originalreihenfolge, immer innerhalb einer PDF.
export function Station({ von, bis, children }) {
  const a = references[von];
  const b = references[bis];
  return (
    <div className="zf-station">
      <p className="zf-marke">
        <b>PDF {a.pdf}, {von === bis ? `Folie ${a.folie}` : `Folien ${a.folie}–${b.folie}`}</b>
      </p>
      {children}
    </div>
  );
}

// Verweis bei einer wiederholten Folie: Sie hat keinen eigenen Eintrag, der Stoff steht an anderer Stelle.
export function Gleich({ folie, wie }) {
  return <p className="zf-gleich">{kurz(folie)} wie {wie}</p>;
}
