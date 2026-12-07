'use client';

import { useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Award, X } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { projectName, type Project } from '@/content/projects';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';

const ease = [0.16, 1, 0.3, 1] as const;

type Lenis = { stop: () => void; start: () => void };

/**
 * Apertura animada de un caso: el visual viaja desde la tarjeta (layoutId compartido)
 * y la ficha entra por capas. Esc o el botón cierran; el foco vuelve al elemento de origen.
 */
export function CasePreview({ project, locale, t, onClose }: { project: Project; locale: Locale; t: Dictionary; onClose: () => void }) {
  const reduce = useReducedMotion();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);
  const name = projectName(project, locale);
  const L = t.projects.labels;

  useEffect(() => {
    const origin = document.activeElement as HTMLElement | null;
    const lenis = (window as unknown as { __lenis?: Lenis }).__lenis;
    lenis?.stop();
    document.documentElement.style.overflow = 'hidden';
    closeRef.current?.focus({ preventScroll: true });

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'Tab' && dialogRef.current) {
        const f = dialogRef.current.querySelectorAll<HTMLElement>('a[href], button');
        if (!f.length) return;
        const first = f[0];
        const last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener('keydown', onKey);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.documentElement.style.overflow = '';
      lenis?.start();
      origin?.focus({ preventScroll: true });
    };
  }, [onClose]);

  const layer = (i: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    exit: reduce ? undefined : { opacity: 0, transition: { duration: 0.15 } },
    transition: { duration: 0.6, delay: 0.25 + i * 0.06, ease },
  });

  return (
    <div className="fixed inset-0 z-[70]" role="presentation">
      <motion.button
        type="button"
        tabIndex={-1}
        aria-hidden="true"
        onClick={onClose}
        initial={reduce ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="absolute inset-0 h-full w-full cursor-default bg-ink/85 backdrop-blur-sm"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="case-preview-title"
        data-lenis-prevent
        className="absolute inset-0 overflow-y-auto overscroll-contain lg:inset-y-6 lg:left-auto lg:right-6 lg:w-[min(74rem,calc(100vw-3rem))]"
      >
        <motion.div
          initial={reduce ? false : { opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={reduce ? undefined : { opacity: 0, transition: { duration: 0.25, delay: 0.1 } }}
          className="relative min-h-full border-line bg-carbon lg:min-h-0 lg:border"
        >
          <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-line bg-carbon/95 px-5 py-3 backdrop-blur lg:px-8">
            <p className="label text-platinum">{t.projects.preview.open}</p>
            <button ref={closeRef} type="button" onClick={onClose} className="grid h-10 w-10 place-items-center rounded-xs border border-line-strong hover:border-mineral">
              <X size={18} strokeWidth={1.5} aria-hidden="true" />
              <span className="sr-only">{t.projects.preview.close}</span>
            </button>
          </div>

          <div className="grid gap-8 p-5 lg:grid-cols-12 lg:gap-10 lg:p-8">
            <motion.div layoutId={reduce ? undefined : `visual-${project.slug}`} transition={{ duration: 0.75, ease }} className="relative aspect-[16/10] overflow-hidden lg:col-span-7">
              <ProjectVisual project={project} alt={`${L.visualAlt}: ${name}`} sizes="(min-width: 1024px) 44rem, 100vw" />
            </motion.div>

            <div className="lg:col-span-5">
              <motion.p {...layer(0)} className="label flex flex-wrap gap-3 text-platinum">
                <span>{t.projects.types[project.type]}</span>
                {project.inDevelopment && <span className="text-signal">{L.inDevelopment}</span>}
              </motion.p>
              <motion.h3 {...layer(1)} id="case-preview-title" className="wide mt-4 text-[clamp(1.9rem,3vw,2.8rem)] font-semibold leading-[0.98] tracking-[-0.03em]">
                {name}
              </motion.h3>
              <motion.p {...layer(2)} className="mt-2 text-platinum">
                {project.category[locale]}
              </motion.p>
              <motion.p {...layer(3)} className="mt-6 leading-relaxed">
                {project.summary[locale]}
              </motion.p>
              {project.recognition && (
                <motion.p {...layer(4)} className="mt-5 flex items-start gap-2 text-sm">
                  <Award size={16} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    {project.recognition[locale]}
                    {project.teamRecognition && <span className="block text-platinum">{L.teamNote}</span>}
                  </span>
                </motion.p>
              )}
              <motion.a {...layer(5)} href={`/${locale}/work/${project.slug}`} className="group mt-8 flex h-12 items-center justify-between gap-4 bg-mineral px-5 font-medium text-ink transition-colors hover:bg-garnet hover:text-mineral">
                {t.projects.preview.full}
                <ArrowUpRight size={18} aria-hidden="true" className="transition-transform group-hover:rotate-45" />
              </motion.a>
            </div>

            <motion.dl {...layer(6)} className="grid gap-6 border-t border-line pt-6 sm:grid-cols-2 lg:col-span-12 lg:grid-cols-3">
              <div>
                <dt className="label text-platinum">{L.challenge}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{project.challenge[locale]}</dd>
              </div>
              <div>
                <dt className="label text-platinum">{L.contribution}</dt>
                <dd className="mt-2 text-sm leading-relaxed">{project.contribution[locale]}</dd>
              </div>
              <div>
                <dt className="label text-platinum">{L.skills}</dt>
                <dd className="mt-2 flex flex-wrap gap-1.5">
                  {project.skills[locale].map((s) => (
                    <span key={s} className="border border-line px-2 py-1 text-xs">
                      {s}
                    </span>
                  ))}
                </dd>
              </div>
              {project.links && project.links.length > 0 && (
                <div className="sm:col-span-2 lg:col-span-3">
                  <dt className="label text-platinum">{L.links}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {project.links.map((l) => (
                      <a key={l.url} href={l.url} target="_blank" rel="noopener noreferrer" className="group inline-flex items-center gap-2 border border-line-strong px-3 py-2 text-sm hover:border-mineral">
                        {l.label}
                        <ArrowUpRight size={14} aria-hidden="true" className="transition-transform group-hover:rotate-45" />
                        <span className="sr-only">{t.ui.opensNewTab}</span>
                      </a>
                    ))}
                  </dd>
                </div>
              )}
            </motion.dl>
          </div>
        </motion.div>
      </div>
    </div>
  );
}
