'use client';

import { useEffect, useState } from 'react';
import {AnimatePresence, motion} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { BriefcaseBusiness, Compass, House, Layers3, Mail, Menu, Route, UserRound, X, type LucideIcon } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { LanguageSwitcher } from './LanguageSwitcher';
import { useActiveSection } from './useActiveSection';
import { contactLinks } from '@/lib/site';
import { LinkedInIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

export const sections: { id: string; key: keyof Dictionary['nav']; icon: LucideIcon }[] = [
  { id: 'inicio', key: 'home', icon: House },
  { id: 'perfil', key: 'profile', icon: UserRound },
  { id: 'trayectoria', key: 'journey', icon: Route },
  { id: 'competencias', key: 'skills', icon: Layers3 },
  { id: 'proyectos', key: 'projects', icon: BriefcaseBusiness },
  { id: 'filosofia', key: 'philosophy', icon: Compass },
  { id: 'contacto', key: 'contact', icon: Mail },
];

export function Navigation({ locale, t }: { locale: Locale; t: Dictionary }) {
  const active = useActiveSection(sections.map((s) => s.id));
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reduce = useReducedMotion();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const lenis = (window as unknown as { __lenis?: { stop: () => void; start: () => void } }).__lenis;
    document.documentElement.style.overflow = open ? 'hidden' : '';
    if (open) lenis?.stop();
    else lenis?.start();
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  const href = (id: string) => `/${locale}#${id}`;
  const activeLabel = active ? t.nav[sections.find((s) => s.id === active)?.key ?? 'home'] : t.nav.home;

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      {/* ---------- Escritorio: navegación flotante con botones expandibles ---------- */}
      <div className="pointer-events-none hidden justify-center pt-5 lg:flex">
        <nav
          aria-label={t.nav.label}
          className={`glass pointer-events-auto flex items-center gap-1 rounded-md p-1.5 transition-[background,box-shadow] duration-700 ${
            scrolled ? '' : 'bg-transparent!'
          }`}
        >
          <a
            href={href('inicio')}
            className="mr-2 flex h-10 items-center gap-2 rounded-sm px-3 font-serif text-xl italic tracking-tight"
            aria-label="Nathalie Garcia A."
          >
            <span aria-hidden="true">N</span>
            <span aria-hidden="true" className="h-4 w-px bg-line-strong" />
            <span aria-hidden="true" className="text-gradient">G</span>
          </a>
          <ul className="flex items-center gap-0.5">
            {sections.map(({ id, key, icon: Icon }) => {
              const isActive = active === id;
              return (
                <li key={id}>
                  <a
                    href={href(id)}
                    aria-current={isActive ? 'location' : undefined}
                    className={`group relative flex h-10 items-center rounded-sm px-[11px] transition-[background-color,color,box-shadow] duration-500 ease-[var(--ease-expo)] hover:bg-paper/[0.07] hover:shadow-[inset_0_0_0_1px_rgb(245_245_245/0.08),0_0_24px_-6px_rgb(202_18_97/0.55)] focus-visible:bg-paper/[0.07] ${
                      isActive ? 'text-paper' : 'text-mute hover:text-paper'
                    }`}
                  >
                    <Icon size={18} strokeWidth={1.5} aria-hidden="true" className={`shrink-0 transition-colors duration-500 ${isActive ? 'text-rose' : ''}`} />
                    <span className="grid grid-cols-[0fr] transition-[grid-template-columns] duration-500 ease-[var(--ease-expo)] group-hover:grid-cols-[1fr] group-focus-visible:grid-cols-[1fr]">
                      <span className="overflow-hidden">
                        <span className="block -translate-x-3 whitespace-nowrap pl-2 pr-0.5 text-[0.8125rem] font-medium tracking-tight opacity-0 [clip-path:inset(0_100%_0_0)] transition-[transform,opacity,clip-path] duration-500 ease-[var(--ease-expo)] group-hover:translate-x-0 group-hover:opacity-100 group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:translate-x-0 group-focus-visible:opacity-100 group-focus-visible:[clip-path:inset(0_0_0_0)]">
                          {t.nav[key]}
                        </span>
                      </span>
                    </span>
                    <span
                      aria-hidden="true"
                      className={`absolute inset-x-2.5 -bottom-px h-px bg-[image:var(--grad-brand)] transition-transform duration-700 ease-[var(--ease-expo)] ${
                        isActive ? 'scale-x-100' : 'scale-x-0'
                      }`}
                    />
                  </a>
                </li>
              );
            })}
          </ul>
          <span aria-hidden="true" className="mx-2 h-5 w-px bg-line-strong" />
          <LanguageSwitcher locale={locale} t={t} />
        </nav>
      </div>

      {/* ---------- Móvil y tablet: barra superior + menú a pantalla completa ---------- */}
      <div className="lg:hidden">
        <div className={`container-x flex h-16 items-center gap-3 transition-colors duration-500 ${scrolled || open ? 'glass border-x-0! border-t-0!' : ''}`}>
          <a href={href('inicio')} className="font-serif text-xl italic" aria-label="Nathalie Garcia A." onClick={() => setOpen(false)}>
            N<span className="text-gradient">G</span>
          </a>
          <span aria-hidden="true" className="h-4 w-px bg-line-strong" />
          <span className="label min-w-0 flex-1 truncate text-mute" aria-live="polite">
            <span className="sr-only">{t.ui.current}: </span>
            {activeLabel}
          </span>
          <LanguageSwitcher locale={locale} t={t} compact />
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            className="grid h-10 w-10 place-items-center rounded-sm border border-line-strong"
          >
            <span className="sr-only">{open ? t.ui.menuClose : t.ui.menuOpen}</span>
            {open ? <X size={18} strokeWidth={1.5} aria-hidden="true" /> : <Menu size={18} strokeWidth={1.5} aria-hidden="true" />}
          </button>
        </div>

        <AnimatePresence>
          {open && (
            <motion.div
              id="mobile-menu"
              initial={reduce ? false : { clipPath: 'inset(0 0 100% 0)' }}
              animate={{ clipPath: 'inset(0 0 0% 0)' }}
              exit={reduce ? undefined : { clipPath: 'inset(0 0 100% 0)' }}
              transition={{ duration: 0.7, ease: [0.7, 0, 0.2, 1] }}
              className="fixed inset-x-0 bottom-0 top-16 flex flex-col overflow-y-auto bg-ink/95 backdrop-blur-xl"
            >
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-1/2 bg-[linear-gradient(0deg,rgb(140_32_174/0.22),transparent)]" />
              <nav aria-label={t.nav.label} className="container-x relative flex-1 pt-6">
                <ul>
                  {sections.map(({ id, key, icon: Icon }, i) => (
                    <motion.li
                      key={id}
                      initial={reduce ? false : { opacity: 0, x: -24 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.05, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                    >
                      <a
                        href={href(id)}
                        onClick={() => setOpen(false)}
                        aria-current={active === id ? 'location' : undefined}
                        className="flex items-center gap-4 border-b border-line py-4"
                      >
                        <span className="label w-6 text-mute">{String(i + 1).padStart(2, '0')}</span>
                        <Icon size={20} strokeWidth={1.5} aria-hidden="true" className={active === id ? 'text-rose' : 'text-mute'} />
                        <span className={`font-serif text-[2.1rem] leading-none ${active === id ? 'italic text-paper' : 'text-paper/85'}`}>{t.nav[key]}</span>
                      </a>
                    </motion.li>
                  ))}
                </ul>
              </nav>
              <div className="container-x relative grid grid-cols-2 gap-2 py-6">
                <a href={contactLinks.linkedin} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-2 rounded-sm px-4 py-3 text-sm">
                  <LinkedInIcon /> LinkedIn
                </a>
                <a href={contactLinks.whatsapp} target="_blank" rel="noopener noreferrer" className="glass flex items-center gap-2 rounded-sm px-4 py-3 text-sm">
                  <WhatsAppIcon /> WhatsApp
                </a>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </header>
  );
}
