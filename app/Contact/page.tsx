import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Contact Us" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Contact Us"
      intro="Questions about an order, the game or working with us."
      sections={[
        { id: "Support", heading: "Order Support" },
        { id: "Shipping", heading: "Shipping & Returns" },
        { id: "Press", heading: "Press" },
        { id: "Wholesale", heading: "Wholesale & Distributors" },
      ]}
    />
  );
}
