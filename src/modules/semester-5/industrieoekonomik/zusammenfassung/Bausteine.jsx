// Folienbeleg und Stationskopf für Industrieökonomik.
import { useCopyMode } from '@/components/learning/notebook/notebookMode.js';
import { SourceLink } from '@/components/learning/visuals/SourceNote.jsx';
import '@/components/learning/notebook/zusammenfassung.css';
import { references } from '../shared/quellen.js';

const kurz = folie => `F.\u00a0${references[folie].folie}`;

// Foliennummer am Stoff. Bleibt auch im Abschreibmodus stehen, damit man im Skript mitgehen kann.
export function Seite({ p }) {
  const copyMode = useCopyMode();
  return p.map(folie => copyMode
    ? <span key={folie} className="zf-seite">{kurz(folie)}</span>
    : <SourceLink key={folie} href={references[folie].href} title={references[folie].title} label={kurz(folie)} />);
}

// Zusammenhängender Skriptbereich in Originalreihenfolge.
export function Station({ von, bis, children }) {
  const a = references[von];
  const b = references[bis];
  const einzeln = String(von) === String(bis);
  return (
    <div className="zf-station">
      <p className="zf-marke">
        <b>{kurz(von)}{einzeln ? '' : `–${b.folie}`}</b>
        <span>Teil {a.teil}, PDF-Seite {a.pdf}{einzeln ? '' : `–${b.pdf}`}</span>
      </p>
      {children}
    </div>
  );
}
