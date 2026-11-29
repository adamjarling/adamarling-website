/**
 * Im Studio — recordings Adam worked on behind the desk (producer, recording or mixing engineer).
 * Source of truth: band archive `reference/studio-credits.md`. Player credits live in bands.ts.
 *
 *  - slug ..... links the artist to its band page (only if that band has a page).
 *  - title .... release, or a scope like "Guitars" when no single release applies.
 *  - work ..... what Adam did, `{ en, de? }`.
 * Rows render in array order: keep it chronological.
 */
import type { LocalText } from './bands';

export interface StudioCredit {
  years: string;
  artist: string;
  slug?: string;
  title: LocalText;
  /** Render the title in italics (a release name rather than a description). */
  release?: boolean;
  work: LocalText;
}

export const studio: StudioCredit[] = [
  {
    years: '2010–',
    artist: 'The Last Vegas',
    slug: 'the-last-vegas',
    title: { en: 'Most recordings from 2010 on, incl. Bad Decisions', de: 'Die meisten Aufnahmen ab 2010, u. a. Bad Decisions' },
    work: { en: 'Engineering', de: 'Tontechnik' },
  },
  {
    years: '2014–2018',
    artist: 'Photograph.',
    slug: 'photograph',
    title: { en: 'Beg and Prove' },
    release: true,
    work: { en: 'Production', de: 'Produktion' },
  },
  {
    years: '2017',
    artist: 'Warrior Soul',
    slug: 'warrior-soul',
    title: { en: 'Back on the Lash' },
    release: true,
    work: { en: 'Recording, engineering', de: 'Aufnahme, Tontechnik' },
  },
  {
    years: '2019',
    artist: 'Warrior Soul',
    slug: 'warrior-soul',
    title: { en: "Rock 'n' Roll Disease" },
    release: true,
    work: { en: 'Recording, engineering', de: 'Aufnahme, Tontechnik' },
  },
  {
    years: '2022–',
    artist: 'The Midnight Calls',
    slug: 'the-midnight-calls',
    title: { en: 'Guitars', de: 'Gitarren' },
    work: { en: 'Recording, engineering', de: 'Aufnahme, Tontechnik' },
  },
];
