import { describe, expect, it } from 'vitest';
import { groupWeekendEvents, upcomingWeekend, weekendDays } from './weekend.js';
import { buildLocalizedPath, resolveRoute, ROUTE_SEGMENTS } from './routes.js';

const ev = (id: string, startDate: string, endDate: string | null) => ({ id, startDate, endDate, timezone: 'Europe/Paris' });

describe('week-end', () => {
  const range = { from: '2026-12-12', to: '2026-12-13' };

  it('upcomingWeekend : week-end suivant, ou dimanche seul le dimanche (jours de Paris)', () => {
    expect(upcomingWeekend(new Date('2026-12-09T10:00:00Z'))).toEqual(range);
    expect(upcomingWeekend(new Date('2026-12-13T10:00:00Z'))).toEqual({ from: '2026-12-13', to: '2026-12-13' });
    expect(weekendDays({ from: '2026-12-13', to: '2026-12-13' })).toEqual(['2026-12-13']);
  });

  it('répartit sans doublon : par jour, tout le week-end, au long cours ; écarte le hors week-end', () => {
    const groups = groupWeekendEvents([
      ev('dimanche', '2026-12-13T09:00:00.000Z', '2026-12-13T16:00:00.000Z'),
      ev('samedi', '2026-12-12T19:30:00.000Z', '2026-12-12T20:30:00.000Z'),
      ev('samedi', '2026-12-12T19:30:00.000Z', '2026-12-12T20:30:00.000Z'),
      ev('noel', '2026-12-11T09:00:00.000Z', '2026-12-13T18:00:00.000Z'),
      ev('vendredi-samedi', '2026-12-11T18:00:00.000Z', '2026-12-12T10:00:00.000Z'),
      ev('marche', '2026-01-01T07:00:00.000Z', '2026-12-31T12:00:00.000Z'),
      ev('lundi', '2026-12-14T09:00:00.000Z', null),
      // Dimanche 0 h 30 à Paris = samedi 23 h 30 UTC : jour de Paris, pas UTC.
      ev('dimanche-nuit', '2026-12-12T23:30:00.000Z', null),
    ], range);
    expect(groups.days.map((group) => [group.day, group.events.map((event) => event.id)])).toEqual([
      ['2026-12-12', ['vendredi-samedi', 'samedi']],
      ['2026-12-13', ['dimanche-nuit', 'dimanche']],
    ]);
    expect(groups.allWeekend.map((event) => event.id)).toEqual(['noel']);
    expect(groups.ongoing.map((event) => event.id)).toEqual(['marche']);
  });

  it('route localisée « Ce week-end » dans les six langues', () => {
    for (const [lang, segments] of Object.entries(ROUTE_SEGMENTS)) {
      expect(resolveRoute(`/${lang}/${segments.weekend}`)).toEqual({ lang, section: 'weekend' });
      expect(resolveRoute(`/${lang}/${segments.weekend}/extra`).section).toBe('notFound');
    }
    expect(buildLocalizedPath('weekend', 'fr')).toBe('/fr/ce-week-end');
    expect(buildLocalizedPath('weekend', 'nl')).toBe('/nl/dit-weekend');
  });
});
