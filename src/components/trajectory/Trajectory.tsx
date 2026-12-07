'use client';

import { useCallback, useEffect, useRef, useState, type ComponentType, type ReactNode, type RefObject } from 'react';
import { animate, motion, useInView, useMotionValue, useMotionValueEvent, useTransform, type MotionValue } from 'motion/react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { chapterName, journey } from '@/content/journey';
import { useReducedMotion } from '@/lib/useReducedMotion';
import {
  ChapterCoparmex,
  ChapterFagren,
  ChapterFuture,
  ChapterMaia,
  ChapterSuut,
  ChapterTec,
  type ChapterProps,
} from './Chapters';

/** Composición y ancho de cada capítulo: cada uno tiene su propia identidad. */
const chapters: Record<string, { C: ComponentType<ChapterProps>; surface: string; width: string }> = {
  'fagren-one': { C: ChapterFagren, surface: 'bg-carbon', width: 'lg:w-[68vw]' },
  maia: { C: ChapterMaia, surface: 'bg-burgundy', width: 'lg:w-[94vw]' },
  tec: { C: ChapterTec, surface: 'bg-mineral', width: 'lg:w-[58vw]' },
  suut: { C: ChapterSuut, surface: 'bg-ink', width: 'lg:w-[72vw]' },
  coparmex: { C: ChapterCoparmex, surface: 'bg-plum', width: 'lg:w-[70vw]' },
  future: { C: ChapterFuture, surface: 'bg-ink', width: 'lg:w-[86vw]' },
};

type Mode = 'pinned' | 'swipe';
type Box = { left: number; width: number };

/**
 * TRAYECTORIA · storytelling horizontal
 * - Escritorio: GSAP ScrollTrigger fija la sección y el scroll vertical desplaza la pista
 *   horizontalmente (scrub, reversible, se libera al final). El progreso alimenta valores de Motion
 *   con los que cada capítulo coreografía su propia entrada.
 * - Móvil, tablet o movimiento reducido: carril horizontal táctil con scroll-snap y botones.
 */
