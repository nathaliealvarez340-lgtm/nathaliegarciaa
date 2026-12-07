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
      <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505,rgb(5_5_5/0.6))]" aria-hidden="true" />
      <div className="container-x relative flex items-end justify-between gap-6 py-20 lg:py-28">
        <div>
          <p className="label text-mute">{label}</p>
          <p className="mt-4 font-sans text-[clamp(2.6rem,8vw,8rem)] font-semibold leading-[0.85] tracking-[-0.06em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
            {name}
          </p>
          <p className="mt-4 font-serif text-xl italic text-mute">{category}</p>
        </div>
        <span className="grid h-16 w-16 shrink-0 place-items-center rounded-xs border border-line-strong transition-colors duration-500 group-hover:border-transparent group-hover:bg-[image:var(--grad-brand)]">
          <ArrowRight size={24} strokeWidth={1.4} aria-hidden="true" className="transition-transform duration-500 group-hover:translate-x-1" />
        </span>
      </div>
    </a>
  );
}
