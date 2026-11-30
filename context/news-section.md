# News
- For the news section, highlight the kickstarter for the online version.

## Implementation
Branch `feature/news-section`.

- **The Kickstarter is now the main item in the News section.** It replaces the slider/cards with one large callout. The callout has an accent border and tint so it stands out from the rest of the home page. "Going Online" appears underneath as a smaller link.
  - New component `components/KickstarterSpotlight.tsx`. It shows the first slide as the featured callout:
    - "KICKSTARTER" badge and a pulsing status: "Launching soon", "Live now" or "Funded — thank you!"
    - headline and pitch
    - progress: amount pledged against the goal, with a progress bar (accessible `role="progressbar"`). Before launch it shows the launch date line; once live, the number of backers.
    - three reward tiers
    - main button: "Get notified at launch" before launch, "Back the Kickstarter" once live. Plus a "Learn More" link to `/News#Kickstarter`.
    - "Also in News": the remaining slides as thumbnail rows that link to their anchors on `/News`.
  - Layout: stacked on mobile and tablet, with the art on top at 16:9 and capped width. Side by side (art | content) from `lg` (1024px). At `md` the content column was too narrow for the three tiers.
- **Data** (`lib/site.ts`):
  - `HomeSection.display` has a new option, `"spotlight"`. The News section uses it.
  - News slides: `Kickstarter` (featured, so it comes first) and `OnlineVersion`.
  - New `kickstarter` object with `status`, `url`, `goal`, `pledged`, `backers`, `launchLabel` and `tiers`. **All placeholder values:** $50,000 goal, $0 pledged, and tiers at $10 / $35 / $100.
  - `url` points to `/News#Kickstarter` for now. Change it to the real campaign link once it exists. Links starting with `http` open in a new tab.
  - Change `status` to `"live"` at launch and to `"funded"` after, and the badge and button text update.
- **Home page** (`app/page.tsx`): renders `KickstarterSpotlight` for `display === "spotlight"`.
- **News page** (`app/News/page.tsx`): the Kickstarter section is now first.
- **Placeholder art** in `components/BannerArt.tsx`. Same approach as before: theme colors, faded edges.
  - `Kickstarter`: a laptop showing two cards facing off ("VS"), a crowd of backers in front, a gold "BACK IT!" stamp, and sunburst rays.
  - `OnlineVersion`: the same laptop with Wi-Fi signal arcs.
  - Kickstarter's logo and branding are not used, only the word "Kickstarter".

### Checks
- Type-check and lint are clean.
- Screenshots with headless Chrome, using a temporary `app/zz-news` route that has since been deleted:
  - 1280px in dark and light
  - 900px in dark and light
  - 520px in dark
- First pass found two problems, now fixed:
  - On desktop the art was stretched to the card's full height, so it was cropped (the stamp was cut off). It now stays 16:9 and is centered vertically.
  - On mobile the headline left "US" alone on the last line. Fixed with `text-balance`.
- Note: this project's dev server was running on **port 3000** this time, not 3001. Check before starting a second one (`next dev` refuses to start a second server for the same folder).
- A "Dev Diary #1" placeholder news item was tried and removed at the user's request; only Kickstarter and Going Online remain.
