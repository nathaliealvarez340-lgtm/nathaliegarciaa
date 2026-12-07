'use client';

import Image from 'next/image';
import { useRef } from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import type { Dictionary } from '@/i18n/types';
import { profilePhoto } from '@/lib/site';
import { SplitText } from '@/components/motion/SplitText';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

export function Profile({ t }: { t: Dictionary }) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'start 25%'] });
  // Máscara animada: la sección "se abre" al entrar desde el hero.
  const clip = useTransform(scrollYProgress, [0, 1], reduce ? ['inset(0% 0% 0% 0%)', 'inset(0% 0% 0% 0%)'] : ['inset(14% 6% 0% 6%)', 'inset(0% 0% 0% 0%)']);
  const photoY = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['12%', '0%']);

  return (
    <motion.div ref={ref} style={{ clipPath: clip }} className="relative bg-graphite">
      <div aria-hidden="true" className="absolute inset-x-0 top-0 h-px bg-[image:var(--grad-brand)] opacity-70" />
      <div className="container-x section-y grid gap-14 lg:grid-cols-12 lg:gap-8">
        {/* Retrato (contenedor reemplazable) */}
        <motion.figure style={{ y: photoY }} className="relative order-2 lg:order-1 lg:col-span-4 lg:mt-24">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xs border border-line bg-ink">
            {profilePhoto ? (
              <Image
                src={profilePhoto}
                alt={t.profile.photoAlt}
                fill
                sizes="(min-width: 1024px) 33vw, 100vw"
                className="object-cover grayscale contrast-[1.05]"
              />
            ) : (
              <PortraitPlaceholder label={t.profile.photoPlaceholder} />
            )}
          </div>
          <figcaption className="label mt-4 flex justify-between text-mute">
            <span>Nathalie Garcia A.</span>
            <span>CDMX</span>
          </figcaption>
        </motion.figure>

        {/* Texto editorial */}
        <div className="order-1 lg:order-2 lg:col-span-7 lg:col-start-6">
          <Eyebrow index="01">{t.profile.eyebrow}</Eyebrow>
          <h2 className="display mt-8 text-[clamp(3rem,8vw,7.5rem)]">
            <SplitText text={t.profile.title} />
          </h2>
          <Reveal className="mt-12 max-w-2xl">
            <p className="text-[clamp(1.25rem,2vw,1.6rem)] leading-snug tracking-tight">{t.profile.lead}</p>
          </Reveal>
          <div className="mt-10 grid gap-6 text-mute sm:grid-cols-2">
            {t.profile.body.map((p, i) => (
              <Reveal key={i} delay={0.1 * i}>
                <p className="leading-relaxed">{p}</p>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-12 border-l border-magenta/70 pl-6">
            <p className="font-serif text-[clamp(1.5rem,2.6vw,2.2rem)] italic leading-tight">{t.profile.closing}</p>
          </Reveal>
          <dl className="mt-14 grid border-t border-line sm:grid-cols-3">
            {t.profile.facts.map((f, i) => (
              <Reveal key={f.label} delay={0.08 * i} className="border-b border-line py-5 sm:border-b-0 sm:pr-6">
                <dt className="label text-mute">{f.label}</dt>
                <dd className="mt-2 text-sm leading-snug">{f.value}</dd>
              </Reveal>
            ))}
          </dl>
        </div>
      </div>
    </motion.div>
  );
}

/** Composición abstracta en blanco y negro mientras no exista la fotografía real. */
function PortraitPlaceholder({ label }: { label: string }) {
  return (
    <div className="absolute inset-0" role="img" aria-label={label}>
      <div className="absolute inset-0 bg-[linear-gradient(160deg,#1c1c1c,#050505_70%)]" />
      <div className="absolute inset-0 bg-[repeating-linear-gradient(90deg,rgb(245_245_245/0.05)_0_1px,transparent_1px_14px)]" />
      <div className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,rgb(245_245_245/0.08),transparent)]" />
      <span className="text-outline absolute -bottom-[8%] -left-[4%] font-serif text-[16rem] italic leading-none">N</span>
      <span className="absolute right-5 top-5 h-12 w-px bg-paper/40" />
      <span className="absolute right-5 top-5 h-px w-12 bg-paper/40" />
      <span className="label absolute bottom-5 right-5 text-mute">{label}</span>
    </div>
  );
}
