import type { Metadata } from "next";
import { LocalizedPageHeader } from "@/components/ui/LocalizedPageHeader";
import { StartProjectForm } from "./_components/StartProjectForm";

export const metadata: Metadata = {
  title: "Start a Project",
  description:
    "Request a clear fixed-scope quote for a landing page, personal portfolio, small business website, or website refresh with Origoform.",
  alternates: { canonical: "/start" },
};

export default async function StartPage({
  searchParams,
}: {
  searchParams: Promise<{ service?: string; demo?: string; source?: string; ref?: string }>;
}) {
  const { service, demo, source, ref } = await searchParams;

  return (
    <div className="section-padding">
      <div className="container-main">
        <LocalizedPageHeader pageKey="start" />
        <StartProjectForm
          initialService={service}
          initialDemo={demo}
          initialSource={source || ref}
        />
      </div>
    </div>
  );
}
