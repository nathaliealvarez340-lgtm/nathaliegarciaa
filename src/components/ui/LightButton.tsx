import type { ReactNode } from 'react';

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
 * Botón sobrio: el relleno granate sube con una máscara y el icono se sustituye
 * por una copia que entra desde la izquierda. Sin brillos ni sombras de color.
 */
export function LightButton({ href, children, icon, variant = 'ghost', external, className = '', newTabLabel }: Props) {
  const styles =
    variant === 'primary'
      ? 'bg-mineral text-ink hover:text-mineral focus-visible:text-mineral'
      : 'border border-line-strong text-mineral hover:border-mineral/60';

  return (
    <a
      href={href}
      {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group relative isolate inline-flex h-12 items-center gap-3 overflow-hidden rounded-xs px-5 text-[0.9375rem] font-medium transition-[color,border-color] duration-500 ease-[var(--ease-expo)] ${styles} ${className}`}
    >
      {variant === 'primary' && (
        <span
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-garnet [clip-path:inset(100%_0_0_0)] transition-[clip-path] duration-500 ease-[var(--ease-expo)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]"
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
