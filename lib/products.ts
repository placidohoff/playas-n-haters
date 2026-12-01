// Store catalog. Placeholder names, copy and prices until the real ones are
// supplied (see context/products-page.md). Prices are in cents to keep cart
// math exact.

export type Product = {
  /** also the section anchor on /Products, e.g. /Products#StarterDeck */
  id: string;
  name: string;
  /** short line under the name */
  tagline: string;
  description: string;
  /** what's in the box */
  contents: string[];
  retail: number;
  member: number;
  /** boosters are pre-order only until release */
  preorder?: boolean;
};

export const products: Product[] = [
  {
    id: "ChallengeBox",
    name: "Challenge Box",
    tagline: "Everything two players need to throw down.",
    description:
      "Two ready-to-play Starter Decks plus two sets of card sleeves in different colors, so you and your opponent never mix up whose cards are whose.",
    contents: ["2 × 50-card Starter Decks", "2 × sleeve sets (60 ct), different colors", "Quick-start rules"],
    retail: 3999,
    member: 3399,
  },
  {
    id: "DisplayBox",
    name: "Display Box",
    tagline: "A full box of boosters for your shop or your crew.",
    description:
      "A sealed counter display of booster packs. Lorem ipsum dolor sit amet, built for stores, tournaments and anyone who opens packs by the stack.",
    contents: ["24 booster packs", "10 cards per pack", "Counter-ready display tray"],
    retail: 11999,
    member: 9999,
  },
  {
    id: "StarterDeck",
    name: "Starter Deck",
    tagline: "Ready to play, right out of the box.",
    description:
      "A legal 50-card deck with ice, whips, homeys and honeys to get you in the game today. Customize it with boosters as your collection grows.",
    contents: ["50-card ready-to-play deck", "Rules sheet", "Deck box"],
    retail: 1499,
    member: 1299,
  },
  {
    id: "Sleeves",
    name: "Sleeves",
    tagline: "Protect the flex.",
    description:
      "Colorful matte card sleeves sized for Playas & Haters cards. Consectetur adipiscing elit, pick a color and keep your deck looking fresh.",
    contents: ["60 sleeves per pack", "Matte finish", "Assorted colors"],
    retail: 799,
    member: 649,
  },
  {
    id: "ManosphereBooster",
    name: "Manosphere Booster",
    tagline: "Red pill or blue pill? Choose your side.",
    description:
      "The first themed booster set. Ten cards built around the red pill / blue pill split. Pre-order now and it ships on release day.",
    contents: ["10 cards per pack", "1 guaranteed rare", "Red/Blue pill theme"],
    retail: 499,
    member: 399,
    preorder: true,
  },
  {
    id: "StimulusBooster",
    name: "Stimulus Booster",
    tagline: "Get the money. By any means.",
    description:
      "A themed booster set all about the bag. Ten cards of hustles, schemes and come-ups. Pre-order now and it ships on release day.",
    contents: ["10 cards per pack", "1 guaranteed rare", "Money theme"],
    retail: 499,
    member: 399,
    preorder: true,
  },
];

export const productsById = new Map(products.map((p) => [p.id, p]));

export const formatPrice = (cents: number) =>
  `$${(cents / 100).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

/** Largest quantity one line in the cart can hold. */
export const MAX_QTY = 99;
