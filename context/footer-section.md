# Footer
- The footer needs the icons of the social media platforms. Also, include what you suggest be present.

## Implementation
Branch `feature/footer`.

### Social icons
- "Follow Us" is now a row of round icon buttons instead of text pills: Instagram, TikTok, YouTube, X, Facebook.
  - New component `components/SocialIcon.tsx`: simple one-color drawings, so they follow light and dark mode and turn the accent color on hover.
  - Each button has an accessible name, e.g. "Playas & Haters on Instagram", and a hover tooltip.
  - Buttons are 44px for easy tapping on phones.
- `socialLinks` in `lib/site.ts` now has a `platform` key per entry. **Every `href` is still `#`:** swap in the real profile URLs once the accounts exist.

### Suggested additions (all included)
- **Brand block:** logo plus a one-line tagline above the social icons.
- **Site links in three columns** (`footerColumns` in `lib/site.ts`):
  - **Shop:** Starter Decks, Boosters, Sleeves, Challenge Box, Cart. These deep-link to the Products anchors.
  - **Play:** How to Play, New Players, Team Rules, Tournaments.
  - **Community:** Kickstarter, Membership, Distributors, Soundtrack, Contact Us.
  - The footer uses shorter labels ("New Players", "Distributors") than the main nav so the columns don't wrap on desktop.
- **Newsletter sign-up ("Get the Drop")**, in new component `components/NewsletterForm.tsx`, for new boosters, tournament dates and the Kickstarter launch.
  - **Placeholder:** it only shows a thank-you message and doesn't send the email anywhere. Hook it up to a mailing-list service later.
- **Bottom bar:**
  - copyright line plus "Parental advisory: contains mature themes", which matches the Karen dialog
  - Privacy Policy, Terms of Use, Shipping & Returns
  - Back to top: `<body>` now has `id="top"` in `app/layout.tsx`
- **New placeholder pages** so the new links have somewhere to land:
  - `/Privacy`
  - `/Terms`
  - `/Contact`, with a `Shipping` section for Shipping & Returns
  - A store that takes payments and runs a paid membership needs a real privacy policy and terms before launch.

### Layout
- **Phone:** stacked — brand and social, then the link columns two per row, then the newsletter, then the bottom bar.
- **Tablet:** the link columns sit three across.
- **Desktop (`lg`, 1024px):** one row — brand | links | newsletter.

### Notes
- The year in the copyright stays hard-coded (2026). This project has `cacheComponents` on, which doesn't allow `new Date()` in a server component during prerender. Update it each year, or move it into a small client component.

### Checks
- Type-check and lint are clean.
- Screenshots with headless Chrome on `/Terms`:
  - 1280px in dark and light
  - 800px in dark
  - 520px in light
- First pass found one problem, now fixed: "New to Playas-n-Haters" and "Become a Distributor" wrapped onto two lines at 1280px. The labels are shorter now and the link area is wider.
