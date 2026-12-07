import type { ReactNode } from 'react';

/** Marca de sección: índice en mono + nombre. Discreta, siempre en la misma posición de la retícula. */
export function Eyebrow({ index, children, className = '', tone = 'dark' }: { index?: string; children: ReactNode; className?: string; tone?: 'dark' | 'light' }) {
  return (
    <p className={`label flex items-center gap-3 ${tone === 'light' ? 'text-ink/60' : 'text-platinum'} ${className}`}>
      {index && <span className={tone === 'light' ? 'text-garnet' : 'text-signal'}>{index}</span>}
      <span aria-hidden="true" className={`h-px w-6 ${tone === 'light' ? 'bg-ink/30' : 'bg-line-strong'}`} />
      <span>{children}</span>
    </p>
  );
}
