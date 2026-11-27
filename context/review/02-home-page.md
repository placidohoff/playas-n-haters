# Task 02 — Home Page Sections & Slides

## Goal
The home page (`/`) as a series of summary sections, each ending in a
`<<Learn More>>` link to its full page — the pattern the overview
specifies for the whole site.

## Context
- Source spec: `context/overview.md`, Home section. Sections are
  summaries; slides let users flip through items at will; slide content
  is dummy/junk info for now ("What information the slide will show
  will be provided later").
- Depends on: Task 01 (shell, Section component, Karen dialog — the
  dialog itself is Task 01; this task is everything below it).

## Sections (from the overview, in order)
1. **Game Announcement** → `/Announcement` — slides revealing things
   like old news articles, sample cards, upcoming booster packs, the
   $10k Tournament, press releases. (Note: the overview lists this
   route as /Announcement even though there's also a /News page —
   see Decisions.)
2. **About Playas-n-Haters** → `/Rules` — brief description of the
   game, e.g. "The first Urban Social Trading Card Game…"
3. **Playas-n-Haters News** → `/News` — mention of the online version
   in development and the Kickstarter campaign ("participate from the
   ground up").
4. **Membership** → `/Members` — benefits teaser, urge to join.
5. **Distributor** → `/Distributor` — brief benefits/requirements of
   becoming an official distributor.

## Scope
- Build a reusable slide/carousel component: swipeable on mobile,
  arrow controls on desktop, each slide can carry its own
  `<<Learn More>>`.
- Anchor rule from the overview: when slides/sections link onward with
  an anchor (e.g. `/Products#StarterDeck`), the destination page
  scrolls to that section. Home's sections mostly link to whole pages,
  but build the component so anchors work everywhere.
- All copy is dummy text for now, structured so real copy drops in
  without layout changes.

## Acceptance criteria
- Home shows all five sections in order, each with a working
  Learn More link.
- Slides advance by swipe and by click, on mobile and desktop.
- No layout shift/jank as slides change; page is usable with
  JavaScript-driven scrolling to anchors from other pages.

## Decisions needed from Placido
- `/Announcement` vs `/News`: the overview names both — is
  Announcement a separate page, or the same as Latest News? (Recommend:
  one News page; the home section links there. Confirm before building
  a separate route.)
- Is there a `/Distributor` page in v1, or does that section link to a
  contact/section on another page? It's not in the nav list.

## Out of scope
- The destination pages themselves (Tasks 03–06).
