# Plattenbau — content questions for Adam

Everything the build decided provisionally, so nothing is settled silently. Each item says what
the site shows **now** and where to change it. Tick items off as you answer them.

## Bands

- [ ] **The Cynics** (window 02, added at your request 2026-11-29). The archive has no Cynics entry,
      so the window uses what your old band page said: **2004–2008 · Bass, fill-in · Pittsburgh**.
      Confirm or correct the years, role and city. → `src/data/bands.ts`
- [ ] **The Early Sound years.** Site shows **2011–2014** (design table). The archive says the
      evidence points to about **2013–2014**, and it also flags a 2015 EP plan and a 2016 Double Door
      thread against the 2014 end. Which do you want?
- [ ] **Keith Scott years.** Site shows **2018–2025** (design table). The archive says
      **~2011 (approximate)** for when you started.
- [ ] **Black Angus years.** Site shows **until 2024**. The archive says the start was before 2018
      but isn't known. Want a start year?
- [ ] **Furbaby & the Tight Spaces role.** Site shows **Vocals, guitar**. The archive calls you the
      **founder**. Add "founder"?
- [ ] **Which page-less bands get a page?** The Early Sound, Photograph., ABBARAMA, Black Angus,
      Keith Scott, Furbaby and Abbey Road are on the grid but not clickable (`page: false`). To give
      one a page: set `page: true`, add `metaKey`/`blurbKey` copy in `src/i18n/ui.ts`, a `note`,
      `links` and `photos`.
- [ ] **Line-ups.** Only the Black Angus and Furbaby line-ups are filled in, because only those are
      `[PINNED]` in the archive. The Early Sound, ABBARAMA and Keith Scott line-ups in the archive
      are `[UNVERIFIED]`. Confirm them if you want them on future pages.
- [ ] **Discographies.** Only The Last Vegas has one. Candidates from the archive (not yet on the
      site): Furbaby's self-titled LP (Cargo Records UK, 2021); Keith Scott's *Better World Out
      There* (2018), *One Nation Under the Blues* (2023), *Back to State Street* (2025). Warrior
      Soul, Urge Overkill, The Cynics, The Midnight Calls: tell me which records you played on.

## Copy

- [ ] **Hero label** "Block A / Eingang 1 / Stock 03 — 30 Jahre": keep? (`home.heroLabel` in
      `src/i18n/ui.ts`, lines separated by `|`)
- [ ] **Facade caption.** The design said "Read it bottom-left to top-right, like a building going
      up", but the grid starts top-left, so the build reads "Every window is a band, filed in the
      order it happened. **Lit windows** are still playing." OK? (`home.facadeNote*`)
- [ ] **Story, Teil I.** The Cynics were added: "bass in The Cynics and Urge Overkill, guitar in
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

- [ ] **Spotify.** The footer links artist `3YH7l3x1bpAzYRIk9RFV9K`. The site-wide JSON-LD in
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
