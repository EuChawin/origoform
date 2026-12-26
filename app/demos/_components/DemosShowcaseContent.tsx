"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import { ORIGO_DEMOS, getDemoCopy, type DemoCategory } from "@/lib/data/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCurrency } from "@/lib/i18n/CurrencyProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

function KestrelPreviewThumbnail() {
  return (
    <div
      className="w-full h-full flex flex-col justify-between p-6 md:p-8"
      style={{
        background: "linear-gradient(145deg, #090C12 0%, #111D38 65%, #172B54 100%)",
        color: "#F8FAFC",
      }}
    >
      <div className="flex items-center justify-between text-[11px] font-mono text-slate-300">
        <span className="inline-flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-blue-400" />
          kestrel.app / workspace
        </span>
        <span className="px-2 py-0.5 border border-blue-400/30 bg-blue-500/20 text-blue-200">
          LIVE PREVIEW
        </span>
      </div>

      <div className="grid grid-cols-3 gap-3 my-4">
        {[
          { label: "Active Trials", value: "148", delta: "+24%" },
          { label: "Renewal Risk", value: "4", delta: "-38%" },
          { label: "Avg. Reply", value: "11m", delta: "Fast" },
        ].map((stat) => (
          <div
            key={stat.label}
            className="p-3.5 border border-white/15 bg-white/[0.05]"
          >
            <p className="text-[10px] font-mono uppercase tracking-wider text-slate-400 mb-1">
              {stat.label}
            </p>
            <p className="font-display text-xl font-bold text-white tabular-nums">{stat.value}</p>
            <p className="text-[11px] text-blue-300 font-mono mt-0.5">{stat.delta}</p>
          </div>
        ))}
      </div>

      <div className="border border-white/15 bg-white/[0.04] p-4 space-y-2.5">
        {[
          { name: "Northstar Logistics", pct: "88%", status: "Healthy" },
          { name: "Siam Cloud Retail", pct: "72%", status: "Watching" },
          { name: "Banyan Health Ops", pct: "94%", status: "Expanding" },
        ].map((row) => (
          <div key={row.name} className="flex items-center justify-between gap-3 text-xs">
            <span className="text-slate-200 font-medium truncate">{row.name}</span>
            <div className="hidden sm:block flex-1 h-1.5 bg-white/10 overflow-hidden max-w-[140px]">
              <div className="h-full bg-blue-500" style={{ width: row.pct }} />
            </div>
            <span className="font-mono text-[11px] text-blue-300 shrink-0">{row.status}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export function DemosShowcaseContent() {
  const { lang } = useLanguage();
  const { currency, marketCurrency } = useCurrency();
  const t = getTranslations(lang).demos;
  const [filter, setFilter] = useState<"all" | DemoCategory>("all");

  const visibleDemos =
    filter === "all" ? ORIGO_DEMOS : ORIGO_DEMOS.filter((d) => d.category === filter);

  const formatStartPrice = (thb: string, usd: string) => {
    if (currency === "THB") return `${thb}+`;
    if (currency === "USD") return `${usd}+`;
    return `${thb} · ${usd}`;
  };

  return (
    <div className="section-padding">
      <div className="container-main">
        <p className="section-label mb-3">{t.label}</p>
        <h1
          className="font-display font-bold text-[2.25rem] sm:text-[3rem] lg:text-[3.5rem] leading-[1.06] tracking-[-0.03em] mb-4"
          style={{ color: "var(--of-ink)" }}
        >
          {t.title}
        </h1>
        <p
          className="text-body-lg mb-3 max-w-2xl leading-relaxed"
          style={{ color: "var(--of-ink-2)" }}
        >
          {t.subtitle}
        </p>
        <p
          className="text-caption font-mono mb-8 max-w-2xl"
          style={{ color: "var(--of-ink-3)" }}
        >
          {t.disclaimer}
        </p>

        {/* Responsive filter tabs with subtle right-edge scroll fade on mobile */}
        <div
          className="relative mb-10 border-b pb-4"
          style={{ borderColor: "var(--of-border)" }}
        >
          <div
            className="flex flex-wrap gap-2"
            role="group"
            aria-label={lang === "th" ? "กรองประเภทเว็บตัวอย่าง" : "Filter demonstrations"}
          >
            {(
              [
                { id: "all", label: t.filters.all },
                { id: "cafe", label: t.filters.cafe },
                { id: "salon", label: t.filters.salon },
                { id: "service", label: t.filters.service },
                { id: "saas", label: lang === "th" ? "SaaS และเทคโนโลยี" : "SaaS & Tech" },
              ] as const
            ).map((tab) => {
              const active = filter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  aria-pressed={active}
                  onClick={() => setFilter(tab.id)}
                  className={cn(
                    "px-3.5 min-h-[40px] text-xs font-mono font-semibold border transition-colors whitespace-nowrap shrink-0",
                    active
                      ? "text-white"
                      : "hover:border-[var(--of-accent)] hover:text-[var(--of-accent)]"
                  )}
                  style={{
                    backgroundColor: active ? "var(--of-ink)" : "var(--of-surface)",
                    borderColor: active ? "var(--of-ink)" : "var(--of-border)",
                    color: active ? "var(--of-bg)" : "var(--of-ink-2)",
                  }}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Architectural stacked specimens */}
        <div className="space-y-8 mb-16">
          {visibleDemos.map((demo) => {
            const copy = getDemoCopy(demo, lang);
            return (
              <article
                key={demo.slug}
                className="group border overflow-hidden grid grid-cols-1 lg:grid-cols-12 transition-colors hover:border-[var(--of-accent)]"
                style={{
                  background: "var(--of-surface)",
                  borderColor: "var(--of-border-strong)",
                }}
              >
                <div
                  className="lg:col-span-7 relative aspect-[16/10] lg:aspect-auto lg:min-h-[380px] overflow-hidden border-b lg:border-b-0 lg:border-r"
                  style={{
                    background: "var(--of-surface-2)",
                    borderColor: "var(--of-border)",
                  }}
                >
                  {demo.coverImage ? (
                    <Image
                      src={demo.coverImage}
                      alt={`${demo.name} — ${copy.categoryLabel}`}
                      fill
                      sizes="(max-width: 1024px) 100vw, 58vw"
                      className={cn(
                        "object-cover transition-transform duration-500 group-hover:scale-[1.03]",
                        demo.slug === "morrow-cafe" ? "object-[center_65%]" : "object-center"
                      )}
                    />
                  ) : (
                    <KestrelPreviewThumbnail />
                  )}
                  <div
                    className="absolute top-4 left-4 inline-flex items-center gap-2 px-3 py-1 text-[10px] font-mono uppercase tracking-[0.1em] font-semibold"
                    style={{
                      backgroundColor: "rgba(9, 12, 18, 0.86)",
                      color: "#F8FAFC",
                    }}
                  >
                    <span>{demo.number}</span>
                    <span className="opacity-40">/</span>
                    <span>{t.conceptBadge}</span>
                  </div>
                </div>

                <div className="lg:col-span-5 p-6 md:p-8 flex flex-col justify-between">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                      <span className="of-badge of-badge-accent">
                        {copy.categoryLabel}
                      </span>
                      <span
                        className="font-mono text-[11px] font-semibold tabular-nums"
                        style={{ color: "var(--of-ink-2)" }}
                      >
                        {lang === "th" ? "เริ่มต้น " : "From "}
                        {formatStartPrice(demo.startingThb, demo.startingUsd)}
                      </span>
                    </div>

                    <h2
                      className="font-display font-bold text-h2 leading-tight mb-2"
                      style={{ color: "var(--of-ink)" }}
                    >
                      {demo.name}
                    </h2>

                    <p
                      className="text-body-sm font-semibold mb-2.5"
                      style={{ color: "var(--of-ink)" }}
                    >
                      {copy.tagline}
                    </p>

                    <p
                      className="text-body-sm leading-relaxed mb-5"
                      style={{ color: "var(--of-ink-2)" }}
                    >
                      {copy.description}
                    </p>

                    <div className="flex items-center justify-between gap-3 mb-5 pb-4 border-b" style={{ borderColor: "var(--of-border)" }}>
                      <div className="flex items-center gap-1.5">
                        <span
                          className="font-mono text-[10px] uppercase tracking-wider mr-1"
                          style={{ color: "var(--of-ink-3)" }}
                        >
                          {t.paletteLabel}
                        </span>
                        {demo.palette.map((swatch) => (
                          <span
                            key={swatch.hex}
                            title={`${swatch.name} (${swatch.hex})`}
                            className="w-4 h-4 border shrink-0"
                            style={{
                              backgroundColor: swatch.hex,
                              borderColor: "var(--of-border-strong)",
                            }}
                          />
                        ))}
                      </div>
                      <span className="font-mono text-[10px]" style={{ color: "var(--of-ink-3)" }}>
                        {demo.typography}
                      </span>
                    </div>

                    <ul className="space-y-2 mb-6">
                      {copy.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-body-sm"
                          style={{ color: "var(--of-ink-2)" }}
                        >
                          <Check
                            size={14}
                            aria-hidden="true"
                            className="mt-1 shrink-0"
                            style={{ color: "var(--of-accent)" }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div
                    className="flex flex-wrap items-center gap-3 pt-5 border-t"
                    style={{ borderColor: "var(--of-border)" }}
                  >
                    <Link href={demo.route} className="btn-primary text-sm">
                      {t.openDemo}
                      <ArrowRight size={14} aria-hidden="true" />
                    </Link>
                    <Link
                      href={`${demo.startUrl}&currency=${marketCurrency.toLowerCase()}`}
                      className="btn-ghost text-sm"
                    >
                      {t.requestSimilar}
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div
          className="border p-8 md:p-12 text-center"
          style={{
            background: "#0B0F17",
            borderColor: "#242E42",
            color: "#F1F5F9",
          }}
        >
          <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-blue-400 mb-3">
            {t.ctaLabel}
          </p>
          <h2 className="font-display font-bold text-h2 text-white mb-3">
            {t.ctaHeading}
          </h2>
          <p className="text-body mb-7 max-w-lg mx-auto text-slate-300">
            {t.ctaBody}
          </p>
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/start" className="btn-primary">
              {t.ctaPrimary}
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
            <Link
              href="/services"
              className="inline-flex items-center justify-center gap-2 px-5 py-3 min-h-[44px] rounded-[3px] font-semibold text-sm border border-slate-700 text-slate-100 hover:border-blue-400 hover:text-white transition-colors"
            >
              {t.ctaSecondary}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
