'use client';

import { motion, useTransform, type MotionValue } from 'motion/react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { chapterName, type JourneyItem } from '@/content/journey';

export type ChapterProps = {
  item: JourneyItem;
  index: number;
  locale: Locale;
  t: Dictionary;
  /** 0 → 1 a medida que el capítulo entra desde la derecha (scrub reversible). */
  enter: MotionValue<number>;
};

/** Segmento [a, b] del progreso de entrada, normalizado a 0 → 1. */
const useSeg = (mv: MotionValue<number>, a: number, b: number) => useTransform(mv, [a, b], [0, 1], { clamp: true });

/** Cabecera común: número grande + tipo de capítulo. Cada capítulo compone el resto a su manera. */
function Head({ index, kind, name, tone = 'dark', enter }: { index: number; kind: string; name: string; tone?: 'dark' | 'light'; enter: MotionValue<number> }) {
  const y = useTransform(enter, [0, 0.7], ['60%', '0%'], { clamp: true });
  const o = useSeg(enter, 0, 0.5);
  return (
    <header>
      <p className={`label flex items-center gap-3 ${tone === 'light' ? 'text-ink/65' : 'text-platinum'}`}>
        <span className={tone === 'light' ? 'text-garnet' : 'text-signal'}>{String(index + 1).padStart(2, '0')}</span>
        <span aria-hidden="true" className={`h-px w-6 ${tone === 'light' ? 'bg-ink/30' : 'bg-line-strong'}`} />
        {kind}
      </p>
      <h3 className="mt-5 overflow-hidden pb-[0.06em]">
        <motion.span style={{ y, opacity: o }} className="wide block text-[clamp(2rem,4.2vw,4.25rem)] font-semibold uppercase leading-[0.95] tracking-[-0.025em]">
          {name}
        </motion.span>
      </h3>
    </header>
  );
}

/* ---------------------------------------------------------------- 01 FAGREN ONE
   Origen: consultoría y estrategia. Una matriz estratégica 2×2 se traza y
   los ámbitos ocupan sus cuadrantes. */
export function ChapterFagren({ item, index, locale, t, enter }: ChapterProps) {
  const h = useSeg(enter, 0.1, 0.6);
  const v = useSeg(enter, 0.2, 0.7);
  const focus = item.focus?.[locale] ?? [];
  return (
    <div className="grid h-full gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-14">
      <div className="flex flex-col justify-between gap-8">
        <Head index={index} kind={t.journey.kinds[item.kind]} name={item.name} enter={enter} />
        <div>
          {item.role && <p className="text-lg font-semibold">{item.role[locale]}</p>}
          <p className="mt-3 max-w-[44ch] leading-relaxed text-platinum">{item.body[locale]}</p>
        </div>
      </div>
      <div className="relative min-h-[16rem] border border-line">
        <motion.span aria-hidden="true" style={{ scaleX: h }} className="absolute inset-x-0 top-1/2 h-px origin-left bg-line-strong" />
        <motion.span aria-hidden="true" style={{ scaleY: v }} className="absolute inset-y-0 left-1/2 w-px origin-top bg-line-strong" />
        <ul className="grid h-full grid-cols-2 grid-rows-2">
          {focus.slice(0, 4).map((f, i) => (
            <Quadrant key={f} label={f} i={i} enter={enter} />
          ))}
        </ul>
      </div>
    </div>
  );
}

function Quadrant({ label, i, enter }: { label: string; i: number; enter: MotionValue<number> }) {
  const o = useSeg(enter, 0.35 + i * 0.12, 0.6 + i * 0.12);
  const y = useTransform(o, [0, 1], [12, 0]);
  return (
    <motion.li style={{ opacity: o, y }} className="flex flex-col justify-between p-4 lg:p-6">
      <span className="label text-platinum">{['A', 'B', 'C', 'D'][i]}</span>
      <span className={`text-[clamp(1rem,1.4vw,1.3rem)] font-medium leading-tight ${i === 0 ? 'text-signal' : ''}`}>{label}</span>
    </motion.li>
  );
}

/* ---------------------------------------------------------------- 02 MAIA
   Convergencia: tres ejes horizontales se unen en un mismo punto.
   Capítulo principal, sobre borgoña y con la fecha confirmada como dato protagonista. */
