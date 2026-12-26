"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  Menu as MenuIcon,
  Sparkles,
  X,
} from "lucide-react";
import { DemoPreviewBar } from "@/components/demos/DemoPreviewBar";
import { useLanguage } from "@/lib/i18n/LanguageProvider";

type PriceCategory = "headspa" | "hair" | "addons";

const SERIF_FONT =
  "'Cormorant Garamond', var(--font-ibm-plex-sans-thai), Georgia, serif";

const AURA_COPY = {
  en: {
    nav: {
      treatments: "Treatments",
      pricing: "Pricing",
      team: "Team",
      gallery: "Gallery",
      enquire: "Enquire",
      enquireMobile: "Booking Enquiry",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      language: "Language",
    },
    hero: {
      badge: "Botanical Head Spa & Salon · Thonglor",
      title: "A quiet ritual for scalp, hair, and stillness.",
      subtitle:
        "Unhurried Japanese-inspired head spa therapies and understated hair styling in a calm travertine sanctuary designed for pure restoration.",
      ctaPrimary: "Request an Appointment",
      ctaSecondary: "View Menu & Pricing",
    },
    signaturesSection: {
      label: "Signature Rituals",
      title: "Thoughtfully paced treatments.",
      cardCta: "Enquire for this ritual",
    },
    pricingSection: {
      label: "Menu & Pricing",
      title: "Service Guide",
      ariaTabs: "Service pricing categories",
      tabs: {
        headspa: "Head Spa Rituals",
        hair: "Hair & Styling",
        addons: "Add-Ons",
      },
      rowCta: "Enquire",
      disclaimer:
        "Sample prices shown for concept demonstration. No real charges or bookings occur here.",
    },
    gallery: {
      cap1: "Botanical Oils & Warm Steam Rituals",
      cap2: "Quiet Styling Lounge · Private Suites",
    },
    teamSection: {
      label: "The Team",
      title: "Our Specialists",
      subtitle:
        "Quiet hands, clinical training, and unhurried attention at every appointment.",
    },
    reserveSection: {
      label: "Booking Enquiry",
      title: "Reserve your quiet hour.",
      desc:
        "Select your preferred treatment and time below. This demo simulates a smooth booking enquiry flow without live reservations or payment processing.",
      address: "88 Thonglor Soi 10, Watthana, Bangkok",
      hours: "Tue – Sun · 10:00 – 20:00 (Closed Mondays)",
      perk: "Complimentary herbal tea served prior to every visit",
      form: {
        treatmentLabel: "Treatment",
        dateLabel: "Preferred Date",
        timeLabel: "Time Slot",
        nameLabel: "Your Name *",
        namePlaceholder: "Maya Lee",
        contactLabel: "LINE ID / Phone *",
        contactPlaceholder: "@yourline or 08x-xxx-xxxx",
        notesLabel: "Notes (Optional)",
        notesPlaceholder: "Scalp sensitivities, preferred aroma, or questions...",
        validationError:
          "Please enter your name and preferred contact (LINE ID or phone).",
        submitBtn: "Submit Booking Enquiry (Demo)",
        helperPrefix:
          "Simulated concept form — no live reservation or payment is processed. ",
        helperLink: "Want a real site like this? →",
      },
      submitted: {
        title: "Enquiry preview received.",
        resetBtn: "Try Another Enquiry",
      },
    },
    footer: {
      disclaimer:
        "Concept salon & head spa website built by Origoform. All treatments, team profiles, and addresses are fictional sample data.",
      eyebrow: "Built by Origoform",
      ctaPrompt:
        "Need an elegant website like this for your salon, spa, or clinic?",
      ctaPrimary: "Request Similar Site",
      ctaSecondary: "More Demos",
    },
  },
  th: {
    nav: {
      treatments: "ทรีตเมนต์",
      pricing: "เมนูและราคา",
      team: "ทีมผู้เชี่ยวชาญ",
      gallery: "บรรยากาศ",
      enquire: "สอบถามคิว",
      enquireMobile: "สอบถามและจองคิว",
      openMenu: "เปิดเมนู",
      closeMenu: "ปิดเมนู",
      language: "ภาษา",
    },
    hero: {
      badge: "เฮดสปาโบทานิคอล & ซาลอน · ทองหล่อ",
      title: "ความสงบที่สัมผัสได้ ตั้งแต่หนังศีรษะจรดปลายผม",
      subtitle:
        "เฮดสปาสไตล์ญี่ปุ่นและซาลอนดูแลเส้นผมอย่างละเมียดละไม ในพื้นที่โทนหินธรรมชาติอันเงียบสงบ เพื่อให้คุณได้พักผ่อนอย่างแท้จริง",
      ctaPrimary: "สอบถามคิวนัดหมาย",
      ctaSecondary: "ดูเมนูและราคา",
    },
    signaturesSection: {
      label: "ซิกเนเจอร์ทรีตเมนต์",
      title: "ทุกขั้นตอนออกแบบอย่างละเมียดละไม ไม่เร่งรีบ",
      cardCta: "สอบถามคิวบริการนี้",
    },
    pricingSection: {
      label: "เมนูและราคา",
      title: "รายการบริการ",
      ariaTabs: "หมวดหมู่บริการและราคา",
      tabs: {
        headspa: "เฮดสปา",
        hair: "ตัดผม ทำสี และจัดทรง",
        addons: "บริการเสริม",
      },
      rowCta: "สอบถามคิว",
      disclaimer:
        "ราคาที่แสดงเป็นข้อมูลตัวอย่างสำหรับเดโม่แนวคิดเท่านั้น ไม่มีการจองหรือเรียกเก็บเงินจริง",
    },
    gallery: {
      cap1: "น้ำมันหอมจากธรรมชาติและไอน้ำอุ่นบำบัด",
      cap2: "โซนจัดทรงบรรยากาศสงบ · ห้องทรีตเมนต์ส่วนตัว",
    },
    teamSection: {
      label: "ทีมผู้เชี่ยวชาญ",
      title: "ผู้ดูแลของคุณ",
      subtitle:
        "สัมผัสที่นุ่มนวล ผ่านการฝึกฝนอย่างเชี่ยวชาญ และใส่ใจในทุกรายละเอียดโดยไม่เร่งรีบ",
    },
    reserveSection: {
      label: "สอบถามคิวนัดหมาย",
      title: "จองช่วงเวลาพักผ่อนของคุณ",
      desc:
        "เลือกทรีตเมนต์และช่วงเวลาที่สะดวกด้านล่าง ฟอร์มนี้เป็นการจำลองระบบสอบถามคิวสำหรับเว็บไซต์ตัวอย่าง ไม่มีการจองหรือชำระเงินจริง",
      address: "88 ทองหล่อ ซอย 10 เขตวัฒนา กรุงเทพฯ",
      hours: "อังคาร – อาทิตย์ · 10:00 – 20:00 น. (หยุดวันจันทร์)",
      perk: "เสิร์ฟชาสมุนไพรอุ่นต้อนรับก่อนเริ่มรับบริการทุกครั้ง",
      form: {
        treatmentLabel: "บริการที่สนใจ",
        dateLabel: "วันที่สะดวก",
        timeLabel: "ช่วงเวลา",
        nameLabel: "ชื่อของคุณ *",
        namePlaceholder: "เช่น คุณเมย์ / Maya Lee",
        contactLabel: "LINE ID หรือเบอร์โทร *",
        contactPlaceholder: "@yourline หรือ 08x-xxx-xxxx",
        notesLabel: "หมายเหตุเพิ่มเติม (ถ้ามี)",
        notesPlaceholder:
          "แจ้งสภาพหนังศีรษะ กลิ่นอโรมาที่ชอบ หรือคำถามเพิ่มเติม...",
        validationError:
          "กรุณากรอกชื่อและช่องทางติดต่อ (LINE ID หรือเบอร์โทร)",
        submitBtn: "ส่งคำขอสอบถามคิว (เดโม่จำลอง)",
        helperPrefix:
          "ฟอร์มจำลองสำหรับเว็บไซต์ตัวอย่าง ไม่มีการจองหรือชำระเงินจริง · ",
        helperLink: "สนใจทำเว็บสไตล์นี้ให้ร้านคุณ? →",
      },
      submitted: {
        title: "ได้รับข้อมูลสอบถาม (ตัวอย่างจำลอง)",
        resetBtn: "ลองกรอกข้อมูลอีกครั้ง",
      },
    },
    footer: {
      disclaimer:
        "เว็บไซต์ตัวอย่างแนวคิดสำหรับซาลอนและเฮดสปาโดย Origoform ข้อมูลบริการ ทีมงาน และที่อยู่ทั้งหมดเป็นข้อมูลสมมติ",
      eyebrow: "พัฒนาโดย Origoform",
      ctaPrompt:
        "อยากได้เว็บไซต์เรียบหรูสไตล์นี้สำหรับซาลอน สปา หรือคลินิกของคุณไหม?",
      ctaPrimary: "สนใจทำเว็บสไตล์นี้",
      ctaSecondary: "ดูเว็บตัวอย่างอื่น",
    },
  },
} as const;

