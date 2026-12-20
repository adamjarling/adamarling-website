/**
 * Bands — one entry per window of the Plattenbau facade. Bands with a page render at
 * /bands/<slug> and /de/bands/<slug>; `page: false` bands appear on the homepage grid only.
 *
 * HOW TO EDIT
 *  - window ..... position on the facade / "Fenster" number. Defines grid order and prev/next.
 *  - active ..... true = lit (red) window: a band Adam still plays in.
 *  - page ....... false = window shows on the grid but has no page yet. Page-less bands may
 *                leave metaKey/blurbKey/links/photos empty.
 *  - note ....... your own words on playing with the band. Wrap ONE phrase in [[double
 *                brackets]] to give it the red highlight. Empty `en` = the band blurb is shown
 *                instead. `de` is optional; English is used on the German page otherwise.
 *  - role /
 *    status ..... `{ en, de? }`, same fallback rule as `note`. On the band page the role is
 *                split at the first comma: "Guitar, founding member" → big "Guitar" + small rest.
 *  - photos ..... drop files in `public/images/`, reference as `/images/<file>`. No `src` =
 *                dashed placeholder. First photo is the big 2×2 tile; `span: 'wide'` = 2 columns,
 *                `'tall'` = 2 rows, `'full'` = the whole row. For full-length shots that must keep
 *                the feet: `'big'` = 2×2, `'portrait'` = 2 columns × 3 rows (upright photos).
 *  - links ...... no `href` = greyed-out "to add" chip, so unfinished links are never broken.
 *  - metaKey /
 *    blurbKey ... dotted paths into src/i18n/ui.ts (shared with the German translations).
 *  - releases / milestones / lineup ... optional; their band-page sections hide when empty.
 */

export type Lang = 'en' | 'de';

/** Text with an optional German version; English is the fallback. */
export interface LocalText {
  en: string;
  de?: string;
}

export function local(text: LocalText | undefined, lang: Lang): string {
  if (!text) return '';
  return (lang === 'de' && text.de) || text.en;
}

export interface BandLink {
  label: string;
  /** Omit to render a placeholder chip you can fill in later. */
  href?: string;
}

export interface BandPhoto {
  /** Omit to render a dashed placeholder tile. */
  src?: string;
  alt: string;
  caption?: string;
  /** `wide` spans two grid columns; `tall` spans two rows and shows the whole image, for posters;
   *  `full` spans the whole row, for panoramas. */
  span?: 'wide' | 'tall' | 'full' | 'big' | 'portrait';
  /** For a `tall` photo (not a poster): crop it to fill the tile, with no bars. */
  fill?: boolean;
  /** CSS object-position, for when the centred crop cuts something off. */
  position?: string;
}

export interface BandRelease {
  year: string;
  title: string;
  type: 'LP' | 'EP' | 'Single';
  label?: string;
  /** Square sleeve art, shown in colour in the discography. */
  cover?: string;
  /** Where to listen; links the title and the cover. */
  href?: string;
}

export interface Band {
  slug: string;
  name: string;
  /** Facade position / Fenster number. Defines grid order and prev/next. */
  window: number;
  /** Shown as-is, e.g. '2003–2017 · 2024'. */
  years: string;
  role: LocalText;
  city: string;
  /** Lit window: Adam still plays in this band. */
  active: boolean;
  /** Fact-strip status for inactive bands, e.g. 'Pause'. Active bands show "Aktiv". */
  status?: LocalText;
  /** Small line under the status, e.g. 'Since 2018. Never dissolved.' */
  statusNote?: LocalText;
  /** Defaults to the first photo with a src. */
  heroPhoto?: string;
  /** Desktop object-position for the hero banner; tablet/phone keep their own crop. */
  heroPosition?: string;
  releases?: BandRelease[];
  milestones?: { year: string; text: LocalText }[];
  lineup?: { name: string; role: string }[];
  /** false = on the grid, but no page yet. */
  page?: boolean;
  /** Dotted key into ui.ts for the short meta line (era / genre). Empty for page-less bands. */
  metaKey: string;
  /** Dotted key into ui.ts for the factual description. Empty for page-less bands. */
  blurbKey: string;
  /** Your own words. Empty string falls back to the blurb. */
  note: LocalText;
  links: BandLink[];
  photos: BandPhoto[];
}

