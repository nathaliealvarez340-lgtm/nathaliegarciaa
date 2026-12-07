'use client';

import { usePathname } from 'next/navigation';
import { localeNames, locales, LOCALE_COOKIE, type Locale } from '@/i18n/config';
import type { Dictionary } from '@/i18n/types';

/** Guarda la preferencia (cookie + localStorage) y navega a la misma página en otro idioma. */
export const rememberLocale = (locale: Locale) => {
  document.cookie = `${LOCALE_COOKIE}=${locale}; path=/; max-age=31536000; samesite=lax`;
  try {
    localStorage.setItem(LOCALE_COOKIE, locale);
  } catch {
    /* almacenamiento no disponible */
  }
};

export function LanguageSwitcher({ locale, t, compact = false }: { locale: Locale; t: Dictionary; compact?: boolean }) {
  const pathname = usePathname() || `/${locale}`;
  const rest = pathname.replace(/^\/(es|en|it)(?=\/|$)/, '');

  return (
    <div role="group" aria-label={t.ui.changeLanguage} className="flex items-center">
      {locales.map((l) => {
        const current = l === locale;
        return (
          <a
            key={l}
            href={`/${l}${rest}`}
            hrefLang={localeNames[l].htmlLang}
            lang={localeNames[l].htmlLang}
            aria-current={current ? 'true' : undefined}
            onClick={(event) => {
              rememberLocale(l);
              // Conserva la sección visible al cambiar de idioma.
              if (window.location.hash) event.currentTarget.href = `/${l}${rest}${window.location.hash}`;
            }}
            className={`label relative grid h-9 place-items-center rounded-sm ${compact ? 'w-8' : 'w-9'} transition-colors duration-300 ${
              current ? 'text-paper' : 'text-mute hover:bg-paper/[0.06] hover:text-paper'
            }`}
          >
            <span className="sr-only">{localeNames[l].long}</span>
            <span aria-hidden="true">{localeNames[l].short}</span>
            {current && <span aria-hidden="true" className="absolute inset-x-2 bottom-1 h-px bg-[image:var(--grad-brand)]" />}
          </a>
        );
      })}
    </div>
  );
}
