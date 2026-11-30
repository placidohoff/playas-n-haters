import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Terms of Use" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Terms of Use"
      intro="The rules for using this site and the store. Final terms to be written before launch."
      sections={[
        { id: "Store", heading: "Orders & Payments" },
        { id: "Membership", heading: "Membership" },
        { id: "Tournaments", heading: "Tournaments & Giveaways" },
      ]}
    />
  );
}
