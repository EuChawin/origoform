"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCurrency } from "@/lib/i18n/CurrencyProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { getLocalizedAddons, getLocalizedServices } from "@/lib/i18n/localized";
import { cn } from "@/lib/utils";

export function ServicesOverviewSection() {
  const { lang } = useLanguage();
  const { currency, setCurrency, marketCurrency } = useCurrency();
  const allT = getTranslations(lang);
  const t = allT.home.servicesOverview;
  const servicesT = allT.services;
  const services = getLocalizedServices(lang);
  const addons = getLocalizedAddons(lang);

  const renderPrice = (thb: string, usd: string) => {
    if (currency === "THB") return thb;
    if (currency === "USD") return usd;
    if (thb === usd) return thb;
    return `${thb} · ${usd}`;
  };

  return (
    <section
      className="section-padding border-b"
      style={{
        background: "var(--of-bg)",
        borderColor: "var(--of-border)",
      }}
    >
      <div className="container-main">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-4">
          <div className="max-w-2xl">
            <p className="section-label mb-3">{t.label}</p>
            <h2
              className="font-display font-bold text-h1 tracking-tight mb-3"
              style={{ color: "var(--of-ink)" }}
            >
              {t.headline}
            </h2>
            <p className="text-body-lg leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
              {t.subtitle}
            </p>
          </div>
          <div className="flex flex-col items-start lg:items-end gap-2.5 shrink-0">
            <div
              className="inline-flex items-center p-0.5 border"
              style={{ background: "var(--of-surface)", borderColor: "var(--of-border-strong)" }}
              role="group"
              aria-label={servicesT.currencyLabel}
            >
              {(
                [
                  { id: "THB", label: servicesT.currencies.THB },
                  { id: "USD", label: servicesT.currencies.USD },
                  { id: "both", label: servicesT.currencies.both },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  aria-pressed={currency === opt.id}
                  onClick={() => setCurrency(opt.id)}
                  className={cn(
                    "px-3 min-h-[40px] text-xs font-mono font-semibold transition-colors whitespace-nowrap",
                    currency !== opt.id && "text-[var(--of-ink-2)] hover:text-[var(--of-ink)]"
                  )}
                  style={
                    currency === opt.id
                      ? { backgroundColor: "var(--of-ink)", color: "var(--of-bg)" }
                      : undefined
                  }
                >
                  {opt.label}
                </button>
              ))}
            </div>
            <Link href="/services" className="btn-text shrink-0">
              {t.compareCta}
              <ArrowRight size={14} aria-hidden="true" />
            </Link>
          </div>
        </div>

        <p className="text-caption font-mono mb-8" style={{ color: "var(--of-ink-3)" }}>
          {servicesT.pricingMarketNote}
        </p>

        {/* Architectural 3-column hairline grid */}
        <div
          className="grid grid-cols-1 lg:grid-cols-3 border-t border-l mb-6"
          style={{ borderColor: "var(--of-border)" }}
        >
          {services.map((service, idx) => (
            <article
              key={service.slug}
              className="p-7 md:p-8 border-r border-b flex flex-col transition-colors"
              style={{
                background: idx === 1 ? "var(--of-surface)" : "var(--of-bg)",
                borderColor: "var(--of-border)",
              }}
            >
              <div className="flex items-center justify-between gap-2 mb-5">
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

              <h3
                className="font-display font-bold text-h3 leading-snug mb-3"
                style={{ color: "var(--of-ink)" }}
              >
                {service.title}
              </h3>

              <p
                className="text-body-sm leading-relaxed mb-6"
                style={{ color: "var(--of-ink-2)" }}
              >
                {service.tagline}
              </p>

              <ul className="space-y-2.5 mb-7 flex-1">
                {service.deliverables.slice(0, 4).map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-body-sm"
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

              <div
                className="pt-5 border-t mt-auto"
                style={{ borderColor: "var(--of-border)" }}
              >
                <div className="flex items-baseline justify-between gap-2 mb-4">
                  <div>
                    <p
                      className="font-mono text-[10px] uppercase tracking-[0.1em] mb-1"
                      style={{ color: "var(--of-ink-3)" }}
                    >
                      {t.startingFrom}
                    </p>
                    <p
                      className="font-display font-bold text-[1.4rem] leading-none tabular-nums"
                      style={{ color: "var(--of-ink)" }}
                    >
                      {renderPrice(service.startingThb, service.startingUsd)}
                    </p>
                  </div>
                  <span
                    className="font-mono text-caption tabular-nums"
                    style={{ color: "var(--of-ink-3)" }}
                  >
                    {service.timeline}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <Link href={`/services/${service.slug}`} className="btn-text text-[13px]">
                    {t.detailsScope}
                    <ArrowRight size={13} aria-hidden="true" />
                  </Link>
                  <Link
                    href={`/start?service=${service.slug}&currency=${marketCurrency.toLowerCase()}`}
                    className="text-[13px] font-semibold hover:underline underline-offset-4"
                    style={{ color: "var(--of-ink-2)" }}
                  >
                    {t.requestQuote}
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>

        <div
          className="grid grid-cols-1 lg:grid-cols-2 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          {addons.map((addon) => (
            <div
              key={addon.name}
              className="border-r border-b px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              style={{
                background: "var(--of-surface)",
                borderColor: "var(--of-border)",
              }}
            >
              <div className="min-w-0">
                <p
                  className="text-body-sm font-semibold mb-1"
                  style={{ color: "var(--of-ink)" }}
                >
                  {addon.name}
                </p>
                <p className="text-caption leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                  {addon.summary}
                </p>
              </div>
              <p
                className="font-mono text-body-sm font-semibold tabular-nums shrink-0"
                style={{ color: "var(--of-accent)" }}
              >
                {renderPrice(addon.priceThb, addon.priceUsd)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
