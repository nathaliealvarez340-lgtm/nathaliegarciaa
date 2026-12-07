import es from './dictionaries/es';
import en from './dictionaries/en';
import it from './dictionaries/it';
import type { Locale } from './config';
import type { Dictionary } from './types';

export const dictionaries: Record<Locale, Dictionary> = { es, en, it };

export const getDictionary = (locale: Locale): Dictionary => dictionaries[locale];
