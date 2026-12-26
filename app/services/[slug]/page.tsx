import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ORIGO_SERVICES, getServiceBySlug } from "@/lib/data/origoform";
import { ServiceDetailContent } from "./_components/ServiceDetailContent";

export function generateStaticParams() {
  return ORIGO_SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.tagline,
    alternates: { canonical: `/services/${slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  return <ServiceDetailContent slug={slug} />;
}
