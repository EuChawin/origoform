export const ORIGOFORM_CONFIG = {
  name: "Origoform",
  founderName: "Chawin Phaikeaw",
  founderNameTh: "ชวิน ไพรเขียว",
  founderRole: "Founder & Computer Engineering Student, KMITL",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://origoform.vercel.app"
  ).replace(/\/+$/, ""),
  portfolioUrl: (
    process.env.NEXT_PUBLIC_PORTFOLIO_URL || "https://euchawin.vercel.app"
  ).replace(/\/+$/, ""),
  tagline:
    "First-principles digital products, shaped cleanly — fast, maintainable, and 100% owned by you.",
  location: "Bangkok, Thailand · Working Worldwide",
  /** Switch to hello@origoform.com after registering origoform.com + Cloudflare Email Routing. */
  email: "europhaikeaw@gmail.com",
  /** Set once your Fastwork Thailand seller profile/gig URL is published. */
  fastworkUrl: null as string | null,
  /** Set once your official Origoform LINE OA link / ID is ready. */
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
      "Clean, mobile-ready personal portfolios, CVs, and focused landing pages — shipped fast without clunky website builders.",
    problem:
      "Many students, creators, and founders either have no website at all or rely on generic link-in-bio pages that don't reflect the quality of their work.",
    approach:
      "Every site is custom-built with Next.js and Tailwind CSS — no bloated Wix or WordPress themes — so pages load fast on Thai 4G/5G and stay easy to update. Layout, typography, mobile QA, and deployment are handled directly before you approve the live preview.",
    startingThb: "฿4,500",
    startingUsd: "$250",
    rangeThb: "฿4,500 – ฿9,500",
    rangeUsd: "$250 – $500",
    timeline: "5 – 10 days",
    deliverables: [
      "Clean responsive design (desktop, tablet, mobile)",
      "Modern Next.js & Tailwind CSS build",
      "Email contact form (e.g. Formspree)",
      "Basic SEO metadata & social link preview",
      "Optional light & dark mode toggle",
      "Deployment to Cloudflare / Vercel & full GitHub repo handover",
    ],
    packages: [
      {
        name: "Starter One-Page Site",
        priceThb: "฿4,500 – ฿6,500",
        priceUsd: "$250 – $350",
        timeline: "5 – 7 days",
        summary:
          "Best for a focused product launch, personal profile, or clean link hub that looks sharp on every screen.",
        highlights: [
          "1 custom-structured scrolling page",
          "Contact form & social/action links",
          "Basic SEO & fast static hosting setup",
          "2 rounds of revisions included",
        ],
      },
      {
        name: "Multi-Page Portfolio or Product Site (2–4 Pages)",
        priceThb: "฿7,000 – ฿9,500",
        priceUsd: "$350 – $500",
        timeline: "1 – 2 weeks",
        summary:
          "Ideal for students, designers, freelancers, and startups wanting dedicated pages for work, pricing, about, and contact.",
        highlights: [
          "2–4 clean, consistent pages",
          "Organized project or product showcase",
          "Optional light/dark theme",
          "Full GitHub handover & walkthrough",
        ],
      },
    ],
    goodFit: [
      "Students, freelancers, creators, and founders needing a clean site",
      "Focused one-page product or service launches",
      "People who already have basic text/photos ready (or can share notes)",
    ],
    notAFit: [
      "Full online stores with shopping carts and payment gateways",
      "Custom web apps with complex user accounts or heavy backend logic",
      "Urgent 24-hour rush builds with undecided content",
    ],
  },
  {
    slug: "business-websites",
    number: "02",
    title: "Small Business Websites",
    shortTitle: "Business Sites",
    availability: "Available Now",
    tagline:
      "Clear, trustworthy multi-page websites for small businesses, cafés, clinics, and local studios — easy to read and priced sensibly.",
    problem:
      "Small businesses often only have a Facebook page or an outdated, slow template site that feels awkward on phones and makes it hard for customers to find key info.",
    approach:
      "Simple and complete: clear pages that explain what you do, look trustworthy on mobile, make it easy to message or inquire, and live on hosting you own directly.",
    startingThb: "฿12,000",
    startingUsd: "$600",
    rangeThb: "฿12,000 – ฿25,000",
    rangeUsd: "$600 – $1,200",
    timeline: "2 – 3 weeks",
    deliverables: [
      "4–7 custom responsive pages",
      "Single language included (TH or EN); bilingual add-on available",
      "Inquiry or booking-request form routed to email or spreadsheet",
      "On-page SEO, sitemap & basic analytics",
      "Optional simple content-update setup",
      "Domain connection, deployment & full code handover",
    ],
    packages: [
      {
        name: "Standard Business Site (4–5 Pages)",
        priceThb: "฿12,000 – ฿18,000",
        priceUsd: "$600 – $850",
        timeline: "2 weeks",
        summary:
          "Home, About, Services, Work/Gallery, and Contact — everything a small business needs to look credible online.",
        highlights: [
          "4–5 responsive, fast-loading pages",
          "Inquiry form & LINE / phone / map links",
          "SEO basics & sitemap setup",
          "2 revision rounds included",
        ],
      },
      {
        name: "Business Site + Simple Content Setup (5–7 Pages)",
        priceThb: "฿19,000 – ฿25,000",
        priceUsd: "$900 – $1,200",
        timeline: "2 – 3 weeks",
        summary:
          "For businesses that want a slightly larger site plus an easy way to update text, services, or posts without editing code.",
        highlights: [
          "5–7 pages with consistent layout",
          "Simple editable content setup",
          "Inquiry routing to email / sheet",
          "Short walkthrough on how to update content",
        ],
      },
    ],
    goodFit: [
      "Small businesses, cafés, clinics, tutors, and independent studios",
      "Teams replacing slow, outdated templates with a clean modern site",
      "Clients comfortable sharing their business details, photos, and feedback",
    ],
    notAFit: [
      "Multi-vendor marketplaces, booking engines with live payment splits, or ERPs",
      "Projects needing full brand identity, logo design, or paid ads management",
      "Heavy custom backend systems requiring dedicated 24/7 support",
    ],
  },
  {
    slug: "website-refresh",
    number: "03",
    title: "Website Refresh & Fixes",
    shortTitle: "Refresh & Fixes",
    availability: "Available Now",
    tagline:
      "Polish an existing site that feels dated, breaks on mobile, or just needs clean spacing, faster images, and updated content.",
    problem:
      "Sometimes you don't need a full rebuild — just sharper typography, working mobile layouts, updated copy, and a faster, cleaner first impression.",
    approach:
      "Share your current site link or repository, get a plain-language list of practical fixes, and review a live preview before anything goes public.",
    startingThb: "฿3,500",
    startingUsd: "$180",
    rangeThb: "฿3,500 – ฿10,000",
    rangeUsd: "$180 – $500",
    timeline: "3 – 7 days",
    deliverables: [
      "Layout & typography cleanup for outdated pages",
      "Mobile & tablet responsiveness fixes",
      "Image compression & basic loading-speed cleanup",
      "Updating copy, links, buttons & contact forms",
      "Live preview link before publishing changes",
    ],
    packages: [
      {
        name: "Quick Page & Mobile Cleanup",
        priceThb: "฿3,500 – ฿5,500",
        priceUsd: "$180 – $300",
        timeline: "3 – 5 days",
        summary:
          "Fix awkward mobile spacing, broken links/forms, messy sections, and slow oversized images on 1–2 key pages.",
        highlights: [
          "1–2 key pages cleaned up",
          "Mobile overflow & alignment fixes",
          "Updated links, forms & image sizes",
          "Live preview before launch",
        ],
      },
      {
        name: "Full Visual Refresh (Up to 5 Pages)",
        priceThb: "฿6,000 – ฿10,000",
        priceUsd: "$320 – $500",
        timeline: "5 – 7 days",
        summary:
          "A cohesive visual polish across up to 5 existing pages — better typography, spacing, hierarchy, and updated copy.",
        highlights: [
          "Up to 5 pages refreshed visually",
          "Consistent fonts, colors & button styles",
          "Basic SEO & metadata cleanup",
          "2 revision rounds included",
        ],
      },
    ],
    goodFit: [
      "Sites that look fine on desktop but break or feel cramped on phones",
      "Modern HTML/React/Next.js sites needing a cleaner look without starting over",
      "Founders wanting quick, low-pressure improvements on a tight budget",
    ],
    notAFit: [
      "Legacy enterprise platforms or deeply broken custom PHP/WordPress plugins",
      "Security incident response or payment-system debugging",
      "Sites requiring full backend migrations",
    ],
  },
];