export function ChapterMaia({ item, index, locale, t, enter }: ChapterProps) {
  const draw = useSeg(enter, 0.15, 0.75);
  const dateClip = useTransform(enter, [0.3, 0.8], ['inset(0 100% 0 0)', 'inset(0 0% 0 0)'], { clamp: true });
  const axes = ['BUSINESS', 'TECHNOLOGY', 'CREATIVITY'];
  return (
    <div className="grid h-full gap-10 lg:grid-cols-12 lg:gap-8">
      <div className="flex flex-col justify-between gap-8 lg:col-span-5">
        <Head index={index} kind={`${t.journey.kinds[item.kind]} · ${item.role?.[locale] ?? ''}`} name={item.name} enter={enter} />
        <div>
          <motion.p style={{ clipPath: dateClip }} className="wide text-[clamp(2.2rem,4.4vw,4.2rem)] font-semibold leading-none tracking-[-0.03em] tabular-nums">
            13.03.2025
          </motion.p>
          <p className="label mt-3 text-mineral/80">{t.journey.founded}</p>
          <p className="mt-6 max-w-[46ch] leading-relaxed text-mineral/85">{item.body[locale]}</p>
        </div>
      </div>

      <div className="flex flex-col justify-between gap-8 lg:col-span-7">
        {/* Convergencia de los tres ejes */}
        <div className="relative">
          <svg viewBox="0 0 600 180" className="h-auto w-full" aria-hidden="true">
            {[20, 90, 160].map((y, i) => (
              <motion.path
                key={y}
                d={`M0 ${y} H300 L520 90`}
                fill="none"
                stroke={i === 1 ? '#eceae4' : 'rgb(236 234 228 / 0.45)'}
                strokeWidth="1.2"
                style={{ pathLength: draw }}
              />
            ))}
            <motion.path d="M520 90 H600" stroke="#e0628c" strokeWidth="2.5" style={{ pathLength: draw }} />
            <rect x="514" y="84" width="12" height="12" fill="#b0234f" />
          </svg>
          {axes.map((a, i) => (
            <span key={a} className="label absolute left-0 -translate-y-[130%] text-mineral/80" style={{ top: `${((20 + i * 70) / 180) * 100}%` }}>
              {a}
            </span>
          ))}
        </div>

        {item.activities && (
          <div>
            <p className="label text-mineral/80">{t.journey.activities}</p>
            <ul className="mt-3 grid grid-cols-1 border-t border-mineral/25 sm:grid-cols-2">
              {item.activities[locale].map((a, i) => (
                <Activity key={a} label={a} i={i} enter={enter} />
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}

function Activity({ label, i, enter }: { label: string; i: number; enter: MotionValue<number> }) {
  const o = useSeg(enter, 0.4 + i * 0.05, 0.7 + i * 0.05);
  return (
    <motion.li style={{ opacity: o }} className="flex items-baseline gap-3 border-b border-mineral/15 py-2.5 sm:odd:pr-4">
      <span className="label text-mineral/60">{String(i + 1).padStart(2, '0')}</span>
      <span>{label}</span>
    </motion.li>
  );
}

/* ---------------------------------------------------------------- 03 TECNOLÓGICO DE MONTERREY
   Formación: página clara (blanco mineral), columnas de documento académico. */
export function ChapterTec({ item, index, locale, t, enter }: ChapterProps) {
  const cols = useSeg(enter, 0.1, 0.6);
  const titleX = useTransform(enter, [0.2, 0.9], ['8%', '0%'], { clamp: true });
  return (
    <div className="relative flex h-full flex-col justify-between gap-10 text-ink">
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-6">
        {Array.from({ length: 6 }).map((_, i) => (
          <motion.span key={i} style={{ scaleY: cols }} className="origin-top border-l border-ink/10 first:border-l-0" />
        ))}
      </div>
      <div className="relative">
        <Head index={index} kind={t.journey.kinds[item.kind]} name={item.name} tone="light" enter={enter} />
      </div>
      <div className="relative">
        <motion.p style={{ x: titleX }} className="max-w-[16ch] text-[clamp(1.8rem,3.2vw,3.1rem)] font-semibold leading-[1.02] tracking-[-0.03em]">
          {item.role?.[locale]}
        </motion.p>
        <p className="mt-5 max-w-[40ch] leading-relaxed text-ink/75">{item.body[locale]}</p>
      </div>
    </div>
  );
}

/* ---------------------------------------------------------------- 04 SUUT
   Operación: un flujo de procesos cuyas barras de avance se completan en secuencia. */
export function ChapterSuut({ item, index, locale, t, enter }: ChapterProps) {
  const focus = item.focus?.[locale] ?? [];
  return (
    <div className="grid h-full gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
      <div className="flex flex-col justify-between gap-8">
        <Head index={index} kind={t.journey.kinds[item.kind]} name={item.name} enter={enter} />
        <p className="max-w-[44ch] leading-relaxed text-platinum">{item.body[locale]}</p>
      </div>
      <div className="flex flex-col justify-end">
        <p className="label text-platinum">{t.journey.focus}</p>
        <ol className="mt-3 border-t border-line-strong">
          {focus.map((f, i) => (
            <ProcessRow key={f} label={f} i={i} enter={enter} />
          ))}
        </ol>
        {item.project && (
          <a href={`/${locale}/work/${item.project}`} className="label group mt-6 inline-flex items-center gap-2 self-start text-mineral">
            {t.journey.related}
            <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:rotate-45" />
          </a>
        )}
      </div>
    </div>
  );
}

function ProcessRow({ label, i, enter }: { label: string; i: number; enter: MotionValue<number> }) {
  const fill = useSeg(enter, 0.25 + i * 0.1, 0.5 + i * 0.1);
  return (
    <li className="relative grid grid-cols-[2.5rem_1fr] items-center border-b border-line py-3.5">
      <span className="label text-signal">{String(i + 1).padStart(2, '0')}</span>
      <span className="text-[clamp(1rem,1.3vw,1.2rem)]">{label}</span>
      <motion.span aria-hidden="true" style={{ scaleX: fill }} className="absolute inset-x-0 -bottom-px h-px origin-left bg-garnet" />
    </li>
  );
}

/* ---------------------------------------------------------------- 05 COPARMEX
   Participación institucional: estructura organizacional con conexiones ortogonales. */
export function ChapterCoparmex({ item, index, locale, t, enter }: ChapterProps) {
  const draw = useSeg(enter, 0.2, 0.7);
  const focus = item.focus?.[locale] ?? [];
  return (
    <div className="grid h-full gap-10 lg:grid-cols-2 lg:gap-14">
      <div className="flex flex-col justify-between gap-8">
        <Head index={index} kind={t.journey.kinds[item.kind]} name={item.name} enter={enter} />
        <div>
          {item.role && <p className="text-lg font-semibold">{item.role[locale]}</p>}
          <p className="mt-3 max-w-[44ch] leading-relaxed text-mineral/80">{item.body[locale]}</p>
        </div>
      </div>
      <div className="flex flex-col justify-center">
        <div className="mx-auto w-full max-w-md">
          <div className="mx-auto w-fit border border-mineral/40 px-4 py-2.5">
            <span className="wide text-sm font-semibold tracking-[0.04em]">COPARMEX</span>
          </div>
          <svg viewBox="0 0 400 60" className="h-12 w-full" preserveAspectRatio="none" aria-hidden="true">
            <motion.path d="M200 0 V30 M50 30 H350 M50 30 V60 M150 30 V60 M250 30 V60 M350 30 V60" fill="none" stroke="rgb(236 234 228 / 0.45)" strokeWidth="1" vectorEffect="non-scaling-stroke" style={{ pathLength: draw }} />
          </svg>
          <ul className="grid grid-cols-2 gap-2 sm:grid-cols-4">
            {focus.map((f, i) => (
              <OrgNode key={f} label={f} i={i} enter={enter} />
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

function OrgNode({ label, i, enter }: { label: string; i: number; enter: MotionValue<number> }) {
  const o = useSeg(enter, 0.45 + i * 0.07, 0.7 + i * 0.07);
  return (
    <motion.li style={{ opacity: o }} className="min-h-[5.5rem] border border-mineral/20 bg-ink/40 p-3 text-[0.8125rem] leading-snug">
      {label}
    </motion.li>
  );
}

/* ---------------------------------------------------------------- 06 CONSTRUYENDO EL FUTURO
   Horizonte abierto: una línea se extiende hasta salir del encuadre. */
export function ChapterFuture({ item, index, locale, t, enter }: ChapterProps) {
  const line = useSeg(enter, 0.15, 0.8);
  const focus = item.focus?.[locale] ?? [];
  return (
    <div className="flex h-full flex-col justify-between gap-10">
      <Head index={index} kind={t.journey.kinds[item.kind]} name={chapterName(item, locale)} enter={enter} />
      <div>
        <p className="max-w-[52ch] text-[clamp(1.1rem,1.5vw,1.35rem)] leading-relaxed">{item.body[locale]}</p>
        <div className="relative mt-10">
          <motion.span aria-hidden="true" style={{ scaleX: line }} className="absolute left-0 right-[-50vw] top-0 h-px origin-left bg-mineral/50" />
          <ol className="grid grid-cols-2 gap-x-6 pt-5 sm:grid-cols-4">
            {focus.map((f, i) => (
              <FutureItem key={f} label={f} i={i} enter={enter} />
            ))}
          </ol>
        </div>
        <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3">
          <a href={`/${locale}#proyectos`} className="group inline-flex items-center gap-3 text-[0.9375rem] font-medium">
            {t.journey.toProjects}
            <ArrowRight size={16} aria-hidden="true" className="transition-transform group-hover:translate-x-1" />
          </a>
          {item.project && (
            <a href={`/${locale}/work/${item.project}`} className="group inline-flex items-center gap-2 text-[0.9375rem] text-platinum hover:text-mineral">
              Orbit Nexus
              <ArrowUpRight size={15} aria-hidden="true" className="transition-transform group-hover:rotate-45" />
            </a>
          )}
        </div>
      </div>
    </div>
  );
}

function FutureItem({ label, i, enter }: { label: string; i: number; enter: MotionValue<number> }) {
  const o = useSeg(enter, 0.35 + i * 0.1, 0.6 + i * 0.1);
  const x = useTransform(o, [0, 1], [24, 0]);
  return (
    <motion.li style={{ opacity: o, x }} className="py-2">
      <span className="label block text-signal">→ {String(i + 1).padStart(2, '0')}</span>
      <span className="mt-2 block text-[clamp(1rem,1.3vw,1.2rem)] font-medium leading-snug">{label}</span>
    </motion.li>
  );
}
