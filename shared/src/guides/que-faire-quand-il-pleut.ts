import type { Guide } from '../guides.js';
import { aiGuideImage } from './image.js';

// Guide rédigé par l'IA ; faits vérifiés le 2026-12-11 (UNESCO, DRAC Nouvelle-Aquitaine,
// Parc naturel régional de la Brenne, fiches touristiques). Pas d'horaires ni de tarifs.

export const queFaireQuandIlPleut: Guide = {
  key: 'que-faire-quand-il-pleut',
  status: 'published',
  updated: '2026-12-11',
  image: aiGuideImage('que-faire-quand-il-pleut', { fr: 'Une rue pavée de petite ville sous la pluie, avec deux promeneurs sous un parapluie rouge.' }),
  related: {
    events: { queries: ['exposition', 'cinéma', 'spectacle', 'concert', 'conférence'], limit: 6 },
  },
  translations: {
    fr: {
      slug: 'que-faire-quand-il-pleut',
      title: 'Que faire au Blanc et en Brenne quand il pleut ?',
      seoTitle: 'Que faire au Blanc et en Brenne quand il pleut ? Nos idées de sorties à l’abri',
      description: 'Musée, abbayes, château meublé, cinéma, piscine couverte : nos idées pour profiter du Blanc et de la Brenne un jour de pluie.',
      intro: [
        'Un jour de pluie en Brenne n’est pas un jour perdu : les abbayes romanes, les châteaux et les musées des environs se visitent à l’abri, et la lumière grise sur les étangs a son charme. Voici les sorties qui marchent le mieux quand le ciel se couvre, toutes à moins d’une demi-heure du Blanc.',
      ],
      sections: [
        {
          heading: 'L’écomusée de la Brenne, au château Naillac',
          paragraphs: [
            'Dans la ville haute du Blanc, le château Naillac, monument historique du XIIe siècle qui domine la Creuse, abrite l’écomusée de la Brenne. Ses salles présentent une collection d’oiseaux naturalisés, labellisée Musée de France, ainsi que l’histoire du pays : préhistoire, forgerons, contrebandiers du sel.',
            'Des expositions temporaires complètent la visite. L’écomusée ouvre surtout l’après-midi : vérifiez les horaires auprès du château avant de venir.',
          ],
        },
        {
          heading: 'Les fresques de l’abbaye de Saint-Savin',
          paragraphs: [
            'À une vingtaine de kilomètres du Blanc, dans la Vienne, l’abbatiale de Saint-Savin-sur-Gartempe est inscrite au patrimoine mondial de l’UNESCO depuis 1983. Ses voûtes portent plus de 400 m² de peintures murales romanes, réalisées en une seule campagne, ce qui lui vaut le surnom de « Sixtine romane ».',
            'C’est la visite idéale d’un jour de pluie : on peut y passer une bonne heure le nez en l’air. Horaires et tarifs varient selon la saison.',
          ],
          tip: 'Une petite paire de jumelles aide à lire les scènes peintes tout en haut des voûtes.',
        },
        {
          heading: 'L’abbaye de Fontgombault et le chant grégorien',
          paragraphs: [
            'À moins de dix kilomètres du Blanc, en aval sur la Creuse, l’abbaye Notre-Dame de Fontgombault abrite une communauté de moines bénédictins. Seule l’église abbatiale se visite, en dehors des heures d’office ; les offices, chantés en grégorien, sont ouverts au public.',
            'Assister à un office est une expérience saisissante, même pour qui n’est pas croyant. Tenue correcte et silence sont de rigueur : c’est un lieu de prière avant d’être un lieu de visite.',
          ],
        },
        {
          heading: 'Le château d’Azay-le-Ferron',
          paragraphs: [
            'Propriété de la ville de Tours, le château d’Azay-le-Ferron se découvre en visite guidée : ses pièces entièrement meublées racontent la vie de la famille Luzarche, qui l’a habité jusqu’en 1951. Le parc et les jardins se visitent aussi quand la pluie s’arrête.',
            'Le château organise régulièrement des visites spéciales, dont certaines pensées pour les enfants. Les jours d’ouverture changent selon la saison : consultez son site avant de partir.',
          ],
        },
        {
          heading: 'Cinéma, médiathèque et piscine au Blanc',
          paragraphs: [
            'Le cinéma Studio République, rue de la République, programme des films récents, un cycle de classiques et des séances pour le jeune public. La médiathèque intercommunale, place René Thimel, prête livres, bandes dessinées, revues, CD et DVD.',
            'La piscine couverte des Ménigouttes, près du stade, accueille le public sur des créneaux limités et ferme l’été, quand ouvre la piscine de plein air : vérifiez les horaires auprès de la mairie.',
          ],
        },
        {
          heading: 'Un safari… en voiture',
          paragraphs: [
            'D’avril à novembre, la réserve zoologique de la Haute-Touche, à Obterre, se découvre d’abord en voiture, au milieu d’animaux en semi-liberté. Par petite pluie, c’est une sortie qui reste agréable ; la partie à pied peut attendre une éclaircie. Plus d’idées dans [que faire en Brenne avec des enfants](/fr/guides/brenne-avec-des-enfants).',
          ],
        },
        {
          heading: 'Et après la pluie',
          paragraphs: [
            'Dès que le ciel se dégage, les étangs sont souvent très animés : les oiseaux en profitent pour se nourrir. C’est le bon moment pour une courte boucle de [Se balader](/fr/se-balader) ou un passage dans un observatoire : voir [observer les oiseaux en Brenne](/fr/guides/observer-les-oiseaux-en-brenne).',
            'Pour les concerts, spectacles et expositions du moment, consultez [ce week-end au Blanc](/fr/ce-week-end).',
          ],
        },
      ],
    },
  },
};
