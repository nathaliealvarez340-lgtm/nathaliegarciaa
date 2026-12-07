'use client';

import { useSyncExternalStore, type ReactNode, type PointerEvent } from 'react';
import { ArrowUpRight, Clock3, Download, Mail, MapPin } from 'lucide-react';
import type { Dictionary } from '@/i18n/types';
import { contactLinks, documents, person } from '@/lib/site';
import { isWithinHours } from '@/lib/time';
import { LinkedInIcon, LinktreeIcon, WhatsAppIcon } from '@/components/ui/BrandIcons';
import { LiveClock } from '@/components/ui/LiveClock';
import { SplitText } from '@/components/motion/SplitText';
import { Reveal } from '@/components/motion/Reveal';
import { Eyebrow } from '@/components/ui/Eyebrow';

const subscribe = (cb: () => void) => {
  const id = window.setInterval(cb, 30_000);
  return () => window.clearInterval(id);
};

export function Contact({ t }: { t: Dictionary }) {
  const open = useSyncExternalStore(
    subscribe,
    () => isWithinHours(new Date(), person.timeZone, person.contactHours.from, person.contactHours.to),
    () => null,
  );

  const channels: { key: keyof Dictionary['contact']['channels']; href: string; icon: ReactNode; external: boolean }[] = [
    { key: 'linkedin', href: contactLinks.linkedin, icon: <LinkedInIcon width={22} height={22} />, external: true },
    { key: 'email', href: contactLinks.email, icon: <Mail size={22} strokeWidth={1.5} aria-hidden="true" />, external: false },
    { key: 'whatsapp', href: contactLinks.whatsapp, icon: <WhatsAppIcon width={22} height={22} />, external: true },
    { key: 'linktree', href: contactLinks.linktree, icon: <LinktreeIcon width={22} height={22} />, external: true },
  ];

  const onMove = (e: PointerEvent<HTMLAnchorElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${((e.clientX - r.left) / r.width) * 100}%`);
  };

  const hasDocs = documents.cv || documents.portfolio;

  return (
    <div className="relative overflow-hidden">
      <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-2/3 bg-[linear-gradient(0deg,rgb(140_32_174/0.16),rgb(202_18_97/0.06)_45%,transparent)]" />
      <div className="container-x section-y relative">
        <Eyebrow index="11">{t.contact.eyebrow}</Eyebrow>
        <h2 className="display mt-8 max-w-[14ch] text-[clamp(3rem,9vw,9rem)]">
          <SplitText text={t.contact.title} />
        </h2>

        <div className="mt-16 grid gap-12 lg:grid-cols-12">
          <ul className="border-t border-line lg:col-span-8">
            {channels.map((c, i) => (
              <Reveal as="li" key={c.key} delay={i * 0.06} className="border-b border-line">
                <a
                  href={c.href}
                  onPointerMove={onMove}
                  {...(c.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="btn-light group relative flex items-center gap-5 py-6 pr-2 sm:gap-8 sm:py-7"
                >
                  <span
                    aria-hidden="true"
                    className="absolute inset-0 -z-10 bg-[linear-gradient(90deg,rgb(140_32_174/0.22),rgb(202_18_97/0.12),transparent)] [clip-path:inset(0_100%_0_0)] transition-[clip-path] duration-700 ease-[var(--ease-expo)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-visible:[clip-path:inset(0_0_0_0)]"
                  />
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-xs border border-line-strong transition-[border-color,transform] duration-500 group-hover:-rotate-6 group-hover:border-rose sm:h-14 sm:w-14">
                    {c.icon}
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block text-[clamp(1.5rem,3.4vw,3rem)] font-medium leading-none tracking-[-0.04em] transition-transform duration-500 ease-[var(--ease-expo)] group-hover:translate-x-2">
                      {t.contact.channels[c.key].label}
                    </span>
                    <span className="label mt-2 block truncate text-mute">{t.contact.channels[c.key].hint}</span>
                  </span>
                  <ArrowUpRight
                    size={26}
                    strokeWidth={1.4}
                    aria-hidden="true"
                    className="shrink-0 text-mute transition-[transform,color] duration-500 ease-[var(--ease-expo)] group-hover:rotate-45 group-hover:text-paper"
                  />
                  {c.external && <span className="sr-only">{t.ui.opensNewTab}</span>}
                </a>
              </Reveal>
            ))}
          </ul>

          <aside className="grid content-start gap-3 lg:col-span-4">
            <Reveal className="glass rounded-xs p-6">
              <p className="label flex items-center gap-2 text-mute">
                <MapPin size={14} aria-hidden="true" /> {t.contact.locationLabel}
              </p>
              <p className="mt-3 text-lg">{t.contact.location}</p>
            </Reveal>
            <Reveal delay={0.06} className="glass rounded-xs p-6">
              <p className="label flex items-center gap-2 text-mute">
                <Clock3 size={14} aria-hidden="true" /> {t.contact.hoursLabel}
              </p>
              <p className="mt-3 text-lg">{t.contact.hours}</p>
              <div className="mt-5 flex items-center justify-between gap-4 border-t border-line pt-4 text-sm">
                <span className="text-mute">{t.contact.localTime}</span>
                <span className="font-medium tabular-nums">
                  <LiveClock />
                </span>
              </div>
              {open !== null && (
                <p className="mt-3 flex items-center gap-2 text-sm">
                  <span aria-hidden="true" className={`h-1.5 w-1.5 rotate-45 ${open ? 'animate-pulse-dot bg-rose' : 'bg-mute'}`} />
                  <span className={open ? 'text-paper' : 'text-mute'}>{open ? t.contact.open : t.contact.closed}</span>
                </p>
              )}
            </Reveal>
            {/* Documentos: solo aparecen cuando existen archivos reales (ver src/lib/site.ts) */}
            {hasDocs && (
              <Reveal delay={0.12} className="glass grid gap-2 rounded-xs p-6">
                <p className="label text-mute">{t.contact.documents}</p>
                {documents.cv && (
                  <a href={documents.cv} download className="flex items-center justify-between border-b border-line py-3 hover:text-rose">
                    {t.contact.cv} <Download size={16} aria-hidden="true" />
                  </a>
                )}
                {documents.portfolio && (
                  <a href={documents.portfolio} download className="flex items-center justify-between py-3 hover:text-rose">
                    {t.contact.portfolio} <Download size={16} aria-hidden="true" />
                  </a>
                )}
              </Reveal>
            )}
          </aside>
        </div>
      </div>
    </div>
  );
}
