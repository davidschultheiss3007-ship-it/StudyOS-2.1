// Building blocks of a Hefteintrag that react to the Abschreibmodus.
// Reading mode shows evidence and context; copy mode shows only what is meant
// to be written by hand.
import { Eye, PenLine } from 'lucide-react';
import { SourceLink } from '@/components/learning/visuals/SourceNote.jsx';
import { useCopyMode } from './notebookMode.js';

// Inline evidence link. Hidden while copying.
export function Cite(props) {
  const copyMode = useCopyMode();
  if (copyMode) return null;
  if (!props.href) {
    if (import.meta.env.DEV) console.warn('[Hefteintrag] Unbekannter Beleg', props);
    return null;
  }
  return <SourceLink {...props} />;
}

// Marks a conclusion or calculation that is not printed in the script.
// Only the label disappears in copy mode; the statement itself stays.
export function Abgeleitet() {
  const copyMode = useCopyMode();
  if (copyMode) return null;
  return <strong className="text-xs font-semibold uppercase tracking-wide text-muted-foreground">Abgeleitet · </strong>;
}

// Context, case material and source notes: useful to read, not to copy.
export function NurLesen({ title, children }) {
  const copyMode = useCopyMode();
  if (copyMode) return null;
  return (
    <aside className="my-2 flex flex-col gap-3 rounded-xl border border-dashed border-border bg-muted/40 p-4 text-sm [&>:last-child]:mb-0">
      <p className="m-0 flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
        <Eye className="size-3.5" aria-hidden="true" />
        Nur lesen · nicht abschreiben{title ? <span className="normal-case tracking-normal"> · {title}</span> : null}
      </p>
      {children}
    </aside>
  );
}

// Rough handwriting budget for one section, shown in both modes.
export function Zeitbudget({ min }) {
  return (
    <p className="m-0 flex items-center gap-1.5 text-xs font-medium text-muted-foreground">
      <PenLine className="size-3.5" aria-hidden="true" />
      Abschreiben ≈ {min} min
    </p>
  );
}
