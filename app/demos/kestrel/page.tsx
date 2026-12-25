import type { Metadata } from "next";
import { KestrelDemo } from "@/components/demos/KestrelDemo";

export const metadata: Metadata = {
  title: {
    absolute: "Kestrel — SaaS Product Launch Demo | Origoform",
  },
  description:
    "Fictional B2B SaaS launch landing page concept demonstration designed and built by Origoform.",
};

export default function KestrelDemoPage() {
  return <KestrelDemo />;
}
