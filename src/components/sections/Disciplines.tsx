'use client';

import { useState } from 'react';
import {motion} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import type { Dictionary } from '@/i18n/types';
import { SplitText } from '@/components/motion/SplitText';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

/**
 * Tres disciplinas como paneles que se expanden: cada uno con su propia composición
 * (retícula contable, retícula de datos, tipografía), unidos por un eje común.
 */
export function Disciplines({ t }: { t: Dictionary }) {
  const [active, setActive] = useState(0);
  const reduce = useReducedMotion();
  const items = t.disciplines.items;

  return (
    <div className="container-x section-y relative">
      <div className="grid gap-10 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <Eyebrow index="02">{t.disciplines.eyebrow}</Eyebrow>
          <h2 className="display mt-8 text-[clamp(2.6rem,6vw,5.6rem)]">
            <SplitText text={t.disciplines.title} />
          </h2>
        </div>
        <Reveal className="self-end text-mute lg:col-span-4 lg:col-start-9">
          <p className="leading-relaxed">{t.disciplines.intro}</p>
        </Reveal>
      </div>

      {/* Fórmula tipográfica */}
      <Reveal className="mt-16 flex flex-wrap items-baseline gap-x-4 gap-y-2 font-sans text-[clamp(1.4rem,4.4vw,4rem)] font-semibold tracking-[-0.04em]" aria-hidden="true">
        {items.map((d, i) => (
          <span key={d.key} className="flex items-baseline gap-4">
            <button
              type="button"
              tabIndex={-1}
              onMouseEnter={() => setActive(i)}
              onClick={() => setActive(i)}
              className={`transition-colors duration-500 ${active === i ? 'text-paper' : 'text-outline'}`}
            >
              {d.name}
            </button>
            {i < items.length - 1 && <span className="font-serif text-[0.8em] font-normal italic text-rose">×</span>}
          </span>
        ))}
      </Reveal>

      {/* Paneles */}
      <div className="mt-10 flex flex-col gap-2 lg:h-[34rem] lg:flex-row" role="list">
        {items.map((d, i) => {
          const isActive = active === i;
          return (
            <motion.article
              key={d.key}
              role="listitem"
              layout={!reduce}
              transition={{ layout: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }}
              onMouseEnter={() => setActive(i)}
              onFocus={() => setActive(i)}
              onClick={() => setActive(i)}
              tabIndex={0}
              aria-label={`${d.name}. ${d.motto}`}
              className={`group relative isolate min-h-[22rem] overflow-hidden rounded-xs border bg-graphite outline-none transition-colors duration-700 lg:min-h-0 ${
                isActive ? 'border-line-strong lg:flex-[2.6]' : 'border-line lg:flex-1'
              } focus-visible:border-rose`}
            >
              <DisciplineVisual kind={d.key} active={isActive} />
              <div className="relative flex h-full flex-col justify-between p-6 sm:p-8">
                <div className="flex items-start justify-between gap-6">
                  <span className="label text-mute">0{i + 1}</span>
                  <span className={`label transition-colors duration-500 ${isActive ? 'text-rose' : 'text-mute'}`}>{d.motto}</span>
                </div>
                <div>
                  <h3
                    className={`font-sans text-[clamp(2rem,3.6vw,3.4rem)] font-semibold leading-none tracking-[-0.045em] ${
                      isActive ? '' : 'lg:origin-bottom-left lg:text-[clamp(1.8rem,2.6vw,2.6rem)] lg:[writing-mode:vertical-rl] lg:rotate-180'
                    }`}
                  >
                    {d.name}
                  </h3>
                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-700 ease-[var(--ease-expo)] ${
                      isActive ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[1fr] opacity-100 lg:grid-rows-[0fr] lg:opacity-0'
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="mt-5 max-w-md leading-relaxed text-paper/80">{d.body}</p>
                      <p className="mt-6 font-serif text-2xl italic">{d.motto}</p>
                    </div>
                  </div>
                </div>
              </div>
            </motion.article>
          );
        })}
      </div>

      <Reveal className="mt-10 flex items-center gap-5">
        <span aria-hidden="true" className="h-px flex-1 bg-[image:var(--grad-brand)] opacity-70" />
        <p className="font-serif text-[clamp(1.3rem,2.2vw,1.9rem)] italic">{t.disciplines.synthesis}</p>
      </Reveal>
    </div>
  );
}

function DisciplineVisual({ kind, active }: { kind: string; active: boolean }) {
  const base = `pointer-events-none absolute inset-0 -z-10 transition-opacity duration-700 ${active ? 'opacity-100' : 'opacity-45'}`;

  if (kind === 'business') {
    // Retícula contable con barras escalonadas: análisis y decisión.
    return (
      <div aria-hidden="true" className={base}>
        <div className="absolute inset-0 bg-[repeating-linear-gradient(0deg,rgb(245_245_245/0.06)_0_1px,transparent_1px_40px)]" />
        <svg className="absolute bottom-0 right-0 h-3/4 w-3/4" viewBox="0 0 300 220" preserveAspectRatio="none">
          <defs>
            <linearGradient id="bz" x1="0" x2="1">
              <stop offset="0" stopColor="#8c20ae" />
              <stop offset="1" stopColor="#ca1261" />
            </linearGradient>
          </defs>
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <rect key={i} x={20 + i * 46} y={190 - (i + 1) * 28} width="2" height={(i + 1) * 28} fill="url(#bz)" opacity={0.4 + i * 0.1} />
          ))}
          <path d="M20 170 L66 150 L112 128 L158 112 L204 74 L250 40 L296 14" fill="none" stroke="url(#bz)" strokeWidth="1.2" />
        </svg>
      </div>
    );
  }

  if (kind === 'technology') {
    // Retícula de datos con nodos cuadrados conectados.
    return (
      <div aria-hidden="true" className={base}>
        <div className="scanlines absolute inset-0 opacity-60" />
        <svg className="absolute inset-0 h-full w-full" viewBox="0 0 400 400" preserveAspectRatio="xMidYMid slice">
          <defs>
            <linearGradient id="tz" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#8c20ae" stopOpacity="0.9" />
              <stop offset="1" stopColor="#d14385" stopOpacity="0.6" />
            </linearGradient>
          </defs>
          {Array.from({ length: 8 }).map((_, r) =>
            Array.from({ length: 8 }).map((__, c) => (
              <rect key={`${r}-${c}`} x={30 + c * 48} y={30 + r * 48} width="3" height="3" fill="#f5f5f5" opacity={(r + c) % 5 === 0 ? 0.7 : 0.15} />
            )),
          )}
          <path d="M31 127 H175 V223 H319 V79" fill="none" stroke="url(#tz)" strokeWidth="1.2" />
          <path d="M79 319 V271 H223 V175 H367" fill="none" stroke="url(#tz)" strokeWidth="1" opacity="0.6" />
        </svg>
      </div>
    );
  }

  // Creatividad: tipografía como imagen.
  return (
    <div aria-hidden="true" className={base}>
      <div className="absolute inset-0 bg-[linear-gradient(135deg,rgb(140_32_174/0.28),transparent_45%,rgb(209_67_133/0.18))]" />
      <span className="absolute -right-[6%] -top-[12%] font-serif text-[22rem] italic leading-none text-paper/[0.07]">Aa</span>
      <span className="absolute bottom-[18%] left-0 right-0 h-px bg-[linear-gradient(90deg,transparent,#d14385,transparent)]" />
      <span className="absolute bottom-[18%] left-[30%] h-[40%] w-px bg-[linear-gradient(0deg,#d14385,transparent)]" />
    </div>
  );
}
