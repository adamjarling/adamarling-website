# Plattenbau redesign — implementation plan

Branch: `redesign/plattenbau` (created from `main` at `49a396e`).
Spec: [`README.md`](README.md) in this folder. Visual reference: `reference/home.reference.html`
and `reference/band-page.reference.html` (read the inline styles for exact values; the
`{{ }}` / `<sc-for>` templating and `/_blob/` image URLs are canvas-only).

Work phase by phase. **Run `pnpm build` and commit at the end of every phase** so each step is
a reviewable, revertible unit. Don't start a phase until the previous one builds cleanly.

---

## Ground rules for the implementer

1. **It is a reskin, not a rewrite.** Keep: `src/data/bands.ts` (extended), `/bands/[slug]` and
   `/de/bands/[slug]` routes, `/press` + `/de/press`, `src/i18n/*`, `Layout.astro` head/SEO/JSON-LD
   logic, `public/images/`, `netlify.toml`, `astro.config.mjs`. No new dependencies.
2. **No CSS framework.** Scoped `<style>` blocks per component, as today. Shared tokens and
   utility classes live in `src/styles/global.css`.
3. **Use tokens, never raw hex** in components (`var(--ink)`, `var(--signal)`, …).
4. **Facts only from sources.** New band data comes from `/Users/adamarling/band-archive/`
   (`timeline.md`, `bands/*.md`). The archive tags facts `[PINNED]`, `[CHECK]`, `[UNVERIFIED]`:
   publish only `[PINNED]` facts. Where the README's band table disagrees with a `[PINNED]` archive
   fact (e.g. The Early Sound's start year), keep the README value and add the discrepancy to
   `CONTENT-QUESTIONS.md` (see Phase 7). Never invent releases, line-ups, or milestones.
5. **Accessibility:** small red text uses `--signal-text` (on grey) or `--signal-on-ink` (on black);
   `--signal` itself is only for large text/blocks. All photos keep meaningful `alt`. Visible focus
   styles on every link (e.g. `outline: 3px solid var(--signal); outline-offset: 2px`).
6. Package manager is **pnpm**.

---

## Phase 0 — Housekeeping

- Commit the handoff folder (`design-handoff/plattenbau-2026/`, incl. this plan) as the first
  commit on the branch.
- Start the dev server via `.claude/launch.json` (`adam-arling-website`, port 4321) and keep it
  running for visual checks.

## Phase 1 — Foundation: tokens, fonts, base styles

**`src/layouts/Layout.astro`**
- Replace the Google Fonts URL with:
  `https://fonts.googleapis.com/css2?family=Big+Shoulders+Display:wght@800;900&family=IBM+Plex+Mono:wght@400;500;700&display=swap`
- Nothing else in the head changes (canonical/hreflang/OG/JSON-LD stay).

**`src/styles/global.css`** — replace `:root` with the README tokens:

```css
:root {
  --ground: #c8c5bd;
  --ink: #111111;
  --signal: #c4211a;
  --on-signal: #f2efe8;
  --signal-text: #a01a14;
  --signal-on-ink: #e8574f;
  --rule: 3px solid var(--ink);
  --gutter: 32px;            /* page side padding; 20px under 640px */
  --photo-filter: grayscale(1) contrast(1.3);
  --photo-filter-hero: grayscale(1) contrast(1.35);
  --font-display: 'Big Shoulders Display', 'Arial Narrow', sans-serif;
  --font-mono: 'IBM Plex Mono', ui-monospace, monospace;
}
```

- `body`: `background: var(--ground); color: var(--ink); font-family: var(--font-mono); font-size: 15px; line-height: 1.6`.
- Links: `a:hover { color: var(--signal-text) }` default; components override on dark/red surfaces.
- Shared utility classes (used by several components):
  - `.display` — Big Shoulders, uppercase, `line-height: .85`, weight 900.
  - `.label` — 12px uppercase mono, `letter-spacing: .08em`.
  - `.bw` — `filter: var(--photo-filter)`; `.bw-hero` uses the hero variant. Doing B/W via one
    variable is what lets Adam switch it off later.
  - `.chip` — photo caption: ink bg, ground text, 11px uppercase, `padding: 4px 8px`, absolute bottom-left.
  - `.sr-only`.
- Remove `scroll-margin-top: 84px` unless the new header ends up sticky (the design's isn't).
- Delete the unused `spin-slow` keyframes and old tokens **only in Phase 8**, once no old component
  references them (the old homepage must keep rendering until Phase 3 swaps it out).

## Phase 2 — Data model

### 2a. `src/data/bands.ts`

Extend `Band` exactly as the README specifies (`window`, `years`, `role`, `city`, `active`,
`status?`, `heroPhoto?`, `releases?`, `milestones?`, `lineup?`, `page?`). Also:

- Make `metaKey` / `blurbKey` / `note` / `links` / `photos` **optional when `page === false`**
  (simplest: keep them required but allow empty values; pick one and document it in the header comment).
- `role` / `status` need DE variants: use `{ en: string; de?: string }` like `note`, with the
  same "fall back to English" rule.
- Add the 14 bands from the README table **plus The Cynics as window 02** (15 total, see below),
  **sorted by `window`**. Windows from The Early Sound onward shift up by one (Early Sound = 03 …
  Abbey Road = 15). Existing entries keep their
  photos/links/notes. Mark the README's lit bands `active: true`.
- The Last Vegas: fill `releases`, `milestones`, `lineup`, `status` from
  `reference/band-page.reference.html` (`records`, `marks`, Besetzung) and
  `heroPhoto: '/images/last-vegas-live-banner.jpg'`. Reorder its photos to match the reference
  grid (promo-hills first as the 2×2, then arena, acdc-sign, backstage-uk w/ caption
  "Backstage, UK", backstage-toast, live-bw wide, live-early wide).
- New bands (Early Sound, Photograph., ABBARAMA, Black Angus, Keith Scott, Furbaby, Abbey Road):
  default to **`page: false`** — they appear on the grid but have no page yet. Fill only
  `window/years/role/city/active` (+ any `[PINNED]` releases/lineup from the archive, so they are
  ready when Adam flips `page` on).
- **The Cynics — decided: on the grid** (Adam, 2026-11-29; this overrides the README, which left
  them out). `window: 2`, `years: '2004–2008'`, `role: 'Bass, fill-in'`, `city: 'Pittsburgh'`,
  `active: false`, page stays on, `heroPhoto: '/images/cynics-live-crowd.jpg'`. The archive has no
  Cynics entry, so these come from Adam's existing note on the site; list them in
  `CONTENT-QUESTIONS.md` to confirm. Together with The Last Vegas and Urge Overkill this is one
  of the three bands Adam rates highest, so give it a full page.
- Helpers to add:
  - `pagedBands` — bands with `page !== false`, sorted by window.
  - `getNeighbours(slug)` — prev/next among **paged** bands in window order (so prev/next never
    links to a page that doesn't exist). Prev of the first = homepage facade.
  - `windowLabel(n)` — zero-padded `'01'`.
  - `getStaticPaths` in both `[slug].astro` files must map over `pagedBands`, not `bands`.

### 2b. `src/data/facade.ts` (new)

The grid order is a design artefact, not band data, so keep it separate:

```ts
export type FacadeCell =
  | { kind: 'band'; slug: string }
  | { kind: 'photo'; src: string; alt: string; caption: string; span?: 2; position?: string };

export const facade: FacadeCell[] = [ /* exact order from the README table */ ];
```

Photo captions/positions from the reference: Last Vegas live (span 2), "Dressing room sign",
"Urge Overkill, festival screen" (span 2, `50% 30%`), "Warrior Soul" (`50% 35%`),
"On stage, Telecaster" (span 2, `50% 40%`), "The Drags, Café Carina" (`30% 50%`), "DeLoreans live".
The Cynics band window goes straight after the "Dressing room sign" photo (before The Early
Sound). To keep 1440px at exactly 4 rows × 6 with no holes, **the Midnight Calls photo
("On stage, Telecaster") is single-width, not span 2**: 15 bands + 7 photos (2 wide) = 24 cells.
Rows at 6 columns: [TLV, LV live ×2, sign, Cynics, Early Sound] · [UO, UO screen ×2, Photograph.,
Warrior Soul, WS photo] · [ABBARAMA, Black Angus, Keith Scott, Furbaby, Midnight Calls, MC photo] ·
[RTZ, Drags photo, The Drags, DeLoreans, DeLoreans photo, Abbey Road]. Verify it visually.

### 2c. `src/data/shows.ts` (new)

Move the hard-coded array out of `Shows.astro`. Change the shape to

```ts
{ date: '2026-12-12'; act: string; slug?: string; venue: string; city: string; ticketUrl?: string }
```

- ISO dates; filter out past shows at build time (`date >= today`) and sort ascending.
  Note in a comment that the list only refreshes on rebuild.
- Format dates as in the design: `12.12.` for the current year, `30.01.27` for other years.
- Use `Wien` for Vienna in the venue line on both locales (texture), matching the design.
- `ticketUrl` is new; current data has none, so the "Tickets →" link **must render only when
  `ticketUrl` is set** (today's `<button>` that does nothing goes away).

## Phase 3 — Site chrome: Header and Footer

Replace `Nav.astro` with **`Header.astro`** (delete Nav in Phase 8):
- Left: **Adam Arling** (link home) · `Gitarre / Bass / Code` · `Wien 1180 ← Chicago IL`.
- Right nav: Bands `#fassade`, Story `#story`, Shows `#aushang`, Code `#code`, Kontakt `#kontakt`
  (fragment on the homepage, absolute `/#…` or `/de/#…` elsewhere — reuse Nav's `section()` logic).
  Add **Presse** → `/press` (the page exists; keep it reachable) and the **EN / DE** switch
  (reuse Nav's language-path logic verbatim).
- 3px ink rule below, 13px uppercase, `letter-spacing: .04em`, `padding: 18px var(--gutter)`.
- A `variant="band"` prop renders the band-page header instead: `← Die Fassade` (to `/#fassade`
  or `/de/#fassade`) · Adam Arling ·· right: `Fenster 01 / 15` (total derived from the data, never hard-coded).
- Mobile (<768px): wrap; nav stays visible as a wrapped row (don't hide it like today).

Rewrite **`Footer.astro`**: one row, 3px rule on top, 13px uppercase.
- Left: `Booking / Presse:` mailto link (existing address) + link to `/press`.
- Right: Instagram, Spotify, GitHub, LinkedIn, EN / DE.
- `id="kontakt"`.
- Spotify: header/footer use different IDs today (`3YH7l3x1…` in Footer vs `7fXDfYeQ…` in the
  Layout JSON-LD — the latter is The Last Vegas's ID). Use the Footer's ID, and record the
  question in `CONTENT-QUESTIONS.md`.

## Phase 4 — Homepage

New components in `src/components/home/` (keeps the old ones out of the way until deletion):

| Component | Section | Notes |
|---|---|---|
| `HomeHero.astro` | 2 | See below — the hardest piece. |
| `Facade.astro` | 3 Die Fassade | Renders `facade` cells; `BandWindow` + `PhotoWindow` can be inline. |
| `Story.astro` | 4 Teil I / Teil II | Copy from the reference. Statue photo 420px, `50% 70%`. |
| `Kurzfassung.astro` | 5 | `portrait-dark.jpg` (`50% 45%`, contrast 1.4) + red panel, min-height 620px. |
| `Aushang.astro` | 6 Shows | Replaces `Shows.astro`; `id="aushang"`. |
| `Tagsueber.astro` | 7 | Black band; "Work →" goes to LinkedIn (current footer's work link) until a work page exists. |

**HomeHero**
- `section` with `position: relative`, 12-col grid, `border-bottom: var(--rule)`.
- Text column `grid-column: 1 / 5; grid-row: 1`, photo column `5 / 13`, same row.
- Photo: `portrait-staircase.jpg`, `min-height: 760px`, `object-position: 50% 62%`, `.bw-hero`
  (plus `brightness(.95)` per reference). Use `loading="eager"` + `fetchpriority="high"`; it's the LCP image.
- Red block `CHICAGO → WIEN / 05.08.2024` absolute top-right of the section.
- `<h1>ARLING</h1>`: red, 900, `font-size: clamp(120px, 22vw, 330px)`, `line-height: .8`,
  `position: absolute; left: 24px; bottom: -0.42em`. Add `<span class="sr-only">Adam </span>`
  inside so the accessible h1 is "Adam Arling".
- The following `Facade` section gets `padding-top: 220px` (scale it with the h1: e.g.
  `calc(clamp(120px, 22vw, 330px) * .62)`), so ARLING never collides with "Die Fassade".
- **Must never overlap the intro text**: the intro sits at the *top* of cols 1–4; ARLING sits at
  the *bottom*. Guarantee it with `min-height: 760px` on the hero and check at 1024, 1280, 1440,
  1920 widths. If they meet between ~900–1100px, switch to the mobile layout earlier.
- Mobile (<900px): single column, photo first (min-height ~70vh), text below; ARLING positioned
  at the photo's bottom edge (put the h1 inside a `position: relative` photo wrapper at this
  breakpoint, or reorder with grid rows), text block gets enough top padding to clear it.

**Facade**
- Heading row: `Die Fassade` (h2, `clamp(64px, 9vw, 140px)`) + the "Every window is a band…" note
  with the inline red "Lit windows" chip.
- Grid: `repeat(auto-fill, minmax(200px, 1fr))`, `gap: 3px`, `background: var(--ink)`,
  `border: var(--rule)`. Cells `min-height: 230px`, padding 14px, flex column space-between.
- Band window: `NN` + city (12px) top; name (800, 38px, `line-height: .9`) + years/role (12px) bottom.
  Active → `--signal` bg / `--on-signal` text; past → `--ground` bg.
  **`page !== false` → `<a href={bandHref(...)}>`; `page === false` → `<div>`** (no dead links).
  Hover on linked windows: invert (ink bg / ground text, or signal for active).
- Photo window: `position: relative; overflow: hidden`, `<img class="bw">` absolute fill with
  `object-position`, `.chip` caption; `span: 2` → `grid-column: span 2`. On very narrow screens
  (1-col grid) drop the span.

**Aushang**: rows `grid-template-columns: 160px 1fr 1fr 120px`, baseline-aligned, 1px ink row
rules, 3px top rule. Date in Big Shoulders 800 30px. Act uppercase, links to the band page when
`slug` and the band has a page. Mobile: 2-line rows (date + act / venue + tickets).

**i18n**: add a `home` namespace to `src/i18n/ui.ts`. German texture labels (Die Fassade, Teil I,
Kurzfassung, Aushang, Tagsüber, Fenster, Jahre, Ich, Stadt, Status, Diskografie, Stationen,
Besetzung, In meinen Worten) are **identical in `en` and `de`**. Body copy (hero intro, facade
note, Story paragraphs, Kurzfassung line, Tagsüber paragraph) gets real `de` translations —
draft them and list them in `CONTENT-QUESTIONS.md` for Adam to proof.

Swap `src/pages/index.astro` and `src/pages/de/index.astro` to:
`Header · HomeHero · Facade · Story · Kurzfassung · Aushang · Tagsueber · Footer`.

## Phase 5 — Band page

Rewrite `src/components/BandPage.astro` to the 01a artboard, top to bottom:

1. `Header variant="band"` with `Fenster NN / {total windows}`.
2. Hero: `heroPhoto ?? first photo with src`, full width, 640px (50vh on mobile), `.bw-hero`;
   ground-coloured chip top-left with `NN<br>City`, 3px ink right/bottom border.
3. Black band with `<h1>` name, 900, `clamp(80px, 13.5vw, 210px)`, `line-height: .82`.
   Long names (Furbaby & the Tight Spaces, Robin Taylor Zander) must wrap cleanly — check them.
4. Fact strip: `repeat(auto-fit, minmax(200px, 1fr))`, 3px ink gaps. Cells: Jahre · Ich (role,
   first word big, rest small — or split role on the first comma) · Stadt · Releases (derived:
   count LP/EP from `releases`, e.g. `7 LP + 2 EP`; hide cell if none) · Status
   (`box-shadow: inset 0 0 0 4px var(--signal)`, label in `--signal-text`; `active` → "Aktiv",
   else `status`, else hide).
5. "In meinen Worten": label column (200px) + blockquote (800, `clamp(32px, 3.4vw, 50px)`,
   uppercase). Highlight: support a `[[…]]` marker inside `note` text that renders as a red
   `<mark>` (one per note). If `note` is empty (e.g. RTZ), render the `blurbKey` text in this
   slot under the label "Über die Band" instead of the dashed placeholder.
6. Photo grid: 4 columns, 3px ink gaps, first photo `span 2 / span 2` (min-height 560px), others
   278px, `span: 'wide'` → 2 columns. Captions as `.chip`. **Keep the existing lightbox** (move
   its markup/script over unchanged, restyle the buttons to ground/ink). Tablet: 2 columns; mobile: 1.
7. Two columns, each rendered only when its data exists:
   **Diskografie** (grey; rows `70px 1fr 60px .9fr`: year · title (800, 28px) · type · label) and
   **Stationen** (black; year in `--signal-on-ink`) + **Besetzung** (lineup `name — role`).
   If only one exists it takes full width.
8. Links: 3px ink border buttons, uppercase mono, `↗`. Unfilled links keep the "to add" chip,
   restyled (dashed border, muted).
9. Prev/next nav from `getNeighbours`: left `← Zurück / Die Fassade` (or previous band), right on
   black `Fenster NN → / Name` (omit when last).

Keep `[slug].astro` JSON-LD as is, but use `t(band.blurbKey)` safely if the key is missing.
Remove the "More bands" chip list (prev/next + the facade replace it).

## Phase 6 — Press page and redirects

- Restyle `Press.astro` with the new tokens (3px rules, Big Shoulders heading "Presse",
  mono rows). Keep its data and behaviour. It uses `Header`/`Footer` like every other page.
- `netlify.toml`: `/bands` → `/#fassade`, `/photos` → `/#fassade` (the gallery section is gone).
- Homepage anchors that change: `#music` → `#fassade`, `#shows` → `#aushang`, `#about`/`#contact`
  → `#story`/`#kontakt`, `#gallery` removed. Grep the repo for old anchors and update.

## Phase 7 — Content questions file

Create `design-handoff/plattenbau-2026/CONTENT-QUESTIONS.md` collecting everything that needs
Adam: archive-vs-design discrepancies, which `page: false` bands should get pages, Cynics years/role/city,
photo captions to confirm, hero label copy ("Block A / Eingang 1 / Stock 03 — 30 Jahre"),
Spotify ID, German translations to proof, missing ticket URLs. This mirrors the README's
"Content to-dos" so nothing is decided silently.

## Phase 8 — Cleanup

Delete components no longer imported: `Nav`, `Hero`, `TheDrags`, `Projects`, `Legacy`, `Shows`,
`Gallery`, `About` (grep for imports first). Remove dead i18n keys they used (keep any still
referenced by `bands.ts` `metaKey`/`blurbKey`!). Remove old CSS tokens/fonts. `pnpm build` must
pass with no warnings about missing keys.

## Phase 9 — Verification (with the preview browser)

- `pnpm build` clean; spot-check `dist/` has a page for every paged band in EN and DE and none for
  `page: false` bands.
- Homepage at **1440px**: facade = exactly 4 rows × 6, no holes. Also check 1920, 1280, 1024, 768, 375.
- ARLING never overlaps the intro text or the "Die Fassade" heading at any of those widths.
- Band page: The Last Vegas matches the reference artboard; check a sparse band (RTZ: no note, no
  links, no releases) and a long-named band.
- Prev/next walks every paged band in window order and never hits a 404.
- `/de/` and `/de/bands/the-drags`: German body copy, texture labels unchanged, language switch
  keeps the current page.
- Keyboard: tab through header, facade windows, links; focus is visible everywhere.
- Contrast: no small text in plain `--signal` on grey.
- Console clean; no 404s in the network panel (fonts, images).

## Phase 10 — Ship to a deploy preview

Push `redesign/plattenbau` and open a **draft** PR against `main`; Netlify builds the deploy
preview from it. (Ask Adam before pushing.) Merge only after he has reviewed the preview and the
content questions.

---

## Suggested commit sequence

1. `Add Plattenbau design handoff and plan`
2. `Plattenbau: tokens, fonts, base styles`
3. `Plattenbau: extend band data model, add facade and shows data`
4. `Plattenbau: new header and footer`
5. `Plattenbau: homepage sections`
6. `Plattenbau: band page template`
7. `Plattenbau: press page restyle and redirects`
8. `Plattenbau: content questions`
9. `Plattenbau: remove old components and tokens`
