'use client';

import { usePathname } from 'next/navigation';
import { defaultLocale, isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';

export default function NotFound() {
  const segment = usePathname()?.split('/')[1];
  const locale = isLocale(segment) ? segment : defaultLocale;
  const t = getDictionary(locale);
  return (
    <section className="container-x flex min-h-[80svh] flex-col justify-center pt-24">
      <p className="label text-rose">404</p>
      <h1 className="display mt-6 text-[clamp(3rem,9vw,8rem)]">{t.ui.notFoundTitle}</h1>
      <p className="mt-6 max-w-md text-mute">{t.ui.notFoundBody}</p>
      <a href={`/${locale}`} className="mt-10 inline-flex h-12 w-fit items-center rounded-sm bg-paper px-5 text-sm font-medium text-ink">
        {t.ui.backHome}
      </a>
    </section>
  );
}
