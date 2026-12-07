'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform, type MotionValue } from 'motion/react';
import type { Dictionary } from '@/i18n/types';
import { useReducedMotion } from '@/lib/useReducedMotion';

/**
 * Trayectoria contada como una sola frase encadenada: cada etapa se ilumina con el scroll.
 * Inspirado en la narrativa secuencial de trayectorias empresariales, con voz propia.
 */
export function Story({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 80%', 'end 45%'] });
  const lines = t.journey.story;

  return (
    <ol ref={ref} className="grid gap-[0.35em] font-serif text-[clamp(1.9rem,4.6vw,4.6rem)] leading-[1.02] tracking-[-0.02em]">
      {lines.map((line, i) => (
        <Line key={i} progress={scrollYProgress} range={[i / lines.length, (i + 0.8) / lines.length]} reduce={reduce} index={i}>
          {line.lead}{' '}
          <span className="relative inline-block font-sans text-[0.82em] font-semibold not-italic tracking-[-0.05em]">
            {line.key}
            <span aria-hidden="true" className="absolute inset-x-0 -bottom-[0.06em] h-[0.06em] bg-[image:var(--grad-brand)]" />
          </span>
          {line.tail ? <span className="italic text-paper/70"> {line.tail}</span> : null}
        </Line>
      ))}
    </ol>
  );
}

function Line({
  children,
  progress,
  range,
  reduce,
  index,
}: {
  children: React.ReactNode;
  progress: MotionValue<number>;
  range: [number, number];
  reduce: boolean;
  index: number;
}) {
  const opacity = useTransform(progress, range, [0.16, 1]);
  const x = useTransform(progress, range, ['1.5rem', '0rem']);
  return (
    <motion.li style={reduce ? undefined : { opacity, x }} className="flex gap-4 sm:gap-8">
      <span className="label mt-[0.9em] w-8 shrink-0 font-sans text-rose">{String(index + 1).padStart(2, '0')}</span>
      <span>{children}</span>
    </motion.li>
  );
}
