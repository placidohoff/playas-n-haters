# Task 06 — Launch: Deploy & QA by Dec 14

## Goal
The site live on a public URL by **Monday, Dec 14, 2026** (deadline
from Placido, 2026-11-27), with the overview's primary features in
place: mobile-first layout, working navigation, Add to Cart, and
Membership Signup (form-level; payment wiring per Task 05's decision).

## Context
- The create-next-app README already points at Vercel deployment —
  the path of least resistance for a Next.js site.
- "Primary Features that must exist before the website can go live"
  (`context/overview.md`): layout/functionality over real content —
  dummy text is acceptable at launch, real information entered after.

## Suggested schedule (from Fri Nov 27)
- **By Fri Dec 4**: Task 01 (shell/theme/Karen dialog) + Task 02
  (home sections/slides).
- **By Wed Dec 9**: Task 03 (products + cart) + Task 04 (rules).
- **By Fri Dec 11**: Task 05 (members/news/new players/music) —
  content-complete with dummy copy.
- **Dec 12–14**: QA pass + deploy + fixes. Launch Mon Dec 14.

## QA checklist (mobile-first, per the overview)
- [ ] Every nav route loads on a phone-width screen; no horizontal
      overflow anywhere.
- [ ] Karen dialog shows once for a first-time visitor, never nags
      after dismissal.
- [ ] Anchor links (e.g. `/Products#StarterDeck`) scroll to the
      right section from other pages.
- [ ] Add to Cart → badge count → cart page math all agree; cart
      survives refresh.
- [ ] Join form validates, confirms, and submissions land where
      Task 05 decided.
- [ ] Footer social links present (placeholder URLs acceptable).
- [ ] CHANGELOG.md updated with the launch entry (see repo
      CHANGELOG.md — everything gets a changelog, per Placido).

## Decisions needed from Placido
- Domain: launch on the default Vercel URL, or is there a domain
  for Playas-n-Haters to connect?
- Who does the final content review before it goes public, given
  the site launches with dummy text?

## Out of scope
- Real copy, real prices, real product art — entered after launch
  per the overview.
