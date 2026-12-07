'use client';

import { useMemo, useState, type PointerEvent } from 'react';
import {AnimatePresence, motion} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { ArrowUpRight, Award } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { projectName, projects, type Project, type ProjectType } from '@/content/projects';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { SplitText } from '@/components/motion/SplitText';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { ProjectIndex } from './ProjectIndex';
import { LayoutGrid, List } from 'lucide-react';

type Filter = 'all' | ProjectType;
const filters: Filter[] = ['all', 'client', 'own', 'professional', 'academic', 'institutional'];

const span: Record<Project['size'], string> = {
  xl: 'lg:col-span-8 lg:row-span-2',
  lg: 'lg:col-span-4 lg:row-span-2',
  wide: 'lg:col-span-8',
  md: 'lg:col-span-4',
  sm: 'lg:col-span-4',
};

export function Projects({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const reduce = useReducedMotion();
  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.type === filter)), [filter]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    for (const p of projects) c[p.type] = (c[p.type] ?? 0) + 1;
    return c;
  }, []);

  return (
    <div className="section-y relative">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-[60vh] bg-[linear-gradient(180deg,rgb(140_32_174/0.1),transparent)]" />
      <div className="container-x relative">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow index="07">{t.projects.eyebrow}</Eyebrow>
            <h2 className="mt-8 font-sans text-[clamp(3.2rem,9.5vw,9.5rem)] font-semibold leading-[0.85] tracking-[-0.06em]">
              <SplitText text={t.projects.title} by="words" />
            </h2>
          </div>
          <Reveal className="self-end text-mute lg:col-span-4 lg:col-start-9">
            <p className="leading-relaxed">{t.projects.intro}</p>
          </Reveal>
        </div>

        {/* Filtros por tipo de proyecto */}
        <div className="mt-14 flex flex-col gap-4 border-b border-line pb-4 lg:flex-row lg:items-center lg:justify-between">
        <div role="toolbar" aria-label={t.projects.labels.type} className="-mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] [scrollbar-width:none] lg:mx-0 lg:px-0">
          <div className="flex min-w-max gap-2">
            {filters.map((f) => (
              <button
                key={f}
                type="button"
                aria-pressed={filter === f}
                onClick={() => setFilter(f)}
                className={`group relative flex h-10 items-center gap-2 rounded-xs px-4 text-sm transition-colors duration-300 ${
                  filter === f ? 'bg-paper text-ink' : 'text-mute hover:bg-paper/[0.06] hover:text-paper'
                }`}
              >
                {t.projects.filters[f]}
                <span className={`label tabular-nums ${filter === f ? 'text-ink/60' : 'text-mute/70'}`}>{String(counts[f] ?? 0).padStart(2, '0')}</span>
              </button>
            ))}
          </div>
        </div>
        <div role="group" aria-label={`${t.projects.views.grid} / ${t.projects.views.index}`} className="flex shrink-0 gap-1 self-start rounded-xs border border-line p-1 lg:self-auto">
          {(['grid', 'index'] as const).map((v) => (
            <button
              key={v}
              type="button"
              aria-pressed={view === v}
              onClick={() => setView(v)}
              className={`flex h-9 items-center gap-2 rounded-xs px-3 text-sm transition-colors ${view === v ? 'bg-paper text-ink' : 'text-mute hover:text-paper'}`}
            >
              {v === 'grid' ? <LayoutGrid size={15} strokeWidth={1.5} aria-hidden="true" /> : <List size={15} strokeWidth={1.5} aria-hidden="true" />}
              {t.projects.views[v]}
            </button>
          ))}
        </div>
        </div>

        {view === 'index' ? (
          <ProjectIndex list={list} locale={locale} t={t} />
        ) : (
        <>
        {/* Bento editorial (escritorio) / tarjetas horizontales (móvil) */}
        <motion.ul
          layout={!reduce}
          className="-mx-[var(--gutter)] mt-8 flex snap-x snap-mandatory gap-3 overflow-x-auto px-[var(--gutter)] pb-6 [scrollbar-width:thin] lg:mx-0 lg:grid lg:auto-rows-[19rem] lg:grid-flow-row-dense lg:grid-cols-12 lg:gap-3 lg:overflow-visible lg:px-0 lg:pb-0"
        >
          <AnimatePresence mode="popLayout">
            {list.map((p, i) => (
              <motion.li
                key={p.slug}
                layout={!reduce}
                initial={reduce ? false : { opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduce ? undefined : { opacity: 0, scale: 0.97 }}
                transition={{ duration: 0.7, delay: reduce ? 0 : Math.min(i, 6) * 0.04, ease: [0.16, 1, 0.3, 1] }}
                className={`w-[82vw] max-w-[26rem] shrink-0 snap-start sm:w-[60vw] lg:w-auto lg:max-w-none ${filter === 'all' ? span[p.size] : 'lg:col-span-4 lg:row-span-1'}`}
              >
                <ProjectCard project={p} locale={locale} t={t} large={filter === 'all' && p.size === 'xl'} />
              </motion.li>
            ))}
          </AnimatePresence>
        </motion.ul>
        </>
        )}
      </div>
    </div>
  );
}

