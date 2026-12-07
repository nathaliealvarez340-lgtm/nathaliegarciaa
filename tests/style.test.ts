import { describe, expect, it } from 'vitest';
import { readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((f) => {
    const p = join(dir, f);
    return statSync(p).isDirectory() ? files(p) : /\.(tsx?|css)$/.test(p) ? [p] : [];
  });

const source = files(join(__dirname, '..', 'src')).map((p) => ({ p, s: readFileSync(p, 'utf8') }));

describe('dirección de arte', () => {
  it('no usa cursivas en ningún componente', () => {
    for (const { p, s } of source) {
      expect(s, p).not.toMatch(/\bitalic\b(?!\s*:)|font-style:\s*italic|<(em|i)>/);
    }
  });

  it('no usa formas circulares ni desenfoques decorativos (burbujas, blobs, esferas)', () => {
    for (const { p, s } of source) {
      expect(s, p).not.toMatch(/rounded-full|blur-3xl|blur-\[\d{2,}px\]|radial-gradient/);
    }
  });
});