const SIGNATURES = {
  en: [
    {
      name: "Hinoki Scalp Awakening",
      duration: "75 min",
      price: "฿2,400",
      desc: "Microscopic scalp analysis, warm cypress mist, deep meridian massage, and botanical clay detox.",
    },
    {
      name: "Silk Steam Restoration",
      duration: "90 min",
      price: "฿2,900",
      desc: "A gentle steam-dome ritual pairing camellia oil infusion with neck, shoulder, and scalp release.",
    },
    {
      name: "Signature Aura Ritual",
      duration: "120 min",
      price: "฿3,800",
      desc: "Our full sanctuary experience combining scalp therapy, deep conditioning mask, and slow blow-dry finish.",
    },
    {
      name: "Evening Unwind Express",
      duration: "50 min",
      price: "฿1,650",
      desc: "Targeted tension relief for busy weekdays using warm herbal compresses and calming lavender hydrosol.",
    },
  ],
  th: [
    {
      name: "Hinoki Scalp Awakening",
      duration: "75 นาที",
      price: "฿2,400",
      desc: "ตรวจวิเคราะห์หนังศีรษะด้วยกล้องจุลทรรศน์ อบไอน้ำกลิ่นไม้ฮิโนกิ นวดกดจุดคลายตึงอย่างล้ำลึก และดีท็อกซ์ด้วยโคลนสมุนไพรธรรมชาติ",
    },
    {
      name: "Silk Steam Restoration",
      duration: "90 นาที",
      price: "฿2,900",
      desc: "ปรนนิบัติเส้นผมและหนังศีรษะด้วยโดมไอน้ำอุ่น ผสานออยล์คามิเลีย พร้อมนวดผ่อนคลายคอ บ่า ไหล่ และหนังศีรษะ",
    },
    {
      name: "Signature Aura Ritual",
      duration: "120 นาที",
      price: "฿3,800",
      desc: "โปรแกรมดูแลครบทุกมิติ ทั้งเฮดสปาบำบัดหนังศีรษะ มาส์กฟื้นฟูเส้นผมล้ำลึก ปิดท้ายด้วยไดร์จัดทรงอย่างเบามือ",
    },
    {
      name: "Evening Unwind Express",
      duration: "50 นาที",
      price: "฿1,650",
      desc: "คลายความอ่อนล้าหลังเลิกงานในวันเร่งรีบ ด้วยประคบสมุนไพรอุ่นและละอองน้ำลาเวนเดอร์ช่วยให้หลับสบาย",
    },
  ],
} as const;

const PRICING_DATA: Record<
  "en" | "th",
  Record<
    PriceCategory,
    Array<{ name: string; duration: string; price: string; note: string }>
  >
