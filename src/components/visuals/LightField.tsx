'use client';

import { useEffect, useRef } from 'react';

type Props = {
  className?: string;
  /** Número de líneas de luz. */
  lines?: number;
  /** Intensidad global (0–1). */
  intensity?: number;
  /** Posición vertical del haz (0 arriba, 1 abajo). */
  band?: number;
};

/**
 * Campo de líneas de luz: ondas lineales finas con degradado de marca.
 * Canvas 2D ligero (sin WebGL), limitado a DPR 1.5, en pausa fuera de pantalla
 * y estático con prefers-reduced-motion. Sin formas circulares ni blobs.
 */
export function LightField({ className, lines = 42, intensity = 1, band = 0.62 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let width = 0;
    let height = 0;
    let raf = 0;
    let visible = true;
    let pointerX = 0.5;
    let pointerTarget = 0.5;
    let speedBoost = 0;
    let lastScroll = window.scrollY;
    const start = performance.now();

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const rect = canvas.getBoundingClientRect();
      width = rect.width;
      height = rect.height;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (now: number) => {
      const t = (now - start) / 1000;
      pointerX += (pointerTarget - pointerX) * 0.04;
      const sy = window.scrollY;
      speedBoost += (Math.min(Math.abs(sy - lastScroll), 60) / 60 - speedBoost) * 0.08;
      lastScroll = sy;

      ctx.clearRect(0, 0, width, height);
      ctx.globalCompositeOperation = 'lighter';

      const grad = ctx.createLinearGradient(0, 0, width, 0);
      grad.addColorStop(0, 'rgba(140,32,174,0)');
      grad.addColorStop(0.18, 'rgba(140,32,174,0.9)');
      grad.addColorStop(0.55, 'rgba(202,18,97,1)');
      grad.addColorStop(0.85, 'rgba(209,67,133,0.9)');
      grad.addColorStop(1, 'rgba(209,67,133,0)');
      ctx.strokeStyle = grad;

      const mobile = width < 640;
      const step = mobile ? 10 : 7;
      const baseY = height * band;
      const spread = height * (mobile ? 0.2 : 0.26);
      const speed = 0.22 + speedBoost * 0.9;

      for (let i = 0; i < lines; i++) {
        const k = i / (lines - 1);
        const offset = (k - 0.5) * spread;
        const alpha = (0.08 + Math.pow(1 - Math.abs(k - 0.5) * 2, 2) * 0.5) * intensity;
        ctx.globalAlpha = alpha;
        ctx.lineWidth = i % 7 === 0 ? 1.2 : 0.7;
        ctx.beginPath();
        for (let x = -step; x <= width + step; x += step) {
          const u = x / width;
          // Envolvente: las ondas se abren hacia el cursor y se cierran en los extremos
          const focus = Math.exp(-Math.pow((u - pointerX) * 2.2, 2));
          const env = Math.sin(Math.PI * Math.min(Math.max(u, 0), 1)) * (0.55 + focus * 0.6);
          const y =
            baseY +
            offset * (0.35 + env * 0.9) +
            Math.sin(u * 6.2 + t * speed * 2 + k * 2.4) * 46 * env +
            Math.sin(u * 13.0 - t * speed * 1.4 + k * 5.1) * 10 * env;
          if (x === -step) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Línea de horizonte nítida
      ctx.globalAlpha = 0.9 * intensity;
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(0, baseY + spread * 0.62);
      ctx.lineTo(width, baseY + spread * 0.62);
      ctx.stroke();

      ctx.globalAlpha = 1;
      ctx.globalCompositeOperation = 'source-over';
    };

    const loop = (now: number) => {
      if (visible) draw(now);
      raf = requestAnimationFrame(loop);
    };

    const onPointer = (e: PointerEvent) => {
      pointerTarget = e.clientX / window.innerWidth;
    };

    resize();
    const ro = new ResizeObserver(() => {
      resize();
      if (reduce) draw(start + 4000);
    });
    ro.observe(canvas);

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
    });
    io.observe(canvas);

    if (reduce) {
      draw(start + 4000);
    } else {
      window.addEventListener('pointermove', onPointer, { passive: true });
      raf = requestAnimationFrame(loop);
    }

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      window.removeEventListener('pointermove', onPointer);
    };
  }, [lines, intensity, band]);

  return <canvas ref={ref} aria-hidden="true" className={className} />;
}
