import { describe, expect, it } from 'vitest';
import { dictionaries } from '@/i18n/dictionaries';
import { locales } from '@/i18n/config';

/** Devuelve la "forma" de un objeto: rutas de claves y longitudes de arreglos. */
const shape = (value: unknown, path = ''): string[] => {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))];
  if (value && typeof value === 'object') return Object.entries(value).flatMap(([k, v]) => shape(v, `${path}.${k}`));
  return [path];
};

/** Todos los textos, salvo `tail` (final opcional de una frase de la narrativa). */
const strings = (value: unknown): string[] =>
  Array.isArray(value)
    ? value.flatMap(strings)
    : value && typeof value === 'object'
      ? Object.entries(value).flatMap(([k, v]) => (k === 'tail' ? [] : strings(v)))
      : typeof value === 'string'
        ? [value]
        : [];

describe('diccionarios', () => {
  it('los tres idiomas tienen exactamente la misma estructura', () => {
    const base = shape(dictionaries.es);
    for (const l of locales) expect(shape(dictionaries[l])).toEqual(base);
  });

  it('no hay textos vacíos', () => {
    for (const l of locales) for (const s of strings(dictionaries[l])) expect(s.trim().length).toBeGreaterThan(0);
  });

  it('MAKE IT UNSTOPPABLE. se mantiene en inglés en todos los idiomas', () => {
    for (const l of locales) expect(dictionaries[l].footer.statement).toBe('MAKE IT UNSTOPPABLE.');
  });

  it('las traducciones no son copias del español en textos clave', () => {
    for (const l of ['en', 'it'] as const) {
      expect(dictionaries[l].hero.lede).not.toBe(dictionaries.es.hero.lede);
      expect(dictionaries[l].contact.title).not.toBe(dictionaries.es.contact.title);
      expect(dictionaries[l].profile.title).not.toBe(dictionaries.es.profile.title);
    }
  });

  it('los títulos solicitados en el brief están presentes', () => {
    const es = dictionaries.es;
    expect(es.profile.title).toBe('Más allá de una disciplina.');
    expect(es.disciplines.title).toBe('Tres disciplinas. Una visión.');
    expect(es.journey.title).toBe('Construir también significa evolucionar.');
    expect(es.method.title).toBe('Del análisis a la ejecución.');
    expect(es.projects.title).toBe('Estrategia en acción.');
    expect(es.ecosystem.title).toBe('Tecnología con propósito.');
    expect(es.value.title).toBe('El valor de pensar diferente.');
    expect(dictionaries.en.contact.title).toBe('What can we build together?');
  });
});
