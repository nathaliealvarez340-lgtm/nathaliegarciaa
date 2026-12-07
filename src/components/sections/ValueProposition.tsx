'use client';

import { useRef } from 'react';
import {motion, useScroll, useTransform, type MotionValue} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import type { Dictionary } from '@/i18n/types';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

/** Propuesta de valor: la pregunta se ilumina palabra por palabra con el scroll. */
export function ValueProposition({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 75%', 'end 45%'] });
  const words = t.value.question.split(' ');

  return (
    <div className="container-x section-y relative">
      <Eyebrow index="08">{t.value.eyebrow}</Eyebrow>
      <h2 className="mt-8 font-sans text-[clamp(1rem,1.4vw,1.15rem)] font-medium uppercase tracking-[0.2em] text-rose">{t.value.title}</h2>

      <div ref={ref} className="mt-10">
        <p className="display max-w-[22ch] text-[clamp(2.4rem,6.2vw,6.4rem)] leading-[1]">
          <span className="sr-only">{t.value.question}</span>
          <span aria-hidden="true">
            {words.map((w, i) => (
              <Word key={i} progress={scrollYProgress} range={[i / words.length, (i + 1) / words.length]} reduce={!!reduce} italic={/intel+ig|artificial/i.test(w)}>
                {w}
              </Word>
            ))}
          </span>
        </p>
      </div>

      <div className="mt-20 grid gap-12 lg:grid-cols-12">
        <div className="grid gap-6 text-mute lg:col-span-5">
          {t.value.body.map((p, i) => (
            <Reveal key={i} delay={i * 0.08}>
              <p className="leading-relaxed">{p}</p>
            </Reveal>
          ))}
        </div>
        <div className="lg:col-span-6 lg:col-start-7">
          <Reveal>
            <blockquote className="border-t border-line pt-8">
              <p className="font-serif text-[clamp(1.8rem,3.2vw,3rem)] leading-[1.08]">
                <span className="text-gradient">“</span>
                {t.value.leadership}
              </p>
            </blockquote>
          </Reveal>
          <Reveal delay={0.1}>
            <p className="mt-10 flex gap-4 text-lg leading-relaxed">
              <span aria-hidden="true" className="mt-3 h-px w-10 shrink-0 bg-[image:var(--grad-brand)]" />
              {t.value.commitment}
            </p>
          </Reveal>
        </div>
      </div>
    </div>
  );
}

function Word({
  children,
  progress,
  range,
  reduce,
  italic,
}: {
  children: string;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
  italic: boolean;
}) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <>
      <motion.span style={{ opacity: reduce ? 1 : opacity }} className={italic ? 'italic text-rose' : ''}>
        {children}
      </motion.span>{' '}
    </>
  );
}
