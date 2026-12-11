import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import type { Guide, GuideTranslation, SupportedLanguage } from '@leblanc/shared';
import { buildLocalizedPath } from '../../routes/routeMapping';

/** Carte d'un guide (liste des guides, accueil) : image, titre, résumé. */
export function GuideCard({ guide, text, lang, headingLevel = 'h2' }: { guide: Guide; text: GuideTranslation; lang: SupportedLanguage; headingLevel?: 'h2' | 'h3' }) {
  const { t } = useTranslation('pages');
  const Heading = headingLevel;
  return (
    <Link to={buildLocalizedPath('guides', lang, text.slug)} className="group flex h-full flex-col overflow-hidden rounded-xl border border-brenne-900/10 bg-white shadow-sm transition-shadow hover:shadow-md">
      {guide.image && (
        <img
          src={guide.image.srcSmall}
          width={800}
          height={450}
          alt=""
          loading="lazy"
          decoding="async"
          className="aspect-[16/9] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      )}
      <div className="flex flex-1 flex-col gap-3 p-6">
        {guide.status === 'draft' && <span className="self-start rounded-full bg-amber-100 px-3 py-1 text-xs font-bold text-amber-900">{t('guides.draftBadge')}</span>}
        <Heading className="font-display text-xl font-bold leading-tight text-brenne-950 group-hover:text-brenne-800 sm:text-2xl">{text.title}</Heading>
        <p className="text-sm leading-relaxed text-gray-600">{text.description}</p>
        <span className="mt-auto text-sm font-semibold text-creuse-800">{t('guides.read')}</span>
      </div>
    </Link>
  );
}
