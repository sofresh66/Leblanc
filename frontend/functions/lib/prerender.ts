import {
  buildLocalizedPath,
  escapeHtml,
  groupWeekendEvents,
  hasGuides,
  parseGuideText,
  type GuideParagraph,
  type GuideTranslation,
  type Event,
  type PlaceApi,
  type SupportedLanguage,
  type TrailSummary,
  type WeekendRange,
} from '@leblanc/shared';

// HTML de contenu servi dans <div id="root"> avant le JavaScript : titres, textes
// et liens réels de la page, lisibles par les robots sans exécuter l'application.
// React remplace ce contenu au premier rendu. Toutes les valeurs sont échappées.

export type Locale = Record<string, unknown> | null;

export function pick(source: Locale, path: string): string | undefined {
  let value: unknown = source;
  for (const key of path.split('.')) {
    value = value && typeof value === 'object' ? (value as Record<string, unknown>)[key] : undefined;
  }
  return typeof value === 'string' ? value : undefined;
}

const DEFAULT_TIMEZONE = 'Europe/Paris';

/** Texte brut d'une description : balises retirées, paragraphes conservés, échappé. */
export function paragraphs(text: string): string {
  return text
    .replace(/<\s*br\s*\/?>/gi, '\n')
    .replace(/<\/\s*p\s*>/gi, '\n\n')
    .replace(/<[^>]*>/g, ' ')
    .split(/\n\s*\n|\r?\n/)
    .map((part) => part.replace(/\s+/g, ' ').replace(/ ([.,)])/g, '$1').trim())
    .filter(Boolean)
    .map((part) => `<p>${escapeHtml(part)}</p>`)
    .join('');
}

/** « sam. 12 déc. · 15:00 », ou « 12 déc. – 31 déc. » sur plusieurs jours. */
export function eventWhen(event: Pick<Event, 'startDate' | 'endDate' | 'timezone' | 'allDay'>, lang: SupportedLanguage): string {
  const timeZone = event.timezone || DEFAULT_TIMEZONE;
  const day = new Intl.DateTimeFormat(lang, { weekday: 'short', day: 'numeric', month: 'short', timeZone });
  const time = new Intl.DateTimeFormat(lang, { hour: '2-digit', minute: '2-digit', timeZone });
  const dayKey = new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' });
  const start = new Date(event.startDate);
  const end = event.endDate ? new Date(event.endDate) : null;
  if (end && dayKey.format(start) !== dayKey.format(end)) return `${day.format(start)} – ${day.format(end)}`;
  return event.allDay ? day.format(start) : `${day.format(start)} · ${time.format(start)}`;
}

/** « samedi 12 décembre » ; première lettre en capitale pour un titre. */
export function weekendDayLabel(day: string, lang: SupportedLanguage, capitalize = true): string {
  const label = new Intl.DateTimeFormat(lang, { weekday: 'long', day: 'numeric', month: 'long', timeZone: 'UTC' })
    .format(new Date(`${day}T12:00:00Z`));
  return capitalize ? label.charAt(0).toLocaleUpperCase(lang) + label.slice(1) : label;
}

const link = (path: string, text: string) => `<a href="${escapeHtml(path)}">${escapeHtml(text)}</a>`;

export function eventItems(events: Event[], lang: SupportedLanguage): string {
  if (events.length === 0) return '';
  return `<ul>${events.map((event) => {
    const where = event.city ? ` · ${escapeHtml(event.city)}` : '';
    return `<li>${link(buildLocalizedPath('events', lang, event.id), event.title)} — ${escapeHtml(eventWhen(event, lang))}${where}</li>`;
  }).join('')}</ul>`;
}

export function placeItems(places: PlaceApi[], lang: SupportedLanguage, placesLocale: Locale): string {
  if (places.length === 0) return '';
  return `<ul>${places.map((place) => {
    const type = pick(placesLocale, `types.${place.type}`);
    const details = [type, place.city].filter(Boolean).map((value) => escapeHtml(value!)).join(' · ');
    return `<li>${link(buildLocalizedPath('places', lang, place.id), place.title)}${details ? ` — ${details}` : ''}</li>`;
  }).join('')}</ul>`;
}

