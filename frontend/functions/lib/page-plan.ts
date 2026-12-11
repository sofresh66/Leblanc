import {
  EventDetailSchema,
  EventSchema,
  PlaceApiSchema,
  TRAIL_MODES,
  TrailSummarySchema,
  TrailDetailSchema,
  buildLocalizedPath,
  escapeHtml,
  buildPageHead,
  findGuide,
  guideIndexPaths,
  guidePaths,
  guideStructuredData,
  guideTrailQuery,
  listGuides,
  mergeGuideEvents,
  eventStructuredData,
  getRestaurantJsonLd,
  resolveRoute,
  summarizeText,
  touristTripStructuredData,
  trailSeoDescription,
  type PageHead,
  type RouteSection,
  type SupportedLanguage,
  type TrailSummary,
  upcomingWeekend,
  type Event,
  type PlaceApi,
} from '@leblanc/shared';
import {
  eventItems, eventWhen, guideArticle, paragraphs, pick, placeItems, shell, trailItems, weekendBlocks, weekendIntro, type Locale,
} from './prerender';

// Décide, pour une URL de page, du statut HTTP et des balises <head> à
// servir aux robots sans JavaScript (aperçus WhatsApp, Facebook, LinkedIn).

export interface PlanDeps {
  siteUrl: string;
  /** Fichier de traduction servi par le site (/locales/{lang}/{ns}.json), null si absent. */
  loadLocale(lang: SupportedLanguage, namespace: LocaleNamespace): Promise<Record<string, unknown> | null>;
  /** GET sur l'API (chemin après /api). Lève une erreur en cas de panne réseau. */
  fetchApi(path: string): Promise<{ status: number; body: unknown }>;
  /** Heure courante (week-end affiché) ; maintenant par défaut. */
  now?: () => Date;
}

export type LocaleNamespace = 'seo' | 'nav' | 'pages' | 'events' | 'places' | 'walks';

export interface PagePlan {
  status: 200 | 404;
  lang: SupportedLanguage;
  head: PageHead;
  /** Contenu HTML de la page à placer dans #root avant le JavaScript (absent : coquille vide). */
  body?: string;
}

const UUID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
const SITE_NAME = 'Le Blanc & Moi';

interface ItemSchema<T> {
  safeParse(value: unknown): { success: true; data: T } | { success: false };
}

/** Liste de l'API (événements, lieux, parcours) : éléments valides seulement, [] en cas d'échec. */
async function apiList<T>(deps: PlanDeps, path: string, schema: ItemSchema<T>): Promise<T[]> {
  try {
    const { status, body } = await deps.fetchApi(path);
    const items = status === 200 && body && typeof body === 'object' ? (body as { items?: unknown }).items : undefined;
    if (!Array.isArray(items)) return [];
    return items.flatMap((item) => {
      const parsed = schema.safeParse(item);
      return parsed.success ? [parsed.data] : [];
    });
  } catch {
    return [];
  }
}

const LIST_LIMIT = 50;
const HOME_UPCOMING = 20;

interface BodyLocales { nav: Locale; pages: Locale; places: Locale; walks: Locale; seo: Locale }

/**
 * Contenu des pages de liste (accueil, week-end, agenda, carte, où manger, balades).
 * Une panne de l'API donne un contenu partiel, jamais une erreur : les balises <head> restent servies.
 */
