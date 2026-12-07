import { notFound } from 'next/navigation';
import { isLocale } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { Hero } from '@/components/sections/Hero';
import { Profile } from '@/components/sections/Profile';
import { Disciplines } from '@/components/sections/Disciplines';
import { Trajectory } from '@/components/trajectory/Trajectory';
import { Method } from '@/components/sections/Method';
import { Ecosystem } from '@/components/sections/Ecosystem';
import { Projects } from '@/components/sections/Projects';
import { ValueProposition } from '@/components/sections/ValueProposition';
import { Philosophy } from '@/components/sections/Philosophy';
import { AIConnection } from '@/components/sections/AIConnection';
import { Contact } from '@/components/sections/Contact';

/**
 * Narrativa (coincide con la navegación):
 * Inicio → Perfil (quién soy + disciplinas) → Trayectoria (scroll horizontal, 6 capítulos)
 * → Competencias (metodología + ecosistema) → Proyectos → Filosofía (valor, misión/visión, IA) → Contacto.
 */
export default async function Home({ params }: PageProps<'/[locale]'>) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  return (
    <>
      <Hero locale={locale} t={t} />
      <section id="perfil" aria-label={t.nav.profile}>
        <Profile t={t} />
        <Disciplines t={t} />
      </section>
      <section id="trayectoria" aria-label={t.nav.journey} className="border-t border-line">
        <Trajectory locale={locale} t={t} />
      </section>
      <section id="competencias" aria-label={t.nav.skills} className="border-t border-line">
        <Method t={t} />
        <Ecosystem t={t} />
      </section>
      <section id="proyectos" aria-label={t.nav.projects} className="border-t border-line">
        <Projects locale={locale} t={t} />
      </section>
      <section id="filosofia" aria-label={t.nav.philosophy} className="border-t border-line">
        <ValueProposition t={t} />
        <Philosophy t={t} />
        <AIConnection t={t} />
      </section>
      <section id="contacto" aria-label={t.nav.contact}>
        <Contact t={t} />
      </section>
    </>
  );
}