export function trailItems(trails: TrailSummary[], lang: SupportedLanguage): string {
  if (trails.length === 0) return '';
  const km = new Intl.NumberFormat(lang, { maximumFractionDigits: 1 });
  return `<ul>${trails.map((trail) => {
    const details = [trail.distanceM === null ? null : `${km.format(trail.distanceM / 1000)} km`, trail.startCity]
      .filter(Boolean).map((value) => escapeHtml(value!)).join(' · ');
    return `<li>${link(buildLocalizedPath('walks', lang, trail.id), trail.title)}${details ? ` — ${details}` : ''}</li>`;
  }).join('')}</ul>`;
}

export function weekendIntro(range: WeekendRange, lang: SupportedLanguage, pages: Locale): string {
  const template = range.from === range.to ? pick(pages, 'weekend.introDay') : pick(pages, 'weekend.introRange');
  return (template ?? '')
    .replace('{{date}}', weekendDayLabel(range.from, lang, false))
    .replace('{{from}}', weekendDayLabel(range.from, lang, false))
    .replace('{{to}}', weekendDayLabel(range.to, lang, false));
}

/** Programme du week-end : un bloc par jour, puis tout le week-end et les rendez-vous au long cours. */
export function weekendBlocks(events: Event[], range: WeekendRange, lang: SupportedLanguage, pages: Locale): string {
  const groups = groupWeekendEvents(events, range);
  const blocks = [
    ...groups.days.map((group) => ({ title: weekendDayLabel(group.day, lang), events: group.events })),
    { title: pick(pages, 'weekend.allWeekend') ?? '', events: groups.allWeekend },
    { title: pick(pages, 'weekend.ongoing') ?? '', events: groups.ongoing },
  ].filter((block) => block.events.length > 0);
  if (blocks.length === 0) return `<p>${escapeHtml(pick(pages, 'weekend.empty') ?? '')}</p>`;
  return blocks.map((block) => `<h2>${escapeHtml(block.title)}</h2>${eventItems(block.events, lang)}`).join('');
}

/** Paragraphe de guide : texte échappé, liens [texte](chemin) conservés. */
export function guideParagraph(paragraph: GuideParagraph): string {
  return parseGuideText(paragraph).map((part) => ('href' in part ? link(part.href, part.text) : escapeHtml(part.text))).join('');
}

/** Image d'en-tête d'un guide dans le HTML servi : chemin, texte alternatif, légende (mention IA). */
export interface GuideFigure { src: string; width: number; height: number; alt: string; caption?: string | undefined }

/** Texte complet d'un guide : titre, image, introduction, sections et conseils. */
export function guideArticle(text: GuideTranslation, updatedLabel: string | undefined, tipLabel: string | undefined, figure?: GuideFigure): string {
  const p = (paragraph: GuideParagraph) => `<p>${guideParagraph(paragraph)}</p>`;
  return `<article><h1>${escapeHtml(text.title)}</h1>`
    + (updatedLabel ? `<p>${escapeHtml(updatedLabel)}</p>` : '')
    + (figure ? `<figure><img src="${escapeHtml(figure.src)}" width="${figure.width}" height="${figure.height}" alt="${escapeHtml(figure.alt)}">`
      + (figure.caption ? `<figcaption>${escapeHtml(figure.caption)}</figcaption>` : '') + '</figure>' : '')
    + text.intro.map(p).join('')
    + text.sections.map((section) => `<section><h2>${escapeHtml(section.heading)}</h2>${section.paragraphs.map(p).join('')}`
      + (section.tip ? `<aside><p><strong>${escapeHtml(tipLabel ?? '')}</strong></p>${p(section.tip)}</aside>` : '')
      + '</section>').join('')
    + '</article>';
}

/** Gabarit commun : navigation du site puis contenu principal. */
export function shell(lang: SupportedLanguage, nav: Locale, content: string): string {
  const sections = hasGuides() ? (['home', 'weekend', 'list', 'eat', 'walks', 'guides'] as const) : (['home', 'weekend', 'list', 'eat', 'walks'] as const);
  const items = sections
    .map((section) => `<li>${link(buildLocalizedPath(section, lang), pick(nav, section) ?? section)}</li>`)
    .join('');
  return `<div class="mx-auto max-w-5xl px-4 py-8" data-prerender="true"><nav aria-label="${escapeHtml(pick(nav, 'menu') ?? 'Menu')}"><ul>${items}</ul></nav><main>${content}</main></div>`;
}
