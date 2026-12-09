'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};
const currentYear = () => new Date().getFullYear();

/**
 * The current year. `buildYear` (computed on the server at build time) is what the
 * static HTML and hydration use; afterwards the browser's year takes over, so the
 * footer never goes stale between deploys and hydration never mismatches.
 */
export function Year({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(subscribe, currentYear, () => buildYear);
  return <>{year}</>;
}
