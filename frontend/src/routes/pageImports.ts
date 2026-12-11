import { resolveRoute } from './routeMapping';

export const pageImports = {
  eat: () => import('../pages/EatPage').then((module) => ({ default: module.EatPage })),
  places: () => import('../pages/PlacePage').then((module) => ({ default: module.PlacePage })),
  walks: () => import('../pages/WalksPage').then((module) => ({ default: module.WalksPage })),
  walk: () => import('../pages/WalkPage').then((module) => ({ default: module.WalkPage })),
  list: () => import('../pages/ListPage'),
  map: () => import('../pages/MapPage'),
  events: () => import('../pages/EventPage'),
  about: () => import('../pages/AboutPage').then((module) => ({ default: module.AboutPage })),
  credits: () => import('../pages/CreditsPage').then((module) => ({ default: module.CreditsPage })),
  privacy: () => import('../pages/PrivacyPage').then((module) => ({ default: module.PrivacyPage })),
  guides: () => import('../pages/GuidesPage').then((module) => ({ default: module.GuidesPage })),
  guide: () => import('../pages/GuidePage').then((module) => ({ default: module.GuidePage })),
  weekend: () => import('../pages/WeekendPage').then((module) => ({ default: module.WeekendPage })),
  favorites: () => import('../pages/FavoritesPage').then((module) => ({ default: module.FavoritesPage })),
  notFound: () =>
    import('../pages/NotFoundPage').then((module) => ({ default: module.NotFoundPage })),
};

export function prefetchPage(pathname: string): void {
  const { section, id } = resolveRoute(pathname);
  // Leaflet reste chargé uniquement lors de l'ouverture de la carte.
  if (section === 'home' || section === 'map' || section === 'notFound') return;
  void pageImports[section === 'walks' && id ? 'walk' : section === 'guides' && id ? 'guide' : section]().catch(() => {
    // Préchargement facultatif : un échec sera retenté lors de la navigation.
  });
}
