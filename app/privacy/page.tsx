import type { Metadata } from "next";
import { PrivacyContent } from "./_components/PrivacyContent";

export const metadata: Metadata = {
  title: "Privacy Policy (PDPA)",
  description:
    "How Origoform collects, stores, processes, and protects project inquiry details under Thailand's PDPA and international privacy standards.",
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return <PrivacyContent />;
}
