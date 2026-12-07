'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'motion/react';
import { ArrowUp, Mail } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { contactLinks } from '@/lib/site';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { sections } from '@/components/nav/Navigation';
import { LanguageSwitcher } from '@/components/nav/LanguageSwitcher';
import { LinkedInIcon, LinktreeIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

/** Cierre: el lema se compone con el scroll (tracking que se cierra) sobre una línea que se traza. */
export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const tracking = useTransform(scrollYProgress, [0, 0.9], reduce ? ['-0.02em', '-0.02em'] : ['0.08em', '-0.02em']);
  const line = useTransform(scrollYProgress, [0.2, 1], [0, 1]);

  const socials = [
    { label: 'LinkedIn', href: contactLinks.linkedin, icon: <LinkedInIcon width={17} height={17} />, external: true },
    { label: 'Email', href: contactLinks.email, icon: <Mail size={17} strokeWidth={1.5} aria-hidden="true" />, external: false },
    { label: 'WhatsApp', href: contactLinks.whatsapp, icon: <WhatsAppIcon width={17} height={17} />, external: true },
    { label: 'Linktree', href: contactLinks.linktree, icon: <LinktreeIcon width={17} height={17} />, external: true },
  ];

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-carbon pt-20">
      <div className="container-x">
        <p className="label text-platinum">{t.footer.thanks}</p>
        <motion.p
          style={{ letterSpacing: tracking }}
          className="wide mt-6 text-[clamp(1.6rem,5.2vw,5rem)] sm:whitespace-nowrap font-semibold uppercase leading-none"
        >
          {t.footer.statement}
        </motion.p>
        <motion.div style={{ scaleX: reduce ? 1 : line }} aria-hidden="true" className="mt-10 h-[3px] origin-left bg-garnet" />

        <div className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="wide text-xl font-semibold uppercase tracking-[-0.01em]">Nathalie Garcia A.</p>
            <p className="label mt-3 text-platinum">BUSINESS. TECHNOLOGY. CREATIVITY.</p>
          </div>
          <nav aria-label={t.footer.navigate} className="md:col-span-3">
            <p className="label text-platinum">{t.footer.navigate}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`/${locale}#${s.id}`} className="text-mineral/80 transition-colors hover:text-mineral">
                    {t.nav[s.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label text-platinum">{t.footer.connect}</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group inline-flex items-center gap-3 text-mineral/80 transition-colors hover:text-mineral"
                  >
                    <span className="text-platinum transition-colors group-hover:text-signal">{s.icon}</span>
                    {s.label}
                    {s.external && <span className="sr-only">{t.ui.opensNewTab}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label text-platinum">{t.ui.language}</p>
            <div className="-ml-2 mt-3">
              <LanguageSwitcher locale={locale} t={t} />
            </div>
          </div>
        </div>

        <div className="label flex flex-col gap-4 border-t border-line py-6 text-platinum sm:flex-row sm:items-center sm:justify-between">
          <span>
            © <Year /> Nathalie Garcia A. {t.footer.rights}
          </span>
          <span className="hidden md:inline">{t.footer.crafted}</span>
          <a href={`/${locale}#inicio`} className="inline-flex items-center gap-2 text-mineral/80 hover:text-mineral">
            {t.ui.backTop} <ArrowUp size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function Year() {
  return <span suppressHydrationWarning>{new Date().getFullYear()}</span>;
}