function ProjectCard({ project, locale, t, large }: { project: Project; locale: Locale; t: Dictionary; large: boolean }) {
  const name = projectName(project, locale);
  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    if (e.pointerType !== 'mouse') return;
    const r = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width - 0.5;
    const y = (e.clientY - r.top) / r.height - 0.5;
    e.currentTarget.style.setProperty('--rx', `${(-y * 4).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--ry', `${(x * 5).toFixed(2)}deg`);
    e.currentTarget.style.setProperty('--x', `${((x + 0.5) * 100).toFixed(1)}%`);
  };
  const onLeave = (e: PointerEvent<HTMLAnchorElement>) => {
    e.currentTarget.style.setProperty('--rx', '0deg');
    e.currentTarget.style.setProperty('--ry', '0deg');
  };

  return (
    <a
      href={`/${locale}/work/${project.slug}`}
      onPointerMove={onMove}
      onPointerLeave={onLeave}
      className="group relative flex h-[30rem] flex-col overflow-hidden rounded-xs border border-line bg-graphite [perspective:1200px] transition-[border-color] duration-500 hover:border-line-strong lg:h-full"
      style={{ ['--rx' as string]: '0deg', ['--ry' as string]: '0deg', ['--x' as string]: '50%' }}
    >
      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] [transform:rotateX(var(--rx))_rotateY(var(--ry))_scale(1.04)] group-hover:[transform:rotateX(var(--rx))_rotateY(var(--ry))_scale(1.09)]">
          <ProjectVisual project={project} alt={`${t.projects.labels.visualAlt}: ${name}`} large={large} />
        </div>
        {/* Destello lineal que sigue al cursor */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(110deg,transparent_calc(var(--x)-22%),rgb(245_245_245/0.1)_var(--x),transparent_calc(var(--x)+22%))] opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        />
        <div className="absolute left-4 top-4 flex flex-wrap gap-2">
          <span className="label glass rounded-xs px-2.5 py-1.5 text-paper/90">{t.projects.types[project.type]}</span>
          {project.inDevelopment && <span className="label rounded-xs border border-rose/50 px-2.5 py-1.5 text-rose">{t.projects.labels.inDevelopment}</span>}
        </div>
      </div>
      <div className="relative flex items-end justify-between gap-4 border-t border-line p-5">
        <div className="min-w-0">
          <p className="label truncate text-mute">{project.category[locale]}</p>
          <h3 className={`mt-2 font-sans font-semibold leading-none tracking-[-0.04em] ${large ? 'text-[clamp(2rem,3.6vw,3.4rem)]' : 'text-[clamp(1.6rem,2.2vw,2.1rem)]'}`}>
            {name}
          </h3>
          {large && <p className="mt-3 max-w-lg text-sm leading-relaxed text-mute">{project.summary[locale]}</p>}
          {project.recognition && (
            <p className="mt-3 flex items-center gap-2 text-xs text-paper/80">
              <Award size={14} strokeWidth={1.5} aria-hidden="true" className="text-rose" />
              {project.recognition[locale]}
            </p>
          )}
        </div>
        <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xs border border-line-strong transition-colors duration-500 group-hover:border-transparent group-hover:bg-[image:var(--grad-brand)]">
          <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-45" />
          <span className="sr-only">{t.projects.labels.viewCase}</span>
        </span>
      </div>
    </a>
  );
}
