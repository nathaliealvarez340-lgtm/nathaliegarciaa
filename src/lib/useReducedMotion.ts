'use client';

import { useSyncExternalStore } from 'react';

const query = '(prefers-reduced-motion: reduce)';

const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(query);
  mq.addEventListener('change', cb);
  return () => mq.removeEventListener('change', cb);
};

/**
 * prefers-reduced-motion seguro para la hidratación: en el servidor y durante la
 * hidratación devuelve false (mismo HTML), y después el valor real del sistema.
 * Junto con <MotionConfig reducedMotion="user"> las transformaciones quedan desactivadas.
 */
export function useReducedMotion(): boolean {
  return useSyncExternalStore(subscribe, () => window.matchMedia(query).matches, () => false);
}
