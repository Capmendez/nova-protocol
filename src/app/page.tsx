import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/sections/HeroSection";
import { ProblemSection } from "@/components/sections/ProblemSection";
import { SolutionSection } from "@/components/sections/SolutionSection";
import { FeaturesSection } from "@/components/sections/FeaturesSection";
import { UseCasesSection } from "@/components/sections/UseCasesSection";
import { HowItWorksSection } from "@/components/sections/HowItWorksSection";
import { CTAFooterSection } from "@/components/sections/CTAFooterSection";

export default function Home() {
  return (
    <div className="relative min-h-full bg-[#0a0a0a]">
      <Navigation />
      <HeroSection />
      <ProblemSection />
      <SolutionSection />
      <FeaturesSection />
      <UseCasesSection />
      <HowItWorksSection />
      <CTAFooterSection />
    </div>
  );
}
