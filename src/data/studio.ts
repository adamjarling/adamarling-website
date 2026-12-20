/**
 * Im Studio — recordings Adam worked on behind the desk (producer, recording or mixing engineer).
 * Source of truth: band archive `reference/studio-credits.md`. Player credits live in bands.ts.
 *
 *  - slug ..... links the artist to its band page (only if that band has a page).
 *  - title .... release, or a scope like "Guitars" when no single release applies.
 *  - cover .... square sleeve art in `public/images/covers/`, shown in colour; blank tile without one.
 *  - work ..... what Adam did, `{ en, de? }`.
 * Rows render in array order: keep it chronological.
 */
import type { LocalText } from './bands';

export interface StudioCredit {
  years: string;
  artist: string;
  slug?: string;
  cover?: string;
  title: LocalText;
  /** Render the title in italics (a release name rather than a description). */
  release?: boolean;
  work: LocalText;
}

export const studio: StudioCredit[] = [
  {
    years: '2011',
    artist: 'The Last Vegas',
    slug: 'the-last-vegas',
    title: { en: 'Other Side EP' },
    cover: '/images/covers/other-side-ep.jpg',
    release: true,
    work: { en: 'Engineering', de: 'Tontechnik' },
  },
  {
    years: '2011',
    artist: 'Hessler',
    title: { en: 'Bad Blood' },
    cover: '/images/covers/bad-blood.jpg',
    release: true,
    work: { en: 'Mixing, production', de: 'Mix, Produktion' },
  },
  {
    years: '2012',
    artist: 'The Last Vegas',
    slug: 'the-last-vegas',
    title: { en: 'Bad Decisions' },
    cover: '/images/covers/bad-decisions.jpg',
    release: true,
    work: { en: 'Engineering', de: 'Tontechnik' },
  },
  {
    years: '2014',
    artist: 'The Last Vegas',
    slug: 'the-last-vegas',
    title: { en: 'Sweet Salvation' },
    cover: '/images/covers/sweet-salvation.jpg',
    release: true,
    work: { en: 'Engineering', de: 'Tontechnik' },
  },
  {
    years: '2015',
    artist: 'Photograph.',
    slug: 'photograph',
    title: { en: 'Beg & Prove' },
    cover: '/images/covers/beg-and-prove.jpg',
    release: true,
    work: { en: 'Production', de: 'Produktion' },
  },
  {
    years: '2016',
    artist: 'The Last Vegas',
    slug: 'the-last-vegas',
    title: { en: 'Eat Me' },
    cover: '/images/covers/eat-me.jpg',
    release: true,
    work: { en: 'Engineering', de: 'Tontechnik' },
  },
  {
    years: '2017',
    artist: 'Warrior Soul',
    slug: 'warrior-soul',
    title: { en: 'Back on the Lash' },
    cover: '/images/covers/back-on-the-lash.jpg',
    release: true,
    work: { en: 'Recording, engineering', de: 'Aufnahme, Tontechnik' },
  },
  {
    years: '2019',
    artist: 'Warrior Soul',
    slug: 'warrior-soul',
    title: { en: "Rock 'n' Roll Disease" },
    cover: '/images/covers/rock-n-roll-disease.jpg',
    release: true,
    work: { en: 'Recording, engineering', de: 'Aufnahme, Tontechnik' },
  },
  {
    years: '2021',
    artist: 'Furbaby & the Tight Spaces',
    slug: 'furbaby-and-the-tight-spaces',
    title: { en: 'Furbaby & the Tight Spaces' },
    cover: '/images/covers/furbaby.jpg',
    release: true,
    work: { en: 'Mixing, production', de: 'Mix, Produktion' },
  },
  {
    years: '2026',
    artist: 'The Midnight Calls',
    slug: 'the-midnight-calls',
    title: { en: 'DOS' },
    cover: '/images/covers/dos.jpg',
    release: true,
    // Adam recorded his own guitar parts; the rest of the album was tracked by others.
    work: { en: 'Guitar recording, engineering', de: 'Gitarrenaufnahme, Tontechnik' },
  },
];

/**
 * Photo wall for the studio section. Same rules as band photos: drop a file in
 * `public/images/`, set `src`, and the dashed placeholder becomes the photo (B/W via CSS).
 * Layout (4 columns): the first photo is a tall portrait tile (1 column × 2 rows), `span: 'wide'` = 2 columns,
 * `'big'` = 2×2, `'banner'` = full width × 2 rows (closes the wall).
 * Changing spans can leave holes: check the wall still fills at desktop, tablet and phone widths.
 * The `alt` of an empty slot is the shot suggestion shown in the placeholder.
 */
