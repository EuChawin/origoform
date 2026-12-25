import type { MetadataRoute } from "next";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${ORIGOFORM_CONFIG.siteUrl}/sitemap.xml`,
  };
}
