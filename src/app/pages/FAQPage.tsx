import { MessageCircleQuestion } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { FAQSection } from "../components/home/FAQSection";

export default function FAQPage() {
  return (
    <div className="bg-[#F6FBF8]">
      <PageHero
        icon={MessageCircleQuestion}
        eyebrow="Common Questions"
        title="Frequently Asked Questions"
        subtitle="Find answers to common questions about our environmental initiatives, donations, and volunteer programs."
        breadcrumbs={[{ label: "FAQ" }]}
      />
      <FAQSection showHeader={false} />
    </div>
  );
}
