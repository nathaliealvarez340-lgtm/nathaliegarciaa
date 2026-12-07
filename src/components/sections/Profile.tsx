'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import type { Dictionary } from '@/i18n/types';
import { profilePhoto } from '@/lib/site';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Lines } from '@/components/motion/Lines';

const ease = [0.16, 1, 0.3, 1] as const;

/**
 * Perfil como doble página editorial: el retrato sangra hasta el borde izquierdo y se revela
 * con una máscara ligada al scroll; el texto responde "quién soy y qué hago" una sola vez
 * y cierra con un registro de "en este momento".
 */
export function Profile({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 85%', 'start 15%'] });
  const clip = useTransform(scrollYProgress, [0, 1], reduce ? ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] : ['inset(38% 0% 0% 0%)', 'inset(0% 0% 0% 0%)']);
  const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [1.18, 1]);

  return (
    <div ref={ref} className="relative border-t border-line">
      <div className="mx-auto grid max-w-[calc(var(--maxw)+var(--gutter)*2)] lg:grid-cols-12">
        {/* Retrato integrado: ocupa toda la altura de la doble página */}
        <figure className="relative lg:col-span-5">
          <motion.div style={{ clipPath: clip }} className="relative aspect-[4/5] overflow-hidden bg-carbon lg:sticky lg:top-0 lg:aspect-auto lg:h-[100svh]">
            <motion.div style={{ scale }} className="absolute inset-0">
              {profilePhoto ? (
                <Image src={profilePhoto} alt={t.profile.photoAlt} fill sizes="(min-width: 1024px) 42vw, 100vw" className="object-cover grayscale contrast-[1.05]" />
              ) : (
                <PortraitPlaceholder label={t.profile.photoPlaceholder} />
              )}
            </motion.div>
            <figcaption className="label absolute inset-x-0 bottom-0 flex justify-between gap-4 bg-[linear-gradient(0deg,rgb(7_7_8/0.85),transparent)] px-[var(--gutter)] pb-5 pt-16 text-platinum">
              <span>Nathalie Garcia A.</span>
              <span>{t.hero.location}</span>
            </figcaption>
          </motion.div>
        </figure>

        {/* Texto */}
        <div className="px-[var(--gutter)] py-[var(--section)] lg:col-span-7 lg:pl-[calc(var(--gutter)*1.6)]">
          <Eyebrow index="01">{t.profile.eyebrow}</Eyebrow>
          <h2 className="headline mt-6 max-w-[16ch]">
            <Lines text={t.profile.title} />
          </h2>

          <motion.p
            initial={reduce ? false : { opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, ease }}
            className="mt-10 max-w-[34ch] text-[clamp(1.3rem,1.9vw,1.75rem)] font-medium leading-[1.25] tracking-[-0.015em]"
          >
            {t.profile.lead}
          </motion.p>

          <div className="mt-10 grid max-w-3xl gap-6 text-platinum sm:grid-cols-2">
            {t.profile.body.map((p, i) => (
              <motion.p
                key={i}
                initial={reduce ? false : { opacity: 0 }}
                whileInView={{ opacity: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1, delay: 0.15 + i * 0.1 }}
                className="leading-relaxed"
              >
                {p}
              </motion.p>
            ))}
          </div>

          <motion.p
            initial={reduce ? false : { clipPath: 'inset(0 100% 0 0)' }}
            whileInView={{ clipPath: 'inset(0 0% 0 0)' }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1.3, ease: [0.7, 0, 0.2, 1] }}
            className="mt-12 max-w-2xl border-l-[3px] border-garnet pl-6 text-[clamp(1.15rem,1.6vw,1.4rem)] font-semibold leading-snug"
          >
            {t.profile.closing}
          </motion.p>

          {/* En este momento */}
          <section aria-labelledby="ahora" className="mt-16">
            <h3 id="ahora" className="label flex items-center gap-3 text-platinum">
              <span aria-hidden="true" className="animate-pulse-mark h-1.5 w-1.5 bg-signal" />
              {t.now.title}
            </h3>
            <dl className="mt-5 border-t border-line-strong">
              {t.now.rows.map((r, i) => (
                <motion.div
                  key={r.label}
                  initial={reduce ? false : { opacity: 0, x: -12 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.8, delay: i * 0.06, ease }}
                  className="grid gap-1 border-b border-line py-4 sm:grid-cols-[10rem_1fr] sm:gap-6"
                >
                  <dt className="label pt-1 text-platinum">{r.label}</dt>
                  <dd className="leading-snug">{r.value}</dd>
                </motion.div>
              ))}
            </dl>
          </section>
        </div>
      </div>
    </div>
  );
}

/**
 * Mientras no exista la fotografía real: una placa de estudio en blanco y negro con marcas de encuadre.
 * Se sustituye automáticamente al definir `profilePhoto` en src/lib/site.ts.
 */
function PortraitPlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0" role="img" aria-label={label}>
      <div className="absolute inset-0 bg-[linear-gradient(170deg,#26262b_0%,#121214_45%,#070708_100%)]" />
      <div className="absolute inset-y-0 left-[62%] w-px bg-mineral/10" />
      <div className="absolute inset-x-0 top-[38%] h-px bg-mineral/10" />
      {/* Marcas de encuadre */}
      {['left-6 top-24', 'right-6 top-24 rotate-90', 'left-6 bottom-24 -rotate-90', 'right-6 bottom-24 rotate-180'].map((pos) => (
        <span key={pos} aria-hidden="true" className={`absolute h-6 w-6 border-l border-t border-mineral/40 ${pos}`} />
      ))}
      <span className="wide absolute left-[10%] top-[44%] text-[clamp(4rem,11vw,10rem)] font-semibold leading-none tracking-[-0.04em] text-mineral/[0.07]">NG</span>
      <span className="label absolute right-6 top-6 text-platinum/80">{label}</span>
    </div>
  );
}