export function Trajectory({ locale, t }: { locale: Locale; t: Dictionary }) {
  const reduce = useReducedMotion();
  const [mode, setMode] = useState<Mode>('swipe');
  const sectionRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLOListElement>(null);
  const boxes = useRef<Box[]>([]);
  const dims = useRef({ distance: 1, viewport: 1, first: 0 });
  const triggerRef = useRef<ScrollTrigger | null>(null);
  const progress = useMotionValue(0);
  const [current, setCurrent] = useState(0);

  // Modo según el dispositivo y la preferencia de movimiento.
  useEffect(() => {
    const mq = window.matchMedia('(min-width: 1024px)');
    const update = () => setMode(mq.matches && !reduce ? 'pinned' : 'swipe');
    update();
    mq.addEventListener('change', update);
    return () => mq.removeEventListener('change', update);
  }, [reduce]);

  const measure = useCallback(() => {
    const track = trackRef.current;
    const viewport = viewportRef.current;
    if (!track || !viewport) return;
    const items = Array.from(track.children) as HTMLElement[];
    boxes.current = items.map((el) => ({ left: el.offsetLeft, width: el.offsetWidth }));
    const vw = viewport.clientWidth;
    // En modo fijado el primer elemento de la pista es la introducción.
    const first = track.firstElementChild?.hasAttribute('data-intro') ? 1 : 0;
    dims.current = { distance: Math.max(1, track.scrollWidth - vw), viewport: vw, first };
  }, []);

  // Escritorio: pin + scrub con GSAP.
  useEffect(() => {
    if (mode !== 'pinned') return;
    gsap.registerPlugin(ScrollTrigger);
    const track = trackRef.current!;
    const ctx = gsap.context(() => {
      const tween = gsap.to(track, {
        x: () => -dims.current.distance,
        ease: 'none',
        onUpdate() {
          progress.set(this.progress());
        },
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top top',
          end: () => `+=${dims.current.distance}`,
          pin: true,
          scrub: 0.6,
          anticipatePin: 1,
          invalidateOnRefresh: true,
          onRefreshInit: measure,
        },
      });
      triggerRef.current = tween.scrollTrigger ?? null;
    });
    measure();
    ScrollTrigger.refresh();
    const onLoad = () => ScrollTrigger.refresh();
    window.addEventListener('load', onLoad);
    document.fonts?.ready.then(onLoad);
    return () => {
      window.removeEventListener('load', onLoad);
      triggerRef.current = null;
      ctx.revert();
      progress.set(0);
    };
  }, [mode, measure, progress]);

  // Móvil / reducido: el progreso viene del scroll nativo del carril.
  useEffect(() => {
    if (mode !== 'swipe') return;
    const viewport = viewportRef.current!;
    measure();
    const onScroll = () => progress.set(viewport.scrollLeft / dims.current.distance);
    onScroll();
    viewport.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', measure);
    return () => {
      viewport.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', measure);
    };
  }, [mode, measure, progress]);

  // Capítulo actual (el que ocupa el centro del encuadre).
  useMotionValueEvent(progress, 'change', (p) => {
    const center = p * dims.current.distance + dims.current.viewport / 2;
    let idx = 0;
    boxes.current.forEach((b, i) => {
      if (center >= b.left) idx = i;
    });
    const chapter = Math.max(0, idx - dims.current.first);
    if (chapter !== current) setCurrent(chapter);
  });

  const goTo = (chapter: number) => {
    const target = Math.min(journey.length - 1, Math.max(0, chapter));
    const box = boxes.current[target + dims.current.first];
    if (!box) return;
    const ratio = Math.min(1, box.left / dims.current.distance);
    if (mode === 'pinned' && triggerRef.current) {
      const st = triggerRef.current;
      const y = st.start + ratio * (st.end - st.start);
      const lenis = (window as unknown as { __lenis?: { scrollTo: (y: number, o?: object) => void } }).__lenis;
      if (lenis) lenis.scrollTo(y, { duration: 1.2 });
      else window.scrollTo({ top: y, behavior: reduce ? 'auto' : 'smooth' });
    } else {
      const pad = parseFloat(getComputedStyle(trackRef.current!).paddingLeft) || 0;
      viewportRef.current?.scrollTo({ left: box.left - pad, behavior: reduce ? 'auto' : 'smooth' });
    }
  };

  const pinned = mode === 'pinned';

  const intro = (
    <>
      <div>
        <p className="label flex items-center gap-3 text-platinum">
          <span className="text-signal">03</span>
          <span aria-hidden="true" className="h-px w-6 bg-line-strong" />
          {t.journey.eyebrow}
        </p>
        <h2 className="headline mt-6 max-w-[14ch]">{t.journey.title}</h2>
        <p className="mt-6 max-w-[38ch] leading-relaxed text-platinum">{t.journey.intro}</p>
      </div>
      <p className="label flex items-center gap-3 text-mineral">
        {pinned ? t.journey.hint : t.journey.swipe}
        <ArrowRight size={14} aria-hidden="true" />
      </p>
    </>
  );

  return (
    <div ref={sectionRef} className={`relative bg-ink ${pinned ? 'h-[100svh] overflow-hidden' : ''}`}>
      {!pinned && <div className="container-x flex flex-col gap-8 pt-[var(--section)] pb-4">{intro}</div>}
      <div
        ref={viewportRef}
        tabIndex={pinned ? undefined : 0}
        aria-label={pinned ? undefined : t.journey.swipe}
        className={pinned ? 'h-full' : 'no-scrollbar snap-x snap-mandatory scroll-px-[var(--gutter)] overflow-x-auto overscroll-x-contain'}
      >
        <ol ref={trackRef} className={`flex ${pinned ? 'h-full w-max will-change-transform' : 'w-max gap-3 px-[var(--gutter)] py-6'}`}>
          {pinned && <li data-intro className="flex h-full w-[40vw] shrink-0 flex-col justify-between gap-10 px-[var(--gutter)] pb-28 pt-28">{intro}</li>}

          {journey.map((item, i) => (
            <Chapter key={item.id} index={i} pinned={pinned} reduce={reduce} progress={progress} boxes={boxes} dims={dims} viewportRef={viewportRef}>
              {(enter) => {
                const cfg = chapters[item.id];
                const C = cfg.C;
                return (
                  <article
                    aria-label={`${String(i + 1).padStart(2, '0')} ${chapterName(item, locale)}`}
                    className={`relative h-full overflow-hidden ${cfg.surface} ${item.id === 'tec' ? 'text-ink' : ''} ${
                      pinned ? 'px-[clamp(2rem,3.4vw,3.5rem)] pb-28 pt-28' : 'rounded-xs p-6'
                    }`}
                  >
                    <C item={item} index={i} locale={locale} t={t} enter={enter} />
                  </article>
                );
              }}
            </Chapter>
          ))}
        </ol>
      </div>

      {/* Indicador de progreso discreto + controles */}
      <div className={`${pinned ? 'absolute inset-x-0 bottom-0' : ''} border-t border-line bg-ink`}>
        <div className="container-x flex items-center gap-4 py-4">
          <p className="label w-40 shrink-0 truncate text-mineral sm:w-64" aria-live="polite">
            <span className="text-signal">{String(current + 1).padStart(2, '0')}</span>
            <span className="text-platinum"> / {String(journey.length).padStart(2, '0')} </span>
            <span className="ml-2">{chapterName(journey[current], locale)}</span>
          </p>
          <div aria-hidden="true" className="flex flex-1 gap-1">
            {journey.map((item, i) => (
              <Segment key={item.id} i={i} progress={progress} boxes={boxes} dims={dims} />
            ))}
          </div>
          <div className="flex shrink-0 gap-1">
            <button type="button" onClick={() => goTo(current - 1)} disabled={current === 0} className="grid h-9 w-9 place-items-center rounded-xs border border-line-strong text-mineral transition-colors hover:border-mineral disabled:opacity-30">
              <ArrowLeft size={15} aria-hidden="true" />
              <span className="sr-only">{t.journey.prev}</span>
            </button>
            <button type="button" onClick={() => goTo(current + 1)} disabled={current === journey.length - 1} className="grid h-9 w-9 place-items-center rounded-xs border border-line-strong text-mineral transition-colors hover:border-mineral disabled:opacity-30">
              <ArrowRight size={15} aria-hidden="true" />
              <span className="sr-only">{t.journey.next}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

type Shared = {
  progress: MotionValue<number>;
  boxes: RefObject<Box[]>;
  dims: RefObject<{ distance: number; viewport: number; first: number }>;
};

/** Valor de entrada del capítulo (0 → 1). En modo táctil se anima al entrar en pantalla. */
function Chapter({
  index,
  pinned,
  reduce,
  progress,
  boxes,
  dims,
  viewportRef,
  children,
}: Shared & {
  index: number;
  pinned: boolean;
  reduce: boolean;
  viewportRef: RefObject<HTMLDivElement | null>;
  children: (enter: MotionValue<number>) => ReactNode;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const local = useMotionValue(reduce ? 1 : 0);
  const inView = useInView(ref, { root: viewportRef, amount: 0.35, once: true });

  const scrubbed = useTransform(progress, (p) => {
    const { distance, viewport, first } = dims.current;
    const b = boxes.current[index + first];
    if (!b) return 1;
    const x = p * distance;
    return Math.min(1, Math.max(0, (x - (b.left - viewport * 0.92)) / (viewport * 0.62)));
  });

  useEffect(() => {
    if (pinned) return;
    if (reduce) local.set(1);
    else if (inView) animate(local, 1, { duration: 1.6, ease: [0.16, 1, 0.3, 1] });
  }, [pinned, reduce, inView, local]);

  const cfg = chapters[journey[index].id];
  return (
    <li ref={ref} className={`relative shrink-0 snap-start ${pinned ? `h-full ${cfg.width}` : 'w-[86vw] max-w-[40rem]'}`}>
      {children(pinned ? scrubbed : local)}
    </li>
  );
}

/** Segmento del indicador: se llena mientras su capítulo atraviesa el encuadre. */
function Segment({ i, progress, boxes, dims }: Shared & { i: number }) {
  const fill = useTransform(progress, (p) => {
    const { distance, viewport, first } = dims.current;
    const b = boxes.current[i + first];
    if (!b) return 0;
    const x = p * distance + viewport / 2;
    // El último capítulo nunca llega al centro: su segmento se completa al final del recorrido.
    const span = Math.max(1, Math.min(b.width, distance + viewport / 2 - b.left));
    return Math.min(1, Math.max(0, (x - b.left) / span));
  });
  return (
    <span className="relative h-[3px] flex-1 overflow-hidden bg-line-strong">
      <motion.span style={{ scaleX: fill }} className="absolute inset-0 origin-left bg-mineral" />
    </span>
  );
}
