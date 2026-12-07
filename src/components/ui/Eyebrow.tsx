import type { ReactNode } from 'react';

/** Marca de capítulo editorial: §índice — nombre — línea. */
export function Eyebrow({ index, children, className = '' }: { index?: string; children: ReactNode; className?: string }) {
  return (
    <p className={`label flex items-center gap-4 text-mute ${className}`}>
      {index && (
        <span className="text-rose">
          <span aria-hidden="true">§</span>
          {index}
        </span>
      )}
      <span aria-hidden="true" className="h-px w-8 bg-line-strong" />
      <span>{children}</span>
    </p>
  );
}