> = {
  en: {
    headspa: [
      {
        name: "Hinoki Scalp Awakening",
        duration: "75 min",
        price: "฿2,400",
        note: "Analysis, herbal mist, exfoliation & blow-dry",
      },
      {
        name: "Silk Steam Restoration",
        duration: "90 min",
        price: "฿2,900",
        note: "Camellia infusion, steam dome & shoulder release",
      },
      {
        name: "Signature Aura Ritual",
        duration: "120 min",
        price: "฿3,800",
        note: "Complete scalp, hair repair & calm styling",
      },
      {
        name: "Evening Unwind Express",
        duration: "50 min",
        price: "฿1,650",
        note: "Focused scalp wash, compress & gentle dry",
      },
    ],
    hair: [
      {
        name: "Tailored Haircut & Blowout",
        duration: "60 min",
        price: "฿1,200",
        note: "Consultation, relaxing wash & soft finish",
      },
      {
        name: "Botanical Gloss Treatment",
        duration: "75 min",
        price: "฿2,200",
        note: "Mirror-shine tonal glaze without harsh ammonia",
      },
      {
        name: "Dimensional Soft Color",
        duration: "150 min",
        price: "฿4,200",
        note: "Natural lived-in color tailored to skin tone",
      },
      {
        name: "Calm Blow-Dry & Styling",
        duration: "45 min",
        price: "฿750",
        note: "Sleek, airy, or soft waves for events",
      },
    ],
    addons: [
      {
        name: "Scalp Microscope Check",
        duration: "15 min",
        price: "฿350",
        note: "Before & after high-res hydration check",
      },
      {
        name: "Aroma Shoulder Compress",
        duration: "20 min",
        price: "฿550",
        note: "Warm linen herbal pouch along neck & shoulders",
      },
      {
        name: "Keratin Bond Shot",
        duration: "15 min",
        price: "฿650",
        note: "Added during any mask or steam service",
      },
      {
        name: "Private Suite Upgrade",
        duration: "Per visit",
        price: "฿500",
        note: "Reserved quiet single-guest room",
      },
    ],
  },
  th: {
    headspa: [
      {
        name: "Hinoki Scalp Awakening",
        duration: "75 นาที",
        price: "฿2,400",
        note: "ตรวจหนังศีรษะ อบไอน้ำสมุนไพร ผลัดเซลล์ และไดร์จัดทรง",
      },
      {
        name: "Silk Steam Restoration",
        duration: "90 นาที",
        price: "฿2,900",
        note: "บำรุงด้วยออยล์คามิเลีย โดมไอน้ำอุ่น และนวดคลายบ่าไหล่",
      },
      {
        name: "Signature Aura Ritual",
        duration: "120 นาที",
        price: "฿3,800",
        note: "ดูแลหนังศีรษะ ฟื้นฟูเส้นผมครบขั้นตอน พร้อมไดร์จัดทรง",
      },
      {
        name: "Evening Unwind Express",
        duration: "50 นาที",
        price: "฿1,650",
        note: "สระบำบัดหนังศีรษะ ประคบอุ่น และเป่าแห้งอย่างอ่อนโยน",
      },
    ],
    hair: [
      {
        name: "Tailored Haircut & Blowout",
        duration: "60 นาที",
        price: "฿1,200",
        note: "ปรึกษาทรงผม สระผ่อนคลาย ตัดแต่งเฉพาะบุคคล และไดร์จัดทรง",
      },
      {
        name: "Botanical Gloss Treatment",
        duration: "75 นาที",
        price: "฿2,200",
        note: "เคลือบเงาเส้นผมสูตรอ่อนโยนไร้แอมโมเนีย เพิ่มประกายเงางาม",
      },
      {
        name: "Dimensional Soft Color",
        duration: "150 นาที",
        price: "฿4,200",
        note: "ทำสีผมโทนละมุนดูเป็นธรรมชาติ ปรับให้เข้ากับสีผิวและดูแลง่าย",
      },
      {
        name: "Calm Blow-Dry & Styling",
        duration: "45 นาที",
        price: "฿750",
        note: "ไดร์ตรงเรียบหรู เซตวอลลุ่มโปร่ง หรือลอนคลายสำหรับออกงาน",
      },
    ],
    addons: [
      {
        name: "Scalp Microscope Check",
        duration: "15 นาที",
        price: "฿350",
        note: "ตรวจสภาพความชุ่มชื้นหนังศีรษะก่อนและหลังรับบริการด้วยกล้องความละเอียดสูง",
      },
      {
        name: "Aroma Shoulder Compress",
        duration: "20 นาที",
        price: "฿550",
        note: "ประคบถุงสมุนไพรผ้าลินินอุ่นบริเวณต้นคอและบ่าไหล่",
      },
      {
        name: "Keratin Bond Shot",
        duration: "15 นาที",
        price: "฿650",
        note: "เพิ่มช็อตเคราตินบำรุงแกนผมระหว่างทำมาส์กหรืออบไอน้ำ",
      },
      {
        name: "Private Suite Upgrade",
        duration: "ต่อครั้ง",
        price: "฿500",
        note: "อัปเกรดเป็นห้องส่วนตัวเงียบสงบสำหรับรับบริการแบบไพรเวต",
      },
    ],
  },
};

