# Announcements
- The announcements section should not be cards. One announcement at a time which takes the whole width, but arrows to slide left or right.

## Implementation
Branch `feature/announcements`.

- **New `components/AnnouncementSlider.tsx`** (client component). It shows one announcement at a time across the full section width.
  - **Slide layout**: an image placeholder and the text stack on mobile; from `md` up they sit side by side. The text is a "Announcement n / total" eyebrow, the title in the graffiti font, the summary, and a "Learn More" deep link (`route#anchor`, same as the cards).
  - **Arrows**: round ‹ › buttons, vertically centered on each side of the slide. They overlap the edges slightly on `sm`+. They wrap around, so "next" on the last slide goes back to the first.
  - **Also**: dot indicators under the slide; swipe left/right on touch (50px threshold, vertical scrolling still works); left/right arrow keys when the slider has focus.
  - **Motion**: slides move with a 500ms `translateX` transition, which is turned off under `prefers-reduced-motion`.
  - **Accessibility**: off-screen slides are `inert` and `aria-hidden`, so hidden "Learn More" links can't be tabbed to. The region uses `aria-roledescription="carousel"`.
- **Data** (`lib/site.ts`): `HomeSection` has a new optional `display: "cards" | "banner"` field. The announcements section is set to `"banner"`. Other sections default to the existing card carousel, so any section can switch later by changing that one field.
- **Home page** (`app/page.tsx`): uses `AnnouncementSlider` when `display === "banner"`, otherwise `SlideCarousel` + `SlideCard` as before.
- Type-check and lint are clean, and the dev server renders the slider on `/`.

### Revision: vector placeholders + seamless cards
- **New `components/AnnouncementArt.tsx`**: inline-SVG placeholder art for each announcement, chosen by the slide's `anchor`.
  - `TenKTournament`: gold "$10K" with a crown and sunburst.
  - `BoosterPacks`: two crimped foil packs, "PILL" (Manosphere) and "CASH" (Stimulus), with a NEW badge.
  - `SampleCards`: a fanned hand of card backs, one face-up card, and a "SNEAK PEEK" caption.
  - `PressRelease`: "The Daily Hate" newspaper and a P&H microphone.
  - Unknown anchors fall back to just the backdrop glow.
  - Colors come from the theme tokens (`--fg`, `--accent`, `--slate`, `--surface`, `--canvas`) plus a fixed gold, so the art switches with light/dark mode. Text uses the graffiti font through `var(--font-marker)`.
  - `viewBox` is 800×450 with `preserveAspectRatio="xMidYMid slice"`, so it fills the panel at any size.
- **Seamless banner**:
  - The slide no longer has a bordered box or surface background; the text sits directly on the section background.
  - The art has no solid fill, and `.fade-edge` (`app/globals.css`) applies a radial `mask-image` so every edge of the art dissolves into whatever section color is behind it.
  - Below `md`, the arrows center on the art (`top: calc((100vw - 2rem) * 9/32)`); from `md` up they center on the slide.
- **Seamless card carousels** (`components/SlideCard.tsx`, other home sections): removed the card border and white background. The image placeholder is now a rounded `bg-fg/[0.06]` tile, which shows on both the plain and alternating section backgrounds and darkens on hover. The text sits on the section background.
- **Checked** with headless-Chrome screenshots at 1280px and 390px, in light and dark.
- **Gotcha**: the dev server missed a `globals.css` change again, this time one made with the Edit tool. Stopping it, deleting `.next/dev` and restarting fixed it.

### Revision: booster packs look like real card packs
- Redrew the `BoosterPacks` art in `components/AnnouncementArt.tsx`. The old packs looked like tickets.
- Each pack now has:
  - crimped heat-seal strips at the top and bottom, with serrated edges and ridge lines
  - a wrapper with slightly bowed sides, edge shading and diagonal foil glints
  - a tear notch
  - a "PLAYAS&HATERS / TRADING CARD GAME" logo
  - a round art window
  - a series banner and a "BOOSTER · 10 CARDS" line
- Packs:
  - **Manosphere**: brick red, with a red/blue pill in the window.
  - **Stimulus**: slate, with a stack of cash in the window.
- Details printed on the pack (logo outline, series banner) use a fixed dark `INK` color, so they stay readable in dark mode, where `--fg` turns light.
- Checked with screenshots at 1280px (light and dark) and 390px.
