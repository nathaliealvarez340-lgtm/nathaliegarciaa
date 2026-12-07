'use client';

import { useRef, useState } from 'react';
import { motion, useMotionValueEvent, useScroll, useSpring, useTransform } from 'motion/react';
import { CornerDownLeft } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Lines } from '@/components/motion/Lines';

/**
 * Metodología como diagrama funcional: cuatro etapas en secuencia, una línea de avance ligada
 * al scroll que activa cada etapa al alcanzarla, y un retorno que conecta Evolucionar con Comprender.
 * Al seleccionar una etapa se destacan la etapa que la alimenta y la que recibe su resultado.
 */
export function Method({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 70%'] });
  const fill = useSpring(scrollYProgress, { stiffness: 90, damping: 24 });
  const loop = useTransform(fill, [0.82, 1], reduce ? [1, 1] : [0, 1]);
  const [reached, setReached] = useState(reduce ? 4 : 0);
  const [focus, setFocus] = useState<number | null>(null);
  const steps = t.method.steps;

  useMotionValueEvent(fill, 'change', (v) => {
    const r = Math.min(4, Math.floor(v * 4 + 0.15));
    if (r !== reached) setReached(r);
  });

  const isOn = (i: number) => reduce || i < reached;
  const related = (i: number) => focus !== null && (i === focus || i === (focus + 3) % 4 || i === (focus + 1) % 4);

  return (
    <div ref={ref} className="container-x section-y">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <Eyebrow index="04">{t.method.eyebrow}</Eyebrow>
          <h2 className="headline mt-6">
            <Lines text={t.method.title} />
          </h2>
        </div>
        <p className="self-end leading-relaxed text-platinum lg:col-span-5 lg:col-start-8">{t.method.intro}</p>
      </div>

      <div className="relative mt-16" onMouseLeave={() => setFocus(null)}>
        {/* Línea de avance (escritorio: horizontal / móvil: vertical) */}
        <div aria-hidden="true" className="absolute left-[7px] top-2 bottom-24 w-px bg-line-strong md:inset-x-0 md:bottom-auto md:left-0 md:top-[7px] md:h-px md:w-auto">
          <motion.span style={{ scaleX: reduce ? 1 : fill }} className="absolute inset-0 hidden origin-left bg-garnet md:block" />
          <motion.span style={{ scaleY: reduce ? 1 : fill }} className="absolute inset-0 origin-top bg-garnet md:hidden" />
        </div>

        <ol className="relative grid gap-10 md:grid-cols-4 md:gap-6">
          {steps.map((s, i) => {
            const on = isOn(i);
            const dim = focus !== null && !related(i);
            return (
              <li key={s.name} className={`relative pl-8 transition-opacity duration-500 md:pl-0 ${dim ? 'opacity-35' : 'opacity-100'}`}>
                <button
                  type="button"
                  onMouseEnter={() => setFocus(i)}
                  onFocus={() => setFocus(i)}
                  onBlur={() => setFocus(null)}
                  aria-describedby={`method-${i}`}
                  className="block w-full text-left"
                >
                  <span
                    aria-hidden="true"
                    className={`absolute left-0 top-0 h-[15px] w-[15px] border transition-colors duration-500 md:relative md:block ${
                      on ? 'border-garnet bg-garnet' : 'border-line-strong bg-ink'
                    } ${focus === i ? 'outline outline-1 outline-offset-4 outline-mineral/60' : ''}`}
                  />
                  <span className="label mt-0 block text-platinum md:mt-8">
                    {t.method.stage} {String(i + 1).padStart(2, '0')}
                  </span>
                  <span className={`wide mt-3 block text-[clamp(1.5rem,2.2vw,2.1rem)] font-semibold leading-none tracking-[-0.02em] transition-colors duration-500 ${on ? 'text-mineral' : 'text-platinum/60'}`}>
                    {s.name}
                  </span>
                </button>
                <p id={`method-${i}`} className="mt-4 max-w-[30ch] leading-relaxed text-platinum">
                  {s.body}
                </p>
                {i < steps.length - 1 && (
                  <span aria-hidden="true" className="label mt-5 hidden text-platinum/70 md:block">
                    → {steps[i + 1].name}
                  </span>
                )}
              </li>
            );
          })}
        </ol>

        {/* Retorno: Evolucionar → Comprender */}
        <div className="relative mt-12 md:mt-14">
          <svg viewBox="0 0 1000 40" preserveAspectRatio="none" className="hidden h-10 w-full md:block" aria-hidden="true">
            <path d="M762 0 V30 H5 V0" fill="none" stroke="rgb(236 234 228 / 0.15)" strokeWidth="1" vectorEffect="non-scaling-stroke" />
            <motion.path
              d="M762 0 V30 H5 V0"
              fill="none"
              stroke="#e0628c"
              strokeWidth="1.5"
              vectorEffect="non-scaling-stroke"
              style={{ pathLength: loop }}
            />
          </svg>
          <p className="label flex items-center gap-2 text-mineral md:mt-3">
            <CornerDownLeft size={14} aria-hidden="true" className="text-signal" />
            {t.method.loop}
          </p>
        </div>
      </div>
    </div>
  );
}
