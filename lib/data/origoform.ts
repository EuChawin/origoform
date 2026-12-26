export const ORIGOFORM_CONFIG = {
  name: "Origoform",
  founderName: "Chawin Phaikeaw",
  founderNameTh: "ชวิน ไพรเขียว",
  founderRole: "Founder & Lead Engineer · Computer Engineering, KMITL",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://origoform.com"
  ).replace(/\/+$/, ""),
  portfolioUrl: (
    process.env.NEXT_PUBLIC_PORTFOLIO_URL || "https://portfolio.euchawin.workers.dev"
  ).replace(/\/+$/, ""),
  tagline:
    "Web & product engineering studio built from first principles — fixed scope, fast delivery, and 100% code ownership.",
  location: "Bangkok, Thailand · Working Worldwide",
  /** Switch to hello@origoform.com after registering origoform.com + Cloudflare Email Routing. */
  email: "europhaikeaw@gmail.com",
  fastworkUrl: null as string | null,
  lineUrl: null as string | null,
  lineId: null as string | null,
  responseTime: "24–48 hours",
  socials: {
    linkedin: "https://www.linkedin.com/in/chawin-phaikeaw-510482319/",
    github: "https://github.com/EuChawin",
  },
} as const;

export interface ServicePackage {
  name: string;
  priceThb: string;
  priceUsd: string;
  timeline: string;
  summary: string;
  highlights: string[];
}

export interface OrigoService {
  slug: "landing-pages" | "business-websites" | "website-refresh";
  number: string;
  title: string;
  shortTitle: string;
  availability: "Available Now" | "Custom Proposal";
  tagline: string;
  problem: string;
  approach: string;
  startingThb: string;
  startingUsd: string;
  rangeThb: string;
  rangeUsd: string;
  timeline: string;
  deliverables: string[];
  packages: ServicePackage[];
  goodFit: string[];
  notAFit: string[];
}

