"use client";

import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ORIGOFORM_CONFIG } from "@/lib/data/origoform";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

export function PrivacyContent() {
  const { lang } = useLanguage();
  const isTh = lang === "th";

  return (
    <div className="section-padding">
      <div className="container-main max-w-3xl">
        <div className="mb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-body-sm font-medium hover:text-[var(--of-accent)] transition-colors"
            style={{ color: "var(--of-ink-3)" }}
          >
            <ArrowLeft size={14} aria-hidden="true" />
            {isTh ? "กลับหน้าแรก" : "Back to Home"}
          </Link>
        </div>

        <p className="section-label mb-3">
          {isTh ? "ความเป็นส่วนตัวและการดูแลข้อมูล · PDPA" : "PRIVACY & DATA HANDLING · PDPA"}
        </p>
        <h1
          className="font-display font-bold text-h1 tracking-tight mb-4"
          style={{ color: "var(--of-ink)" }}
        >
          {isTh ? "นโยบายความเป็นส่วนตัว" : "Privacy Policy"}
        </h1>
        <p className="font-mono text-caption mb-10" style={{ color: "var(--of-ink-3)" }}>
          {isTh ? "อัปเดตล่าสุด: ธันวาคม 2026" : "Last updated: December 2026"}
        </p>

        <div className="space-y-8 text-body leading-relaxed" style={{ color: "var(--of-ink-2)" }}>
          <section className="border-t pt-6" style={{ borderColor: "var(--of-border)" }}>
            <h2 className="font-display font-bold text-h3 mb-2" style={{ color: "var(--of-ink)" }}>
              {isTh ? "1. ผู้ควบคุมข้อมูลส่วนบุคคล" : "1. Data Controller"}
            </h2>
            <p>
              {isTh
                ? `Origoform ดำเนินการโดย ชวิน ไพรเขียว (กรุงเทพฯ, ประเทศไทย) หากมีคำถามเกี่ยวกับข้อมูลส่วนบุคคลหรือต้องการใช้สิทธิ์ตาม PDPA สามารถติดต่อได้ที่ ${ORIGOFORM_CONFIG.email}`
                : `Origoform is operated by Chawin Phaikeaw (Bangkok, Thailand). For privacy questions or data requests, email ${ORIGOFORM_CONFIG.email}.`}
            </p>
          </section>

          <section className="border-t pt-6" style={{ borderColor: "var(--of-border)" }}>
            <h2 className="font-display font-bold text-h3 mb-2" style={{ color: "var(--of-ink)" }}>
              {isTh ? "2. ข้อมูลที่จัดเก็บและวัตถุประสงค์" : "2. What We Collect & Why"}
            </h2>
            <p>
              {isTh
                ? "เมื่อคุณส่งแบบฟอร์มในหน้า /start เราจะเก็บเฉพาะข้อมูลที่คุณกรอกด้วยตัวเอง ได้แก่ ชื่อ อีเมล ชื่อบริษัทหรือโปรเจกต์ ช่องทางติดต่อเพิ่มเติม (เช่น LINE หรือเบอร์โทร) ประเภทบริการ งบประมาณ ระยะเวลา ลิงก์อ้างอิง และรายละเอียดโปรเจกต์ เพื่อนำไปประเมินสโคปงาน ตอบกลับ และจัดทำใบเสนอราคาเท่านั้น เราไม่ขายข้อมูลต่อและไม่นำไปใช้ส่งอีเมลโฆษณา"
                : "When you submit the project inquiry form on /start, we collect only the fields you voluntarily provide: name, email, optional company/project name, optional LINE ID/phone, service type, budget range, timeline, reference URL, and project brief. We use this solely to evaluate scope, reply to your inquiry, and prepare a quote. We never sell your data or add you to mailing lists."}
            </p>
          </section>

          <section className="border-t pt-6" style={{ borderColor: "var(--of-border)" }}>
            <h2 className="font-display font-bold text-h3 mb-2" style={{ color: "var(--of-ink)" }}>
              {isTh ? "3. โครงสร้างพื้นฐานและผู้ให้บริการที่เกี่ยวข้อง" : "3. Infrastructure & Processors"}
            </h2>
            <ul className="list-disc pl-5 space-y-1.5">
              <li>
                <strong>{isTh ? "โฮสติ้ง / Edge:" : "Hosting / Edge:"}</strong>{" "}
                {isTh
                  ? "Cloudflare Workers (โฮสติ้งและการส่งมอบข้อมูลผ่านเครือข่าย Edge รวมถึงตัวเลือกป้องกันบอท Cloudflare Turnstile)"
                  : "Cloudflare Workers (hosting and edge delivery, plus optional Cloudflare Turnstile bot protection)."}
              </li>
              <li>
                <strong>{isTh ? "ฐานข้อมูล:" : "Database:"}</strong>{" "}
                {isTh
                  ? "Supabase (จัดเก็บข้อมูลบรีฟอย่างปลอดภัยภายใต้สิทธิ์ Row Level Security ที่เข้าถึงได้เฉพาะผู้ดูแลระบบเท่านั้น)"
                  : "Supabase (stores inquiries securely behind strict Row Level Security restricted to the admin account)."}
              </li>
              <li>
                <strong>{isTh ? "อีเมลแจ้งเตือน:" : "Email Notification:"}</strong>{" "}
                {isTh
                  ? "Formspree สำหรับส่งต่อแจ้งเตือนเมื่อมีบรีฟใหม่เข้ามาถึงกล่องอีเมลของผู้ก่อตั้ง"
                  : "Formspree email notification forwarding to deliver inquiry alerts to the founder's inbox."}
              </li>
              <li>
                <strong>{isTh ? "ฟอนต์เว็บไซต์:" : "Typography:"}</strong>{" "}
                {isTh
                  ? "ฟอนต์ทั้งหมดถูกโฮสต์ไว้ในตัวเว็บเอง (Self-hosted ผ่าน Next.js) จึงไม่มีการส่ง IP ของผู้เข้าชมไปยังเซิร์ฟเวอร์ฟอนต์ภายนอก"
                  : "All fonts are self-hosted at build time via Next.js (`next/font/google`) — no browser requests are made to external Google Fonts servers."}
              </li>
            </ul>
          </section>

          <section className="border-t pt-6" style={{ borderColor: "var(--of-border)" }}>
            <h2 className="font-display font-bold text-h3 mb-2" style={{ color: "var(--of-ink)" }}>
              {isTh ? "4. ระยะเวลาการจัดเก็บและสิทธิ์ของคุณ (PDPA / GDPR)" : "4. Retention & Your Rights (PDPA / GDPR)"}
            </h2>
            <p>
              {isTh
                ? `ข้อมูลบรีฟและการติดต่อจะถูกเก็บไว้ไม่เกิน 24 เดือนเพื่อใช้ติดตามงานและอ้างอิงประวัติการติดต่อ หรือลบออกก่อนกำหนดทันทีเมื่อคุณแจ้งความประสงค์ คุณมีสิทธิ์ขอเข้าถึง แก้ไข หรือลบข้อมูลส่วนบุคคลของคุณได้ทุกเมื่อโดยส่งอีเมลมาที่ ${ORIGOFORM_CONFIG.email}`
                : `Inquiries are retained for up to 24 months for project follow-up and record-keeping, or deleted earlier upon request. You may request access, correction, or deletion of your personal data at any time by emailing ${ORIGOFORM_CONFIG.email}.`}
            </p>
          </section>
        </div>
      </div>
    </div>
  );
}
