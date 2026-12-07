import type { Metadata } from 'next';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowUpRight, Award } from 'lucide-react';
import { isLocale, locales } from '@/i18n/config';
import { getDictionary } from '@/i18n/dictionaries';
import { getProject, projectName, projects } from '@/content/projects';
import { alternatesFor } from '@/lib/seo';
import { ProjectVisual } from '@/components/visuals/ProjectVisual';
import { SplitText } from '@/components/motion/SplitText';
import { Reveal } from '@/components/motion/Reveal';
import { CaseHeroVisual } from '@/components/case/CaseHeroVisual';
import { NextProject } from '@/components/case/NextProject';

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => projects.map((p) => ({ locale, slug: p.slug })));
}

export async function generateMetadata({ params }: PageProps<'/[locale]/work/[slug]'>): Promise<Metadata> {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) return {};
  const name = projectName(project, locale);
  return {
    title: `${name} — ${project.category[locale]}`,
    description: project.summary[locale],
    alternates: alternatesFor(locale, `/work/${slug}`),
    openGraph: { title: `${name} · Nathalie Garcia A.`, description: project.summary[locale], type: 'article' },
  };
}

export default async function CaseStudy({ params }: PageProps<'/[locale]/work/[slug]'>) {
  const { locale, slug } = await params;
  const project = getProject(slug);
  if (!isLocale(locale) || !project) notFound();
  const t = getDictionary(locale);
  const L = t.projects.labels;
  const name = projectName(project, locale);
  const index = projects.findIndex((p) => p.slug === slug);
  const next = projects[(index + 1) % projects.length];

  const blocks = [
    { label: L.context, text: project.context[locale] },
    { label: L.challenge, text: project.challenge[locale] },
    { label: L.contribution, text: project.contribution[locale] },
    { label: L.solution, text: project.solution[locale] },
  ];

  return (
    <article className="relative">
      <header className="container-x relative pb-12 pt-28 lg:pt-36">
        <a href={`/${locale}#proyectos`} className="label group inline-flex items-center gap-2 text-platinum hover:text-mineral">
          <ArrowLeft size={14} aria-hidden="true" className="transition-transform group-hover:-translate-x-1" />
          {L.back}
        </a>
        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <p className="label flex flex-wrap items-center gap-3 text-platinum">
              <span className="text-signal">{t.projects.caseTitle}</span>
              <span aria-hidden="true">/</span>
              <span>{String(index + 1).padStart(2, '0')}</span>
            </p>
            <h1 className="wide mt-6 text-[clamp(2.4rem,6.4vw,6rem)] font-semibold leading-[0.95] tracking-[-0.03em]">
              <SplitText text={name} by="chars" immediate delay={0.1} stagger={0.03} />
            </h1>
          </div>
          <Reveal className="lg:col-span-4">
            <p className="text-[clamp(1.15rem,1.6vw,1.4rem)] font-medium leading-snug text-platinum">{project.summary[locale]}</p>
          </Reveal>
        </div>
      </header>

      <CaseHeroVisual>
        <ProjectVisual project={project} alt={`${L.visualAlt}: ${name}`} priority sizes="100vw" />
      </CaseHeroVisual>

      <div className="container-x section-y grid gap-14 lg:grid-cols-12">
        {/* Ficha */}
        <aside className="lg:col-span-4">
          <dl className="grid gap-0 border-t border-line lg:sticky lg:top-28">
            <div className="border-b border-line py-5">
              <dt className="label text-platinum">{L.category}</dt>
              <dd className="mt-2">{project.category[locale]}</dd>
            </div>
            <div className="border-b border-line py-5">
              <dt className="label text-platinum">{L.type}</dt>
              <dd className="mt-2">
                {t.projects.types[project.type]}
                {project.inDevelopment && <span className="label ml-3 text-signal">{L.inDevelopment}</span>}
              </dd>
            </div>
            {project.recognition && (
              <div className="border-b border-line py-5">
                <dt className="label text-platinum">{L.recognition}</dt>
                <dd className="mt-2 flex items-start gap-2">
                  <Award size={18} strokeWidth={1.5} aria-hidden="true" className="mt-0.5 shrink-0 text-signal" />
                  <span>
                    {project.recognition[locale]}
                    {project.teamRecognition && <span className="mt-1 block text-sm text-platinum">{L.teamNote}</span>}
                  </span>
                </dd>
              </div>
            )}
            {project.links && project.links.length > 0 && (
              <div className="border-b border-line py-5">
                <dt className="label text-platinum">{L.links}</dt>
                <dd className="mt-3 grid gap-2">
                  {project.links.map((l) => (
                    <a
                      key={l.url}
                      href={l.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-3 rounded-xs border border-line px-4 py-3 transition-colors hover:border-mineral"
                    >
                      <span className="truncate">{l.label}</span>
                      <ArrowUpRight size={16} aria-hidden="true" className="shrink-0 transition-transform group-hover:rotate-45" />
                      <span className="sr-only">{t.ui.opensNewTab}</span>
                    </a>
                  ))}
                </dd>
              </div>
            )}
            <div className="py-5">
              <dt className="label text-platinum">{L.skills}</dt>
              <dd className="mt-3">
                <ul className="flex flex-wrap gap-2">
                  {project.skills[locale].map((s) => (
                    <li key={s} className="border border-line px-3 py-1.5 text-sm">
                      {s}
                    </li>
                  ))}
                </ul>
              </dd>
            </div>
          </dl>
        </aside>

        {/* Narrativa */}
        <div className="lg:col-span-7 lg:col-start-6">
          {blocks.map((b, i) => (
            <Reveal key={b.label} className="grid gap-4 border-t border-line py-10 first:border-t-0 first:pt-0 sm:grid-cols-[8rem_1fr]">
              <h2 className="label flex gap-3 text-platinum sm:flex-col sm:gap-2">
                <span className="text-signal">{String(i + 1).padStart(2, '0')}</span>
                {b.label}
              </h2>
              <p className="text-[clamp(1.15rem,1.7vw,1.5rem)] leading-snug tracking-[-0.015em]">{b.text}</p>
            </Reveal>
          ))}

          {project.media?.gallery && project.media.gallery.length > 0 && (
            <section aria-label={L.gallery} className="mt-10 grid gap-3 sm:grid-cols-2">
              {project.media.gallery.map((g, i) => (
                <div key={g.src} className={`relative overflow-hidden rounded-xs border border-line ${i === 0 ? 'aspect-[16/9] sm:col-span-2' : 'aspect-[4/3]'}`}>
                  <Image src={g.src} alt={g.alt[locale]} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" />
                </div>
              ))}
            </section>
          )}
        </div>
      </div>

      <NextProject href={`/${locale}/work/${next.slug}`} label={L.next} name={projectName(next, locale)} category={next.category[locale]}>
        <ProjectVisual project={next} alt={`${L.visualAlt}: ${projectName(next, locale)}`} sizes="100vw" />
      </NextProject>
    </article>
  );
}
