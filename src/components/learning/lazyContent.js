import { lazy } from 'react';

// Keep navigation, section search and progress synchronous. Only fetch the
// lesson itself on demand. The same importer is used by the registry check.
export function lazyContent(load) {
  return Object.assign(lazy(load), { load });
}