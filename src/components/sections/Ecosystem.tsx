'use client';

import { useState } from 'react';
import { LayoutGroup, motion } from 'motion/react';
import type { Dictionary } from '@/i18n/types';
import { ecosystem, type Tool, type ToolStatus } from '@/content/ecosystem';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Lines } from '@/components/motion/Lines';

type Filter = 'all' | ToolStatus;
const filters: Filter[] = ['all', 'applied', 'learning'];

/**
 * Ecosistema como índice editorial (no un panel de control): cada grupo es una línea de texto
 * a gran tamaño. El filtro usa un indicador compartido (layoutId) y atenúa lo que no corresponde,
 * de modo que la distinción "en proyectos / en formación" siempre es visible.
 */
export function Ecosystem({ t }: { t: Dictionary }) {
  const [filter, setFilter] = useState<Filter>('all');
  const reduce = useReducedMotion();
  const e = t.ecosystem;
  const name = (tool: Tool) => (tool.i18nKey ? e.tools[tool.i18nKey] : tool.name);
  const visible = (tool: Tool) => filter === 'all' || tool.status === filter;
  const total = ecosystem.reduce((n, g) => n + g.tools.filter(visible).length, 0);

  return (
    <div className="container-x section-y border-t border-line">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow index="05">{e.eyebrow}</Eyebrow>
          <h2 className="headline mt-6">
            <Lines text={e.title} />
          </h2>
        </div>
        <p className="self-end leading-relaxed text-platinum lg:col-span-5 lg:col-start-8">{e.intro}</p>
      </div>

      <div className="mt-12 flex flex-wrap items-center justify-between gap-4 border-b border-line-strong pb-4">
        <LayoutGroup id="eco-filter">
          <div role="group" aria-label={e.eyebrow} className="flex gap-1">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`relative h-10 px-4 text-sm transition-colors duration-300 ${filter === f ? 'text-ink' : 'text-platinum hover:text-mineral'}`}
              >
                {filter === f && (
                  <motion.span layoutId="eco-pill" transition={{ duration: reduce ? 0 : 0.5, ease: [0.16, 1, 0.3, 1] }} className="absolute inset-0 rounded-xs bg-mineral" />
                )}
                <span className="relative">{e.filters[f]}</span>
              </button>
            ))}
          </div>
        </LayoutGroup>
        <p className="label tabular-nums text-platinum" aria-live="polite">
          <span className="text-mineral">{String(total).padStart(2, '0')}</span> · {e.filters[filter]}
        </p>
      </div>

      <div>
        {ecosystem.map((g, gi) => {
          const any = g.tools.some(visible);
          return (
            <motion.div
              key={g.key}
              initial={reduce ? false : { opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 0.9, delay: gi * 0.04, ease: [0.16, 1, 0.3, 1] }}
              className={`group grid gap-3 border-b border-line py-6 transition-opacity duration-500 lg:grid-cols-12 lg:gap-6 ${any ? '' : 'opacity-40'}`}
            >
              <h3 className="label flex items-baseline gap-3 text-platinum lg:col-span-3 lg:pt-2">
                <span className="text-signal">{String(gi + 1).padStart(2, '0')}</span>
                {e.groups[g.key]}
              </h3>
              <ul className="flex flex-wrap items-baseline gap-x-1 lg:col-span-9">
                {g.tools.map((tool, ti) => {
                  const on = visible(tool);
                  const learning = tool.status === 'learning';
                  return (
                    <li key={tool.name} className="flex items-baseline">
                      <span
                        className={`text-[clamp(1.3rem,2.3vw,2.15rem)] font-medium leading-tight tracking-[-0.025em] transition-[color,opacity] duration-500 ${
                          on ? 'text-mineral' : 'text-platinum/25'
                        } ${learning ? 'underline decoration-signal decoration-dashed decoration-1 underline-offset-[0.22em]' : ''}`}
                      >
                        {name(tool)}
                      </span>
                      {learning && (
                        <span className="label ml-2 text-signal">
                          <span className="sr-only">(</span>
                          {e.filters.learning}
                          <span className="sr-only">)</span>
                        </span>
                      )}
                      {ti < g.tools.length - 1 && (
                        <span aria-hidden="true" className="mx-2 text-[clamp(1.3rem,2.3vw,2.15rem)] font-light text-platinum/30">
                          /
                        </span>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          );
        })}
      </div>

      <div className="label mt-6 flex flex-wrap gap-x-8 gap-y-2 text-platinum">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-px w-6 bg-mineral" /> {e.legendApplied}
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="w-6 border-t border-dashed border-signal" /> {e.legendLearning}
        </span>
      </div>
    </div>
  );
}
