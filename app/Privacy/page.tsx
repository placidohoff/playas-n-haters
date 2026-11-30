import type { Metadata } from "next";
import PlaceholderPage from "@/components/PlaceholderPage";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function Page() {
  return (
    <PlaceholderPage
      title="Privacy Policy"
      intro="How we handle your information. Final policy to be written before launch."
      sections={[
        { id: "Collect", heading: "What We Collect" },
        { id: "Use", heading: "How We Use It" },
        { id: "Cookies", heading: "Cookies" },
        { id: "Contact", heading: "Questions" },
      ]}
    />
  );
}
