'use client';

import { useEffect, useMemo, useState } from 'react';
import {motion} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import type { Dictionary } from '@/i18n/types';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

type NodeId = `h${number}` | `a${number}` | 'core';

/**
 * HUMAN INTELLIGENCE × ARTIFICIAL INTELLIGENCE
 * Visualización abstracta (no es un chatbot ni simula IA): conceptos humanos y
 * capacidades de IA conectados a través de un núcleo de decisión.
 * Las conexiones se iluminan al pasar el cursor, al enfocar con teclado o al tocar.
 */
export function AIConnection({ t }: { t: Dictionary }) {
  const reduce = useReducedMotion();
  const [focus, setFocus] = useState<NodeId | null>(null);
  const [vertical, setVertical] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const update = () => setVertical(mq.matches);
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, []);

  const human = t.ai.human;
  const artificial = t.ai.artificial;
  const W = vertical ? 400 : 1000;
  const H = vertical ? 760 : 520;

  const pos = useMemo(() => {
    const p: Record<string, { x: number; y: number }> = {};
    human.forEach((_, i) => {
      p[`h${i}`] = vertical ? { x: 40 + i * 80, y: 90 } : { x: 120, y: 70 + i * 95 };
    });
    artificial.forEach((_, i) => {
      p[`a${i}`] = vertical ? { x: 40 + i * 80, y: 670 } : { x: 880, y: 70 + i * 95 };
    });
    p.core = { x: W / 2, y: H / 2 };
    return p;
  }, [human, artificial, vertical, W, H]);

  // Conexiones: cada concepto humano se cruza con dos capacidades de IA y todos pasan por el núcleo.
  const links = useMemo(() => {
    const l: [NodeId, NodeId][] = [];
    human.forEach((_, i) => {
      l.push([`h${i}`, 'core']);
      l.push([`h${i}`, `a${(i + 1) % artificial.length}`]);
      l.push([`h${i}`, `a${(i + 3) % artificial.length}`]);
    });
    artificial.forEach((_, i) => l.push([`a${i}`, 'core']));
    return l;
  }, [human, artificial]);

  const path = (a: NodeId, b: NodeId) => {
    const p1 = pos[a];
    const p2 = pos[b];
    if (vertical) {
      const my = (p1.y + p2.y) / 2;
      return `M${p1.x} ${p1.y} C ${p1.x} ${my}, ${p2.x} ${my}, ${p2.x} ${p2.y}`;
    }
    const mx = (p1.x + p2.x) / 2;
    return `M${p1.x} ${p1.y} C ${mx} ${p1.y}, ${mx} ${p2.y}, ${p2.x} ${p2.y}`;
  };

  const isLit = (a: NodeId, b: NodeId) => focus === null || focus === a || focus === b || focus === 'core';
  const nodeLit = (id: NodeId) => focus === null || focus === id || links.some(([a, b]) => (a === focus && b === id) || (b === focus && a === id));

  const label = (id: NodeId) => (id === 'core' ? t.ai.outcome : id.startsWith('h') ? human[Number(id.slice(1))] : artificial[Number(id.slice(1))]);

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-0 bg-[linear-gradient(180deg,#050505,#0c0512_50%,#050505)]" />
      <div className="container-x section-y relative">
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <Eyebrow index="09">{t.ai.eyebrow}</Eyebrow>
            <h2 className="mt-8 font-sans text-[clamp(2rem,5.6vw,5.6rem)] font-semibold uppercase leading-[0.9] tracking-[-0.05em]">
              <span className="block">Human intelligence</span>
              <span className="block font-serif text-[0.9em] font-normal normal-case italic tracking-[-0.02em] text-rose">×</span>
              <span className="text-outline block">Artificial intelligence</span>
            </h2>
          </div>
          <Reveal className="self-end lg:col-span-4">
            <p className="leading-relaxed text-mute">{t.ai.intro}</p>
            <p className="label mt-6 text-mute/80">{t.ai.hint}</p>
          </Reveal>
        </div>

        <div className="relative mx-auto mt-16 max-w-6xl" onMouseLeave={() => setFocus(null)}>
          <svg viewBox={`0 0 ${W} ${H}`} className="h-auto w-full" aria-hidden="true">
            <defs>
              <linearGradient id="ai-link" x1="0" x2="1" y1={vertical ? 0 : 0} y2={vertical ? 1 : 0}>
                <stop offset="0" stopColor="#f5f5f5" stopOpacity="0.8" />
                <stop offset="0.5" stopColor="#ca1261" />
                <stop offset="1" stopColor="#8c20ae" />
              </linearGradient>
            </defs>
            {/* Retícula de información */}
            {Array.from({ length: vertical ? 10 : 14 }).map((_, i) => (
              <line
                key={i}
                x1={vertical ? 0 : (i * W) / 13}
                x2={vertical ? W : (i * W) / 13}
                y1={vertical ? (i * H) / 9 : 0}
                y2={vertical ? (i * H) / 9 : H}
                stroke="rgb(245 245 245 / 0.04)"
              />
            ))}
            {links.map(([a, b], i) => {
              const lit = isLit(a, b);
              return (
                <g key={`${a}-${b}`}>
                  <path d={path(a, b)} fill="none" stroke="rgb(245 245 245 / 0.08)" strokeWidth="1" />
                  <motion.path
                    d={path(a, b)}
                    fill="none"
                    stroke="url(#ai-link)"
                    strokeWidth={lit && focus ? 1.6 : 1}
                    initial={reduce ? false : { pathLength: 0 }}
                    whileInView={{ pathLength: 1 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.6, delay: 0.02 * i, ease: [0.16, 1, 0.3, 1] }}
                    style={{ opacity: lit ? (focus ? 1 : 0.45) : 0.06, transition: 'opacity .5s' }}
                    strokeDasharray={b === 'core' ? undefined : '3 5'}
                  />
                  {!reduce && b === 'core' && (
                    <motion.path
                      d={path(a, b)}
                      fill="none"
                      stroke="#d14385"
                      strokeWidth="2"
                      strokeDasharray="10 400"
                      animate={{ strokeDashoffset: [410, 0] }}
                      transition={{ duration: 3.2, repeat: Infinity, ease: 'linear', delay: (i % 5) * 0.6 }}
                      style={{ opacity: lit ? 0.9 : 0.05 }}
                    />
                  )}
                </g>
              );
            })}
            {/* Núcleo: rombo, no esfera */}
            <g transform={`translate(${pos.core.x} ${pos.core.y})`}>
              <rect x="-34" y="-34" width="68" height="68" transform="rotate(45)" fill="#050505" stroke="url(#ai-link)" strokeWidth="1.2" />
              <rect x="-18" y="-18" width="36" height="36" transform="rotate(45)" fill="none" stroke="rgb(245 245 245 / 0.4)" />
              {!reduce && (
                <motion.rect
                  x="-34"
                  y="-34"
                  width="68"
                  height="68"
                  fill="none"
                  stroke="#ca1261"
                  initial={{ rotate: 45, scale: 1, opacity: 0.8 }}
                  animate={{ scale: 1.6, opacity: 0 }}
                  transition={{ duration: 2.8, repeat: Infinity, ease: 'easeOut' }}
                />
              )}
            </g>
          </svg>

          {/* Nodos accesibles superpuestos */}
          {(Object.keys(pos) as NodeId[]).map((id) => {
            const p = pos[id];
            const isCore = id === 'core';
            const side = id.startsWith('h') ? 'human' : id.startsWith('a') ? 'ai' : 'core';
            return (
              <button
                key={id}
                type="button"
                onMouseEnter={() => setFocus(id)}
                onFocus={() => setFocus(id)}
                onBlur={() => setFocus(null)}
                onClick={() => setFocus((f) => (f === id ? null : id))}
                aria-pressed={focus === id}
                style={{ left: `${(p.x / W) * 100}%`, top: `${(p.y / H) * 100}%` }}
                className={`absolute -translate-x-1/2 -translate-y-1/2 whitespace-nowrap rounded-xs border text-[0.7rem] font-medium uppercase tracking-[0.14em] transition-[opacity,border-color,background-color] duration-500 sm:text-xs ${
                  isCore
                    ? 'glass mt-[4.2rem] border-line-strong px-3 py-2 normal-case tracking-normal text-paper md:mt-[5rem]'
                    : `glass px-2.5 py-2 sm:px-3 ${focus === id ? 'border-rose text-paper' : 'border-line text-paper/85'}`
                } ${nodeLit(id) ? 'opacity-100' : 'opacity-30'} ${vertical && !isCore ? '[writing-mode:vertical-rl] rotate-180' : ''}`}
              >
                <span className="sr-only">{side === 'human' ? t.ai.humanLabel : side === 'ai' ? t.ai.artificialLabel : ''}: </span>
                {label(id)}
              </button>
            );
          })}

          <p className="label pointer-events-none absolute left-0 top-0 -translate-y-8 text-mute">{t.ai.humanLabel}</p>
          <p className="label pointer-events-none absolute bottom-0 right-0 translate-y-8 text-mute md:bottom-auto md:top-0 md:-translate-y-8">{t.ai.artificialLabel}</p>
        </div>
      </div>
    </div>
  );
}
