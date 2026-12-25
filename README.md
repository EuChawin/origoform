# Origoform

Standalone commercial website for **Origoform** — founded by Chawin Phaikeaw (Bangkok, Thailand).

> *Origo* (origin, first principles) + *Form* (structure, tangible shape).

## Tech Stack
- **Next.js 15** (App Router, TypeScript)
- **Tailwind CSS** (warm editorial design system, light/dark mode)
- **Bilingual EN | TH** switching with synced THB / USD pricing
- **Supabase** (`public.inquiries` table shared with personal admin dashboard) + **Formspree** notification fallback
- **Zero Vercel-locked dependencies** — uses `images: { unoptimized: true }` for effortless migration to **Cloudflare Pages / Workers**

## Environment Variables
Copy `.env.example` to `.env.local`:

```env
NEXT_PUBLIC_SITE_URL=https://origoform.vercel.app
NEXT_PUBLIC_PORTFOLIO_URL=https://euchawin.vercel.app
NEXT_PUBLIC_SUPABASE_URL=https://brnxzdmkwmxpxdloihiq.supabase.co
SUPABASE_SERVICE_ROLE_KEY= # optional on Day 1; required to write leads into Supabase /admin/inquiries
FORMSPREE_ENDPOINT=https://formspree.io/f/mpqerpgb
```

## Connecting `origoform.com` & Migrating to Cloudflare
1. Register `origoform.com` on **Cloudflare Registrar** (at-cost pricing, free DNS, free Email Routing for `hello@origoform.com`).
2. Add the same environment variables above in Cloudflare Pages/Workers (and update `NEXT_PUBLIC_SITE_URL=https://origoform.com`).
3. Update `ORIGOFORM_CONFIG.email` in `lib/data/origoform.ts` to `"hello@origoform.com"`.
4. Update `NEXT_PUBLIC_ORIGOFORM_URL=https://origoform.com` in the personal portfolio (`euchawin.vercel.app`) so all links and redirects point to your custom domain.
