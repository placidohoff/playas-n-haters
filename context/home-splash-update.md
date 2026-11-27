# Home Splash
- I would like the top section of home to take up more of the height of screen. A background image should show. Image currently at: @screenshots/splash-2.png
- Update the wording, on the splash section if possible. Sounds too generic. 

## Implementation

Branch `feature/home-splash`, merged to `main` (6a33984).

- **Full-height splash** (`app/page.tsx`): the hero is `min-h-[calc(100svh-4rem)]`, filling the screen below the 4rem sticky header. `svh` keeps it stable while mobile browser bars show and hide.
- **Background image**: `context/screenshots/splash-2.png` was copied to `public/images/splash.png`. It's rendered with `next/image` using `fill`, `sizes="100vw"` and `preload` (Next 16 replaced `priority` with `preload`). `object-[45%_30%]` keeps the main figure in frame when narrow screens crop the sides.
- **Readability**: a black gradient overlay sits behind the copy. It runs bottom-to-top on mobile and left-to-right from `md` up. The copy is anchored to the bottom.
- **Theme-independent colors**: the splash is always white text on dark, with `amber-300` highlights, because the image is dark in both themes. The secondary CTA is a white outline button.
- **Copy**: tagline "Stack your chains, your whip, your crew. Then watch somebody try to take it." The supporting line and CTAs were edited by the user afterwards ("Get a Starter Deck" / "Learn the Game").
- **Fade-in** (`app/globals.css`):
  - `.hero-fade`: the image fades in from black and settles from 1.04× scale over 3s, `ease-in-out`.
  - `.hero-rise`: the copy fades in and rises 1rem over 1.4s, after a 1.6s delay.
  - Both animations are disabled under `prefers-reduced-motion`.
  - The blur placeholder was removed because it fought with the fade.
- **Gotcha**: merging by switching to the old `main` briefly put the scaffold `globals.css` on disk. The running dev server cached that version, and the cache in `.next/dev` survived restarts. Fix: stop the server, delete `.next/dev`, restart. The accidental "unthemed" look is recorded in `context/styling-snapshots/`.
