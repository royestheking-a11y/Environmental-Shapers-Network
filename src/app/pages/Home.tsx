import { HeroSection } from "../components/home/HeroSection";
import { WhoWeAreSection } from "../components/home/WhoWeAreSection";
import { MissionSection } from "../components/home/MissionSection";
import { StatsSection } from "../components/home/StatsSection";
import { CoreProgramsSection } from "../components/home/CoreProgramsSection";
import { ProjectsSection } from "../components/home/ProjectsSection";
import { TestimonialsSection } from "../components/home/TestimonialsSection";
import { PartnersNewsSection } from "../components/home/PartnersNewsSection";
import { FAQSection } from "../components/home/FAQSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <WhoWeAreSection />
      <MissionSection />
      <CoreProgramsSection />
      <ProjectsSection />
      <TestimonialsSection />
      <PartnersNewsSection />
      
      <div className="h-16 lg:h-24 bg-[#F6FBF8]" />
      <FAQSection />
    </main>
  );
}
