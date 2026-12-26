"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  ChevronDown,
  Copy,
  Github,
  Linkedin,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { getDemoBySlug } from "@/lib/data/demos";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { useCurrency } from "@/lib/i18n/CurrencyProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { SAFE_EMAIL_REGEX } from "@/lib/security/validation";
import {
  getLocalizedBudgets,
  getLocalizedSources,
  getLocalizedTimelines,
} from "@/lib/i18n/localized";
import { cn } from "@/lib/utils";

const DEMO_BUSINESS_TYPE_MAP: Record<string, string> = {
  "morrow-cafe": "Café / Restaurant",
  "maison-aura": "Salon / Spa / Clinic",
  "forma-studio": "Studio / Consulting",
  kestrel: "Startup / SaaS Product",
};

const SOURCE_PARAM_MAP: Record<string, string> = {
  portfolio: "Founder Portfolio (portfolio.euchawin.workers.dev)",
  euchawin: "Founder Portfolio (portfolio.euchawin.workers.dev)",
  linkedin: "LinkedIn",
  github: "GitHub",
};

type FieldErrors = Partial<
  Record<"name" | "email" | "project_summary" | "service_type", string>
>;

declare global {
  interface Window {
    turnstile?: {
      render: (
        container: HTMLElement,
        options: {
          sitekey: string;
          callback: (token: string) => void;
          "expired-callback"?: () => void;
          theme?: "light" | "dark" | "auto";
        }
      ) => string;
      reset?: (widgetId?: string) => void;
    };
  }
}

