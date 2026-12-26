import type { Metadata } from "next";
import { DemosShowcaseContent } from "./_components/DemosShowcaseContent";

export const metadata: Metadata = {
  title: "Website Demonstrations",
  description:
    "Explore four interactive, standalone concept websites built by Origoform: Morrow Café, Maison Aura, FORMA Studio, and Kestrel. Fictional concept projects showcasing design range.",
  alternates: { canonical: "/demos" },
};

export default function DemosPage() {
  return <DemosShowcaseContent />;
}
