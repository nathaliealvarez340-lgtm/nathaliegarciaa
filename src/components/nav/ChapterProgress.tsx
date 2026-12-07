'use client';

import { useEffect, useState } from 'react';
import type { Dictionary } from '@/i18n/types';
import { sections } from './Navigation';
import { useActiveSection } from './useActiveSection';

/** Indicador de capítulo y avance de lectura (escritorio): "§04 Trayectoria — 042 / 100". */
export function ChapterProgress({ t }: { t: Dictionary }) {
  const active = useActiveSection(sections.map((s) => s.id));
  const [pct, setPct] = useState(0);

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setPct(max > 0 ? Math.round((window.scrollY / max) * 100) : 0);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const idx = Math.max(0, sections.findIndex((s) => s.id === active));
  const section = sections[idx];

  return (
    <div aria-hidden="true" className="label pointer-events-none fixed bottom-6 left-[var(--gutter)] z-40 hidden items-center gap-4 text-mute mix-blend-difference lg:flex">
      <span className="text-paper">§{String(idx + 1).padStart(2, '0')}</span>
      <span className="w-28 truncate">{t.nav[section.key]}</span>
      <span className="relative h-px w-24 bg-paper/20">
        <span className="absolute inset-y-0 left-0 bg-paper" style={{ width: `${pct}%` }} />
      </span>
      <span className="tabular-nums text-paper">{String(pct).padStart(3, '0')} / 100</span>
    </div>
  );
}
