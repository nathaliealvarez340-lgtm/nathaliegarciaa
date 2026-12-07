'use client';

import { useRef } from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { ArrowDownRight, ArrowRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { LightField } from '@/components/visuals/LightField';
import { SplitText } from '@/components/motion/SplitText';
import { LightButton } from '@/components/ui/LightButton';
import { LiveClock } from '@/components/ui/LiveClock';

const ease = [0.16, 1, 0.3, 1] as const;

export function Hero({ locale, t }: { locale: Locale; t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '-22%']);
  const opacity = useTransform(scrollYProgress, [0, 0.75], [1, reduce ? 1 : 0]);
  const scale = useTransform(scrollYProgress, [0, 1], [1, reduce ? 1 : 0.94]);
  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', reduce ? '0%' : '18%']);

  const fade = (delay: number) =>
    reduce ? {} : { initial: { opacity: 0, y: 24 }, animate: { opacity: 1, y: 0 }, transition: { duration: 1.2, delay, ease } };

  return (
    <section ref={ref} id="inicio" aria-labelledby="hero-title" className="relative isolate flex min-h-[100svh] flex-col overflow-hidden">
      {/* Fondo cinematográfico */}
      <motion.div style={{ y: bgY }} aria-hidden="true" className="absolute inset-0 -z-10">
        <div className="absolute inset-0 bg-[linear-gradient(180deg,#050505_0%,#0b0510_55%,#050505_100%)]" />
        <div className="grid-lines absolute inset-0 bg-[size:calc(100%/12)_8rem] opacity-40 [mask-image:linear-gradient(180deg,transparent,#000_40%,transparent_92%)]" />
        <div className="absolute inset-x-0 top-[38%] h-[45%] bg-[linear-gradient(180deg,transparent,rgb(140_32_174/0.16)_45%,rgb(202_18_97/0.1)_70%,transparent)]" />
        <LightField className="absolute inset-0 h-full w-full" band={0.66} />
        <div className="absolute inset-0 bg-[linear-gradient(90deg,#050505_0%,transparent_22%,transparent_78%,#050505_100%)]" />
      </motion.div>

      <motion.div style={{ y, opacity, scale }} className="container-x relative flex flex-1 flex-col pb-8 pt-24 lg:pt-28">
        {/* Fila editorial superior */}
        <motion.div {...fade(0.1)} className="label flex items-center justify-between gap-6 border-t border-line pt-4 text-mute">
          <span>{t.hero.kicker}</span>
          <span className="hidden md:inline">§00 — {t.hero.edition}</span>
          <span className="hidden items-center gap-2 sm:flex">
            <span aria-hidden="true" className="animate-pulse-dot h-1.5 w-1.5 bg-magenta" />
            {t.hero.location} · <LiveClock />
          </span>
        </motion.div>

        {/* Nombre */}
        <h1 id="hero-title" className="mt-[7vh] sm:mt-[5vh]">
          <span className="sr-only">Nathalie Garcia A. — MAKE IT UNSTOPPABLE.</span>
          <span aria-hidden="true" className="block">
            <SplitText
              text="NATHALIE"
              by="chars"
              immediate
              delay={0.25}
              className="block font-sans text-[min(19vw,24vh)] sm:text-[min(16.5vw,22vh)] lg:text-[clamp(3.6rem,min(14.2vw,24vh),17rem)] font-semibold leading-[0.82] tracking-[-0.055em]"
            />
            <span className="mt-[0.06em] flex items-end justify-end gap-[3vw]">
              <motion.span
                {...fade(1.1)}
                className="label mb-[1.4vw] hidden max-w-[14rem] border-l border-line-strong pl-4 leading-relaxed text-mute md:block"
              >
                {t.hero.founder}
                <br />
                {t.hero.location}
              </motion.span>
              <SplitText
                text="Garcia A."
                by="chars"
                immediate
                delay={0.55}
                className="block pr-[0.04em] font-serif text-[min(19vw,24vh)] sm:text-[min(16.5vw,22vh)] lg:text-[clamp(3.6rem,min(14.2vw,24vh),17rem)] italic leading-[0.82] tracking-[-0.03em]"
              />
            </span>
          </span>
        </h1>

        {/* Tagline cinético */}
        <div className="mt-[4vh] flex items-center gap-4 sm:gap-6" aria-hidden="true">
          <motion.span
            initial={reduce ? false : { scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.4, delay: 1, ease }}
            className="h-px w-[8vw] min-w-10 origin-left bg-[image:var(--grad-brand)]"
          />
          <span className="relative overflow-hidden">
            <SplitText
              text="MAKE IT UNSTOPPABLE."
              by="chars"
              immediate
              delay={1.1}
              stagger={0.025}
              className="block font-sans text-[clamp(1.05rem,2.6vw,2.4rem)] font-medium tracking-[0.18em]"
            />
            {!reduce && (
              <motion.span
                initial={{ x: '-120%' }}
                animate={{ x: '320%' }}
                transition={{ duration: 2.6, delay: 2, repeat: Infinity, repeatDelay: 5, ease: [0.65, 0, 0.35, 1] }}
                className="absolute inset-y-0 left-0 w-1/3 bg-[linear-gradient(100deg,transparent,rgb(209_67_133/0.55),transparent)] mix-blend-screen"
              />
            )}
          </span>
        </div>

        {/* Pie del hero */}
        <div className="mt-auto grid gap-8 pt-10 md:grid-cols-[1fr_auto] md:items-end lg:grid-cols-[auto_1fr_auto]">
          <ul className="flex flex-wrap gap-x-5 gap-y-1 font-serif text-[clamp(1.5rem,2.6vw,2.4rem)] leading-none">
            {t.hero.disciplines.map((d, i) => (
              <motion.li key={d} {...fade(1.4 + i * 0.12)} className={i === 1 ? 'italic text-rose' : ''}>
                {d}
              </motion.li>
            ))}
          </ul>
          <motion.div {...fade(1.7)} className="grid max-w-md gap-6 lg:justify-self-center">
            <p className="text-[0.98rem] leading-relaxed text-mute">{t.hero.lede}</p>
            <div className="flex flex-wrap gap-3">
              <LightButton href={`/${locale}#proyectos`} variant="primary" icon={<ArrowDownRight size={16} strokeWidth={1.6} aria-hidden="true" />}>
                {t.hero.ctaWork}
              </LightButton>
              <LightButton href={`/${locale}#contacto`} icon={<ArrowRight size={16} strokeWidth={1.6} aria-hidden="true" />}>
                {t.hero.ctaConnect}
              </LightButton>
            </div>
          </motion.div>
          <motion.a
            {...fade(2)}
            href={`/${locale}#perfil`}
            className="label hidden items-center gap-3 text-mute transition-colors hover:text-paper lg:flex lg:flex-col"
          >
            <span className="[writing-mode:vertical-rl]">{t.hero.scroll}</span>
            <span aria-hidden="true" className="relative h-16 w-px overflow-hidden bg-line">
              <span className="animate-scroll-cue absolute inset-0 bg-[linear-gradient(180deg,transparent,#ca1261)]" />
            </span>
          </motion.a>
        </div>
      </motion.div>

      {/* Fundido hacia la siguiente sección (que entra con una máscara animada) */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-40 bg-[linear-gradient(180deg,transparent,#050505)]" />
    </section>
  );
}
