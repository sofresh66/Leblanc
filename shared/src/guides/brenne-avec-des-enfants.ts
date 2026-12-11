import type { Guide } from '../guides.js';
import { aiGuideImage } from './image.js';

// Guide rédigé par l'IA ; faits vérifiés le 2026-12-11 sur les sites du Parc naturel régional
// de la Brenne, du Muséum (Haute-Touche) et des fiches touristiques régionales.
// Horaires, tarifs et dates d'ouverture : volontairement absents (ils changent chaque année),
// on renvoie vers les sites officiels. Relire chaque année avant la saison (champ updated).

export const brenneAvecDesEnfants: Guide = {
  key: 'brenne-avec-des-enfants',
  status: 'published',
  updated: '2026-12-11',
  image: aiGuideImage('brenne-avec-des-enfants', { fr: 'Une famille observe un héron depuis un ponton au bord d’un étang.' }),
  related: {
    trails: { modes: ['foot'], maxKm: 5, loop: true, limit: 6 },
    events: { queries: ['enfant', 'famille', 'conte', 'jeunesse', 'marionnette'], limit: 6 },
  },
  translations: {
    fr: {
      slug: 'brenne-avec-des-enfants',
      title: 'Que faire en Brenne avec des enfants ?',
      seoTitle: 'Que faire en Brenne avec des enfants ? Idées de sorties autour du Blanc',
      description: 'Animaux en semi-liberté, observatoires, balades courtes, plage d’étang : nos idées de sorties en famille en Brenne, à moins d’une heure du Blanc.',
      intro: [
        'La Brenne n’a ni parc d’attractions ni grande galerie commerciale, et c’est justement ce qui plaît aux enfants : des animaux en semi-liberté que l’on découvre depuis la voiture, des hérons à quelques mètres d’un observatoire, des tortues d’eau douce, une plage au bord d’un étang. Voici les sorties qui conviennent le mieux aux familles, toutes à moins d’une heure du Blanc.',
      ],
      sections: [
        {
          heading: 'Un safari à la réserve zoologique de la Haute-Touche',
          paragraphs: [
            'À Obterre, au nord de la Brenne, la réserve zoologique de la Haute-Touche dépend du Muséum national d’Histoire naturelle. Elle accueille des espèces menacées venues de plusieurs continents, qui vivent en semi-liberté dans de grands enclos en forêt.',
            'La visite commence par un circuit en voiture au milieu des animaux, puis se poursuit à pied ; on peut aussi apporter son vélo ou en louer un sur place pour la partie à pied. Les deux-roues ne sont pas admis sur le circuit en voiture. L’entrée se trouve sur la D975, entre Châtillon-sur-Indre et Azay-le-Ferron.',
            'La réserve est ouverte d’avril à novembre : dates, horaires et tarifs sur le [site de la réserve](https://www.zoodelahautetouche.fr).',
          ],
          tip: 'Prévoyez une demi-journée au minimum, de l’eau et un pique-nique : avec la partie en voiture, même les plus petits tiennent toute la visite.',
        },
        {
          heading: 'Observer les oiseaux et les tortues à la réserve de Chérine',
          paragraphs: [
            'La réserve naturelle nationale de Chérine, à Saint-Michel-en-Brenne, protège depuis 1985 des roselières, des prairies et des étangs. Plusieurs observatoires font face aux étangs : on s’y assoit à l’abri, on chuchote, et on attend que les oiseaux passent devant les fenêtres.',
            'Le point de départ est la Maison de la Nature et de la Réserve, près de l’étang Cistude, qui doit son nom à la cistude d’Europe, la petite tortue d’eau douce de la Brenne. En été, on peut y voir des grèbes à cou noir, des hérons pourprés ou de minuscules blongios ; l’observatoire de l’étang Ricot donne sur une roselière fréquentée par les rousserolles.',
            'Pas de jumelles ? La Maison de la Nature en loue avant de partir vers les observatoires. Les conditions d’accès aux observatoires changent selon la saison (l’observatoire de l’étang Cistude, par exemple, ouvre aux heures d’accueil de la Maison) : renseignez-vous sur place. Des visites guidées sont aussi proposées sur réservation.',
          ],
          tip: 'Le matin tôt et la fin d’après-midi sont les moments les plus animés. Une paire de jumelles par enfant change tout : chacun cherche ses oiseaux au lieu d’attendre son tour.',
        },
        {
          heading: 'La Maison du Parc et l’étang de la Mer Rouge',
          paragraphs: [
            'Au hameau du Bouchet, sur la commune de Rosnay, la Maison du Parc naturel régional de la Brenne occupe une ancienne ferme du château. On y trouve un espace d’information et de découverte avec des films sur le Parc, une boutique de produits de la Brenne et le départ d’une balade autour de l’étang de la Mer Rouge.',
            'Avec ses 160 hectares, la Mer Rouge est le plus grand étang de la Brenne et l’un des plus anciens. En hiver, de nombreuses grues cendrées viennent s’y rassembler le soir : un spectacle impressionnant pour les enfants.',
            'La Maison du Parc organise aussi des sorties nature pour les familles, sur les papillons, les libellules ou les oiseaux. Le programme est sur le [site du Parc naturel régional de la Brenne](https://www.parc-naturel-brenne.fr).',
          ],
        },
        {
          heading: 'Des balades courtes, en boucle',
          paragraphs: [
            'Avec des enfants, une boucle de 3 à 5 km suffit largement, surtout s’il y a un étang ou un château à mi-parcours. Parmi les balades du site, la n°4 « Luxuriances marécageuses » à Saint-Michel-en-Brenne (3,5 km) et la n°8 « Plumages humides au creux de la roselière » à Luant (3 km) longent l’eau ; la n°9 « Le château et ses demoiselles » à Azay-le-Ferron (4 km) passe par le château.',
            'Vous trouverez plus bas les balades à pied en boucle de 5 km au plus, et toutes les autres dans [Se balader](/fr/se-balader).',
          ],
          tip: 'Pour les plus jeunes, choisissez une boucle avec un observatoire ou un étang à mi-chemin : la pause devient le but de la promenade.',
        },
        {
          heading: 'Une journée au bord de l’étang de Bellebouche',
          paragraphs: [
            'Près de Mézières-en-Brenne, la base de loisirs de Bellebouche s’étend au bord de l’un des plus grands étangs de la Brenne. Les enfants y trouvent une plage, des jeux, un minigolf et des structures gonflables ; on peut louer canoës et pédalos, et un parcours de santé complète l’ensemble. Les activités sont payantes.',
            'La qualité de l’eau de baignade est contrôlée en été et varie selon les années : avant de vous baigner, regardez les panneaux et les consignes affichées sur place.',
          ],
        },
        {
          heading: 'Au Blanc : l’écomusée du château Naillac',
          paragraphs: [
            'Dans la ville haute du Blanc, le château Naillac, monument historique du XIIe siècle qui domine la Creuse, abrite l’écomusée de la Brenne. Les enfants y découvrent notamment une collection d’oiseaux naturalisés, labellisée Musée de France, ainsi que des salles sur la préhistoire et les métiers d’autrefois.',
            'C’est une bonne visite avant d’aller observer les oiseaux sur le terrain, ou un repli quand la météo tourne. Horaires et tarifs : se renseigner auprès du château avant de venir.',
          ],
        },
        {
          heading: 'En automne et en hiver : les pêches d’étang',
          paragraphs: [
            'D’octobre à fin janvier, des étangs sont vidés pour être pêchés : les poissons sont triés à la main au bord de l’eau, dans un grand mouvement de bottes, de filets et de bacs. Cette tradition piscicole de la Brenne est inscrite à l’inventaire du patrimoine culturel immatériel en France.',
            'Le Parc et l’office de tourisme Destination Brenne proposent des découvertes commentées de pêches d’étang, souvent très tôt le matin et sur réservation. Pour les prochaines dates et les animations de la semaine, voir [ce week-end au Blanc](/fr/ce-week-end) ou la [carte des sorties](/fr/carte).',
          ],
        },
        {
          heading: 'Conseils pratiques',
          paragraphs: [
            'Bottes ou chaussures qui ne craignent pas la boue, même en été après une pluie. Anti-moustiques de mai à septembre au bord des étangs. Jumelles, gourde, petit goûter : les commerces sont rares entre deux villages.',
            'Les sentiers balisés sont gratuits ; les horaires et tarifs des lieux payants changent chaque année, vérifiez-les sur leur site avant de partir.',
          ],
        },
      ],
    },
  },
};