async function listBody(section: RouteSection, lang: SupportedLanguage, deps: PlanDeps, locales: BodyLocales): Promise<string | undefined> {
  const { nav, pages, places, walks, seo } = locales;
  const h1 = (text: string | undefined) => (text ? `<h1>${escapeHtml(text)}</h1>` : '');
  const h2 = (text: string | undefined) => (text ? `<h2>${escapeHtml(text)}</h2>` : '');
  const p = (text: string | undefined) => (text ? `<p>${escapeHtml(text)}</p>` : '');
  const more = (target: RouteSection, label: string | undefined) =>
    (label ? `<p><a href="${escapeHtml(buildLocalizedPath(target, lang))}">${escapeHtml(label)}</a></p>` : '');
  const events = (query: string) => apiList<Event>(deps, `/v1/events?lang=${lang}${query}`, EventSchema);

  if (section === 'weekend' || section === 'home') {
    const range = upcomingWeekend(deps.now?.() ?? new Date());
    const [weekend, upcoming] = await Promise.all([
      events(`&from=${range.from}&to=${range.to}&limit=${LIST_LIMIT}`),
      section === 'home' ? events(`&limit=${HOME_UPCOMING}`) : Promise.resolve([]),
    ]);
    if (section === 'weekend') {
      return shell(lang, nav, h1(pick(pages, 'weekend.title')) + p(weekendIntro(range, lang, pages))
        + weekendBlocks(weekend, range, lang, pages) + more('list', pick(pages, 'weekend.viewList')));
    }
    return shell(lang, nav, h1(pick(pages, 'home.title')) + p(pick(pages, 'home.subtitle'))
      + h2(pick(pages, 'home.weekendTitle')) + eventItems(weekend, lang) + more('weekend', pick(pages, 'home.weekendAll'))
      + guideLinks(lang, pick(pages, 'home.guidesTitle'), pick(pages, 'home.guidesAll'))
      + h2(pick(nav, 'list')) + eventItems(upcoming, lang) + more('list', pick(pages, 'home.viewAll')));
  }
  if (section === 'list' || section === 'map') {
    const upcoming = await events(`&limit=${LIST_LIMIT}`);
    const title = section === 'list' ? pick(pages, 'list.title') : pick(nav, 'map');
    return shell(lang, nav, h1(title) + p(pick(seo, `${section}.description`)) + eventItems(upcoming, lang));
  }
  if (section === 'eat') {
    const items = await apiList<PlaceApi>(deps, `/v1/places?lang=${lang}&limit=${LIST_LIMIT}`, PlaceApiSchema);
    return shell(lang, nav, h1(pick(places, 'title')) + p(pick(places, 'subtitle')) + placeItems(items, lang, places));
  }
  if (section === 'walks') {
    const query = `/v1/routes?lang=${lang}&limit=${LIST_LIMIT}&modes=${TRAIL_MODES.join(',')}`;
    const items = await apiList<TrailSummary>(deps, query, TrailSummarySchema);
    return shell(lang, nav, h1(pick(walks, 'title')) + p(pick(walks, 'subtitle')) + trailItems(items, lang));
  }
  return undefined;
}

/** Bloc « Nos guides » de l'accueil : trois premiers guides publiés dans la langue, rien sinon. */
function guideLinks(lang: SupportedLanguage, title: string | undefined, all: string | undefined): string {
  const guides = listGuides(lang).slice(0, 3);
  if (guides.length === 0) return '';
  const items = guides.map(({ text }) =>
    `<li><a href="${escapeHtml(buildLocalizedPath('guides', lang, text.slug))}">${escapeHtml(text.title)}</a></li>`).join('');
  return `<h2>${escapeHtml(title ?? '')}</h2><ul>${items}</ul>`
    + (all ? `<p><a href="${escapeHtml(buildLocalizedPath('guides', lang))}">${escapeHtml(all)}</a></p>` : '');
}

/**
 * Guides : texte rédigé, servi en entier dans le HTML, suivi des balades et
 * événements liés (contenu partiel si l'API est en panne). Brouillons : 404 en production.
 */
