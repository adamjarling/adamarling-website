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
    years: '2011',
    artist: 'Hessler',
    title: { en: 'Bad Blood' },
    release: true,
    work: { en: 'Mixing, production', de: 'Mix, Produktion' },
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
    years: '2021',
    artist: 'Furbaby & the Tight Spaces',
    slug: 'furbaby-and-the-tight-spaces',
    title: { en: 'Furbaby & the Tight Spaces' },
    release: true,
    work: { en: 'Mixing, production', de: 'Mix, Produktion' },
  },
  {
    years: '2022–',
    artist: 'The Midnight Calls',
    slug: 'the-midnight-calls',
    title: { en: 'Guitars', de: 'Gitarren' },
    work: { en: 'Recording, engineering', de: 'Aufnahme, Tontechnik' },
  },
];

/**
 * Photo wall for the studio section. Same rules as band photos: drop a file in
 * `public/images/`, set `src`, and the dashed placeholder becomes the photo (B/W via CSS).
 * Layout (4 columns): the first photo is a big 2×2 tile, `span: 'wide'` = 2 columns.
 * The `alt` of an empty slot is the shot suggestion shown in the placeholder.
 */
export interface StudioPhoto {
  src?: string;
  alt: LocalText;
  caption?: LocalText;
  span?: 'wide';
}

export const studioPhotos: StudioPhoto[] = [
  {
    alt: { en: 'You behind the desk: console, monitors, the room you work in', de: 'Du am Pult: Konsole, Monitore, der Raum, in dem du arbeitest' },
    caption: { en: 'At the desk', de: 'Am Pult' },
  },
  {
    alt: { en: 'The Last Vegas tracking, 2010–2012 (Bad Decisions sessions)', de: 'The Last Vegas bei Aufnahmen, 2010–2012 (Bad-Decisions-Sessions)' },
    caption: { en: 'The Last Vegas, Bad Decisions', de: 'The Last Vegas, Bad Decisions' },
  },
  {
    alt: { en: 'Kory Clarke at the mic, Back on the Lash sessions, 2017', de: 'Kory Clarke am Mikro, Back-on-the-Lash-Sessions, 2017' },
    caption: { en: 'Warrior Soul, 2017', de: 'Warrior Soul, 2017' },
  },
  {
    alt: { en: 'Mic’d-up guitar amp: Midnight Calls guitar tracking', de: 'Mikrofonierter Gitarrenverstärker: Gitarrenaufnahmen für The Midnight Calls' },
    caption: { en: 'Guitar tracking', de: 'Gitarrenaufnahmen' },
  },
  {
    alt: { en: 'Session screenshot or track sheet from a mix', de: 'Session-Screenshot oder Spurenliste eines Mixes' },
    caption: { en: 'The session', de: 'Die Session' },
  },
  {
    alt: { en: 'Photograph. in the studio: Beg and Prove sessions', de: 'Photograph. im Studio: Beg-and-Prove-Sessions' },
    caption: { en: 'Photograph., Beg and Prove', de: 'Photograph., Beg and Prove' },
    span: 'wide',
  },
  {
    alt: { en: 'Warrior Soul, Rock ’n’ Roll Disease sessions, 2019: the band in the live room', de: 'Warrior Soul, Rock-’n’-Roll-Disease-Sessions, 2019: die Band im Aufnahmeraum' },
    caption: { en: 'Warrior Soul, 2019', de: 'Warrior Soul, 2019' },
    span: 'wide',
  },
];
