import type { Metadata } from 'next';
import { defaultLocale, localeNames, locales, type Locale } from '@/i18n/config';
import { siteUrl } from './site';

/** URLs canónicas y alternativas lingüísticas (hreflang) para una ruta sin prefijo de idioma. */
export const alternatesFor = (locale: Locale, path = ''): Metadata['alternates'] => ({
  canonical: `${siteUrl}/${locale}${path}`,
  languages: {
    ...Object.fromEntries(locales.map((l) => [localeNames[l].htmlLang, `${siteUrl}/${l}${path}`])),
    'x-default': `${siteUrl}/${defaultLocale}${path}`,
  },
});