export interface StudioPhoto {
  src?: string;
  alt: LocalText;
  caption?: LocalText;
  span?: 'wide' | 'big' | 'banner';
  /** CSS object-position, for when the centred crop cuts something off. */
  position?: string;
  /** Put the caption at the top, to keep a bottom-edge watermark readable. */
  captionTop?: boolean;
}

export const studioPhotos: StudioPhoto[] = [
  {
    src: '/images/studio-adam-groovemaster-2010.jpg',
    // Anchored right so the outstretched shoe isn't clipped.
    position: 'right center',
    alt: { en: 'Adam Arling with a black Les Paul, leaning back in a studio chair in front of the desk and racks, Groovemaster, 2010', de: 'Adam Arling mit schwarzer Les Paul, zurückgelehnt im Studiosessel vor Pult und Racks, Groovemaster, 2010' },
    caption: { en: 'At the desk', de: 'Am Pult' },
  },
  {
    src: '/images/studio-last-vegas-tracking-2010.jpg',
    position: 'center 40%',
    alt: { en: 'The Last Vegas tracking live in the Groovemaster live room, backlit, 2010', de: 'The Last Vegas bei Live-Aufnahmen im Aufnahmeraum von Groovemaster, im Gegenlicht, 2010' },
    caption: { en: 'The Last Vegas, Bad Decisions', de: 'The Last Vegas, Bad Decisions' },
    span: 'wide',
  },
  {
    src: '/images/studio-warrior-soul-kory-2023.jpg',
    // Anchored right so the photographer's watermark is never cropped off.
    position: 'right bottom',
    captionTop: true,
    alt: { en: 'Kory Clarke singing live with Warrior Soul, Crumlin, 2023. Photo: Hutchie224', de: 'Kory Clarke live am Mikro mit Warrior Soul, Crumlin, 2023. Foto: Hutchie224' },
    caption: { en: 'Warrior Soul, Back on the Lash sessions', de: 'Warrior Soul, Back-on-the-Lash-Sessions' },
  },
  {
    src: '/images/studio-bass-at-screen.jpg',
    alt: { en: 'Playing bass in front of the session screen, outboard racks behind', de: 'Bass vor dem Session-Bildschirm, dahinter die Racks mit Outboard' },
    caption: { en: 'Warrior Soul, 2019', de: 'Warrior Soul, 2019' },
    span: 'big',
  },
  {
    src: '/images/studio-chess-records-2008.jpg',
    alt: { en: 'The Last Vegas singing and clapping around the mics at Chess Records (now Blues Heaven), Chicago, 2008', de: 'The Last Vegas singen und klatschen an den Mikros bei Chess Records (heute Blues Heaven), Chicago, 2008' },
    caption: { en: 'Chess Records, 2008', de: 'Chess Records, 2008' },
  },
  {
    src: '/images/studio-guitar-cab-2008.jpg',
    position: 'center 35%',
    alt: { en: 'Marshall speaker cabinet miked up for guitar tracking, 2008', de: 'Mikrofonierte Marshall-Gitarrenbox bei Gitarrenaufnahmen, 2008' },
    caption: { en: 'Guitar tracking', de: 'Gitarrenaufnahmen' },
  },
  {
    src: '/images/studio-photograph-red-room.jpg',
    alt: { en: 'Adam Arling in a flannel shirt bent over a bass in the red room of the Logan Square studio, Photograph. sessions', de: 'Adam Arling im Flanellhemd über den Bass gebeugt im roten Raum des Studios in Logan Square, Photograph.-Sessions' },
    caption: { en: 'Photograph., Beg & Prove', de: 'Photograph., Beg & Prove' },
  },
  {
    // Frame from session video, 18 June 2013.
    src: '/images/studio-groovemaster-live-room-2013.jpg',
    span: 'banner',
    position: '60% 70%',
    alt: { en: 'The live room at Groovemaster Studios, Chicago: drums and amp stacks at the far end, a wall of lights on the right', de: 'Der Aufnahmeraum der Groovemaster Studios in Chicago: hinten Schlagzeug und Verstärkertürme, rechts eine Lichterwand' },
    caption: { en: 'The Last Vegas, Sweet Salvation', de: 'The Last Vegas, Sweet Salvation' },
  },
];
