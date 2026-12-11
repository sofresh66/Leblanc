import { SupportedLanguageSchema } from './schemas.js';
import type { SupportedLanguage } from './types.js';

// Table des routes localisées, partagée par le frontend (React Router) et le
// middleware Pages Functions (balises <head> et statut HTTP côté serveur).
export type RouteSection = 'home' | 'map' | 'list' | 'events' | 'about' | 'credits' | 'privacy' | 'eat' | 'places' | 'walks' | 'favorites' | 'weekend' | 'guides';

export const ROUTE_SECTIONS: readonly RouteSection[] = [
  'home',
  'map',
  'list',
  'events',
  'about',
  'credits',
  'privacy',
  'eat',
  'places',
  'walks',
  'favorites',
  'weekend',
  'guides',
] as const;

export const ROUTE_SEGMENTS: Record<SupportedLanguage, Record<RouteSection, string>> = {
  fr: { walks: 'se-balader', places: 'lieux', eat: 'ou-manger', home: '', map: 'carte', list: 'liste', events: 'evenements', about: 'a-propos', credits: 'credits', privacy: 'confidentialite', favorites: 'favoris', weekend: 'ce-week-end', guides: 'guides' },
  en: { walks: 'trails', places: 'places', eat: 'where-to-eat', home: '', map: 'map', list: 'list', events: 'events', about: 'about', credits: 'credits', privacy: 'privacy', favorites: 'favorites', weekend: 'this-weekend', guides: 'guides' },
  es: { walks: 'rutas', places: 'lugares', eat: 'donde-comer', home: '', map: 'mapa', list: 'lista', events: 'eventos', about: 'acerca-de', credits: 'creditos', privacy: 'privacidad', favorites: 'favoritos', weekend: 'este-fin-de-semana', guides: 'guias' },
  de: { walks: 'touren', places: 'orte', eat: 'wo-essen', home: '', map: 'karte', list: 'liste', events: 'veranstaltungen', about: 'ueber-uns', credits: 'bildnachweise', privacy: 'datenschutz', favorites: 'favoriten', weekend: 'dieses-wochenende', guides: 'reisetipps' },
  it: { walks: 'percorsi', places: 'luoghi', eat: 'dove-mangiare', home: '', map: 'mappa', list: 'lista', events: 'eventi', about: 'chi-siamo', credits: 'crediti', privacy: 'privacy', favorites: 'preferiti', weekend: 'questo-fine-settimana', guides: 'guide' },
  nl: { walks: 'routes', places: 'plekken', eat: 'waar-eten', home: '', map: 'kaart', list: 'lijst', events: 'evenementen', about: 'over-ons', credits: 'credits', privacy: 'privacy', favorites: 'favorieten', weekend: 'dit-weekend', guides: 'gidsen' },
};

export interface ResolvedRoute {
  lang: SupportedLanguage | null;
  section: RouteSection | 'notFound';
  id?: string;
}

function isSupportedLanguage(value: unknown): value is SupportedLanguage {
  return SupportedLanguageSchema.safeParse(value).success;
}

/**
 * Identifie la langue, la section et les paramètres à partir d'un pathname.
 * Exemple: "/fr/evenements/abc" -> { lang: "fr", section: "events", id: "abc" }
 */
export function resolveRoute(pathname: string): ResolvedRoute {
  const segments = pathname.split('/').filter(Boolean);
  if (segments.length === 0) {
    return { lang: null, section: 'home' };
  }

  const rawLang = segments[0];
  if (!isSupportedLanguage(rawLang)) {
    return { lang: null, section: 'notFound' };
  }

  const lang: SupportedLanguage = rawLang;
  if (segments.length === 1) {
    return { lang, section: 'home' };
  }

  const sectionSegment = segments[1];
  const langSegments = ROUTE_SEGMENTS[lang];

  if (sectionSegment === langSegments.map) {
    return { lang, section: 'map' };
  }
  if (sectionSegment === langSegments.list) {
    return { lang, section: 'list' };
  }
  if (sectionSegment === langSegments.events) {
    const id = segments[2];
    return id !== undefined
      ? { lang, section: 'events', id }
      : { lang, section: 'events' };
  }
  if (sectionSegment === langSegments.about) {
    return { lang, section: 'about' };
  }

  if (sectionSegment === langSegments.eat && segments.length === 2) {
    return { lang, section: 'eat' };
  }
  if (sectionSegment === langSegments.places && segments.length === 3 && segments[2]) {
    return { lang, section: 'places', id: segments[2] };
  }

  // Parcours : la liste, puis la fiche (même segment + identifiant).
  if (sectionSegment === langSegments.walks && segments.length === 2) {
    return { lang, section: 'walks' };
  }
  if (sectionSegment === langSegments.walks && segments.length === 3 && segments[2]) {
    return { lang, section: 'walks', id: segments[2] };
  }

  if (sectionSegment === langSegments.privacy && segments.length === 2) {
    return { lang, section: 'privacy' };
  }

  if (sectionSegment === langSegments.credits && segments.length === 2) {
    return { lang, section: 'credits' };
  }

  if (sectionSegment === langSegments.favorites && segments.length === 2) {
    return { lang, section: 'favorites' };
  }

  if (sectionSegment === langSegments.weekend && segments.length === 2) {
    return { lang, section: 'weekend' };
  }

  // Guides : la liste, puis un guide (identifiant = slug du guide dans cette langue).
  if (sectionSegment === langSegments.guides && segments.length === 2) {
    return { lang, section: 'guides' };
  }
  if (sectionSegment === langSegments.guides && segments.length === 3 && segments[2]) {
    return { lang, section: 'guides', id: segments[2] };
  }

  return { lang, section: 'notFound' };
}

/**
 * Génère le chemin localisé complet pour une section donnée.
 * Exemple: buildLocalizedPath('events', 'en', '123') -> "/en/events/123"
 */
export function buildLocalizedPath(
  section: RouteSection | 'notFound',
  targetLang: SupportedLanguage,
  id?: string,
): string {
  if (section === 'notFound' || section === 'home') {
    return `/${targetLang}`;
  }

  const segment = ROUTE_SEGMENTS[targetLang][section];
  if (section === 'events' || section === 'places' || section === 'walks' || section === 'guides') {
    return id ? `/${targetLang}/${segment}/${encodeURIComponent(id)}` : `/${targetLang}/${segment}`;
  }

  return `/${targetLang}/${segment}`;
}
