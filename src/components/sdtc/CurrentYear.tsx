'use client';

import { useSyncExternalStore } from 'react';

const subscribe = () => () => {};

/**
 * Copyright year. The server HTML has the build year; in the browser it switches to the current year, so
 * it stays right even if the static site is not rebuilt after New Year's (as the Astro footer script did).
 */
export default function CurrentYear({ buildYear }: { buildYear: number }) {
  const year = useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => buildYear
  );
  return <span data-current-year="">{year}</span>;
}
