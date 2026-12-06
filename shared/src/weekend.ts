import { DEFAULT_TIMEZONE } from './constants.js';

// Week-end affiché par la page « Ce week-end » et par l'accueil, en jours
// calendaires de Paris. Module pur : l'heure courante est passée en paramètre.

const DAY_MS = 24 * 60 * 60 * 1000;
/** Au-delà de cette durée, un événement est « au long cours » (marché annuel, exposition). */
export const WEEKEND_LONG_RUNNING_DAYS = 14;

/** Jour calendaire (AAAA-MM-JJ) dans le fuseau donné, pas celui de la machine. */
export function calendarDayIn(date: Date, timeZone: string = DEFAULT_TIMEZONE): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone, year: 'numeric', month: '2-digit', day: '2-digit' }).format(date);
}

export interface WeekendRange {
  /** Premier jour (AAAA-MM-JJ). */
  from: string;
  /** Dernier jour inclus (AAAA-MM-JJ). */
  to: string;
}

/**
 * Week-end en cours ou à venir, en jours calendaires de Paris (AAAA-MM-JJ) :
 * samedi → samedi-dimanche, dimanche → dimanche seul, sinon le samedi et le dimanche suivants.
 */
export function upcomingWeekend(now: Date): WeekendRange {
  const today = calendarDayIn(now);
  const weekday = new Date(`${today}T12:00:00Z`).getUTCDay();
  const addDays = (days: number) => new Date(Date.parse(`${today}T12:00:00Z`) + days * DAY_MS).toISOString().slice(0, 10);
  if (weekday === 0) return { from: today, to: today };
  const toSaturday = (6 - weekday + 7) % 7;
  return { from: addDays(toSaturday), to: addDays(toSaturday + 1) };
}

/** Jours du week-end, du premier au dernier (un ou deux jours). */
export function weekendDays(range: WeekendRange): string[] {
  return range.from === range.to ? [range.from] : [range.from, range.to];
}

interface WeekendEventLike {
  id: string;
  startDate: string;
  endDate: string | null;
  timezone?: string | null;
}

export interface WeekendGroups<T> {
  /** Un groupe par jour du week-end : événements ponctuels de ce seul jour. */
  days: { day: string; events: T[] }[];
  /** Événements de moins de 14 jours couvrant plusieurs jours du week-end. */
  allWeekend: T[];
  /** Expositions, marchés et autres rendez-vous au long cours. */
  ongoing: T[];
}

function isLongRunning(event: WeekendEventLike): boolean {
  if (!event.endDate) return false;
  return Date.parse(event.endDate) - Date.parse(event.startDate) > WEEKEND_LONG_RUNNING_DAYS * DAY_MS;
}

/**
 * Répartit les événements du week-end (déjà filtrés par l'API) sans doublon :
 * au long cours, puis sur tout le week-end, puis par jour. Ordre chronologique
 * de début dans chaque groupe ; un événement hors du week-end est écarté.
 */
export function groupWeekendEvents<T extends WeekendEventLike>(events: T[], range: WeekendRange): WeekendGroups<T> {
  const days = weekendDays(range);
  const groups: WeekendGroups<T> = { days: days.map((day) => ({ day, events: [] })), allWeekend: [], ongoing: [] };
  const seen = new Set<string>();
  const sorted = [...events].sort((a, b) => Date.parse(a.startDate) - Date.parse(b.startDate) || a.id.localeCompare(b.id));
  for (const event of sorted) {
    if (seen.has(event.id)) continue;
    seen.add(event.id);
    const timeZone = event.timezone || DEFAULT_TIMEZONE;
    const first = calendarDayIn(new Date(event.startDate), timeZone);
    const last = event.endDate ? calendarDayIn(new Date(event.endDate), timeZone) : first;
    const covered = days.filter((day) => first <= day && day <= last);
    if (covered.length === 0) continue;
    if (isLongRunning(event)) groups.ongoing.push(event);
    else if (covered.length > 1) groups.allWeekend.push(event);
    else groups.days.find((group) => group.day === covered[0])!.events.push(event);
  }
  return groups;
}
