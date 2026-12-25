"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowRight, ArrowUpRight, Menu, X } from "lucide-react";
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
  const drawerCloseRef = useRef<HTMLButtonElement | null>(null);

  const primaryLinks = [
    { href: "/demos", label: t.demos },
    { href: "/services", label: t.services },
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

  useEffect(() => {
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && menuOpen) {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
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

  const isLinkActive = (href: string) =>
    href === "/"
      ? pathname === "/"
      : pathname === href || pathname.startsWith(`${href}/`);

  return (
    <>
      <header
        className={cn(
          "fixed top-0 left-0 right-0 z-50 transition-colors duration-200",
          scrolled || menuOpen ? "glass" : "bg-transparent"
        )}
      >
        <nav
          aria-label="Origoform navigation"
          className="container-main flex items-center justify-between h-16 gap-3"
        >
          <Link
            href="/"
            className="font-serif text-[1.25rem] font-normal tracking-tight py-2 transition-opacity hover:opacity-75 whitespace-nowrap shrink-0"
            style={{ color: "var(--text-primary)" }}
          >
            Origoform<span style={{ color: "var(--accent)" }}>.</span>
          </Link>

          <div className="hidden lg:flex items-center gap-1 min-w-0">
            {primaryLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                aria-current={isLinkActive(link.href) ? "page" : undefined}
                className={cn(
                  "px-3.5 py-2 rounded-md text-body-sm font-medium transition-colors duration-150 whitespace-nowrap",
                  isLinkActive(link.href)
                    ? "text-[var(--text-primary)]"
                    : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                )}
              >
                {link.label}
              </Link>
            ))}

            <a
              href={ORIGOFORM_CONFIG.portfolioUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-md text-body-sm font-medium inline-flex items-center gap-1 transition-colors duration-150 whitespace-nowrap text-[var(--text-tertiary)] hover:text-[var(--text-primary)]"
            >
              <span>{t.portfolio}</span>
              <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <div
              className="w-px h-5 mx-2 shrink-0"
              style={{ background: "var(--border)" }}
            />

            <LanguageToggle className="mr-1" />
            <ThemeToggle />

            <Link
              href="/start"
              className="ml-2 inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-body-sm font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--btn-primary-bg)" }}
            >
              <span>{t.quote}</span>
              <ArrowRight size={13} aria-hidden="true" />
            </Link>
          </div>

          <div className="flex lg:hidden items-center gap-1.5 shrink-0">
            <Link
              href="/start"
              className="inline-flex items-center gap-1 px-3.5 min-h-[38px] rounded-full text-[12px] font-medium text-white whitespace-nowrap shrink-0 transition-opacity hover:opacity-90"
              style={{ backgroundColor: "var(--btn-primary-bg)" }}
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
              className="flex items-center justify-center w-10 h-10 rounded-md hover:bg-[var(--bg-surface-2)] transition-colors"
            >
              {menuOpen ? (
                <X size={19} aria-hidden="true" style={{ color: "var(--text-primary)" }} />
              ) : (
                <Menu size={19} aria-hidden="true" style={{ color: "var(--text-primary)" }} />
              )}
            </button>
          </div>
        </nav>
      </header>

      {menuOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lang === "th" ? "เมนูนำทาง" : "Site navigation menu"}
          className="fixed inset-0 z-50 overflow-y-auto lg:hidden"
          style={{ background: "var(--bg)" }}
        >
          <div className="container-main flex flex-col justify-between min-h-full pt-4 pb-10">
            <div className="flex flex-col gap-7">
              <div
                className="flex items-center justify-between pb-3 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="font-serif text-[1.25rem]" style={{ color: "var(--text-primary)" }}>
                  Origoform<span style={{ color: "var(--accent)" }}>.</span>
                </span>
                <button
                  ref={drawerCloseRef}
                  type="button"
                  onClick={() => {
                    setMenuOpen(false);
                    menuButtonRef.current?.focus();
                  }}
                  aria-label={t.closeMenu}
                  className="flex items-center justify-center w-10 h-10 rounded-md hover:bg-[var(--bg-surface-2)] transition-colors"
                >
                  <X size={20} aria-hidden="true" style={{ color: "var(--text-primary)" }} />
                </button>
              </div>

              <div
                className="flex items-center justify-between sm:hidden pb-4 border-b"
                style={{ borderColor: "var(--border)" }}
              >
                <span className="section-label">{lang === "th" ? "ภาษา" : "Language"}</span>
                <LanguageToggle />
              </div>

              <div className="flex flex-col gap-1">
                {[
                  { href: "/", label: lang === "th" ? "หน้าแรก" : "Home" },
                  { href: "/demos", label: t.demos },
                  { href: "/services", label: t.services },
                  { href: "/about", label: t.about },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={isLinkActive(link.href) ? "page" : undefined}
                    className={cn(
                      "font-serif text-[1.75rem] leading-snug py-1.5 min-h-[44px] flex items-center transition-colors hover:text-[var(--accent)]",
                      isLinkActive(link.href)
                        ? "text-[var(--accent)]"
                        : "text-[var(--text-primary)]"
                    )}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              <div className="pt-4 border-t" style={{ borderColor: "var(--border)" }}>
                <a
                  href={ORIGOFORM_CONFIG.portfolioUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 min-h-[42px] text-body-sm font-medium transition-colors hover:text-[var(--accent)]"
                  style={{ color: "var(--text-secondary)" }}
                >
                  <span>{t.portfolio}</span>
                  <ArrowUpRight size={14} aria-hidden="true" />
                </a>
              </div>
            </div>

            <div
              className="pt-6 mt-8 border-t flex flex-col gap-3"
              style={{ borderColor: "var(--border)" }}
            >
              <Link
                href="/start"
                className="btn-primary w-full justify-center py-3 min-h-[46px]"
              >
                {t.quote}
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
              <a
                href={`mailto:${ORIGOFORM_CONFIG.email}`}
                className="text-center text-caption py-2"
                style={{ color: "var(--text-tertiary)" }}
              >
                {ORIGOFORM_CONFIG.email}
              </a>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
