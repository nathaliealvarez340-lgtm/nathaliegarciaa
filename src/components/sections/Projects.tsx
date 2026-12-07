'use client';

import { useEffect, useMemo, useRef, useState, type PointerEvent as ReactPointerEvent } from 'react';
import { AnimatePresence, LayoutGroup, motion, useMotionValue, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Award, Eye, LayoutPanelTop, List } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { projectName, projects, type Project, type ProjectType } from '@/content/projects';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Lines } from '@/components/motion/Lines';
import { CasePreview } from './CasePreview';

type Filter = 'all' | ProjectType;
const filters: Filter[] = ['all', 'client', 'own', 'professional', 'academic', 'institutional'];
const ease = [0.16, 1, 0.3, 1] as const;

/** Ancho de cada tarjeta del carril según su importancia en el portafolio. */
const railWidth: Record<Project['size'], string> = {
  xl: 'w-[84vw] sm:w-[34rem]',
  lg: 'w-[84vw] sm:w-[30rem]',
  wide: 'w-[84vw] sm:w-[36rem]',
  md: 'w-[78vw] sm:w-[26rem]',
  sm: 'w-[70vw] sm:w-[21rem]',
};
const railAspect: Record<Project['size'], string> = {
  xl: 'aspect-[16/10]',
  lg: 'aspect-[16/10]',
  wide: 'aspect-[16/9]',
  md: 'aspect-[4/3]',
  sm: 'aspect-[4/5]',
};

/**
 * PROYECTOS · galería editorial de casos.
 * - Casos principales: filas grandes alternadas, imagen con revelado por máscara y parallax.
 * - Resto: carril horizontal arrastrable con tarjetas de tamaño variable según su peso.
 * - Índice: lista tipográfica con previsualización que sigue al cursor.
 * - Vista previa: el visual se abre en un panel con transición compartida (layoutId).
 */
export function Projects({ locale, t }: { locale: Locale; t: Dictionary }) {
  const [filter, setFilter] = useState<Filter>('all');
  const [view, setView] = useState<'grid' | 'index'>('grid');
  const [open, setOpen] = useState<string | null>(null);
  const reduce = useReducedMotion();

  const list = useMemo(() => (filter === 'all' ? projects : projects.filter((p) => p.type === filter)), [filter]);
  const counts = useMemo(() => {
    const c: Record<string, number> = { all: projects.length };
    for (const p of projects) c[p.type] = (c[p.type] ?? 0) + 1;
    return c;
  }, []);

  // Casos principales: los de mayor peso (xl/lg). Si el filtro no tiene ninguno, se destaca el primero.
  const featured = useMemo(() => {
    const f = list.filter((p) => p.size === 'xl' || p.size === 'lg').slice(0, 3);
    return f.length ? f : list.slice(0, 1);
  }, [list]);
  const rest = list.filter((p) => !featured.includes(p));
  const openProject = projects.find((p) => p.slug === open) ?? null;
  const number = (p: Project) => String(projects.indexOf(p) + 1).padStart(2, '0');

  return (
    <div className="section-y relative">
      <div className="container-x">
        <div className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <Eyebrow index="06">{t.projects.eyebrow}</Eyebrow>
            <h2 className="headline mt-6">
              <Lines text={t.projects.title} />
            </h2>
          </div>
          <p className="self-end leading-relaxed text-platinum lg:col-span-4 lg:col-start-9">{t.projects.intro}</p>
        </div>

        {/* Filtros + vista */}
        <div className="mt-12 flex flex-col gap-4 border-b border-line-strong pb-4 lg:flex-row lg:items-center lg:justify-between">
          <LayoutGroup id="project-filter">
            <div role="toolbar" aria-label={t.projects.labels.type} className="no-scrollbar -mx-[var(--gutter)] overflow-x-auto px-[var(--gutter)] lg:mx-0 lg:px-0">
              <div className="flex min-w-max gap-1">
                {filters.map((f) => (
                  <button
                    key={f}
                    type="button"
                    aria-pressed={filter === f}
                    onClick={() => setFilter(f)}
                    className={`relative flex h-10 items-center gap-2 px-4 text-sm transition-colors duration-300 ${filter === f ? 'text-ink' : 'text-platinum hover:text-mineral'}`}
                  >
                    {filter === f && <motion.span layoutId="project-pill" transition={{ duration: reduce ? 0 : 0.5, ease }} className="absolute inset-0 rounded-xs bg-mineral" />}
                    <span className="relative">{t.projects.filters[f]}</span>
                    <span className={`label relative tabular-nums ${filter === f ? 'text-ink/60' : 'text-platinum/70'}`}>{String(counts[f] ?? 0).padStart(2, '0')}</span>
                  </button>
                ))}
              </div>
            </div>
          </LayoutGroup>
          <div role="group" aria-label={`${t.projects.views.grid} / ${t.projects.views.index}`} className="flex shrink-0 gap-1 self-start lg:self-auto">
            {(['grid', 'index'] as const).map((v) => (
              <button
                key={v}
                type="button"
                aria-pressed={view === v}
                onClick={() => setView(v)}
                className={`flex h-9 items-center gap-2 rounded-xs border px-3 text-sm transition-colors ${view === v ? 'border-mineral text-mineral' : 'border-line text-platinum hover:text-mineral'}`}
              >
                {v === 'grid' ? <LayoutPanelTop size={15} strokeWidth={1.5} aria-hidden="true" /> : <List size={15} strokeWidth={1.5} aria-hidden="true" />}
                {t.projects.views[v]}
              </button>
            ))}
          </div>
        </div>
      </div>

      {view === 'index' ? (
        <ProjectIndex list={list} locale={locale} t={t} number={number} />
      ) : (
        <>
          {/* Casos principales */}
          <div className="container-x mt-6">
            <p className="label py-4 text-platinum">{t.projects.gallery.featured}</p>
            <AnimatePresence mode="popLayout" initial={false}>
              {featured.map((p, i) => (
                <FeatureCase key={p.slug} project={p} flip={i % 2 === 1} locale={locale} t={t} number={number(p)} onPreview={() => setOpen(p.slug)} hidden={open === p.slug} />
              ))}
            </AnimatePresence>
          </div>

          {rest.length > 0 && <Rail key={filter} list={rest} locale={locale} t={t} number={number} onPreview={setOpen} openSlug={open} />}
        </>
      )}

      <AnimatePresence>
        {openProject && <CasePreview key={openProject.slug} project={openProject} locale={locale} t={t} onClose={() => setOpen(null)} />}
      </AnimatePresence>
    </div>
  );
}

