import React from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { guideIndexPaths, listGuides } from '@leblanc/shared';
import { PageSeo } from '../components/PageSeo';
import { DEFAULT_LANGUAGE, isSupportedLanguage, type SupportedLanguage } from '../i18n/languages';
import { buildLocalizedPath } from '../routes/routeMapping';
import { GUIDE_FILTER } from '../utils/guides';

export const GuidesPage: React.FC = () => {
  const { t, i18n } = useTranslation('pages');
  const lang = (isSupportedLanguage(i18n.language) ? i18n.language : DEFAULT_LANGUAGE) as SupportedLanguage;
  const guides = listGuides(lang, GUIDE_FILTER);
  // Liste vide dans cette langue (ou brouillons seulement) : page non indexée.
  const indexable = guides.some(({ guide }) => guide.status === 'published');
  const french = lang === 'fr' ? [] : listGuides('fr', GUIDE_FILTER);

  return (
    <div className="space-y-10 py-6 pb-12 sm:space-y-12 sm:py-8">
      <PageSeo section="guides" noindex={!indexable} alternates={guideIndexPaths()} />
      <div className="max-w-3xl space-y-5">
        <h1 className="section-title text-4xl sm:text-[40px] [overflow-wrap:anywhere]">{t('guides.title')}</h1>
        <p className="text-base leading-relaxed text-gray-600">{t('guides.subtitle')}</p>
      </div>

      {guides.length === 0 ? (
        <div className="max-w-3xl space-y-4 rounded-xl border border-brenne-900/10 bg-white p-6 text-gray-700">
          <p>{t('guides.empty')}</p>
          {french.length > 0 && (
            <ul className="list-disc space-y-1 pl-5">
              {french.map(({ text }) => (
                <li key={text.slug}>
                  <Link to={buildLocalizedPath('guides', 'fr', text.slug)} hrefLang="fr" lang="fr" className="font-semibold text-creuse-800 underline underline-offset-4 hover:text-creuse-900">{text.title}</Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : (
        <ul className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {guides.map(({ guide, text }) => (
            <li key={guide.key}>
              <Link to={buildLocalizedPath('guides', lang, text.slug)} className="group flex h-full flex-col gap-3 rounded-xl border border-brenne-900/10 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
                {guide.status === 'draft' && <span className="self-start rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">{t('guides.draftBadge')}</span>}
                <h2 className="font-display text-2xl font-bold leading-tight text-brenne-950 group-hover:text-brenne-800">{text.title}</h2>
                <p className="text-sm leading-relaxed text-gray-600">{text.description}</p>
                <span className="mt-auto text-sm font-semibold text-creuse-800">{t('guides.read')}</span>
              </Link>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default GuidesPage;
