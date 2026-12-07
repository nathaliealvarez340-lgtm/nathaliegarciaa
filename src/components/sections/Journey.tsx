'use client';

import { useRef } from 'react';
import {motion, useScroll, useSpring} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { journey } from '@/content/journey';
import { SplitText } from '@/components/motion/SplitText';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { Story } from './Story';

export function Journey({ locale, t }: { locale: Locale; t: Dictionary }) {
  const listRef = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: listRef, offset: ['start 65%', 'end 55%'] });
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30, mass: 0.4 });

  return (
    <div className="container-x section-y">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-7">
          <Eyebrow index="04">{t.journey.eyebrow}</Eyebrow>
          <h2 className="mt-8 font-sans text-[clamp(1rem,1.4vw,1.15rem)] font-medium uppercase tracking-[0.2em] text-rose">
            <SplitText text={t.journey.title} />
          </h2>
        </div>
      </div>
      <div className="mt-12">
        <Story t={t} />
      </div>

      <div className="mt-28 grid gap-16 border-t border-line pt-16 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-32">
          <Reveal className="max-w-sm text-mute">
            <p className="leading-relaxed">{t.journey.intro}</p>
          </Reveal>
          <ul className="label mt-10 hidden flex-wrap gap-x-6 gap-y-3 text-mute lg:flex">
            {(Object.keys(t.journey.kinds) as (keyof typeof t.journey.kinds)[]).map((k) => (
              <li key={k} className="flex items-center gap-2">
                <KindMark kind={k} />
                {t.journey.kinds[k]}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <ol ref={listRef} className="relative lg:col-span-7">
        {/* Línea luminosa vinculada al scroll */}
        <span aria-hidden="true" className="absolute bottom-0 left-[7px] top-2 w-px bg-line" />
        <motion.span
          aria-hidden="true"
          style={{ scaleY: reduce ? 1 : progress }}
          className="absolute bottom-0 left-[7px] top-2 w-px origin-top bg-[linear-gradient(180deg,#8c20ae,#ca1261,#d14385)] shadow-[0_0_12px_rgb(202_18_97/0.8)]"
        />

        {journey.map((item, i) => (
          <li key={item.id} className="relative pb-16 pl-12 last:pb-0 sm:pl-16">
            <motion.span
              aria-hidden="true"
              initial={reduce ? false : { scale: 0.4, opacity: 0.3 }}
              whileInView={{ scale: 1, opacity: 1 }}
              viewport={{ margin: '0px 0px -45% 0px' }}
              transition={{ duration: 0.6 }}
              className="absolute left-0 top-2 grid h-[15px] w-[15px] rotate-45 place-items-center border border-rose bg-ink"
            >
              <span className="h-[5px] w-[5px] bg-rose" />
            </motion.span>

            <Reveal>
              <p className="label flex flex-wrap items-center gap-3 text-mute">
                <span className="text-rose">{String(i + 1).padStart(2, '0')}</span>
                <span>{t.journey.kinds[item.kind]}</span>
                {item.founded && <span className="border border-line-strong px-2 py-1 text-paper">{t.journey.founded}</span>}
              </p>
              <h3 className="mt-4 font-sans text-[clamp(2.2rem,4.6vw,4.2rem)] font-semibold leading-[0.95] tracking-[-0.045em]">
                {item.name}
              </h3>
              {item.role && <p className="mt-3 font-serif text-[clamp(1.3rem,2vw,1.7rem)] italic text-paper/85">{item.role[locale]}</p>}
              <p className="mt-5 max-w-xl leading-relaxed text-mute">{item.body[locale]}</p>

              {item.activities && (
                <div className="mt-7">
                  <p className="label text-mute">{t.journey.activities}</p>
                  <ul className="mt-3 flex flex-wrap gap-2">
                    {item.activities[locale].map((a) => (
                      <li key={a} className="rounded-xs border border-line bg-paper/[0.03] px-3 py-1.5 text-sm">
                        {a}
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {item.project && (
                <a href={`/${locale}/work/${item.project}`} className="label group mt-6 inline-flex items-center gap-2 text-paper/80 hover:text-paper">
                  {t.projects.labels.viewCase}
                  <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </a>
              )}
            </Reveal>

            {/* FAGREN ONE → MAIA: evolución, no fusión */}
            {item.id === 'fagren-one' && (
              <p className="label mt-10 flex items-center gap-3 text-rose">
                <ArrowDown size={14} aria-hidden="true" />
                {t.journey.evolution}
              </p>
            )}
          </li>
        ))}
      </ol>
      </div>
    </div>
  );
}

function KindMark({ kind }: { kind: string }) {
  const cls =
    kind === 'venture'
      ? 'bg-rose'
      : kind === 'education'
        ? 'border border-paper/70'
        : kind === 'experience'
          ? 'bg-paper/70'
          : 'border border-rose';
  return <span aria-hidden="true" className={`h-2 w-2 rotate-45 ${cls}`} />;
}