export function StartProjectForm({
  initialService,
  initialDemo,
  initialSource,
}: {
  initialService?: string;
  initialDemo?: string;
  initialSource?: string;
}) {
  const { lang } = useLanguage();
  const { marketCurrency, setMarketCurrency } = useCurrency();
  const allT = getTranslations(lang);
  const t = allT.start;
  const pricingMarketNote = allT.services.pricingMarketNote;
  const serviceOptions = t.serviceOptions;
  const matchedDemo = getDemoBySlug(initialDemo);

  const mappedInitial =
    initialService === "web-development" ? "business-websites" : initialService;
  const validInitial = serviceOptions.some((s) => s.id === mappedInitial)
    ? mappedInitial!
    : "landing-pages";

  const [serviceType, setServiceType] = useState<string>(validInitial);
  const [budgetRange, setBudgetRange] = useState<string>("");
  const [timeline, setTimeline] = useState<string>("1 month");
  const [businessType, setBusinessType] = useState<string>(
    matchedDemo ? DEMO_BUSINESS_TYPE_MAP[matchedDemo.slug] || "" : ""
  );
  const [preferredLanguage, setPreferredLanguage] = useState<string>(
    lang === "th" ? "thai" : "english"
  );
  const langTouchedRef = useRef(false);
  const [referenceUrl, setReferenceUrl] = useState<string>(
    matchedDemo ? `${ORIGOFORM_CONFIG.siteUrl}${matchedDemo.route}` : ""
  );
  const [sourceChannel, setSourceChannel] = useState<string>(
    initialSource ? SOURCE_PARAM_MAP[initialSource.toLowerCase()] || "" : ""
  );
  // Keep optional details collapsed by default so mobile users reach submit faster
  const [showOptionalDetails, setShowOptionalDetails] = useState<boolean>(false);
  const [formState, setFormState] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverError, setServerError] = useState<string | null>(null);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [copied, setCopied] = useState(false);
  const [turnstileToken, setTurnstileToken] = useState<string>("");
  const turnstileRef = useRef<HTMLDivElement | null>(null);
  const lastSubmittedRef = useRef<number>(0);
  const successHeadingRef = useRef<HTMLHeadingElement | null>(null);

  const turnstileSiteKey = process.env.NEXT_PUBLIC_TURNSTILE_SITE_KEY?.trim() || "";

  useEffect(() => {
    if (!langTouchedRef.current) {
      setPreferredLanguage(lang === "th" ? "thai" : "english");
    }
  }, [lang]);

  useEffect(() => {
    if (!turnstileSiteKey || !turnstileRef.current) return;
    const mountWidget = () => {
      if (window.turnstile && turnstileRef.current && turnstileRef.current.childElementCount === 0) {
        window.turnstile.render(turnstileRef.current, {
          sitekey: turnstileSiteKey,
          theme: "auto",
          callback: (token) => setTurnstileToken(token),
          "expired-callback": () => setTurnstileToken(""),
        });
      }
    };
    if (window.turnstile) {
      mountWidget();
      return;
    }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.defer = true;
    script.onload = mountWidget;
    document.head.appendChild(script);
  }, [turnstileSiteKey]);

  useEffect(() => {
    if (formState === "success") {
      successHeadingRef.current?.focus();
    }
  }, [formState]);

  const budgetOptions = getLocalizedBudgets(marketCurrency, lang);
  const timelineOptions = getLocalizedTimelines(lang);
  const sourceOptions = getLocalizedSources(lang);
  const businessTypeLabel =
    t.businessTypeOptions.find((opt) => opt.value === businessType)?.label ?? businessType;

  const handleMarketChange = (next: "THB" | "USD") => {
    setMarketCurrency(next);
    setBudgetRange("");
  };

  const focusFirstError = (nextErrors: FieldErrors) => {
    const order: Array<{ key: keyof FieldErrors; id: string }> = [
      { key: "name", id: "start-name" },
      { key: "email", id: "start-email" },
      { key: "project_summary", id: "start-summary" },
    ];
    for (const item of order) {
      if (nextErrors[item.key]) {
        const el = document.getElementById(item.id);
        if (el) {
          el.scrollIntoView({ behavior: "smooth", block: "center" });
          el.focus({ preventScroll: true });
        }
        break;
      }
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(ORIGOFORM_CONFIG.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard unavailable
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const fd = new FormData(form);

    const name = String(fd.get("name") || "").trim();
    const email = String(fd.get("email") || "").trim();
    const company = String(fd.get("company") || "").trim();
    const contactHandle = String(fd.get("contact_handle") || "").trim();
    const projectSummary = String(fd.get("project_summary") || "").trim();
    const gotcha = String(fd.get("_gotcha") || "").trim();

    const nextErrors: FieldErrors = {};
    if (!name) nextErrors.name = t.errors.name;
    if (!email || !SAFE_EMAIL_REGEX.test(email)) {
      nextErrors.email = t.errors.email;
    }
    if (projectSummary.length < 10) {
      nextErrors.project_summary = t.errors.summary;
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      setServerError(null);
      focusFirstError(nextErrors);
      return;
    }

    setErrors({});
    setServerError(null);

    const now = Date.now();
    if (now - lastSubmittedRef.current < 10_000) return;

    setFormState("submitting");
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name,
          email,
          company,
          contact_handle: contactHandle,
          service_type: serviceType,
          market: marketCurrency,
          budget_range: budgetRange,
          timeline,
          business_type: businessType,
          preferred_language: preferredLanguage,
          reference_url: referenceUrl.trim(),
          project_summary: projectSummary,
          source_channel: sourceChannel,
          turnstile_token: turnstileToken || undefined,
          _gotcha: gotcha,
        }),
      });
      const json = (await res.json().catch(() => ({}))) as {
        error?: unknown;
        fieldErrors?: Record<string, string>;
      };
      if (res.ok) {
        lastSubmittedRef.current = Date.now();
        setFormState("success");
        form.reset();
        setBudgetRange("");
        setBusinessType("");
        setPreferredLanguage(lang === "th" ? "thai" : "english");
        setTimeline("1 month");
        setReferenceUrl("");
        setSourceChannel("");
        setTurnstileToken("");
      } else {
        setServerError(
          lang === "th"
            ? t.errors.generic
            : typeof json.error === "string"
            ? json.error
            : t.errors.generic
        );
        if (json.fieldErrors && typeof json.fieldErrors === "object") {
          setErrors(json.fieldErrors);
          focusFirstError(json.fieldErrors);
        }
        setFormState("error");
      }
    } catch {
      setServerError(t.errors.network);
      setFormState("error");
    }
  };

  const hasValidationErrors = Object.values(errors).some(Boolean);
  const inputClass =
    "w-full px-4 py-2.5 min-h-[44px] rounded-[3px] border text-body outline-none transition-colors duration-150 focus:border-[var(--of-accent)] focus:ring-1 focus:ring-[var(--of-accent)] placeholder:text-[var(--of-ink-3)]";

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-8">
        <div
          className="border p-5 sm:p-7 md:p-9"
          style={{
            background: "var(--of-surface)",
            borderColor: "var(--of-border-strong)",
          }}
        >
          {formState === "success" ? (
            <div role="status" className="py-12 text-center flex flex-col items-center">
              <div
                className="w-14 h-14 flex items-center justify-center mb-6 border"
                style={{
                  background: "var(--of-accent-muted)",
                  borderColor: "var(--of-accent)",
                  color: "var(--of-accent)",
                }}
              >
                <Send size={22} aria-hidden="true" />
              </div>
              <h2
                ref={successHeadingRef}
                tabIndex={-1}
                className="font-display font-bold text-h2 mb-3 focus:outline-none"
                style={{ color: "var(--of-ink)" }}
              >
                {t.successTitle}
              </h2>
              <p
                className="text-body-lg mb-8 max-w-md mx-auto leading-relaxed"
                style={{ color: "var(--of-ink-2)" }}
              >
                {t.successBody}
              </p>
              <div className="flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => setFormState("idle")}
                  className="btn-ghost"
                >
                  {t.submitAnother}
                </button>
                <Link href="/demos" className="btn-primary">
                  {t.browseWork}
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-6">
              <input
                type="text"
                name="_gotcha"
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />

              {matchedDemo && (
                <div
                  className="border px-4 py-3 flex flex-wrap items-center justify-between gap-2 text-body-sm"
                  style={{
                    background: "var(--of-accent-muted)",
                    borderColor: "var(--of-accent)",
                    color: "var(--of-ink)",
                  }}
                >
                  <div>
                    <span>
                      {t.demoContextPrefix}{" "}
                      <strong style={{ color: "var(--of-accent)" }}>{matchedDemo.name}</strong>
                    </span>
                    <span
                      className="block font-mono text-[11px] mt-0.5"
                      style={{ color: "var(--of-ink-2)" }}
                    >
                      {lang === "th"
                        ? `เลือกข้อมูลตั้งต้นให้แล้ว: ${businessTypeLabel} + ลิงก์อ้างอิง ${matchedDemo.name}`
                        : `Pre-filled: ${businessType} + ${matchedDemo.name} reference`}
                    </span>
                  </div>
                  <Link
                    href={matchedDemo.route}
                    className="text-xs font-semibold underline underline-offset-4 shrink-0"
                    style={{ color: "var(--of-accent)" }}
                  >
                    {t.demoContextLink}
                  </Link>
                </div>
              )}

              <fieldset>
                <legend
                  className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold mb-3"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {t.serviceLabel}{" "}
                  <span aria-hidden="true" style={{ color: "var(--of-accent)" }}>
                    *
                  </span>
                </legend>
                <div className="flex flex-wrap gap-2">
                  {serviceOptions.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      aria-pressed={serviceType === opt.id}
                      onClick={() => setServiceType(opt.id)}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-[3px] text-body-sm font-medium border transition-colors",
                        serviceType === opt.id
                          ? "border-[var(--of-ink)] font-semibold"
                          : "border-[var(--of-border)] text-[var(--of-ink-2)] hover:border-[var(--of-accent)] hover:text-[var(--of-ink)]"
                      )}
                      style={
                        serviceType === opt.id
                          ? { backgroundColor: "var(--of-ink)", color: "var(--of-bg)" }
                          : { backgroundColor: "var(--of-bg)" }
                      }
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend
                  className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold mb-2.5"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {t.preferredLangLabel}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {t.preferredLangOptions.map((opt) => (
                    <button
                      key={opt.value}
                      type="button"
                      aria-pressed={preferredLanguage === opt.value}
                      onClick={() => {
                        langTouchedRef.current = true;
                        setPreferredLanguage(opt.value);
                      }}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-[3px] text-caption font-semibold border transition-colors",
                        preferredLanguage === opt.value
                          ? "border-[var(--of-accent)] text-[var(--of-accent)] bg-[var(--of-accent-muted)]"
                          : "border-[var(--of-border)] text-[var(--of-ink-2)] hover:border-[var(--of-accent)]"
                      )}
                      style={
                        preferredLanguage === opt.value
                          ? undefined
                          : { backgroundColor: "var(--of-bg)" }
                      }
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
                {preferredLanguage === "bilingual" && (
                  <p className="text-caption mt-2 font-mono" style={{ color: "var(--of-ink-3)" }}>
                    {lang === "th"
                      ? "ตัวเลือก 2 ภาษา (ไทย–อังกฤษ) เป็นบริการเสริม +฿3,500 / +$150"
                      : "Bilingual TH + EN switching is available as a +฿3,500 / +$150 add-on."}
                  </p>
                )}
              </fieldset>

              <fieldset>
                <div className="flex flex-wrap items-center justify-between gap-3 mb-2">
                  <legend
                    className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold"
                    style={{ color: "var(--of-ink-2)" }}
                  >
                    {t.budgetLabel}
                  </legend>
                  <div
                    role="group"
                    aria-label={allT.services.currencyLabel}
                    className="inline-flex p-0.5 border"
                    style={{ background: "var(--of-bg)", borderColor: "var(--of-border-strong)" }}
                  >
                    {(["THB", "USD"] as const).map((m) => (
                      <button
                        key={m}
                        type="button"
                        aria-pressed={marketCurrency === m}
                        onClick={() => handleMarketChange(m)}
                        className={cn(
                          "px-3 min-h-[40px] text-xs font-mono font-semibold transition-colors whitespace-nowrap",
                          marketCurrency !== m && "text-[var(--of-ink-2)] hover:text-[var(--of-ink)]"
                        )}
                        style={
                          marketCurrency === m
                            ? { backgroundColor: "var(--of-ink)", color: "var(--of-bg)" }
                            : undefined
                        }
                      >
                        {m === "THB" ? t.marketThb : t.marketUsd}
                      </button>
                    ))}
                  </div>
                </div>
                <p className="text-caption font-mono mb-3" style={{ color: "var(--of-ink-3)" }}>
                  {pricingMarketNote}
                </p>
                <div className="flex flex-wrap gap-2">
                  {budgetOptions.map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={budgetRange === value}
                      onClick={() => setBudgetRange(budgetRange === value ? "" : value)}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-[3px] text-caption font-mono font-medium border transition-colors",
                        budgetRange === value
                          ? "border-[var(--of-accent)] text-[var(--of-accent)] bg-[var(--of-accent-muted)]"
                          : "border-[var(--of-border)] text-[var(--of-ink-2)] hover:border-[var(--of-accent)]"
                      )}
                      style={budgetRange === value ? undefined : { background: "var(--of-bg)" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend
                  className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold mb-3"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {t.timelineLabel}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {timelineOptions.map(({ value, label }) => (
                    <button
                      key={value}
                      type="button"
                      aria-pressed={timeline === value}
                      onClick={() => setTimeline(value)}
                      className={cn(
                        "px-3.5 py-2 min-h-[40px] rounded-[3px] text-caption font-medium border transition-colors",
                        timeline === value
                          ? "border-[var(--of-accent)] text-[var(--of-accent)] bg-[var(--of-accent-muted)]"
                          : "border-[var(--of-border)] text-[var(--of-ink-2)] hover:border-[var(--of-accent)]"
                      )}
                      style={timeline === value ? undefined : { background: "var(--of-bg)" }}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </fieldset>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-name"
                    className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold"
                    style={{ color: "var(--of-ink-2)" }}
                  >
                    {t.nameLabel}{" "}
                    <span aria-hidden="true" style={{ color: "var(--of-accent)" }}>
                      *
                    </span>
                  </label>
                  <input
                    id="start-name"
                    name="name"
                    type="text"
                    required
                    autoComplete="name"
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? "start-name-error" : undefined}
                    maxLength={120}
                    placeholder={t.namePlaceholder}
                    onChange={() => errors.name && setErrors((e) => ({ ...e, name: undefined }))}
                    className={inputClass}
                    style={{
                      background: "var(--of-bg)",
                      borderColor: errors.name ? "#B91C1C" : "var(--of-border)",
                      color: "var(--of-ink)",
                    }}
                  />
                  {errors.name && (
                    <p id="start-name-error" role="alert" className="text-xs text-red-700 dark:text-red-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="start-email"
                    className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold"
                    style={{ color: "var(--of-ink-2)" }}
                  >
                    {t.emailLabel}{" "}
                    <span aria-hidden="true" style={{ color: "var(--of-accent)" }}>
                      *
                    </span>
                  </label>
                  <input
                    id="start-email"
                    name="email"
                    type="email"
                    required
                    autoComplete="email"
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? "start-email-error" : undefined}
                    maxLength={160}
                    placeholder={t.emailPlaceholder}
                    onChange={() => errors.email && setErrors((e) => ({ ...e, email: undefined }))}
                    className={inputClass}
                    style={{
                      background: "var(--of-bg)",
                      borderColor: errors.email ? "#B91C1C" : "var(--of-border)",
                      color: "var(--of-ink)",
                    }}
                  />
                  {errors.email && (
                    <p id="start-email-error" role="alert" className="text-xs text-red-700 dark:text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <label
                  htmlFor="start-summary"
                  className="font-mono text-[11px] uppercase tracking-[0.08em] font-semibold"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  {t.summaryLabel}{" "}
                  <span aria-hidden="true" style={{ color: "var(--of-accent)" }}>
                    *
                  </span>
                </label>
                <textarea
                  id="start-summary"
                  name="project_summary"
                  required
                  aria-invalid={Boolean(errors.project_summary)}
                  aria-describedby={errors.project_summary ? "start-summary-error" : undefined}
                  maxLength={4000}
                  rows={5}
                  placeholder={
                    matchedDemo
                      ? lang === "th"
                        ? `เช่น อยากทำเว็บไซต์สไตล์ ${matchedDemo.name} สำหรับธุรกิจของเรา ประมาณ 4–5 หน้า...`
                        : `e.g., Looking for a site inspired by ${matchedDemo.name} for our business — around 4–5 pages...`
                      : t.summaryPlaceholder
                  }
                  onChange={() =>
                    errors.project_summary &&
                    setErrors((e) => ({ ...e, project_summary: undefined }))
                  }
                  className={`${inputClass} resize-y`}
                  style={{
                    background: "var(--of-bg)",
                    borderColor: errors.project_summary ? "#B91C1C" : "var(--of-border)",
                    color: "var(--of-ink)",
                  }}
                />
                {errors.project_summary && (
                  <p id="start-summary-error" role="alert" className="text-xs text-red-700 dark:text-red-400">
                    {errors.project_summary}
                  </p>
                )}
              </div>

              <div
                className="border overflow-hidden"
                style={{ borderColor: "var(--of-border)", background: "var(--of-bg)" }}
              >
                <button
                  type="button"
                  aria-expanded={showOptionalDetails}
                  aria-controls="start-optional-details"
                  onClick={() => setShowOptionalDetails((prev) => !prev)}
                  className="w-full px-4 py-3 min-h-[44px] flex items-center justify-between gap-3 text-left text-body-sm font-medium"
                  style={{ color: "var(--of-ink-2)" }}
                >
                  <span>
                    {lang === "th"
                      ? "กรอกข้อมูลเพิ่มเติม (ประเภทธุรกิจ, LINE, ลิงก์อ้างอิง)"
                      : "Add optional details (business type, LINE, reference URL)"}
                  </span>
                  <ChevronDown
                    size={16}
                    aria-hidden="true"
                    className={cn(
                      "shrink-0 transition-transform duration-200",
                      showOptionalDetails && "rotate-180"
                    )}
                  />
                </button>

                {showOptionalDetails && (
                  <div
                    id="start-optional-details"
                    className="px-4 pb-5 pt-3 space-y-5 border-t"
                    style={{ borderColor: "var(--of-border)" }}
                  >
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-business-type"
                          className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold"
                          style={{ color: "var(--of-ink-2)" }}
                        >
                          {t.businessTypeLabel}
                        </label>
                        <select
                          id="start-business-type"
                          value={businessType}
                          onChange={(e) => setBusinessType(e.target.value)}
                          className={inputClass}
                          style={{
                            background: "var(--of-surface)",
                            borderColor: "var(--of-border)",
                            color: "var(--of-ink)",
                          }}
                        >
                          <option value="">{t.businessTypePlaceholder}</option>
                          {t.businessTypeOptions.map((opt) => (
                            <option key={opt.value} value={opt.value}>
                              {opt.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-company"
                          className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold"
                          style={{ color: "var(--of-ink-2)" }}
                        >
                          {t.companyLabel}
                        </label>
                        <input
                          id="start-company"
                          name="company"
                          type="text"
                          autoComplete="organization"
                          maxLength={160}
                          placeholder={t.companyPlaceholder}
                          className={inputClass}
                          style={{
                            background: "var(--of-surface)",
                            borderColor: "var(--of-border)",
                            color: "var(--of-ink)",
                          }}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-end">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-contact-handle"
                          className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold"
                          style={{ color: "var(--of-ink-2)" }}
                        >
                          {t.contactHandleLabel}
                        </label>
                        <input
                          id="start-contact-handle"
                          name="contact_handle"
                          type="text"
                          maxLength={80}
                          placeholder={t.contactHandlePlaceholder}
                          className={inputClass}
                          style={{
                            background: "var(--of-surface)",
                            borderColor: "var(--of-border)",
                            color: "var(--of-ink)",
                          }}
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="start-reference-url"
                          className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold"
                          style={{ color: "var(--of-ink-2)" }}
                        >
                          {t.referenceUrlLabel}
                        </label>
                        <input
                          id="start-reference-url"
                          name="reference_url"
                          type="text"
                          maxLength={400}
                          value={referenceUrl}
                          onChange={(e) => setReferenceUrl(e.target.value)}
                          placeholder={t.referenceUrlPlaceholder}
                          className={inputClass}
                          style={{
                            background: "var(--of-surface)",
                            borderColor: "var(--of-border)",
                            color: "var(--of-ink)",
                          }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="start-source"
                        className="font-mono text-[11px] uppercase tracking-[0.06em] font-semibold"
                        style={{ color: "var(--of-ink-2)" }}
                      >
                        {t.sourceLabel}
                      </label>
                      <select
                        id="start-source"
                        value={sourceChannel}
                        onChange={(e) => setSourceChannel(e.target.value)}
                        className={inputClass}
                        style={{
                          background: "var(--of-surface)",
                          borderColor: "var(--of-border)",
                          color: "var(--of-ink)",
                        }}
                      >
                        <option value="">{t.sourcePlaceholder}</option>
                        {sourceOptions.map(({ value, label }) => (
                          <option key={value} value={value}>
                            {label}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>
                )}
              </div>

              {turnstileSiteKey && (
                <div ref={turnstileRef} className="min-h-[65px]" />
              )}

              {/* Compact checkout reassurance strip visible above submit on mobile & desktop */}
              <div
                className="border p-4 space-y-1.5 text-caption"
                style={{
                  backgroundColor: "var(--of-bg)",
                  borderColor: "var(--of-border)",
                  color: "var(--of-ink-2)",
                }}
              >
                <p className="flex items-center gap-2 font-semibold" style={{ color: "var(--of-ink)" }}>
                  <ShieldCheck size={14} aria-hidden="true" style={{ color: "var(--of-success)" }} />
                  {lang === "th" ? "ข้อตกลงชัดเจนก่อนเริ่มชำระเงิน" : "Clear terms before any payment"}
                </p>
                <ul className="space-y-1 pl-5 list-disc">
                  <li>
                    {lang === "th"
                      ? "มัดจำ 50% เพื่อเริ่มงาน · จ่ายอีก 50% หลังตรวจลิงก์ตัวอย่างผ่าน (PromptPay / โอนธนาคาร / Wise)"
                      : "50% deposit to start · 50% after live preview approval (PromptPay / Bank / Wise)"}
                  </li>
                  <li>
                    {lang === "th"
                      ? "รวมรอบแก้ไข 2 รอบ · เป็นเจ้าของโดเมนและโค้ดบน GitHub 100%"
                      : "2 revision rounds included · 100% GitHub & domain ownership"}
                  </li>
                  <li>
                    {lang === "th"
                      ? "รับงานครั้งละ 1–2 โปรเจกต์ · วิศวกรตอบกลับเองภายใน 24–48 ชม."
                      : "1–2 active builds at a time · direct engineer reply in 24–48h"}
                  </li>
                </ul>
              </div>

              {hasValidationErrors && (
                <p role="alert" className="text-body-sm text-red-700 dark:text-red-400">
                  {lang === "th"
                    ? "กรุณาตรวจสอบข้อมูลในช่องที่เน้นสีแดงด้านบนก่อนส่ง"
                    : "Please check the highlighted required fields above."}
                </p>
              )}

              {formState === "error" && serverError && (
                <p role="alert" className="text-body-sm text-red-700 dark:text-red-400">
                  {serverError}
                </p>
              )}

              <button
                type="submit"
                disabled={formState === "submitting"}
                className="btn-primary w-full justify-center min-h-[48px] disabled:opacity-60"
              >
                {formState === "submitting" ? (
                  <span>{t.submittingBtn}</span>
                ) : (
                  <>
                    {t.submitBtn} <ArrowRight size={15} aria-hidden="true" />
                  </>
                )}
              </button>

              <p className="text-caption text-center" style={{ color: "var(--of-ink-3)" }}>
                {lang === "th" ? (
                  <>
                    ข้อมูลของคุณถูกเก็บรักษาเพื่อใช้ติดต่อกลับเรื่องโปรเจกต์เท่านั้น ไม่ขายต่อหรือส่งโฆษณา อ่านเพิ่มเติมใน{" "}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--of-accent)]">
                      นโยบายความเป็นส่วนตัว (PDPA)
                    </Link>
                  </>
                ) : (
                  <>
                    Your brief is stored securely to respond to your project request and never sold or used for marketing. Read our{" "}
                    <Link href="/privacy" className="underline underline-offset-2 hover:text-[var(--of-accent)]">
                      Privacy Policy (PDPA)
                    </Link>
                    .
                  </>
                )}
              </p>
            </form>
          )}
        </div>
      </div>

      <aside className="lg:col-span-4 space-y-5 lg:sticky lg:top-24">
        <div
          className="border p-6"
          style={{
            background: "var(--of-surface)",
            borderColor: "var(--of-border)",
          }}
        >
          <p className="section-label mb-4">{t.nextLabel}</p>
          <ol className="space-y-4">
            {t.nextSteps.map((s) => (
              <li key={s.n} className="flex gap-3">
                <span
                  className="font-mono text-caption font-semibold pt-0.5 shrink-0"
                  style={{ color: "var(--of-accent)" }}
                >
                  {s.n}
                </span>
                <div>
                  <p className="text-body-sm font-semibold" style={{ color: "var(--of-ink)" }}>
                    {s.t}
                  </p>
                  <p className="text-caption leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
                    {s.d}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>

        <div
          className="border p-6 space-y-4"
          style={{
            background: "var(--of-surface)",
            borderColor: "var(--of-border)",
          }}
        >
          <p className="section-label">{t.directLabel}</p>
          <div className="flex flex-col gap-2.5">
            <a
              href={`mailto:${ORIGOFORM_CONFIG.email}`}
              className="inline-flex items-center gap-2 text-body-sm font-semibold hover:text-[var(--of-accent)] transition-colors break-all"
              style={{ color: "var(--of-ink)" }}
            >
              <Mail size={15} aria-hidden="true" className="shrink-0" style={{ color: "var(--of-accent)" }} />
              <span>{ORIGOFORM_CONFIG.email}</span>
            </a>
            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex items-center justify-center gap-1.5 px-3 min-h-[38px] rounded-[3px] border text-xs font-mono font-medium self-start"
              style={{
                borderColor: "var(--of-border-strong)",
                background: "var(--of-bg)",
                color: copied ? "var(--of-accent)" : "var(--of-ink-2)",
              }}
            >
              {copied ? <Check size={12} aria-hidden="true" /> : <Copy size={12} aria-hidden="true" />}
              <span>{copied ? t.copied : t.copyEmail}</span>
            </button>
            <span className="sr-only" aria-live="polite">
              {copied ? (lang === "th" ? "คัดลอกอีเมลเรียบร้อยแล้ว" : "Email address copied") : ""}
            </span>
          </div>

          <div className="flex flex-wrap gap-3 pt-2 border-t" style={{ borderColor: "var(--of-border)" }}>
            {[
              { label: "LinkedIn", href: ORIGOFORM_CONFIG.socials.linkedin, Icon: Linkedin },
              { label: "GitHub", href: ORIGOFORM_CONFIG.socials.github, Icon: Github },
            ].map(({ label, href, Icon }) => (
              <a
                key={label}
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 min-h-[36px] text-caption font-medium hover:text-[var(--of-accent)] transition-colors"
                style={{ color: "var(--of-ink-2)" }}
              >
                <Icon size={13} aria-hidden="true" />
                {label}
                <ArrowUpRight size={11} aria-hidden="true" className="opacity-60" />
              </a>
            ))}
          </div>
        </div>
      </aside>
    </div>
  );
}
