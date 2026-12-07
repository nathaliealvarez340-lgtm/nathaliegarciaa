'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, useScroll, useSpring, useTransform } from 'motion/react';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { person } from '@/lib/site';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { LightButton } from '@/components/ui/LightButton';
import { LiveClock } from '@/components/ui/LiveClock';

const ease = [0.16, 1, 0.3, 1] as const;
const CYCLE = 4200;

/**
 * Hero equilibrado: nombre a escala contenida, lema con tipografía cinética
 * (el tracking se asienta) y los tres ejes como un índice activo que rota solo.
 * Profundidad con parallax controlado: el nombre y el índice se desplazan a velocidades distintas.
 */
export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const smooth = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });
  const nameY = useTransform(smooth, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-18%']);
  const axesY = useTransform(smooth, [0, 1], reduce ? ['0%', '0%'] : ['0%', '-6%']);
  const gridOpacity = useTransform(smooth, [0, 0.8], [1, 0]);

  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (reduce || paused) return;
    const id = window.setInterval(() => setActive((a) => (a + 1) % 3), CYCLE);
    return () => window.clearInterval(id);
  }, [reduce, paused]);

  const line = (delay: number) => ({
    initial: reduce ? false : { y: '105%' },
    animate: { y: '0%' },
    transition: { duration: 1.2, delay, ease },
  });

  return (
    <section ref={ref} id="inicio" aria-label={t.nav.home} className="relative flex min-h-[100svh] flex-col overflow-hidden pt-20 lg:pt-24">
      {/* Retícula de 12 columnas: estructura visible, no decoración */}
      <motion.div
        aria-hidden="true"
        style={{ opacity: gridOpacity }}
        className="container-x pointer-events-none absolute inset-x-0 top-0 bottom-0 [mask-image:linear-gradient(180deg,transparent,#000_20%,#000_70%,transparent)]"
      >
        <div className="rule-grid h-full w-full opacity-60" />
      </motion.div>

      <div className="container-x relative flex flex-1 flex-col">
        {/* Metadatos */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.1 }}
          className="label flex items-center justify-between gap-4 border-b border-line py-4 text-platinum"
        >
          <span className="hidden sm:inline">{t.hero.edition}</span>
          <span className="flex w-full items-center justify-between gap-3 whitespace-nowrap sm:w-auto sm:justify-start">
            <span>{t.hero.location}</span>
            <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
            <span className="tabular-nums text-mineral">
              <LiveClock />
            </span>
          </span>
        </motion.div>

        <div className="grid flex-1 content-center gap-12 py-12 lg:grid-cols-12 lg:gap-6 lg:py-16">
          {/* Nombre, lema y propuesta */}
          <motion.div style={{ y: nameY }} className="lg:col-span-8">
            <h1 className="wide font-semibold uppercase leading-[0.92] tracking-[-0.025em] text-[clamp(2.5rem,7.1vw,7rem)]">
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" {...line(0.15)}>
                  Nathalie
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-[0.04em]">
                <motion.span className="block" {...line(0.27)}>
                  Garcia A.
                </motion.span>
              </span>
            </h1>

            <div className="mt-8 flex items-center gap-4 lg:mt-10">
              <motion.span
                aria-hidden="true"
                initial={reduce ? false : { scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: 1, delay: 0.7, ease }}
                className="h-[3px] w-10 origin-left bg-garnet sm:w-14"
              />
              <motion.p
                initial={reduce ? false : { opacity: 0, letterSpacing: '0.6em' }}
                animate={{ opacity: 1, letterSpacing: '0.14em' }}
                transition={{ duration: 1.6, delay: 0.6, ease }}
                className="whitespace-nowrap text-[clamp(0.95rem,1.55vw,1.35rem)] font-semibold uppercase"
              >
                {person.tagline}
              </motion.p>
            </div>

            <motion.p
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 0.9, ease }}
              className="mt-8 max-w-[38ch] text-[clamp(1.05rem,1.35vw,1.25rem)] leading-relaxed text-platinum"
            >
              {t.hero.lede}
            </motion.p>

            <motion.div
              initial={reduce ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 1.1, delay: 1.05, ease }}
              className="mt-9 flex flex-wrap gap-3"
            >
              <LightButton href={`/${locale}#proyectos`} variant="primary" icon={<ArrowDownRight size={17} strokeWidth={1.6} />}>
                {t.hero.ctaWork}
              </LightButton>
              <LightButton href={`/${locale}#contacto`} icon={<ArrowRight size={17} strokeWidth={1.6} />}>
                {t.hero.ctaConnect}
              </LightButton>
            </motion.div>
          </motion.div>

          {/* Índice de ejes: BUSINESS. TECHNOLOGY. CREATIVITY. */}
          <motion.div style={{ y: axesY }} className="self-end lg:col-span-4">
            <p className="label mb-4 text-platinum">{t.hero.axesLabel}</p>
            <p className="sr-only">BUSINESS. TECHNOLOGY. CREATIVITY.</p>
            <ol
              className="border-t border-line-strong"
              onMouseLeave={() => setPaused(false)}
              onBlur={() => setPaused(false)}
            >
              {t.hero.axes.map((axis, i) => {
                const on = reduce || active === i;
                return (
                  <motion.li
                    key={axis.name}
                    initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
                    animate={{ clipPath: 'inset(0 0% 0 0)' }}
                    transition={{ duration: 1.1, delay: 0.55 + i * 0.12, ease: [0.7, 0, 0.2, 1] }}
                    className="relative border-b border-line"
                  >
                    <button
                      type="button"
                      onMouseEnter={() => {
                        setPaused(true);
                        setActive(i);
                      }}
                      onFocus={() => {
                        setPaused(true);
                        setActive(i);
                      }}
                      onClick={() => setActive(i)}
                      aria-pressed={active === i}
                      className="grid w-full grid-cols-[2.25rem_1fr] items-baseline gap-x-2 py-4 text-left"
                    >
                      <span className={`label transition-colors duration-500 ${on ? 'text-signal' : 'text-platinum/70'}`}>{String(i + 1).padStart(2, '0')}</span>
                      <span
                        aria-hidden="true"
                        className={`wide text-[clamp(1.35rem,2.1vw,1.9rem)] font-semibold leading-none tracking-[-0.02em] transition-colors duration-500 ${
                          on ? 'text-mineral' : 'text-platinum/60'
                        }`}
                      >
                        {axis.name}.
                      </span>
                      <span
                        className={`col-start-2 grid transition-[grid-template-rows,opacity] duration-500 ease-[var(--ease-expo)] ${
                          on ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <span className="overflow-hidden">
                          <span className="block pt-2 text-sm leading-snug text-platinum">{axis.note}</span>
                        </span>
                      </span>
                    </button>
                    {/* Progreso del ciclo automático */}
                    <span aria-hidden="true" className="absolute inset-x-0 -bottom-px h-px overflow-hidden">
                      {!reduce && active === i && (
                        <motion.span
                          key={`${i}-${paused}`}
                          initial={{ scaleX: 0 }}
                          animate={{ scaleX: 1 }}
                          transition={{ duration: paused ? 0.4 : CYCLE / 1000, ease: 'linear' }}
                          className="block h-full origin-left bg-garnet"
                        />
                      )}
                    </span>
                  </motion.li>
                );
              })}
            </ol>
          </motion.div>
        </div>

        {/* Pie del hero */}
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.2 }}
          className="label flex flex-wrap items-center justify-between gap-x-6 gap-y-2 border-t border-line py-4 text-platinum"
        >
          <span className="flex flex-wrap gap-x-6 gap-y-1">
            <span>{t.hero.founder}</span>
            <span>{t.hero.study}</span>
          </span>
          <a href={`/${locale}#perfil`} className="group flex items-center gap-3 text-mineral">
            {t.hero.scroll}
            <span aria-hidden="true" className="relative block h-4 w-px overflow-hidden bg-line-strong">
              <span className="absolute inset-x-0 top-0 h-1/2 bg-mineral transition-transform duration-700 group-hover:translate-y-full" />
            </span>
          </a>
        </motion.div>
      </div>
    </section>
  );
}
