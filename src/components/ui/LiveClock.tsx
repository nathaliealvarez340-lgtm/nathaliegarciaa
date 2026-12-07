'use client';

import { useSyncExternalStore } from 'react';
import { person } from '@/lib/site';
import { formatTime } from '@/lib/time';

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 15_000);
  return () => window.clearInterval(id);
};

/** Hora local de Ciudad de México (se renderiza solo en el cliente). */
export function LiveClock() {
  const value = useSyncExternalStore(
    subscribe,
    () => formatTime(new Date(), person.timeZone),
    () => '--:--',
  );
  return <time suppressHydrationWarning>{value}</time>;
}
