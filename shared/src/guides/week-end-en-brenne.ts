import type { Guide } from '../guides.js';
import { aiGuideImage } from './image.js';

// Guide rédigé par l'IA ; faits vérifiés le 2026-12-11 (Parc naturel régional de la Brenne,
// INAO, fiches touristiques, annuaire des marchés). Pas d'horaires ni de tarifs.

export const weekEndEnBrenne: Guide = {
  key: 'week-end-en-brenne',
  status: 'published',
  updated: '2026-12-11',
  image: aiGuideImage('week-end-en-brenne', { fr: 'Paysage d’étangs, de roselières et de bois traversé par une petite route de campagne.' }),
  related: {
    trails: { modes: ['foot'], maxKm: 10, loop: true, limit: 6 },
    events: { queries: ['visite', 'marché', 'festival', 'concert'], limit: 6 },
  },
  translations: {
    fr: {
      slug: 'week-end-en-brenne',
      title: 'Un week-end en Brenne : programme sur deux jours au départ du Blanc',
      seoTitle: 'Un week-end en Brenne : notre programme sur 2 jours au départ du Blanc',
      description: 'Marché, château Naillac, abbaye, étangs et observatoires : un programme clé en main pour découvrir la Brenne en deux jours au départ du Blanc.',
      intro: [
        'Deux jours suffisent pour saisir l’essentiel de la Brenne : une petite ville au bord de la Creuse, des abbayes, des châteaux et surtout les étangs de celui qu’on surnomme le « pays des mille étangs ». Ce programme part du Blanc, porte d’entrée du Parc naturel régional, et se fait en voiture avec quelques courtes marches. Il s’adapte à la saison : les variantes sont indiquées en fin de page.',
      ],
      sections: [
        {
          heading: 'Samedi matin : le marché et la ville haute du Blanc',
          paragraphs: [
            'Commencez par le marché du samedi matin, place Gasnier, pour faire le plein de produits locaux pour le pique-nique, dont le pouligny-saint-pierre, fromage de chèvre en forme de pyramide produit autour du village du même nom et protégé par l’une des plus anciennes appellations d’origine de fromage de chèvre.',
            'Montez ensuite vers la ville haute et le château Naillac, qui domine la Creuse depuis le XIIe siècle. Il abrite l’écomusée de la Brenne, ouvert surtout l’après-midi : gardez-le pour un jour de pluie ou pour la fin de journée. Tous les marchés des environs sont dans [les marchés autour du Blanc](/fr/guides/marches-autour-du-blanc).',
          ],
        },
        {
          heading: 'Samedi après-midi : Fontgombault et la vallée de la Creuse',
          paragraphs: [
            'Descendez la Creuse jusqu’à l’abbaye Notre-Dame de Fontgombault, à moins de dix kilomètres. L’église abbatiale se visite en dehors des heures d’office, et les offices chantés en grégorien par les moines bénédictins sont ouverts au public.',
            'Pour se dégourdir les jambes, plusieurs boucles balisées longent la Creuse et ses coteaux : choisissez-en une dans [Se balader](/fr/se-balader). Les plus courtes sont proposées en bas de cette page.',
          ],
        },
        {
          heading: 'Dimanche matin : les oiseaux de la réserve de Chérine',
          paragraphs: [
            'Levez-vous tôt : c’est le matin que les étangs sont les plus animés. Direction Saint-Michel-en-Brenne et la réserve naturelle nationale de Chérine. Sa Maison de la Nature et de la Réserve loue des jumelles et donne accès à des observatoires tournés vers les étangs, selon la saison et ses heures d’ouverture.',
            'Au printemps, guifettes, grèbes et hérons nichent dans les roselières ; en hiver, ce sont les canards et les grues cendrées. Tout savoir dans [observer les oiseaux en Brenne](/fr/guides/observer-les-oiseaux-en-brenne).',
          ],
          tip: 'Sur la route de Chérine, prenez le temps de vous arrêter aux bords d’étangs visibles depuis la chaussée : on y voit souvent des hérons et des aigrettes sans même descendre de voiture.',
        },
        {
          heading: 'Dimanche après-midi : la Maison du Parc et l’étang de la Mer Rouge',
          paragraphs: [
            'Rejoignez le hameau du Bouchet, à Rosnay. La Maison du Parc, installée dans une ancienne ferme du château du Bouchet, présente le territoire en films et propose une boutique de produits de la Brenne. Une balade part de là et longe l’étang de la Mer Rouge, le plus grand de la Brenne avec ses 160 hectares.',
            'Attention : la Maison du Parc ferme en général en décembre et en janvier ; vérifiez avant de venir. En hiver, restez jusqu’au soir près des étangs pour voir les grues cendrées rejoindre leur dortoir.',
          ],
        },
        {
          heading: 'Les variantes selon la saison',
          paragraphs: [
            'D’avril à novembre, en famille, remplacez une demi-journée par la réserve zoologique de la Haute-Touche, à Obterre, qui se visite d’abord en voiture puis à pied. L’été, finissez le dimanche au bord de l’étang de Bellebouche, près de Mézières-en-Brenne, avec sa plage et ses jeux. Plus d’idées dans [que faire en Brenne avec des enfants](/fr/guides/brenne-avec-des-enfants).',
            'D’octobre à fin janvier, réservez une découverte commentée de pêche d’étang : une tradition de la Brenne, souvent très tôt le matin. Par mauvais temps, le château meublé d’Azay-le-Ferron et les fresques de l’abbaye de Saint-Savin prennent le relais : voir [que faire quand il pleut](/fr/guides/que-faire-quand-il-pleut).',
          ],
        },
        {
          heading: 'Où manger et quoi voir d’autre',
          paragraphs: [
            'Pour les restaurants autour du Blanc, consultez [Où manger](/fr/ou-manger). Pour les concerts, marchés et fêtes du moment, regardez le programme de [ce week-end au Blanc](/fr/ce-week-end) avant de partir : il est mis à jour chaque jour.',
          ],
        },
      ],
    },
  },
};
