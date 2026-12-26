import type { Locale } from "@/lib/i18n/LanguageProvider";

export type DemoCategory = "cafe" | "salon" | "service" | "saas";

export interface OrigoDemo {
  slug: "morrow-cafe" | "maison-aura" | "forma-studio" | "kestrel";
  number: string;
  category: DemoCategory;
  name: string;
  route: string;
  startUrl: string;
  startingThb: string;
  startingUsd: string;
  coverImage?: string;
  palette: Array<{ name: string; hex: string }>;
  typography: string;
  en: {
    categoryLabel: string;
    tagline: string;
    description: string;
    highlights: string[];
  };
  th: {
    categoryLabel: string;
    tagline: string;
    description: string;
    highlights: string[];
  };
}

export const ORIGO_DEMOS: OrigoDemo[] = [
  {
    slug: "morrow-cafe",
    number: "01",
    category: "cafe",
    name: "Morrow Café",
    route: "/demos/morrow-cafe",
    startUrl: "/start?service=business-websites&demo=morrow-cafe",
    startingThb: "฿12,000",
    startingUsd: "$600",
    coverImage: "/images/demos/morrow/hero.webp",
    palette: [
      { name: "Warm Oat", hex: "#F7F3EC" },
      { name: "Stone", hex: "#EBE4D8" },
      { name: "Botanical Sage", hex: "#3B5241" },
      { name: "Roasted Espresso", hex: "#231B16" },
    ],
    typography: "Playfair Display + Inter",
    en: {
      categoryLabel: "Café & Restaurant",
      tagline: "Bilingual editorial website for an independent Bangkok specialty café.",
      description:
        "Built to turn search traffic into walk-in visits — featuring a live EN | TH switcher, categorized interactive menu, calm gallery, opening hours, map details, and a LINE contact modal.",
      highlights: [
        "Working in-demo EN | TH language toggle",
        "Interactive category menu with THB pricing",
        "Story, gallery, hours & LINE contact modal",
        "Warm oat, botanical sage & espresso identity",
      ],
    },
    th: {
      categoryLabel: "คาเฟ่และร้านอาหาร",
      tagline: "เว็บไซต์ 2 ภาษา (EN | TH) โทนอบอุ่นสำหรับร้านกาแฟสเปเชียลตี้ในกรุงเทพฯ",
      description:
        "ตัวอย่างเว็บคาเฟ่ที่ออกแบบให้คนค้นเจอแล้วอยากแวะจริง ครบทั้งปุ่มสลับภาษาไทย–อังกฤษ เมนูแยกหมวดหมู่ แกลเลอรี เวลาเปิด–ปิด แผนที่ และป๊อปอัปทักแชต LINE",
      highlights: [
        "ปุ่มสลับภาษาไทย–อังกฤษ (EN | TH) กดใช้งานได้จริง",
        "เมนูเครื่องดื่มและเบเกอรี่แยกหมวดหมู่ พร้อมราคาชัดเจน",
        "ครบทั้งเรื่องราวร้าน แกลเลอรี เวลาเปิด–ปิด และปุ่มทัก LINE",
        "โทนสีครีมอุ่น เขียวเซจ และน้ำตาลเอสเพรสโซ",
      ],
    },
  },
  {
    slug: "maison-aura",
    number: "02",
    category: "salon",
    name: "Maison Aura",
    route: "/demos/maison-aura",
    startUrl: "/start?service=business-websites&demo=maison-aura",
    startingThb: "฿12,000",
    startingUsd: "$600",
    coverImage: "/images/demos/aura/hero.webp",
    palette: [
      { name: "Soft Beige", hex: "#F7F3EE" },
      { name: "Sand", hex: "#ECE5DC" },
      { name: "Muted Taupe", hex: "#B5A899" },
      { name: "Charcoal", hex: "#23201E" },
    ],
    typography: "Cormorant Garamond + Plus Jakarta Sans",
    en: {
      categoryLabel: "Salon & Head Spa",
      tagline: "Serene luxury website for a botanical head spa and hair sanctuary.",
      description:
        "Designed for wellness studios, clinics, and salons that rely on calm presentation and effortless enquiry — complete with treatment menus, interactive pricing tabs, team profiles, and a pre-filled booking enquiry form.",
      highlights: [
        "Interactive pricing tabs with one-click Enquire",
        "Signature rituals & specialist team profiles",
        "Booking enquiry flow with instant confirmation",
        "Soft beige, taupe & charcoal elegance",
      ],
    },
    th: {
      categoryLabel: "ซาลอนและเฮดสปา",
      tagline: "เว็บไซต์โทนสงบเรียบหรู สำหรับเฮดสปาและซาลอนระดับพรีเมียม",
      description:
        "ตัวอย่างเว็บสำหรับคลินิก สปา และซาลอนที่เน้นภาพลักษณ์เรียบสงบ ดูน่าเชื่อถือ ครบทั้งรายละเอียดทรีตเมนต์ เมนูและราคาแยกหมวดหมู่ ประวัติทีมผู้เชี่ยวชาญ และฟอร์มสอบถามคิวที่เลือกบริการต่อเนื่องได้ทันที",
      highlights: [
        "เมนูและราคาแยกหมวด กดเลือกบริการเพื่อสอบถามคิวได้ทันที",
        "รายละเอียดทรีตเมนต์และประวัติทีมผู้เชี่ยวชาญ",
        "ฟอร์มสอบถามคิวจองพร้อมหน้ายืนยัน (แบบจำลอง)",
        "โทนสีเบจ เทาตุ่น และชาร์โคล เรียบสงบสบายตา",
      ],
    },
  },
  {
    slug: "forma-studio",
    number: "03",
    category: "service",
    name: "FORMA Studio",
    route: "/demos/forma-studio",
    startUrl: "/start?service=business-websites&demo=forma-studio",
    startingThb: "฿12,000",
    startingUsd: "$600",
    coverImage: "/images/demos/forma/hero.webp",
    palette: [
      { name: "Alabaster", hex: "#F6F6F3" },
      { name: "Concrete", hex: "#E7E7E2" },
      { name: "Slate", hex: "#5C5C57" },
      { name: "Obsidian", hex: "#141413" },
    ],
    typography: "Plus Jakarta Sans + JetBrains Mono",
    en: {
      categoryLabel: "Architecture & Services",
      tagline: "Minimalist Swiss-editorial website for an interior & consulting practice.",
      description:
        "Built for design studios, consultants, and B2B firms — featuring filterable case studies, expandable project spec sheets, numbered services, a 4-phase process index, and a clean project enquiry form.",
      highlights: [
        "Filterable portfolio with Project Sheet modal",
        "Numbered services & 4-phase process index",
        "Accessible project enquiry form & receipt",
        "Minimalist Swiss grid & neutral palette",
      ],
    },
    th: {
      categoryLabel: "สถาปัตยกรรมและบริการธุรกิจ",
      tagline: "เว็บไซต์สไตล์มินิมอล Swiss-Editorial สำหรับสตูดิโอออกแบบและบริษัทที่ปรึกษา",
      description:
        "ตัวอย่างเว็บสำหรับสตูดิโอออกแบบ บริษัทที่ปรึกษา และธุรกิจ B2B พร้อมพอร์ตโฟลิโอกรองตามหมวดหมู่ ป๊อปอัปสรุปสเปกงาน รายการบริการ ขั้นตอนการทำงาน 4 ขั้นตอน และฟอร์มส่งบรีฟโปรเจกต์",
      highlights: [
        "พอร์ตโฟลิโอกรองตามหมวดหมู่ พร้อมป๊อปอัปข้อมูลโปรเจกต์",
        "โครงสร้างรายการบริการและขั้นตอนการทำงาน 4 ขั้นตอนชัดเจน",
        "ฟอร์มส่งบรีฟโปรเจกต์พร้อมหน้าสรุปยืนยัน (แบบจำลอง)",
        "กริดมินิมอลสไตล์สวิสและโทนสีนิวทรัลเรียบคม",
      ],
    },
  },
  {
    slug: "kestrel",
    number: "04",
    category: "saas",
    name: "Kestrel",
    route: "/demos/kestrel",
    startUrl: "/start?service=landing-pages&demo=kestrel",
    startingThb: "฿4,500",
    startingUsd: "$250",
    palette: [
      { name: "Ice Alabaster", hex: "#F8FAFC" },
      { name: "Slate Mist", hex: "#E2E8F0" },
      { name: "Electric Cobalt", hex: "#2563EB" },
      { name: "Deep Slate", hex: "#0B1120" },
    ],
    typography: "Plus Jakarta Sans + JetBrains Mono",
    en: {
      categoryLabel: "SaaS & Tech Product",
      tagline: "High-clarity product launch landing page for an early-stage B2B SaaS.",
      description:
        "Shows how Origoform builds conversion-ready launch pages for founders — featuring a coded interactive product UI preview, monthly/annual pricing toggle, FAQ accordion, and early-access waitlist form.",
      highlights: [
        "Interactive 3-tab coded product UI preview",
        "Monthly / Annual (Save 20%) pricing toggle",
        "Conversion hierarchy & FAQ accordion",
        "Waitlist form with simulated confirmation",
      ],
    },
    th: {
      categoryLabel: "SaaS และเทคโนโลยี",
      tagline: "Landing Page เปิดตัวโปรดักต์ SaaS สำหรับสตาร์ตอัป B2B ระยะเริ่มต้น",
      description:
        "ตัวอย่างหน้าเปิดตัวโปรดักต์เทคโนโลยีที่จัดวางเนื้อหาชัดเจนเพื่อเปลี่ยนผู้เข้าชมเป็นยอดลงทะเบียน ครบทั้งพรีวิวหน้าจอโปรดักต์แบบกดโต้ตอบได้ ปุ่มสลับแพ็กเกจรายเดือน/รายปี คำถามที่พบบ่อย และฟอร์มลงชื่อรอใช้งาน (Waitlist)",
      highlights: [
        "พรีวิวหน้าจอโปรดักต์ 3 แท็บ กดโต้ตอบได้จริงด้วยโค้ด",
        "ปุ่มสลับแพ็กเกจรายเดือน / รายปี (ประหยัด 20%)",
        "โครงสร้างหน้าเว็บเน้น Conversion พร้อมกล่องคำถามที่พบบ่อย (FAQ)",
        "ฟอร์มลงชื่อ Waitlist พร้อมหน้ายืนยัน (แบบจำลอง)",
      ],
    },
  },
];

export function getDemoBySlug(slug?: string | null) {
  if (!slug) return undefined;
  return ORIGO_DEMOS.find((d) => d.slug === slug);
}

export function getDemoCopy(demo: OrigoDemo, lang: Locale) {
  return demo[lang];
}
