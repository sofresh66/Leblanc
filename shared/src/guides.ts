import { buildLocalizedPath, type RouteSection } from './routes.js';
import { SupportedLanguageSchema } from './schemas.js';
import type { TrailMode } from './trails.js';
import type { SupportedLanguage } from './types.js';
import type { GuideImage } from './guides/image.js';
import { brenneAvecDesEnfants } from './guides/brenne-avec-des-enfants.js';
import { marchesAutourDuBlanc } from './guides/marches-autour-du-blanc.js';
import { observerLesOiseauxEnBrenne } from './guides/observer-les-oiseaux-en-brenne.js';
import { queFaireQuandIlPleut } from './guides/que-faire-quand-il-pleut.js';
import { weekEndEnBrenne } from './guides/week-end-en-brenne.js';

// Guides : pages durables écrites à la main (« Que faire en Brenne avec des enfants »…),
// servies par le frontend et pré-rendues par le middleware Pages pour les robots.
// Chaque guide existe dans les langues où il a été traduit ; les autres n'en ont pas d'URL.

/** Paragraphe : texte brut, liens écrits [texte](/fr/chemin) ou [texte](https://…). */
export type GuideParagraph = string;

export interface GuideSection {
  heading: string;
  paragraphs: GuideParagraph[];
  /** Encadré « Bon à savoir » : astuce pratique, facultative. */
  tip?: string;
}

export interface GuideTranslation {
  /** Segment d'URL dans cette langue : minuscules, chiffres et tirets. */
  slug: string;
  /** Titre affiché (h1). */
  title: string;
  /** Titre de l'onglet et des résultats Google (sans le nom du site). */
  seoTitle: string;
  /** Résumé de 150 caractères environ : description Google et carte de la liste. */
  description: string;
  intro: GuideParagraph[];
  sections: GuideSection[];
}

export interface GuideRelated {
  /** Balades de la base à proposer sous le guide (filtres de /v1/routes). */
  trails?: { modes: TrailMode[]; maxKm?: number; loop?: boolean; limit: number };
  /** Événements à venir dont le titre contient l'un de ces mots (filtre q de /v1/events). */
  events?: { queries: string[]; limit: number };
}

export interface Guide {
  /** Identifiant stable, commun aux langues. */
  key: string;
  /** Brouillon : visible seulement en développement, jamais servi ni indexé en production. */
  status: 'draft' | 'published';
  /** Date de dernière relecture (AAAA-MM-JJ), affichée et reprise dans le sitemap. */
  updated: string;
  image?: GuideImage;
  related?: GuideRelated;
  translations: Partial<Record<SupportedLanguage, GuideTranslation>>;
}

export { aiGuideImage, type GuideImage } from './guides/image.js';

export const GUIDES: readonly Guide[] = [
  brenneAvecDesEnfants,
  observerLesOiseauxEnBrenne,
  weekEndEnBrenne,
  queFaireQuandIlPleut,
  marchesAutourDuBlanc,
];

export interface GuideFilter {
  /** Inclure les brouillons (développement local seulement). */
  includeDrafts?: boolean;
}

const visible = (guide: Guide, filter: GuideFilter) => guide.status === 'published' || filter.includeDrafts === true;

/** Guides lisibles dans une langue, du plus récemment relu au plus ancien (puis dans l'ordre de GUIDES). */
export function listGuides(lang: SupportedLanguage, filter: GuideFilter = {}): { guide: Guide; text: GuideTranslation }[] {
  return GUIDES
    .filter((guide) => visible(guide, filter))
    .flatMap((guide) => {
      const text = guide.translations[lang];
      return text ? [{ guide, text }] : [];
    })
    // Tri stable : à date égale, l'ordre éditorial de GUIDES est conservé.
    .sort((a, b) => b.guide.updated.localeCompare(a.guide.updated));
}

/** Au moins un guide publié, dans une langue précise ou dans n'importe laquelle. */
export function hasGuides(lang?: SupportedLanguage, filter: GuideFilter = {}): boolean {
  return GUIDES.some((guide) => visible(guide, filter) && (lang ? guide.translations[lang] !== undefined : Object.keys(guide.translations).length > 0));
}

export function findGuide(lang: SupportedLanguage, slug: string, filter: GuideFilter = {}): { guide: Guide; text: GuideTranslation } | null {
  for (const guide of GUIDES) {
    const text = guide.translations[lang];
    if (text && text.slug === slug && visible(guide, filter)) return { guide, text };
  }
  return null;
}

