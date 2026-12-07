'use client';

import type { Dictionary } from '@/i18n/types';
import { Reveal } from '@/components/motion/Reveal';
import { SplitText } from '@/components/motion/SplitText';
import { Eyebrow } from '@/components/ui/Eyebrow';

/** Misión, visión y principios con jerarquía tipográfica editorial (sin tarjetas institucionales). */
export function Philosophy({ t }: { t: Dictionary }) {
  const p = t.philosophy;
  return (
    <div className="relative border-y border-line bg-graphite">
      <div className="container-x section-y">
        <Eyebrow index="09">{p.eyebrow}</Eyebrow>

        {/* Misión */}
        <div className="mt-14 grid gap-8 lg:grid-cols-12 lg:items-end">
          <h3 className="font-sans text-[clamp(3.6rem,13vw,13rem)] font-semibold uppercase leading-[0.8] tracking-[-0.06em] lg:col-span-7">
            <SplitText text={p.missionLabel} by="chars" />
          </h3>
          <Reveal className="lg:col-span-5">
            <p className="font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] leading-[1.15]">{p.mission}</p>
          </Reveal>
        </div>

        <div aria-hidden="true" className="my-16 h-px bg-[linear-gradient(90deg,transparent,#8c20ae,#ca1261,transparent)] opacity-60" />

        {/* Visión: composición invertida */}
        <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
          <Reveal className="order-2 lg:order-1 lg:col-span-5">
            <p className="font-serif text-[clamp(1.5rem,2.4vw,2.2rem)] italic leading-[1.15] text-paper/90">{p.vision}</p>
          </Reveal>
          <h3 className="order-1 text-outline font-sans text-[clamp(3.6rem,13vw,13rem)] font-semibold uppercase leading-[0.8] tracking-[-0.06em] lg:order-2 lg:col-span-7 lg:text-right">
            <SplitText text={p.visionLabel} by="chars" />
          </h3>
        </div>

        {/* Principios */}
        <div className="mt-24 grid gap-10 lg:grid-cols-12">
          <h3 className="label text-mute lg:col-span-3">{p.principlesLabel}</h3>
          <ol className="grid border-t border-line sm:grid-cols-2 lg:col-span-9">
            {p.principles.map((pr, i) => (
              <Reveal as="li" key={pr} delay={(i % 2) * 0.06} className="group relative border-b border-line sm:odd:border-r sm:odd:pr-6 sm:even:pl-6">
                <div className="flex items-baseline gap-5 py-5">
                  <span className="label text-rose">{String(i + 1).padStart(2, '0')}</span>
                  <span className="text-[clamp(1.3rem,2.2vw,2rem)] font-medium tracking-[-0.03em] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                    {pr}
                  </span>
                </div>
                <span aria-hidden="true" className="absolute -bottom-px left-0 h-px w-full origin-left scale-x-0 bg-[image:var(--grad-brand)] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:scale-x-100" />
              </Reveal>
            ))}
          </ol>
        </div>
      </div>
    </div>
  );
}
