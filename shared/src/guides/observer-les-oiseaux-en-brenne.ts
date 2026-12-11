import type { Guide } from '../guides.js';
import { aiGuideImage } from './image.js';

// Guide rédigé par l'IA ; faits vérifiés le 2026-12-11 (fiche Ramsar FR518, Parc naturel
// régional de la Brenne, DREAL Centre-Val de Loire, LPO). Pas d'horaires ni de tarifs.

export const observerLesOiseauxEnBrenne: Guide = {
  key: 'observer-les-oiseaux-en-brenne',
  status: 'published',
  updated: '2026-12-11',
  image: aiGuideImage('observer-les-oiseaux-en-brenne', { fr: 'Des grues cendrées survolent un étang au coucher du soleil.' }),
  related: {
    trails: { modes: ['foot'], maxKm: 8, loop: true, limit: 6 },
    events: { queries: ['oiseau', 'grue', 'nature', 'étang'], limit: 6 },
  },
  translations: {
    fr: {
      slug: 'observer-les-oiseaux-en-brenne',
      title: 'Observer les oiseaux en Brenne : étangs, observatoires et saisons',
      seoTitle: 'Observer les oiseaux en Brenne : où aller, quand venir, comment faire',
      description: 'Guifettes, grèbes, hérons, grues cendrées : où et quand observer les oiseaux des étangs de la Brenne, près du Blanc, sans les déranger.',
      intro: [
        'La Brenne est l’une des plus grandes zones humides de France : environ 140 000 hectares d’étangs, de prairies et de landes, inscrits depuis 1991 sur la liste des zones humides d’importance internationale de la convention de Ramsar. Plus de 300 espèces d’oiseaux y ont été recensées. Ce guide explique où les voir, à quelle saison, et comment le faire sans les déranger.',
      ],
      sections: [
        {
          heading: 'Pourquoi la Brenne attire autant d’oiseaux',
          paragraphs: [
            'Les étangs de la Brenne ont été creusés par l’homme, pour beaucoup depuis le Moyen Âge, afin d’élever du poisson. Peu profonds, bordés de roselières et entourés de prairies, ils offrent aux oiseaux d’eau des lieux de nid, de nourriture et de repos.',
            'La Brenne accueille ainsi une part importante de la population française de guifettes moustacs, de petites sternes de marais qui nichent sur les plantes flottantes. On y suit aussi de près le grèbe à cou noir et le butor étoilé, discret héron des roselières que l’on entend plus qu’on ne le voit.',
          ],
        },
        {
          heading: 'La réserve naturelle de Chérine, le point de départ',
          paragraphs: [
            'À Saint-Michel-en-Brenne, la réserve naturelle nationale de Chérine protège depuis 1985 des étangs, des roselières et des prairies. Sa Maison de la Nature et de la Réserve accueille les visiteurs, loue des jumelles et donne accès à plusieurs observatoires tournés vers les étangs, dont ceux de l’étang Cistude et de l’étang Ricot.',
            'Les conditions d’accès aux observatoires dépendent de la saison et des heures d’ouverture de la Maison : renseignez-vous sur place ou sur le [site du Parc naturel régional de la Brenne](https://www.parc-naturel-brenne.fr) avant de venir.',
          ],
          tip: 'Dans un observatoire, on parle bas, on ne claque pas les volets et on laisse la place aux suivants : les oiseaux reviennent vite devant une cabane silencieuse.',
        },
        {
          heading: 'Autour de l’étang de la Mer Rouge',
          paragraphs: [
            'Avec ses 160 hectares, l’étang de la Mer Rouge, à Rosnay, est le plus grand de la Brenne. Une balade part de la Maison du Parc, au hameau du Bouchet, et longe ses rives. En hiver, de nombreuses grues cendrées viennent s’y rassembler le soir.',
          ],
        },
        {
          heading: 'Quand venir : le calendrier des oiseaux',
          paragraphs: [
            'Au printemps et au début de l’été, les étangs sont en pleine saison de nidification : guifettes, grèbes, hérons pourprés et blongios s’activent dans les roselières. C’est la période la plus riche pour un premier séjour.',
            'À l’automne, les grues cendrées traversent la Brenne lors de leur migration de la Scandinavie vers le sud de l’Europe, et repassent en fin d’hiver sur le trajet du retour. Certaines restent tout l’hiver : le jour, elles se nourrissent dans les prairies et les champs moissonnés ; le soir, elles se regroupent en dortoir sur les étangs.',
            'L’hiver est aussi la saison des canards et des oiseaux d’eau hivernants, et celle des pêches d’étang, d’octobre à fin janvier, qui attirent hérons et aigrettes au bord de l’eau.',
          ],
          tip: 'Pour les grues, le meilleur moment est la fin d’après-midi : on les entend souvent arriver avant de les voir.',
        },
        {
          heading: 'Les sorties guidées',
          paragraphs: [
            'Le Parc naturel régional de la Brenne et ses partenaires organisent toute l’année des sorties accompagnées par des naturalistes : grues cendrées en hiver, oiseaux des étangs au printemps, découvertes commentées de pêches d’étang en automne. Elles sont souvent sur réservation et permettent d’accéder à des lieux que l’on ne connaîtrait pas seul.',
            'Les prochaines sorties nature sont aussi annoncées dans l’agenda du site : voir [ce week-end au Blanc](/fr/ce-week-end) ou la [carte des sorties](/fr/carte).',
          ],
        },
        {
          heading: 'Observer sans déranger',
          paragraphs: [
            'La plupart des étangs de la Brenne sont des propriétés privées, exploitées pour la pisciculture : on les observe depuis les routes, les sentiers balisés et les observatoires, sans entrer dans les parcelles ni s’approcher des berges.',
            'Restez sur les chemins, gardez les chiens en laisse et éloignez-vous si un oiseau s’envole ou crie à votre approche : c’est souvent qu’un nid est tout près.',
          ],
        },
        {
          heading: 'Le matériel utile',
          paragraphs: [
            'Une paire de jumelles suffit pour commencer ; une longue-vue est un plus dans les grands observatoires. Ajoutez un guide d’identification des oiseaux, des vêtements de couleur neutre, des bottes et, de mai à septembre, de l’anti-moustique.',
            'Pour marcher d’un étang à l’autre, les boucles de [Se balader](/fr/se-balader) relient souvent plusieurs points d’eau ; les plus courtes sont proposées plus bas. En famille, voir aussi [que faire en Brenne avec des enfants](/fr/guides/brenne-avec-des-enfants).',
          ],
        },
      ],
    },
  },
};
