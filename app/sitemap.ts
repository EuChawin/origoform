import type { MetadataRoute } from "next";
import { ORIGOFORM_CONFIG, ORIGO_SERVICES } from "@/lib/data/origoform";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = ORIGOFORM_CONFIG.siteUrl;
  const routes = [
    { path: "", priority: 1.0 },
    { path: "/services", priority: 0.95 },
    { path: "/demos", priority: 0.9 },
    { path: "/start", priority: 0.9 },
    { path: "/about", priority: 0.8 },
    { path: "/privacy", priority: 0.4 },
    { path: "/demos/morrow-cafe", priority: 0.6 },
    { path: "/demos/maison-aura", priority: 0.6 },
    { path: "/demos/forma-studio", priority: 0.6 },
    { path: "/demos/kestrel", priority: 0.6 },
  ].map(({ path, priority }) => ({
    url: `${baseUrl}${path}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "weekly" as const,
    priority,
  }));

  const serviceRoutes = ORIGO_SERVICES.map((service) => ({
    url: `${baseUrl}/services/${service.slug}`,
    lastModified: new Date().toISOString(),
    changeFrequency: "monthly" as const,
    priority: 0.85,
  }));

  return [...routes, ...serviceRoutes];
}
