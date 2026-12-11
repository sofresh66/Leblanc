import type { GuideFilter } from '@leblanc/shared';

/** Brouillons de guides : visibles en développement local seulement, jamais dans le build de production. */
export const GUIDE_FILTER: GuideFilter = { includeDrafts: import.meta.env.DEV };
