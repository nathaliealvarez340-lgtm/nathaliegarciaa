import { describe, expect, it } from 'vitest';
import { formatTime, isWithinHours } from '@/lib/time';

describe('horario de contacto (Ciudad de México)', () => {
  const tz = 'America/Mexico_City';
  it('formatea HH:MM', () => {
    expect(formatTime(new Date('2026-06-01T18:05:00Z'), tz)).toBe('12:05');
  });
  it('detecta si está dentro de 10:00–20:00', () => {
    expect(isWithinHours(new Date('2026-06-01T16:00:00Z'), tz, 10, 20)).toBe(true); // 10:00 CDMX
    expect(isWithinHours(new Date('2026-06-02T02:00:00Z'), tz, 10, 20)).toBe(false); // 20:00 CDMX
    expect(isWithinHours(new Date('2026-06-01T15:59:00Z'), tz, 10, 20)).toBe(false); // 09:59 CDMX
  });
});
