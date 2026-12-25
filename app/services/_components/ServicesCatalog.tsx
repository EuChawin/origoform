"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check, ChevronDown, Minus } from "lucide-react";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCurrency } from "@/lib/i18n/CurrencyProvider";
import { getTranslations } from "@/lib/i18n/translations";
import {
  getLocalizedAddons,
  getLocalizedFaqs,
  getLocalizedProcess,
  getLocalizedServices,
} from "@/lib/i18n/localized";
import { cn } from "@/lib/utils";

export function ServicesCatalog() {
  const { lang } = useLanguage();
  const { currency, setCurrency, marketCurrency } = useCurrency();
  const t = getTranslations(lang).services;
  const services = getLocalizedServices(lang);
  const addons = getLocalizedAddons(lang);
  const process = getLocalizedProcess(lang);
  const faqs = getLocalizedFaqs(lang);

  // Allow comparing multiple FAQs open at once
  const [openFaqs, setOpenFaqs] = useState<Record<number, boolean>>({ 0: true });

  const toggleFaq = (idx: number) =>
    setOpenFaqs((prev) => ({ ...prev, [idx]: !prev[idx] }));

  const renderPrice = (thb: string, usd: string) => {
    if (currency === "THB") return thb;
    if (currency === "USD") return usd;
    if (thb === usd) return thb;
    return `${thb} · ${usd}`;
  };

  return (
    <>
      <div
        className="flex flex-wrap items-center justify-between gap-4 mb-6 pb-6 border-b"
        style={{ borderColor: "var(--of-border)" }}
      >
        <p className="text-body-sm max-w-xl" style={{ color: "var(--of-ink-2)" }}>
          {t.intro}
        </p>
        <Link
          href={`/start?currency=${marketCurrency.toLowerCase()}`}
          className="btn-primary text-sm lg:hidden"
        >
          {t.requestQuote}
          <ArrowRight size={14} aria-hidden="true" />
        </Link>
      </div>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-8">
        <p className="text-caption font-mono max-w-xl" style={{ color: "var(--of-ink-3)" }}>
          {t.pricingMarketNote}
        </p>
        <div
          className="inline-flex items-center p-0.5 border self-start sm:self-auto"
          style={{ background: "var(--of-surface)", borderColor: "var(--of-border-strong)" }}
          role="group"
          aria-label={t.currencyLabel}
        >
          {(
            [
              { id: "THB", label: t.currencies.THB },
              { id: "USD", label: t.currencies.USD },
              { id: "both", label: t.currencies.both },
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
      </div>

      <div className="space-y-8 mb-16">
        {services.map((service) => (
          <article
            key={service.slug}
            className="border p-6 md:p-9"
            style={{
              background: "var(--of-surface)",
              borderColor: "var(--of-border-strong)",
            }}
          >
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
              <div className="lg:col-span-5 flex flex-col">
                <div className="flex flex-wrap items-center gap-2.5 mb-4">
                  <span
                    className="font-mono text-caption font-semibold"
                    style={{ color: "var(--of-accent)" }}
                  >
                    {service.number}
                  </span>
                  <span className="of-badge of-badge-success">
                    {lang === "th" ? "เปิดรับงาน" : service.availability}
                  </span>
                  <span className="font-mono text-caption" style={{ color: "var(--of-ink-3)" }}>
                    {service.timeline}
                  </span>
                </div>

                <h2
                  className="font-display font-bold text-h2 leading-tight mb-3"
                  style={{ color: "var(--of-ink)" }}
                >
                  {service.title}
                </h2>
                <p
                  className="text-body leading-relaxed mb-6"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {service.tagline}
                </p>

                <div
                  className="border p-5 mb-6"
                  style={{ background: "var(--of-bg)", borderColor: "var(--of-border)" }}
                >
                  <p
                    className="font-mono text-[10px] uppercase tracking-[0.1em] mb-1"
                    style={{ color: "var(--of-ink-3)" }}
                  >
                    {t.startingRange}
                  </p>
                  <p
                    className="font-display font-bold text-[1.5rem] leading-tight tabular-nums"
                    style={{ color: "var(--of-ink)" }}
                  >
                    {renderPrice(service.rangeThb, service.rangeUsd)}
                  </p>
                </div>

                <div className="flex flex-wrap gap-3 mt-auto">
                  <Link
                    href={`/start?service=${service.slug}&currency=${marketCurrency.toLowerCase()}`}
                    className="btn-primary text-sm"
                  >
                    {t.requestQuote}
                    <ArrowRight size={14} aria-hidden="true" />
                  </Link>
                  <Link href={`/services/${service.slug}`} className="btn-ghost text-sm">
                    {t.fullScopeFit}
                  </Link>
                </div>
              </div>

              <div
                className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-6 lg:border-l lg:pl-10"
                style={{ borderColor: "var(--of-border)" }}
              >
                <div>
                  <p className="section-label mb-4">{t.includedDeliverables}</p>
                  <ul className="space-y-3">
                    {service.deliverables.map((item) => (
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
                </div>

                <div className="flex flex-col gap-3">
                  <p className="section-label mb-1">{t.typicalPackages}</p>
                  {service.packages.map((pkg) => (
                    <div
                      key={pkg.name}
                      className="border p-4"
                      style={{ background: "var(--of-bg)", borderColor: "var(--of-border)" }}
                    >
                      <p
                        className="text-body-sm font-semibold mb-1"
                        style={{ color: "var(--of-ink)" }}
                      >
                        {pkg.name}
                      </p>
                      <p
                        className="font-mono text-caption font-semibold tabular-nums mb-1.5"
                        style={{ color: "var(--of-accent)" }}
                      >
                        {renderPrice(pkg.priceThb, pkg.priceUsd)}
                      </p>
                      <p
                        className="text-caption leading-relaxed"
                        style={{ color: "var(--of-ink-2)" }}
                      >
                        {pkg.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>
        ))}
      </div>

      <section className="mb-16">
        <p className="section-label mb-3">{t.addonsLabel}</p>
        <h2 className="font-display font-bold text-h2 mb-6" style={{ color: "var(--of-ink)" }}>
          {t.addonsHeading}
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-2 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          {addons.map((addon) => (
            <div
              key={addon.name}
              className="border-r border-b p-7 flex flex-col justify-between"
              style={{
                background: "var(--of-surface)",
                borderColor: "var(--of-border)",
              }}
            >
              <div>
                <h3 className="font-display font-bold text-h3 mb-2" style={{ color: "var(--of-ink)" }}>
                  {addon.name}
                </h3>
                <p
                  className="text-body-sm leading-relaxed mb-5"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {addon.summary}
                </p>
              </div>
              <p className="font-mono text-lg font-semibold tabular-nums" style={{ color: "var(--of-accent)" }}>
                {renderPrice(addon.priceThb, addon.priceUsd)}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 pt-12 border-t" style={{ borderColor: "var(--of-border)" }}>
        <p className="section-label mb-3">{t.termsLabel}</p>
        <h2 className="font-display font-bold text-h2 mb-6" style={{ color: "var(--of-ink)" }}>
          {t.termsHeading}
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-2 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          {t.termsCards.map((card, idx) => (
            <div
              key={card.title}
              className="border-r border-b p-7"
              style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}
            >
              <span
                className="font-mono text-caption font-semibold block mb-2"
                style={{ color: "var(--of-accent)" }}
              >
                {String(idx + 1).padStart(2, "0")}
              </span>
              <h3 className="font-display font-bold text-h3 mb-2.5" style={{ color: "var(--of-ink)" }}>
                {card.title}
              </h3>
              <p className="text-body-sm leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                {card.body}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 pt-12 border-t" style={{ borderColor: "var(--of-border)" }}>
        <div
          className="border p-7 md:p-9 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
          style={{
            background: "var(--of-surface)",
            borderColor: "var(--of-border-strong)",
          }}
        >
          <div className="max-w-2xl">
            <span className="of-badge of-badge-accent mb-3">
              {lang === "th"
                ? "รับจำนวนจำกัด · เสนอราคาตามโปรเจกต์"
                : "Limited Inquiry Slots · Custom Scope"}
            </span>
            <h2 className="font-display font-bold text-h2 mb-2.5" style={{ color: "var(--of-ink)" }}>
              {lang === "th"
                ? "โปรเจกต์เว็บแอป และต้นแบบระบบ AI เฉพาะทาง"
                : "Custom Technical & AI Prototypes"}
            </h2>
            <p
              className="text-body-sm md:text-body leading-relaxed"
              style={{ color: "var(--of-ink-2)" }}
            >
              {lang === "th"
                ? "นอกจากเว็บไซต์ธุรกิจ เรายังเปิดรับปรึกษาและสร้างต้นแบบเว็บแอปขนาดเล็ก แดชบอร์ด หรือระบบอัตโนมัติเชื่อม API / AI เป็นกรณีพิเศษตามคิวว่าง โดยอ้างอิงพื้นฐานวิศวกรรมคอมพิวเตอร์และงาน ML ที่ทำจริง"
                : "Beyond marketing websites, Origoform occasionally takes on small custom web apps, internal dashboards, or API/AI workflow prototypes — scoped individually based on availability."}
            </p>
          </div>
          <Link
            href={`/start?service=other&currency=${marketCurrency.toLowerCase()}`}
            className="btn-ghost whitespace-nowrap shrink-0 self-start lg:self-center"
          >
            {lang === "th" ? "คุยรายละเอียดโปรเจกต์" : "Discuss a Prototype"}
            <ArrowRight size={14} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <section className="mb-16 pt-12 border-t" style={{ borderColor: "var(--of-border)" }}>
        <p className="section-label mb-3">{t.scopeLabel}</p>
        <h2 className="font-display font-bold text-h2 mb-6" style={{ color: "var(--of-ink)" }}>
          {t.scopeHeading}
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-2 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          <div
            className="border-r border-b p-7"
            style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}
          >
            <p className="text-body-sm font-semibold mb-4" style={{ color: "var(--of-ink)" }}>
              {t.scopeYesTitle}
            </p>
            <ul className="space-y-2.5">
              {t.scopeYes.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-sm"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  <Check size={14} aria-hidden="true" className="mt-1 shrink-0" style={{ color: "var(--of-success)" }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div
            className="border-r border-b p-7"
            style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}
          >
            <p className="text-body-sm font-semibold mb-4" style={{ color: "var(--of-ink)" }}>
              {t.scopeNoTitle}
            </p>
            <ul className="space-y-2.5">
              {t.scopeNo.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2.5 text-body-sm"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  <Minus size={14} aria-hidden="true" className="mt-1 shrink-0" style={{ color: "var(--of-ink-3)" }} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mb-16 pt-12 border-t" style={{ borderColor: "var(--of-border)" }}>
        <p className="section-label mb-3">{t.processLabel}</p>
        <h2 className="font-display font-bold text-h2 mb-6" style={{ color: "var(--of-ink)" }}>
          {t.processHeading}
        </h2>
        <div
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 border-t border-l"
          style={{ borderColor: "var(--of-border)" }}
        >
          {process.map((p) => (
            <div
              key={p.step}
              className="border-r border-b p-6"
              style={{ background: "var(--of-surface)", borderColor: "var(--of-border)" }}
            >
              <span className="font-mono text-caption font-semibold" style={{ color: "var(--of-accent)" }}>
                {p.step}
              </span>
              <h3 className="font-display font-bold text-lg mt-2 mb-2" style={{ color: "var(--of-ink)" }}>
                {p.title}
              </h3>
              <p className="text-body-sm leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                {p.description}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="mb-16 pt-12 border-t" style={{ borderColor: "var(--of-border)" }}>
        <p className="section-label mb-3">{t.faqLabel}</p>
        <h2 className="font-display font-bold text-h2 mb-6" style={{ color: "var(--of-ink)" }}>
          {t.faqHeading}
        </h2>
        <div
          className="border-t max-w-3xl"
          style={{ borderColor: "var(--of-border)" }}
        >
          {faqs.map((faq, idx) => {
            const isOpen = Boolean(openFaqs[idx]);
            return (
              <div
                key={faq.q}
                className="border-b"
                style={{ borderColor: "var(--of-border)" }}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => toggleFaq(idx)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${idx}`}
                    className="w-full py-5 min-h-[52px] text-left flex items-center justify-between gap-4 hover:text-[var(--of-accent)] transition-colors"
                  >
                    <span className="text-body font-semibold" style={{ color: "var(--of-ink)" }}>
                      {faq.q}
                    </span>
                    <ChevronDown
                      size={16}
                      aria-hidden="true"
                      className={cn(
                        "shrink-0 transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      style={{ color: "var(--of-accent)" }}
                    />
                  </button>
                </h3>
                {isOpen && (
                  <div
                    id={`faq-panel-${idx}`}
                    className="pb-5 text-body-sm leading-relaxed max-w-2xl"
                    style={{ color: "var(--of-ink-2)" }}
                  >
                    {faq.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      <div
        className="border p-8 md:p-12 text-center"
        style={{
          background: "#0B0F17",
          borderColor: "#242E42",
          color: "#F1F5F9",
        }}
      >
        <h2 className="font-display font-bold text-h2 mb-3 text-white">
          {t.closingHeading}
        </h2>
        <p className="text-body mb-7 max-w-lg mx-auto text-slate-300">
          {t.closingBody}
        </p>
        <Link
          href={`/start?currency=${marketCurrency.toLowerCase()}`}
          className="btn-primary"
        >
          {t.closingCta}
          <ArrowRight size={15} aria-hidden="true" />
        </Link>
      </div>
    </>
  );
}