async function guidePlan(id: string | undefined, lang: SupportedLanguage, deps: PlanDeps, locales: BodyLocales, notFound: () => PagePlan): Promise<PagePlan> {
  const { nav, pages, seo } = locales;
  const home = { name: pick(nav, 'home') ?? SITE_NAME, path: buildLocalizedPath('home', lang) };
  const guidesCrumb = { name: pick(nav, 'guides') ?? '', path: buildLocalizedPath('guides', lang) };
  const listLink = `<p><a href="${escapeHtml(buildLocalizedPath('guides', lang))}">${escapeHtml(pick(pages, 'guides.backToList') ?? '')}</a></p>`;

  if (id === undefined) {
    const guides = listGuides(lang);
    const items = guides.map(({ text }) =>
      `<li><a href="${escapeHtml(buildLocalizedPath('guides', lang, text.slug))}">${escapeHtml(text.title)}</a> — ${escapeHtml(text.description)}</li>`).join('');
    return {
      status: 200,
      lang,
      head: buildPageHead({
        siteUrl: deps.siteUrl, lang, section: 'guides',
        title: pick(seo, 'guides.title') ?? SITE_NAME,
        description: pick(seo, 'guides.description') ?? '',
        // Liste vide dans cette langue : page sans intérêt pour un moteur de recherche.
        noindex: guides.length === 0,
        alternates: guideIndexPaths(),
        breadcrumb: [home, guidesCrumb],
      }),
      body: shell(lang, nav, `<h1>${escapeHtml(pick(pages, 'guides.title') ?? '')}</h1><p>${escapeHtml(pick(pages, 'guides.subtitle') ?? '')}</p>`
        + (items ? `<ul>${items}</ul>` : `<p>${escapeHtml(pick(pages, 'guides.empty') ?? '')}</p>`)),
    };
  }

  const found = findGuide(lang, id);
  if (!found) return notFound();
  const { guide, text } = found;
  const path = buildLocalizedPath('guides', lang, text.slug);
  const updated = new Intl.DateTimeFormat(lang, { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })
    .format(new Date(`${guide.updated}T12:00:00Z`));
  const trailsConfig = guide.related?.trails;
  const eventsConfig = guide.related?.events;
  const [trails, eventLists] = await Promise.all([
    trailsConfig ? apiList<TrailSummary>(deps, guideTrailQuery(trailsConfig, lang), TrailSummarySchema) : Promise.resolve([]),
    Promise.all((eventsConfig?.queries ?? []).map((q) =>
      apiList<Event>(deps, `/v1/events?lang=${lang}&q=${encodeURIComponent(q)}&limit=${eventsConfig!.limit}`, EventSchema))),
  ]);
  const events = mergeGuideEvents(eventLists, eventsConfig?.limit ?? 0);
  const related = (title: string | undefined, html: string) => (html ? `<h2>${escapeHtml(title ?? '')}</h2>${html}` : '');
  const image = guide.image;
  const head = buildPageHead({
      siteUrl: deps.siteUrl, lang, section: 'guides', id: text.slug,
      title: `${text.seoTitle} — ${SITE_NAME}`,
      description: text.description,
      image: guide.image?.share ?? null,
      alternates: guidePaths(guide),
      breadcrumb: [home, guidesCrumb, { name: text.title, path }],
      structuredData: [guideStructuredData(guide, text, lang, deps.siteUrl)],
  });
  // L'image d'en-tête est l'élément LCP : le navigateur la demande dès le HTML.
  const preload = image
    ? `<link data-rh="true" rel="preload" as="image" href="${escapeHtml(image.src)}" imagesrcset="${escapeHtml(`${image.srcSmall} 800w, ${image.src} 1600w`)}" imagesizes="(min-width: 1024px) 1024px, 100vw" fetchpriority="high">`
    : '';
  const figure = image
    ? { src: image.src, width: image.width, height: image.height, alt: image.alt[lang] ?? '', caption: image.aiGenerated ? pick(pages, 'guides.aiImage') : undefined }
    : undefined;
  return {
    status: 200,
    lang,
    head: { ...head, tagsHtml: head.tagsHtml + preload },
    body: shell(lang, nav, guideArticle(text, pick(pages, 'guides.updated')?.replace('{{date}}', updated), pick(pages, 'guides.tip'), figure)
      + related(pick(pages, 'guides.relatedTrails'), trailItems(trails, lang))
      + related(pick(pages, 'guides.relatedEvents'), eventItems(events, lang))
      + listLink),
  };
}

class UpstreamUnavailable extends Error {}

/** « Château Naillac, 2 rue X, 36300 Le Blanc » sans les morceaux absents. */
function joinAddress(venue: string | null, address: string | null, postalCode: string | null, city: string | null): string {
  return [venue, address, [postalCode, city].filter(Boolean).join(' ')].filter(Boolean).join(', ');
}

async function apiDetail(deps: PlanDeps, path: string): Promise<unknown | null> {
  const { status, body } = await deps.fetchApi(path);
  if (status === 404 || status === 400) return null;
  if (status !== 200) throw new UpstreamUnavailable(`API ${status}`);
  return body;
}

