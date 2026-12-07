'use client';

import type { ReactNode } from 'react';
import { ArrowRight } from 'lucide-react';

/** Transición entre proyectos: el visual del siguiente caso se revela al pasar el cursor. */
export function NextProject({ href, label, name, category, children }: { href: string; label: string; name: string; category: string; children: ReactNode }) {
  return (
    <a href={href} className="group relative block overflow-hidden border-t border-line">
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-40 transition-[clip-path,opacity] duration-1000 ease-[var(--ease-expo)] [clip-path:inset(0_0_100%_0)] group-hover:opacity-70 group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)] max-lg:[clip-path:inset(0_0_0_0)]"
      >
        {children}
      </div>
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#070708,rgb(7_7_8/0.6))]" aria-hidden="true" />
      <div className="container-x relative flex items-end justify-between gap-6 py-20 lg:py-28">
        <div>
          <p className="label text-platinum">{label}</p>
          <p className="wide mt-4 text-[clamp(2rem,5vw,4.5rem)] font-semibold leading-[0.95] tracking-[-0.03em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
            {name}
          </p>
          <p className="mt-4 text-xl text-platinum">{category}</p>
        </div>
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xs border border-line-strong transition-colors duration-500 group-hover:border-garnet group-hover:bg-garnet">
          <ArrowRight size={24} strokeWidth={1.4} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}
