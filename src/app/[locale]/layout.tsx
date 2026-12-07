import type { Metadata, Viewport } from 'next';
import { Instrument_Serif, Space_Grotesk } from 'next/font/google';
import { notFound } from 'next/navigation';
import '../globals.css';
import { isLocale, localeNames, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { alternatesFor } from '@/lib/seo';
import { contactLinks, person, siteUrl } from '@/lib/site';
import { SmoothScroll } from '@/components/motion/SmoothScroll';
import { MotionProvider } from '@/components/motion/MotionProvider';
import { Navigation } from '@/components/nav/Navigation';
import { Footer } from '@/components/sections/Footer';
import { ChapterProgress } from '@/components/nav/ChapterProgress';

const grotesk = Space_Grotesk({
  subsets: ['latin', 'latin-ext'],
  variable: '--font-grotesk',
  display: 'swap',
});

const instrument = Instrument_Serif({
  subsets: ['latin', 'latin-ext'],
  weight: '400',
  style: ['normal', 'italic'],
  variable: '--font-instrument',
  display: 'swap',
});

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export const viewport: Viewport = {
  themeColor: '#050505',
  colorScheme: 'dark',
};

export async function generateMetadata({ params }: LayoutProps<'/[locale]'>): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(siteUrl),
    title: { default: t.meta.title, template: `%s · ${person.name}` },
    description: t.meta.description,
    applicationName: person.name,
    authors: [{ name: person.name }],
    creator: person.name,
    alternates: alternatesFor(locale),
    openGraph: {
      type: 'website',
      siteName: person.name,
      title: t.meta.title,
      description: t.meta.description,
      locale: localeNames[locale].og,
      alternateLocale: locales.filter((l) => l !== locale).map((l) => localeNames[l].og),
      url: `${siteUrl}/${locale}`,
    },
    twitter: { card: 'summary_large_image', title: t.meta.title, description: t.meta.description },
    robots: { index: true, follow: true },
  };
}

export default async function RootLayout({ children, params }: LayoutProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: person.name,
    slogan: person.tagline,
    url: `${siteUrl}/${locale}`,
    email: contactLinks.emailAddress,
    description: t.meta.description,
    address: { '@type': 'PostalAddress', addressLocality: person.city, addressCountry: 'MX' },
    founder: { '@type': 'Organization', name: 'MAIA' },
    alumniOf: { '@type': 'CollegeOrUniversity', name: 'Tecnológico de Monterrey' },
    knowsAbout: t.disciplines.items.map((d) => d.name).concat(['Business strategy', 'Digital products', 'Artificial intelligence']),
    sameAs: [contactLinks.linkedin, contactLinks.linktree],
  };

  return (
    <html lang={localeNames[locale].htmlLang} className={`${grotesk.variable} ${instrument.variable}`}>
      <body>
        <a
          href="#contenido"
          className="label fixed left-4 top-4 z-[100] -translate-y-[200%] bg-paper px-4 py-3 text-ink transition-transform focus:translate-y-0"
        >
          {t.ui.skip}
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
        />
        <SmoothScroll />
        <MotionProvider>
          <Navigation locale={locale} t={t} />
          <main id="contenido">{children}</main>
          <Footer locale={locale} t={t} />
          <ChapterProgress t={t} />
        </MotionProvider>
        <div className="grain" aria-hidden="true" />
      </body>
    </html>
  );
}
