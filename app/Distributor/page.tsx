import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Distributors" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Distributors"
      intro="Benefits and requirements for official distributors."
      sections={[
        { id: "Benefits", heading: "Benefits" },
        { id: "Requirements", heading: "Requirements" },
        { id: "Apply", heading: "Apply" },
      ]}
    />
  );
}