/** Chemins du guide dans chacune de ses langues (balises hreflang, sitemap). */
export function guidePaths(guide: Guide): Partial<Record<SupportedLanguage, string>> {
  const paths: Partial<Record<SupportedLanguage, string>> = {};
  for (const lang of SupportedLanguageSchema.options) {
    const text = guide.translations[lang];
    if (text) paths[lang] = buildLocalizedPath('guides', lang, text.slug);
  }
  return paths;
}

/** Langues dans lesquelles la liste des guides n'est pas vide (balises hreflang, sitemap). */
export function guideIndexPaths(filter: GuideFilter = {}): Partial<Record<SupportedLanguage, string>> {
  const paths: Partial<Record<SupportedLanguage, string>> = {};
  for (const lang of SupportedLanguageSchema.options) {
    if (hasGuides(lang, filter)) paths[lang] = buildLocalizedPath('guides', lang);
  }
  return paths;
}

/**
 * Chemin de la même page dans une autre langue. Pour un guide, le slug change
 * d'une langue à l'autre ; sans traduction, on renvoie vers la liste des guides.
 */
export function switchLanguagePath(section: RouteSection | 'notFound', id: string | undefined, from: SupportedLanguage, to: SupportedLanguage, filter: GuideFilter = {}): string {
  if (section !== 'guides' || id === undefined) return buildLocalizedPath(section, to, id);
  const found = findGuide(from, id, filter);
  const target = found?.guide.translations[to];
  return target ? buildLocalizedPath('guides', to, target.slug) : buildLocalizedPath('guides', to);
}

export type GuideInline = { text: string } | { text: string; href: string };

const LINK = /\[([^\]]+)\]\(((?:\/|https:\/\/)[^)\s]*)\)/g;

/** Découpe un paragraphe en texte et liens ; seuls les chemins du site et les liens https sont des liens. */
export function parseGuideText(paragraph: GuideParagraph): GuideInline[] {
  const parts: GuideInline[] = [];
  let last = 0;
  for (const match of paragraph.matchAll(LINK)) {
    if (match.index > last) parts.push({ text: paragraph.slice(last, match.index) });
    parts.push({ text: match[1]!, href: match[2]! });
    last = match.index + match[0].length;
  }
  if (last < paragraph.length) parts.push({ text: paragraph.slice(last) });
  return parts;
}

/** Texte brut d'un paragraphe (liens remplacés par leur texte). */
export function guidePlainText(paragraph: GuideParagraph): string {
  return parseGuideText(paragraph).map((part) => part.text).join('');
}

/** Paramètres de /v1/routes pour les balades liées au guide. */
export function guideTrailQuery(related: NonNullable<GuideRelated['trails']>, lang: SupportedLanguage): string {
  const params = new URLSearchParams({ lang, limit: String(related.limit), modes: related.modes.join(',') });
  if (related.maxKm !== undefined) params.set('max_km', String(related.maxKm));
  if (related.loop !== undefined) params.set('loop', String(related.loop));
  return `/v1/routes?${params.toString()}`;
}

/** JSON-LD Article du guide ; auteur et éditeur : l'organisation du site. */
export function guideStructuredData(guide: Guide, text: GuideTranslation, lang: SupportedLanguage, siteUrl: string): Record<string, unknown> {
  const site = siteUrl.replace(/\/+$/, '');
  const absolute = (path: string) => new URL(path, `${site}/`).href;
  return {
    '@type': 'Article',
    headline: text.title,
    description: text.description,
    inLanguage: lang,
    dateModified: guide.updated,
    mainEntityOfPage: absolute(buildLocalizedPath('guides', lang, text.slug)),
    image: absolute(guide.image?.share ?? '/images/hero-le-blanc.jpg'),
    author: { '@id': `${site}/#organization` },
    publisher: { '@id': `${site}/#organization` },
  };
}

/** Fusionne les événements de plusieurs recherches : sans doublon, par date de début, limité. */
export function mergeGuideEvents<T extends { id: string; startDate: string }>(lists: T[][], limit: number): T[] {
  const byId = new Map<string, T>();
  for (const list of lists) for (const item of list) if (!byId.has(item.id)) byId.set(item.id, item);
  return [...byId.values()].sort((a, b) => a.startDate.localeCompare(b.startDate)).slice(0, limit);
}
