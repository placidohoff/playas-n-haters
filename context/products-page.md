## Products (URL: /Products) | (Label: Products)
This is our store where each Section shows the items for sale.  Each section displays the following info:
Image, Name, Short Description, Retail Cost, Member Cost,  Quatity textbox, and an "Add to Cart" button.


### Sections
Challenge Box - Info to purhcase 2 Starter Decks plus 2 sets of different color card sleeves.

Display Box - Info to purchase Display Boxes

Starter Deck - Info to purchase Starter Decks

Sleeves - Info to purchase colorful sleeves

Manosphere Booster - Info to pre-order this booster with theme of Red/Blue pill.

Stimulus Booster - Info to pre-order boosters with a theme to get Money (by any means).  


### Implementation
Branch `feature/products-page`. Follows the task brief in `context/review/03-products-and-cart.md`.

#### Products page (`/Products`)
- **One section per product**, in the order listed above. Each section's `id` is the product id, so `/Products#StarterDeck`, `#Sleeves` and the others all land on the right product. Tested with `#Sleeves`.
- **Each section shows:**
  - image
  - name, plus a one-line tagline
  - short description
  - "what's in the box" tags
  - **Retail** price
  - **Member** price, with "save $X"
  - a **quantity box** with − / + buttons
  - **Add to Cart** (on the boosters it says **Pre-order**)
- After adding, a message appears: "Added 3 × Starter Deck. View cart »". Screen readers announce it.
- Above the products: a "Become a member »" link, and quick-jump links to each product. Pre-order items are marked in the jump links.
- **Layout:**
  - Phone: the art stacks above the details.
  - From `md` (768px): side by side, alternating art left / art right down the page.
- **Pre-orders:** both boosters carry a "Pre-order" badge, a "PRE-ORDER" stamp on their art, and a Pre-order button. In the cart they show "Pre-order · ships on release".

#### Shopping cart (`/ShoppingCart`)
- **One row per product:**
  - image
  - name (links back to the product)
  - unit price, retail and member
  - editable quantity
  - line total
  - remove (× on desktop, "Remove" on phones)
- **Order summary:**
  - number of items and subtotal
  - shipping: "Calculated at checkout"
  - **member subtotal**, plus "Members save $X on this order. Join »"
  - when the cart has pre-orders: "Pre-order items ship on release day…"
- **Checkout is disabled**, with "Online checkout is coming soon." This follows the brief's recommendation: cart only for launch, real payments (e.g. Stripe) after.
- "Keep shopping" and "Empty cart" links. An empty cart shows a "Shop Products" button.
- While the saved cart loads, the page shows a placeholder instead of briefly flashing "Your cart is empty".

#### Cart state
- New file `lib/cart.ts`:
  - The cart is shared site-wide and saved in the browser (localStorage key `pnh-cart`), so it survives a refresh and stays in sync across tabs.
  - Any component reads it with `useCart()`, which returns `{ lines, count, ready }`. No wrapper component is needed.
  - Changes go through `addToCart`, `setQty`, `removeFromCart` and `clearCart`.
  - The quantity on each line is capped at 99. Saved entries for products that no longer exist are dropped.
- **Header badge** (`components/SiteHeader.tsx`): shows the live item count and updates the moment something is added or removed. Shows "99+" above 99.

#### Data
- New file `lib/products.ts`: the whole catalog lives in one array, so real products can drop in without touching the page.
  - Fields per product: id/anchor, name, tagline, description, contents, retail, member, preorder.
  - Prices are stored in cents to keep the math exact. `formatPrice()` turns them into dollars.
- **All placeholder prices:**

| Product | Retail | Member |
|---|---|---|
| Challenge Box | $39.99 | $33.99 |
| Display Box (24 packs) | $119.99 | $99.99 |
| Starter Deck | $14.99 | $12.99 |
| Sleeves (60 ct) | $7.99 | $6.49 |
| Manosphere Booster | $4.99 | $3.99 |
| Stimulus Booster | $4.99 | $3.99 |

- **Member pricing is for display only.** Everyone sees both prices, and the cart subtotal uses retail. There are no member accounts yet, so nothing can apply the member price at checkout. The brief recommends this for launch.

#### New components
- `components/ProductSection.tsx`: one product on the Products page.
- `components/QuantityInput.tsx`: the quantity box with − / + buttons. You can also type a number; it's kept between 1 and 99. Used on both the product page and the cart.
- `components/CartView.tsx`: the cart contents and order summary.

#### Placeholder art (`components/BannerArt.tsx`)
Same style as the rest of the site, keyed by product id:
- **Challenge Box** (redesigned after the first review):
  - a dark retail box with the gold "CHALLENGE" logo
  - its front is a split blue-vs-red "versus" panel: two face-up cards (ICE and WHIP) angled at each other, with a gold "VS" burst between them
  - a gold strip reading "2 DECKS + 2 SLEEVE SETS"
  - beside the box, the two starter decks it contains: one in blue sleeves, one in red
  - The box is a fixed dark color, so it stands out in both light and dark mode.
- **Display Box:** a gold tray with a row of booster tops and "24 PACKS".
- **Starter Deck:** the "50 STARTER DECK" stack. This drawing is now shared as `Deck` with the About section's "Build a Deck" art.
- **Sleeves:** a fan of five colored sleeves and a "60 CT" tag.
- **Manosphere / Stimulus:** the existing booster packs (red/blue pill, cash) with a "PRE-ORDER" stamp.

### Checks
- Type-check and lint are clean.
- **End-to-end test in headless Chrome** (a script driving Chrome's debugging protocol, kept outside the repo). All 16 checks passed:
  - badge starts at 0
  - **+** twice then Add to Cart on Starter Deck → badge 3, plus the "Added 3 × Starter Deck" message
  - typing 2 into Manosphere and pre-ordering → badge 5
  - the cart lists both items, with Manosphere marked as a pre-order
  - subtotal $54.95, member subtotal $46.95, "Members save $8.00"
  - refresh → still 5 items
  - **+** on Starter Deck in the cart and removing Manosphere → badge 4, subtotal $59.96, Manosphere gone
  - Empty cart → the empty state, badge 0
  - `/Products#Sleeves` scrolls to the Sleeves section
- **Screenshots:**
  - Products at 1280px dark and 520px light
  - Cart at 1280px and 520px
- One fix after the first pass: the "60 CT" stamp sat too close to the faded edge of the art, so it was moved inward.
- The redesigned Challenge Box art was checked in dark and light through a temporary preview route (`app/zz-art`, since deleted).

### Still to decide
- Real products, prices and photos. Swap them in `lib/products.ts`.
- Payments provider and when checkout goes live. The Checkout button is in place but disabled.
- Whether signed-in members should actually be charged the member price. That needs member accounts first.