import { existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { afterEach, describe, expect, it } from 'vitest';
import {
  GUIDES,
  findGuide,
  guideIndexPaths,
  guidePaths,
  guidePlainText,
  guideTrailQuery,
  hasGuides,
  listGuides,
  mergeGuideEvents,
  parseGuideText,
  switchLanguagePath,
  type Guide,
} from './guides.js';
import { buildPageHead, hreflangLinks } from './seo.js';
import { resolveRoute, ROUTE_SEGMENTS } from './routes.js';

const guide = GUIDES.find((item) => item.key === 'brenne-avec-des-enfants') as Guide;
const original = guide.status;
afterEach(() => { guide.status = original; });

describe('routes des guides', () => {
  it('reconnaît la liste et un guide dans les six langues', () => {
    for (const [lang, segments] of Object.entries(ROUTE_SEGMENTS)) {
      expect(resolveRoute(`/${lang}/${segments.guides}`)).toEqual({ lang, section: 'guides' });
      expect(resolveRoute(`/${lang}/${segments.guides}/un-guide`)).toEqual({ lang, section: 'guides', id: 'un-guide' });
      expect(resolveRoute(`/${lang}/${segments.guides}/a/b`).section).toBe('notFound');
    }
  });
});

describe('contenu des guides', () => {
  it('a des slugs uniques et bien formés dans chaque langue', () => {
    for (const lang of Object.keys(ROUTE_SEGMENTS) as (keyof typeof ROUTE_SEGMENTS)[]) {
      const slugs = GUIDES.flatMap((item) => (item.translations[lang] ? [item.translations[lang].slug] : []));
      expect(new Set(slugs).size).toBe(slugs.length);
      for (const slug of slugs) expect(slug).toMatch(/^[a-z0-9]+(?:-[a-z0-9]+)*$/);
    }
    expect(new Set(GUIDES.map((item) => item.key)).size).toBe(GUIDES.length);
  });

  it('garde des descriptions courtes et des liens internes valides', () => {
    for (const item of GUIDES) {
      for (const [lang, text] of Object.entries(item.translations)) {
        expect(text.description.length, `${item.key}/${lang}`).toBeLessThanOrEqual(160);
        const paragraphs = [...text.intro, ...text.sections.flatMap((section) => [...section.paragraphs, ...(section.tip ? [section.tip] : [])])];
        for (const part of paragraphs.flatMap(parseGuideText)) {
          if ('href' in part && part.href.startsWith('/')) {
            expect(resolveRoute(part.href).section, part.href).not.toBe('notFound');
            expect(resolveRoute(part.href).lang, part.href).toBe(lang);
            const route = resolveRoute(part.href);
            // Lien vers un autre guide : il doit exister dans cette langue.
            if (route.section === 'guides' && route.id) expect(findGuide(lang as 'fr', route.id, { includeDrafts: true }), part.href).not.toBeNull();
          }
        }
      }
      expect(item.updated).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    }
  });
});

describe('images des guides', () => {
  const publicDir = fileURLToPath(new URL('../../frontend/public', import.meta.url));
  it('chaque image existe dans les trois tailles, avec un texte alternatif par langue traduite', () => {
    for (const item of GUIDES) {
      if (!item.image) continue;
      for (const path of [item.image.src, item.image.srcSmall, item.image.share]) {
        expect(existsSync(`${publicDir}${path}`), path).toBe(true);
      }
      for (const lang of Object.keys(item.translations)) {
        expect(item.image.alt[lang as 'fr'], `${item.key}/${lang}`).toBeTruthy();
      }
    }
  });
});

describe('brouillons', () => {
  it('sont invisibles sans includeDrafts', () => {
    guide.status = 'draft';
    expect(findGuide('fr', 'brenne-avec-des-enfants')).toBeNull();
    expect(listGuides('fr').map(({ guide: item }) => item.key)).not.toContain(guide.key);
    // Les autres guides publiés restent listés.
    expect(listGuides('fr').every(({ guide: item }) => item.status === 'published')).toBe(true);
    expect(findGuide('fr', 'brenne-avec-des-enfants', { includeDrafts: true })?.guide).toBe(guide);
  });

  it('apparaissent une fois publiés, dans leurs langues seulement', () => {
    guide.status = 'published';
    expect(listGuides('fr').map(({ text }) => text.slug)).toContain('brenne-avec-des-enfants');
    expect(listGuides('nl')).toEqual([]);
    expect(hasGuides('fr')).toBe(true);
    expect(guideIndexPaths()).toEqual({ fr: '/fr/guides' });
    expect(guidePaths(guide)).toEqual({ fr: '/fr/guides/brenne-avec-des-enfants' });
  });
});

describe('changement de langue', () => {
  it('va à la traduction du guide, sinon à la liste des guides', () => {
    guide.status = 'published';
    expect(switchLanguagePath('guides', 'brenne-avec-des-enfants', 'fr', 'fr')).toBe('/fr/guides/brenne-avec-des-enfants');
    expect(switchLanguagePath('guides', 'brenne-avec-des-enfants', 'fr', 'nl')).toBe('/nl/gidsen');
    expect(switchLanguagePath('guides', undefined, 'fr', 'de')).toBe('/de/reisetipps');
    expect(switchLanguagePath('walks', 'abc', 'fr', 'en')).toBe('/en/trails/abc');
  });
});

describe('texte des guides', () => {
  it('découpe les liens internes et https, et laisse le reste en texte', () => {
    expect(parseGuideText('Voir [Se balader](/fr/se-balader) et [le site](https://example.org/a), pas [ça](javascript:alert(1)).')).toEqual([
      { text: 'Voir ' },
      { text: 'Se balader', href: '/fr/se-balader' },
      { text: ' et ' },
      { text: 'le site', href: 'https://example.org/a' },
      { text: ', pas [ça](javascript:alert(1)).' },
    ]);
    expect(guidePlainText('Voir [Se balader](/fr/se-balader).')).toBe('Voir Se balader.');
  });
});

describe('contenu lié', () => {
  it('construit la requête des balades', () => {
    expect(guideTrailQuery({ modes: ['foot'], maxKm: 5, loop: true, limit: 6 }, 'fr'))
      .toBe('/v1/routes?lang=fr&limit=6&modes=foot&max_km=5&loop=true');
  });

  it('fusionne les recherches d’événements sans doublon, par date', () => {
    const a = { id: 'a', startDate: '2026-12-20' };
    const b = { id: 'b', startDate: '2026-12-12' };
    const c = { id: 'c', startDate: '2026-12-15' };
    expect(mergeGuideEvents([[a, b], [b, c]], 2).map((event) => event.id)).toEqual(['b', 'c']);
  });
});

describe('hreflang', () => {
  it('limite les alternates aux langues disponibles, x-default en français', () => {
    expect(hreflangLinks('guides', 'x', { fr: '/fr/guides/x', en: '/en/guides/y' })).toEqual([
      { hreflang: 'fr', path: '/fr/guides/x' },
      { hreflang: 'en', path: '/en/guides/y' },
      { hreflang: 'x-default', path: '/fr/guides/x' },
    ]);
    expect(hreflangLinks('weekend', undefined)).toHaveLength(7);
    const head = buildPageHead({ siteUrl: 'https://s.fr', lang: 'fr', section: 'guides', id: 'x', title: 't', description: 'd', alternates: { fr: '/fr/guides/x' } });
    expect(head.tagsHtml.match(/hreflang=/g)).toHaveLength(2);
  });
});