/**
 * Plan de la page, ou null quand le HTML doit être servi tel quel : racine
 * (redirection côté client) ou API indisponible (on ne désindexe pas une
 * fiche sur une panne : statut 200 et balises génériques du HTML).
 */
export async function planPage(pathname: string, deps: PlanDeps): Promise<PagePlan | null> {
  const route = resolveRoute(pathname);
  if (route.lang === null && route.section === 'home') return null;
  const lang: SupportedLanguage = route.lang ?? 'fr';
  const [seo, nav, pages, events, places, walks] = await Promise.all([
    deps.loadLocale(lang, 'seo'), deps.loadLocale(lang, 'nav'), deps.loadLocale(lang, 'pages'),
    deps.loadLocale(lang, 'events'), deps.loadLocale(lang, 'places'), deps.loadLocale(lang, 'walks'),
  ]);
  const absolute = (path: string) => new URL(path, `${deps.siteUrl.replace(/\/+$/, '')}/`).href;
  const home = { name: pick(nav, 'home') ?? SITE_NAME, path: buildLocalizedPath('home', lang) };

  const notFound = (): PagePlan => ({
    status: 404,
    lang,
    head: buildPageHead({
      siteUrl: deps.siteUrl, lang, section: 'notFound',
      title: pick(seo, 'notFound.title') ?? SITE_NAME,
      description: pick(seo, 'notFound.description') ?? '',
    }),
  });

  if (route.section === 'notFound' || route.lang === null) return notFound();

  try {
    if (route.section === 'events') {
      if (!route.id || !UUID.test(route.id)) return notFound();
      const body = await apiDetail(deps, `/v1/events/${route.id}?lang=${lang}`);
      if (body === null) return notFound();
      const parsed = EventDetailSchema.safeParse(body);
      if (!parsed.success) return null;
      const event = parsed.data;
      const canonical = absolute(buildLocalizedPath('events', lang, event.id));
      const image = absolute(event.imageUrl || '/images/hero-le-blanc.jpg');
      return {
        status: 200,
        lang,
        head: buildPageHead({
          siteUrl: deps.siteUrl, lang, section: 'events', id: event.id,
          title: (pick(seo, 'event.dynamicTitle') ?? '{{title}} — Le Blanc & Moi').replace('{{title}}', event.title),
          description: summarizeText(event.description) || (pick(seo, 'event.description') ?? ''),
          image,
          breadcrumb: [home, { name: pick(nav, 'list') ?? '', path: buildLocalizedPath('list', lang) },
            { name: event.title, path: buildLocalizedPath('events', lang, event.id) }],
          structuredData: [eventStructuredData(event, canonical, image)],
        }),
        body: shell(lang, nav, `<h1>${escapeHtml(event.title)}</h1>`
          + `<p>${escapeHtml(eventWhen(event, lang))}</p>`
          + `<p>${escapeHtml(joinAddress(event.venueName, event.address, event.postalCode, event.city))}</p>`
          + (event.isFree === true ? `<p>${escapeHtml(pick(events, 'price.free') ?? '')}</p>` : '')
          + paragraphs(event.description)
          + `<p><a href="${escapeHtml(buildLocalizedPath('list', lang))}">${escapeHtml(pick(nav, 'list') ?? '')}</a></p>`),
      };
    }

    if (route.section === 'places') {
      if (!route.id || !UUID.test(route.id)) return notFound();
      const body = await apiDetail(deps, `/v1/places/${route.id}?lang=${lang}`);
      if (body === null) return notFound();
      const parsed = PlaceApiSchema.safeParse(body);
      if (!parsed.success) return null;
      const place = parsed.data;
      // Dans un @graph, chaque nœud hérite du @context racine.
      const restaurant = getRestaurantJsonLd(place);
      delete restaurant['@context'];
      return {
        status: 200,
        lang,
        head: buildPageHead({
          siteUrl: deps.siteUrl, lang, section: 'places', id: place.id,
          title: `${place.title} — ${SITE_NAME}`,
          description: summarizeText(place.description, 150) || (pick(seo, 'eat.description') ?? ''),
          image: place.imageUrl,
          // Le fil d'Ariane nomme le lieu seul, sans le nom du site.
          breadcrumb: [home, { name: pick(nav, 'eat') ?? '', path: buildLocalizedPath('eat', lang) },
            { name: place.title, path: buildLocalizedPath('places', lang, place.id) }],
          structuredData: [restaurant],
        }),
        body: shell(lang, nav, `<h1>${escapeHtml(place.title)}</h1>`
          + `<p>${escapeHtml([pick(places, `types.${place.type}`), joinAddress(null, place.address, place.postalCode, place.city)].filter(Boolean).join(' — '))}</p>`
          + paragraphs(place.description)
          + (place.phone ? `<p>${escapeHtml(place.phone)}</p>` : '')
          + `<p><a href="${escapeHtml(buildLocalizedPath('eat', lang))}">${escapeHtml(pick(nav, 'eat') ?? '')}</a></p>`),
      };
    }

    if (route.section === 'walks' && route.id !== undefined) {
      if (!UUID.test(route.id)) return notFound();
      const body = await apiDetail(deps, `/v1/routes/${route.id}?lang=${lang}`);
      // 404 de l'API : parcours inconnu ou masqué.
      if (body === null) return notFound();
      const parsed = TrailDetailSchema.safeParse(body);
      if (!parsed.success) return null;
      const trail = parsed.data;
      const canonical = absolute(buildLocalizedPath('walks', lang, trail.id));
      const head = buildPageHead({
          siteUrl: deps.siteUrl, lang, section: 'walks', id: trail.id,
          title: `${trail.title} — ${SITE_NAME}`,
          description: trailSeoDescription(trail, {
            withDistance: pick(seo, 'walks.detailDescriptionDistance'),
            withoutDistance: pick(seo, 'walks.detailDescription'),
            fallback: pick(seo, 'walks.description'),
          }, lang),
          // Photo du parcours si elle existe, sinon l'image par défaut du site.
          image: trail.imageUrl,
          breadcrumb: [home, { name: pick(nav, 'walks') ?? '', path: buildLocalizedPath('walks', lang) },
            { name: trail.title, path: buildLocalizedPath('walks', lang, trail.id) }],
          structuredData: [touristTripStructuredData(trail, canonical)],
      });
      // La photo d'en-tête est l'élément LCP : le navigateur la demande dès le HTML.
      const preload = trail.imageUrl
        ? `<link data-rh="true" rel="preload" as="image" href="${escapeHtml(trail.imageUrl)}" fetchpriority="high">`
        : '';
      const km = trail.distanceM === null ? null : `${new Intl.NumberFormat(lang, { maximumFractionDigits: 1 }).format(trail.distanceM / 1000)} km`;
      const trailBody = shell(lang, nav, `<h1>${escapeHtml(trail.title)}</h1>`
        + `<p>${escapeHtml([km, trail.startCity].filter(Boolean).join(' · '))}</p>`
        + paragraphs(trail.description)
        + `<p><a href="${escapeHtml(buildLocalizedPath('walks', lang))}">${escapeHtml(pick(nav, 'walks') ?? '')}</a></p>`);
      return { status: 200, lang, head: { ...head, tagsHtml: head.tagsHtml + preload }, body: trailBody };
    }
  } catch (error) {
    if (error instanceof UpstreamUnavailable) return null;
    throw error;
  }

  if (route.section === 'guides') return guidePlan(route.id, lang, deps, { seo, nav, pages, places, walks }, notFound);

  const section: RouteSection = route.section;
  const key = section;
  // Favoris : liste propre au navigateur du visiteur, ni indexée ni canonique.
  const personal = section === 'favorites';
  const body = personal ? undefined : await listBody(section, lang, deps, { nav, pages, places, walks, seo });
  return {
    status: 200,
    lang,
    ...(body ? { body } : {}),
    head: buildPageHead({
      siteUrl: deps.siteUrl, lang, section,
      title: pick(seo, `${key}.title`) ?? SITE_NAME,
      description: pick(seo, `${key}.description`) ?? '',
      noindex: personal,
      noCanonical: personal,
      breadcrumb: section === 'home' ? [home] : [home, { name: pick(nav, section) ?? '', path: buildLocalizedPath(section, lang) }],
    }),
  };
}