const allBands: Band[] = [
  {
    slug: 'the-drags',
    name: 'THE DRAGS',
    window: 13, years: '2025–', role: { en: 'Bass' }, city: 'Wien', active: true,
    heroPhoto: '/images/drags-band-portrait.jpg',
    heroPosition: '50% 44%',
    metaKey: 'drags.genre',
    blurbKey: 'drags.description',
    note: {
      en: "A new project with some friends I met in Vienna. Sounds something like The Velvet Underground — mellow, moody, soulful vocals. Writing material now, which could be some of the coolest stuff I've been part of in a long time. Aiming to release some tracks at the end of 2026.",
    },
    links: [
      { label: 'Website', href: 'https://thedragsband.com' },
      { label: 'Spotify' },
      { label: 'Instagram', href: 'https://www.instagram.com/wearethedrags' },
    ],
    photos: [
      { src: '/images/drags-band-portrait.jpg', alt: 'The Drags, band portrait: four members in an office with a big chrome fan and posters on the wall', span: 'portrait' },
      { src: '/images/drags-backstage-setlist.jpg', alt: 'The Drags backstage with the night’s setlist' },
      { src: '/images/drags-lill-onstage.png', alt: 'The Drags vocalist on stage' },
      { src: '/images/drags-mobile-hero-bg6.jpeg', alt: 'The Drags' },
      { src: '/images/drags-live-guitarist.jpg', alt: 'The Drags guitarist on stage' },
      { src: '/images/drags-live-carina.jpg', alt: 'The Drags performing live at Café Carina, Vienna', span: 'wide' },
      { src: '/images/drags-carina-flyer-art.jpg', alt: 'Hand-painted gig poster art for The Drags at Café Carina, Vienna', caption: 'Poster art in progress' },
      { src: '/images/drags-carina-promo-graphic.jpg', alt: 'Instagram promo graphic for The Drags at Café Carina, Vienna', caption: 'Show promo graphic' },
      { src: '/images/drags-mobile-hero-bg4.png', alt: 'The Drags' },
      { src: '/images/drags-helmut-square.png', alt: 'The Drags' },
      { src: '/images/drags-carina-trio.jpg', alt: 'The Drags on stage at Café Carina, Vienna: singer in the middle, guitar on the left and bass on the right. Photo: Peter Kogoj', caption: 'Café Carina, Vienna, April 2026 · Photo: Peter Kogoj', span: 'wide', position: 'center 40%' },
      { src: '/images/drags-radio-orange.jpg', alt: 'Adam standing with a beer in hand, talking, in the lounge at Radio Orange 94.0 FM in Vienna', caption: 'Radio Orange 94.0 FM, Vienna, November 2026', position: '30% 18%' },
    ],
  },
  {
    slug: 'deloreans',
    name: 'DELOREANS',
    window: 14, years: '2026–', role: { en: 'Guitar', de: 'Gitarre' }, city: 'Wien', active: true,
    metaKey: 'deloreans.genre',
    blurbKey: 'deloreans.description',
    note: {
      en: 'I met BZ at Vienna\'s coolest session, DonnerJam, and this dude just roared vocally and could play the hell out of the drums. A total performer, we started this project to fill a date at Café Carina, and now the "joke" has extended into playing clubs, pubs, wineries and more across Austria and Hungary, with lots of regional dates coming up. A guilty pleasure, but fun to jam with my man BZ!',
    },
    links: [
      { label: 'Website', href: 'https://deloreans.at' },
      { label: 'Facebook', href: 'https://www.facebook.com/deloreansrock' },
      { label: 'Instagram', href: 'https://www.instagram.com/deloreansvienna/' },
    ],
    photos: [
      { src: '/images/deloreans-graffiti.jpg', alt: 'DeLoreans', span: 'portrait' },
      { src: '/images/deloreans-live-stage.jpg', alt: 'DeLoreans performing live', span: 'wide' },
      { src: '/images/deloreans-lake-portrait.jpg', alt: 'DeLoreans members by the lake at sunset' },
      { src: '/images/deloreans-acoustic-solo.jpg', alt: 'DeLoreans acoustic performance' },
      { src: '/images/deloreans-carina-acoustic.jpg', alt: 'DeLoreans acoustic set at Café Carina, Vienna' },
      { src: '/images/deloreans-zoltan-adam-bar.jpg', alt: 'Zoltan and Adam at the bar, Café Carina' },
    ],
  },
  {
    slug: 'the-midnight-calls',
    name: 'THE MIDNIGHT CALLS',
    window: 11, years: '2022–', role: { en: 'Guitar', de: 'Gitarre' }, city: 'Chicago', active: true,
    releases: [
      { year: '2025', title: 'The Midnight Calls', type: 'LP', label: 'One pressing, 300 copies' },
      { year: '2026', title: 'DOS', type: 'LP', label: 'Midnight Calls Records', cover: '/images/covers/dos.jpg', href: 'https://open.spotify.com/album/3ssrrocvbQlXK2bYDn9Rs3' },
    ],
    metaKey: 'midnight.genre',
    blurbKey: 'midnight.description',
    note: {
      en: "The blues rock project I was in before moving to Vienna. My Chicago buddies, phenomenal musicians, and Taran de Pablos' killer songwriting. This band is so good and pro. They actively still jam regularly in Chicago and I join in sporadically, and then we've been doing one Europe tour a year. I think DOS is one of the best rock albums of 2026, and everyone should listen to it. Chicago rocks.",
    },
    links: [
      { label: 'Website', href: 'https://themidnightcalls.com/' },
      { label: 'Facebook', href: 'https://www.facebook.com/themidnightcallsofficial' },
      { label: 'Spotify', href: 'https://open.spotify.com/artist/6rcObgTuaf4s9uaOEK68D9' },
      { label: 'Bandcamp', href: 'https://themidnightcalls.bandcamp.com/' },
    ],
    photos: [
      { src: '/images/midnight-calls-coast.jpg', alt: 'The Midnight Calls on a beach during the 2026 Spain and Portugal tour', caption: 'On tour, 2026', position: 'center 55%' },
      { src: '/images/midnight-calls-banner.jpg', alt: 'The Midnight Calls performing live', span: 'big' },
      { src: '/images/midnight-calls-live-vocals.jpg', alt: 'Adam Arling on vocals with The Midnight Calls' },
      { src: '/images/midnight-calls-crowd.jpg', alt: 'The Midnight Calls with fans at Café Central, Madrid' },
      { src: '/images/midnight-calls-portugal-poster.jpg', alt: 'Poster for The Midnight Calls show on June 6 hanging on a fence in Portugal', caption: 'Portugal, 2026', span: 'tall', fill: true },
      { src: '/images/midnight-calls-band-2026.jpg', alt: 'The Midnight Calls band portrait, 2026', span: 'tall' },
      { src: '/images/midnight-calls-spain-2025-poster.jpg', alt: 'The Midnight Calls Spain Tour 2025 poster', caption: 'Spain Tour 2025', span: 'tall' },
      { src: '/images/midnight-calls-fiambrera.jpg', alt: 'The Midnight Calls with friends outside La Fiambrera on the 2026 tour', caption: 'La Fiambrera, 2026', position: 'center 100%' },
      { src: '/images/midnight-calls-live-leanback.jpg', alt: 'The Midnight Calls guitarist on stage in Spain' },
      { src: '/images/midnight-calls-poster-art.jpg', alt: 'Poster art for The Midnight Calls' },
      { src: '/images/midnight-calls-crowd-view.jpg', alt: 'The Midnight Calls playing to the crowd in Madrid' },
      { src: '/images/midnight-calls-crowd-selfie.jpg', alt: 'The Midnight Calls with the crowd after a show', span: 'wide', position: 'center 80%' },
    ],
  },
  {
    slug: 'warrior-soul',
    name: 'WARRIOR SOUL',
    window: 6, years: '2017–', role: { en: 'Guitar', de: 'Gitarre' }, city: 'New York', active: true,
    releases: [
      { year: '2017', title: 'Back on the Lash', type: 'LP', label: 'Cargo Records', href: 'https://open.spotify.com/album/0MKMsFYrCND1OfKX0MkyS3' },
      { year: '2019', title: "Rock 'n' Roll Disease", type: 'LP', label: 'Cargo / Livewire', href: 'https://open.spotify.com/album/6wRaW89ofd7F9gElFQqvC1' },
      { year: '2022', title: 'Out on Bail', type: 'LP', label: "Opening track “We're Alive”, my song", href: 'https://open.spotify.com/album/7rC4HYexqQihDlfoIj1jpf' },
    ],
    metaKey: 'warriorSoul.genre',
    blurbKey: 'warriorSoul.description',
    note: {
      en: "I've known Kory Clarke for probably 12-13 years now, and he's one of the best rock front persons ever — his power, delivery and command of the stage to this day leaves others in the dust. He's a force of nature, and the guys in the current line-up are so cool and some of my best touring buddies now. Everyone's from a different country in Europe, so when Kory invites me to play it's always a raging good time.",
    },
    links: [
      { label: 'Wikipedia', href: 'https://en.wikipedia.org/wiki/Warrior_Soul' },
      { label: 'Website' },
      { label: 'Facebook', href: 'https://www.facebook.com/warriorsoulofficial' },
    ],
    photos: [
      { src: '/images/warrior-soul-singer-guitar.jpg', alt: 'Warrior Soul performing live', span: 'wide' },
      { src: '/images/warrior-soul-telecaster.jpg', alt: 'Adam Arling on guitar with Warrior Soul' },
      { src: '/images/warrior-soul-blue.jpg', alt: 'Adam Arling live with Warrior Soul' },
      { src: '/images/warrior-soul-headbang.jpg', alt: 'Adam Arling on stage with Warrior Soul' },
      { src: '/images/warrior-soul-live.jpg', alt: 'Warrior Soul live' },
      { src: '/images/warrior-soul-festival.jpg', alt: 'Warrior Soul with the festival crowd', span: 'wide', position: 'center bottom' },
      { src: '/images/warrior-soul-spain-2025.jpg', alt: 'Warrior Soul backstage in Spain, 2025', span: 'tall', fill: true },
      { src: '/images/warrior-soul-marshall.jpg', alt: 'Adam Arling on guitar with Warrior Soul in front of a Marshall stack' },
      { src: '/images/warrior-soul-live-collision.jpg', alt: 'Warrior Soul vocalist and guitarist on stage together', span: 'wide' },
      { src: '/images/warrior-soul-red.jpg', alt: 'Warrior Soul live under red stage lights' },
    ],
  },
  {
    slug: 'the-last-vegas',
    name: 'THE LAST VEGAS',
    window: 1, years: '2003–', role: { en: 'Guitar, founding member', de: 'Gitarre, Gründungsmitglied' }, city: 'Chicago', active: true,
    statusNote: { en: 'Never dissolved.', de: 'Nie aufgelöst.' },
    heroPhoto: '/images/last-vegas-live-banner.jpg',
    releases: [
      { year: '2004', title: "Lick 'Em and Leave 'Em", type: 'LP', label: 'Get Hip Recordings', href: 'https://open.spotify.com/album/03OWh8xwb0atcY4GXkRjxa' },
      { year: '2006', title: 'Seal the Deal', type: 'LP', label: 'Get Hip Recordings', href: 'https://open.spotify.com/album/31MQ0IOQsIvypH6i7y5CCS' },
      { year: '2007', title: 'High Class Trash', type: 'EP', label: 'Self-released' },
      { year: '2008', title: 'The Last Vegas', type: 'LP', label: 'Self-released', href: 'https://open.spotify.com/album/1UIs4KmQEcLHdcKNvQwejM' },
      { year: '2009', title: 'Whatever Gets You Off', type: 'LP', label: 'Eleven Seven Music · prod. Nikki Sixx', href: 'https://open.spotify.com/album/6GTlhDIRRMsDOoAp7szHeE' },
      { year: '2011', title: 'Other Side', type: 'EP', label: 'Prod. Johnny K' },
      { year: '2012', title: 'Bad Decisions', type: 'LP', label: 'FrostByte / AFM · prod. Johnny K', href: 'https://open.spotify.com/album/1MXzQPfOGbsgypVFQwjZTz' },
      { year: '2014', title: 'Sweet Salvation', type: 'LP', label: 'The ILS Group · prod. Roy Z' },
      { year: '2016', title: 'Bloodthirsty', type: 'Single', href: 'https://open.spotify.com/album/0rJps56F83Y05Z18ROQH94' },
      { year: '2016', title: 'Eat Me', type: 'LP', label: 'AFM Records', href: 'https://open.spotify.com/album/2bJQCfd3rn6bdW6pxr0Jbe' },
    ],
    milestones: [
      { year: '2003', text: { en: 'Signed to Get Hip Recordings. The band becomes a Chicago band.' } },
      { year: '2009', text: { en: 'Opening for Mötley Crüe on their US tour.' } },
      { year: '2012', text: { en: "Supporting Guns N' Roses." } },
      { year: '2016', text: { en: 'Last full tour: five weeks in Europe, November–December.' } },
      { year: '2024', text: { en: 'Last official show: Summerfest, Milwaukee, just before I moved to Vienna.' } },
    ],
    lineup: [
      { name: 'Chad Cherry', role: 'vocals' },
      { name: 'Adam Arling', role: 'guitar' },
      { name: 'Johnny Wator', role: 'guitar' },
      { name: 'Bryan Wilkinson', role: 'guitar' },
      { name: 'Danny Smash', role: 'bass' },
      { name: 'Nate Arling', role: 'drums' },
    ],
    metaKey: 'legacy.lastVegas.era',
    blurbKey: 'legacy.lastVegas.description',
    note: {
      en: 'My main band which defined most of my rock career. Started in college with my brother and some friends, it evolved into an underground punk/glam/garage touring machine which went and played everywhere. Eventually doing a record with Nikki Sixx and touring with Mötley Crüe, we lived in a van across North America and Europe for about 12 hard fought years. Unforgettable memories, [[brothers]], and shaped everything about how I look at life as an old dude now :)',
    },
    links: [
      { label: 'Wikipedia', href: 'https://en.wikipedia.org/wiki/The_Last_Vegas' },
      { label: 'Website', href: 'https://www.thelastvegas.com/' },
      { label: 'Facebook', href: 'https://www.facebook.com/thelastvegas/' },
      { label: 'Spotify', href: 'https://open.spotify.com/artist/7fXDfYeQzpPak5bAizQApC' },
    ],
    photos: [
      { src: '/images/last-vegas-promo-hills-2016.jpg', alt: 'The Last Vegas promotional photo in the Hollywood Hills, 2016', caption: 'Hollywood Hills, 2016' },
      { src: '/images/last-vegas-arena.jpg', alt: 'The Last Vegas backstage at the arena' },
      { src: '/images/last-vegas-acdc-sign.jpg', alt: 'Dressing room sign: AC/DC and The Last Vegas' },
      { src: '/images/backstage-uk.jpg', alt: 'The Last Vegas backstage in the UK', caption: 'Backstage, UK' },
      { src: '/images/last-vegas-backstage-toast.jpg', alt: 'The Last Vegas backstage with drinks raised' },
      { src: '/images/last-vegas-live-bw.jpg', alt: 'The Last Vegas on stage', span: 'wide' },
      { src: '/images/last-vegas-live-early.jpg', alt: 'The Last Vegas performing live', span: 'wide' },
      { src: '/images/last-vegas.jpg', alt: 'The Last Vegas', span: 'big' },
      { src: '/images/last-vegas-live-banner.jpg', alt: 'The Last Vegas performing live', span: 'wide' },
    ],
  },
  {
    slug: 'urge-overkill',
    name: 'URGE OVERKILL',
    window: 4, years: '2012–2018', role: { en: 'Bass' }, city: 'Chicago', active: false,
    metaKey: 'legacy.urgeOverkill.era',
    blurbKey: 'legacy.urgeOverkill.description',
    note: {
      en: "I grew up listening to UO as a teenager, and fast forward into Chicago with The Last Vegas, they picked up my brother on drums and put TLV on tour with them. A few years later Ed asked me to play bass, and it was just like... you couldn't make this stuff up. True rockstars, I had the honor of jamming with UO from 2014 starting in Australia, all the way up to their last live performance in ~2020 or so. Chicago legends.",
    },
    links: [
      { label: 'Wikipedia', href: 'https://en.wikipedia.org/wiki/Urge_Overkill' },
      { label: 'Website', href: 'https://urgeoverkill.com' },
      { label: 'Instagram', href: 'https://www.instagram.com/urgeoverkill/' },
      { label: 'Spotify', href: 'https://open.spotify.com/artist/5LEUigTSXpwrtERRcSW1N4' },
    ],
    photos: [
      { src: '/images/urge-overkill.jpg', alt: 'Urge Overkill', span: 'wide' },
      { src: '/images/urge-overkill-bigscreen.jpg', alt: 'Adam Arling performing with Urge Overkill, shown on the venue jumbotron' },
      { alt: 'Urge Overkill backstage' },
    ],
  },
  {
    slug: 'the-cynics',
    name: 'THE CYNICS',
    window: 2, years: '2006–2008', role: { en: 'Bass, fill-in', de: 'Bass, Aushilfe' }, city: 'Pittsburgh', active: false,
    heroPhoto: '/images/cynics-live-crowd.jpg',
    metaKey: 'legacy.cynics.era',
    blurbKey: 'legacy.cynics.description',
    note: {
      en: "The Cynics came into my life when garage rock did, when living in Normal, IL. Somehow I went from hard rock, to blues, then found 60s style garage rock via the coolest record store ever, Mother Murphy's. I had all the Cynics albums, and The Last Vegas hopped on a bill with them in Champaign, IL. They asked my brother Nathan to play drums with them soon after, and then asked me to fill in on bass for a few years after that. Same playbook as UO, ha, but Cynics were first! Michael and Gregg are true legends, coolest guys ever. The Last Vegas put out our first two albums on Get Hip Records (run by Gregg). They were our rock'n'roll parents for a while, between 2004 and 2008.",
    },
    links: [
      { label: 'Wikipedia', href: 'https://en.wikipedia.org/wiki/The_Cynics' },
      { label: 'Website', href: 'https://thecynics.net/' },
      { label: 'Spotify' },
      { label: 'Bandcamp' },
    ],
    photos: [
      { src: '/images/cynics-live-crowd.jpg', alt: 'The Cynics performing live, with fans reaching toward the stage', span: 'wide' },
      { src: '/images/cynics-poster-spain-tour.jpg', alt: 'Gig poster for The Cynics 2006 Spain tour dates', caption: '2006 Spain tour poster' },
      { src: '/images/cynics-poster-madrid.jpg', alt: 'Gig poster for The Cynics in Madrid', caption: 'Madrid show poster' },
    ],
  },
  {
    slug: 'robin-taylor-zander',
    name: 'ROBIN TAYLOR ZANDER',
    window: 12, years: '2024', role: { en: 'Bass' }, city: 'Illinois', active: false,
    metaKey: 'legacy.rtz.era',
    blurbKey: 'legacy.rtz.description',
    note: { en: '' },
    links: [],
    photos: [
      { src: '/images/rtz-band-sunglasses.jpg', alt: 'Robin Taylor Zander and band, in sunglasses, posing together backstage', span: 'portrait' },
      { src: '/images/rtz-live-crowd-behind.jpg', alt: 'Robin Taylor Zander’s band on a big outdoor stage, seen from behind in front of a packed lawn', span: 'wide' },
      { src: '/images/rtz-live-wide-stage.jpg', alt: 'Robin Taylor Zander’s band on a large outdoor stage at dusk, seen from stage level', span: 'wide', position: 'center 70%' },
      { src: '/images/rtz-live-smoky-lawn.jpg', alt: 'Robin Taylor Zander’s band on stage at dusk, looking out over a huge crowd', span: 'wide' },
    ],
  },
  {
    slug: 'the-early-sound',
    name: 'THE EARLY SOUND',
    window: 3, years: '~2013–2016', role: { en: 'Bass' }, city: 'Chicago', active: false,
    metaKey: 'legacy.earlySound.era',
    blurbKey: 'legacy.earlySound.description',
    note: { en: '' },
    links: [],
    heroPhoto: '/images/early-sound-band-street.jpg',
    photos: [
      { src: '/images/early-sound-live.jpg', alt: 'The Early Sound live: singer at the microphone and guitarist in amber stage light' },
      { src: '/images/early-sound-double-door-stage.jpg', alt: 'The Early Sound on stage at the Double Door under blue and purple lights, with saxophone and keyboards', caption: 'Double Door, 2014', span: 'wide', position: 'center 60%' },
      { src: '/images/early-sound-band-street.jpg', alt: 'The Early Sound standing in a Chicago street at night', span: 'big', position: 'center 60%' },
      { src: '/images/early-sound-metro-marquee.jpg', alt: 'The Metro marquee in Chicago listing J. Roddy Walston and the Business and Early Sound', caption: 'Metro, 2014', span: 'tall' },
      { src: '/images/early-sound-double-door-poster.jpg', alt: 'Early Sound poster for the Double Door, Wednesday, October 15, 2014', caption: 'Double Door, 2014', span: 'tall' },
      { src: '/images/early-sound-metro-soundcheck.jpg', alt: 'Soundcheck on the Metro stage, seen from across the room', caption: 'Metro soundcheck', span: 'wide', position: 'center 45%' },
      { src: '/images/early-sound-green-room.jpg', alt: 'The band on a couch in a poster-covered dressing room' },
      { src: '/images/early-sound-metro-backstage.jpg', alt: 'Band members with instruments in a backstage hallway at the Metro', caption: 'Backstage' },
      { src: '/images/early-sound-metro-keys.jpg', alt: 'On stage at the Metro, seen from behind the keyboards', caption: 'Metro', span: 'wide', position: 'center 55%' },
      { src: '/images/early-sound-sign.jpg', alt: 'A hand-written cardboard sign reading Early Sound' },
      { src: '/images/early-sound-metro-stage.jpg', alt: 'The Early Sound playing the Metro, seen from the side of the stage', position: 'center 70%' },
      { src: '/images/early-sound-ghetto-panorama.jpg', alt: 'Panorama of the live room and control area at Ghetto Recorders, Detroit', caption: 'Ghetto Recorders, Detroit, with Jim Diamond', span: 'full' },
      { src: '/images/early-sound-ghetto-tracking.jpg', alt: 'Tracking live at Ghetto Recorders', caption: 'Tracking', span: 'wide', position: 'center 45%' },
      { src: '/images/early-sound-ghetto-tape.jpg', alt: 'Tape machine with reels in front of the console at Ghetto Recorders', caption: 'Tape' },
      { src: '/images/early-sound-ghetto-keys.jpg', alt: 'Electric pianos and drums set up in the Ghetto Recorders live room' },
      { src: '/images/early-sound-ghetto-control-room.jpg', alt: 'At the console in the Ghetto Recorders control room', caption: 'Control room', span: 'wide', position: 'center 55%' },
      { src: '/images/early-sound-ghetto-slide.jpg', alt: 'A hand with a guitar slide on the fretboard' },
      { src: '/images/early-sound-ghetto-couch.jpg', alt: 'Band members on the studio couch, one flashing a peace sign', position: 'center 35%' },
    ],
  },
  {
    slug: 'photograph',
    name: 'PHOTOGRAPH.',
    window: 5, years: '2014–2018', role: { en: 'Bass' }, city: 'Chicago', active: false,
    releases: [
      { year: '2015', title: 'Beg & Prove', type: 'EP', label: 'Produced by me', cover: '/images/covers/beg-and-prove.jpg', href: 'https://open.spotify.com/album/2TobBv16aNubsvZIkouIyi' },
    ],
    metaKey: 'legacy.photograph.era',
    blurbKey: 'legacy.photograph.description',
    note: { en: '' },
    links: [{ label: 'Spotify', href: 'https://open.spotify.com/album/2TobBv16aNubsvZIkouIyi' }],
    heroPhoto: '/images/photograph-stage.jpg',
    photos: [
      { src: '/images/photograph-double-door-live.jpg', alt: 'Photograph. playing live under purple stage lights at the Double Door', caption: 'Double Door' },
      { src: '/images/photograph-stage.jpg', alt: 'Photograph. on stage in blue light, drummer between two band members', span: 'wide', position: 'center top' },
      { src: '/images/photograph-marquee.jpg', alt: 'The Double Door marquee in Chicago listing Photograph', caption: 'Double Door marquee', span: 'wide', position: 'center 62%' },
      { src: '/images/photograph-flyer-cobra-lounge.jpg', alt: 'Poster for Miles Nielsen and Photograph at Cobra Lounge, November 20', caption: 'Cobra Lounge, 2015', span: 'tall' },
      { src: '/images/photograph-flyer-live-wire.jpg', alt: 'Poster for Photograph at Live Wire Lounge, January 15, 2016', caption: 'Live Wire, 2016', span: 'tall' },
      { src: '/images/photograph-stage-violet.jpg', alt: 'Photograph. playing live in a haze of violet light', span: 'wide' },
      { src: '/images/photograph-adam.jpg', alt: 'Adam Arling in a leather jacket holding a bottle, black and white', position: 'center 20%' },
      { src: '/images/photograph-statue.jpg', alt: 'Two members of Photograph. standing beside a statue', span: 'tall', fill: true },
      { src: '/images/photograph-cover-photo.jpg', alt: 'Shoes at the edge of dark water with lily pads, the photo behind the Beg & Prove cover', caption: 'The cover photo', span: 'wide', position: 'center 70%' },
      { src: '/images/studio-photograph-red-room.jpg', alt: 'Adam Arling bent over a bass in the red room of the Logan Square studio', caption: 'Logan Square studio' },
      { src: '/images/photograph-cd.jpg', alt: 'Hands holding up the Beg & Prove CD', caption: 'Beg & Prove' },
      { src: '/images/photograph-digipak.jpg', alt: 'The Beg & Prove digipak held open, showing the liner notes and disc', caption: 'The digipak', span: 'wide' },
      { src: '/images/photograph-guitar-on-floor.jpg', alt: 'A worn guitar lying on the floor among cables and gear' },
      { src: '/images/photograph-singer.jpg', alt: 'A singer at the microphone, lit against black', span: 'wide' },
    ],
  },
  {
    slug: 'abbarama',
    name: 'ABBARAMA',
    window: 7, years: '2017–2020', role: { en: 'Guitar', de: 'Gitarre' }, city: 'US', active: false,
    metaKey: 'legacy.abbarama.era',
    blurbKey: 'legacy.abbarama.description',
    note: { en: '' },
    // abbarama.com answered 403 to a link check on 2026-11-29; add the href once confirmed live.
    links: [{ label: 'Website' }],
    heroPhoto: '/images/abbarama-white-beams.jpg',
    // Only photos from the first show with the band (Cleveland, 11 May 2019) onwards. Photos by Emil G Borys Jr
    // (_EGB… files) come from one October 2019 show.
    photos: [
      { src: '/images/abbarama-stage-spotlights.jpg', alt: 'Abbarama on stage under a fan of white spotlights, two singers and a guitarist in star-print trousers. Photo: Emil G Borys Jr', position: '62% center' },
      { src: '/images/abbarama-guitar-portrait.jpg', alt: 'Guitarist in a red velvet jacket and star-print trousers at the microphone, full length on a dark stage. Photo: Emil G Borys Jr', span: 'tall', fill: true },
      { src: '/images/abbarama-singer-lights.jpg', alt: 'Singer in a sequined jumpsuit seen from behind, with strings of coloured lights above the stage', span: 'tall', fill: true, position: 'center 60%' },
      { src: '/images/abbarama-bourbon-trio.jpg', alt: 'Two singers and a guitarist in a red velvet jacket on the small stage of the Bourbon Room', caption: 'The Bourbon Room, Hollywood, March 2020', span: 'wide', position: 'center 40%' },
      { src: '/images/abbarama-teal-trio.jpg', alt: 'Two singers and a guitarist sharing the stage against a swirling teal backdrop. Photo: Emil G Borys Jr', span: 'wide', position: 'center 45%' },
      { src: '/images/abbarama-guitar-monitor.jpg', alt: 'Guitarist with one foot on a stage monitor, lit orange and blue. Photo: Emil G Borys Jr', span: 'wide', position: 'center 45%' },
      { src: '/images/abbarama-festival-stage.jpg', alt: 'Fans crowding the stage during an outdoor festival set', caption: 'Rockin\u2019 the Park, Rosemont, June 2019', span: 'wide', position: 'center 55%' },
      { src: '/images/abbarama-white-beams.jpg', alt: 'The full band on a wide stage under vertical white beams of light, the band logo on the screen behind. Photo: Emil G Borys Jr', span: 'wide', position: 'center 55%' },
      { src: '/images/abbarama-bourbon-guitar.jpg', alt: 'Guitarist in a red velvet jacket and star-print trousers at the Bourbon Room', span: 'wide', position: '68% 30%' },
      { src: '/images/abbarama-sydney.jpg', alt: 'The band in Abbarama jackets climbing the steps of the Sydney Opera House', caption: 'Sydney Opera House', span: 'wide' },
      { src: '/images/abbarama-acoustic-trio.jpg', alt: 'An acoustic set on stools, two guitarists and a singer in blue light. Photo: Emil G Borys Jr', span: 'wide', position: 'center 45%' },
      { src: '/images/abbarama-checkerboard.jpg', alt: 'Two singers in a checkerboard jumpsuit and sequins under blue stage light', span: 'wide', position: 'center 40%' },
      { src: '/images/abbarama-acoustic-purple.jpg', alt: 'A singer and an acoustic guitarist on stage in purple light. Photo: Emil G Borys Jr', span: 'wide', position: 'center 40%' },
    ],
  },
  {
    slug: 'black-angus',
    name: 'BLACK ANGUS',
    window: 8, years: 'until 2024', role: { en: 'Bass' }, city: 'Chicago', active: false,
    lineup: [
      { name: 'Taran de Pablos', role: 'vocals' },
      { name: 'R.B. Green', role: 'guitar' },
      { name: 'Tony McQuaid', role: 'guitar' },
      { name: 'Adam Arling', role: 'bass' },
      { name: 'Dave Horniak', role: 'drums' },
    ],
    metaKey: 'legacy.blackAngus.era',
    blurbKey: 'legacy.blackAngus.description',
    note: { en: '' },
    links: [{ label: 'Website', href: 'https://www.blackangusrock.com/' }],
    photos: [],
  },
  {
    slug: 'keith-scott',
    name: 'KEITH SCOTT & THE ELECTRIC BLUES JUNKIES',
    window: 9, years: '~2011–', role: { en: 'Bass, session', de: 'Bass, Session' }, city: 'Chicago', active: true,
    releases: [
      { year: '2018', title: 'Better World Out There', type: 'LP', cover: '/images/covers/better-world-out-there.jpg', href: 'https://open.spotify.com/album/7pgh3IVPkOXWlrOcbr4IoY' },
      { year: '2023', title: 'One Nation Under the Blues', type: 'LP', cover: '/images/covers/one-nation-under-the-blues.jpg', href: 'https://open.spotify.com/album/6QVFKYDH5C32RoAd4AQ8E2' },
      { year: '2025', title: 'Back to State Street', type: 'LP', cover: '/images/covers/back-to-state-street.jpg', href: 'https://open.spotify.com/album/5thBaF0Bmmr93GADooXjgj' },
    ],
    metaKey: 'legacy.keithScott.era',
    blurbKey: 'legacy.keithScott.description',
    note: { en: '' },
    links: [{ label: 'Website', href: 'https://www.keithscottblues.com/' }],
    heroPhoto: '/images/keith-scott-reggies-bw.jpg',
    photos: [
      { src: '/images/keith-scott-reggies-jam.jpg', alt: 'An acoustic jam on the sidewalk outside Reggie\u2019s in Chicago, bass, guitars and a guest in a yellow scarf', caption: 'Reggie\u2019s sidewalk, Chicago, May 2021', position: '40% center' },
      { src: '/images/keith-scott-river-walk.jpg', alt: 'The band lined up along the Chicago River railing with the downtown towers behind', span: 'tall', fill: true, position: 'center 60%' },
      { src: '/images/keith-scott-reggies-bw-tall.jpg', alt: 'Black and white view of the sidewalk jam, guitars and bass, with an umbrella and brick wall behind', span: 'tall', fill: true },
      { src: '/images/keith-scott-reggies-bw.jpg', alt: 'Black and white: four players seated on the sidewalk outside Reggie\u2019s, bass on the left', span: 'wide', position: 'center 22%' },
      { src: '/images/keith-scott-lakefront-stage.jpg', alt: 'On a wooden lakefront stage, Keith Scott singing with a red guitar, a guitarist beside him and the bass player on the right', caption: 'Lakefront, August 2023', span: 'wide', position: 'center 0%' },
      { src: '/images/keith-scott-lockers.jpg', alt: 'Keith Scott in a black cap with three of the band in front of blue lockers', span: 'wide', position: 'center 20%' },
      { src: '/images/keith-scott-reggies-group.jpg', alt: 'Black and white group photo of the band and friends standing together on the sidewalk at Reggie\u2019s', caption: 'Reggie\u2019s, 2020', span: 'wide', position: 'center 45%' },
      { src: '/images/keith-scott-session-bass.jpg', alt: 'Bass player in headphones giving a thumbs up in the live room at Gravity Studios, an upright bass behind him', caption: 'Gravity Studios, Chicago, May 2022', span: 'wide', position: 'center 30%' },
      { src: '/images/keith-scott-session-room.jpg', alt: 'The live room at Gravity Studios with a keyboard player and an upright bass during the One Nation Under the Blues session', span: 'wide', position: 'center 45%' },
      { src: '/images/keith-scott-friends.jpg', alt: 'Keith Scott with two friends on the lakefront deck after a show, all smiling', span: 'wide', position: 'center 30%' },
      { src: '/images/keith-scott-lakefront-band.jpg', alt: 'The full band on the lakefront stage in the evening light, drums at the back and the beach behind', span: 'wide' },
    ],
  },
  {
    slug: 'furbaby-and-the-tight-spaces',
    name: 'FURBABY & THE TIGHT SPACES',
    window: 10, years: '2020–', role: { en: 'Founder, vocals and guitar', de: 'Gründer, Gesang und Gitarre' }, city: 'Chicago', active: true,
    releases: [
      { year: '2021', title: 'Furbaby & the Tight Spaces', type: 'LP', label: 'Cargo Records UK', cover: '/images/covers/furbaby.jpg' },
    ],
    lineup: [
      { name: 'Adam Arling', role: 'vocals, guitar' },
      { name: 'Anthony McQuaid', role: 'guitar' },
      { name: 'Colin Cosgrove', role: 'keyboards' },
      { name: 'Tony Maietta', role: 'bass' },
      { name: 'Joe Winters', role: 'drums' },
    ],
    metaKey: 'legacy.furbaby.era',
    blurbKey: 'legacy.furbaby.description',
    note: { en: '' },
    links: [
      { label: 'Spotify', href: 'https://open.spotify.com/artist/1LvYc4eNh0wdQwzbqsei2w' },
      { label: 'YouTube', href: 'https://www.youtube.com/channel/UCSoulFKYB6zGzHhbV-rkPzg' },
    ],
    heroPhoto: '/images/furbaby-space.jpg',
    photos: [
      { src: '/images/furbaby-leon-band.jpg', alt: 'Furbaby & the Tight Spaces playing live at El Gran Café, León, under red and green light', caption: 'El Gran Café, León, 2022' },
      { src: '/images/furbaby-leon-singer.jpg', alt: 'Singing at the microphone in front of the lit stage sign in León', caption: 'León', span: 'wide', position: 'center 30%' },
      { src: '/images/furbaby-leon-kick.jpg', alt: 'Drum kit with the Furbaby & the Tight Spaces logo on the kick drum', position: 'center 68%' },
      { src: '/images/furbaby-leon-guitar.jpg', alt: 'Close view of a guitar being played on stage in León', position: 'center 55%' },
      { src: '/images/furbaby-leon-closeup.jpg', alt: 'Singing into the microphone with a guitar in León', span: 'tall', fill: true },
      { src: '/images/furbaby-leon-bass.jpg', alt: 'Bass player on stage in León', span: 'tall', fill: true },
      { src: '/images/furbaby-leon-drums.jpg', alt: 'Drummer behind the cymbals in León', span: 'wide', position: 'center 45%' },
      { src: '/images/furbaby-leon-stage.jpg', alt: 'On stage in León with guitar, drums behind, under blue and purple light', span: 'wide', position: 'center 35%' },
      { src: '/images/furbaby-promo-wall.jpg', alt: 'The band sitting in a row on a painted wall in Rogers Park, Chicago', caption: 'First show, Chicago, 2021', span: 'big' },
      { src: '/images/furbaby-promo-box-lake.jpg', alt: 'A figure with a cardboard box over their head standing by Lake Michigan', span: 'tall', fill: true, position: '25% center' },
      { src: '/images/furbaby-promo-triangles.jpg', alt: 'Masked guitarist against a red and blue triangle mural', span: 'tall', fill: true },
      { src: '/images/furbaby-promo-box-beach.jpg', alt: 'A figure lying on a beach with a cardboard box over their head', span: 'wide', position: 'center 55%' },
      { src: '/images/furbaby-spain-poster.jpg', alt: 'Furbaby & the Tight Spaces Spanish tour 2022 poster with dates', caption: 'Spain, 2022', span: 'tall' },
      { src: '/images/furbaby-promo-lava.jpg', alt: 'Masked figure in a polka-dot shirt and yellow glasses against a green light', span: 'tall', fill: true },
      { src: '/images/furbaby-valladolid.jpg', alt: 'Crowd reaching toward the stage in Valladolid. Photo: Juan Carlos Slap', caption: 'Valladolid · Photo: Juan Carlos Slap', span: 'wide' },
      { src: '/images/furbaby-tour-shirt.jpg', alt: 'Hand-painted tour shirt listing the Spanish cities', caption: 'Tour shirt' },
      { src: '/images/furbaby-spain-hands.jpg', alt: 'Tattooed hands playing a semi-hollow guitar. Photo: Lestrato Conciertos', position: 'right bottom' },
      { src: '/images/furbaby-space.jpg', alt: 'The band on stage at SPACE in Evanston. Photo: Casey Murtaugh', caption: 'SPACE, Evanston · Photo: Casey Murtaugh', span: 'wide', position: 'center 70%' },
      { src: '/images/furbaby-leon-crowd.jpg', alt: 'The León audience in silhouette in front of the stage', span: 'wide', position: 'center 55%' },
    ],
  },
  {
    slug: 'abbey-road',
    name: 'ABBEY ROAD',
    window: 15, years: '2026–', role: { en: 'Guitar', de: 'Gitarre' }, city: 'Wien', active: true,
    page: false,
    metaKey: '', blurbKey: '', note: { en: '' }, links: [], photos: [],
  },
];

/** Every band, in facade (window) order. */
export const bands: Band[] = [...allBands].sort((a, b) => a.window - b.window);

/** Bands that have their own page, in window order. Drives getStaticPaths and prev/next. */
export const pagedBands: Band[] = bands.filter((b) => b.page !== false);

export const totalWindows = bands.length;

export function getBand(slug: string): Band | undefined {
  return bands.find((b) => b.slug === slug);
}

export function hasPage(band: Band | undefined): boolean {
  return !!band && band.page !== false;
}

/** Zero-padded window number: 1 → '01'. */
export function windowLabel(n: number): string {
  return String(n).padStart(2, '0');
}

/** Previous/next band with a page, in window order. Undefined at either end. */
export function getNeighbours(slug: string): { prev?: Band; next?: Band } {
  const i = pagedBands.findIndex((b) => b.slug === slug);
  if (i === -1) return {};
  return { prev: pagedBands[i - 1], next: pagedBands[i + 1] };
}

/** Path to a band page in the given locale. */
export function bandHref(slug: string, lang: Lang): string {
  return lang === 'de' ? `/de/bands/${slug}/` : `/bands/${slug}/`;
}
