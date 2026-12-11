import type { Guide } from '../guides.js';

// BROUILLON rédigé par l'IA, à relire par Denis avant publication.
// Les passages [À COMPLÉTER …] attendent une expérience vécue (adresse, astuce, photo).
// Horaires, tarifs et dates d'ouverture : volontairement absents, ils changent chaque année ;
// on renvoie vers les sites officiels.

export const brenneAvecDesEnfants: Guide = {
  key: 'brenne-avec-des-enfants',
  status: 'draft',
  updated: '2026-12-11',
  related: {
    trails: { modes: ['foot'], maxKm: 5, loop: true, limit: 6 },
    events: { queries: ['enfant', 'famille', 'conte', 'jeunesse', 'marionnette'], limit: 6 },
  },
  translations: {
    fr: {
      slug: 'brenne-avec-des-enfants',
      title: 'Que faire en Brenne avec des enfants ?',
      seoTitle: 'Que faire en Brenne avec des enfants ? Idées de sorties autour du Blanc',
      description: 'Animaux, étangs, balades courtes et baignade : nos idées de sorties en famille en Brenne, à moins d’une heure du Blanc.',
      intro: [
        'La Brenne n’a ni parc d’attractions ni grande galerie commerciale, et c’est justement ce qui plaît aux enfants : des tortues qui prennent le soleil sur les troncs, des hérons à quelques mètres, des bisons et des loups dans une réserve, une plage d’étang l’été. Voici les sorties qui marchent le mieux en famille, à moins d’une heure du Blanc.',
        '[À COMPLÉTER : une ou deux phrases à toi — avec qui tu fais ces sorties, l’âge des enfants, ce qui les a le plus marqués.]',
      ],
      sections: [
        {
          heading: 'Voir des animaux sauvages à la réserve de la Haute-Touche',
          paragraphs: [
            'À Obterre, au nord de la Brenne, la réserve zoologique de la Haute-Touche dépend du Muséum national d’Histoire naturelle. Les animaux vivent dans de très grands enclos en forêt : cerfs, bisons, loups, lynx, oiseaux… On la parcourt à pied, et une partie se visite aussi en voiture, ce qui aide avec les plus petits.',
            'Comptez une demi-journée au minimum, emportez de l’eau et un pique-nique. La réserve est ouverte à la belle saison : vérifiez les dates et horaires sur son site avant de partir.',
          ],
          tip: '[À COMPLÉTER : ton conseil — par exemple le meilleur moment de la journée pour voir les animaux, ou l’enclos préféré des enfants.]',
        },
        {
          heading: 'Observer les oiseaux et les tortues depuis les observatoires',
          paragraphs: [
            'La Brenne est l’un des grands sites d’oiseaux d’eau en France, et la cistude d’Europe, petite tortue d’eau douce, y est chez elle. Le plus simple avec des enfants : les observatoires installés au bord des étangs. On s’y assoit à l’abri, on chuchote, et on attend que les hérons, grèbes ou guifettes passent devant les fenêtres.',
            'La réserve naturelle de Chérine, à Saint-Michel-en-Brenne, en compte plusieurs, accessibles par de courts sentiers. Le matin tôt et la fin d’après-midi sont les meilleurs moments ; au printemps, par temps ensoleillé, les cistudes se chauffent sur les branches mortes.',
            'Une paire de jumelles par enfant change tout : ils cherchent eux-mêmes au lieu d’attendre leur tour.',
          ],
          tip: '[À COMPLÉTER : ton observatoire préféré et ce que tu y as vu.]',
        },
        {
          heading: 'La Maison du Parc et l’étang de la Mer Rouge',
          paragraphs: [
            'Au Bouchet, sur la commune de Rosnay, la Maison du Parc naturel régional de la Brenne est un bon point de départ : accueil, expositions sur la nature du coin, conseils de sorties et départ de petits sentiers. Le château du Bouchet domine l’étang de la Mer Rouge, le plus grand de la Brenne, juste à côté.',
            'C’est aussi là que l’on trouve le programme des sorties nature guidées : plusieurs sont pensées pour les familles.',
          ],
        },
        {
          heading: 'Des balades courtes, en boucle',
          paragraphs: [
            'Avec des enfants, une boucle de 3 à 5 km suffit largement, surtout s’il y a un étang ou un château à mi-parcours. Parmi les balades du site, la n°4 « Luxuriances marécageuses » à Saint-Michel-en-Brenne et la n°8 « Plumages humides au creux de la roselière » à Luant passent au bord de l’eau ; la n°9 à Azay-le-Ferron fait le tour du château.',
            'Vous trouverez plus bas les balades à pied de 5 km au plus, et toutes les autres dans [Se balader](/fr/se-balader).',
          ],
          tip: '[À COMPLÉTER : la balade que tu fais le plus souvent avec des enfants, et pourquoi.]',
        },
        {
          heading: 'Se baigner l’été à Bellebouche',
          paragraphs: [
            'Près de Mézières-en-Brenne, l’étang de Bellebouche accueille une base de loisirs avec une plage et une baignade surveillée en saison, des jeux et des activités nautiques. Avec l’ombre des arbres autour, c’est la sortie des après-midi chauds.',
          ],
        },
        {
          heading: 'Au Blanc même : le château Naillac',
          paragraphs: [
            'Dans la ville haute, le château Naillac abrite l’écomusée de la Brenne, qui raconte en images et en maquettes comment les étangs ont été creusés et comment on y vit. C’est une bonne idée de visite avant d’aller sur le terrain, ou un repli quand la météo tourne.',
          ],
          tip: '[À COMPLÉTER : un endroit au Blanc que tes enfants (ou ceux de tes amis) adorent — aire de jeux, glacier, bord de Creuse…]',
        },
        {
          heading: 'En automne et en hiver : les pêches d’étang',
          paragraphs: [
            'D’octobre à mars, certains étangs sont vidés pour être pêchés : les poissons sont triés à la main au bord de l’eau, dans un grand mouvement de bottes, de filets et de bacs. Quelques pêches sont ouvertes au public et annoncées dans l’agenda ; les enfants s’en souviennent longtemps.',
            'Pour les prochaines dates et les animations de la semaine, voir [ce week-end au Blanc](/fr/ce-week-end) ou la [carte des sorties](/fr/carte).',
          ],
        },
        {
          heading: 'Conseils pratiques',
          paragraphs: [
            'Bottes ou chaussures qui ne craignent pas la boue, même en été après une pluie. Anti-moustiques de mai à septembre au bord des étangs. Jumelles, gourde, petit goûter : les commerces sont rares entre deux villages.',
            'Beaucoup de sites nature sont gratuits ; les horaires et tarifs des lieux payants changent chaque année, vérifiez-les sur leur site avant de partir.',
          ],
        },
      ],
    },
  },
};
