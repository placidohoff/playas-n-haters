# Task 03 — Products Page & Shopping Cart

## Goal
The store: `/Products` with one section per product line, a working
Add to Cart, and `/ShoppingCart` with a live count badge in the nav.
The overview calls out "Adding to Shopping Cart" as core launch
functionality.

## Context
- Source spec: `context/overview.md`, Products and Shopping Cart
  sections. Every product displays: Image, Name, Short Description,
  Retail Cost, Member Cost, Quantity textbox, "Add to Cart" button.
- Cart icon in the header shows a number badge with the item count.
- Dummy data for now — real prices/products can be entered after.
  Model products as data (one array/file), not hard-coded JSX, so
  real products drop in cleanly.

## Product sections (from the overview)
1. **Challenge Box** — 2 Starter Decks + 2 sets of different-color sleeves.
2. **Display Box** — display boxes.
3. **Starter Deck** — starter decks. (Anchor: `/Products#StarterDeck`)
4. **Sleeves** — colorful sleeves.
5. **Manosphere Booster** — pre-order; Red/Blue pill theme.
6. **Stimulus Booster** — pre-order; "get Money (by any means)" theme.

## Scope
1. Product card component with all seven fields above; quantity
   stepper/textbox; Add to Cart respects the quantity.
2. Cart state shared site-wide (React context or a small store),
   persisted in localStorage so a refresh doesn't empty the cart.
3. `/ShoppingCart` page: line items with image/name/unit cost
   (retail vs member price shown clearly), quantity editable,
   remove item, subtotal. Checkout button present but can end at a
   "checkout coming soon / not wired" state for launch — see
   Decisions.
4. Nav cart badge updates immediately when items are added/removed.
5. Pre-order items (both boosters) are labeled as pre-orders wherever
   they appear, including in the cart.

## Acceptance criteria
- Adding any product with quantity N raises the badge by N and the
  cart page shows the right line and math.
- Cart survives a page refresh.
- Each product section is reachable by anchor
  (`/Products#StarterDeck`, `#Sleeves`, etc.) from the home page.

## Decisions needed from Placido
- **Checkout at launch**: real payments (needs a provider — Stripe —
  and real prices/accounts) or cart-only with checkout disabled?
  The overview asks for cart functionality, not a payment processor;
  recommend cart-only for the Dec 14 launch, payments right after.
- Member pricing: shown to everyone as a comparison (as specced), or
  only applied when a member is signed in? No accounts exist in v1 —
  recommend display-only for launch.

## Out of scope
- Membership signup/payment (Task 05). Real product photography —
  placeholders from the card art for now.
