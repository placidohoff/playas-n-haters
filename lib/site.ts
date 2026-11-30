// Central place for navigation + section data. Content is placeholder copy
// until real information is supplied (see context/overview.md).

export type NavItem = { href: string; label: string };

export const navItems: NavItem[] = [
  { href: "/", label: "Home" },
  { href: "/Products", label: "Products" },
  { href: "/Rules", label: "Play" },
  { href: "/News", label: "Latest News" },
  { href: "/Members", label: "Members" },
  { href: "/NewPlayers", label: "New to Playas-n-Haters" },
  { href: "/music", label: "Music" },
];

export const cartHref = "/ShoppingCart";

export type Slide = {
  /** anchor id on the destination page */
  anchor: string;
  title: string;
  /** short summary */
  body: string;
};

export type HomeSection = {
  id: string;
  heading: string;
  blurb: string;
  route: string;
  slides: Slide[];
  /**
   * "cards" (default): a row of cards; "banner": one full-width slide at a time;
   * "spotlight": the first slide is featured as a big callout (see `kickstarter`),
   * the rest are listed underneath; "list": a numbered list of rows, with an
   * optional call-to-action panel beside it (see `cta`).
   */
  display?: "cards" | "banner" | "spotlight" | "list";
  /** banner only: eyebrow above each slide's title, e.g. "Announcement" -> "Announcement 2 / 4" */
  itemLabel?: string;
  /** list only: call-to-action panel next to the list */
  cta?: SectionCta;
  /**
   * list only: "start" (default) puts the list on the left and the panel on the
   * right; "end" mirrors it (panel left, list right, numbers on the right).
   * Applies from `lg` up; smaller screens always stack list then panel.
   */
  align?: "start" | "end";
};

export type SectionCta = {
  /** anchor id on the section's route */
  anchor: string;
  title: string;
  body: string;
  /** e.g. a price line; placeholder until real pricing is set */
  note?: string;
  label: string;
};

export const homeSections: HomeSection[] = [
  {
    id: "announcements",
    heading: "Game Announcements",
    display: "banner",
    itemLabel: "Announcement",
    blurb: "Fresh drops, sample cards, tournaments and press — flip through.",
    route: "/Announcement",
    slides: [
      { anchor: "TenKTournament", title: "$10K Tournament", body: "Lorem ipsum dolor sit amet, the biggest table in the city is open for sign-ups." },
      { anchor: "BoosterPacks", title: "New Boosters", body: "Consectetur adipiscing elit. Two new booster themes are on the way." },
      { anchor: "SampleCards", title: "Sample Cards", body: "Sed do eiusmod tempor. Preview a handful of cards before release." },
      { anchor: "PressRelease", title: "Press Release", body: "Ut enim ad minim veniam. Read the official word from the studio." },
    ],
  },
  {
    id: "about",
    heading: "About Playas-n-Haters",
    display: "banner",
    itemLabel: "The Basics",
    blurb: "The first Urban Social Trading Card Game.",
    route: "/Rules",
    slides: [
      { anchor: "Overview", title: "The Game", body: "Play with decks of illustrated cards instead of a board, and collect jewelry, rides, gear, homeys and honeys." },
      { anchor: "DeckConstruction", title: "Build a Deck", body: "Start with a ready-to-play 50-card starter deck, then customize with boosters." },
      { anchor: "TeamRules", title: "Play in Teams", body: "Duis aute irure dolor. Team up and run the table together." },
    ],
  },
  {
    id: "news",
    heading: "Playas-n-Haters News",
    display: "spotlight",
    blurb: "The online version is in development — and you can help build it.",
    route: "/News",
    slides: [
      { anchor: "Kickstarter", title: "Build the online game with us", body: "We're taking Playas-n-Haters online, and we want the players in on it from day one. Back the Kickstarter to shape the cards, the modes and the rules, and get founder-only rewards." },
      { anchor: "OnlineVersion", title: "Going Online", body: "Lorem ipsum dolor sit amet. The digital version of the game is underway." },
    ],
  },
  {
    id: "membership",
    heading: "Membership",
    display: "list",
    blurb: "Members eat first. See what you get for joining.",
    route: "/Members",
    slides: [
      { anchor: "Benefits", title: "Monthly Giveaway", body: "A free booster pack every month, just for being a member." },
      { anchor: "Benefits", title: "Starter & Themed Decks", body: "Member drops of starter and themed decks before anyone else." },
      { anchor: "Benefits", title: "Free Tournament Invites", body: "Your seat at the table is covered. Lorem ipsum dolor sit amet." },
      { anchor: "Benefits", title: "Member Pricing", body: "Pay the member price on everything in the store." },
    ],
    cta: {
      anchor: "Join",
      title: "I want to be a member!",
      body: "Sign up in under a minute and your first booster ships with the next giveaway.",
      note: "$9.99 / month · cancel anytime",
      label: "Join Now",
    },
  },
  {
    id: "distributor",
    heading: "Become a Distributor",
    display: "list",
    align: "end",
    blurb: "Stock the game in your shop and grow with us.",
    route: "/Distributor",
    slides: [
      { anchor: "Benefits", title: "Wholesale Pricing", body: "Buy starter decks, boosters and sleeves at distributor rates." },
      { anchor: "Benefits", title: "Early Access", body: "Get new sets and themed boosters on your shelves before release day." },
      { anchor: "Benefits", title: "Promo Support", body: "Posters, display stands and tournament kits to bring players in." },
      { anchor: "Requirements", title: "What We Look For", body: "Lorem ipsum dolor sit amet — a storefront, a minimum order and a love of the game." },
    ],
    cta: {
      anchor: "Apply",
      title: "Put us on your shelves",
      body: "Tell us about your shop and we'll get back to you with pricing and next steps.",
      note: "Retail shops · game stores · pop-ups",
      label: "Apply Now",
    },
  },
];

