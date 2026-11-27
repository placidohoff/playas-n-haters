# Task 05 — Members, News, New Players & Music Pages

## Goal
The remaining routes from the overview, so every nav link lands on a
real page by launch: `/Members`, `/News`, `/NewPlayers`, `/music`.

## Context
- Source spec: `context/overview.md` — Members, Latest News, New
  Players, Music sections.
- Depends on: Task 01 (shell/sections). Membership signup is called
  out in the overview as core launch functionality ("Membership
  Signup"), alongside the cart.

## Scope

### Members (`/Members`)
- **Benefits** section: slides outlining the benefits — Monthly
  Give-a-Way of a Booster Pack, Starter and Themed Decks, free
  Tournament Invites (from the overview).
- **Join** section: short "I want to be a member!" message + signup
  form. Membership is not free; the overview's form includes credit
  card information — see Decisions before building the payment part.
  The form must validate and confirm submission; where submissions
  go (email? database? provider) is a decision below.

### Latest News (`/News`)
- Simple news/article list page (dummy articles for launch) that the
  home page's News and Announcement sections link into. Structure it
  so adding an article later is adding data, not new code.

### New Players (`/NewPlayers`)
- The overview gives the route/label ("New ro Players-n-Haters" —
  read as "New to Playas-n-Haters") but no content spec. Build a
  welcoming starter page that funnels to Rules (How to Play) and
  Products (Starter Deck), with dummy copy.

### Music (`/music`)
- "Coming Soon" page for the soundtrack being recorded, with info
  about MUSA and Flizz (from the overview). Placeholder art/bio text.

## Acceptance criteria
- All four routes render complete, on-theme pages with no dead ends:
  Members → join form, New Players → Rules + Starter Deck links,
  News → at least the dummy articles, Music → Coming Soon content.
- Join form can't be submitted empty/invalid, and a successful
  submission shows a clear confirmation.

## Decisions needed from Placido
- **Membership payment**: the overview's Join form takes credit card
  info directly. Never collect raw card numbers in a home-grown form —
  use a provider (Stripe) with their hosted fields, or launch with an
  interest/waitlist form and wire Stripe right after. Which way for
  Dec 14? (Recommend: Stripe if the account is ready in time,
  otherwise waitlist form at launch — do not ship a DIY card form.)
- Where do form submissions go — an email inbox, or stored? Who
  receives them?
- Membership price and term (monthly/yearly/one-time)? Needed for
  real copy and for Stripe.

## Out of scope
- Member accounts/login and member-only content (not in the overview
  for v1). Member pricing in the store is display-only (Task 03).
