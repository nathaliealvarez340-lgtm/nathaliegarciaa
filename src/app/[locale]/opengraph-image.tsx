import { ImageResponse } from 'next/og';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export const alt = 'Nathalie Garcia A. — MAKE IT UNSTOPPABLE.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export default async function OpenGraphImage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  const t = getDictionary(isLocale(locale) ? locale : 'es');
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 72,
          background: '#070708',
          color: '#ECEAE4',
        }}
      >
        <div style={{ display: 'flex', fontSize: 22, letterSpacing: 6, color: '#A9ACB3' }}>BUSINESS. TECHNOLOGY. CREATIVITY.</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>NATHALIE</div>
          <div style={{ fontSize: 120, fontWeight: 700, letterSpacing: -6, lineHeight: 0.9 }}>GARCIA A.</div>
          <div style={{ display: 'flex', marginTop: 36, height: 3, width: 96, background: '#B0234F' }} />
          <div style={{ marginTop: 28, fontSize: 40, letterSpacing: 8 }}>MAKE IT UNSTOPPABLE.</div>
        </div>
        <div style={{ display: 'flex', fontSize: 26, color: '#A9ACB3' }}>{t.hero.founder} · {t.hero.location}</div>
      </div>
    ),
    size,
  );
}
