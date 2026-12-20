// Inline evidence in text, table cells and figure titles. Keep the reader's
// current position while opening the corresponding section for comparison.
export function SourceLink({ href, label, title }) {
  return (
    <a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      title={title}
      aria-label={`${label} · ${title} (neuer Tab)`}
      className="mx-0.5 inline-block rounded px-1 text-xs font-medium normal-case leading-5 tracking-normal text-muted-foreground underline decoration-border underline-offset-2 hover:bg-muted hover:text-primary focus-visible:ring-2 focus-visible:ring-ring"
    >
      {label.replace(/([SF]\.) /g, '$1\u00a0')}
    </a>
  );
}

// Small italic source reference, placed at the end of a section.
export function SourceNote({ children }) {
  return (
    <p className="mt-4 border-t border-border pt-3 text-xs italic text-muted-foreground">
      Quelle: {children}
    </p>
  );
}

export default SourceNote;
