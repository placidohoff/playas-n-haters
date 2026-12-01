## Rules (URL: /Rules) | (Label: Play)
This page has sections explaining how to play the game.

### Sections
Deck Construction - Describes how to legally construct a deck.  Lists what constitutes a legal deck.

Card Description - Shows an image of a card diagramed to teach the user.

How to Play - This slide shows how.  The user will be able to click the >> to advance to next learning subject.  It ends with a video tutorial.  This will only be available once we have setup our YouTube channel and we have recorded the video of a the target age teaching how to play the game.  It would be a series of videos on our YouTube channel teaching how to play along with other "news".

Team Rules - This slide explains how to play in teams.

- NOTE: The exact rules have not been provided yet so Lorem Ipsum where appropriate is fine.

### Implementation
Branch `feature/rules-page`. Follows the task brief in `context/review/04-rules-page.md`.

- **`/Rules` is a real page now** (it was a placeholder).
  - At the top: the page title, plus quick-jump links to each section.
  - Five sections, with alternating background colors:
    - The Game (`#Overview`)
    - Deck Construction (`#DeckConstruction`)
    - Card Description (`#CardDescription`)
    - How to Play (`#HowToPlay`)
    - Team Rules (`#TeamRules`)
  - The anchors are unchanged, so the links from the home page's About slider still land in the right place.
- **The Game** (`#Overview`): a short intro, four quick-fact tiles (Players, Deck, Ages, Play time), and the fanned-cards art from the About section.
- **Deck Construction:**
  - a checklist of what makes a deck legal: exactly 50 cards, max 3 copies of any card, and so on
  - the "50 STARTER DECK + booster" art
  - the line "Every Starter Deck is legal right out of the box", with a link to `/Products#StarterDeck`
- **Card Description** (new component `components/CardDiagram.tsx`):
  - A drawn teaching card modeled on the real printed cards in `context/screenshots/cards-*.png`. It uses your "Twenties" card: blue frame, the name top-left, a type gem top-right, the artwork (a chrome rim), "Owner gains 3 points.", the flavor line "Never ride on teenage rims.", and a credits line.
  - Six numbered markers on the card match a numbered legend: card name, type gem, artwork, effect, flavor text, credits.
  - The legend is real text, not part of the drawing, so it stays readable at full size on a phone (16px at 390px wide). It sits beside the card from `md` (768px) and below it on phones.
  - A drawing was used instead of the photos because the photos are too small and blurry for labels.
- **How to Play** (new component `components/HowToPlayStepper.tsx`):
  - Shows one subject at a time: Set Up → Draw Your Hand → Flex → Hate → Keep Score → Win → **Video Tutorial**.
  - **Next »** and **« Back** buttons. On the last rules step, Next says "Watch »". At the end there's a "Start over" button.
  - The left arrow and right arrow keys also work when the stepper has focus.
  - Desktop: a list of all subjects on the left. Click one to jump straight to it.
  - Phones: the list is replaced by a progress bar.
  - Each step can have an optional **Tip** callout.
  - **Video Tutorial is a clearly marked placeholder:** a "Coming soon" video frame and a "Follow us on YouTube »" link (which still points to `#` until the channel exists). When a video is ready, replace the placeholder block in the component with the YouTube embed.
- **Team Rules:** the "2 VS 2" art plus four rule cards: 2 vs 2, Shared points, Cover your partner, Table talk.
- **Data** (new file `lib/rules.ts`): every section reads its text from here, so the real rulebook can drop in without layout changes.
  - `overview`
  - `deckRules`
  - `cardParts` (the diagram legend)
  - `steps` (the How to Play subjects; add or remove steps freely, and the stepper adapts)
  - `teamRules`
- **All rules text is placeholder**, per the note above:
  - The step and rule titles are plausible guesses, and the bodies are Lorem Ipsum.
  - The quick facts are made up and need confirming: 2–4 players, 50-card deck, mature ages, 20–40 min.
  - The same goes for "max 3 copies of any card".

### Checks
- Type-check and lint are clean.
- **Browser test in headless Chrome** (a script driving Chrome's debugging protocol, kept outside the repo). All 18 checks passed:
  - all five sections present
  - the stepper starts on step 1 with Back disabled
  - Next ×5 → step 6 (Win), where the button says "Watch"
  - Watch → the video placeholder, with "Start over"
  - Back → step 6
  - the subject list jumps to Flex
  - the right arrow key → Hate, the left arrow key → Flex
  - at 390px: no sideways scrolling, card legend text at 16px, and the subject list swapped for the progress bar
- **Screenshots:**
  - each section at 1280px in dark
  - the whole page at 1280px in light
  - Card Description and How to Play at 390px
- One fix after the first pass: in dark mode the video placeholder faded to light grey, so its white text was hard to read. It now uses a fixed dark slate-to-ink gradient in both themes.

### Still to decide
- The real rulebook text, and confirming the quick facts.
- Which real card should be the teaching example. "Twenties" is a stand-in.
- The YouTube tutorial videos. The placeholder is ready to swap.