const TEAM = {
  en: [
    {
      initials: "NN",
      name: "Narin N.",
      role: "Lead Scalp Therapist",
      bio: "Specializes in calming meridian techniques and gentle botanical care for sensitive scalps.",
    },
    {
      initials: "PW",
      name: "Pimchanok W.",
      role: "Senior Hair Stylist",
      bio: "Focused on effortless cuts, soft low-maintenance movement, and natural dimensional color.",
    },
    {
      initials: "KS",
      name: "Kornkanok S.",
      role: "Holistic Ritual Specialist",
      bio: "Crafts custom essential-oil blends and restorative evening sessions tailored to each guest.",
    },
  ],
  th: [
    {
      initials: "NN",
      name: "Narin N.",
      role: "หัวหน้าเทอราปิสต์ดูแลหนังศีรษะ",
      bio: "เชี่ยวชาญเทคนิคการนวดกดจุดผ่อนคลาย และการดูแลหนังศีรษะบอบบางด้วยสารสกัดจากธรรมชาติ",
    },
    {
      initials: "PW",
      name: "Pimchanok W.",
      role: "ซีเนียร์แฮร์สไตลิสต์",
      bio: "เน้นทรงผมที่จัดทรงง่ายดูเป็นธรรมชาติ มีเลเยอร์นุ่มนวล และสีผมที่กลมกลืนกับบุคลิก",
    },
    {
      initials: "KS",
      name: "Kornkanok S.",
      role: "ผู้เชี่ยวชาญด้านทรีตเมนต์และอโรมา",
      bio: "ออกแบบกลิ่นเอสเซนเชียลออยล์เฉพาะบุคคล และโปรแกรมผ่อนคลายช่วงเย็นให้เหมาะกับแต่ละท่าน",
    },
  ],
} as const;

const TIME_SLOTS = ["10:30", "12:00", "14:00", "16:00", "18:00"];

