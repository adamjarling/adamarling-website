# Plattenbau — content questions for Adam

Everything the build decided provisionally, so nothing is settled silently. Each item says what
the site shows **now** and where to change it. Tick items off as you answer them.

## Bands

Answered 2026-11-29 (also recorded in the band archive, commit `d4f4121`):

- [x] **The Cynics:** 2006–2008, fill-in bass, Pittsburgh. Now has its own archive file
      (`band-the-cynics.md`). The old site blurb said you "toured and recorded" with them;
      "recorded" has no source, so the blurb now says "played bass with the band from 2006 to 2008".
- [x] **The Early Sound:** ~2013–2016 (archive start, your 2016 end). Shown as `~2013–2016`.
- [x] **Keith Scott:** ~2011–2025 (archive start; end = last album). Shown as `~2011–2025`.
- [x] **Black Angus:** no start year; stays "until 2024".
- [x] **Furbaby:** role is "Founder, vocals and guitar". The fact strip shows "Founder" big with
      "Vocals and guitar" small.
- [x] **New pages:** The Early Sound, ABBARAMA, Black Angus, Furbaby and Keith Scott now have
      pages. Photograph. and Abbey Road stay grid-only.
- [x] **Discographies added:** Furbaby (2021, Cargo Records UK); Keith Scott (three albums);
      Warrior Soul (*Back on the Lash*, *Rock 'n' Roll Disease*, *Out on Bail*: opening track
      "We're Alive"); The Midnight Calls (*DOS*).

Still open:

- [x] **Midnight Calls debut album:** *The Midnight Calls* (self-titled, 2025, one pressing of 300)
      is now listed above *DOS*, the official full release.
- [ ] **Midnight Calls singles:** should the singles that aren't on an album be listed?
- [x] **Photograph.** now has a page (2026-11-29) with the EP *Beg and Prove*, produced by you.
- [ ] **Photograph. EP year** (shown as "—" until known), its Bandcamp/Spotify links, and Nate's
      instrument (the archive has it as open).
- [ ] **Blurbs for the six new pages** (incl. Photograph.) were drafted from `[PINNED]` archive facts only. Please
      read them, EN and DE (`legacy.earlySound|abbarama|blackAngus|keithScott|furbaby|photograph` in
      `src/i18n/ui.ts`). Each page shows its blurb under "Über die Band" until you write a
      personal `note`.
- [ ] **Photos for the five new pages.** None exist in `public/images/` yet, so these pages have no
      hero and no photo grid. Any photo you add becomes the hero (or set `heroPhoto`).
- [ ] **ABBARAMA website:** abbarama.com answered 403 to an automated check, so the link shows as
      "to add". If the site is live, add its `href` in `bands.ts`.
- [ ] **The Cynics:** member or fill-in? Did you record with them? Which shows did you play (the
      2006 Spain tour poster, the Madrid poster)? Michael's and Gregg's surnames.
- [ ] **Line-ups.** The Early Sound, ABBARAMA and Keith Scott line-ups in the archive are
      `[UNVERIFIED]`, so their pages show none. Confirm them if you want them listed.

## Studio (new section "Im Studio", 2026-11-29)

- [x] **Hessler *Bad Blood* (2011)** and the **Furbaby album (2021)**: mixing and production,
      now listed (2026-11-29).
- [ ] **Anything else?** Still open: The Early Sound's unreleased recordings, The Drags' debut
      in progress, Keith Scott sessions.
- [ ] **Studio photos:** seven dashed slots, each with a suggested shot. Fill them in
      `studioPhotos` in `src/data/studio.ts` (set `src`; edit `alt`/`caption` to match the photo).
- [ ] **Last Vegas:** the row says "Most recordings from 2010 on, incl. Bad Decisions". Name
      the others (Other Side 2011, Sweet Salvation 2014, Eat Me 2016) if you engineered them.
