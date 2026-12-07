export const locales = ['es', 'en', 'it'] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = 'es';
export const LOCALE_COOKIE = 'NEXT_LOCALE';

export const localeNames: Record<Locale, { short: string; long: string; htmlLang: string; og: string }> = {
  es: { short: 'ES', long: 'Español', htmlLang: 'es-MX', og: 'es_MX' },
  en: { short: 'EN', long: 'English', htmlLang: 'en', og: 'en_US' },
  it: { short: 'IT', long: 'Italiano', htmlLang: 'it', og: 'it_IT' },
};

export const isLocale = (value: string | undefined | null): value is Locale =>
  !!value && (locales as readonly string[]).includes(value);

/** Texto localizado para contenidos centralizados (proyectos, trayectoria…). */
export type Localized<T = string> = Record<Locale, T>;
