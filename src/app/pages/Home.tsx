import { HeroSection } from "../components/home/HeroSection";
import { WhoWeAreSection } from "../components/home/WhoWeAreSection";
import { StatsSection } from "../components/home/StatsSection";
import { TestimonialsSection } from "../components/home/TestimonialsSection";

export default function Home() {
  return (
    <main>
      <HeroSection />
      <StatsSection />
      <WhoWeAreSection />
      <TestimonialsSection />
    </main>
  );
}
