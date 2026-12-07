'use client';

import { useRef, useState } from 'react';
import {AnimatePresence, motion, useMotionValueEvent, useScroll, useTransform} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import type { Dictionary } from '@/i18n/types';
import { SplitText } from '@/components/motion/SplitText';
import { Eyebrow } from '@/components/ui/Eyebrow';

/**
 * Metodología como narrativa de scroll: una línea de conexión se dibuja
 * entre las cuatro etapas mientras la sección permanece fija (escritorio).
 * En móvil se presenta como un recorrido vertical sin fijación.
 */
export function Method({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });
  const draw = useTransform(scrollYProgress, [0.05, 0.9], reduce ? [1, 1] : [0, 1]);
  useMotionValueEvent(scrollYProgress, 'change', (v) => setStep(Math.min(3, Math.max(0, Math.floor(v * 4.2 - 0.1)))));
  const steps = t.method.steps;

  // Puntos de anclaje de la curva (viewBox 1000 × 300).
  const points = [
    [60, 230],
    [360, 170],
    [640, 120],
    [940, 50],
  ];

  return (
    <div className="relative">
      {/* ---------- Escritorio: narrativa fija ---------- */}
      <div ref={ref} className="relative hidden h-[320vh] lg:block">
        <div className="sticky top-0 flex h-screen flex-col justify-center overflow-hidden">
          <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,transparent,rgb(140_32_174/0.08)_50%,transparent)]" />
          <div className="container-x relative grid grid-cols-12 gap-8">
            <div className="col-span-5">
              <Eyebrow index="05">{t.method.eyebrow}</Eyebrow>
              <h2 className="display mt-8 text-[clamp(3rem,5.6vw,5.6rem)]">
                <SplitText text={t.method.title} />
              </h2>
            </div>
            <div className="col-span-6 col-start-7 self-end">
              <div className="relative h-56 overflow-hidden">
                <AnimatePresence mode="popLayout" initial={false}>
                  <motion.div
                    key={step}
                    initial={reduce ? false : { y: '100%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    exit={reduce ? undefined : { y: '-100%', opacity: 0 }}
                    transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0"
                    aria-live="polite"
                  >
                    <p className="label text-rose">0{step + 1} / 04</p>
                    <p className="mt-3 font-sans text-[clamp(3rem,5vw,5rem)] font-semibold uppercase leading-none tracking-[-0.05em]">
                      {steps[step].name}
                    </p>
                    <p className="mt-4 max-w-md text-lg leading-relaxed text-mute">{steps[step].body}</p>
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </div>

          <div className="container-x relative mt-16">
            <svg viewBox="0 0 1000 300" className="h-auto w-full overflow-visible" aria-hidden="true">
              <defs>
                <linearGradient id="mz" x1="0" x2="1">
                  <stop offset="0" stopColor="#8c20ae" />
                  <stop offset="0.6" stopColor="#ca1261" />
                  <stop offset="1" stopColor="#d14385" />
                </linearGradient>
              </defs>
              <path d="M60 230 C 200 230, 240 170, 360 170 S 520 120, 640 120 S 820 50, 940 50" fill="none" stroke="rgb(245 245 245 / 0.12)" strokeWidth="1" strokeDasharray="4 6" />
              <motion.path
                d="M60 230 C 200 230, 240 170, 360 170 S 520 120, 640 120 S 820 50, 940 50"
                fill="none"
                stroke="url(#mz)"
                strokeWidth="2"
                style={{ pathLength: draw }}
              />
              {points.map(([x, y], i) => (
                <g key={i} transform={`translate(${x} ${y})`}>
                  <rect x="-7" y="-7" width="14" height="14" transform="rotate(45)" fill="#050505" stroke={i <= step ? '#d14385' : 'rgb(245 245 245 / 0.3)'} />
                  <rect x="-2.5" y="-2.5" width="5" height="5" transform="rotate(45)" fill={i <= step ? '#d14385' : 'transparent'} />
                </g>
              ))}
            </svg>
            <ol className="mt-4 grid grid-cols-4 gap-6">
              {steps.map((s, i) => (
                <li key={s.name} className={`border-t pt-4 transition-colors duration-500 ${i <= step ? 'border-rose text-paper' : 'border-line text-mute'}`}>
                  <span className="label">0{i + 1}</span>
                  <p className="mt-2 text-sm font-medium uppercase tracking-[0.12em]">{s.name}</p>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </div>

      {/* ---------- Móvil / tablet ---------- */}
      <div className="container-x section-y lg:hidden">
        <Eyebrow index="05">{t.method.eyebrow}</Eyebrow>
        <h2 className="display mt-8 text-[clamp(2.6rem,9vw,4.4rem)]">
          <SplitText text={t.method.title} />
        </h2>
        <ol className="relative mt-12 border-l border-line">
          {steps.map((s, i) => (
            <motion.li
              key={s.name}
              initial={reduce ? false : { opacity: 0, x: 24 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '0px 0px -20% 0px' }}
              transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
              className="relative pb-12 pl-8 last:pb-0"
            >
              <span aria-hidden="true" className="absolute -left-[5px] top-1.5 h-[9px] w-[9px] rotate-45 bg-rose" />
              <p className="label text-rose">0{i + 1}</p>
              <p className="mt-2 font-sans text-4xl font-semibold uppercase tracking-[-0.04em]">{s.name}</p>
              <p className="mt-3 leading-relaxed text-mute">{s.body}</p>
            </motion.li>
          ))}
        </ol>
      </div>
    </div>
  );
}
