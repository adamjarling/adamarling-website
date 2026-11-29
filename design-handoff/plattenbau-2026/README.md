# Redesign: "Plattenbau" — build handoff

Approved direction for the adamarling.com rebuild (Nov 2026). Design canvas:
https://claude.ai/artifact/NME1mJnNZmJex1NjNPi6XM — artboards **01 — Plattenbau** (homepage)
and **01a — Band page: The Last Vegas** (band page template). Directions 02 and 03 on the
canvas were not chosen; ignore them.

`reference/` holds the two artboard sources as exported from the canvas. They are design
references, not code to paste: the `{{ }}` templating and `support.js` are canvas-only, and
image URLs (`/_blob/...`) only work on the canvas. The photo mapping below gives the real files.

## Where to build

Same repo, new branch (e.g. `redesign/plattenbau`), shipped with a Netlify deploy preview
before merging to `main`. The redesign is a new skin on the existing site, not a new site:
`src/data/bands.ts`, the `/bands/[slug]` routes, EN/DE i18n (`src/i18n/ui.ts`), `public/images/`
and the Netlify setup all carry over.

## Concept

East-Berlin prefab housing block ("Plattenbau"): stark, concrete grey, hard black-and-white
photography, one signal red. The bands are the **windows of the building**, filed in the order
they happened, rising like floors. **Lit (red) windows = bands Adam still plays in.** The story
is split into two halves: *Teil I — Chicago* and *Teil II — Wien*. German section labels are
texture; body copy stays English (DE versions via i18n as today).

## Design tokens

| Token | Value | Use |
|---|---|---|
| `--ground` | `#c8c5bd` | page background ("concrete") |
| `--ink` | `#111111` | text, rules, grid gutters, dark sections |
| `--signal` | `#c4211a` | lit windows, ARLING, Chicago→Wien block, highlights |
| `--on-signal` | `#f2efe8` | text on red |
| `--signal-text` | `#a01a14` | small red text on grey (red `#c4211a` is only 3.4:1, large text only) |
| `--signal-on-ink` | `#e8574f` | small red text on black |

- Display: **Big Shoulders Display** 800/900, uppercase, line-height 0.82–0.92 (Google Fonts).
- Body/UI: **IBM Plex Mono** 400/500/700; small labels 11–13px uppercase, letter-spacing .04–.08em.
- Rules: 3px solid ink for section borders; band grid and photo grids use a 3px ink gap
  (grid on an ink background), no rounded corners, no shadows.
- Photos: `filter: grayscale(1) contrast(1.3)` everywhere (hero 1.35). Colour originals stay in
  `public/images/`; do the B/W in CSS so they can be switched off later.
- Captions on photos: ink chip, bottom-left, 11px uppercase mono.

Contrast checked: ink on ground 10.95:1, cream on red 5.11:1.

## Homepage (artboard 01)

Top to bottom:

1. **Header bar** — left: `Adam Arling / Gitarre / Bass / Code / Wien 1180 ← Chicago IL`;
   right nav: Bands, Story, Shows, Code, Kontakt; 3px rule below. Keep the EN/DE switch.
2. **Hero** — 12-col grid. Cols 1–4: small label stack + intro paragraph, top-aligned.
   Cols 5–12: `portrait-staircase.jpg`, min-height 760px, object-position 50% 62%.
   Red block top-right of photo: `CHICAGO → WIEN` + `05.08.2024`.
   **ARLING**: `<h1>`, red, Big Shoulders 900, `clamp(120px, 22vw, 330px)`, absolutely
   positioned `left: 24px; bottom: -0.42em` so it straddles the hero's bottom border. The next
   section needs ~220px top padding to make room. Must never sit on top of the intro text.
   Mobile: stack photo above text; let ARLING sit across the photo's bottom edge.
3. **Die Fassade** (band grid) — `repeat(auto-fill, minmax(200px, 1fr))`, 3px ink gaps.
   Band window: number + city (top), band name (Big Shoulders 800, 38px), years + role.
   Active bands red with cream text; past bands grey. Every window links to `/bands/<slug>`.
   Photo windows are interleaved; some span 2 columns. At 1440px it fills exactly 4 rows of 6.
4. **Story** — two halves. Left black: *Teil I — 41.88° N / CHICAGO*. Right grey: statue photo
   (`portrait-statue.jpg`, 420px tall) then *Teil II — 48.21° N / WIEN* in red.
5. **Kurzfassung** — `portrait-dark.jpg` (left) next to a red panel with the one-liner
   "Chicago-forged guitarist and bassist in Vienna."
6. **Aushang** (shows) — rows: date (Big Shoulders 30px) · act · venue · Tickets →.
   Source: existing `Shows` data (fed from the booking app).
7. **Tagsüber** (web work) — black band, short web-dev paragraph, link to work.
8. **Footer** — booking/press contact, socials, EN/DE.

### Band grid order and photo windows (as designed)