export const ORIGO_SERVICES: OrigoService[] = [
  {
    slug: "landing-pages",
    number: "01",
    title: "Portfolios & Landing Pages",
    shortTitle: "Landing Pages",
    availability: "Available Now",
    tagline:
      "High-clarity personal portfolios and product launch pages — engineered in Next.js without slow website builders.",
    problem:
      "Most students, independent professionals, and early founders rely on generic link-in-bio pages or rigid templates that fail to reflect the quality of their work.",
    approach:
      "Every page is custom-built with Next.js and Tailwind CSS for instant mobile loading and straightforward future updates. Layout, responsive QA, SEO metadata, and deployment are handled directly before final approval.",
    startingThb: "฿4,500",
    startingUsd: "$250",
    rangeThb: "฿4,500 – ฿9,500",
    rangeUsd: "$250 – $500",
    timeline: "5 – 10 days",
    deliverables: [
      "Custom responsive layout (desktop, tablet, mobile)",
      "Next.js & Tailwind CSS production build",
      "Inquiry or waitlist form routed to email",
      "SEO metadata, OpenGraph preview & sitemap",
      "Optional light & dark mode",
      "Deployment to Cloudflare / Vercel & full GitHub ownership",
    ],
    packages: [
      {
        name: "Starter One-Page Site",
        priceThb: "฿4,500 – ฿6,500",
        priceUsd: "$250 – $350",
        timeline: "5 – 7 days",
        summary:
          "Built for a focused product launch, personal profile, or clean link hub that converts on desktop and mobile.",
        highlights: [
          "1 custom-structured scrolling page",
          "Contact form & direct action links",
          "Basic SEO & fast static hosting setup",
          "2 structured revision rounds included",
        ],
      },
      {
        name: "Multi-Page Portfolio or Product Site (2–4 Pages)",
        priceThb: "฿7,000 – ฿9,500",
        priceUsd: "$350 – $500",
        timeline: "1 – 2 weeks",
        summary:
          "Dedicated pages for work, pricing, about, and contact — ideal for independent specialists and startups.",
        highlights: [
          "2–4 cohesive, responsive pages",
          "Structured project or product showcase",
          "Optional light/dark theme",
          "Full GitHub handover & walkthrough",
        ],
      },
    ],
    goodFit: [
      "Founders, designers, students, and freelancers needing a credible web presence",
      "Focused single-product or waitlist launch pages",
      "Teams ready to share core text, photos, or rough notes",
    ],
    notAFit: [
      "Full e-commerce stores with shopping carts and payment gateways",
      "Complex SaaS web apps with authentication or heavy backend logic",
      "24-hour rush builds without finalized content",
    ],
  },
  {
    slug: "business-websites",
    number: "02",
    title: "Small Business Websites",
    shortTitle: "Business Sites",
    availability: "Available Now",
    tagline:
      "Credible multi-page websites for SMEs, cafés, clinics, and independent studios — fast on mobile and easy to maintain.",
    problem:
      "Growing businesses often rely solely on social pages or outdated templates that break on phones and make pricing, services, or inquiries harder to find.",
    approach:
      "We structure clear conversion pages, connect direct inquiry or LINE routing, optimize mobile performance, and deploy directly to hosting accounts you own.",
    startingThb: "฿12,000",
    startingUsd: "$600",
    rangeThb: "฿12,000 – ฿25,000",
    rangeUsd: "$600 – $1,200",
    timeline: "2 – 3 weeks",
    deliverables: [
      "4–7 custom responsive pages",
      "Single language included (TH or EN); bilingual add-on available",
      "Inquiry or booking-request form routed to email / sheet",
      "On-page SEO, sitemap & social preview cards",
      "Optional editable content setup (Markdown, Notion, or Supabase CMS)",
      "Domain setup, deployment & full repository handover",
    ],
    packages: [
      {
        name: "Standard Business Site (4–5 Pages)",
        priceThb: "฿12,000 – ฿18,000",
        priceUsd: "$600 – $850",
        timeline: "2 weeks",
        summary:
          "Home, About, Services, Work/Gallery, and Contact — everything a business needs to convert visitors online.",
        highlights: [
          "4–5 responsive, fast-loading pages",
          "Inquiry form & LINE / phone / map links",
          "SEO basics & XML sitemap",
          "2 structured revision rounds included",
        ],
      },
      {
        name: "Business Site + Editable CMS (5–7 Pages)",
        priceThb: "฿19,000 – ฿25,000",
        priceUsd: "$900 – $1,200",
        timeline: "2 – 3 weeks",
        summary:
          "Expanded page structure plus an editable content workflow (Markdown, Notion, or lightweight CMS) so your team can update copy without touching code.",
        highlights: [
          "5–7 pages with consistent layout system",
          "Editable content setup (Markdown / Notion / CMS)",
          "Inquiry routing to email or spreadsheet",
          "Recorded walkthrough for your team",
        ],
      },
    ],
    goodFit: [
      "SMEs, cafés, clinics, advisory practices, and independent studios",
      "Businesses replacing slow, dated templates with a modern stack",
      "Owners ready to share brand materials and review drafts promptly",
    ],
    notAFit: [
      "Multi-vendor marketplaces, live-payment booking engines, or ERPs",
      "Full brand-identity systems, custom illustration, or paid ad buying",
      "Enterprise backends requiring 24/7 on-call SRE support",
    ],
  },
  {
    slug: "website-refresh",
    number: "03",
    title: "Website Refresh & Fixes",
    shortTitle: "Refresh & Fixes",
    availability: "Available Now",
    tagline:
      "Upgrade an existing site with sharper hierarchy, fixed mobile layouts, compressed imagery, and updated content.",
    problem:
      "Not every site needs a ground-up rebuild. Often, tightening typography, fixing phone layouts, shrinking oversized images, and clarifying CTAs delivers an immediate lift.",
    approach:
      "Share your URL or repository for a plain-language audit and fixed quote, then verify every improvement on a live preview link before publishing.",
    startingThb: "฿3,500",
    startingUsd: "$180",
    rangeThb: "฿3,500 – ฿10,000",
    rangeUsd: "$180 – $500",
    timeline: "3 – 7 days",
    deliverables: [
      "Layout, spacing & typography upgrades",
      "Mobile & tablet responsiveness fixes",
      "Image compression (WebP) & speed cleanup",
      "Copy, link, button & contact form fixes",
      "Live preview verification before launch",
    ],
    packages: [
      {
        name: "Quick Page & Mobile Cleanup",
        priceThb: "฿3,500 – ฿5,500",
        priceUsd: "$180 – $300",
        timeline: "3 – 5 days",
        summary:
          "Resolve broken mobile spacing, outdated links/forms, and slow oversized images across 1–2 priority pages.",
        highlights: [
          "1–2 priority pages upgraded",
          "Mobile overflow & alignment fixes",
          "Updated links, forms & WebP images",
          "Live preview approval before launch",
        ],
      },
      {
        name: "Full Visual Refresh (Up to 5 Pages)",
        priceThb: "฿6,000 – ฿10,000",
        priceUsd: "$320 – $500",
        timeline: "5 – 7 days",
        summary:
          "A cohesive typography, spacing, and hierarchy pass across up to 5 existing pages with updated content.",
        highlights: [
          "Up to 5 pages refreshed visually",
          "Consistent type scale, color & CTA system",
          "Metadata & SEO baseline cleanup",
          "2 structured revision rounds included",
        ],
      },
    ],
    goodFit: [
      "Websites that render well on desktop but break on phones",
      "Modern HTML/React/Next.js sites needing a cleaner visual pass",
      "Teams seeking focused, high-ROI fixes on a defined budget",
    ],
    notAFit: [
      "Legacy enterprise monoliths or broken PHP/WordPress plugin stacks",
      "Security incident response or payment-gateway debugging",
      "Full database or backend migrations",
    ],
  },
];

