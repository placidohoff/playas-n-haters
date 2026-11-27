import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "New to Playas-n-Haters" };

export default function Page() {
  return (
    <PlaceholderPage
      title="New to Playas-n-Haters"
      intro="Start here if you have never played."
      sections={[]}
    />
  );
}
