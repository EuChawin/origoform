import { OrigoHero } from "@/components/home/OrigoHero";
import { DemosPreviewSection } from "@/components/home/DemosPreviewSection";
import { ServicesOverviewSection } from "@/components/home/ServicesOverviewSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FounderSpotlightSection } from "@/components/home/FounderSpotlightSection";
import { StartProjectCtaSection } from "@/components/home/StartProjectCtaSection";

export default function HomePage() {
  return (
    <>
      <OrigoHero />
      <DemosPreviewSection />
      <ServicesOverviewSection />
      <ProcessSection />
      <FounderSpotlightSection />
      <StartProjectCtaSection />
    </>
  );
}
