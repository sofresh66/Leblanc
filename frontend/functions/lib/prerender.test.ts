import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it, vi } from 'vitest';
import type { Event, EventDetail, SupportedLanguage } from '@leblanc/shared';
import { placeFixture } from '../../src/components/places/__tests__/fixture';
import { planPage, type PlanDeps } from './page-plan';
import { eventWhen, paragraphs } from './prerender';

// Contenu HTML servi dans #root avant le JavaScript (robots sans rendu JS).

const LOCALES = join(__dirname, '../../public/locales');
const locale = (lang: SupportedLanguage, namespace: string) =>
  JSON.parse(readFileSync(join(LOCALES, lang, `${namespace}.json`), 'utf8')) as Record<string, unknown>;

const base: Event = {
  id: 'df0d2109-8eba-4b52-a0cf-4704fccd4314', title_i18n: { fr: 'x' }, description_i18n: { fr: '' }, category: 'culture',
  startDate: '2026-12-12T19:30:00.000Z', endDate: '2026-12-12T20:30:00.000Z', timezone: 'Europe/Paris', allDay: false,
  venueName: null, address: null, postalCode: '36300', city: 'Le Blanc', latitude: 46.63, longitude: 1.06, imageUrl: null,
  isFree: true, priceMin: null, currency: 'EUR', publicUrl: null, source: 'datatourisme', title: 'Spectacle <b>"Heures"</b>',
  description: '', contentLanguage: 'fr', descriptionLanguage: 'fr', isFallback: false, distance: 1200,
};
const sunday: Event = { ...base, id: 'a0000000-0000-4000-8000-000000000002', title: 'Course des 2 viaducs',
  startDate: '2026-12-13T09:00:00.000Z', endDate: '2026-12-13T12:00:00.000Z', city: 'Ruffec' };
const market: Event = { ...base, id: 'a0000000-0000-4000-8000-000000000003', title: 'Marché hebdomadaire',
  startDate: '2026-01-01T07:00:00.000Z', endDate: '2026-12-31T12:00:00.000Z', city: 'Martizay' };

function deps(api: (path: string) => { status: number; body: unknown }): PlanDeps & { fetchApi: ReturnType<typeof vi.fn> } {
  return {
    siteUrl: 'https://leblanc-et-moi.fr',
    loadLocale: (lang, namespace) => Promise.resolve(locale(lang, namespace)),
    fetchApi: vi.fn((path: string) => Promise.resolve(api(path))),
    // Mercredi 9 décembre 2026 : week-end du 12-13.
    now: () => new Date('2026-12-09T10:00:00Z'),
  };
}

describe('contenu servi avant le JavaScript', () => {
  it('page « Ce week-end » : titre, intro datée, un bloc par jour, liens échappés et canonical', async () => {
    const d = deps(() => ({ status: 200, body: { items: [market, sunday, base], nextCursor: null, generatedAt: '2026-12-09T10:00:00.000Z' } }));
    const plan = await planPage('/fr/ce-week-end', d);
    expect(d.fetchApi).toHaveBeenCalledWith('/v1/events?lang=fr&from=2026-12-12&to=2026-12-13&limit=50');
    expect(plan?.status).toBe(200);
    expect(plan?.head.tagsHtml).toContain('rel="canonical" href="https://leblanc-et-moi.fr/fr/ce-week-end"');
    expect(plan?.head.tagsHtml).toContain('hreflang="de" href="https://leblanc-et-moi.fr/de/dieses-wochenende"');
    const body = plan?.body ?? '';
    expect(body).toContain('<h1>Que faire ce week-end au Blanc ?</h1>');
    expect(body).toContain('du samedi 12 décembre au dimanche 13 décembre');
    expect(body.indexOf('<h2>Samedi 12 décembre</h2>')).toBeLessThan(body.indexOf('<h2>Dimanche 13 décembre</h2>'));
    expect(body).toContain(`<a href="/fr/evenements/${base.id}">Spectacle &lt;b&gt;&quot;Heures&quot;&lt;/b&gt;</a>`);
    expect(body).toContain('<h2>En ce moment : expositions et rendez-vous réguliers</h2>');
    expect(body).not.toContain('<b>');
    expect(body).toContain('<a href="/fr/liste">Voir tous les événements à venir</a>');
  });

  it('week-end sans événement : message explicite ; API en panne : contenu sans liste, en-tête conservé', async () => {
    const empty = await planPage('/en/this-weekend', deps(() => ({ status: 200, body: { items: [], nextCursor: null } })));
    expect(empty?.body).toContain('No events have been announced for this weekend yet.');
    const down = deps(() => { throw new Error('offline'); });
    const plan = await planPage('/fr', down);
    expect(plan?.status).toBe(200);
    expect(plan?.head.title).toBe('Le Blanc & Moi — Événements autour du Blanc');
    expect(plan?.body).toContain('<h1>Bienvenue au Blanc &amp; Moi</h1>');
    expect(plan?.body).not.toContain('<li><a href="/fr/evenements/');
  });

  it('accueil : liens internes vers le week-end, la liste et les fiches', async () => {
    const plan = await planPage('/fr', deps(() => ({ status: 200, body: { items: [base], nextCursor: null } })));
    const body = plan?.body ?? '';
    expect(body).toContain('<a href="/fr/ce-week-end">Tout le programme du week-end</a>');
    expect(body).toContain('<a href="/fr/liste">Voir toute la liste</a>');
    expect(body).toContain(`/fr/evenements/${base.id}`);
    expect(body).toContain('data-prerender="true"');
  });

  it('fiche événement : titre, date, lieu et description en texte', async () => {
    const event: EventDetail = { ...base, venueName: 'Château Naillac', description: '<p>Un spectacle   <i>poétique</i>.</p><p>Deuxième</p>', occurrences: [] };
    const plan = await planPage(`/fr/evenements/${base.id}`, deps(() => ({ status: 200, body: event })));
    const body = plan?.body ?? '';
    expect(body).toContain('<h1>Spectacle &lt;b&gt;&quot;Heures&quot;&lt;/b&gt;</h1>');
    expect(body).toContain('<p>Château Naillac, 36300 Le Blanc</p>');
    expect(body).toContain('<p>Gratuit</p>');
    expect(body).toContain('<p>Un spectacle poétique.</p><p>Deuxième</p>');
  });

  it('où manger : liste des lieux avec type et commune', async () => {
    const d = deps(() => ({ status: 200, body: { items: [placeFixture], nextCursor: null } }));
    const plan = await planPage('/fr/ou-manger', d);
    expect(d.fetchApi).toHaveBeenCalledWith('/v1/places?lang=fr&limit=50');
    expect(plan?.body).toContain(`<a href="/fr/lieux/${placeFixture.id}">`);
  });

  it('favoris : pas de contenu (page propre au navigateur)', async () => {
    const d = deps(() => ({ status: 200, body: null }));
    const plan = await planPage('/fr/favoris', d);
    expect(plan?.body).toBeUndefined();
    expect(d.fetchApi).not.toHaveBeenCalled();
  });

  it('formate dates et paragraphes', () => {
    expect(eventWhen(base, 'fr')).toBe('sam. 12 déc. · 20:30');
    expect(eventWhen(market, 'fr')).toBe('jeu. 1 janv. – jeu. 31 déc.');
    expect(paragraphs('Ligne 1<br>Ligne 2 & <script>x</script>')).toBe('<p>Ligne 1</p><p>Ligne 2 &amp; x</p>');
  });
});
