import type { ReactNode } from 'react';

/** Etiqueta editorial de sección: índice + nombre + línea. */
export function Eyebrow({ index, children, className = '' }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-4 text-mute ${className}`}>
      {index && <span className="text-rose">{index}</span>}
      <span>{children}</span>
      <span aria-hidden="true" className="h-px w-12 bg-line-strong" />
    </p>
  );
}
