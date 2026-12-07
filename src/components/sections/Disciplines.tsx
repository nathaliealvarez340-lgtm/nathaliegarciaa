'use client';

import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import { Plus } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Lines } from '@/components/motion/Lines';

const ease = [0.16, 1, 0.3, 1] as const;

/** Divide la enumeración del brief ("a, b, c y d") en ámbitos individuales. */
const areas = (body: string) =>
  body
    .replace(/\.$/, '')
    .split(/,\s*|\s+(?:y|and|e|ed)\s+/)
    .map((s) => s.trim())
    .filter(Boolean)
    .map((s) => s.charAt(0).toUpperCase() + s.slice(1));

type Item = Dictionary['disciplines']['items'][number];

/** Identidad visual de cada disciplina: superficie + forma de presentar sus ámbitos. */
const identity: Record<string, { surface: string; text: string; sub: string }> = {
  business: { surface: 'bg-carbon', text: 'text-mineral', sub: 'text-platinum' },
  technology: { surface: 'bg-ink', text: 'text-mineral', sub: 'text-platinum' },
  creativity: { surface: 'bg-burgundy', text: 'text-mineral', sub: 'text-mineral/75' },
};

/**
 * Tres paneles expandibles con layout animations: el panel activo crece (shared layout)
 * y su contenido entra con una coreografía propia. Escritorio: acordeón horizontal; móvil: vertical.
 */
export function Disciplines({ t }: { t: Dictionary }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const d = t.disciplines;

  return (
    <div className="container-x section-y border-t border-line">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow index="02">{d.eyebrow}</Eyebrow>
          <h2 className="headline mt-6">
            <Lines text={d.title} />
          </h2>
        </div>
        <p className="self-end text-platinum lg:col-span-4 lg:col-start-9">{d.intro}</p>
      </div>

      <LayoutGroup>
        <div role="tablist" aria-label={d.hint} className="mt-14 flex flex-col gap-2 lg:h-[34rem] lg:flex-row">
          {d.items.map((item, i) => {
            const open = active === i;
            const id = identity[item.key] ?? identity.business;
            return (
              <motion.div
                key={item.key}
                layout={!reduce}
                transition={{ duration: 0.8, ease }}
                className={`relative overflow-hidden rounded-xs border border-line ${id.surface} ${open ? 'lg:flex-[3.4]' : 'lg:flex-1'}`}
              >
                <button
                  type="button"
                  role="tab"
                  id={`disc-tab-${item.key}`}
                  aria-selected={open}
                  aria-controls={`disc-panel-${item.key}`}
                  onClick={() => setActive(i)}
                  onMouseEnter={() => window.matchMedia('(hover: hover) and (min-width: 1024px)').matches && setActive(i)}
                  className={`flex w-full items-center justify-between gap-4 p-5 text-left lg:absolute lg:inset-0 lg:flex-col lg:items-start lg:p-6 ${open ? 'lg:justify-start lg:gap-5' : 'lg:justify-between'}`}
                >
                  <span className="label text-signal">{String(i + 1).padStart(2, '0')}</span>
                  <motion.span
                    layout={!reduce ? 'position' : false}
                    className={`wide font-semibold leading-none tracking-[-0.02em] ${id.text} ${
                      open ? 'text-[clamp(1.6rem,3vw,2.6rem)]' : 'text-[clamp(1.4rem,2vw,1.75rem)] lg:[writing-mode:vertical-rl] lg:rotate-180'
                    }`}
                  >
                    {item.name}
                  </motion.span>
                  <Plus
                    size={18}
                    strokeWidth={1.5}
                    aria-hidden="true"
                    className={`shrink-0 transition-transform duration-500 lg:hidden ${open ? 'rotate-45' : ''} ${id.sub}`}
                  />
                </button>

                <AnimatePresence initial={false} mode="popLayout">
                  {open && (
                    <motion.div
                      key="panel"
                      id={`disc-panel-${item.key}`}
                      role="tabpanel"
                      aria-labelledby={`disc-tab-${item.key}`}
                      initial={reduce ? false : { opacity: 0 }}
                      animate={{ opacity: 1 }}
                      exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.2 } }}
                      transition={{ duration: 0.5, delay: reduce ? 0 : 0.25 }}
                      className="relative px-5 pb-6 lg:absolute lg:inset-x-6 lg:bottom-6 lg:top-36 lg:px-0 lg:pb-0"
                    >
                      <DisciplineBody item={item} sub={id.sub} reduce={reduce} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </div>
      </LayoutGroup>

      <p className="label mt-6 text-platinum">{d.synthesis}</p>
    </div>
  );
}

function DisciplineBody({ item, sub, reduce }: { item: Item; sub: string; reduce: boolean }) {
  const list = areas(item.body);
  const enter = (i: number, from: Record<string, number | string>) => ({
    initial: reduce ? false : from,
    animate: { opacity: 1, x: 0, y: 0, scaleX: 1 },
    transition: { duration: 0.7, delay: 0.3 + i * 0.06, ease },
  });

  return (
    <div className="flex h-full flex-col justify-between gap-8 lg:flex-row lg:items-end">
      <div className="max-w-sm">
        <p className="text-[clamp(1.2rem,1.7vw,1.5rem)] font-semibold leading-snug">{item.motto}</p>
        <p className={`mt-3 text-sm leading-relaxed ${sub}`}>{item.body}</p>
      </div>

      {/* BUSINESS: libro mayor (filas numeradas) */}
      {item.key === 'business' && (
        <ol className="w-full max-w-md border-t border-line-strong">
          {list.map((a, i) => (
            <motion.li key={a} {...enter(i, { opacity: 0, x: 16 })} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5">
              <span className="text-[0.95rem]">{a}</span>
              <span className="label text-platinum">{String(i + 1).padStart(2, '0')}</span>
            </motion.li>
          ))}
        </ol>
      )}

      {/* TECHNOLOGY: pila de capas que se construye de abajo arriba */}
      {item.key === 'technology' && (
        <ol className="flex w-full max-w-md flex-col-reverse gap-1.5">
          {list.map((a, i) => (
            <motion.li
              key={a}
              {...enter(i, { opacity: 0, y: 14 })}
              style={{ marginLeft: `${i * 6}%` }}
              className="flex items-center justify-between gap-3 border border-line-strong bg-carbon px-3 py-2"
            >
              <span className="label text-mineral">{a}</span>
              <span aria-hidden="true" className="h-px w-6 bg-garnet" />
            </motion.li>
          ))}
        </ol>
      )}

      {/* CREATIVITY: espécimen tipográfico + ámbitos */}
      {item.key === 'creativity' && (
        <div className="w-full max-w-md">
          <motion.p
            initial={reduce ? false : { opacity: 0, letterSpacing: '0.3em' }}
            animate={{ opacity: 1, letterSpacing: '-0.03em' }}
            transition={{ duration: 1.2, delay: 0.3, ease }}
            aria-hidden="true"
            className="wide text-[clamp(3.5rem,6vw,5.5rem)] font-semibold leading-none"
          >
            Aa
          </motion.p>
          <ul className="mt-4 flex flex-wrap gap-x-4 gap-y-1 border-t border-mineral/25 pt-3">
            {list.map((a, i) => (
              <motion.li key={a} {...enter(i, { opacity: 0, y: 8 })} className="text-sm text-mineral/85">
                {a}
              </motion.li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
