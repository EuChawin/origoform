import type { Metadata } from "next";
import { AboutContent } from "./_components/AboutContent";

export const metadata: Metadata = {
  title: "About Origoform",
  description:
    "Why Origoform exists, what the name means (Origo + Form), and how the founder-led Bangkok technology firm operates today.",
};

export default function AboutPage() {
  return <AboutContent />;
}