| Pos | Window | Years | Role | City | Lit |
|---|---|---|---|---|---|
| 01 | The Last Vegas | 2003–2017 · 2024 | Guitar, founding member | Chicago | |
| — | photo `last-vegas-live-bw.jpg` (span 2) | | | | |
| — | photo `last-vegas-acdc-sign.jpg` | | | | |
| 02 | The Early Sound | 2011–2014 | Bass | Chicago | |
| 03 | Urge Overkill | 2012–2018 | Bass | Chicago | |
| — | photo `urge-overkill-bigscreen.jpg` (span 2) | | | | |
| 04 | Photograph. | 2014–2018 | Bass | Chicago | |
| 05 | Warrior Soul | 2017– | Guitar | New York | ● |
| — | photo `warrior-soul-marshall.jpg` | | | | |
| 06 | ABBARAMA | 2017–2020 | Guitar | US | |
| 07 | Black Angus | until 2024 | Bass | Chicago | |
| 08 | Keith Scott | 2018–2025 | Bass, session | Chicago | |
| 09 | Furbaby & the Tight Spaces | 2020– | Vocals, guitar | Chicago | |
| 10 | The Midnight Calls | 2022– | Guitar | Chicago | ● |
| — | photo `midnight-calls-live-leanback.jpg` (span 2) | | | | |
| 11 | Robin Taylor Zander | 2024 | Bass | Illinois | |
| — | photo `drags-live-carina.jpg` | | | | |
| 12 | The Drags | 2025– | Guitar | Wien | ● |
| 13 | DeLoreans | 2026– | Guitar | Wien | ● |
| — | photo `deloreans-live-stage.jpg` | | | | |
| 14 | Abbey Road | 2026– | Guitar | Wien | ● |

Facts come from Adam's band archive (`/Users/adamarling/band-archive`: `timeline.md` and `bands/`). Hessler is
left out on purpose.

## Band page (artboard 01a)

Template for `/bands/[slug]` (`BandPage.astro`). Top to bottom:

1. Header: `← Die Fassade` (back to the homepage grid) · `Fenster 01 / 14`.
2. Hero photo, full width, 640px, B/W; grey chip top-left with window number + city.
3. Black band with the band name, Big Shoulders 900, `clamp(80px, 13.5vw, 210px)`.
   Never overlaid on the photo.
4. Fact strip, 5 cells (auto-fit, min 200px, 3px ink gaps): Jahre · Ich (role) · Stadt ·
   Releases · Status. Status cell has a 4px red inset outline. Active bands: "Aktiv";
   The Last Vegas: "Pause — since 2018. Never dissolved."
5. "In meinen Worten" — Adam's `note`, set large (Big Shoulders 800, ~50px, uppercase).
   One phrase may get a red highlight.
6. Photo grid, 4 columns, 3px ink gaps, first photo 2×2, `span: 'wide'` = 2 columns.
7. Two columns: **Diskografie** (year · title · LP/EP · label/producer) on grey, and
   **Stationen** (year · milestone) + **Besetzung** (line-up) on black.
8. Link buttons: 3px ink border, uppercase mono, `↗`. Unfilled links keep today's
   greyed "to add" chip behaviour.
9. Prev/next: `← Die Fassade` and `Fenster 02 → The Early Sound`, following grid order.

Section 7's columns are optional per band: hide them when the data is empty.

## Data model changes (`src/data/bands.ts`)

Keep `slug`, `name`, `metaKey`, `blurbKey`, `note`, `links`, `photos`. Add:

```ts
window: number;          // grid position / Fenster number, defines prev/next
years: string;           // '2003–2017 · 2024'
role: string;            // 'Guitar, founding member' (i18n key if DE differs)
city: string;            // 'Chicago'
active: boolean;         // lit window
status?: string;         // fact-strip status text, e.g. 'Pause'
heroPhoto?: string;      // defaults to first photo
releases?: { year: string; title: string; type: 'LP' | 'EP'; label?: string }[];
milestones?: { year: string; text: string }[];
lineup?: { name: string; role: string }[];
page?: boolean;          // false = window shows on the grid but has no page yet
```

The Last Vegas content for the new fields is in `reference/band-page.reference.html`
(`records`, `marks`, line-up).

## Content to-dos (Adam)

- [ ] New entries for The Early Sound, Photograph., ABBARAMA, Black Angus, Keith Scott,
      Abbey Road (draft from the band archive; decide which get a full page vs `page: false`).
- [ ] The Cynics: has a page today but is not in the archive or the grid. Keep or drop?
- [ ] Confirm photo captions (e.g. `midnight-calls-live-leanback.jpg` is captioned
      "On stage, Telecaster").
- [ ] Confirm hero label copy ("Block A / Eingang 1 / Stock 03 — 30 Jahre").
- [ ] Spotify: header and footer currently use different artist IDs.
- [ ] German translations for new copy.

## Out of scope for this pass

Studio work section, light/dark mode and unified gigs data (see `CLAUDE.md` roadmap).
