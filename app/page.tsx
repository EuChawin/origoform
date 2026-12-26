import type { Metadata } from "next";
import { OrigoHero } from "@/components/home/OrigoHero";
import { DemosPreviewSection } from "@/components/home/DemosPreviewSection";
import { LiveBuildsSection } from "@/components/home/LiveBuildsSection";
import { ServicesOverviewSection } from "@/components/home/ServicesOverviewSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { FounderSpotlightSection } from "@/components/home/FounderSpotlightSection";
import { StartProjectCtaSection } from "@/components/home/StartProjectCtaSection";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <>
      <OrigoHero />
      <DemosPreviewSection />
      <LiveBuildsSection />
      <ServicesOverviewSection />
      <ProcessSection />
      <FounderSpotlightSection />
      <StartProjectCtaSection />
    </>
  );
}
