import type { SupportedLanguage } from '../types.js';

/** Image d'un guide : trois fichiers dans /images/guides/ (1600 px, 800 px, partage JPEG 1200 px). */
export interface GuideImage {
  /** WebP 1600 × 900 : en tête du guide. */
  src: string;
  /** WebP 800 × 450 : cartes de la liste et de l'accueil. */
  srcSmall: string;
  /** JPEG 1200 × 675 : aperçus Facebook, WhatsApp et JSON-LD. */
  share: string;
  width: number;
  height: number;
  alt: Partial<Record<SupportedLanguage, string>>;
  /** Image générée par IA (information interne, non affichée sur le site). */
  aiGenerated: boolean;
}

/** Image générée par IA, rangée sous le nom du guide (key). */
export function aiGuideImage(key: string, alt: Partial<Record<SupportedLanguage, string>>): GuideImage {
  const base = `/images/guides/${key}`;
  return { src: `${base}.webp`, srcSmall: `${base}-800.webp`, share: `${base}-partage.jpg`, width: 1600, height: 900, alt, aiGenerated: true };
}
