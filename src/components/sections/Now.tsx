'use client';

import type { Dictionary } from '@/i18n/types';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { LiveClock } from '@/components/ui/LiveClock';

/**
 * "Ahora mismo": estado actual en filas editoriales (no tarjetas).
 * Solo datos confirmados en el brief; se actualiza en src/i18n/dictionaries.
 */
export function Now({ t }: { t: Dictionary }) {
  return (
    <div className="container-x section-y grid gap-12 border-t border-line lg:grid-cols-12">
      <div className="lg:col-span-4">
        <Eyebrow index="03">{t.now.eyebrow}</Eyebrow>
        <h2 className="display mt-8 text-[clamp(3rem,7vw,6.5rem)] italic">{t.now.title}</h2>
        <p className="label mt-8 flex items-center gap-3 text-mute">
          <span aria-hidden="true" className="animate-pulse-dot h-1.5 w-1.5 rotate-45 bg-rose" />
          CDMX · <LiveClock />
        </p>
      </div>
      <dl className="lg:col-span-8">
        {t.now.rows.map((row, i) => (
          <Reveal key={row.label} delay={i * 0.06} className="group grid gap-2 border-b border-line py-6 first:border-t sm:grid-cols-[11rem_1fr] sm:gap-8">
            <dt className="label pt-2 text-mute transition-colors duration-500 group-hover:text-rose">{row.label}</dt>
            <dd className="text-[clamp(1.25rem,2.3vw,2.1rem)] leading-tight tracking-[-0.03em] transition-transform duration-700 ease-[var(--ease-expo)] group-hover:translate-x-2">
              {row.value}
            </dd>
          </Reveal>
        ))}
      </dl>
    </div>
  );
}
