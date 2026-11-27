# Task 04 — Rules Page ("Play")

## Goal
`/Rules` (nav label: Play) — sections teaching the game, in the same
section/slide pattern as the rest of the site.

## Context
- Source spec: `context/overview.md`, Rules section.
- Depends on: Task 01 (Section/slide components).

## Sections (from the overview)
1. **Deck Construction** — how to legally construct a deck; what
   constitutes a legal deck (list).
2. **Card Description** — an image of a card, diagrammed/labelled to
   teach the parts of a card. (Use a card image from
   `context/screenshots/` with callouts.)
3. **How to Play** — step-through slides: user clicks `>>` to advance
   to the next learning subject. Ends with a video tutorial — **only
   once the YouTube channel exists and the videos are recorded**
   (overview). For launch: build the slide flow and leave a clearly
   marked placeholder where the video will embed.
4. **Team Rules** — how to play in teams.

## Scope
- Reuse the Section + slide components; the How to Play stepper is
  the one new interaction (progress through subjects, back/next).
- Dummy text for rule content, structured as data where practical so
  the real rulebook text drops in without restructuring.
- Card diagram: image with labelled callouts that stay readable on a
  phone (stack labels under the image on small screens if needed).

## Acceptance criteria
- All four sections present and reachable from the nav and from the
  home page's About section link (`/Rules`).
- How to Play stepper advances/retreats through all subjects and
  ends on the video placeholder.
- Card diagram labels are legible at phone width.

## Decisions needed from Placido
- Real rules text: is a written rulebook coming, or is dummy text
  acceptable at launch with real rules added right after? (Affects
  whether this page can be called "done" on Dec 14.)
- Which card image is the teaching diagram?

## Out of scope
- Recording/embedding the actual tutorial videos (blocked on the
  YouTube channel, per the overview).
