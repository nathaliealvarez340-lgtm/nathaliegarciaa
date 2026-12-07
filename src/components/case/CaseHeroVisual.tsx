'use client';

import { useRef, type ReactNode } from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';

/** Visual principal del caso: se abre con una máscara y tiene parallax moderado. */
export function CaseHeroVisual({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const y = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '8%']);

  return (
    <div ref={ref} className="container-x">
      <motion.div
        initial={reduce ? false : { clipPath: 'inset(12% 8% 12% 8%)' }}
        animate={{ clipPath: 'inset(0% 0% 0% 0%)' }}
        transition={{ duration: 1.4, delay: 0.3, ease: [0.7, 0, 0.2, 1] }}
        className="relative aspect-[4/5] overflow-hidden rounded-xs border border-line sm:aspect-[16/9] lg:aspect-[21/9]"
      >
        <motion.div style={{ y }} className="absolute inset-[-8%_0]">
          {children}
        </motion.div>
      </motion.div>
    </div>
  );
}
