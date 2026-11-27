import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Music" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Music"
      intro="The official soundtrack from MUSA and Flizz — coming soon."
      sections={[{ id: "ComingSoon", heading: "Coming Soon" }]}
    />
  );
}
