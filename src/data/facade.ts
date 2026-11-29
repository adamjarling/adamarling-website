/**
 * Die Fassade — the homepage band grid, cell by cell, in reading order.
 *
 * Band cells reference `bands.ts` by slug (their name, years, role and lit state live there).
 * Photo cells are part of the design, not band data, so they live here.
 *
 * At 1440px the grid has 6 columns and this list fills exactly 4 rows:
 * 15 bands + 7 photos, 2 of them double-width = 24 cells. If you add or remove a cell, or change
 * a `span`, check the homepage at 1440px for holes (a span-2 photo that lands in the last
 * column wraps and leaves a gap).
 */

export type FacadeCell =
  | { kind: 'band'; slug: string }
  | {
      kind: 'photo';
      src: string;
      alt: string;
      caption: string;
      span?: 2;
      /** CSS object-position, default '50% 50%'. */
      position?: string;
    };

export const facade: FacadeCell[] = [
  { kind: 'band', slug: 'the-last-vegas' },
  { kind: 'photo', src: '/images/last-vegas-live-bw.jpg', alt: 'The Last Vegas on stage', caption: 'The Last Vegas, live', span: 2 },
  { kind: 'photo', src: '/images/last-vegas-acdc-sign.jpg', alt: 'Dressing room sign: AC/DC and The Last Vegas', caption: 'Dressing room sign' },
  { kind: 'band', slug: 'the-cynics' },
  { kind: 'band', slug: 'the-early-sound' },
  { kind: 'band', slug: 'urge-overkill' },
  { kind: 'photo', src: '/images/urge-overkill-bigscreen.jpg', alt: 'Adam Arling performing with Urge Overkill, shown on the venue jumbotron', caption: 'Urge Overkill, festival screen', span: 2, position: '50% 30%' },
  { kind: 'band', slug: 'photograph' },
  { kind: 'band', slug: 'warrior-soul' },
  { kind: 'photo', src: '/images/warrior-soul-marshall.jpg', alt: 'Adam Arling on guitar with Warrior Soul in front of a Marshall stack', caption: 'Warrior Soul', position: '50% 35%' },
  { kind: 'band', slug: 'abbarama' },
  { kind: 'band', slug: 'black-angus' },
  { kind: 'band', slug: 'keith-scott' },
  { kind: 'band', slug: 'furbaby-and-the-tight-spaces' },
  { kind: 'band', slug: 'the-midnight-calls' },
  { kind: 'photo', src: '/images/midnight-calls-live-leanback.jpg', alt: 'The Midnight Calls guitarist on stage in Spain', caption: 'On stage, Telecaster', position: '50% 40%' },
  { kind: 'band', slug: 'robin-taylor-zander' },
  { kind: 'photo', src: '/images/drags-live-carina.jpg', alt: 'The Drags performing live at Café Carina, Vienna', caption: 'The Drags, Café Carina', position: '30% 50%' },
  { kind: 'band', slug: 'the-drags' },
  { kind: 'band', slug: 'deloreans' },
  { kind: 'photo', src: '/images/deloreans-live-stage.jpg', alt: 'DeLoreans performing live', caption: 'DeLoreans live' },
  { kind: 'band', slug: 'abbey-road' },
];