/**
 * Kickstarter campaign for the online version. Placeholder numbers until the
 * campaign is live; swap `url` for the real campaign link when there is one.
 */
export type RewardTier = { pledge: number; name: string; perk: string };

export const kickstarter = {
  /** "upcoming" before launch, "live" while it's running, "funded" after */
  status: "upcoming" as "upcoming" | "live" | "funded",
  url: "/News#Kickstarter",
  goal: 50000,
  pledged: 0,
  backers: 0,
  launchLabel: "Launch date coming soon",
  tiers: [
    { pledge: 10, name: "Supporter", perk: "Your name in the online game's credits." },
    { pledge: 35, name: "Founding Playa", perk: "Founder card in your online collection plus a physical starter deck." },
    { pledge: 100, name: "Day One Crew", perk: "Closed beta access, an exclusive booster and everything above." },
  ] satisfies RewardTier[],
};

/* ---------- Footer ---------- */

export type SocialPlatform = "instagram" | "tiktok" | "youtube" | "x" | "facebook";

/** Accounts don't exist yet: swap each `href` for the real profile URL. */
export const socialLinks: { platform: SocialPlatform; label: string; href: string }[] = [
  { platform: "instagram", label: "Instagram", href: "#" },
  { platform: "tiktok", label: "TikTok", href: "#" },
  { platform: "youtube", label: "YouTube", href: "#" },
  { platform: "x", label: "X", href: "#" },
  { platform: "facebook", label: "Facebook", href: "#" },
];

export const footerColumns: { heading: string; links: NavItem[] }[] = [
  {
    heading: "Shop",
    links: [
      { href: "/Products#StarterDeck", label: "Starter Decks" },
      { href: "/Products#ManosphereBooster", label: "Boosters" },
      { href: "/Products#Sleeves", label: "Sleeves" },
      { href: "/Products#ChallengeBox", label: "Challenge Box" },
      { href: cartHref, label: "Cart" },
    ],
  },
  {
    heading: "Play",
    links: [
      { href: "/Rules", label: "How to Play" },
      { href: "/NewPlayers", label: "New Players" },
      { href: "/Rules#TeamRules", label: "Team Rules" },
      { href: "/Announcement#TenKTournament", label: "Tournaments" },
    ],
  },
  {
    heading: "Community",
    links: [
      { href: "/News#Kickstarter", label: "Kickstarter" },
      { href: "/Members", label: "Membership" },
      { href: "/Distributor", label: "Distributors" },
      { href: "/music", label: "Soundtrack" },
      { href: "/Contact", label: "Contact Us" },
    ],
  },
];

export const legalLinks: NavItem[] = [
  { href: "/Privacy", label: "Privacy Policy" },
  { href: "/Terms", label: "Terms of Use" },
  { href: "/Contact#Shipping", label: "Shipping & Returns" },
];
