import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Latest News" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Latest News"
      intro="Updates on the online version, the Kickstarter and more."
      sections={[
        { id: "Kickstarter", heading: "Kickstarter Campaign" },
        { id: "OnlineVersion", heading: "Going Online" },
      ]}
    />
  );
}
