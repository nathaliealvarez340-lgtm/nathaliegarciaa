'use client';

import { useRef } from 'react';
import {motion, useScroll, useTransform} from 'motion/react';
import { useReducedMotion } from '@/lib/useReducedMotion';
import { ArrowUp, Mail } from 'lucide-react';
import type { Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';
import { contactLinks } from '@/lib/site';
import { sections } from '@/components/nav/Navigation';
import { LanguageSwitcher } from '@/components/nav/LanguageSwitcher';
import { LinkedInIcon, LinktreeIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';

/** Cierre como declaración de marca: MAKE IT UNSTOPPABLE. a gran formato. */
export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  const ref = useRef<HTMLElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end end'] });
  const x1 = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['-8%', '0%']);
  const x2 = useTransform(scrollYProgress, [0, 1], reduce ? ['0%', '0%'] : ['8%', '0%']);
  const line = useTransform(scrollYProgress, [0.2, 1], [0, 1]);

  const socials = [
    { label: 'LinkedIn', href: contactLinks.linkedin, icon: <LinkedInIcon width={18} height={18} />, external: true },
    { label: 'Email', href: contactLinks.email, icon: <Mail size={18} strokeWidth={1.5} aria-hidden="true" />, external: false },
    { label: 'WhatsApp', href: contactLinks.whatsapp, icon: <WhatsAppIcon width={18} height={18} />, external: true },
    { label: 'Linktree', href: contactLinks.linktree, icon: <LinktreeIcon width={18} height={18} />, external: true },
  ];

  return (
    <footer ref={ref} className="relative overflow-hidden border-t border-line bg-ink pt-24">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-[70%] bg-[linear-gradient(0deg,rgb(140_32_174/0.28),rgb(202_18_97/0.1)_40%,transparent)]" />

      <div className="container-x relative">
        <p className="mb-10 font-serif text-[clamp(1.4rem,2.4vw,2.2rem)] italic text-mute">{t.footer.thanks}</p>
        <p className="sr-only">{t.footer.statement}</p>
        <div aria-hidden="true" className="select-none font-sans font-semibold uppercase leading-[0.8] tracking-[-0.065em]">
          <motion.span style={{ x: x1 }} className="block text-[clamp(3rem,14.2vw,16rem)]">
            Make it
          </motion.span>
          <motion.span style={{ x: x2 }} className="block text-right text-[clamp(3rem,14.2vw,16rem)]">
            <span className="text-gradient">Unstop</span>
            <span className="font-serif font-normal normal-case italic tracking-[-0.03em]">pable.</span>
          </motion.span>
        </div>

        <motion.div style={{ scaleX: line }} aria-hidden="true" className="mt-12 h-px origin-left bg-[image:var(--grad-brand)]" />

        <div className="grid gap-12 py-14 md:grid-cols-12">
          <div className="md:col-span-4">
            <p className="text-2xl font-medium tracking-[-0.03em]">Nathalie Garcia A.</p>
            <p className="mt-2 font-serif text-xl italic text-mute">Business × Technology × Creativity</p>
          </div>
          <nav aria-label={t.footer.navigate} className="md:col-span-3">
            <p className="label text-mute">{t.footer.navigate}</p>
            <ul className="mt-4 grid grid-cols-2 gap-x-6 gap-y-2 text-sm">
              {sections.map((s) => (
                <li key={s.id}>
                  <a href={`/${locale}#${s.id}`} className="text-paper/80 transition-colors hover:text-rose">
                    {t.nav[s.key]}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <div className="md:col-span-3">
            <p className="label text-mute">{t.footer.connect}</p>
            <ul className="mt-4 grid gap-2 text-sm">
              {socials.map((s) => (
                <li key={s.label}>
                  <a
                    href={s.href}
                    {...(s.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                    className="group inline-flex items-center gap-3 text-paper/80 transition-colors hover:text-paper"
                  >
                    <span className="text-mute transition-colors group-hover:text-rose">{s.icon}</span>
                    {s.label}
                    {s.external && <span className="sr-only">{t.ui.opensNewTab}</span>}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="md:col-span-2">
            <p className="label text-mute">{t.ui.language}</p>
            <div className="mt-3 -ml-2">
              <LanguageSwitcher locale={locale} t={t} />
            </div>
          </div>
        </div>

        <div className="label flex flex-col gap-4 border-t border-line py-6 text-mute sm:flex-row sm:items-center sm:justify-between">
          <span>
            © <Year /> Nathalie Garcia A. {t.footer.rights}
          </span>
          <span className="hidden md:inline">{t.footer.crafted}</span>
          <a href={`/${locale}#inicio`} className="inline-flex items-center gap-2 text-paper/80 hover:text-paper">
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
