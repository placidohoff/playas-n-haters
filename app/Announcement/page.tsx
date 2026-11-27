import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Announcements" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Announcements"
      intro="Tournaments, boosters, sample cards and press."
      sections={[{ id: "TenKTournament", heading: "$10K Tournament" }, { id: "BoosterPacks", heading: "Upcoming Boosters" }, { id: "SampleCards", heading: "Sample Cards" }, { id: "PressRelease", heading: "Press Release" }]}
    />
  );
}
