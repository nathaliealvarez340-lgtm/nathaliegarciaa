'use client';

import { useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'motion/react';
import type { Dictionary } from '@/i18n/types';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Eyebrow } from '@/components/ui/Eyebrow';

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Misión y visión como dos lecturas de la misma idea (pestañas con indicador compartido
 * y texto que cambia con una máscara), seguidas de los principios como índice numerado.
 */
export function Philosophy({ t }: { t: Dictionary }) {
  const p = t.philosophy;
  const reduce = useReducedMotion();
  const tabs = [
    { key: 'mission', label: p.missionLabel, text: p.mission },
    { key: 'vision', label: p.visionLabel, text: p.vision },
  ] as const;
  const [tab, setTab] = useState<(typeof tabs)[number]['key']>('mission');
  const current = tabs.find((x) => x.key === tab)!;

  return (
    <div className="border-t border-line bg-carbon">
      <div className="container-x section-y">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-3">
            <Eyebrow index="08">{p.eyebrow}</Eyebrow>
            <LayoutGroup id="philosophy">
              <div role="tablist" aria-label={p.eyebrow} className="mt-8 flex gap-6 lg:flex-col lg:gap-3">
                {tabs.map((x) => (
                  <button
                    key={x.key}
                    type="button"
                    role="tab"
                    id={`tab-${x.key}`}
                    aria-selected={tab === x.key}
                    aria-controls="philosophy-panel"
                    onClick={() => setTab(x.key)}
                    className={`wide relative pb-2 text-left text-[clamp(1.4rem,2.2vw,2rem)] font-semibold uppercase tracking-[-0.01em] transition-colors duration-300 ${
                      tab === x.key ? 'text-mineral' : 'text-platinum/55 hover:text-platinum'
                    }`}
                  >
                    {x.label}
                    {tab === x.key && <motion.span layoutId="philosophy-bar" transition={{ duration: reduce ? 0 : 0.5, ease }} className="absolute bottom-0 left-0 h-[3px] w-10 bg-garnet" />}
                  </button>
                ))}
              </div>
            </LayoutGroup>
          </div>
          <div id="philosophy-panel" role="tabpanel" aria-labelledby={`tab-${tab}`} className="min-h-[10rem] lg:col-span-9">
            <AnimatePresence mode="wait" initial={false}>
              <motion.p
                key={current.key}
                initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)', y: 20 }}
                animate={{ clipPath: 'inset(0 0 0% 0)', y: 0 }}
                exit={reduce ? undefined : { clipPath: 'inset(100% 0 0 0)', y: -10 }}
                transition={{ duration: 0.6, ease }}
                className="max-w-[34ch] text-[clamp(1.5rem,2.8vw,2.6rem)] font-medium leading-[1.15] tracking-[-0.025em]"
              >
                {current.text}
              </motion.p>
            </AnimatePresence>
          </div>
        </div>

        <div className="mt-20 grid gap-8 lg:grid-cols-12">
          <h3 className="label text-platinum lg:col-span-3">{p.principlesLabel}</h3>
          <ol className="grid border-t border-line-strong sm:grid-cols-2 lg:col-span-9 lg:grid-cols-4">
            {p.principles.map((pr, i) => (
              <motion.li
                key={pr}
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8, delay: (i % 4) * 0.08 }}
                className="group relative min-h-[7.5rem] border-b border-line p-4 pl-0 sm:pr-6"
              >
                <span className="label text-signal">{String(i + 1).padStart(2, '0')}</span>
                <span className="mt-6 block text-[1.15rem] font-medium leading-snug tracking-[-0.01em]">{pr}</span>
                <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-garnet transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
              </motion.li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
