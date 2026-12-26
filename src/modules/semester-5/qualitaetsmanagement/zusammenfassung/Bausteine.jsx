// Bausteine, die nur die Zusammenfassung braucht. Alles Übrige kommt aus ../shared/ und components/learning/notebook/.
import { useCopyMode } from '@/components/learning/notebook/notebookMode.js';
import { SourceLink } from '@/components/learning/visuals/SourceNote.jsx';
import { references } from '../shared/quellen.js';
import '@/components/learning/notebook/zusammenfassung.css';

const kurz = seite => String(seite).startsWith('AB') ? `AB\u00a0${seite.slice(2)}` : `S.\u00a0${seite}`;
const folie = seite => references[seite].label.split(' · F. ')[1];

// Seitenzahl am Stoff. Bleibt auch im Abschreibmodus stehen, damit man im Skript mitgehen kann.
export function Seite({ p }) {
  const copyMode = useCopyMode();
  return p.map(seite => copyMode
    ? <span key={seite} className="zf-seite">{kurz(seite)}</span>
    : <SourceLink key={seite} {...references[seite]} label={kurz(seite)} />);
}

// Zusammenhängender Skriptbereich in Originalreihenfolge.
export function Station({ von, bis, children }) {
  const bereich = von === bis ? kurz(von) : `${kurz(von)} bis ${String(bis).replace('AB', '')}`;
  return (
    <div className="zf-station">
      <p className="zf-marke"><b>{bereich}</b>{folie(von) ? <span>Folie {folie(von)}{von === bis ? '' : `–${folie(bis)}`}</span> : null}</p>
      {children}
    </div>
  );
}
