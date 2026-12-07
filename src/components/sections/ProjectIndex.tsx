'use client';

import { useRef, useState, type PointerEvent } from 'react';
import { AnimatePresence, motion, useMotionValue, useSpring } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { projectName, type Project } from '@/content/projects';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { useReducedMotion } from '@/lib/useReducedMotion';

/**
 * Vista "Índice": lista editorial de proyectos (Nombre — categoría).
 * En escritorio, una vista previa sigue al cursor y el resto de filas se atenúa.
 */
export function ProjectIndex({ list, locale, t }: { list: Project[]; locale: Locale; t: Dictionary }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const reduce = useReducedMotion();
  const wrap = useRef<HTMLDivElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 26, mass: 0.6 });
  const sy = useSpring(y, { stiffness: 220, damping: 26, mass: 0.6 });

  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const r = wrap.current?.getBoundingClientRect();
    if (!r) return;
    x.set(e.clientX - r.left);
    y.set(e.clientY - r.top);
  };

  const current = list.find((p) => p.slug === hovered);

  return (
    <div ref={wrap} onPointerMove={onMove} onPointerLeave={() => setHovered(null)} className="relative mt-8">
      <ol className="border-t border-line">
        {list.map((p, i) => {
          const dim = hovered !== null && hovered !== p.slug;
          return (
            <li key={p.slug} className="border-b border-line">
              <a
                href={`/${locale}/work/${p.slug}`}
                onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(p.slug)}
                onFocus={() => setHovered(p.slug)}
                onBlur={() => setHovered(null)}
                className={`group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-6 transition-opacity duration-500 md:grid-cols-[3.5rem_minmax(0,1.1fr)_minmax(0,1fr)_auto] md:py-7 ${dim ? 'opacity-30' : 'opacity-100'}`}
              >
                <span className="label text-rose">{String(i + 1).padStart(2, '0')}</span>
                <span className="min-w-0">
                  <span className="block truncate font-sans text-[clamp(1.8rem,4.6vw,4.4rem)] font-semibold leading-none tracking-[-0.05em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-3">
                    {projectName(p, locale)}
                  </span>
                  <span className="mt-2 block font-serif text-lg italic text-mute md:hidden">— {p.category[locale]}</span>
                </span>
                <span className="hidden min-w-0 md:block">
                  <span className="block truncate font-serif text-[clamp(1.2rem,1.8vw,1.6rem)] italic text-paper/80">— {p.category[locale]}</span>
                  <span className="label mt-2 block text-mute">{t.projects.types[p.type]}</span>
                </span>
                <ArrowUpRight size={22} strokeWidth={1.4} aria-hidden="true" className="text-mute transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-paper" />
              </a>
            </li>
          );
        })}
      </ol>

      {/* Vista previa flotante (solo puntero fino) */}
      {!reduce && (
        <AnimatePresence>
          {current && (
            <motion.div
              key="preview"
              aria-hidden="true"
              style={{ x: sx, y: sy }}
              initial={{ opacity: 0, scale: 0.92 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.92 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="pointer-events-none absolute left-0 top-0 z-10 hidden lg:block"
            >
              <div className="relative -translate-x-1/2 -translate-y-[115%] h-56 w-80 overflow-hidden rounded-xs border border-line-strong shadow-[0_40px_80px_-30px_rgb(0_0_0/0.9)]">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={current.slug}
                    initial={{ clipPath: 'inset(100% 0 0 0)' }}
                    animate={{ clipPath: 'inset(0% 0 0 0)' }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.7, 0, 0.2, 1] }}
                    className="absolute inset-0"
                  >
                    <ProjectVisual project={current} alt="" />
                  </motion.div>
                </AnimatePresence>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      )}
    </div>
  );
}
