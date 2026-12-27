import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "55f31cd4006dfb193ba5b8bcd771b500",
  worker: defineWorker({
    name: "origoform",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-26",
    domains: ["origoform.com", "www.origoform.com"],
    observability: {
      enabled: true,
      traces: {
        enabled: true,
      },
    },
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: [
        "/*",
        "!/_next/static/*",
        "!/*/_next/static/*",
        "!/images/*",
        "!/brand/*",
        "!/opengraph-image.png",
        "!/favicon.ico",
        "!/favicon.svg",
        "!/favicon-48x48.png",
        "!/favicon-96x96.png",
        "!/icon-192.png",
        "!/icon-512.png",
        "!/apple-touch-icon.png",
        "!/site.webmanifest",
      ],
    },
    env: {
      ASSETS: bindings.assets(),
      NEXT_PUBLIC_SITE_URL: bindings.text("https://origoform.com"),
      NEXT_PUBLIC_PORTFOLIO_URL: bindings.text("https://portfolio.euchawin.workers.dev"),
      NEXT_PUBLIC_SUPABASE_URL: bindings.text("https://brnxzdmkwmxpxdloihiq.supabase.co"),
    },
  }),
});