/* ---------------------------------------------------------------- Caso principal */
function FeatureCase({
  project,
  flip,
  locale,
  t,
  number,
  onPreview,
  hidden,
}: {
  project: Project;
  flip: boolean;
  locale: Locale;
  t: Dictionary;
  number: string;
  onPreview: () => void;
  hidden: boolean;
}) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 95%', 'start 35%'] });
  const reveal = useSpring(scrollYProgress, { stiffness: 80, damping: 22 });
  const clip = useTransform(reveal, [0, 1], reduce ? ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] : [flip ? 'inset(0% 0% 0% 30%)' : 'inset(0% 30% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const scale = useTransform(reveal, [0, 1], reduce ? [1, 1] : [1.15, 1]);
  const name = projectName(project, locale);

  return (
    <motion.article
      ref={ref}
      layout={!reduce}
      initial={reduce ? false : { opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={reduce ? undefined : { opacity: 0 }}
      transition={{ duration: 0.5 }}
      className="grid gap-6 border-t border-line py-8 lg:grid-cols-12 lg:gap-8 lg:py-12"
    >
      <button
        type="button"
        onClick={onPreview}
        className={`group relative block overflow-hidden lg:col-span-8 ${flip ? 'lg:order-2' : ''}`}
        aria-label={`${t.projects.preview.open}: ${name}`}
      >
        <motion.div style={{ clipPath: clip }} className="relative aspect-[16/10] overflow-hidden">
          <motion.div layoutId={reduce ? undefined : `visual-${project.slug}`} style={{ opacity: hidden ? 0 : 1 }} className="absolute inset-0">
            <motion.div style={{ scale }} className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.03]">
              <ProjectVisual project={project} alt={`${t.projects.labels.visualAlt}: ${name}`} sizes="(min-width: 1024px) 62vw, 100vw" />
            </motion.div>
          </motion.div>
        </motion.div>
        <span className="label absolute bottom-4 right-4 flex items-center gap-2 bg-ink/80 px-3 py-2 text-mineral opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100">
          <Eye size={14} aria-hidden="true" /> {t.projects.preview.open}
        </span>
      </button>

      <div className={`flex flex-col justify-between gap-8 lg:col-span-4 ${flip ? 'lg:order-1' : ''}`}>
        <div>
          <p className="label flex flex-wrap items-center gap-3 text-platinum">
            <span className="text-signal">{number}</span>
            <span>{t.projects.types[project.type]}</span>
            {project.inDevelopment && <span className="border border-signal/60 px-2 py-0.5 text-signal">{t.projects.labels.inDevelopment}</span>}
          </p>
          <h3 className="wide mt-5 text-[clamp(1.9rem,3.2vw,3rem)] font-semibold leading-[0.98] tracking-[-0.03em]">{name}</h3>
          <p className="mt-3 text-platinum">{project.category[locale]}</p>
          <p className="mt-6 max-w-[40ch] leading-relaxed">{project.summary[locale]}</p>
          {project.recognition && (
            <p className="mt-5 flex items-start gap-2 text-sm text-mineral/90">
              <Award size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-signal" />
              <span>
                {project.recognition[locale]}
                {project.teamRecognition && <span className="block text-platinum">{t.projects.labels.teamNote}</span>}
              </span>
            </p>
          )}
        </div>
        <a
          href={`/${locale}/work/${project.slug}`}
          className="group inline-flex items-center justify-between gap-4 border-t border-line-strong pt-4 text-[0.9375rem] font-medium"
        >
          {t.projects.labels.viewCase}
          <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className="transition-transform duration-500 group-hover:rotate-45" />
          <span className="sr-only">: {name}</span>
        </a>
      </div>
    </motion.article>
  );
}

/* ---------------------------------------------------------------- Carril horizontal */
function Rail({
  list,
  locale,
  t,
  number,
  onPreview,
  openSlug,
}: {
  list: Project[];
  locale: Locale;
  t: Dictionary;
  number: (p: Project) => string;
  onPreview: (slug: string) => void;
  openSlug: string | null;
}) {
  const ref = useRef<HTMLUListElement>(null);
  const reduce = useReducedMotion();
  const progress = useMotionValue(0);
  const drag = useRef<{ x: number; left: number; moved: boolean } | null>(null);

  useEffect(() => {
    const el = ref.current!;
    const onScroll = () => progress.set(el.scrollLeft / Math.max(1, el.scrollWidth - el.clientWidth));
    onScroll();
    el.addEventListener('scroll', onScroll, { passive: true });
    return () => el.removeEventListener('scroll', onScroll);
  }, [progress]);

  const step = (dir: 1 | -1) => ref.current?.scrollBy({ left: dir * ref.current.clientWidth * 0.7, behavior: reduce ? 'auto' : 'smooth' });

  // Arrastre con ratón (en táctil se usa el scroll nativo).
  const onDown = (e: ReactPointerEvent) => {
    if (e.pointerType !== 'mouse' || !ref.current) return;
    drag.current = { x: e.clientX, left: ref.current.scrollLeft, moved: false };
  };
  const onMove = (e: ReactPointerEvent) => {
    if (!drag.current || !ref.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 4) drag.current.moved = true;
    ref.current.scrollLeft = drag.current.left - dx;
  };
  const onUp = () => {
    setTimeout(() => (drag.current = null), 0);
  };

  return (
    <div className="mt-10">
      <div className="container-x flex items-end justify-between gap-4 pb-4">
        <p className="label text-platinum">
          {t.projects.gallery.more} <span className="text-mineral">· {String(list.length).padStart(2, '0')}</span>
        </p>
        <div className="flex items-center gap-3">
          <span className="label hidden text-platinum sm:inline">{t.projects.gallery.drag}</span>
          <button type="button" onClick={() => step(-1)} className="grid h-9 w-9 place-items-center rounded-xs border border-line-strong hover:border-mineral">
            <ArrowLeft size={15} aria-hidden="true" />
            <span className="sr-only">{t.projects.gallery.prev}</span>
          </button>
          <button type="button" onClick={() => step(1)} className="grid h-9 w-9 place-items-center rounded-xs border border-line-strong hover:border-mineral">
            <ArrowRight size={15} aria-hidden="true" />
            <span className="sr-only">{t.projects.gallery.next}</span>
          </button>
        </div>
      </div>

      <ul
        ref={ref}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerLeave={onUp}
        onClickCapture={(e) => {
          if (drag.current?.moved) {
            e.preventDefault();
            e.stopPropagation();
          }
        }}
        className="no-scrollbar flex cursor-grab snap-x snap-mandatory scroll-px-[var(--gutter)] gap-4 overflow-x-auto px-[var(--gutter)] pb-2 active:cursor-grabbing lg:snap-none"
      >
        {list.map((p, i) => {
          const name = projectName(p, locale);
          return (
            <motion.li
              key={p.slug}
              initial={reduce ? false : { opacity: 0, x: 60 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -5% 0px' }}
              transition={{ duration: 0.9, delay: Math.min(i, 4) * 0.07, ease }}
              className={`relative shrink-0 snap-start ${railWidth[p.size]}`}
            >
              <article className="group">
                <button type="button" onClick={() => onPreview(p.slug)} className={`relative block w-full overflow-hidden ${railAspect[p.size]}`} aria-label={`${t.projects.preview.open}: ${name}`}>
                  <motion.div layoutId={reduce ? undefined : `visual-${p.slug}`} style={{ opacity: openSlug === p.slug ? 0 : 1 }} className="absolute inset-0">
                    <div className="absolute inset-0 transition-transform duration-[1.2s] ease-[var(--ease-expo)] group-hover:scale-[1.04]">
                      <ProjectVisual project={p} alt={`${t.projects.labels.visualAlt}: ${name}`} sizes="(min-width: 640px) 36rem, 84vw" />
                    </div>
                  </motion.div>
                  <span className="label absolute bottom-3 right-3 flex items-center gap-2 bg-ink/80 px-2.5 py-1.5 text-mineral opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100">
                    <Eye size={13} aria-hidden="true" /> {t.projects.preview.open}
                  </span>
                </button>
                <div className="mt-4 flex items-start justify-between gap-4 border-t border-line pt-4">
                  <div className="min-w-0">
                    <p className="label flex flex-wrap gap-x-3 text-platinum">
                      <span className="text-signal">{number(p)}</span>
                      {t.projects.types[p.type]}
                    </p>
                    <h3 className="mt-2 text-[clamp(1.25rem,1.7vw,1.6rem)] font-semibold leading-tight tracking-[-0.02em]">{name}</h3>
                    <p className="mt-1 text-sm text-platinum">{p.category[locale]}</p>
                    {p.recognition && (
                      <p className="mt-2 flex items-center gap-1.5 text-xs text-mineral/85">
                        <Award size={13} aria-hidden="true" className="text-signal" /> {p.recognition[locale]}
                      </p>
                    )}
                  </div>
                  <a href={`/${locale}/work/${p.slug}`} className="grid h-10 w-10 shrink-0 place-items-center rounded-xs border border-line-strong transition-colors duration-500 hover:border-garnet hover:bg-garnet">
                    <ArrowUpRight size={17} strokeWidth={1.5} aria-hidden="true" />
                    <span className="sr-only">
                      {t.projects.labels.viewCase}: {name}
                    </span>
                  </a>
                </div>
              </article>
            </motion.li>
          );
        })}
        <li aria-hidden="true" className="w-px shrink-0" />
      </ul>

      <div className="container-x mt-6">
        <div aria-hidden="true" className="relative h-px bg-line-strong">
          <motion.span style={{ scaleX: progress }} className="absolute inset-0 origin-left bg-mineral" />
        </div>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- Índice con previsualización */
function ProjectIndex({ list, locale, t, number }: { list: Project[]; locale: Locale; t: Dictionary; number: (p: Project) => string }) {
  const [hover, setHover] = useState<Project | null>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 260, damping: 30 });
  const sy = useSpring(y, { stiffness: 260, damping: 30 });

  return (
    <div
      className="container-x relative mt-6"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        x.set(e.clientX - r.left);
        y.set(e.clientY - r.top);
      }}
      onMouseLeave={() => setHover(null)}
    >
      <ol>
        {list.map((p) => {
          const name = projectName(p, locale);
          return (
            <li key={p.slug} className="border-b border-line">
              <a
                href={`/${locale}/work/${p.slug}`}
                onMouseEnter={() => setHover(p)}
                onFocus={() => setHover(p)}
                onBlur={() => setHover(null)}
                className="group grid grid-cols-[2.5rem_1fr_auto] items-baseline gap-4 py-5 md:grid-cols-[3rem_1.4fr_1fr_12rem_auto]"
              >
                <span className="label text-signal">{number(p)}</span>
                <span className="text-[clamp(1.3rem,2.2vw,2rem)] font-semibold leading-tight tracking-[-0.025em] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">{name}</span>
                <span className="hidden text-platinum md:block">{p.category[locale]}</span>
                <span className="label hidden text-platinum md:block">{t.projects.types[p.type]}</span>
                <ArrowUpRight size={18} strokeWidth={1.5} aria-hidden="true" className="text-platinum transition-[transform,color] duration-500 group-hover:rotate-45 group-hover:text-mineral" />
              </a>
            </li>
          );
        })}
      </ol>

      {/* Previsualización flotante (solo con puntero fino) */}
      <AnimatePresence>
        {hover && !reduce && (
          <motion.div
            key="preview"
            aria-hidden="true"
            initial={{ opacity: 0, scale: 0.9, clipPath: 'inset(50% 0% 50% 0%)' }}
            animate={{ opacity: 1, scale: 1, clipPath: 'inset(0% 0% 0% 0%)' }}
            exit={{ opacity: 0, scale: 0.95, clipPath: 'inset(50% 0% 50% 0%)' }}
            transition={{ duration: 0.45, ease }}
            style={{ x: sx, y: sy }}
            className="pointer-events-none absolute left-0 top-0 z-10 hidden aspect-[4/3] w-[22rem] -translate-y-1/2 translate-x-8 overflow-hidden border border-line-strong [@media(hover:hover)]:lg:block"
          >
            <ProjectVisual key={hover.slug} project={hover} alt="" sizes="22rem" />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
