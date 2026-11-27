import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "How to Play" };

export default function Page() {
  return (
    <PlaceholderPage
      title="How to Play"
      intro="Everything you need to build a deck and run the table."
      sections={[{ id: "Overview", heading: "The Game" }, { id: "DeckConstruction", heading: "Deck Construction" }, { id: "CardDescription", heading: "Card Description" }, { id: "HowToPlay", heading: "How to Play" }, { id: "TeamRules", heading: "Team Rules" }]}
    />
  );
}
