'use client';

import { motion } from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';

const ease = [0.16, 1, 0.3, 1] as const;

/** Titular que sube línea a línea desde una máscara (por palabras, sin rotaciones). */
export function Lines({ text, delay = 0 }: { text: string; delay?: number }) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  return (
    <>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {words.map((w, i) => (
          <span key={i} className="inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom">
            <motion.span
              className="inline-block"
              initial={reduce ? false : { y: '108%' }}
              whileInView={{ y: '0%' }}
              viewport={{ once: true, margin: '0px 0px -8% 0px' }}
              transition={{ duration: 1, delay: delay + i * 0.05, ease }}
            >
              {w}
            </motion.span>
            {i < words.length - 1 ? ' ' : null}
          </span>
        ))}
      </span>
    </>
  );
}

