import { createContext, useContext } from 'react';

// true = Abschreibmodus: evidence links, "Abgeleitet" labels and read-only
// blocks are hidden so only the content for the handwritten notebook remains.
export const NotebookModeContext = createContext(false);

export function useCopyMode() {
  return useContext(NotebookModeContext);
}
