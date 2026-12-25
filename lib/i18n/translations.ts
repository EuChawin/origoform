import type { Locale } from "@/lib/i18n/LanguageProvider";

export const TRANSLATIONS = {
  en: {
    nav: {
      demos: "Demos",
      services: "Services",
      about: "About",
      quote: "Get a Quote",
      quoteShort: "Quote",
      portfolio: "Founder Portfolio",
      openMenu: "Open menu",
      closeMenu: "Close menu",
      skipToMain: "Skip to main content",
    },
    footer: {
      subtitle:
        "Independent Bangkok technology firm founded by Chawin Phaikeaw. First-principles websites, software, and practical AI workflows.",
      groups: {
        company: "Origoform",
        demos: "Live Demos",
        founder: "Founder",
      },
      links: {
        home: "Home",
        demos: "All Demos",
        services: "Services & Pricing",
        about: "About Origoform",
        start: "Start a Project",
        portfolio: "Chawin's Portfolio",
        email: "Direct Email",
      },
      copyright: "© {year} Origoform. Founded by Chawin Phaikeaw.",
      tagline: "Bangkok, Thailand · Working Worldwide",
    },
    home: {
      hero: {
        badge: "Origoform · Independent Technology Firm",
        titleBefore: "First-principles digital products, shaped ",
        titleItalic: "cleanly.",
        subtitle:
          "Founded and engineered by Chawin Phaikeaw in Bangkok. Fast landing pages, portfolios, and small business websites built in 1–3 weeks — fixed starter pricing from ฿3,500 (TH) / $180 (Intl.), direct engineer access, and 100% code ownership.",
        primaryCta: "Explore Live Demos",
        secondaryCta: "Get a Free Quote",
        principles: [
          {
            label: "Direct Engineer Access",
            detail: "Work directly with the builder from first brief to final launch — no account managers.",
          },
          {
            label: "Clear Fixed Scope",
            detail: "Plain written deliverables, timeline, and honest starter pricing before you commit.",
          },
          {
            label: "Full Ownership",
            detail: "Your domain, hosting, and GitHub repository stay 100% in your hands.",
          },
        ],
      },
      demosPreview: {
        label: "Website Demonstrations",
        headline: "See what your website could look like.",
        subtitle:
          "Four interactive, standalone concept websites across café, salon/head spa, interior architecture, and SaaS product launch. Fictional demo brands — not client engagements.",
        viewAll: "View all 4 demos",
        openDemo: "Open live demo",
        similar: "Build like this",
      },
      servicesOverview: {
        label: "Services",
        headline: "Three clear ways to launch — or fix — your site.",
        subtitle:
          "Productized web packages ready to book now, plus limited custom slots for web apps and AI workflow prototypes.",
        compareCta: "Compare packages & pricing",
        startingFrom: "Starting from",
        detailsScope: "Details & scope",
        requestQuote: "Get a quote",
      },
      process: {
        label: "How It Works",
        headline: "A calm, predictable four-step build process.",
        subtitle:
          "Simple steps from first message to live site — with a real clickable preview before you pay the final half.",
      },
      founder: {
        label: "Meet the Founder",
        headline: "Small by design, accountable from start to finish.",
        p1: "Origoform is founded and led by Chawin Phaikeaw, a Computer Engineering student at KMITL in Bangkok. Origo (origin, first principles) + Form (structure, tangible shape) reflects how every project is built: modern Next.js and Tailwind CSS engineered from scratch instead of bloated templates.",
        p2: "Chawin's background spans GCI World 2026 (University of Tokyo Matsuo-Iwasawa Lab), the ODOS program at Aalto University in Finland, competitive ML builds, and hands-on AI evaluation, human feedback, and multimodal visual reasoning work with Mercor and Outlier. Origoform caps active builds at 1–2 projects at a time so every client gets full focus.",
        primaryCta: "About Origoform",
        secondaryCta: "Founder Portfolio",
      },
      cta: {
        label: "Start a Conversation",
        headline: "Need a clean website, portfolio, or landing page?",
        body: "Share a short summary of what you need. You'll get a direct reply within 24–48 hours with honest feedback and a clear next step — no pressure either way.",
        primaryCta: "Request a Quote",
        secondaryCta: "Review Services & Pricing",
        emailCta: "Email Directly",
      },
    },
    about: {
      label: "About Origoform",
      title: "Built from first principles, shaped cleanly.",
      intro:
        "Origoform is an independent technology firm based in Bangkok, founded by Chawin Phaikeaw. We design and engineer fast websites, custom digital interfaces, and practical software built to last.",
      meaningLabel: "Why \"Origoform\"",
      meaningCards: [
        {
          word: "Origo",
          origin: "Latin · Origin & First Principles",
          body: "Start from the root problem — not a bloated template or trend. Every layout, architecture, and workflow begins with what the business actually needs.",
        },
        {
          word: "Form",
          origin: "Latin · Structure & Tangible Shape",
          body: "Turn clear thinking into clean, reliable software. Minimalist interfaces, fast loading speeds, maintainable code, and zero agency bloat.",
        },
      ],
      roadmapLabel: "Where We're Going",
      roadmapHeading: "Honest today, structured to grow.",
      roadmapNote:
        "Origoform operates today as a focused, founder-led firm taking 1–2 client projects at a time. As real client work and collaborators grow, the brand is structured to expand cleanly across three capabilities:",
      roadmapPhases: [
        {
          tag: "Available Now",
          title: "Digital",
          desc: "Design-led websites, landing pages, personal portfolios, small business sites, and mobile-first refreshes.",
        },
        {
          tag: "Custom Inquiry",
          title: "Systems",
          desc: "Select custom web applications, internal dashboards, and practical API / AI workflow automation prototypes.",
        },
        {
          tag: "Long-Term",
          title: "Labs",
          desc: "Internal tools, R&D experiments, and future proprietary SaaS products built with real-world utility.",
        },
      ],
      founderLabel: "Founder & Engineering Background",
      founderBody:
        "Chawin Phaikeaw (ชวิน ไพรเขียว) studies Computer Engineering (International Program) at KMITL, Bangkok. Before founding Origoform, he built machine learning and software prototypes through GCI World 2026 (UTokyo Matsuo-Iwasawa Lab), the ODOS program at Aalto University in Finland, and AI evaluation / multimodal reasoning work with Mercor and Outlier.",
      founderCta: "Visit Chawin's Portfolio",
      startCta: "Start a Project",
    },
    services: {
      intro: "Transparent starting ranges — final quotes follow a short written scope.",
      pricingMarketNote:
        "USD rates reflect international market pricing, not direct THB currency conversions.",
      currencyLabel: "Currency display",
      currencies: {
        both: "THB & USD",
        THB: "THB (Thailand)",
        USD: "USD (Intl.)",
      },
      startingRange: "Estimated starting range",
      requestQuote: "Request a Quote",
      fullScopeFit: "Full Scope & Fit",
      includedDeliverables: "Included Deliverables",
      typicalPackages: "Typical Packages",
      addonsLabel: "Support & Advisory",
      addonsHeading: "Ongoing Care & Quick Chat.",
      termsLabel: "Terms & Responsibilities",
      termsHeading: "Clear expectations before we start.",
      termsCards: [
        {
          title: "Pages & Revision Limits",
          body: "Each package clearly lists its page count and includes 2 focused rounds of revisions before launch. Additional pages, redesigns after approval, or unlimited revisions are outside starter scope and quoted separately.",
        },
        {
          title: "Domain & Hosting Ownership",
          body: "Your domain and hosting stay registered in your own accounts — never locked under ours. Static sites on Cloudflare Pages, Vercel, or Netlify free tiers often cost $0/mo, leaving just your domain (~$10–$15/yr).",
        },
        {
          title: "Content & Imagery",
          body: "You provide your business text, logo (if any), and photos. We help organize the layout, typography, and placeholder guidance so everything reads cleanly on desktop and mobile.",
        },
        {
          title: "Payment Milestones & Extras",
          body: "Direct projects use a 50/50 split: 50% deposit to begin and 50% upon live preview approval before handover. Optional monthly care (฿1,200–฿2,500/mo in Thailand; $50–$120/mo intl.) covers small text/photo edits and upkeep; extra features are quoted upfront.",
        },
      ],
      scopeLabel: "Honest Scope",
      scopeHeading: "What we handle directly vs. what needs specialists.",
      scopeYesTitle: "What Origoform builds",
      scopeYes: [
        "Clean responsive landing pages, personal portfolios, and small business websites",
        "Modern Next.js & Tailwind CSS builds",
        "Contact & inquiry forms routed to email or spreadsheets",
        "Visual refreshes, mobile fixes & basic SEO setup",
        "Deployment & full GitHub / domain handover",
      ],
      scopeNoTitle: "Outside current scope",
      scopeNo: [
        "Complex custom SaaS apps, heavy backend engineering, or payment / checkout systems",
        "Native iOS / Android apps",
        "Custom enterprise AI/ML pipelines or large database platforms",
        "Full brand-identity books, custom illustrations, or paid ads",
        "Urgent 24-hour rush rebuilds",
      ],
      processLabel: "Process",
      processHeading: "From first message to launch.",
      faqLabel: "FAQ",
      faqHeading: "Common questions before starting.",
      closingHeading: "Ready to scope a project?",
      closingBody:
        "Tell us what you need and your rough budget — even if you're still exploring. You'll get an honest reply within 24–48 hours.",
      closingCta: "Start a Project",
      detail: {
        backToServices: "Back to Services",
        startingRange: "Starting Range",
        typicalTimeline: "Typical timeline",
        freeChatNote: "Free 15-min project chat included",
        problemLabel: "The Problem",
        approachLabel: "How Origoform Approaches It",
        packagesLabel: "Packages",
        packagesHeading: "Common starting points.",
        deliverablesLabel: "Deliverables",
        goodFitLabel: "Good Fit If",
        notFitLabel: "Not the Right Fit If",
      },
    },
    start: {
      serviceLabel: "What do you need help with?",
      serviceOptions: [
        { id: "landing-pages", label: "Portfolio / Landing Page" },
        { id: "business-websites", label: "Small Business Website" },
        { id: "website-refresh", label: "Website Refresh / Fixes" },
        { id: "care-retainer", label: "Monthly Care" },
        { id: "other", label: "Something Else" },
      ],
      budgetLabel: "Approximate budget range",
      marketThb: "Thailand (THB)",
      marketUsd: "Intl. (USD)",
      timelineLabel: "Target timeline",
      nameLabel: "Your Name",
      namePlaceholder: "Alex Tan",
      emailLabel: "Email",
      emailPlaceholder: "you@company.com",
      companyLabel: "Company / Project (Optional)",
      companyPlaceholder: "Independent / Startup / Business",
      contactHandleLabel: "LINE ID / Phone (Optional)",
      contactHandlePlaceholder: "@yourline or phone number",
      sourceLabel: "How did you find Origoform? (Optional)",
      sourcePlaceholder: "Select one...",
      summaryLabel: "Tell us about the project",
      summaryPlaceholder:
        "What are you trying to build or fix? Any existing website links, key features, or deadlines?",
      submitBtn: "Send Project Brief",
      submittingBtn: "Sending brief...",
      privacyNote:
        "Your brief goes straight to the founder's private inbox. Never shared, never added to a mailing list.",
      demoContextPrefix: "Inspired by live demo:",
      demoContextLink: "Preview demo again",
      businessTypeLabel: "Business / Project Type (Optional)",
      businessTypePlaceholder: "Select type...",
      businessTypeOptions: [
        { value: "Personal / Portfolio", label: "Personal / Portfolio" },
        { value: "Startup / SaaS Product", label: "Startup / SaaS Product" },
        { value: "Café / Restaurant", label: "Café / Restaurant" },
        { value: "Salon / Spa / Clinic", label: "Salon / Spa / Clinic" },
        { value: "Studio / Consulting", label: "Studio / Consulting" },
        { value: "Local Business", label: "Local Business" },
        { value: "Other", label: "Other" },
      ],
      preferredLangLabel: "Preferred Website Language",
      preferredLangOptions: [
        { value: "thai", label: "Thai (TH)" },
        { value: "english", label: "English (EN)" },
        { value: "bilingual", label: "Bilingual (TH + EN)" },
      ],
      referenceUrlLabel: "Existing or Reference Website (Optional)",
      referenceUrlPlaceholder: "https://... or demo link",
      successTitle: "Inquiry received.",
      successBody:
        "Thanks for sharing your project. Every brief is reviewed personally and answered within 24–48 hours with honest feedback and next steps.",
      submitAnother: "Submit another inquiry",
      browseWork: "Explore Live Demos",
      errors: {
        name: "Please enter your name.",
        email: "Please enter a valid email address.",
        summary: "Please share a brief description (at least 10 characters).",
        generic: "Something went wrong. Please email directly.",
        network: "Network error. Please try again or email directly.",
      },
      nextLabel: "What Happens Next",
      nextSteps: [
        {
          n: "01",
          t: "Personal review",
          d: "Chawin reads every brief directly and replies within 24–48 hours.",
        },
        {
          n: "02",
          t: "15-min project chat",
          d: "Quick free chat over email, LINE, or a short call to align on pages and confirm fit.",
        },
        {
          n: "03",
          t: "Written fixed-scope quote",
          d: "Clear deliverables, timeline, milestone billing, and zero surprise fees.",
        },
      ],
      directLabel: "Prefer Direct Contact?",
      copyEmail: "Copy email",
      copied: "Copied",
      fastworkBtn: "Book via Fastwork Thailand",
    },
    demos: {
      label: "Website Demonstrations",
      title: "Demos.",
      subtitle:
        "Four complete, interactive concept websites — each with its own visual identity, typography, palette, and user journey. Explore them live before we talk.",
      disclaimer:
        "These are self-initiated concept demonstrations with fictional brands, sample pricing, and simulated forms — not real client engagements.",
      conceptBadge: "Concept Demo",
      paletteLabel: "Palette",
      openDemo: "Open Live Demo",
      requestSimilar: "Request Similar",
      filters: {
        all: "All (4)",
        cafe: "Café & Restaurant",
        salon: "Salon & Head Spa",
        service: "Architecture & Services",
      },
      ctaLabel: "Build Yours",
      ctaHeading: "Want a website tailored to your business?",
      ctaBody:
        "Pick the feel you like as a starting point — we'll adapt the layout, colors, copy, and features cleanly around your real brand.",
      ctaPrimary: "Start a Project",
      ctaSecondary: "Compare Services & Pricing",
    },
    pageHeaders: {
      services: {
        label: "Services & Pricing",
        title: "Services.",
        description:
          "Simple, realistically scoped website services for individuals, founders, and small businesses in Thailand and worldwide. Starter pricing is listed honestly below — final quotes are always fixed in writing before work begins.",
        note: "",
      },
      start: {
        label: "Start a Project",
        title: "Request a quote.",
        description:
          "Share a few details about the website, portfolio, or page refresh you have in mind. You'll hear back directly from Origoform within 24–48 hours — no sales team, no pressure.",
        note: "",
      },
    },
  },
  th: {
    nav: {
      demos: "ตัวอย่างเว็บ",
      services: "บริการ",
      about: "เกี่ยวกับเรา",
      quote: "ขอใบเสนอราคา",
      quoteShort: "ขอราคา",
      portfolio: "พอร์ตผู้ก่อตั้ง",
      openMenu: "เปิดเมนู",
      closeMenu: "ปิดเมนู",
      skipToMain: "ข้ามไปยังเนื้อหาหลัก",
    },
    footer: {
      subtitle:
        "ทีมเทคโนโลยีอิสระในกรุงเทพฯ ก่อตั้งโดย ชวิน ไพรเขียว รับพัฒนาเว็บไซต์ ซอฟต์แวร์ และระบบ AI ที่เน้นพื้นฐานที่ถูกต้องและใช้งานได้จริง",
      groups: {
        company: "Origoform",
        demos: "ตัวอย่างเว็บไซต์",
        founder: "ผู้ก่อตั้ง",
      },
      links: {
        home: "หน้าแรก",
        demos: "ตัวอย่างเว็บทั้งหมด",
        services: "บริการและราคา",
        about: "เกี่ยวกับ Origoform",
        start: "เริ่มโปรเจกต์",
        portfolio: "พอร์ตส่วนตัวชวิน",
        email: "ส่งอีเมลโดยตรง",
      },
      copyright: "© {year} Origoform · ก่อตั้งโดย ชวิน ไพรเขียว",
      tagline: "กรุงเทพฯ, ประเทศไทย · รับงานทั่วโลก",
    },
    home: {
      hero: {
        badge: "Origoform · สตูดิโอและทีมเทคโนโลยีอิสระ",
        titleBefore: "เว็บไซต์และระบบดิจิทัลที่สร้างจาก",
        titleItalic: "พื้นฐานที่ถูกต้อง",
        subtitle:
          "ก่อตั้งและพัฒนาโดย ชวิน ไพรเขียว ออกแบบและสร้าง Landing Page, พอร์ตโฟลิโอ และเว็บธุรกิจขนาดเล็กเสร็จใน 1–3 สัปดาห์ ราคาเริ่มต้นชัดเจนที่ ฿3,500 (ปรับโฉมเว็บ) และ ฿4,500 (สร้างเว็บใหม่) คุยตรงกับคนทำ และเป็นเจ้าของโค้ด 100%",
        primaryCta: "ดูตัวอย่างเว็บไซต์จริง",
        secondaryCta: "ขอใบเสนอราคาฟรี",
        principles: [
          {
            label: "คุยตรง ไม่มีคนกลาง",
            detail: "คุยกับผู้พัฒนาโดยตรงตั้งแต่ทักมาครั้งแรกจนถึงวันเอาเว็บขึ้นจริง",
          },
          {
            label: "ขอบเขตและราคาชัดเจน",
            detail: "สรุปรายการหน้าเว็บ ระยะเวลา และราคาเป็นลายลักษณ์อักษรให้ชัดเจนก่อนเริ่มงาน",
          },
          {
            label: "เป็นเจ้าของทุกอย่าง 100%",
            detail: "ทั้งโดเมน โฮสติ้ง และโค้ดบน GitHub เป็นชื่อของคุณทั้งหมด",
          },
        ],
      },
      demosPreview: {
        label: "ตัวอย่างเว็บไซต์จริง",
        headline: "ลองกดดูว่าเว็บธุรกิจของคุณจะออกมาหน้าตาแบบไหน",
        subtitle:
          "4 เว็บไซต์ตัวอย่างที่กดใช้งานได้จริง แยกดีไซน์และตัวตนคนละแบบ ทั้งคาเฟ่ ซาลอน/เฮดสปา สตูดิโอออกแบบ และหน้าเปิดตัว SaaS — ทั้งหมดเป็นแบรนด์สมมติ ไม่ใช่งานลูกค้าจริง",
        viewAll: "ดูตัวอย่างทั้งหมด 4 เว็บ",
        openDemo: "เปิดดูเว็บตัวอย่าง",
        similar: "อยากได้แบบนี้",
      },
      servicesOverview: {
        label: "บริการที่รับทำ",
        headline: "3 บริการชัดเจน สำหรับเปิดเว็บใหม่หรือปรับโฉมเว็บเดิม",
        subtitle:
          "แพ็กเกจทำเว็บที่พร้อมเริ่มงานทันที พร้อมคิวจำนวนจำกัดสำหรับโปรเจกต์เว็บแอปและต้นแบบระบบ AI เฉพาะทาง",
        compareCta: "เทียบแพ็กเกจและราคา",
        startingFrom: "เริ่มต้นที่",
        detailsScope: "รายละเอียดและขอบเขต",
        requestQuote: "ขอใบเสนอราคา",
      },
      process: {
        label: "ขั้นตอนการทำงาน",
        headline: "4 ขั้นตอนชัดเจน ตามงานง่าย ไม่ซับซ้อน",
        subtitle:
          "ตั้งแต่เริ่มคุยจนเอาเว็บขึ้นจริง มีลิงก์ตัวอย่างให้ลองเปิดตรวจก่อนจ่ายงวดที่เหลือเสมอ",
      },
      founder: {
        label: "รู้จักผู้ก่อตั้ง",
        headline: "ดูแลอย่างใกล้ชิด รับผิดชอบตั้งแต่ต้นจนจบ",
        p1: "Origoform ก่อตั้งและดูแลโดย ชวิน ไพรเขียว นักศึกษาวิศวกรรมคอมพิวเตอร์ สจล. (KMITL) ชื่อ Origo (รากฐาน / จุดเริ่มต้น) + Form (โครงสร้างที่จับต้องได้) สะท้อนวิธีทำงานของเราที่สร้างด้วย Next.js และ Tailwind CSS ตั้งแต่พื้นฐาน ไม่ใช้เทมเพลตสำเร็จรูปที่โหลดช้า",
        p2: "ประสบการณ์ของผู้ก่อตั้งครอบคลุมโครงการ GCI World 2026 (Matsuo-Iwasawa Lab, University of Tokyo), โครงการ ODOS ที่ Aalto University ฟินแลนด์, การแข่งขัน Machine Learning รวมถึงงานประเมินผลโมเดล AI และวิเคราะห์ภาพ/วิดีโอแบบ Multimodal กับ Mercor และ Outlier โดยตั้งใจรับงานครั้งละ 1–2 โปรเจกต์เพื่อให้ทุกงานเรียบร้อยจริง ๆ",
        primaryCta: "เกี่ยวกับ Origoform",
        secondaryCta: "ดูพอร์ตส่วนตัวชวิน",
      },
      cta: {
        label: "เริ่มพูดคุย",
        headline: "กำลังมองหาคนทำเว็บไซต์ พอร์ตโฟลิโอ หรือ Landing Page อยู่ไหมครับ?",
        body: "ส่งรายละเอียดคร่าว ๆ มาเล่าให้ฟังได้เลยครับ เราจะตอบกลับภายใน 24–48 ชั่วโมง พร้อมความเห็นตรงไปตรงมาและขั้นตอนถัดไป คุยกันก่อนได้ ไม่กดดันครับ",
        primaryCta: "ขอใบเสนอราคา",
        secondaryCta: "ดูบริการและราคา",
        emailCta: "ส่งอีเมลโดยตรง",
      },
    },
    about: {
      label: "เกี่ยวกับ Origoform",
      title: "สร้างจากพื้นฐานที่ถูกต้อง ในรูปแบบที่เรียบง่ายและชัดเจน",
      intro:
        "Origoform เป็นทีมเทคโนโลยีอิสระในกรุงเทพฯ ก่อตั้งโดย ชวิน ไพรเขียว เราออกแบบและพัฒนาเว็บไซต์ที่โหลดไว หน้าตาเป็นมืออาชีพ และระบบซอฟต์แวร์ที่ใช้งานได้จริงในระยะยาว",
      meaningLabel: "ที่มาของชื่อ Origoform",
      meaningCards: [
        {
          word: "Origo",
          origin: "ละติน · จุดเริ่มต้นและหลักการพื้นฐาน",
          body: "เริ่มจากการแก้ปัญหาที่ต้นตอจริง ไม่ใช่แค่หยิบเทมเพลตสำเร็จรูปมาปรับสี ทุกโครงสร้างและระบบออกแบบตามสิ่งที่ธุรกิจต้องการจริง",
        },
        {
          word: "Form",
          origin: "ละติน · โครงสร้างและรูปทรงที่จับต้องได้",
          body: "แปลงความคิดที่ชัดเจนให้กลายเป็นซอฟต์แวร์ที่สะอาดตา โหลดไว ดูแลต่อง่าย และไม่มีขั้นตอนซับซ้อนแบบเอเจนซี่ใหญ่",
        },
      ],
      roadmapLabel: "ทิศทางระยะยาว",
      roadmapHeading: "ตรงไปตรงมาในวันนี้ พร้อมเติบโตในอนาคต",
      roadmapNote:
        "ปัจจุบัน Origoform ทำงานแบบ founder-led โดยรับงานครั้งละ 1–2 โปรเจกต์เพื่อรักษาคุณภาพ เมื่อผลงานและทีมขยายตัว โครงสร้างแบรนด์พร้อมรองรับ 3 สายงานอย่างชัดเจน:",
      roadmapPhases: [
        {
          tag: "เปิดรับงานแล้ว",
          title: "Digital",
          desc: "เว็บไซต์ธุรกิจ, Landing Page, พอร์ตโฟลิโอส่วนตัว และการปรับโฉมเว็บเดิมให้รองรับมือถือและโหลดไว",
        },
        {
          tag: "สอบถามเฉพาะโปรเจกต์",
          title: "Systems",
          desc: "ต้นแบบเว็บแอปพลิเคชัน แดชบอร์ดภายใน และระบบอัตโนมัติที่เชื่อมกับ API / AI ตามโจทย์เฉพาะ",
        },
        {
          tag: "เป้าหมายระยะยาว",
          title: "Labs",
          desc: "เครื่องมือภายใน งานทดลองด้านเทคนิค และผลิตภัณฑ์ SaaS ของ Origoform เองในอนาคต",
        },
      ],
      founderLabel: "ประวัติผู้ก่อตั้ง",
      founderBody:
        "ชวิน ไพรเขียว กำลังศึกษาด้านวิศวกรรมคอมพิวเตอร์ (หลักสูตรนานาชาติ) ที่ สจล. (KMITL) กรุงเทพฯ มีประสบการณ์สร้างโปรเจกต์ด้าน Machine Learning และซอฟต์แวร์ผ่านโครงการ GCI World 2026 (UTokyo Matsuo-Iwasawa Lab), โครงการ ODOS ที่ Aalto University ฟินแลนด์ และงานประเมินผลโมเดล AI แบบ Multimodal กับ Mercor และ Outlier",
      founderCta: "ดูพอร์ตส่วนตัวของชวิน",
      startCta: "เริ่มโปรเจกต์",
    },
    services: {
      intro:
        "แจ้งช่วงราคาเริ่มต้นชัดเจน — ราคาจริงจะสรุปเป็นลายลักษณ์อักษรให้หลังคุยขอบเขตงานครับ",
      pricingMarketNote:
        "ราคา USD เป็นเรทสำหรับลูกค้าต่างประเทศ ไม่ใช่การแปลงค่าเงินบาทโดยตรง",
      currencyLabel: "แสดงสกุลเงิน",
      currencies: {
        both: "THB & USD",
        THB: "THB (ไทย)",
        USD: "USD (ต่างประเทศ)",
      },
      startingRange: "ช่วงราคาเริ่มต้น",
      requestQuote: "ขอใบเสนอราคา",
      fullScopeFit: "ดูรายละเอียดและความเหมาะสม",
      includedDeliverables: "สิ่งที่ได้รับ",
      typicalPackages: "แพ็กเกจแนะนำ",
      addonsLabel: "บริการเสริมและพูดคุยเบื้องต้น",
      addonsHeading: "ดูแลรายเดือน & คุยปรึกษาเบื้องต้น",
      termsLabel: "เงื่อนไขและความรับผิดชอบ",
      termsHeading: "ข้อตกลงที่ชัดเจนก่อนเริ่มงาน",
      termsCards: [
        {
          title: "จำนวนหน้าและรอบแก้งาน",
          body: "ทุกแพ็กเกจระบุจำนวนหน้าชัดเจนและรวมรอบแก้ไข 2 รอบก่อนเปิดจริง หากเพิ่มหน้า เปลี่ยนดีไซน์หลังอนุมัติ หรือแก้ไขไม่จำกัดรอบ จะไม่อยู่ในแพ็กเกจเริ่มต้นและประเมินราคาแยกครับ",
        },
        {
          title: "สิทธิ์ความเป็นเจ้าของโดเมน & โฮสติ้ง",
          body: "ชื่อโดเมนและโฮสติ้งจดในบัญชีของคุณโดยตรง ไม่ล็อกไว้ใต้บัญชีเรา สำหรับเว็บ Static บน Cloudflare Pages, Vercel หรือ Netlify แพ็กเกจฟรีมักไม่มีค่ารายเดือน ($0) เหลือแค่ค่าโดเมนประมาณ 400–550 บาท/ปี",
        },
        {
          title: "ข้อความและรูปภาพ",
          body: "ลูกค้าเป็นคนเตรียมข้อมูลธุรกิจ โลโก้ (ถ้ามี) และรูปถ่าย ส่วนเราช่วยจัดวางโครงสร้าง ฟอนต์ และแนะนำขนาดรูปให้ดูสวยลงตัวทั้งคอมและมือถือ",
        },
        {
          title: "งวดการชำระเงิน & ค่าดูแลเพิ่มเติม",
          body: "งานจ้างตรงแบ่งจ่าย 50/50: มัดจำ 50% เพื่อเริ่มงาน และจ่ายอีก 50% เมื่อตรวจลิงก์ตัวอย่างเรียบร้อยก่อนส่งมอบ ตัวเลือกดูแลรายเดือน (฿1,200–฿2,500/เดือน ในไทย; $50–$120/เดือน ต่างประเทศ) ช่วยแก้ข้อความ/รูปเล็กน้อย ส่วนฟีเจอร์พิเศษแจ้งราคาก่อนเสมอ",
        },
      ],
      scopeLabel: "ขอบเขตงานตรงไปตรงมา",
      scopeHeading: "งานที่เรารับทำ vs. งานที่ยังไม่รับในตอนนี้",
      scopeYesTitle: "งานที่ Origoform รับทำ",
      scopeYes: [
        "Landing Page, พอร์ตโฟลิโอส่วนตัว และเว็บไซต์ธุรกิจขนาดเล็กที่รองรับทุกหน้าจอ",
        "พัฒนาด้วย Next.js และ Tailwind CSS",
        "ฟอร์มติดต่อหรือสอบถาม ส่งข้อมูลเข้าอีเมลหรือสเปรดชีต",
        "ปรับโฉมเว็บเดิม แก้ปัญหาหน้าจอมือถือ และตั้งค่า SEO พื้นฐาน",
        "ช่วยนำเว็บขึ้นออนไลน์ เชื่อมโดเมน และส่งมอบโค้ดบน GitHub ครบชุด",
      ],
      scopeNoTitle: "งานที่ยังไม่รับในตอนนี้",
      scopeNo: [
        "เว็บแอป SaaS ซับซ้อน งาน Backend หนัก ๆ หรือระบบตะกร้าสินค้าและการตัดเงินออนไลน์",
        "แอปมือถือ Native iOS / Android",
        "ระบบ AI/ML ระดับองค์กร หรือฐานข้อมูลขนาดใหญ่",
        "งานออกแบบแบรนด์/โลโก้ครบชุด ภาพประกอบวาดเอง หรือการยิงโฆษณา",
        "งานด่วนที่ต้องเสร็จภายใน 24 ชั่วโมง",
      ],
      processLabel: "ขั้นตอนการทำงาน",
      processHeading: "ตั้งแต่ทักมาครั้งแรกจนถึงวันเอาเว็บขึ้นจริง",
      faqLabel: "คำถามที่พบบ่อย",
      faqHeading: "ข้อสงสัยที่มักถามก่อนเริ่มงาน",
      closingHeading: "พร้อมคุยเรื่องโปรเจกต์แล้วหรือยังครับ?",
      closingBody:
        "ทักมาเล่าสิ่งที่อยากทำและงบคร่าว ๆ ได้เลยครับ ถึงจะยังอยู่ในช่วงดูข้อมูลอยู่ก็คุยกันได้ เราตอบกลับอย่างตรงไปตรงมาภายใน 24–48 ชั่วโมงครับ",
      closingCta: "เริ่มโปรเจกต์",
      detail: {
        backToServices: "กลับไปหน้าบริการ",
        startingRange: "ช่วงราคาเริ่มต้น",
        typicalTimeline: "ระยะเวลาทำงานโดยประมาณ",
        freeChatNote: "คุยปรึกษาโปรเจกต์ฟรี 15 นาที",
        problemLabel: "ปัญหาที่เจอบ่อย",
        approachLabel: "วิธีทำงานของ Origoform",
        packagesLabel: "แพ็กเกจ",
        packagesHeading: "รูปแบบแพ็กเกจเบื้องต้น",
        deliverablesLabel: "สิ่งที่คุณจะได้รับ",
        goodFitLabel: "เหมาะมากถ้า...",
        notFitLabel: "อาจยังไม่เหมาะถ้า...",
      },
    },
    start: {
      serviceLabel: "อยากให้ช่วยเรื่องไหนครับ?",
      serviceOptions: [
        { id: "landing-pages", label: "พอร์ตโฟลิโอ / Landing Page" },
        { id: "business-websites", label: "เว็บไซต์ธุรกิจขนาดเล็ก" },
        { id: "website-refresh", label: "ปรับโฉม / แก้ไขเว็บเดิม" },
        { id: "care-retainer", label: "ดูแลเว็บรายเดือน" },
        { id: "other", label: "อื่น ๆ" },
      ],
      budgetLabel: "งบประมาณคร่าว ๆ",
      marketThb: "ไทย (THB)",
      marketUsd: "ต่างประเทศ (USD)",
      timelineLabel: "ช่วงเวลาที่อยากให้เสร็จ",
      nameLabel: "ชื่อของคุณ",
      namePlaceholder: "เช่น คุณบีม / Alex Tan",
      emailLabel: "อีเมล",
      emailPlaceholder: "you@company.com",
      companyLabel: "บริษัท / ชื่อโปรเจกต์ (ถ้ามี)",
      companyPlaceholder: "งานส่วนตัว / ร้านค้า / ธุรกิจ",
      contactHandleLabel: "LINE ID / เบอร์โทร (ถ้ามี)",
      contactHandlePlaceholder: "@yourline หรือเบอร์ติดต่อ",
      sourceLabel: "รู้จัก Origoform จากช่องทางไหนครับ? (ไม่บังคับ)",
      sourcePlaceholder: "เลือกช่องทาง...",
      summaryLabel: "เล่าเรื่องโปรเจกต์คร่าว ๆ ได้เลยครับ",
      summaryPlaceholder:
        "อยากทำเว็บแบบไหน หรืออยากแก้ตรงไหนบ้างครับ? แนบลิงก์เว็บเดิม หน้าเว็บที่อยากได้ หรือเดดไลน์มาได้เลย",
      submitBtn: "ส่งรายละเอียดโปรเจกต์",
      submittingBtn: "กำลังส่งข้อมูล...",
      privacyNote:
        "ข้อมูลของคุณจะถูกส่งตรงถึงผู้ก่อตั้งเท่านั้น ไม่เปิดเผยต่อบุคคลภายนอก และไม่ส่งอีเมลโฆษณาครับ",
      demoContextPrefix: "อ้างอิงจากเว็บตัวอย่าง:",
      demoContextLink: "กลับไปดูเว็บตัวอย่าง",
      businessTypeLabel: "ประเภทธุรกิจ / โปรเจกต์ (ถ้ามี)",
      businessTypePlaceholder: "เลือกประเภท...",
      businessTypeOptions: [
        { value: "Personal / Portfolio", label: "งานส่วนตัว / พอร์ตโฟลิโอ" },
        { value: "Startup / SaaS Product", label: "สตาร์ตอัป / สินค้า SaaS" },
        { value: "Café / Restaurant", label: "คาเฟ่ / ร้านอาหาร" },
        { value: "Salon / Spa / Clinic", label: "ซาลอน / สปา / คลินิก" },
        { value: "Studio / Consulting", label: "สตูดิโอ / ที่ปรึกษา" },
        { value: "Local Business", label: "ธุรกิจ / ร้านค้าทั่วไป" },
        { value: "Other", label: "อื่น ๆ" },
      ],
      preferredLangLabel: "ภาษาของเว็บไซต์ที่ต้องการ",
      preferredLangOptions: [
        { value: "thai", label: "ภาษาไทย (TH)" },
        { value: "english", label: "ภาษาอังกฤษ (EN)" },
        { value: "bilingual", label: "2 ภาษา (TH + EN)" },
      ],
      referenceUrlLabel: "เว็บไซต์เดิม หรือลิงก์เว็บที่ชอบ (ถ้ามี)",
      referenceUrlPlaceholder: "https://... หรือลิงก์เว็บตัวอย่าง",
      successTitle: "ได้รับข้อมูลเรียบร้อยแล้วครับ",
      successBody:
        "ขอบคุณที่ส่งรายละเอียดมานะครับ เราจะอ่านด้วยตัวเองและตอบกลับภายใน 24–48 ชั่วโมง พร้อมความเห็นตรงไปตรงมาและขั้นตอนถัดไปครับ",
      submitAnother: "ส่งรายละเอียดเพิ่ม",
      browseWork: "ดูตัวอย่างเว็บไซต์จริง",
      errors: {
        name: "กรุณากรอกชื่อของคุณครับ",
        email: "กรุณากรอกอีเมลให้ถูกต้องครับ",
        summary: "รบกวนเล่ารายละเอียดคร่าว ๆ อย่างน้อย 10 ตัวอักษรครับ",
        generic: "ส่งข้อมูลไม่สำเร็จ รบกวนส่งอีเมลมาโดยตรงแทนนะครับ",
        network: "เชื่อมต่อไม่สำเร็จ กรุณาลองใหม่อีกครั้งหรือส่งอีเมลโดยตรงนะครับ",
      },
      nextLabel: "ขั้นตอนหลังจากนี้",
      nextSteps: [
        {
          n: "01",
          t: "อ่านและตอบเองโดยผู้ก่อตั้ง",
          d: "ชวินอ่านรายละเอียดทุกข้อความด้วยตัวเอง และตอบกลับภายใน 24–48 ชั่วโมง",
        },
        {
          n: "02",
          t: "คุยสั้น ๆ 15 นาที (ฟรี)",
          d: "คุยกันสั้น ๆ ทางอีเมล, LINE หรือโทร เพื่อเช็กหน้าเว็บที่ต้องทำและความลงตัว",
        },
        {
          n: "03",
          t: "สรุปใบเสนอราคาชัดเจน",
          d: "ส่งขอบเขตงาน รายการหน้าเว็บ ระยะเวลา และราคาคงที่เป็นลายลักษณ์อักษร ไม่มีค่าใช้จ่ายแอบแฝง",
        },
      ],
      directLabel: "สะดวกติดต่อโดยตรงมากกว่า?",
      copyEmail: "คัดลอกอีเมล",
      copied: "คัดลอกแล้ว",
      fastworkBtn: "จ้างผ่าน Fastwork Thailand",
    },
    demos: {
      label: "ตัวอย่างเว็บไซต์",
      title: "ตัวอย่างเว็บ",
      subtitle:
        "เว็บไซต์คอนเซปต์ 4 สไตล์ที่เปิดกดใช้งานได้จริง แต่ละเว็บออกแบบสี ฟอนต์ และโครงสร้างแยกกันชัดเจน ลองกดเล่นก่อนคุยงานได้เลยครับ",
      disclaimer:
        "เว็บทั้งหมดนี้เป็นงานตัวอย่างที่สร้างขึ้นเอง ใช้แบรนด์สมมติ ราคาตัวอย่าง และฟอร์มจำลอง ไม่ใช่งานลูกค้าจริงครับ",
      conceptBadge: "เว็บตัวอย่าง",
      paletteLabel: "โทนสี",
      openDemo: "เปิดดูเว็บตัวอย่าง",
      requestSimilar: "อยากได้สไตล์นี้",
      filters: {
        all: "ทั้งหมด (4)",
        cafe: "คาเฟ่และร้านอาหาร",
        salon: "ซาลอนและเฮดสปา",
        service: "สถาปัตยกรรมและบริการ",
      },
      ctaLabel: "เริ่มทำเว็บของคุณ",
      ctaHeading: "อยากได้เว็บไซต์ที่ปรับให้เข้ากับแบรนด์ของคุณไหมครับ?",
      ctaBody:
        "เลือกสไตล์ที่ถูกใจเป็นจุดเริ่มต้นได้เลยครับ เราจะปรับโครงสร้าง โทนสี ข้อความ และฟีเจอร์ให้เหมาะกับธุรกิจจริงของคุณ",
      ctaPrimary: "เริ่มโปรเจกต์",
      ctaSecondary: "ดูบริการและราคา",
    },
    pageHeaders: {
      services: {
        label: "บริการและราคา",
        title: "บริการ",
        description:
          "บริการทำเว็บไซต์แบบตรงไปตรงมา สำหรับบุคคลทั่วไป ผู้ก่อตั้ง และธุรกิจขนาดเล็ก ทั้งในไทยและต่างประเทศ ระบุราคาเริ่มต้นไว้ชัดเจนด้านล่าง ส่วนราคาจริงจะสรุปเป็นลายลักษณ์อักษรให้ก่อนเริ่มงานเสมอ",
        note: "",
      },
      start: {
        label: "เริ่มโปรเจกต์",
        title: "ขอใบเสนอราคา",
        description:
          "เล่าสั้น ๆ เกี่ยวกับเว็บไซต์ พอร์ตโฟลิโอ หรือหน้าเว็บที่อยากปรับปรุงได้เลยครับ เราจะตอบกลับด้วยตัวเองภายใน 24–48 ชั่วโมง ไม่มีทีมขาย ไม่กดดันครับ",
        note: "",
      },
    },
  },
} as const;

export function getTranslations(lang: Locale) {
  return TRANSLATIONS[lang];
}