export function MaisonAuraDemo() {
  const { lang, setLang } = useLanguage();
  const isTh = lang === "th";
  const t = AURA_COPY[lang];
  const signatures = SIGNATURES[lang];
  const pricing = PRICING_DATA[lang];
  const team = TEAM[lang];

  const [priceTab, setPriceTab] = useState<PriceCategory>("headspa");
  const [selectedTreatment, setSelectedTreatment] = useState(
    "Hinoki Scalp Awakening"
  );
  const [selectedTime, setSelectedTime] = useState("14:00");
  const [submitted, setSubmitted] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [guestName, setGuestName] = useState("");
  const [guestContact, setGuestContact] = useState("");
  const [preferredDate, setPreferredDate] = useState("");
  const [guestNotes, setGuestNotes] = useState("");
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mobileOpen]);

  const handleChooseTreatment = (name: string) => {
    setSelectedTreatment(name);
    setSubmitted(false);
    const el = document.getElementById("reserve");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim() || !guestContact.trim()) {
      setFormError(t.reserveSection.form.validationError);
      return;
    }
    setFormError(null);
    setSubmitted(true);
  };

  const labelTracking = isTh ? "tracking-[0.04em]" : "uppercase tracking-[0.16em]";
  const eyebrowTracking = isTh
    ? "tracking-[0.06em]"
    : "uppercase tracking-[0.22em]";

  return (
    <div
      lang={lang}
      className="min-h-screen w-full"
      style={{
        backgroundColor: "#F7F3EE",
        color: "#23201E",
        fontFamily:
          "var(--font-plus-jakarta), var(--font-inter), var(--font-ibm-plex-sans-thai), system-ui, sans-serif",
      }}
    >
      <DemoPreviewBar slug="maison-aura" brandName="Maison Aura" />

      {/* Refined Centered Luxury Header */}
      <header
        className="sticky top-11 z-40 border-b backdrop-blur-md"
        style={{
          backgroundColor: "rgba(247, 243, 238, 0.94)",
          borderColor: "#E3DBD1",
        }}
      >
        <div className="max-w-6xl mx-auto px-4 sm:px-5 md:px-10 h-16 md:h-20 flex items-center justify-between gap-3">
          <nav
            aria-label="Maison Aura navigation"
            className={`hidden md:flex items-center gap-7 text-xs whitespace-nowrap ${labelTracking}`}
            style={{ color: "#5C544D" }}
          >
            <a
              href="#treatments"
              className="hover:text-[#23201E] transition-colors"
            >
              {t.nav.treatments}
            </a>
            <a
              href="#pricing"
              className="hover:text-[#23201E] transition-colors"
            >
              {t.nav.pricing}
            </a>
          </nav>

          <a
            href="#top"
            className="text-lg sm:text-2xl tracking-[0.18em] sm:tracking-[0.22em] uppercase font-normal whitespace-nowrap shrink-0"
            style={{
              fontFamily: SERIF_FONT,
              color: "#23201E",
            }}
          >
            Maison Aura
          </a>

          <div className="flex items-center gap-2 sm:gap-4 shrink-0">
            <nav
              aria-label="Maison Aura actions"
              className={`hidden md:flex items-center gap-6 text-xs whitespace-nowrap ${labelTracking}`}
              style={{ color: "#5C544D" }}
            >
              <a
                href="#team"
                className="hover:text-[#23201E] transition-colors"
              >
                {t.nav.team}
              </a>
              <a
                href="#reserve"
                className="px-4 py-2 rounded-full border transition-colors hover:bg-[#23201E] hover:text-[#F7F3EE]"
                style={{ borderColor: "#23201E", color: "#23201E" }}
              >
                {t.nav.enquire}
              </a>
            </nav>

            {/* Refined In-Demo EN | TH Switcher synced with Origoform */}
            <div
              role="group"
              aria-label="Maison Aura language"
              className="hidden sm:inline-flex items-center p-0.5 rounded-full border text-[11px] font-medium"
              style={{ borderColor: "#CFC4B7", backgroundColor: "#EFE9E1" }}
            >
              {(["th", "en"] as const).map((code) => (
                <button
                  key={code}
                  type="button"
                  aria-pressed={lang === code}
                  onClick={() => setLang(code)}
                  className="px-2.5 py-1 min-h-[30px] rounded-full transition-colors uppercase"
                  style={
                    lang === code
                      ? { backgroundColor: "#23201E", color: "#F7F3EE" }
                      : { color: "#5C544D" }
                  }
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              aria-label={mobileOpen ? t.nav.closeMenu : t.nav.openMenu}
              aria-expanded={mobileOpen}
              onClick={() => setMobileOpen((prev) => !prev)}
              className="md:hidden w-10 h-10 rounded-full border flex items-center justify-center shrink-0"
              style={{ borderColor: "#CFC4B7", color: "#23201E" }}
            >
              {mobileOpen ? (
                <X size={16} aria-hidden="true" />
              ) : (
                <MenuIcon size={16} aria-hidden="true" />
              )}
            </button>
          </div>
        </div>

        {mobileOpen && (
          <div
            className={`md:hidden border-t px-5 py-5 space-y-3 text-xs ${labelTracking}`}
            style={{ backgroundColor: "#F7F3EE", borderColor: "#E3DBD1" }}
          >
            <div
              className="flex sm:hidden items-center justify-between pb-3 mb-1 border-b"
              style={{ borderColor: "#E3DBD1" }}
            >
              <span style={{ color: "#6B5644" }}>{t.nav.language}</span>
              <div
                role="group"
                aria-label="Maison Aura mobile language"
                className="inline-flex items-center p-0.5 rounded-full border text-[11px] font-medium"
                style={{ borderColor: "#CFC4B7", backgroundColor: "#EFE9E1" }}
              >
                {(["th", "en"] as const).map((code) => (
                  <button
                    key={code}
                    type="button"
                    aria-pressed={lang === code}
                    onClick={() => setLang(code)}
                    className="px-3 py-1 min-h-[32px] rounded-full transition-colors uppercase"
                    style={
                      lang === code
                        ? { backgroundColor: "#23201E", color: "#F7F3EE" }
                        : { color: "#5C544D" }
                    }
                  >
                    {code}
                  </button>
                ))}
              </div>
            </div>

            {[
              { href: "#treatments", label: t.nav.treatments },
              { href: "#pricing", label: t.nav.pricing },
              { href: "#team", label: t.nav.team },
              { href: "#gallery", label: t.nav.gallery },
              { href: "#reserve", label: t.nav.enquireMobile },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="block py-2"
                style={{ color: "#23201E" }}
              >
                {item.label}
              </a>
            ))}
          </div>
        )}
      </header>

      <main id="main-content">
        {/* Full-Bleed Sanctuary Hero */}
        <section
          id="top"
          className="relative h-[540px] sm:h-[600px] md:h-[660px] w-full overflow-hidden"
        >
          <Image
            src="/images/demos/aura/hero.webp"
            alt="Maison Aura luxury head spa sanctuary"
            fill
            priority
            sizes="100vw"
            className="object-cover"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(24,20,17,0.74) 0%, rgba(24,20,17,0.32) 55%, rgba(24,20,17,0.18) 100%)",
            }}
          />
          <div className="relative z-10 h-full max-w-6xl mx-auto px-5 md:px-10 flex flex-col justify-end pb-14 md:pb-20 text-white">
            <p
              className={`text-[11px] text-white/85 mb-4 ${
                isTh ? "tracking-[0.06em]" : "uppercase tracking-[0.26em]"
              }`}
            >
              {t.hero.badge}
            </p>
            <h1
              className={`leading-[1.12] font-light max-w-3xl mb-5 ${
                isTh
                  ? "text-[2.1rem] sm:text-[3rem] md:text-[3.8rem]"
                  : "text-[2.75rem] sm:text-[4rem] md:text-[4.8rem] leading-[1.03]"
              }`}
              style={{ fontFamily: SERIF_FONT }}
            >
              {t.hero.title}
            </h1>
            <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed mb-8">
              {t.hero.subtitle}
            </p>
            <div className="flex flex-wrap gap-3.5">
              <a
                href="#reserve"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-medium transition-opacity hover:opacity-90 ${
                  isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                }`}
                style={{ backgroundColor: "#F7F3EE", color: "#23201E" }}
              >
                {t.hero.ctaPrimary}
                <ArrowRight size={14} />
              </a>
              <a
                href="#pricing"
                className={`inline-flex items-center gap-2 px-6 py-3 rounded-full text-xs font-medium border border-white/50 text-white hover:bg-white/10 transition-colors ${
                  isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                }`}
              >
                {t.hero.ctaSecondary}
              </a>
            </div>
          </div>
        </section>

        {/* Signature Treatments */}
        <section
          id="treatments"
          className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24"
        >
          <div className="text-center max-w-2xl mx-auto mb-14">
            <p
              className={`text-[11px] mb-3 ${eyebrowTracking}`}
              style={{ color: "#6B5644" }}
            >
              {t.signaturesSection.label}
            </p>
            <h2
              className={`font-light leading-tight ${
                isTh ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"
              }`}
              style={{
                fontFamily: SERIF_FONT,
                color: "#23201E",
              }}
            >
              {t.signaturesSection.title}
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {signatures.map((item) => (
              <div
                key={item.name}
                className="rounded-2xl border p-7 md:p-8 flex flex-col justify-between transition-colors hover:border-[#B5A899]"
                style={{ backgroundColor: "#FFFFFF", borderColor: "#E5DDD3" }}
              >
                <div>
                  <div
                    className={`flex items-center justify-between gap-2 text-xs mb-3 ${
                      isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.12em]"
                    }`}
                    style={{ color: "#6B5644" }}
                  >
                    <span className="inline-flex items-center gap-1.5">
                      <Clock size={12} />
                      {item.duration}
                    </span>
                    <span className="font-semibold" style={{ color: "#23201E" }}>
                      {item.price}
                    </span>
                  </div>
                  <h3
                    className="text-2xl md:text-3xl font-normal mb-2.5"
                    style={{
                      fontFamily: SERIF_FONT,
                      color: "#23201E",
                    }}
                  >
                    {item.name}
                  </h3>
                  <p
                    className="text-sm leading-relaxed mb-6"
                    style={{ color: "#6E655D" }}
                  >
                    {item.desc}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => handleChooseTreatment(item.name)}
                  className={`inline-flex items-center gap-2 text-xs font-medium self-start hover:opacity-70 transition-opacity ${
                    isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                  }`}
                  style={{ color: "#6B5644" }}
                >
                  {t.signaturesSection.cardCta} <ArrowRight size={12} />
                </button>
              </div>
            ))}
          </div>
        </section>

        {/* Interactive Pricing Menu */}
        <section
          id="pricing"
          className="py-16 md:py-24 border-t border-b"
          style={{ backgroundColor: "#ECE5DC", borderColor: "#DFD5C8" }}
        >
          <div className="max-w-4xl mx-auto px-5 md:px-10">
            <div className="text-center mb-10">
              <p
                className={`text-[11px] mb-3 ${eyebrowTracking}`}
                style={{ color: "#6B5644" }}
              >
                {t.pricingSection.label}
              </p>
              <h2
                className={`font-light ${
                  isTh ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"
                }`}
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#23201E",
                }}
              >
                {t.pricingSection.title}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={t.pricingSection.ariaTabs}
              className="flex flex-wrap justify-center gap-2 mb-10"
            >
              {(
                [
                  { id: "headspa", label: t.pricingSection.tabs.headspa },
                  { id: "hair", label: t.pricingSection.tabs.hair },
                  { id: "addons", label: t.pricingSection.tabs.addons },
                ] as const
              ).map((tab) => {
                const active = priceTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setPriceTab(tab.id)}
                    className={`px-5 py-2 rounded-full text-xs border transition-colors ${
                      isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                    }`}
                    style={
                      active
                        ? {
                            backgroundColor: "#23201E",
                            borderColor: "#23201E",
                            color: "#F7F3EE",
                          }
                        : {
                            backgroundColor: "transparent",
                            borderColor: "#C5B9AA",
                            color: "#5C544D",
                          }
                    }
                  >
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <div className="divide-y" style={{ borderColor: "#D6CBBF" }}>
              {pricing[priceTab].map((row) => (
                <div
                  key={row.name}
                  className="py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b"
                  style={{ borderColor: "#D6CBBF" }}
                >
                  <div>
                    <h3
                      className="text-2xl font-normal"
                      style={{
                        fontFamily: SERIF_FONT,
                        color: "#23201E",
                      }}
                    >
                      {row.name}
                    </h3>
                    <p className="text-xs mt-1" style={{ color: "#6E655D" }}>
                      {row.duration} · {row.note}
                    </p>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="text-base font-medium tabular-nums">
                      {row.price}
                    </span>
                    <button
                      type="button"
                      onClick={() => handleChooseTreatment(row.name)}
                      className={`px-4 py-1.5 rounded-full border text-[11px] transition-colors hover:bg-[#23201E] hover:text-[#F7F3EE] ${
                        isTh
                          ? "tracking-[0.02em]"
                          : "uppercase tracking-[0.12em]"
                      }`}
                      style={{ borderColor: "#6B5644", color: "#23201E" }}
                    >
                      {t.pricingSection.rowCta}
                    </button>
                  </div>
                </div>
              ))}
            </div>
            <p
              className="text-center text-xs mt-6"
              style={{ color: "#6B5644" }}
            >
              {t.pricingSection.disclaimer}
            </p>
          </div>
        </section>

        {/* Gallery */}
        <section
          id="gallery"
          className="max-w-6xl mx-auto px-5 md:px-10 py-16 md:py-24"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8">
            <figure>
              <div
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border mb-3"
                style={{ borderColor: "#E0D7CC" }}
              >
                <Image
                  src="/images/demos/aura/ritual.webp"
                  alt="Botanical head spa treatment essentials"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption
                className={`text-xs ${
                  isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                }`}
                style={{ color: "#6B5644" }}
              >
                {t.gallery.cap1}
              </figcaption>
            </figure>
            <figure>
              <div
                className="relative aspect-[4/3] rounded-2xl overflow-hidden border mb-3"
                style={{ borderColor: "#E0D7CC" }}
              >
                <Image
                  src="/images/demos/aura/lounge.webp"
                  alt="Maison Aura styling lounge"
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <figcaption
                className={`text-xs ${
                  isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                }`}
                style={{ color: "#6B5644" }}
              >
                {t.gallery.cap2}
              </figcaption>
            </figure>
          </div>
        </section>

        {/* Fictional Sample Team */}
        <section
          id="team"
          className="py-16 md:py-24 border-t border-b"
          style={{ backgroundColor: "#FFFFFF", borderColor: "#E5DDD3" }}
        >
          <div className="max-w-6xl mx-auto px-5 md:px-10">
            <div className="text-center max-w-xl mx-auto mb-12">
              <p
                className={`text-[11px] mb-3 ${eyebrowTracking}`}
                style={{ color: "#6B5644" }}
              >
                {t.teamSection.label}
              </p>
              <h2
                className={`font-light mb-3 ${
                  isTh ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"
                }`}
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#23201E",
                }}
              >
                {t.teamSection.title}
              </h2>
              <p className="text-xs" style={{ color: "#6B5644" }}>
                {t.teamSection.subtitle}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {team.map((member) => (
                <div
                  key={member.name}
                  className="rounded-2xl border p-8 text-center"
                  style={{ backgroundColor: "#F7F3EE", borderColor: "#E3DBD1" }}
                >
                  <div
                    className="w-16 h-16 mx-auto rounded-full border flex items-center justify-center mb-5 text-xl"
                    style={{
                      fontFamily: SERIF_FONT,
                      backgroundColor: "#ECE5DC",
                      borderColor: "#D2C5B6",
                      color: "#23201E",
                    }}
                  >
                    {member.initials}
                  </div>
                  <h3
                    className="text-2xl font-normal mb-1"
                    style={{
                      fontFamily: SERIF_FONT,
                      color: "#23201E",
                    }}
                  >
                    {member.name}
                  </h3>
                  <p
                    className={`text-[11px] mb-3 ${
                      isTh ? "tracking-[0.02em]" : "uppercase tracking-[0.14em]"
                    }`}
                    style={{ color: "#6B5644" }}
                  >
                    {member.role}
                  </p>
                  <p
                    className="text-sm leading-relaxed"
                    style={{ color: "#6E655D" }}
                  >
                    {member.bio}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Booking Enquiry Section */}
        <section
          id="reserve"
          className="max-w-5xl mx-auto px-5 md:px-10 py-16 md:py-24"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-5">
              <p
                className={`text-[11px] ${eyebrowTracking}`}
                style={{ color: "#6B5644" }}
              >
                {t.reserveSection.label}
              </p>
              <h2
                className={`font-light leading-tight ${
                  isTh ? "text-3xl md:text-4xl" : "text-4xl md:text-5xl"
                }`}
                style={{
                  fontFamily: SERIF_FONT,
                  color: "#23201E",
                }}
              >
                {t.reserveSection.title}
              </h2>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "#6E655D" }}
              >
                {t.reserveSection.desc}
              </p>

              <div className="pt-4 space-y-3 text-sm" style={{ color: "#5C544D" }}>
                <p className="flex items-start gap-2.5">
                  <MapPin
                    size={16}
                    className="shrink-0 mt-0.5"
                    style={{ color: "#6B5644" }}
                  />
                  <span>{t.reserveSection.address}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Clock
                    size={16}
                    className="shrink-0 mt-0.5"
                    style={{ color: "#6B5644" }}
                  />
                  <span>{t.reserveSection.hours}</span>
                </p>
                <p className="flex items-start gap-2.5">
                  <Sparkles
                    size={16}
                    className="shrink-0 mt-0.5"
                    style={{ color: "#6B5644" }}
                  />
                  <span>{t.reserveSection.perk}</span>
                </p>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div
                className="rounded-3xl border p-7 md:p-9"
                style={{ backgroundColor: "#FFFFFF", borderColor: "#E3DBD1" }}
              >
                {submitted ? (
                  <div className="py-10 text-center space-y-4">
                    <div
                      className="w-14 h-14 mx-auto rounded-full flex items-center justify-center"
                      style={{ backgroundColor: "#ECE5DC", color: "#23201E" }}
                    >
                      <CheckCircle2 size={26} />
                    </div>
                    <h3
                      className="text-3xl font-normal"
                      style={{ fontFamily: SERIF_FONT }}
                    >
                      {t.reserveSection.submitted.title}
                    </h3>
                    <p
                      className="text-sm max-w-md mx-auto leading-relaxed"
                      style={{ color: "#6E655D" }}
                    >
                      {isTh ? (
                        <>
                          นี่คือหน้ายืนยันจำลองสำหรับคุณ{" "}
                          <strong className="text-[#23201E]">{guestName}</strong>{" "}
                          — บริการ{" "}
                          <strong className="text-[#23201E]">
                            {selectedTreatment}
                          </strong>{" "}
                          เวลา{" "}
                          <strong className="text-[#23201E]">
                            {selectedTime} น.
                          </strong>
                          {preferredDate ? ` วันที่ ${preferredDate}` : ""}{" "}
                          ไม่มีการจองคิวหรือเรียกเก็บเงินจริง
                        </>
                      ) : (
                        <>
                          Demo confirmation for{" "}
                          <strong className="text-[#23201E]">{guestName}</strong>{" "}
                          —{" "}
                          <strong className="text-[#23201E]">
                            {selectedTreatment}
                          </strong>{" "}
                          at{" "}
                          <strong className="text-[#23201E]">
                            {selectedTime}
                          </strong>
                          {preferredDate ? ` on ${preferredDate}` : ""}. No real
                          booking or payment was created.
                        </>
                      )}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setGuestName("");
                        setGuestContact("");
                        setGuestNotes("");
                      }}
                      className={`px-5 py-2 rounded-full border text-xs ${
                        isTh
                          ? "tracking-[0.02em]"
                          : "uppercase tracking-[0.14em]"
                      }`}
                      style={{ borderColor: "#23201E", color: "#23201E" }}
                    >
                      {t.reserveSection.submitted.resetBtn}
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <div>
                      <label
                        htmlFor="aura-treatment"
                        className={`block text-[11px] mb-2 ${
                          isTh
                            ? "tracking-[0.02em]"
                            : "uppercase tracking-[0.16em]"
                        }`}
                        style={{ color: "#6E655D" }}
                      >
                        {t.reserveSection.form.treatmentLabel}
                      </label>
                      <select
                        id="aura-treatment"
                        value={selectedTreatment}
                        onChange={(e) => setSelectedTreatment(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                        style={{
                          backgroundColor: "#F7F3EE",
                          borderColor: "#DBD2C7",
                          color: "#23201E",
                        }}
                      >
                        {[
                          ...pricing.headspa,
                          ...pricing.hair,
                          ...pricing.addons,
                        ].map((item) => (
                          <option key={item.name} value={item.name}>
                            {item.name} — {item.price}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="aura-date"
                          className={`block text-[11px] mb-2 ${
                            isTh
                              ? "tracking-[0.02em]"
                              : "uppercase tracking-[0.16em]"
                          }`}
                          style={{ color: "#6E655D" }}
                        >
                          {t.reserveSection.form.dateLabel}
                        </label>
                        <div className="relative">
                          <input
                            id="aura-date"
                            type="date"
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                            style={{
                              backgroundColor: "#F7F3EE",
                              borderColor: "#DBD2C7",
                              color: "#23201E",
                            }}
                          />
                          <Calendar
                            size={14}
                            className="hidden sm:block pointer-events-none absolute right-3.5 top-1/2 -translate-y-1/2 opacity-40"
                          />
                        </div>
                      </div>

                      <div>
                        <span
                          className={`block text-[11px] mb-2 ${
                            isTh
                              ? "tracking-[0.02em]"
                              : "uppercase tracking-[0.16em]"
                          }`}
                          style={{ color: "#6E655D" }}
                        >
                          {t.reserveSection.form.timeLabel}
                        </span>
                        <div className="flex flex-wrap gap-1.5">
                          {TIME_SLOTS.map((slot) => (
                            <button
                              key={slot}
                              type="button"
                              aria-pressed={selectedTime === slot}
                              onClick={() => setSelectedTime(slot)}
                              className="px-3 py-1.5 rounded-full text-xs border transition-colors"
                              style={
                                selectedTime === slot
                                  ? {
                                      backgroundColor: "#23201E",
                                      borderColor: "#23201E",
                                      color: "#F7F3EE",
                                    }
                                  : {
                                      backgroundColor: "#F7F3EE",
                                      borderColor: "#DBD2C7",
                                      color: "#5C544D",
                                    }
                              }
                            >
                              {slot}
                            </button>
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label
                          htmlFor="aura-name"
                          className={`block text-[11px] mb-2 ${
                            isTh
                              ? "tracking-[0.02em]"
                              : "uppercase tracking-[0.16em]"
                          }`}
                          style={{ color: "#6E655D" }}
                        >
                          {t.reserveSection.form.nameLabel}
                        </label>
                        <input
                          id="aura-name"
                          type="text"
                          placeholder={t.reserveSection.form.namePlaceholder}
                          value={guestName}
                          onChange={(e) => setGuestName(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                          style={{
                            backgroundColor: "#F7F3EE",
                            borderColor: "#DBD2C7",
                            color: "#23201E",
                          }}
                        />
                      </div>
                      <div>
                        <label
                          htmlFor="aura-contact"
                          className={`block text-[11px] mb-2 ${
                            isTh
                              ? "tracking-[0.02em]"
                              : "uppercase tracking-[0.16em]"
                          }`}
                          style={{ color: "#6E655D" }}
                        >
                          {t.reserveSection.form.contactLabel}
                        </label>
                        <input
                          id="aura-contact"
                          type="text"
                          placeholder={t.reserveSection.form.contactPlaceholder}
                          value={guestContact}
                          onChange={(e) => setGuestContact(e.target.value)}
                          className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D]"
                          style={{
                            backgroundColor: "#F7F3EE",
                            borderColor: "#DBD2C7",
                            color: "#23201E",
                          }}
                        />
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="aura-notes"
                        className={`block text-[11px] mb-2 ${
                          isTh
                            ? "tracking-[0.02em]"
                            : "uppercase tracking-[0.16em]"
                        }`}
                        style={{ color: "#6E655D" }}
                      >
                        {t.reserveSection.form.notesLabel}
                      </label>
                      <textarea
                        id="aura-notes"
                        rows={3}
                        value={guestNotes}
                        onChange={(e) => setGuestNotes(e.target.value)}
                        placeholder={t.reserveSection.form.notesPlaceholder}
                        className="w-full px-4 py-2.5 rounded-xl border text-sm outline-none focus:border-[#6B5644] placeholder:text-[#6E655D] resize-y"
                        style={{
                          backgroundColor: "#F7F3EE",
                          borderColor: "#DBD2C7",
                          color: "#23201E",
                        }}
                      />
                    </div>

                    {formError && (
                      <p role="alert" className="text-xs text-red-700">
                        {formError}
                      </p>
                    )}

                    <button
                      type="submit"
                      className={`w-full py-3 rounded-full text-xs font-medium transition-opacity hover:opacity-90 ${
                        isTh
                          ? "tracking-[0.02em]"
                          : "uppercase tracking-[0.16em]"
                      }`}
                      style={{ backgroundColor: "#23201E", color: "#F7F3EE" }}
                    >
                      {t.reserveSection.form.submitBtn}
                    </button>
                    <p
                      className="text-[11px] text-center"
                      style={{ color: "#6B5644" }}
                    >
                      {t.reserveSection.form.helperPrefix}
                      <Link
                        href="/start?service=business-websites&demo=maison-aura"
                        className="underline underline-offset-2 font-semibold"
                        style={{ color: "#1D4ED8" }}
                      >
                        {t.reserveSection.form.helperLink}
                      </Link>
                    </p>
                  </form>
                )}
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer + Origoform CTA */}
      <footer
        className="border-t"
        style={{
          backgroundColor: "#23201E",
          borderColor: "#332E2B",
          color: "#F7F3EE",
        }}
      >
        <div className="max-w-6xl mx-auto px-5 md:px-10 py-14 flex flex-col md:flex-row md:items-center justify-between gap-8">
          <div>
            <p
              className="text-2xl tracking-[0.22em] uppercase mb-2"
              style={{ fontFamily: SERIF_FONT }}
            >
              Maison Aura
            </p>
            <p className="text-sm text-white/65 max-w-sm">
              {t.footer.disclaimer}
            </p>
          </div>

          <div
            className="rounded-2xl p-6 border max-w-sm w-full"
            style={{
              backgroundColor: "rgba(255,255,255,0.04)",
              borderColor: "rgba(255,255,255,0.12)",
            }}
          >
            <p
              className={`text-[11px] text-[#D8BFA8] mb-1.5 ${
                isTh ? "tracking-[0.04em]" : "uppercase tracking-[0.14em]"
              }`}
            >
              {t.footer.eyebrow}
            </p>
            <p className="text-sm text-white/90 mb-4">{t.footer.ctaPrompt}</p>
            <div className="flex flex-wrap gap-2.5">
              <Link
                href="/start?service=business-websites&demo=maison-aura"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium text-white transition-opacity hover:opacity-90"
                style={{ backgroundColor: "#B24C2E" }}
              >
                {t.footer.ctaPrimary}
                <ArrowRight size={12} />
              </Link>
              <Link
                href="/demos"
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full text-xs font-medium border border-white/25 text-white/85 hover:bg-white/10"
              >
                {t.footer.ctaSecondary}
              </Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
