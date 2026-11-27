import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Members" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Members"
      intro="Membership benefits and sign-up."
      sections={[{ id: "Benefits", heading: "Benefits" }, { id: "Join", heading: "Join" }]}
    />
  );
}
