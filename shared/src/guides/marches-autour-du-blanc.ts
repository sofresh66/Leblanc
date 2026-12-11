import type { Guide } from '../guides.js';
import { aiGuideImage } from './image.js';

// Guide rédigé par l'IA ; jours de marché vérifiés le 2026-12-11 (brochure « Été en Brenne »
// 2024 du Parc naturel régional, annuaire jours-de-marche.fr, étude de 2016 sur le marché du
// Blanc). Les jours changent rarement mais peuvent changer : le texte invite à vérifier.

export const marchesAutourDuBlanc: Guide = {
  key: 'marches-autour-du-blanc',
  status: 'published',
  updated: '2026-12-11',
  image: aiGuideImage('marches-autour-du-blanc', { fr: 'Un étal de marché avec des fromages de chèvre en pyramide, des légumes et du miel.' }),
  related: {
    events: { queries: ['marché', 'producteur', 'foire', 'gourmand'], limit: 8 },
  },
  translations: {
    fr: {
      slug: 'marches-autour-du-blanc',
      title: 'Les marchés autour du Blanc et en Brenne : jours et lieux',
      seoTitle: 'Marchés autour du Blanc et en Brenne : jours, lieux et produits locaux',
      description: 'Le Blanc, Mézières-en-Brenne, Saint-Gaultier, Bélâbre, Tournon-Saint-Martin, Rosnay : les jours de marché autour du Blanc et les produits à goûter.',
      intro: [
        'Le marché reste le meilleur moyen de rencontrer les producteurs de la Brenne et de remplir son panier de fromages de chèvre, de légumes, de miel ou de volailles. Voici les marchés hebdomadaires du Blanc et des bourgs voisins, jour par jour, puis les rendez-vous de la belle saison.',
        'Les jours ci-dessous sont ceux annoncés par les communes et le Parc naturel régional de la Brenne. Ils changent rarement, mais un jour férié ou des travaux peuvent les déplacer : en cas de doute, appelez la mairie ou l’office de tourisme Destination Brenne.',
      ],
      sections: [
        {
          heading: 'Le Blanc : mercredi et samedi matin',
          paragraphs: [
            'Le marché du Blanc se tient le mercredi et le samedi matin, place Gasnier, de 8 h à la fin de la matinée. Le samedi est le jour le plus animé : c’est le grand rendez-vous de la semaine pour les habitants des alentours.',
            'En novembre, la grande foire de la Saint-Martin anime aussi la ville. Les dates des marchés exceptionnels et des marchés gourmands d’été, organisés notamment au château Naillac, sont annoncées dans [ce week-end au Blanc](/fr/ce-week-end).',
          ],
        },
        {
          heading: 'Les marchés de la semaine en Brenne',
          paragraphs: [
            'Mardi : petit marché à Tournon-Saint-Martin.',
            'Mercredi matin : Le Blanc, et petit marché à Rosnay.',
            'Jeudi matin : Mézières-en-Brenne, au centre du bourg.',
            'Vendredi matin : Saint-Gaultier, Bélâbre et Tournon-Saint-Martin.',
            'Samedi matin : Le Blanc, le plus grand marché du secteur.',
            'Dimanche matin : petit marché à Mézières-en-Brenne.',
          ],
          tip: 'Venez tôt : les marchés commencent vers 8 h et les étals des petits producteurs se vident souvent bien avant midi.',
        },
        {
          heading: 'L’été : marchés de producteurs et marchés gourmands',
          paragraphs: [
            'L’été, plusieurs bourgs de la Brenne organisent des marchés de producteurs de pays, souvent en soirée, où l’on peut acheter et dîner sur place. Au Blanc, l’office de tourisme Destination Brenne organise des marchés gourmands dans la cour du château Naillac.',
            'Ces rendez-vous changent de date chaque année : ils apparaissent dans l’agenda du site dès qu’ils sont annoncés, et les prochains sont listés plus bas.',
          ],
        },
        {
          heading: 'Les produits de la Brenne à goûter',
          paragraphs: [
            'Le plus célèbre est le pouligny-saint-pierre, fromage au lait cru et entier de chèvre en forme de pyramide, affiné environ trois semaines. Il est produit dans une petite zone autour du village de Pouligny-Saint-Pierre, tout près du Blanc, et bénéficie de l’une des plus anciennes appellations d’origine de fromage de chèvre.',
            'Sur les étals, on trouve aussi les légumes et volailles des fermes voisines, du miel et, en saison des pêches d’étang, d’octobre à fin janvier, du poisson d’étang. Pour goûter la cuisine locale au restaurant, voir [Où manger](/fr/ou-manger).',
          ],
        },
        {
          heading: 'Organiser sa matinée de marché',
          paragraphs: [
            'Le samedi matin au Blanc se combine bien avec une montée au château Naillac et une promenade au bord de la Creuse. Le jeudi à Mézières-en-Brenne, poursuivez vers les étangs et la réserve de Chérine, toute proche : voir [un week-end en Brenne](/fr/guides/week-end-en-brenne) pour un programme complet.',
            'Prévoyez des espèces et un sac isotherme si vous achetez du fromage frais ou du poisson.',
          ],
        },
      ],
    },
  },
};
