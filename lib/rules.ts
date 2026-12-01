// Rules page content. The real rulebook hasn't been supplied yet, so most of
// this is placeholder copy (see context/rules-page.md). Swap the text here;
// the page layout reads everything from these arrays.

export const overview = {
  title: "The Game",
  body: [
    "Playas & Haters is the first urban social trading card game. Instead of a board, you play with decks of illustrated cards: jewelry, rides, gear, homeys and honeys.",
    "Stack up points with every flex. Every flex invites a hater. Be the top Playa at the table and eliminate the competition.",
  ],
  facts: [
    { label: "Players", value: "2–4" },
    { label: "Deck", value: "50 cards" },
    { label: "Ages", value: "Mature" },
    { label: "Play time", value: "20–40 min" },
  ],
};

export type DeckRule = { rule: string; detail: string };

export const deckRules: DeckRule[] = [
  { rule: "Exactly 50 cards", detail: "No more, no less. Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { rule: "No more than 3 copies of any card", detail: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua." },
  { rule: "Balance flex and defense", detail: "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris." },
  { rule: "Boosters can be mixed in", detail: "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore." },
  { rule: "Sleeves are allowed", detail: "Excepteur sint occaecat cupidatat non proident, as long as they all match." },
];

/** Numbered callouts on the card diagram. `n` matches the marker on the card. */
export const cardParts: { n: number; name: string; detail: string }[] = [
  { n: 1, name: "Card name", detail: "What the card is called. Lorem ipsum dolor sit amet." },
  { n: 2, name: "Type gem", detail: "The color tells you the card's type at a glance. Consectetur adipiscing elit." },
  { n: 3, name: "Artwork", detail: "The flex itself: the ice, the whip, the homey or the honey." },
  { n: 4, name: "Effect", detail: "What happens when you play it, e.g. “Owner gains 3 points.”" },
  { n: 5, name: "Flavor text", detail: "A line of attitude. It doesn't change the game, it just talks trash." },
  { n: 6, name: "Credits", detail: "Who drew it, plus the set and copyright." },
];

export type Step = { title: string; body: string; tip?: string };

/** How to Play stepper. The last step is always the video tutorial placeholder. */
export const steps: Step[] = [
  {
    title: "Set Up",
    body: "Each player shuffles their 50-card deck. Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor.",
    tip: "Decide who goes first however your crew settles things.",
  },
  {
    title: "Draw Your Hand",
    body: "Draw your opening hand. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo.",
  },
  {
    title: "Flex",
    body: "On your turn, play a card to stack points: ice, whips, gear, homeys and honeys. Duis aute irure dolor in reprehenderit.",
    tip: "Every card's effect is printed in its effect box.",
  },
  {
    title: "Hate",
    body: "Haters strike back. Play cards that target another player's flex. Excepteur sint occaecat cupidatat non proident.",
  },
  {
    title: "Keep Score",
    body: "Track points as cards are played and taken away. Sunt in culpa qui officia deserunt mollit anim id est laborum.",
  },
  {
    title: "Win",
    body: "Be the top Playa when the game ends and eliminate the competition. Lorem ipsum dolor sit amet, consectetur.",
  },
];

export const teamRules: { title: string; body: string }[] = [
  { title: "2 vs 2", body: "Partners sit across from each other. Lorem ipsum dolor sit amet, consectetur adipiscing elit." },
  { title: "Shared points", body: "Your crew's points are added together. Sed do eiusmod tempor incididunt ut labore." },
  { title: "Cover your partner", body: "You can play defense for your teammate. Ut enim ad minim veniam, quis nostrud." },
  { title: "Table talk", body: "Lorem ipsum: what partners can and can't say about their hands. Duis aute irure dolor." },
];
