'use client';

import { useState } from 'react';
import {motion} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { BarChart3, BrainCircuit, Code2, GraduationCap, Palette, Server, type LucideIcon } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import { ecosystem, type GroupKey, type ToolStatus } from '@/content/ecosystem';
import { SplitText } from '@/components/motion/SplitText';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

type Filter = 'all' | ToolStatus;

const icons: Record<GroupKey, LucideIcon> = {
  business: BarChart3,
  development: Code2,
  ai: BrainCircuit,
  infrastructure: Server,
  design: Palette,
  learning: GraduationCap,
};

// Composición modular asimétrica (12 columnas en escritorio).
const layout: Record<GroupKey, string> = {
  development: 'lg:col-span-7',
  ai: 'lg:col-span-5',
  design: 'lg:col-span-5',
  business: 'lg:col-span-4',
  infrastructure: 'lg:col-span-3',
  learning: 'lg:col-span-12',
};
const orderKeys: GroupKey[] = ['development', 'ai', 'design', 'business', 'infrastructure', 'learning'];

export function Ecosystem({ t }: { t: Dictionary }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [hovered, setHovered] = useState<GroupKey | null>(null);
  const reduce = useReducedMotion();
  const groups = orderKeys.map((k) => ecosystem.find((g) => g.key === k)!);

  return (
    <div className="container-x section-y relative">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow index="05">{t.ecosystem.eyebrow}</Eyebrow>
          <h2 className="display mt-8 text-[clamp(2.8rem,6.4vw,6rem)]">
            <SplitText text={t.ecosystem.title} />
          </h2>
        </div>
        <div className="self-end lg:col-span-5 lg:col-start-8">
          <Reveal>
            <p className="leading-relaxed text-mute">{t.ecosystem.intro}</p>
          </Reveal>
          <div role="group" aria-label={t.ecosystem.eyebrow} className="mt-8 inline-flex rounded-xs border border-line p-1">
            {(['all', 'applied', 'learning'] as Filter[]).map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`h-9 rounded-xs px-4 text-sm transition-colors ${filter === f ? 'bg-paper text-ink' : 'text-mute hover:text-paper'}`}
              >
                {t.ecosystem.filters[f]}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-12">
        {groups.map((g, gi) => {
          const Icon = icons[g.key];
          const isLearning = g.key === 'learning';
          const dim = hovered !== null && hovered !== g.key;
          return (
            <motion.section
              key={g.key}
              aria-labelledby={`eco-${g.key}`}
              initial={reduce ? false : { opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 0.9, delay: gi * 0.06, ease: [0.16, 1, 0.3, 1] }}
              onMouseEnter={() => setHovered(g.key)}
              onMouseLeave={() => setHovered(null)}
              className={`group relative overflow-hidden rounded-xs border p-6 transition-[opacity,border-color] duration-500 sm:p-7 ${layout[g.key]} ${
                isLearning ? 'border-dashed border-line-strong bg-transparent sm:col-span-2' : 'border-line bg-graphite hover:border-line-strong'
              } ${dim ? 'opacity-50' : 'opacity-100'}`}
            >
              <span
                aria-hidden="true"
                className="absolute inset-x-0 top-0 h-px origin-left scale-x-0 bg-[image:var(--grad-brand)] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100"
              />
              <header className="flex items-center justify-between gap-4">
                <h3 id={`eco-${g.key}`} className="flex items-center gap-3 text-sm font-medium">
                  <Icon size={18} strokeWidth={1.5} aria-hidden="true" className="text-rose" />
                  {t.ecosystem.groups[g.key]}
                </h3>
                <span className="label text-mute">
                  {String(gi + 1).padStart(2, '0')} · {String(g.tools.length).padStart(2, '0')}
                </span>
              </header>
              <ul className={`mt-8 flex flex-wrap gap-x-2 gap-y-2 ${isLearning ? 'items-center' : ''}`}>
                {g.tools.map((tool) => {
                  const label = tool.i18nKey ? t.ecosystem.tools[tool.i18nKey] : tool.name;
                  const visible = filter === 'all' || filter === tool.status;
                  return (
                    <li
                      key={tool.name}
                      className={`flex items-center gap-2 rounded-xs border px-3 py-2 text-[0.95rem] tracking-tight transition-[opacity,color,border-color] duration-500 ${
                        tool.status === 'learning' ? 'border-dashed border-rose/50' : 'border-line'
                      } ${visible ? 'opacity-100' : 'opacity-20'}`}
                    >
                      <span aria-hidden="true" className={`h-1.5 w-1.5 rotate-45 ${tool.status === 'learning' ? 'border border-rose' : 'bg-paper/60'}`} />
                      {label}
                      {tool.status === 'learning' && <span className="sr-only">({t.ecosystem.legendLearning})</span>}
                    </li>
                  );
                })}
                {isLearning && <li className="label ml-auto text-mute">{t.ecosystem.legendLearning}</li>}
              </ul>
            </motion.section>
          );
        })}
      </div>

      <p className="label mt-6 flex flex-wrap gap-6 text-mute">
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 bg-paper/60" /> {t.ecosystem.legendApplied}
        </span>
        <span className="flex items-center gap-2">
          <span aria-hidden="true" className="h-1.5 w-1.5 rotate-45 border border-rose" /> {t.ecosystem.legendLearning}
        </span>
      </p>
    </div>
  );
}
