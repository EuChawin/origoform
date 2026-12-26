"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { OrigoLogoMark } from "@/components/brand/OrigoLogo";
import { ORIGO_DEMOS, getDemoCopy } from "@/lib/data/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCurrency } from "@/lib/i18n/CurrencyProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function OrigoHero() {
  const { lang } = useLanguage();
  const { marketCurrency } = useCurrency();
  const t = getTranslations(lang).home.hero;
  const [activeIndex, setActiveIndex] = useState(0);
  const activeDemo = ORIGO_DEMOS[activeIndex];
  const activeCopy = getDemoCopy(activeDemo, lang);

  return (
    <section
      className="relative border-b of-grid-bg overflow-x-clip"
      style={{ borderColor: "var(--of-border)" }}
    >
      <div className="container-main py-10 sm:py-14 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* LEFT: Brand Anchor + 3-Second Outcome Headline */}
          <div className="lg:col-span-6 space-y-6">
            <div className="flex flex-wrap items-center gap-3">
              <div
                className="w-11 h-11 flex items-center justify-center border shrink-0"
                style={{
                  backgroundColor: "var(--of-surface)",
                  borderColor: "var(--of-border-strong)",
                }}
              >
                <OrigoLogoMark
                  size={26}
                  inkColor="var(--of-ink)"
                  accentColor="var(--of-accent)"
                  title="Origoform Origin Axis"
                />
              </div>
              <div
                className="inline-flex items-center gap-2 px-3 py-1.5 border whitespace-nowrap"
                style={{
                  backgroundColor: "var(--of-surface)",
                  borderColor: "var(--of-border)",
                }}
              >
                <span className="live-dot shrink-0" aria-hidden="true" />
                <span
                  className="font-mono text-[10px] sm:text-[11px] uppercase tracking-[0.1em] font-semibold"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {t.badge}
                </span>
              </div>
            </div>

            <h1
              className="font-display font-bold text-[2.2rem] sm:text-[3.1rem] xl:text-[3.65rem] leading-[1.06] tracking-[-0.035em]"
              style={{ color: "var(--of-ink)" }}
            >
              {t.title}
            </h1>

            <p
              className="text-body-lg max-w-xl leading-relaxed"
              style={{ color: "var(--of-ink-2)" }}
            >
              {t.subtitle}
            </p>

            <div className="flex flex-wrap items-center gap-3 pt-1">
              <Link href="/demos" className="btn-primary">
                {t.primaryCta}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <Link href="/services" className="btn-ghost">
                {t.secondaryCta}
              </Link>
            </div>

            {/* Crisp architectural spec ledger */}
            <dl
              className="grid grid-cols-1 sm:grid-cols-3 border-t border-l mt-4"
              style={{ borderColor: "var(--of-border)" }}
            >
              {t.specs.map((spec) => (
                <div
                  key={spec.k}
                  className="p-3.5 border-r border-b"
                  style={{
                    borderColor: "var(--of-border)",
                    backgroundColor: "var(--of-surface)",
                  }}
                >
                  <dt
                    className="font-mono text-[10px] uppercase tracking-[0.1em] mb-1"
                    style={{ color: "var(--of-accent)" }}
                  >
                    {spec.k}
                  </dt>
                  <dd
                    className="text-[13px] font-semibold leading-snug"
                    style={{ color: "var(--of-ink)" }}
                  >
                    {spec.v}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* RIGHT: Interactive 4-Demo Live Browser Stage (desktop + compact mobile proof) */}
          <div className="lg:col-span-6">
            <div
              className="border shadow-of-panel overflow-hidden"
              style={{
                backgroundColor: "var(--of-surface)",
                borderColor: "var(--of-border-strong)",
              }}
            >
              {/* Browser top bar */}
              <div
                className="flex items-center justify-between gap-2 px-4 py-2.5 border-b"
                style={{
                  borderColor: "var(--of-border)",
                  backgroundColor: "var(--of-surface-2)",
                }}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span
                    className="w-2.5 h-2.5 rounded-full shrink-0"
                    style={{ backgroundColor: "var(--of-border-strong)" }}
                    aria-hidden="true"
                  />
                  <span
                    className="font-mono text-[11px] truncate"
                    style={{ color: "var(--of-ink-2)" }}
                  >
                    origoform.com{activeDemo.route}
                  </span>
                </div>
                <span className="of-badge of-badge-accent shrink-0">
                  {lang === "th" ? "ตัวอย่าง" : "CONCEPT"} {activeDemo.number}/04
                </span>
              </div>

              {/* Interactive switcher tabs */}
              <div
                role="tablist"
                aria-label={lang === "th" ? "เลือกดูเว็บตัวอย่าง" : "Select concept demo preview"}
                className="grid grid-cols-2 sm:grid-cols-4 border-b"
                style={{ borderColor: "var(--of-border)" }}
              >
                {ORIGO_DEMOS.map((demo, idx) => {
                  const active = idx === activeIndex;
                  return (
                    <button
                      key={demo.slug}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setActiveIndex(idx)}
                      className={cn(
                        "px-3 py-2.5 min-h-[44px] text-left border-r last:border-r-0 transition-colors",
                        active ? "font-semibold" : "hover:bg-[var(--of-surface-2)]"
                      )}
                      style={{
                        borderColor: "var(--of-border)",
                        backgroundColor: active ? "var(--of-surface)" : "var(--of-bg)",
                        color: active ? "var(--of-accent)" : "var(--of-ink-2)",
                        boxShadow: active ? "inset 0 -2px 0 var(--of-accent)" : undefined,
                      }}
                    >
                      <span className="font-mono text-[10px] block opacity-75">
                        {demo.number}
                      </span>
                      <span className="text-[12px] block truncate">{demo.name}</span>
                    </button>
                  );
                })}
              </div>

              {/* Active Demo Visual Frame */}
              <Link
                href={activeDemo.route}
                className="block relative aspect-[16/10] w-full overflow-hidden group"
                style={{ backgroundColor: "var(--of-surface-2)" }}
              >
                {activeDemo.coverImage ? (
                  <Image
                    src={activeDemo.coverImage}
                    alt={`${activeDemo.name} — ${activeCopy.categoryLabel}`}
                    fill
                    priority={activeIndex === 0}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                ) : (
                  <div
                    className="w-full h-full flex flex-col justify-between p-6"
                    style={{
                      background: "linear-gradient(145deg, #090C12 0%, #111D38 65%, #172B54 100%)",
                      color: "#F8FAFC",
                    }}
                  >
                    <div className="flex items-center justify-between font-mono text-[11px] text-slate-300">
                      <span>kestrel.app / launch</span>
                      <span className="text-blue-300">SaaS Demo</span>
                    </div>
                    <div className="grid grid-cols-3 gap-3 my-auto">
                      {[
                        { l: "Trials", v: "148", d: "+24%" },
                        { l: "Retention", v: "96%", d: "Stable" },
                        { l: "Reply", v: "11m", d: "SLA" },
                      ].map((m) => (
                        <div
                          key={m.l}
                          className="border border-white/15 bg-white/[0.06] p-3"
                        >
                          <p className="font-mono text-[10px] text-slate-400 uppercase">{m.l}</p>
                          <p className="font-display text-xl sm:text-2xl font-bold text-white">{m.v}</p>
                          <p className="font-mono text-[10px] text-blue-300">{m.d}</p>
                        </div>
                      ))}
                    </div>
                    <div className="h-1.5 bg-white/10">
                      <div className="h-full w-4/5 bg-blue-500" />
                    </div>
                  </div>
                )}

                <div
                  className="absolute inset-x-0 bottom-0 p-4 flex items-end justify-between gap-3"
                  style={{
                    background:
                      "linear-gradient(to top, rgba(9,12,18,0.88) 0%, rgba(9,12,18,0.45) 60%, transparent 100%)",
                  }}
                >
                  <div className="min-w-0">
                    <p className="font-sans text-[11px] uppercase tracking-[0.06em] font-semibold text-blue-300 mb-0.5 tabular-nums">
                      {activeCopy.categoryLabel} ·{" "}
                      {marketCurrency === "THB"
                        ? `${activeDemo.startingThb}+`
                        : `${activeDemo.startingUsd}+`}
                    </p>
                    <p className="font-display text-lg font-bold text-white truncate">
                      {activeDemo.name}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1 px-3 py-1.5 text-[11px] font-semibold bg-white text-[#0B0F17] shrink-0">
                    {lang === "th" ? "เปิดดูเว็บ" : "Open"}
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </span>
                </div>
              </Link>

              {/* Micro proof caption footer */}
              <div
                className="px-4 py-2.5 flex items-center justify-between gap-2 text-[11px] font-mono border-t"
                style={{
                  borderColor: "var(--of-border)",
                  backgroundColor: "var(--of-surface)",
                  color: "var(--of-ink-3)",
                }}
              >
                <span className="truncate">
                  {lang === "th"
                    ? "แบรนด์สมมติ · ลองกดใช้งานได้จริง"
                    : "Fictional concept brand · Fully interactive"}
                </span>
                <Link
                  href="/demos"
                  className="font-semibold shrink-0 hover:underline"
                  style={{ color: "var(--of-accent)" }}
                >
                  {lang === "th" ? "ดูครบทั้ง 4 เว็บ →" : "All 4 →"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
