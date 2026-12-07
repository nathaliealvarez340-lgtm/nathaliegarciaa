import { describe, expect, it } from 'vitest';
import { projects } from '@/content/projects';
import { journey } from '@/content/journey';
import { ecosystem } from '@/content/ecosystem';
import { locales } from '@/i18n/config';
import { contactLinks, documents } from '@/lib/site';

describe('proyectos', () => {
  it('incluye los 11 proyectos del brief con slugs únicos', () => {
    expect(projects).toHaveLength(11);
    expect(new Set(projects.map((p) => p.slug)).size).toBe(11);
    const names = projects.map((p) => p.name);
    for (const n of ['Perfect Choice', 'NTT DATA', 'Industrial Dryx', 'Orbit Nexus', 'BET', 'OFF', 'KAIROS', 'Identidad corporativa', 'SUUT', 'COPARMEX', 'K-BANG']) {
      expect(names).toContain(n);
    }
  });

  it('cada proyecto tiene contexto, categoría, desafío, contribución, solución y competencias en los tres idiomas', () => {
    for (const p of projects) {
      for (const l of locales) {
        for (const field of [p.category, p.summary, p.context, p.challenge, p.contribution, p.solution]) {
          expect(field[l].trim().length).toBeGreaterThan(3);
        }
        expect(p.skills[l].length).toBeGreaterThan(1);
      }
    }
  });

  it('no contiene cifras inventadas (porcentajes o montos)', () => {
    const text = JSON.stringify(projects);
    expect(text).not.toMatch(/\d+\s?%/);
    expect(text).not.toMatch(/\$\s?\d/);
  });

  it('los reconocimientos de retos académicos se marcan como logros de equipo', () => {
    for (const p of projects.filter((p) => p.recognition)) {
      expect(p.type).toBe('academic');
      expect(p.teamRecognition).toBe(true);
    }
  });

  it('los enlaces externos son https y coinciden con el brief', () => {
    const urls = projects.flatMap((p) => p.links?.map((l) => l.url) ?? []);
    expect(urls).toEqual(
      expect.arrayContaining([
        'https://dryx.com.mx/',
        'https://orbitne.com/',
        'https://bodyedge.mx/',
        'https://off.maiabusiness.com/',
        'https://plantassuut.com/',
        'https://k-bang.com.mx/',
        'https://boletos.k-bang.com.mx/',
      ]),
    );
    for (const u of urls) expect(u.startsWith('https://')).toBe(true);
  });
});

describe('trayectoria y ecosistema', () => {
  it('solo MAIA tiene fecha confirmada', () => {
    expect(journey.filter((j) => j.founded).map((j) => j.id)).toEqual(['maia']);
  });

  it('Python y SQL se muestran como formación continua', () => {
    const learning = ecosystem.flatMap((g) => g.tools).filter((t) => t.status === 'learning').map((t) => t.name);
    expect(learning.sort()).toEqual(['Python', 'SQL']);
  });
});

describe('contacto', () => {
  it('usa los destinos indicados en el brief', () => {
    expect(contactLinks.linkedin).toBe('https://linkedin.com/in/nathaliegarciaa/');
    expect(contactLinks.email).toBe('mailto:nathaliegarcia@maiabusiness.com');
    expect(contactLinks.whatsapp).toBe('https://wa.me/message/PFPRRFUXS3JEN1');
    expect(contactLinks.linktree).toBe('https://linktr.ee/nathalie.garciaa');
  });

  it('no hay documentos descargables hasta que existan archivos reales', () => {
    expect(documents.cv).toBeNull();
    expect(documents.portfolio).toBeNull();
  });
});

describe('trayectoria', () => {
  it('tiene los seis capítulos del brief en orden', () => {
    expect(journey.map((j) => j.id)).toEqual(['fagren-one', 'maia', 'tec', 'suut', 'coparmex', 'future']);
  });
});
