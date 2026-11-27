# Task 01 — Site Shell & Theme (layout, nav, footer)

## Goal
The shared frame every page hangs on: theme from the card art, header/nav,
footer, and the first-visit "Karen" dialog. Do this first — Tasks 02–06
assume it exists.

## Context
- Source spec: `context/overview.md` and `context/layout-home.md`
  ("create the basic theme and layout… reference the screenshots of the
  cards within @/context/screenshots/").
- Card art for the theme: `context/screenshots/cards-1.png`,
  `context/screenshots/cards-2.png`. Notion card icon is the
  "playas-haters-old-deck" image; the Karen card image is referenced by
  the overview for the home dialog.
- Design rules from the overview: **mobile-first**; reference site
  https://www.yugioh-card.com/en/ ; dummy text is fine — layout and
  functionality are what matter for launch.
- Current state (2026-11-27): fresh create-next-app scaffold (Next.js,
  `app/` router with only the default page). Nothing custom yet.
- Stack note: read the repo's `AGENTS.md` before writing code — this
  Next.js version has breaking changes vs. older releases.

## Scope
1. Global layout (`app/layout.tsx`): header with logo + nav, footer,
   consistent spacing/typography scale, theme colors/type pulled from
   the card screenshots.
2. Nav routes (labels from the overview): Home `/`, Products
   `/Products`, Play (Rules) `/Rules`, Latest News `/News`, Members
   `/Members`, New Players `/NewPlayers`, Music `/music`, and a cart
   icon linking to `/ShoppingCart` with a count badge (badge logic
   lands in Task 03; render the icon now).
3. Footer: "Follow Us" links to the social accounts (placeholder URLs —
   the accounts don't exist yet, per the overview).
4. Mobile-first responsive behavior: nav collapses cleanly on phones;
   sections stack; tap targets sized for thumbs.
5. **Karen dialog**: on a first visit to Home, show the dialog —
   "Parental Advisory" icon stacked above the Playas-n-Haters "Karen"
   card image. Dismiss sets a flag (localStorage or cookie) so it
   doesn't reappear on every visit.
6. Shared building blocks other tasks will reuse: a `Section`
   component (title, content, optional slides, `<<Learn More>>` link)
   and anchor-scroll support — links like `/Products#StarterDeck` must
   load the page scrolled to that section (overview's anchor rule).

## Acceptance criteria
- Every route in the nav resolves (placeholder pages are fine at this
  stage) and the layout looks consistent across them.
- On a phone-width screen the site is fully usable; nothing overflows.
- Karen dialog appears once for a new visitor and not again after
  dismissal (test in a private window vs. a returning one).
- `/Products#StarterDeck`-style anchor links scroll to the right
  section after navigation.

## Decisions needed from Placido
- Logo/wordmark: use the deck art, or is there a logo file coming?
- Karen card image: which file is the final art, and where will it
  live (`public/`)?

## Out of scope
- Page content itself (Tasks 02–06). Real copy — dummy text per spec.