export const ORIGO_ADDONS = [
  {
    name: "Simple Monthly Care",
    priceThb: "฿1,200 – ฿2,500 / mo",
    priceUsd: "$50 – $120 / mo",
    summary:
      "Optional low-key maintenance after launch: small text/photo updates, adding new items or pages, keeping deployments healthy, and quick fixes.",
  },
  {
    name: "Free 15-Min Project Chat",
    priceThb: "Free (15 min)",
    priceUsd: "Free (15 min)",
    summary:
      "A quick, no-pressure chat over email or a short call to talk through what you need and share a plain written quote.",
  },
] as const;

export const ORIGO_PROCESS = [
  {
    step: "01",
    title: "Discovery (15 min)",
    description:
      "Send a short note about what you want to build, your timeline, and your rough budget. Expect a direct reply within 24–48 hours with next steps.",
  },
  {
    step: "02",
    title: "Simple Written Quote",
    description:
      "You get a plain-language scope: which pages are included, timeline, fixed price, and revision limits — no surprise fees.",
  },
  {
    step: "03",
    title: "Live Preview Link",
    description:
      "Once the 50% deposit is set, the site is built and delivered as a real clickable preview link so you can test desktop and phone layouts before final approval.",
  },
  {
    step: "04",
    title: "Launch & Full Handover",
    description:
      "After you approve the live preview and settle the remaining 50%, your domain is connected, deployed to your own hosting account, and the full GitHub repo is handed over.",
  },
] as const;

