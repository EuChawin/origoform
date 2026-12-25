"use client";

import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Check, Minus } from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { ORIGO_DEMOS, getDemoCopy } from "@/lib/data/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCurrency } from "@/lib/i18n/CurrencyProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedServiceBySlug } from "@/lib/i18n/localized";
import { cn } from "@/lib/utils";

const RELEVANT_DEMO_SLUGS: Record<string, string[]> = {
  "business-websites": ["morrow-cafe", "maison-aura", "forma-studio"],
  "landing-pages": ["kestrel"],
  "website-refresh": ["morrow-cafe", "forma-studio", "kestrel"],
};

export function ServiceDetailContent({ slug }: { slug: string }) {
  const { lang } = useLanguage();
  const { currency, setCurrency, marketCurrency } = useCurrency();
  const t = getTranslations(lang);
  const service = getLocalizedServiceBySlug(slug, lang);

  if (!service) return null;

  const relevantDemoSlugs = RELEVANT_DEMO_SLUGS[service.slug] || [];
  const relevantDemos = ORIGO_DEMOS.filter((d) => relevantDemoSlugs.includes(d.slug));

  const renderPrice = (thb: string, usd: string) => {
    if (currency === "THB") return thb;
    if (currency === "USD") return usd;
    if (thb === usd) return thb;
    return `${thb} · ${usd}`;
  };

  return (
    <div className="section-padding">
      <div className="container-main">
        <Link
          href="/services"
          className="inline-flex items-center gap-2 text-body-sm font-medium mb-8 transition-colors hover:text-[var(--of-accent)]"
          style={{ color: "var(--of-ink-3)" }}
        >
          <ArrowLeft size={14} aria-hidden="true" /> {t.services.detail.backToServices}
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 mb-14">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 mb-4">
              <span
                className="font-mono text-caption font-semibold"
                style={{ color: "var(--of-accent)" }}
              >
                {service.number}
              </span>
              <span className="of-badge of-badge-success">
                {lang === "th" ? "เปิดรับงาน" : service.availability}
              </span>
            </div>
            <h1
              className="font-display font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.06] tracking-[-0.03em] mb-4"
              style={{ color: "var(--of-ink)" }}
            >
              {service.title}
            </h1>
            <p
              className="text-body-lg leading-relaxed max-w-2xl"
              style={{ color: "var(--of-ink-2)" }}
            >
              {service.tagline}
            </p>
          </div>

          <aside className="lg:col-span-4">
            <div
              className="border p-6"
              style={{
                background: "var(--of-surface)",
                borderColor: "var(--of-border-strong)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-3">
                <p className="section-label">{t.services.detail.startingRange}</p>
                <div
                  className="inline-flex items-center p-0.5 border"
                  style={{ background: "var(--of-bg)", borderColor: "var(--of-border)" }}
                  role="group"
                  aria-label={t.services.currencyLabel}
                >
                  {(["THB", "USD"] as const).map((code) => (
                    <button
                      key={code}
                      type="button"
                      aria-pressed={marketCurrency === code}
                      onClick={() => setCurrency(code)}
                      className={cn(
                        "px-2.5 min-h-[38px] text-[11px] font-mono font-semibold transition-colors",
                        marketCurrency !== code && "text-[var(--of-ink-2)] hover:text-[var(--of-ink)]"
                      )}
                      style={
                        marketCurrency === code
                          ? { backgroundColor: "var(--of-ink)", color: "var(--of-bg)" }
                          : undefined
                      }
                    >
                      {code}
                    </button>
                  ))}
                </div>
              </div>
              <p
                className="font-display font-bold text-[1.75rem] leading-tight tabular-nums mb-2"
                style={{ color: "var(--of-ink)" }}
              >
                {renderPrice(service.rangeThb, service.rangeUsd)}
              </p>
              <p
                className="text-caption leading-relaxed mb-5"
                style={{ color: "var(--of-ink-3)" }}
              >
                {t.services.pricingMarketNote}
              </p>
              <div
                className="flex justify-between text-body-sm py-3 border-t border-b mb-4"
                style={{ borderColor: "var(--of-border)" }}
              >
                <span style={{ color: "var(--of-ink-2)" }}>
                  {t.services.detail.typicalTimeline}
                </span>
                <span className="font-mono font-semibold" style={{ color: "var(--of-ink)" }}>
                  {service.timeline}
                </span>
              </div>
              <ul className="space-y-1.5 text-caption mb-5" style={{ color: "var(--of-ink-2)" }}>
                <li>• {lang === "th" ? "แบ่งจ่าย 50/50 หลังตรวจลิงก์พรีวิว" : "50/50 split · PromptPay / Bank / Wise"}</li>
                <li>• {lang === "th" ? "รวมรอบแก้ไขงาน 2 รอบชัดเจน" : "2 structured revision rounds included"}</li>
                <li>• {lang === "th" ? "เป็นเจ้าของโดเมนและโค้ด 100%" : "100% GitHub & domain ownership"}</li>
              </ul>
              <Link
                href={`/start?service=${service.slug}&currency=${marketCurrency.toLowerCase()}`}
                className="btn-primary w-full justify-center"
              >
                {t.services.requestQuote}
                <ArrowRight size={14} aria-hidden="true" />
              </Link>
              <p
                className="text-caption text-center mt-3 font-mono"
                style={{ color: "var(--of-ink-3)" }}
              >
                {t.services.detail.freeChatNote}
              </p>
            </div>
          </aside>
        </div>

        <div
          className="grid grid-cols-1 md:grid-cols-2 border-t border-l mb-14"
          style={{ borderColor: "var(--of-border)" }}
        >
          <div className="p-7 border-r border-b" style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}>
            <p className="section-label mb-3">{t.services.detail.problemLabel}</p>
            <p className="text-body-lg leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
              {service.problem}
            </p>
          </div>
          <div className="p-7 border-r border-b" style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}>
            <p className="section-label mb-3">{t.services.detail.approachLabel}</p>
            <p className="text-body-lg leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
              {service.approach}
            </p>
          </div>
        </div>

        <section className="mb-14">
          <p className="section-label mb-3">{t.services.detail.packagesLabel}</p>
          <h2 className="font-display font-bold text-h2 mb-6" style={{ color: "var(--of-ink)" }}>
            {t.services.detail.packagesHeading}
          </h2>
          <div
            className="grid grid-cols-1 md:grid-cols-2 border-t border-l"
            style={{ borderColor: "var(--of-border)" }}
          >
            {service.packages.map((pkg) => (
              <div
                key={pkg.name}
                className="border-r border-b p-7 flex flex-col"
                style={{
                  background: "var(--of-surface)",
                  borderColor: "var(--of-border)",
                }}
              >
                <div className="flex flex-wrap items-baseline justify-between gap-2 mb-2">
                  <h3 className="font-display font-bold text-h3" style={{ color: "var(--of-ink)" }}>
                    {pkg.name}
                  </h3>
                  <span className="font-mono text-caption" style={{ color: "var(--of-ink-3)" }}>
                    {pkg.timeline}
                  </span>
                </div>
                <p
                  className="font-mono text-body-sm font-semibold tabular-nums mb-4"
                  style={{ color: "var(--of-accent)" }}
                >
                  {renderPrice(pkg.priceThb, pkg.priceUsd)}
                </p>
                <p
                  className="text-body-sm leading-relaxed mb-5"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {pkg.summary}
                </p>
                <ul className="space-y-2 mt-auto">
                  {pkg.highlights.map((h) => (
                    <li
                      key={h}
                      className="flex items-start gap-2.5 text-body-sm"
                      style={{ color: "var(--of-ink-2)" }}
                    >
                      <Check size={14} aria-hidden="true" className="mt-1 shrink-0" style={{ color: "var(--of-accent)" }} />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section
          className="grid grid-cols-1 md:grid-cols-3 border-t border-l mb-14"
          style={{ borderColor: "var(--of-border)" }}
        >
          <div className="border-r border-b p-6" style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}>
            <p className="section-label mb-4">{t.services.detail.deliverablesLabel}</p>
            <ul className="space-y-2.5">
              {service.deliverables.map((d) => (
                <li
                  key={d}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  <Check size={14} aria-hidden="true" className="mt-1 shrink-0" style={{ color: "var(--of-accent)" }} />
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-r border-b p-6" style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}>
            <p className="section-label mb-4">{t.services.detail.goodFitLabel}</p>
            <ul className="space-y-2.5">
              {service.goodFit.map((g) => (
                <li
                  key={g}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  <Check size={14} aria-hidden="true" className="mt-1 shrink-0" style={{ color: "var(--of-success)" }} />
                  <span>{g}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="border-r border-b p-6" style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}>
            <p className="section-label mb-4">{t.services.detail.notFitLabel}</p>
            <ul className="space-y-2.5">
              {service.notAFit.map((n) => (
                <li
                  key={n}
                  className="flex items-start gap-2 text-body-sm"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  <Minus size={14} aria-hidden="true" className="mt-1 shrink-0" style={{ color: "var(--of-ink-3)" }} />
                  <span>{n}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {relevantDemos.length > 0 && (
          <section className="mb-14 pt-12 border-t" style={{ borderColor: "var(--of-border)" }}>
            <p className="section-label mb-3">
              {lang === "th" ? "ตัวอย่างเว็บไซต์ที่เกี่ยวข้อง" : "RELEVANT LIVE DEMOS"}
            </p>
            <h2 className="font-display font-bold text-h2 mb-3" style={{ color: "var(--of-ink)" }}>
              {lang === "th"
                ? "ลองกดดูสไตล์งานจริงที่ใกล้เคียง"
                : "Explore live concept demos for this service."}
            </h2>
            <p className="text-body-sm mb-8" style={{ color: "var(--of-ink-2)" }}>
              {lang === "th"
                ? "เว็บตัวอย่างแนวคิดแบรนด์สมมติที่เปิดใช้งานได้จริง ไม่ใช่งานลูกค้าจริง"
                : "Interactive fictional concept sites you can click through right now — not paid client engagements."}
            </p>
            <div className="grid grid-cols-1 md:grid-cols-3 border-t border-l" style={{ borderColor: "var(--of-border)" }}>
              {relevantDemos.map((demo) => {
                const copy = getDemoCopy(demo, lang);
                return (
                  <Link
                    key={demo.slug}
                    href={demo.route}
                    className="group border-r border-b flex flex-col transition-colors hover:bg-[var(--of-surface)]"
                    style={{ borderColor: "var(--of-border)" }}
                  >
                    <div
                      className="relative aspect-[16/10] w-full overflow-hidden border-b"
                      style={{ background: "var(--of-surface-2)", borderColor: "var(--of-border)" }}
                    >
                      {demo.coverImage ? (
                        <Image
                          src={demo.coverImage}
                          alt={demo.name}
                          fill
                          sizes="(max-width: 768px) 100vw, 33vw"
                          className="object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      ) : (
                        <div
                          className="w-full h-full flex flex-col justify-between p-5"
                          style={{
                            background: "linear-gradient(145deg, #090C12 0%, #111D38 65%, #172B54 100%)",
                            color: "#F8FAFC",
                          }}
                        >
                          <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
                            <span>kestrel.app</span>
                            <span className="text-blue-300">SaaS Launch</span>
                          </div>
                          <div className="grid grid-cols-3 gap-2 my-2">
                            {[
                              { l: "Trials", v: "148" },
                              { l: "Retention", v: "96%" },
                              { l: "Reply", v: "11m" },
                            ].map((s) => (
                              <div key={s.l} className="p-2 bg-white/[0.06] border border-white/15">
                                <p className="text-[10px] font-mono text-slate-400">{s.l}</p>
                                <p className="font-display text-base font-bold text-white">{s.v}</p>
                              </div>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <div className="p-5 flex-1 flex flex-col">
                      <span className="of-badge of-badge-accent self-start mb-2.5">
                        {copy.categoryLabel}
                      </span>
                      <h3
                        className="font-display font-bold text-lg mb-1.5 group-hover:text-[var(--of-accent)] transition-colors"
                        style={{ color: "var(--of-ink)" }}
                      >
                        {demo.name}
                      </h3>
                      <p
                        className="text-body-sm line-clamp-2"
                        style={{ color: "var(--of-ink-2)" }}
                      >
                        {copy.tagline}
                      </p>
                    </div>
                  </Link>
                );
              })}
              {service.slug === "landing-pages" && (
                <a
                  href={ORIGOFORM_CONFIG.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group border-r border-b p-6 flex flex-col justify-between transition-colors hover:bg-[var(--of-surface)]"
                  style={{ borderColor: "var(--of-border)" }}
                >
                  <div>
                    <span className="of-badge of-badge-neutral mb-3">
                      {lang === "th" ? "เว็บจริงที่ใช้งานอยู่" : "Live Build Benchmark"}
                    </span>
                    <h3
                      className="font-display font-bold text-lg mb-2 group-hover:text-[var(--of-accent)] transition-colors"
                      style={{ color: "var(--of-ink)" }}
                    >
                      {lang === "th" ? "พอร์ตโฟลิโอส่วนตัวของผู้ก่อตั้ง" : "Founder's Personal Portfolio"}
                    </h3>
                    <p
                      className="text-body-sm leading-relaxed"
                      style={{ color: "var(--of-ink-2)" }}
                    >
                      {lang === "th"
                        ? "ดูโครงสร้างหน้าเว็บพอร์ตโฟลิโอจริงที่ใช้ Next.js รองรับ 2 ภาษา และโหมดสว่าง/มืด"
                        : "Inspect a multi-page Next.js site deployed in production with bilingual EN/TH and CMS support."}
                    </p>
                  </div>
                  <span className="btn-text text-sm mt-5">
                    {lang === "th" ? "เปิดดูพอร์ตผู้ก่อตั้ง" : "Open Live Site"}
                    <ArrowUpRight size={13} aria-hidden="true" />
                  </span>
                </a>
              )}
            </div>
          </section>
        )}

        <section
          className="border p-8 md:p-10 text-center"
          style={{ background: "#0B0F17", borderColor: "#242E42", color: "#F1F5F9" }}
        >
          <h2 className="font-display font-bold text-h2 mb-3 text-white">
            {lang === "th" ? "พร้อมเริ่มโปรเจกต์นี้หรือยังครับ?" : "Ready to scope your website?"}
          </h2>
          <p className="text-body mb-6 max-w-lg mx-auto text-slate-300">
            {lang === "th"
              ? "ส่งรายละเอียดสั้น ๆ มาได้เลย เราจะตอบกลับพร้อมขอบเขตงานและใบเสนอราคาชัดเจนภายใน 24–48 ชั่วโมง"
              : "Share a quick note about your site and timeline. Expect a clear written scope and fixed quote within 24–48 hours."}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link
              href={`/start?service=${service.slug}&currency=${marketCurrency.toLowerCase()}`}
              className="btn-primary"
            >
              {t.services.requestQuote}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
            <Link
              href="/demos"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-[3px] font-semibold text-sm border border-slate-700 text-slate-100 hover:border-blue-400 hover:text-white transition-colors"
            >
              {lang === "th" ? "ดูตัวอย่างเว็บไซต์จริง" : "Explore Live Demos"}
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
