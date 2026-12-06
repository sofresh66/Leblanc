import React, { useMemo } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { groupWeekendEvents, upcomingWeekend, type Event } from '@leblanc/shared';
import { PageSeo } from '../components/PageSeo';
import { EventCard } from '../components/events/EventCard';
import { ErrorState } from '../components/common/ErrorState';
import { useEvents } from '../hooks/useEvents';
import { DEFAULT_LANGUAGE, isSupportedLanguage, type SupportedLanguage } from '../i18n/languages';
import { buildLocalizedPath } from '../routes/routeMapping';

/** Plafond de l'API par page : largement au-dessus d'un week-end ordinaire. */
export const WEEKEND_PAGE_LIMIT = 50;

/** « samedi 12 décembre » dans la langue de la page ; première lettre en capitale pour un titre. */
export function formatWeekendDay(day: string, lang: string, capitalize = true): string {
  const label = new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
    .format(new Date(`${day}T12:00:00Z`));
  return capitalize ? label.charAt(0).toLocaleUpperCase(lang) + label.slice(1) : label;
}

function EventGrid({ events }: { events: Event[] }) {
  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7">
      {events.map((event) => <EventCard key={event.id} event={event} />)}
    </div>
  );
}

function Group({ id, title, events }: { id: string; title: string; events: Event[] }) {
  if (events.length === 0) return null;
  return (
    <section className="space-y-6" aria-labelledby={id}>
      <h2 id={id} className="font-display text-[28px] font-bold text-brenne-950">{title}</h2>
      <EventGrid events={events} />
    </section>
  );
}

export const WeekendPage: React.FC = () => {
  const { t, i18n } = useTranslation(['pages', 'common']);
  const lang = (isSupportedLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE) as SupportedLanguage;
  // Heure figée au montage : le week-end affiché ne change pas pendant la visite.
  const weekend = useMemo(() => upcomingWeekend(new Date()), []);
  const { data, isLoading, isError, error, refetch } = useEvents({ lang, from: weekend.from, to: weekend.to, limit: WEEKEND_PAGE_LIMIT });
  const groups = useMemo(() => groupWeekendEvents(data?.items ?? [], weekend), [data, weekend]);
  const total = groups.days.reduce((sum, group) => sum + group.events.length, 0) + groups.allWeekend.length + groups.ongoing.length;
  const intro = weekend.from === weekend.to
    ? t('weekend.introDay', { date: formatWeekendDay(weekend.from, lang, false) })
    : t('weekend.introRange', { from: formatWeekendDay(weekend.from, lang, false), to: formatWeekendDay(weekend.to, lang, false) });
  const listPath = buildLocalizedPath('list', lang);

  return (
    <div className="space-y-10 sm:space-y-12 py-6 sm:py-8 pb-12">
      <PageSeo section="weekend" />
      <div className="space-y-5">
        <h1 className="section-title text-4xl sm:text-[40px] [overflow-wrap:anywhere]">{t('weekend.title')}</h1>
        <p className="max-w-2xl text-base leading-relaxed text-gray-600">{intro}</p>
      </div>

      {isError ? (
        <ErrorState error={error} onRetry={() => void refetch()} />
      ) : isLoading ? (
        <div role="status" aria-busy="true" aria-label={t('actions.loading', { ns: 'common' })} className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {Array.from({ length: 3 }, (_, index) => <div key={index} className="aspect-[4/5] animate-pulse rounded-xl bg-brenne-100" />)}
        </div>
      ) : total === 0 ? (
        <p className="rounded-xl border border-brenne-900/10 bg-white p-6 text-gray-700">{t('weekend.empty')}</p>
      ) : (
        <div className="space-y-14">
          {groups.days.map((group) => (
            <Group key={group.day} id={`weekend-${group.day}`} title={formatWeekendDay(group.day, lang)} events={group.events} />
          ))}
          <Group id="weekend-all" title={t('weekend.allWeekend')} events={groups.allWeekend} />
          <Group id="weekend-ongoing" title={t('weekend.ongoing')} events={groups.ongoing} />
        </div>
      )}

      <Link to={listPath} className="inline-flex min-h-12 items-center justify-center rounded-lg bg-brenne-700 px-6 py-3 text-sm font-bold text-white shadow-lg transition-colors hover:bg-brenne-800">
        {t('weekend.viewList')}
      </Link>
    </div>
  );
};

export default WeekendPage;
