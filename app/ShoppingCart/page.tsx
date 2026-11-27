import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Shopping Cart" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Shopping Cart"
      intro="Your cart is empty."
      sections={[]}
    />
  );
}
