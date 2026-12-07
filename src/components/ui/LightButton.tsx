'use client';

import type { ReactNode, PointerEvent } from 'react';

type Props = {
  href: string;
  children: ReactNode;
  icon?: ReactNode;
  variant?: 'primary' | 'ghost';
  external?: boolean;
  className?: string;
  newTabLabel?: string;
};

/**
 * Botón con microinteracción: iluminación que sigue al cursor, icono que se desplaza
 * y relleno que se revela con una máscara.
 */
export function LightButton({ href, children, icon, variant = 'ghost', external, className = '', newTabLabel }: Props) {
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`);
  };

  const styles =
    variant === 'primary'
      ? 'bg-paper text-ink hover:text-paper'
      : 'border border-line-strong text-paper hover:border-rose/60 bg-paper/[0.02]';

  return (
    <a
      href={href}
      onPointerMove={onMove}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`btn-light group inline-flex h-12 items-center gap-3 rounded-sm px-5 text-sm font-medium tracking-tight transition-[color,border-color] duration-500 ${styles} ${className}`}
    >
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-[image:var(--grad-brand)] [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-600 ease-[var(--ease-expo)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]"
        />
      )}
      <span>{children}</span>
      {icon && (
        <span aria-hidden="true" className="relative grid overflow-hidden">
          <span className="transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-[140%]">{icon}</span>
          <span className="absolute -translate-x-[140%] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0">{icon}</span>
        </span>
      )}
      {external && newTabLabel && <span className="sr-only">{newTabLabel}</span>}
    </a>
  );
}
