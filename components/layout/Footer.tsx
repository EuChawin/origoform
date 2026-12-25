"use client";

import Link from "next/link";
import { ArrowUpRight, Github, Linkedin, Mail } from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";
import { getTranslations } from "@/lib/i18n/translations";

export function Footer() {
  const year = new Date().getFullYear();
  const { lang } = useLanguage();
  const t = getTranslations(lang).footer;

  const socialLinks = [
    { icon: Linkedin, href: ORIGOFORM_CONFIG.socials.linkedin, label: "LinkedIn" },
    { icon: Github, href: ORIGOFORM_CONFIG.socials.github, label: "GitHub" },
    { icon: Mail, href: `mailto:${ORIGOFORM_CONFIG.email}`, label: "Email" },
  ];

  return (
    <footer
      className="border-t mt-auto"
      style={{
        borderColor: "var(--border)",
        background: "var(--bg-surface)",
      }}
    >
      <div className="container-main py-16">
        <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-12 mb-12">
          <div className="max-w-xs">
            <Link
              href="/"
              className="font-serif text-2xl inline-block py-1"
              style={{ color: "var(--text-primary)" }}
            >
              Origoform<span style={{ color: "var(--accent)" }}>.</span>
            </Link>
            <p
              className="mt-2.5 text-body-sm leading-relaxed"
              style={{ color: "var(--text-secondary)" }}
            >
              {t.subtitle}
            </p>

            <div className="flex items-center gap-2.5 mt-6">
              {socialLinks.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto:") ? undefined : "_blank"}
                  rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                  aria-label={label}
                  className="flex items-center justify-center w-10 h-10 rounded-md border transition-colors duration-150 hover:border-[var(--accent)] hover:text-[var(--accent)]"
                  style={{
                    borderColor: "var(--border)",
                    color: "var(--text-secondary)",
                  }}
                >
                  <Icon size={15} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 gap-8 md:gap-14">
            <nav aria-label={t.groups.company}>
              <p className="section-label mb-3.5">{t.groups.company}</p>
              <ul className="flex flex-col gap-1">
                {[
                  { href: "/", label: t.links.home },
                  { href: "/demos", label: t.links.demos },
                  { href: "/services", label: t.links.services },
                  { href: "/about", label: t.links.about },
                  { href: "/start", label: t.links.start },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-body-sm transition-colors hover:text-[var(--text-primary)]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t.groups.demos}>
              <p className="section-label mb-3.5">{t.groups.demos}</p>
              <ul className="flex flex-col gap-1">
                {[
                  { href: "/demos/morrow-cafe", label: "Morrow Café" },
                  { href: "/demos/maison-aura", label: "Maison Aura" },
                  { href: "/demos/forma-studio", label: "FORMA Studio" },
                  { href: "/demos/kestrel", label: "Kestrel" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-block py-1.5 text-body-sm transition-colors hover:text-[var(--text-primary)]"
                      style={{ color: "var(--text-secondary)" }}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>

            <nav aria-label={t.groups.founder}>
              <p className="section-label mb-3.5">{t.groups.founder}</p>
              <ul className="flex flex-col gap-1">
                <li>
                  <a
                    href={ORIGOFORM_CONFIG.portfolioUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-1.5 text-body-sm transition-colors hover:text-[var(--text-primary)]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span>{t.links.portfolio}</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={ORIGOFORM_CONFIG.socials.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-1.5 text-body-sm transition-colors hover:text-[var(--text-primary)]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span>LinkedIn</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={ORIGOFORM_CONFIG.socials.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 py-1.5 text-body-sm transition-colors hover:text-[var(--text-primary)]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    <span>GitHub</span>
                    <ArrowUpRight size={12} aria-hidden="true" />
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${ORIGOFORM_CONFIG.email}`}
                    className="inline-block py-1.5 text-body-sm transition-colors hover:text-[var(--text-primary)]"
                    style={{ color: "var(--text-secondary)" }}
                  >
                    {t.links.email}
                  </a>
                </li>
              </ul>
            </nav>
          </div>
        </div>

        <div className="divider mb-6" />

        <div
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-caption"
          style={{ color: "var(--text-tertiary)" }}
        >
          <p>{t.copyright.replace("{year}", String(year))}</p>
          <p>{t.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
