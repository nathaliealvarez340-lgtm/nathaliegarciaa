'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import type { Dictionary } from '@/i18n/types';
import { Eyebrow } from '@/components/ui/Eyebrow';

/** Propuesta de valor: la pregunta se ilumina palabra por palabra con el scroll (lectura guiada). */
export function ValueProposition({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 50%'] });
  const words = t.value.question.split(' ');

  return (
    <div className="container-x section-y">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-3">
          <Eyebrow index="07">{t.value.eyebrow}</Eyebrow>
          <h2 className="mt-6 text-lg font-semibold">{t.value.title}</h2>
        </div>
        <div ref={ref} className="lg:col-span-9">
          <p className="max-w-[26ch] text-[clamp(1.8rem,3.6vw,3.5rem)] font-medium leading-[1.08] tracking-[-0.03em]">
            <span className="sr-only">{t.value.question}</span>
            <span aria-hidden="true">
              {words.map((w, i) => (
                <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} reduce={reduce}>
                  {w}
                </Word>
              ))}
            </span>
          </p>

          <div className="mt-14 grid gap-10 md:grid-cols-2">
            {t.value.body.map((p, i) => (
              <p key={i} className="leading-relaxed text-platinum">
                {p}
              </p>
            ))}
          </div>

          <div className="mt-12 grid gap-6 border-t border-line-strong pt-8 md:grid-cols-2">
            <p className="text-[clamp(1.15rem,1.6vw,1.4rem)] font-semibold leading-snug">{t.value.leadership}</p>
            <p className="leading-relaxed text-platinum">{t.value.commitment}</p>
          </div>
        </div>
      </div>
    </div>
  );
}

function Word({ children, progress, range, reduce }: { children: string; progress: MotionValue<number>; range: [number, number]; reduce: boolean }) {
  const opacity = useTransform(progress, range, [0.18, 1]);
  return (
    <>
      <motion.span style={{ opacity: reduce ? 1 : opacity }}>{children}</motion.span>{' '}
    </>
  );
}
