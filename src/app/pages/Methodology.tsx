import { Workflow } from "lucide-react";
import { PageHero } from "../components/layout/PageHero";
import { WhatWeDoSection } from "../components/home/WhatWeDoSection";

export default function Methodology() {
  return (
    <div className="bg-[#F6FBF8]">
      <PageHero
        image="https://images.unsplash.com/photo-1522071820081-009f0129c71c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1600"
        icon={Workflow}
        eyebrow="What We Do"
        title="Our Methodology"
        subtitle="How we move from community voice to measurable impact — the design-thinking cycle behind every ESN program."
        breadcrumbs={[{ label: "Programs", href: "/programs" }, { label: "Our Methodology" }]}
      />
      <WhatWeDoSection />
    </div>
  );
}
