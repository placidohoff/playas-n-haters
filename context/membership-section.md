# Membership
- The membership section should not be cards but lists instead.

## Implementation
Branch `feature/membership-section`.

- **Membership is now a numbered list instead of a card carousel.** Each benefit is one row:
  - a big graffiti number (01, 02…) in the accent color
  - the title and a one-line description
  - Rows are plain text, not links (per the user: the list items don't need to link anywhere). The only link in the section is the "Join Now" button.
- **"Join" panel** next to the list, styled like the Kickstarter callout (accent border and tint):
  - title "I want to be a member!", a short pitch, a price line, and a "Join Now" button to `/Members#Join`
  - It sits beside the list from `lg` (1024px) and below it on smaller screens.
- **New reusable display mode**, so any other home section (e.g. Distributor) can switch to a list by setting `display: "list"`.
  - New component `components/SectionList.tsx`: a numbered list (`<ol>`) of the section's slides, plus an optional call-to-action panel. A slide's `anchor` isn't used in this mode.
- **Data** (`lib/site.ts`):
  - `HomeSection.display` has a new option, `"list"`.
  - New optional `cta` field on `HomeSection`, with type `SectionCta`: `anchor`, `title`, `body`, optional `note`, `label`.
  - Membership benefits, taken from the list in `context/overview.md`:
    - Monthly Giveaway
    - Starter & Themed Decks
    - Free Tournament Invites
    - Member Pricing (the store shows a member cost)
  - The old "Join Now" slide became the `cta` panel instead of a list row.
  - **Placeholder:** the price line "$9.99 / month · cancel anytime" is made up. Membership isn't free per the overview, but no price has been set.
- **Home page** (`app/page.tsx`): renders `SectionList` for `display === "list"`.
- No change to `/Members`: its `Benefits` and `Join` anchors already exist.

### Checks
- Type-check and lint are clean.
- Screenshots with headless Chrome, using a temporary `app/zz-members` route that has since been deleted:
  - 1280px in dark
  - 520px in light

