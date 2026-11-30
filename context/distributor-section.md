# Distributor
- Distributor section in a list with opposite alignemnt as the membership section.

## Implementation
Branch `feature/distributor-section`.

- **Distributor is now a list, mirrored from Membership.** It uses the same `SectionList` component (see `context/membership-section.md`), with the desktop layout flipped:
  - Call-to-action panel on the **left**, list on the **right** (columns 2 : 3, where Membership is 3 : 2).
  - List rows are right-aligned, with the 01–04 numbers on the **right** edge.
  - Rows are plain text, not links, same as Membership.
  - The mirror applies from `lg` (1024px). On smaller screens both sections stack the same way (list, then panel), with left-aligned text so it stays easy to read.
- **New `align` option**:
  - `HomeSection.align` in `lib/site.ts`: `"start"` (the default, Membership's layout) or `"end"` (mirrored).
  - `SectionList` takes a matching `align` prop. `"end"` reverses the grid order, the row direction and the text alignment from `lg` up.
  - `app/page.tsx` passes `section.align` through.
- **Data** (`lib/site.ts`): Distributor now has `display: "list"` and `align: "end"`. All placeholder copy:
  - Benefits list:
    - Wholesale Pricing
    - Early Access
    - Promo Support
    - What We Look For (the requirements)
  - Panel: "Put us on your shelves", a short pitch, the note "Retail shops · game stores · pop-ups", and an "Apply Now" button to `/Distributor#Apply`.
- **Distributor page** (`app/Distributor/page.tsx`): new `Apply` section, so the button has somewhere to land.

### Checks
- Type-check and lint are clean.
- Screenshots of Membership and Distributor stacked together, using a temporary `app/zz-dist` route that has since been deleted:
  - 1280px in dark, to confirm the mirror
  - 520px in light, where both stack the same way
