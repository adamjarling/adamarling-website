/**
 * Aushang — upcoming shows. DeLoreans and The Drags rows come from the booking app's
 * confirmed gigs.
 *
 *  - date ....... ISO 'YYYY-MM-DD'. Past shows are dropped AT BUILD TIME, so the list only
 *                refreshes when the site is rebuilt/deployed.
 *  - slug ....... links the act to its band page (only if that band has a page).
 *  - ticketUrl .. the "Tickets →" link renders only when this is set.
 */

export interface Show {
  date: string;
  act: string;
  slug?: string;
  venue: string;
  city: string;
  /** Extra line, e.g. support acts. */
  note?: string;
  ticketUrl?: string;
}

const allShows: Show[] = [
  { date: '2026-08-07', act: 'Warrior Soul', slug: 'warrior-soul', venue: 'Alcatraz Open Air Festival', city: 'Kortrijk' },
  { date: '2026-08-09', act: 'Warrior Soul', slug: 'warrior-soul', venue: 'Alcatraz Open Air Festival', city: 'Kortrijk' },
  { date: '2026-08-29', act: "Joe Leupold's Soul Session", venue: 'Quattro Music Club', city: 'Wien' },
  { date: '2026-10-30', act: 'The Midnight Calls', slug: 'the-midnight-calls', venue: 'Reggies Shack', city: 'Chicago', note: 'w/ The Handcuffs, Cle Elum' },
  { date: '2026-11-13', act: 'DeLoreans', slug: 'deloreans', venue: 'Rock X', city: 'Wien' },
  { date: '2026-11-27', act: 'The Drags', slug: 'the-drags', venue: 'Café Carina', city: 'Wien' },
  { date: '2026-12-12', act: 'DeLoreans', slug: 'deloreans', venue: 'Rock & Leiwand X-Mas Markt', city: 'Wien' },
  { date: '2026-12-13', act: 'DeLoreans', slug: 'deloreans', venue: 'Rock & Leiwand X-Mas Markt', city: 'Wien' },
  { date: '2026-12-18', act: 'DeLoreans', slug: 'deloreans', venue: 'Rock & Leiwand X-Mas Markt', city: 'Wien' },
  { date: '2026-12-19', act: 'DeLoreans', slug: 'deloreans', venue: 'Rock & Leiwand X-Mas Markt', city: 'Wien' },
  { date: '2026-12-20', act: 'DeLoreans', slug: 'deloreans', venue: 'Rock & Leiwand X-Mas Markt', city: 'Wien' },
  { date: '2026-12-31', act: "Joe Leupold's New Year's Eve Bash", venue: 'Quattro Music Club', city: 'Wien' },
  { date: '2027-01-28', act: 'Kay Howl', venue: 'Louisiana Blues Pub', city: 'Wien' },
  { date: '2027-01-30', act: 'DeLoreans', slug: 'deloreans', venue: 'Rock X', city: 'Wien' },
  { date: '2027-03-09', act: 'The Drags', slug: 'the-drags', venue: 'Club Lucia', city: 'Wien', note: 'opening for Daisy Chain' },
  { date: '2027-03-25', act: 'The Drags', slug: 'the-drags', venue: 'G5 Club', city: 'Wien' },
];

/** Today as 'YYYY-MM-DD' in Vienna time, evaluated at build time. */
function todayISO(): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Vienna' }).format(new Date());
}

/** Shows from today onward, soonest first. */
export function upcomingShows(today: string = todayISO()): Show[] {
  return allShows.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date));
}

/** '2026-12-12' → '12.12.' in the current year, '30.01.27' otherwise. */
export function formatShowDate(iso: string, today: string = todayISO()): string {
  const [y, m, d] = iso.split('-');
  return y === today.slice(0, 4) ? `${d}.${m}.` : `${d}.${m}.${y.slice(2)}`;
}
