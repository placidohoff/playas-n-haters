# About
- The about section should be seamless also like the announcements section. Show one slide at a time taking up the whole width with sliders.

## Implementation
Branch `feature/about-slider`. The splash text-size, contrast and fade-timing changes that hadn't been committed yet (`app/page.tsx`, `app/globals.css`) came along onto this branch.

- **One shared slider instead of a copy.** The About section now uses the same full-width, one-at-a-time slider as Game Announcements, so both look and behave the same: arrows, wrap-around, dots, swipe, arrow keys, the seamless faded art.
  - Renamed `components/AnnouncementSlider.tsx` → `components/BannerSlider.tsx` and `components/AnnouncementArt.tsx` → `components/BannerArt.tsx` (with `git mv`, so history follows).
  - `BannerSlider` takes a new `itemLabel` prop for the eyebrow text: "Announcement 2 / 4", "The Basics 1 / 3".
  - Accessible names are generic now and include the section name, e.g. "Next slide in About Playas-n-Haters" and "Go to slide 2 in About Playas-n-Haters", so the two sliders' buttons can be told apart.
- **Data** (`lib/site.ts`):
  - `HomeSection` has a new optional `itemLabel`.
  - Announcements: `itemLabel: "Announcement"`.
  - About: `display: "banner"`, `itemLabel: "The Basics"`.
  - Any other section can switch to the banner slider by setting those two fields.
- **Home page** (`app/page.tsx`): renders `BannerSlider` for `display === "banner"` and passes `itemLabel` (default "Slide").
- **New placeholder art** in `BannerArt.tsx`, picked by the slide's anchor. Same approach as the announcement art: theme colors, works in light and dark, edges fade into the section background.
  - `Overview` ("The Game"): a fanned hand of three face-up cards. ICE (gold chain with a $ medallion), WHIP (car) and HOMEY (silhouette).
  - `DeckConstruction` ("Build a Deck"): a thick "50 STARTER DECK" stack, a plus sign, and a "CUSTOMIZE" booster pack. The pack reuses the existing `Pack` drawing.
  - `TeamRules` ("Play in Teams"): "2 VS 2" in gold graffiti, two players shoulder to shoulder behind a table with cards laid down. The table sits above the bottom fade so the mask doesn't hide it.
- `app/globals.css`: the `.fade-edge` comment now says "banner slide art" since both sections use it.

### Checks
- Type-check and lint are clean.
- Screenshots with headless Chrome:
  - the three new artworks in light and dark
  - the About slider at 1280px in light
  - the About slider at 520px in dark
- Two temporary preview routes (`app/zz-*`) were used for the screenshots and are deleted.
- **Gotchas for future screenshot checks:**
  - Port 3000 on this machine is a different app. This project's dev server is on **3001**.
  - The home page can't be screenshotted down to a section: the hero is full-screen and the Parental Advisory dialog covers the page. A temporary route that renders just the section works better.
  - Headless Chrome won't make a window narrower than about 500px. Asking for 390px gives a 500px layout cropped to 390, which looks like overflow. Use 520px for "mobile" checks.
