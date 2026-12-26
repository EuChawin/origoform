"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowLeft, ArrowRight, Menu, X } from "lucide-react";
import { OrigoHorizontalLogo } from "@/components/brand/OrigoLogo";
import { ThemeToggle } from "@/components/ui/ThemeToggle";
import { LanguageToggle } from "@/components/ui/LanguageToggle";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";
import { cn } from "@/lib/utils";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { lang } = useLanguage();
  const t = getTranslations(lang).nav;
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const drawerRef = useRef<HTMLDivElement | null>(null);
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);

  const isStartPage = pathname === "/start";

  const primaryLinks = [
    { href: "/demos", label: t.demos },
    { href: "/services", label: t.services },
    { href: "/#process", label: lang === "th" ? "ขั้นตอนทำงาน" : "Process" },
    { href: "/about", label: t.about },
  ];

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 4);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (menuOpen) {
      drawerCloseRef.current?.focus();
    }
  }, [menuOpen]);

  // Keyboard Escape & focus trap inside mobile navigation dialog
  useEffect(() => {
    if (!menuOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && drawerRef.current) {
        const focusable = drawerRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])'
        );
        if (focusable.length === 0) return;
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", handleKey);
    return () => window.removeEventListener("keydown", handleKey);
  }, [menuOpen]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [menuOpen]);

  const isLinkActive = (href: string) => {
    if (href.startsWith("/#")) return false;
    return href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 border-b",
          scrolled || menuOpen || isStartPage
            ? "of-nav-bar"
            : "bg-[var(--of-bg)]/95 border-[var(--of-border)] backdrop-blur-md"
        )}
      >
        <nav
          aria-label="Origoform navigation"
          className="container-main flex items-center justify-between h-16 gap-3"
        >
          <Link
            href="/"
            className="inline-flex items-center min-h-[44px] py-1 transition-opacity hover:opacity-80 shrink-0"
          >
            <OrigoHorizontalLogo markSize={24} textClassName="text-[0.95rem]" />
          </Link>

          {/* Focused distraction-free header on /start checkout page */}
          {isStartPage ? (
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <Link
                href="/services"
                className="hidden sm:inline-flex items-center gap-1.5 px-3 min-h-[40px] text-body-sm font-medium transition-colors hover:text-[var(--of-accent)]"
                style={{ color: "var(--of-ink-2)" }}
              >
                <ArrowLeft size={14} aria-hidden="true" />
                <span>{lang === "th" ? "กลับหน้าบริการ" : "Back to Services"}</span>
              </Link>
              <LanguageToggle />
              <ThemeToggle />
            </div>
          ) : (
            <>
              {/* Desktop Commercial Nav — zero outbound portfolio leak */}
              <div className="hidden lg:flex items-center gap-1 min-w-0">
                {primaryLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isLinkActive(link.href) ? "page" : undefined}
                    className={cn(
                      "relative px-3.5 py-2 min-h-[44px] inline-flex items-center text-body-sm font-medium transition-colors duration-150 whitespace-nowrap",
                      isLinkActive(link.href)
                        ? "text-[var(--of-ink)] font-semibold"
                        : "text-[var(--of-ink-2)] hover:text-[var(--of-ink)]"
                    )}
                  >
                    <span>{link.label}</span>
                    {isLinkActive(link.href) && (
                      <span
                        aria-hidden="true"
                        className="absolute bottom-0 left-3.5 right-3.5 h-[2px]"
                        style={{ backgroundColor: "var(--of-accent)" }}
                      />
                    )}
                  </Link>
                ))}

                <div
                  className="w-px h-5 mx-2.5 shrink-0"
                  style={{ background: "var(--of-border)" }}
                />

                <LanguageToggle className="mr-1" />
                <ThemeToggle />

                <Link
                  href="/start"
                  className="ml-2 inline-flex items-center gap-1.5 px-4 min-h-[40px] rounded-[3px] text-body-sm font-semibold text-white whitespace-nowrap shrink-0 transition-colors hover:opacity-95"
                  style={{ backgroundColor: "var(--of-btn-bg)" }}
                >
                  <span>{t.quote}</span>
                  <ArrowRight size={14} aria-hidden="true" />
                </Link>
              </div>

              {/* Mobile & Tablet Nav Controls (>=44px tap targets) */}
              <div className="flex lg:hidden items-center gap-1.5 shrink-0">
                <Link
                  href="/start"
                  className="inline-flex items-center gap-1 px-3.5 min-h-[44px] rounded-[3px] text-[12px] font-semibold text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
                  style={{ backgroundColor: "var(--of-btn-bg)" }}
                >
                  <span className="sm:hidden">{t.quoteShort}</span>
                  <span className="hidden sm:inline">{t.quote}</span>
                </Link>
                <LanguageToggle className="hidden sm:inline-flex" />
                <ThemeToggle />
                <button
                  ref={menuButtonRef}
                  type="button"
                  onClick={() => setMenuOpen(!menuOpen)}
                  aria-label={menuOpen ? t.closeMenu : t.openMenu}
                  aria-expanded={menuOpen}
                  aria-controls="origoform-mobile-menu"
                  className="flex items-center justify-center w-11 h-11 rounded-[3px] border border-transparent hover:bg-[var(--of-surface-2)] hover:border-[var(--of-border)] transition-colors"
                >
                  {menuOpen ? (
                    <X size={20} aria-hidden="true" style={{ color: "var(--of-ink)" }} />
                  ) : (
                    <Menu size={20} aria-hidden="true" style={{ color: "var(--of-ink)" }} />
                  )}
                </button>
              </div>
            </>
          )}
        </nav>
      </header>

      {menuOpen && !isStartPage && (
        <div
          ref={drawerRef}
          id="origoform-mobile-menu"
          role="dialog"
          aria-modal="true"
          aria-label={lang === "th" ? "เมนูหลัก Origoform" : "Origoform navigation menu"}
          className="fixed inset-0 z-50 overflow-y-auto lg:hidden"
          style={{ background: "var(--of-bg)" }}
        >
          <div className="container-main flex flex-col justify-between min-h-full pt-3 pb-10">
            <div className="flex flex-col gap-6">
              <div
                className="flex items-center justify-between h-14 border-b"
                style={{ borderColor: "var(--of-border)" }}
              >
                <OrigoHorizontalLogo markSize={22} textClassName="text-[0.9rem]" />
                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label={t.closeMenu}
                  className="flex items-center justify-center w-11 h-11 rounded-[3px] border border-[var(--of-border)] hover:bg-[var(--of-surface-2)] transition-colors"
                >
                  <X size={20} aria-hidden="true" style={{ color: "var(--of-ink)" }} />
                </button>
              </div>

              <div
                className="flex items-center justify-between sm:hidden pb-4 border-b"
                style={{ borderColor: "var(--of-border)" }}
              >
                <span className="section-label">{lang === "th" ? "ภาษา" : "Language"}</span>
                <LanguageToggle />
              </div>

              <div className="flex flex-col divide-y" style={{ borderColor: "var(--of-border)" }}>
                {[
                  { href: "/", idx: "00", label: lang === "th" ? "หน้าแรก" : "Home" },
                  { href: "/demos", idx: "01", label: t.demos },
                  { href: "/services", idx: "02", label: t.services },
                  { href: "/#process", idx: "03", label: lang === "th" ? "ขั้นตอนทำงาน" : "Process" },
                  { href: "/about", idx: "04", label: t.about },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setMenuOpen(false)}
                    aria-current={isLinkActive(link.href) ? "page" : undefined}
                    className={cn(
                      "flex items-center justify-between py-4 min-h-[56px] font-display text-[1.5rem] font-semibold tracking-tight transition-colors hover:text-[var(--of-accent)]",
                      isLinkActive(link.href)
                        ? "text-[var(--of-accent)]"
                        : "text-[var(--of-ink)]"
                    )}
                    style={{ borderColor: "var(--of-border)" }}
                  >
                    <span>{link.label}</span>
                    <span
                      className="font-mono text-xs font-medium"
                      style={{ color: "var(--of-ink-3)" }}
                    >
                      {link.idx}
                    </span>
                  </Link>
                ))}
              </div>
            </div>

            <div
              className="pt-6 mt-8 border-t flex flex-col gap-3"
              style={{ borderColor: "var(--of-border)" }}
            >
              <Link
                href="/start"
                className="btn-primary w-full justify-center min-h-[48px]"
              >
                {t.quote}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <div className="flex items-center justify-between pt-2 text-caption" style={{ color: "var(--of-ink-3)" }}>
                <a href={`mailto:${ORIGOFORM_CONFIG.email}`} className="hover:text-[var(--of-accent)]">
                  {ORIGOFORM_CONFIG.email}
                </a>
                <Link href="/privacy" className="hover:text-[var(--of-accent)]">
                  {lang === "th" ? "ความเป็นส่วนตัว (PDPA)" : "Privacy"}
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
