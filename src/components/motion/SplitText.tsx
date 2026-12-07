'use client';

import {motion} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { Fragment } from 'react';

type Props = {
  text: string;
  /** Divide por caracteres (titulares cortos) o por palabras (frases). */
  by?: 'chars' | 'words';
  className?: string;
  wordClassName?: string;
  delay?: number;
  stagger?: number;
  /** Anima al montar en lugar de al entrar en pantalla. */
  immediate?: boolean;
};

/**
 * Text reveal cinético: cada fragmento sube desde una máscara.
 * El texto completo queda disponible para lectores de pantalla.
 */
export function SplitText({ text, by = 'words', className, wordClassName, delay = 0, stagger, immediate }: Props) {
  const reduce = useReducedMotion();
  const words = text.split(' ');
  const step = stagger ?? (by === 'chars' ? 0.035 : 0.06);
  let index = 0;

  const variants = {
    hidden: { y: '110%', rotate: 4 },
    show: (i: number) => ({
      y: '0%',
      rotate: 0,
      transition: { duration: 1.15, delay: delay + i * step, ease: [0.16, 1, 0.3, 1] as const },
    }),
  };

  const trigger = immediate ? { animate: 'show' } : { whileInView: 'show', viewport: { once: true, margin: '0px 0px -10% 0px' } };

  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <motion.span aria-hidden="true" initial={reduce ? 'show' : 'hidden'} {...trigger}>
        {words.map((word, wi) => (
          <Fragment key={`${word}-${wi}`}>
            <span className={`inline-block overflow-hidden pb-[0.08em] -mb-[0.08em] align-bottom ${wordClassName ?? ''}`}>
              {by === 'words' ? (
                <motion.span className="inline-block" variants={variants} custom={index++}>
                  {word}
                </motion.span>
              ) : (
                Array.from(word).map((ch, ci) => (
                  <motion.span key={ci} className="inline-block" variants={variants} custom={index++}>
                    {ch}
                  </motion.span>
                ))
              )}
            </span>
            {wi < words.length - 1 ? ' ' : null}
          </Fragment>
        ))}
      </motion.span>
    </span>
  );
}
