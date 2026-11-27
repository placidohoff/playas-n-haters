import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Products" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Products"
      intro="Shop decks, boxes, sleeves and pre-order boosters."
      sections={[{ id: "ChallengeBox", heading: "Challenge Box" }, { id: "DisplayBox", heading: "Display Box" }, { id: "StarterDeck", heading: "Starter Deck" }, { id: "Sleeves", heading: "Sleeves" }, { id: "ManosphereBooster", heading: "Manosphere Booster" }, { id: "StimulusBooster", heading: "Stimulus Booster" }]}
    />
  );
}