- [ ] **Midnight Calls:** "Guitars, 2022–". Name the releases (debut 2025, *DOS*) if you prefer.
- [ ] **Photograph.:** the row shows the band's years (2014–2018) until the EP year is known.
      Source of truth for all credits: band archive `reference/studio-credits.md`.

## Copy

- [ ] **Hero label** "Block A / Eingang 1 / Stock 03 — 30 Jahre": keep? (`home.heroLabel` in
      `src/i18n/ui.ts`, lines separated by `|`)
- [ ] **Facade caption.** The design said "Read it bottom-left to top-right, like a building going
      up", but the grid starts top-left, so the build reads "Every window is a band, filed in the
      order it happened. **Lit windows** are still playing." OK? (`home.facadeNote*`)
- [x] **Story, Teil I** now uses your own text (2026-11-29), lightly tidied: "w/" → "with",
      "Europe and USA" → "Europe and the USA", and a colon before "all the biggest hard rock acts".
      German version drafted to match. Teil I's second paragraph still reads: The Cynics were added: "bass in The Cynics and Urge Overkill, guitar in
      Kory Clarke's Warrior Soul…". OK? (`home.part1b`)
- [ ] **German translations** of all new body copy are drafts by Claude. Please proofread the
      `de.home` block in `src/i18n/ui.ts`: intro, facade caption, Teil I / Teil II, Kurzfassung,
      Tagsüber. Also the German roles/status in `bands.ts` ("Gründungsmitglied", "Aushilfe",
      "Seit 2018. Nie aufgelöst.").
- [ ] **Last Vegas milestones** (from the design canvas) are English only. Want German versions?
- [ ] **Last Vegas note highlight**: "[[brothers]]" is the red phrase. Pick a different one by moving
      the `[[…]]` in your note. Other bands' notes have no highlight yet.

## Photos

- [ ] **Facade captions** to confirm: "On stage, Telecaster" (`midnight-calls-live-leanback.jpg`),
      "Urge Overkill, festival screen", "Dressing room sign", "The Drags, Café Carina",
      "DeLoreans live", "Warrior Soul", "The Last Vegas, live". → `src/data/facade.ts`
- [ ] **Midnight Calls photo is now single-width** (it was double in the design) so the 15-window
      grid still fills 4 × 6 at 1440px. OK, or swap in a different photo arrangement?
- [ ] **Band-page photo grids** were arranged for the old 3-column grid. The new 4-column grid packs
      them automatically and closes the last row with a plain concrete cell. For a tidier grid,
      re-pick which photos are `span: 'wide'` per band. The first photo is always the big 2×2 tile.
- [ ] **Urge Overkill** still has an empty "Urge Overkill backstage" photo placeholder.
- [ ] **The Cynics** have no photo of you with the band yet; the hero is the live crowd shot.

## Links and data

- [x] **Spotify** (answered 2026-11-29: keep The Last Vegas artist ID in the JSON-LD, Adam has no solo artist ID). The footer links artist `3YH7l3x1bpAzYRIk9RFV9K`. The site-wide JSON-LD in
      `src/layouts/Layout.astro` lists `7fXDfYeQzpPak5bAizQApC`, which is **The Last Vegas's**
      artist ID (same as on the Last Vegas page). Which is yours? The JSON-LD one is probably wrong.
- [ ] **Ticket links.** No show has a `ticketUrl`, so "Tickets →" is hidden everywhere. Add URLs in
      `src/data/shows.ts` where you have them.
- [ ] **Shows refresh on rebuild only.** Past shows drop off when the site is built. If the site
      isn't redeployed for a while, old shows stay up. Options: a scheduled Netlify build hook
      (e.g. daily), or pulling from the booking app later (roadmap item).
- [ ] **"Work →"** in Tagsüber goes to LinkedIn until there's a work page.
- [ ] Missing links still shown as "to add": Drags Spotify, DeLoreans Instagram, Warrior Soul
      website, Cynics Spotify/Bandcamp.