export const ORIGO_FAQS = [
  {
    q: "Is Origoform an agency or founder-led?",
    a: "Origoform is currently led and engineered directly by founder Chawin Phaikeaw (Computer Engineering student at KMITL, Bangkok). You communicate directly with the person designing, building, and deploying your site — zero account-manager overhead, and structured to grow cleanly as collaborators join.",
  },
  {
    q: "What makes this different from a cheap template freelancer?",
    a: "Instead of reskinning slow drag-and-drop themes full of plugin issues, every site is custom-engineered with Next.js and Tailwind CSS for mobile speed, clean SEO structure, and full GitHub/domain ownership — no lock-in.",
  },
  {
    q: "How do hosting and domain costs work?",
    a: "You own your domain and hosting accounts directly — never locked under ours. For most landing pages, portfolios, and small business sites, free tiers on Cloudflare Pages, Netlify, or Vercel cost $0/mo, leaving just your domain name (~$10–$15/yr).",
  },
  {
    q: "What are your payment terms, methods, and revision limits?",
    a: "Projects follow a simple 50/50 milestone split: 50% deposit to start and 50% only after you approve the live clickable preview before launch. Packages include 2 structured revision rounds. Payment options: PromptPay / Thai bank transfer (with written receipt) for Thailand, or Wise / international bank transfer (with invoice) worldwide.",
  },
  {
    q: "Is bilingual Thai + English included, and what if I don't have finished copy?",
    a: "Base packages include one language (TH or EN). Full bilingual TH+EN switching is available as a +฿3,500 / +$150 add-on (or scoped into Business Site + Simple Content Setup). Share rough bullet points or your Facebook/IG page and we'll organize clear, scannable sections for you to approve.",
  },
  {
    q: "How are timelines managed alongside university?",
    a: "Origoform takes only 1–2 active projects at a time so every build gets proper focus and meets its agreed schedule. Every project starts with a realistic written timeline before you pay a deposit.",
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
    "$850 – $1,200",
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
  "LinkedIn",
  "Instagram / TikTok",
  "GitHub",
  "Referral / Friend",
  "Google / Search",
  "Other",
] as const;