export const ORIGO_ADDONS = [
  {
    name: "Ongoing Care & Iteration",
    priceThb: "฿1,200 – ฿2,500 / mo",
    priceUsd: "$50 – $120 / mo",
    summary:
      "Optional monthly maintenance with a 48-hour response target: minor text/photo updates, new items, dependency checks, and deployment upkeep.",
  },
  {
    name: "15-Min Discovery Chat",
    priceThb: "Free (15 min)",
    priceUsd: "Free (15 min)",
    summary:
      "A focused email, LINE, or call check-in to confirm scope, timeline, and fit — followed by a fixed written quote.",
  },
] as const;

export const ORIGO_PROCESS = [
  {
    step: "01",
    title: "Discovery (15 min)",
    description:
      "Share your goals, page count, and target timeline. Expect a direct reply within 24–48 hours with honest recommendations.",
  },
  {
    step: "02",
    title: "Fixed Written Quote",
    description:
      "Receive exact deliverables, milestone pricing, timeline, revision rounds, and ownership terms in writing before work begins.",
  },
  {
    step: "03",
    title: "Live Preview Approval",
    description:
      "After the 50% deposit, we build and share a clickable preview URL so you can inspect desktop and mobile layouts thoroughly.",
  },
  {
    step: "04",
    title: "Launch & Handover",
    description:
      "Upon approval and the remaining 50% milestone, we connect your domain, deploy to your own hosting, and transfer full GitHub ownership.",
  },
] as const;

export const ORIGO_FAQS = [
  {
    q: "Is Origoform an agency or founder-led?",
    a: "Origoform is founder-led by Chawin Phaikeaw (Computer Engineering, KMITL, Bangkok). You work directly with the engineer designing, coding, and deploying your site — zero account-manager layers, and capped at 1–2 active projects for focused delivery.",
  },
  {
    q: "How do billing, receipts, and payment methods work?",
    a: "Standard projects use a 50/50 split: 50% deposit to start and 50% only after you approve the live preview. Thailand clients pay via PromptPay / Thai bank transfer with a written personal receipt (individual freelancer basis — VAT tax invoices are not currently issued). International clients pay via Wise or bank transfer with an invoice.",
  },
  {
    q: "How do hosting and domain costs work?",
    a: "Domains and hosting remain in your own accounts — never locked under ours. Most marketing sites and portfolios run at $0/mo on Cloudflare Pages, Vercel, or Netlify free tiers, leaving only your domain renewal (~$10–$15/yr).",
  },
  {
    q: "What CMS tool is included in editable business sites?",
    a: "Depending on your team's preference, editable setups use Git-backed Markdown/MDX files, a Notion workspace sync, or a lightweight headless CMS (e.g., Supabase) — paired with a short recorded walkthrough so non-technical staff can update text and items.",
  },
  {
    q: "Is bilingual Thai + English included?",
    a: "Base packages include one language (TH or EN). Full bilingual TH+EN switching is available as a +฿3,500 / +$150 add-on. Share rough notes or social links and we'll help organize clear, scannable copy for approval.",
  },
  {
    q: "How do you manage continuity alongside university?",
    a: "Origoform caps active engagements at 1–2 projects at a time and publishes exact milestone dates upfront in writing. Post-launch sites run on static/edge hosting in your own GitHub and cloud accounts, so you are never trapped or blocked.",
  },
] as const;

export function getServiceBySlug(slug: string): OrigoService | undefined {
  return ORIGO_SERVICES.find((s) => s.slug === slug);
}

export const INQUIRY_BUDGETS = {
  THB: [
    "฿3,500 – ฿6,500",
    "฿7,000 – ฿10,000",
    "฿12,000 – ฿18,000",
    "฿19,000 – ฿25,000",
    "฿25,000+",
    "Not sure yet",
  ],
  USD: [
    "$180 – $350",
    "$350 – $500",
    "$600 – $850",
    "$900 – $1,200",
    "$1,200+",
    "Not sure yet",
  ],
} as const;

export const INQUIRY_TIMELINES = [
  "Within 2 weeks",
  "1 month",
  "1–2 months",
  "Flexible / Exploring",
] as const;

export const INQUIRY_SOURCES = [
  "Founder Portfolio (portfolio.euchawin.workers.dev)",
  "LinkedIn",
  "Instagram / TikTok",
  "GitHub",
  "Referral / Friend",
  "Google / Search",
  "Other",
] as const;
