import React from 'react';
import { Link, useParams } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { useQueries, useQuery } from '@tanstack/react-query';
import { findGuide, guidePaths, guideStructuredData, mergeGuideEvents, type Event, type Guide } from '@leblanc/shared';
import { PageSeo } from '../components/PageSeo';
import { EventCard } from '../components/events/EventCard';
import { GuideText } from '../components/guides/GuideText';
import { TrailCard } from '../components/walks/TrailCard';
import { eventsRepository } from '../api';
import { listTrails } from '../api/trailsRepository';
import { DEFAULT_LANGUAGE, isSupportedLanguage, type SupportedLanguage } from '../i18n/languages';
import { buildLocalizedPath } from '../routes/routeMapping';
import { GUIDE_FILTER } from '../utils/guides';
import { NotFoundPage } from './NotFoundPage';

const SITE_URL = (import.meta.env.VITE_SITE_URL?.trim() || 'https://leblanc-et-moi.fr').replace(/\/+$/, '');

/** « 11 décembre 2026 » dans la langue de la page. */
export function formatGuideDate(day: string, lang: string): string {
  return new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${day}T12:00:00Z`));
}

function RelatedTrails({ guide, lang }: { guide: Guide; lang: SupportedLanguage }) {
  const { t } = useTranslation('pages');
  const related = guide.related?.trails;
  const { data } = useQuery({
    queryKey: ['guides', 'trails', guide.key, lang],
    queryFn: () => listTrails({ lang, modes: related!.modes, ...(related!.maxKm !== undefined ? { maxKm: related!.maxKm } : {}), ...(related!.loop !== undefined ? { loop: related!.loop } : {}) }, { limit: related!.limit }),
    enabled: related !== undefined,
  });
  const trails = data?.items ?? [];
  if (trails.length === 0) return null;
  return (
    <section className="space-y-6" aria-labelledby="guide-trails">
      <h2 id="guide-trails" className="font-display text-[28px] font-bold text-brenne-950">{t('guides.relatedTrails')}</h2>
      <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {trails.map((trail) => <li key={trail.id}><TrailCard trail={trail} /></li>)}
      </ul>
      <Link to={buildLocalizedPath('walks', lang)} className="inline-flex min-h-11 items-center font-semibold text-creuse-800 underline underline-offset-4 hover:text-creuse-900">
        {t('guides.allTrails')}
      </Link>
    </section>
  );
}

function RelatedEvents({ guide, lang }: { guide: Guide; lang: SupportedLanguage }) {
  const { t } = useTranslation('pages');
  const related = guide.related?.events;
  const results = useQueries({
    queries: (related?.queries ?? []).map((q) => ({
      queryKey: ['events', 'list', { lang, q, limit: related!.limit }],
      queryFn: () => eventsRepository.listEvents({ lang, q, limit: related!.limit }),
    })),
  });
  const events = mergeGuideEvents<Event>(results.map((result) => result.data?.items ?? []), related?.limit ?? 0);
  if (events.length === 0) return null;
  return (
    <section className="space-y-6" aria-labelledby="guide-events">
      <h2 id="guide-events" className="font-display text-[28px] font-bold text-brenne-950">{t('guides.relatedEvents')}</h2>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {events.map((event) => <EventCard key={event.id} event={event} />)}
      </div>
      <Link to={buildLocalizedPath('weekend', lang)} className="inline-flex min-h-11 items-center font-semibold text-creuse-800 underline underline-offset-4 hover:text-creuse-900">
        {t('guides.weekendLink')}
      </Link>
    </section>
  );
}

export const GuidePage: React.FC = () => {
  const { t, i18n } = useTranslation('pages');
  const { id = '' } = useParams<{ id: string }>();
  const lang = (isSupportedLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE) as SupportedLanguage;
  const found = findGuide(lang, id, GUIDE_FILTER);
  if (!found) return <NotFoundPage />;
  const { guide, text } = found;
  const draft = guide.status === 'draft';

  return (
    <article className="mx-auto max-w-5xl space-y-12 py-6 pb-12 sm:py-8">
      <PageSeo
        section="guides"
        titleOverride={`${text.seoTitle} — Le Blanc & Moi`}
        descriptionOverride={text.description}
        breadcrumbName={text.title}
        noindex={draft}
        alternates={guidePaths(guide)}
        {...(guide.image ? { imageOverride: guide.image.share } : {})}
        structuredData={[guideStructuredData(guide, text, lang, SITE_URL)]}
      />
      {draft && (
        <p role="note" className="rounded-xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm font-semibold text-amber-900">
          {t('guides.draftNotice')}
        </p>
      )}
      <header className="max-w-3xl space-y-5">
        <Link to={buildLocalizedPath('guides', lang)} className="text-sm font-semibold text-creuse-800 underline underline-offset-4 hover:text-creuse-900">
          {t('guides.backToList')}
        </Link>
        <h1 className="section-title text-4xl sm:text-[40px] [overflow-wrap:anywhere]">{text.title}</h1>
        <p className="text-sm text-gray-600">{t('guides.updated', { date: formatGuideDate(guide.updated, lang) })}</p>
      </header>

      {/* Image d'en-tête : élément LCP, chargée en priorité, dimensions fixées (pas de décalage). */}
      {guide.image && (
        <figure>
          <img
            src={guide.image.src}
            srcSet={`${guide.image.srcSmall} 800w, ${guide.image.src} 1600w`}
            sizes="(min-width: 1024px) 1024px, 100vw"
            width={guide.image.width}
            height={guide.image.height}
            alt={guide.image.alt[lang] ?? ''}
            className="aspect-[16/9] h-auto w-full rounded-2xl object-cover"
            fetchPriority="high"
          />
          {guide.image.aiGenerated && <figcaption className="px-1 pt-2 text-xs text-gray-500">{t('guides.aiImage')}</figcaption>}
        </figure>
      )}

      <div className="max-w-3xl space-y-5">
        {text.intro.map((paragraph, index) => (
          <p key={index} className="text-lg leading-relaxed text-gray-700"><GuideText paragraph={paragraph} /></p>
        ))}
      </div>

      <nav aria-labelledby="guide-toc" className="max-w-3xl rounded-xl border border-brenne-900/10 bg-white p-6">
        <h2 id="guide-toc" className="font-display text-xl font-bold text-brenne-950">{t('guides.toc')}</h2>
        <ol className="mt-3 list-decimal space-y-1 pl-5 text-gray-700">
          {text.sections.map((section, index) => (
            <li key={index}><a href={`#guide-section-${index + 1}`} className="hover:text-creuse-800 hover:underline">{section.heading}</a></li>
          ))}
        </ol>
      </nav>

      <div className="max-w-3xl space-y-10">
        {text.sections.map((section, index) => (
          <section key={index} id={`guide-section-${index + 1}`} className="scroll-mt-24 space-y-4">
            <h2 className="font-display text-[28px] font-bold leading-tight text-brenne-950">{section.heading}</h2>
            {section.paragraphs.map((paragraph, paragraphIndex) => (
              <p key={paragraphIndex} className="text-base leading-relaxed text-gray-700"><GuideText paragraph={paragraph} /></p>
            ))}
            {section.tip && (
              <aside className="rounded-xl border-l-4 border-brenne-600 bg-brenne-50 px-5 py-4 text-gray-800">
                <p className="text-sm font-bold uppercase tracking-wide text-brenne-800">{t('guides.tip')}</p>
                <p className="mt-1 leading-relaxed"><GuideText paragraph={section.tip} /></p>
              </aside>
            )}
          </section>
        ))}
      </div>

      <RelatedTrails guide={guide} lang={lang} />
      <RelatedEvents guide={guide} lang={lang} />
    </article>
  );
};

export default GuidePage;
