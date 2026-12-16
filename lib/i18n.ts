import type { Lang } from "./routes";

export const DICTIONARY = {
  en: {
    service: {
      registry: "Real Estate Registry Services",
      breadcrumb: "Breadcrumb", home: "Home", email: "Email us", whatsapp: "WhatsApp",
      browse: "Explore all services", audience: "Who we help",
      faq: "Frequently asked questions",
      search: "Search services or keywords", empty: "No matches. Try another keyword.",
      change: "Change selection", ask: "Ask a question", read: "View service",
      insights: "Related insights", details: "View service details",
    },
    nav: [
      { label: "Who we are", href: "/about" },
      { label: "Services", href: "#services" },
      { label: "Why PrimeLex", href: "#why-primelex" },
      { label: "Clients", href: "#clients" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "#contact" },
    ],
    insights: {
      title: "Insights",
      subtitle: "Practical answers to the legal questions businesses and owners ask in Saudi Arabia.",
      search: "Search articles", submit: "Search", topics: "Topics", all: "All",
      categories: {
        "intellectual-property": "Intellectual Property",
        "construction-law": "Construction",
        "real-estate-registry": "Real Estate",
        "market-entry": "Market Entry",
      },
      featured: "Featured", author: "PrimeLex Team", minutes: "{n} min read",
      results: "Articles", empty: "No articles match your search.", reset: "Show all articles",
      pages: "Pages", previous: "Previous", next: "Next",
      contents: "Contents", note: "Keep in mind",
      similar: "Have a similar case?", similarText: "Tell us what happened and we will explain your options.",
      disclaimer: "This article gives general information and is not legal advice. Speak to a lawyer about your own situation.",
      related: "Related articles",
      missing: "Article not found", missingText: "It may have been moved or removed.",
    },
    ctaHeader: "Free Consultation",
    loading: "Loading",
    hero: {
      badge: "RIYADH · FULL SAUDI MARKET COVERAGE",
      titleTop: "Strategic Legal Counsel.",
      titleAccent: "Built for Modern Commerce.",
      subtitle: "Specialized IP counsel for brands, creators, and businesses registering, protecting, and enforcing intellectual property in Saudi Arabia. Practical, precise, and fully dedicated to protecting what you've built, without the complexity and cost of a large practice.",
      ctaPrimary: "Free Online Consultation",
      ctaSecondary: "Explore Services",
      metrics: [
        { label: "Coverage", value: "100%", sub: "Full Saudi market coverage", accent: true },
        { label: "Expertise", value: "8", sub: "IP service areas", accent: false },
        { label: "Languages", value: "EN / AR", sub: "Languages of service", accent: false },
        { label: "Response", value: "1 day", sub: "We respond within one business day", accent: true },
      ],
    },
    trusted: {
      title: "Our clients",
      logos: "Trusted by",
      groups: [
        "Startups",
        "SMEs",
        "International Brands",
        "Entrepreneurs & Investors",
        "Content Creators",
        "Tech & SaaS Companies",
      ],
    },
    services: {
      eyebrow: "WHAT WE DO",
      title: "Practice areas",
      subtitle: "Comprehensive legal services tailored to the scale, budget, and ambitions of growing enterprises.",
      more: "Learn more",
      previous: "Previous services",
      next: "Next services",
      featured: {
        badge: "Featured",
        count: "31 services",
        title: "Real Estate Registration",
        desc: "From registering a property for the first time to transferring ownership or releasing a mortgage, we help you find the right process and see it through.",
        items: [
          "Property registration and title checks",
          "Ownership transfers and transactions",
          "Mortgages, rights and restrictions",
          "Registry decisions and property disputes",
        ],
        cta: "Explore registry services",
        ask: "Talk to us about your property",
      },
      list: [
        {
          title: "Intellectual Property",
          desc: "Full-spectrum IP protection grounded in direct regulatory experience with the Saudi IP system and its examination and dispute mechanisms.",
        },
        {
          title: "Copyright & Content Protection",
          desc: "Protection for written, visual, audio, software, and digital content with clear ownership and enforcement strategies.",
        },
        {
          title: "Patent Strategy & Prosecution",
          desc: "Guidance for patent filing strategy, claims scope, documentation, and coordination with the Saudi IP system.",
        },
        {
          title: "Industrial Designs & Trademark",
          desc: "Protect the look and feel of your products with filing, strategy, and enforcement advice for design rights.",
        },
        {
          title: "IP Licensing, Franchising & Transactions",
          desc: "Commercial IP transactions, licensing, franchising, assignments, and rights transfers drafted for practical use.",
        },
        {
          title: "IP Enforcement & Dispute Resolution",
          desc: "Strategic enforcement, takedowns, oppositions, settlements, and representation for trademark, copyright, and patent disputes.",
        },
        {
          title: "Brand Monitoring & Online Enforcement",
          desc: "Monitoring and enforcement support to protect your brand across marketplaces, social media, and digital platforms.",
        },
        {
          title: "IP Audits & Due Diligence",
          desc: "IP due diligence for acquisitions, licensing deals, brand launches, and investment rounds.",
        },
        {
          title: "Legal Translation",
          desc: "Specialized legal translation between Arabic and English, with accurate legal terminology and strict confidentiality.",
        },
      ],
    },
    practice: {
      eyebrow: "THE LEGAL OS · PRACTICE ARCHITECTURE",
      title: "Precision counsel across every stage of market growth.",
      subtitle:
        "Switch between practice modules inside our unified advisory framework.",
      cta: "Request Matter Review",
      ready: "READY FOR CLIENT INTAKE",
      pillars: {
        ip: {
          tab: "01 · IP & Trademarks",
          scope: "KSA · SAIP & Commercial Courts",
          title: "IP Law & Trademark Protection",
          desc: "End-to-end protection for trademarks, patents, copyrights, and trade secrets across Saudi Arabia—combining fast regulatory registration with decisive enforcement.",
          items: [
            { title: "Trademark Search & Filing", sub: "Full clearance & SAIP class registration" },
            { title: "Commercial Licensing", sub: "Franchise, SaaS & IP assignment agreements" },
            { title: "Opposition & Enforcement", sub: "Cease-and-desist & counterfeit takedowns" },
            { title: "Portfolio Monitoring", sub: "Renewals & cross-border GCC alignment" },
          ],
        },
        construction: {
          tab: "02 · Construction & Real Estate",
          scope: "KSA · RER & Engineering Contracts",
          title: "Construction & Real Estate Registration",
          desc: "Structured legal support for developers, contractors, and institutional investors—covering FIDIC contract negotiation, real estate title registration, and claims.",
          items: [
            { title: "Real Estate Registration", sub: "Title deeds, parcel division & RER compliance" },
            { title: "FIDIC & EPC Contracting", sub: "Risk allocation, variations & delay claims" },
            { title: "Development Joint Ventures", sub: "Landowner & investor structuring" },
            { title: "Dispute Resolution", sub: "Arbitration & commercial litigation defense" },
          ],
        },
        entry: {
          tab: "03 · Market Entry",
          scope: "KSA · MISA & Ministry of Commerce",
          title: "International Business Entry",
          desc: "Seamless market-entry execution for foreign companies establishing operations in Saudi Arabia—from MISA investment licensing to corporate governance.",
          items: [
            { title: "MISA Investment Licensing", sub: "100% foreign-owned entity setup" },
            { title: "Corporate Structuring", sub: "LLCs, regional HQs & branch offices" },
            { title: "Regulatory Compliance", sub: "Labor, Saudization & commercial permits" },
            { title: "Cross-Border Agreements", sub: "Distribution, agency & JV contracts" },
          ],
        },
        vision: {
          tab: "04 · Vision & Mission",
          scope: "PRIMELEX ADVISORY · RIYADH",
          title: "Vision, Mission & Core Values",
          desc: "We pair deep Saudi regulatory mastery with modern, preventative legal engineering—turning complex statutory frameworks into a clear competitive advantage.",
          items: [
            { title: "Vision", sub: "Premier legal partner for Saudi & global growth" },
            { title: "Mission", sub: "Delivering decisive, commercially grounded counsel" },
            { title: "Preventative Strategy", sub: "Eliminating risk before disputes arise" },
            { title: "Bilingual Precision", sub: "Seamless Arabic & English legal execution" },
          ],
        },
      },
    },
    about: {
      eyebrow: "WHO WE ARE",
      title: "Legal expertise built for business",
      lead: "PrimeLex is a boutique legal practice founded by a licensed Saudi attorney with over seven years of experience in trademark prosecution, SAIP practice, IP disputes, and brand protection.",
      body: "We provide accessible, high-calibre legal support to businesses, creators, and rights holders in Saudi Arabia.",
      more: "Read our story",
      stats: [
        {
          value: "7",
          label: "Years of legal practice",
        },
        {
          value: "300",
          label: "IP disputes successfully handled",
        },
      ],
    },
    aboutPage: {
      title: "Who we are",
      statement: "Legal expertise built for business",
      intro: "PrimeLex is a boutique legal practice in Riyadh. We provide accessible, high-calibre legal support to businesses, creators, and rights holders in Saudi Arabia.",
      photoAlt: "The PrimeLex sign at a building entrance, with the Riyadh skyline behind it",
      story: {
        title: "Our story",
        paragraphs: [
          "PrimeLex was founded by a licensed Saudi attorney with over seven years of experience in trademark prosecution, SAIP practice, IP disputes, and brand protection.",
          "Our founder is a former trademark examiner and member of appeal committees at the Saudi Authority for Intellectual Property. That experience now works for our clients, from the first filing through to enforcement.",
          "We draft in Arabic and English, agree the scope and fees upfront, and explain every outcome in plain language, so you always know where your matter stands.",
        ],
        quote: "Not every business needs a big law firm. Every brand deserves focused IP protection.",
        stats: [
          { value: "7", suffix: "+", label: "Years of legal practice" },
          { value: "300", suffix: "+", label: "IP disputes successfully handled" },
          { value: "04", suffix: "", label: "Core practice areas" },
          { value: "EN / AR", suffix: "", label: "Languages of service" },
        ],
      },
      vision: {
        title: "Our vision",
        statement: "To be the leading boutique IP partner for brands, creators, and businesses in Saudi Arabia and the region.",
        detail: "We envision a business landscape where every brand and creator, regardless of size, has access to world-class IP counsel that truly understands the Saudi IP system, its regulations, and its ambitions under Vision 2030.",
      },
      mission: {
        title: "Our mission",
        statement: "To deliver precise, practical, and commercially minded IP services that protect our clients and their brands.",
        detail: "PrimeLex exists to close the gap between the sophistication of large IP practices and the real-world needs of growing brands, with the personal attention and agility of a boutique practice.",
      },
      values: {
        title: "Our values",
        list: [
          { name: "Integrity", desc: "Honest, clear advice that puts your brand and your interests first." },
          { name: "Precision", desc: "Accurate work, calibrated to what your matter actually needs." },
          { name: "Accessibility", desc: "Plain language and fair fees. We never overcomplicate and never overcharge." },
          { name: "Partnership", desc: "We measure success by the protection we deliver, not the hours we bill." },
        ],
      },
      licences: {
        title: "Licences and accreditations",
        list: [
          { authority: "Ministry of Justice, KSA", credential: "Licensed to practice law" },
          { authority: "Saudi Authority for Intellectual Property (SAIP)", credential: "Registered IP agent" },
          { authority: "Ministry of Human Resources & Social Development", credential: "Freelance certificate" },
        ],
      },
    },
    why: {
      eyebrow: "WHY CHOOSE PRIMELEX",
      title: "The PrimeLex difference",
      subtitle: "A dedicated IP lawyer who knows your portfolio, answers your calls, and brings institutional-grade experience to every engagement.",
      licence: "Licensed by the Saudi Ministry of Justice",
      reasons: [
        {
          title: "SAIP Experience, Boutique Attention",
          desc: "Former SAIP trademark examiner experience translated into focused, personal IP support.",
        },
        {
          title: "Clear Filing Strategy",
          desc: "We shape filings, portfolios, and enforcement plans around practical business goals.",
        },
        {
          title: "Direct SAIP Engagement",
          desc: "We handle filing, examination, oppositions, and follow-up with the Saudi IP system on your behalf.",
        },
        {
          title: "Bilingual IP Drafting",
          desc: "Trademark, copyright, licensing, and enforcement work drafted clearly in Arabic and English.",
        },
      ],
    },
    process: {
      eyebrow: "OUR PROCESS",
      title: "How we work",
      subtitle: "A clear, structured process that keeps you informed and in control at every stage.",
      note: "We respond within one business day.",
      steps: [
        {
          title: "Free consultation",
          desc: "A free, confidential conversation to understand your business, your matter, and your goals.",
        },
        {
          title: "Case review",
          desc: "We assess the risks and opportunities, outline the clearest path forward, and agree the scope and fees upfront.",
        },
        {
          title: "Execution",
          desc: "We handle the drafting, filings, and liaison with the authorities, and deliver the work on time.",
        },
        {
          title: "Follow-up",
          desc: "We explain the outcome in plain language and remain available for your questions.",
        },
      ],
    },
    clients: {
      eyebrow: "CLIENT OUTCOMES",
      title: "Results delivered across key Saudi sectors.",
      stats: [
        { value: "98%", label: "On-time regulatory filing" },
        { value: "<24h", label: "Initial risk assessment" },
        { value: "4", label: "Core KSA practice pillars" },
        { value: "2", label: "Synchronized languages" },
      ],
      quotes: [
        {
          quote:
            "PrimeLex streamlined our Saudi MISA licensing and trademark portfolio in record time, giving our board complete regulatory clarity.",
          role: "General Counsel · Regional Tech Group",
          tag: "MARKET ENTRY & IP",
        },
        {
          quote:
            "Their command of FIDIC contract risk and local real estate registration saved our development consortium months of potential delays.",
          role: "Managing Director · Infrastructure & Real Estate",
          tag: "CONSTRUCTION LAW",
        },
        {
          quote:
            "Responsive, bilingual, and commercially sharp—PrimeLex operates like an embedded legal partner rather than an outside firm.",
          role: "VP Operations · International Retail",
          tag: "CORPORATE ADVISORY",
        },
      ],
    },
    contact: {
      eyebrow: "Get in touch",
      title: "Free online",
      accent: "IP consultation",
      intro: "Reach out today for a confidential, no-obligation IP consultation. We respond within one business day.",
      phone: "Phone", whatsapp: "WhatsApp", email: "Email", location: "Location",
      credentials: "Licensed by",
      licences: ["Ministry of Justice, KSA", "Freelance Certificate, Ministry of Human Resources & Social Development", "Registered IP Agent, Saudi Authority for Intellectual Property (SAIP)"],
      form: "Request a consultation",
      name: "Full Name", company: "Company", optional: "Optional", code: "Country code",
      area: "Area of need", choose: "Select a service",
      services: ["Trademark Registration & Portfolio Management", "Copyright & Content Protection", "Patent Strategy & Prosecution", "Industrial Designs & Trademark", "IP Licensing, Franchising & Transactions", "IP Enforcement & Dispute Resolution", "Brand Monitoring & Online Enforcement", "IP Audits & Due Diligence", "Legal Translation", "Real Estate Registration", "Construction Law", "Saudi Market Entry", "Other matter"],
      message: "Brief description", submit: "Prepare email request",
      note: "All communications are strictly confidential. Review the draft in your email app, then send it.",
      subject: "Consultation request",
      book: "Book an appointment (optional)",
    },
    footer: {
      eyebrow: "PRIMELEX ADVISORY · RIYADH",
      ctaTitle: "Ready to protect and scale your business in Saudi Arabia?",
      ctaBtn: "Book Free Consultation",
      about: "Intellectual property advocacy and consultancy for brands, creators, and businesses in Saudi Arabia and the region.",
      colPractice: "Services",
      colFirm: "Company",
      colContact: "Contact",
      address: "Riyadh, Kingdom of Saudi Arabia",
      hours: "Sun – Thu · 9:00 AM – 6:00 PM",
      rights: "© 2026 PrimeLex Advisory. All rights reserved.",
      badge: "Licensed · Ministry of Justice, KSA",
      services: ["Trademark Registration", "Copyright Protection", "Patents", "IP Enforcement", "Licensing & Franchising", "Legal Translation"],
      contactUs: "Contact Us",
      disclaimer: "PrimeLex is a fully accredited specialized lawyer licensed by the Ministry of Justice, Kingdom of Saudi Arabia. All consultations and engagements are legally binding and protected.",
    },
  },
  ar: {
    service: {
      registry: "خدمات السجل العقاري",
      breadcrumb: "مسار التنقل", home: "الرئيسية", email: "راسلنا بالبريد", whatsapp: "واتساب",
      browse: "تصفّح جميع الخدمات", audience: "من نخدم",
      faq: "الأسئلة الشائعة",
      search: "ابحث باسم الخدمة أو بكلمة مفتاحية", empty: "لا توجد نتائج. جرّب كلمة أخرى.",
      change: "تعديل الاختيار", ask: "اطرح سؤالك", read: "عرض الخدمة",
      insights: "مواضيع ذات صلة", details: "عرض تفاصيل الخدمة",
    },
    nav: [
      { label: "من نحن", href: "/about" },
      { label: "خدماتنا", href: "#services" },
      { label: "لماذا برايم ليكس", href: "#why-primelex" },
      { label: "العملاء", href: "#clients" },
      { label: "المقالات", href: "/insights" },
      { label: "تواصل معنا", href: "#contact" },
    ],
    insights: {
      title: "المقالات",
      subtitle: "إجابات عملية عن الأسئلة القانونية التي تهم الشركات والملاك في السعودية.",
      search: "ابحث في المقالات", submit: "بحث", topics: "التصنيفات", all: "الكل",
      categories: {
        "intellectual-property": "الملكية الفكرية",
        "construction-law": "الإنشاءات",
        "real-estate-registry": "العقار",
        "market-entry": "دخول السوق",
      },
      featured: "مقال مميز", author: "فريق برايم ليكس", minutes: "قراءة {n} د",
      results: "المقالات", empty: "لا توجد مقالات تطابق بحثك.", reset: "عرض جميع المقالات",
      pages: "الصفحات", previous: "السابق", next: "التالي",
      contents: "محتويات المقال", note: "تذكّر",
      similar: "لديك حالة مشابهة؟", similarText: "أخبرنا بما حدث ونوضّح لك خياراتك.",
      disclaimer: "يقدم هذا المقال معلومات عامة ولا يُعد استشارة قانونية. تحدث مع محامٍ بشأن حالتك.",
      related: "مقالات ذات صلة",
      missing: "المقال غير موجود", missingText: "ربما نُقل المقال أو حُذف.",
    },
    ctaHeader: "استشارة مجانية",
    loading: "جارٍ التحميل",
    hero: {
      badge: "الرياض · تغطية كاملة للسوق السعودي",
      titleTop: "استشارات قانونية في الرياض",
      titleAccent: "تواكب نمو أعمالك",
      subtitle: "استشارات متخصصة في الملكية الفكرية للعلامات والمبدعين والأعمال الراغبة في تسجيل وحماية وإنفاذ ملكيتها الفكرية في المملكة العربية السعودية. نُقدّم خدمات عملية ودقيقة مُكرّسة لحماية ما بنيتموه، دون تعقيدات وتكاليف المكاتب الكبيرة.",
      ctaPrimary: "استشارة مجانية عبر الإنترنت",
      ctaSecondary: "استعرض خدماتنا",
      metrics: [
        { label: "التغطية", value: "100%", sub: "تغطية كاملة للسوق السعودي", accent: true },
        { label: "الخبرة", value: "8", sub: "مجالات الملكية الفكرية", accent: false },
        { label: "اللغات", value: "AR / EN", sub: "لغتا الخدمة", accent: false },
        { label: "الرد", value: "يوم عمل", sub: "نلتزم بالرد خلال يوم عمل واحد", accent: true },
      ],
    },
    trusted: {
      title: "عملاؤنا",
      logos: "يثقون بنا",
      groups: [
        "الشركات الناشئة",
        "الشركات الصغيرة والمتوسطة",
        "العلامات الدولية",
        "رجال الأعمال والمستثمرون",
        "صنّاع المحتوى",
        "شركات التقنية والبرمجيات",
      ],
    },
    services: {
      eyebrow: "ما نقدمه",
      title: "مجالات الممارسة",
      subtitle: "خدمات قانونية شاملة مُصمَّمة وفق حجم الأعمال المتنامية وميزانياتها وطموحاتها.",
      more: "اعرف المزيد",
      previous: "الخدمات السابقة",
      next: "الخدمات التالية",
      featured: {
        badge: "الخدمة الأبرز",
        count: "31 خدمة",
        title: "السجل العقاري",
        desc: "من تسجيل عقارك لأول مرة إلى نقل ملكيته أو فك الرهن، نوضّح لك الإجراء المناسب ونتابعه معك حتى النهاية.",
        items: [
          "تسجيل العقار والتحقق من وثائقه",
          "نقل الملكية والتصرفات العقارية",
          "الرهون والحقوق والقيود",
          "التظلمات والدعاوى العقارية",
        ],
        cta: "استكشف خدمات السجل العقاري",
        ask: "كلّمنا عن عقارك",
      },
      list: [
        {
          title: "الملكية الفكرية",
          desc: "حماية شاملة للملكية الفكرية مستندةً إلى خبرة تنظيمية مباشرة في المنظومة السعودية للملكية الفكرية وآليات فحصها ونزاعاتها.",
        },
        {
          title: "حقوق المؤلف وحماية المحتوى",
          desc: "حماية للمحتوى المكتوب والبصري والصوتي والبرمجي والرقمي مع استراتيجيات واضحة للملكية والإنفاذ.",
        },
        {
          title: "استراتيجية البراءات والمتابعة",
          desc: "إرشادات لاستراتيجية إيداع البراءات ونطاق المطالبات والوثائق والتنسيق مع منظومة الملكية الفكرية السعودية.",
        },
        {
          title: "التصاميم الصناعية والعلامات التجارية",
          desc: "حماية الشكل والمظهر الخاص بمنتجاتكم عبر الإيداع والاستراتيجية والمشورة في إنفاذ حقوق التصميم.",
        },
        {
          title: "ترخيص الملكية الفكرية والامتياز والمعاملات",
          desc: "معاملات الملكية الفكرية التجارية، والترخيص، والامتياز، والتنازل، ونقل الحقوق بصياغة عملية.",
        },
        {
          title: "إنفاذ الملكية الفكرية وحل النزاعات",
          desc: "إنفاذ استراتيجي، وإزالات، واعتراضات، وتسويات، وتمثيل في نزاعات العلامات التجارية وحقوق المؤلف والبراءات.",
        },
        {
          title: "مراقبة العلامات والإنفاذ الرقمي",
          desc: "دعم المراقبة والإنفاذ لحماية علامتكم عبر المتاجر الإلكترونية ووسائل التواصل والمنصات الرقمية.",
        },
        {
          title: "العناية الواجبة والتدقيق في الملكية الفكرية",
          desc: "العناية الواجبة للملكية الفكرية في الاستحواذات واتفاقيات الترخيص وإطلاق العلامات وجولات الاستثمار.",
        },
        {
          title: "الترجمة القانونية",
          desc: "ترجمة قانونية متخصصة من وإلى العربية والإنجليزية، مع مراعاة دقة المصطلحات القانونية وسرية المعلومات.",
        },
      ],
    },
    practice: {
      eyebrow: "منظومة الممارسة القانونية",
      title: "استشارات دقيقة تواكب كل مرحلة من نمو أعمالك.",
      subtitle:
        "تنقّل بين مجالات الممارسة لاستعراض آلية عمل برايم ليكس في التسجيل والحماية.",
      cta: "اطلب مراجعة قانونية",
      ready: "جاهز لاستقبال الطلبات",
      pillars: {
        ip: {
          tab: "01 · الملكية الفكرية",
          scope: "السعودية · الهيئة السعودية للملكية الفكرية",
          title: "قانون الملكية الفكرية والعلامات التجارية",
          desc: "حماية متكاملة للعلامات التجارية وبراءات الاختراع وحقوق المؤلف في المملكة—نجمع بين سرعة التسجيل النظامي والحسم في إنفاذ الحقوق.",
          items: [
            { title: "فحص وتسجيل العلامات", sub: "بحث مسبق وتسجيل لدى SAIP" },
            { title: "التراخيص التجارية", sub: "عقود الامتياز والبرمجيات ونقل الملكية" },
            { title: "الاعتراض وإنفاذ الحقوق", sub: "الإنذارات القانونية ومكافحة التقليد" },
            { title: "مراقبة المحفظة", sub: "التجديدات والمواءمة الخليجية" },
          ],
        },
        construction: {
          tab: "02 · الإنشاءات والعقار",
          scope: "السعودية · التسجيل العيني وعقود الفيديك",
          title: "قانون الإنشاءات والتسجيل العيني للعقار",
          desc: "دعم قانوني متكامل للمطورين والمقاولين والمستثمرين—يشمل صياغة عقود الفيديك، التسجيل العيني للعقار، وتسوية المطالبات.",
          items: [
            { title: "التسجيل العيني للعقار", sub: "الصكوك والفرز والامتثال النظامي" },
            { title: "عقود الفيديك و EPC", sub: "توزيع المخاطر والأوامر التغييرية" },
            { title: "تحالفات التطوير العقاري", sub: "هيكلة الشراكات بين الملاك والمستثمرين" },
            { title: "تسوية المنازعات", sub: "التحكيم والدفاع أمام المحاكم التجارية" },
          ],
        },
        entry: {
          tab: "03 · دخول السوق",
          scope: "السعودية · وزارة الاستثمار والتجارة",
          title: "دخول الأعمال والاستثمار الدولي",
          desc: "تأسيس سلس للشركات الأجنبية الراغبة في دخول السوق السعودي—بدءاً من تراخيص وزارة الاستثمار (MISA) وحتى حوكمة الشركات.",
          items: [
            { title: "تراخيص وزارة الاستثمار", sub: "تأسيس كيانات مملوكة أجنبياً 100%" },
            { title: "الهيكلة المؤسسية", sub: "الشركات ذات المسؤولية المحدودة والفروع" },
            { title: "الامتثال التنظيمي", sub: "الأنظمة العمالية والتراخيص التجارية" },
            { title: "الاتفاقيات العابرة للحدود", sub: "عقود التوزيع والوكالة والمشاريع المشتركة" },
          ],
        },
        vision: {
          tab: "04 · الرؤية والرسالة",
          scope: "برايم ليكس · الرياض",
          title: "الرؤية والرسالة والقيم المؤسسية",
          desc: "ندمج الإلمام العميق بالأنظمة السعودية مع هندسة قانونية وقائية تحوّل الأطر التشريعية المعقدة إلى ميزة تنافسية واضحة.",
          items: [
            { title: "الرؤية", sub: "الشريك القانوني الأول للنمو في المملكة" },
            { title: "الرسالة", sub: "تقديم استشارات حاسمة ومرتكزة على الأعمال" },
            { title: "الاستراتيجية الوقائية", sub: "معالجة المخاطر قبل نشوء النزاعات" },
            { title: "دقة ثنائية اللغة", sub: "تنفيذ قانوني متناغم بالعربية والإنجليزية" },
          ],
        },
      },
    },
    about: {
      eyebrow: "من نحن",
      title: "خبرة قانونية مُصمَّمة للأعمال",
      lead: "برايم ليكس مكتب متخصص أسسه محامٍ سعودي مرخّص يتمتع بأكثر من سبع سنوات من الخبرة في تسجيل العلامات التجارية، والممارسة أمام الهيئة السعودية للملكية الفكرية، ونزاعات الملكية الفكرية، وحماية العلامات.",
      body: "نقدّم دعماً قانونياً رفيع المستوى للشركات والمبدعين وأصحاب الحقوق في السعودية.",
      more: "اقرأ قصتنا",
      stats: [
        {
          value: "7",
          label: "سنوات خبرة قانونية",
        },
        {
          value: "300",
          label: "نزاعات ملكية فكرية تمت معالجتها بنجاح",
        },
      ],
    },
    aboutPage: {
      title: "من نحن",
      statement: "خبرة قانونية مُصمَّمة للأعمال",
      intro: "برايم ليكس مكتب قانوني متخصص في الرياض. نقدّم دعماً قانونياً رفيع المستوى للشركات والمبدعين وأصحاب الحقوق في السعودية.",
      photoAlt: "شعار برايم ليكس على مدخل مبنى وخلفه أفق مدينة الرياض",
      story: {
        title: "قصتنا",
        paragraphs: [
          "أسس برايم ليكس محامٍ سعودي مرخّص يتمتع بأكثر من سبع سنوات من الخبرة في تسجيل العلامات التجارية، والممارسة أمام الهيئة السعودية للملكية الفكرية، ونزاعات الملكية الفكرية، وحماية العلامات.",
          "مؤسس المكتب فاحص علامات تجارية سابق وعضو في لجان الاعتراض لدى الهيئة السعودية للملكية الفكرية. نضع هذه الخبرة اليوم في خدمة عملائنا، من أول طلب إيداع حتى إنفاذ الحقوق.",
          "نصوغ بالعربية والإنجليزية، ونتفق معك مسبقاً على نطاق العمل والرسوم، ونشرح لك النتائج بلغة واضحة، لتعرف دائماً أين وصل ملفك.",
        ],
        quote: "ليس كل نشاط يحتاج إلى شركة محاماة كبيرة. كل علامة تستحق حماية فكرية مركّزة.",
        stats: [
          { value: "7", suffix: "+", label: "سنوات خبرة قانونية" },
          { value: "300", suffix: "+", label: "نزاعات ملكية فكرية تمت معالجتها بنجاح" },
          { value: "04", suffix: "", label: "مجالات ممارسة رئيسية" },
          { value: "AR / EN", suffix: "", label: "لغتا الخدمة" },
        ],
      },
      vision: {
        title: "رؤيتنا",
        statement: "أن نكون الشريك الرائد في الملكية الفكرية للعلامات والمبدعين والأعمال في المملكة العربية السعودية والمنطقة.",
        detail: "نتصور بيئة أعمال تتوفر فيها لكل علامة ومبدع، بغض النظر عن الحجم، استشارات ملكية فكرية عالمية المستوى تفهم المنظومة السعودية وأنظمتها وطموحاتها في ظل رؤية 2030.",
      },
      mission: {
        title: "رسالتنا",
        statement: "تقديم خدمات ملكية فكرية دقيقة وعملية وذات عقلية تجارية تحمي عملاءنا وعلاماتهم.",
        detail: "وُجد برايم ليكس لسد الفجوة بين التطور القانوني لمكاتب الملكية الفكرية الكبيرة والاحتياجات الواقعية للعلامات النامية، باهتمام شخصي ومرونة لا يوفرها إلا مكتب متخصص.",
      },
      values: {
        title: "قيمنا",
        list: [
          { name: "النزاهة", desc: "مشورة صادقة وواضحة تضع علامتك ومصالحك في المقام الأول." },
          { name: "الدقة", desc: "عمل متقن بقدر ما يحتاجه ملفك فعلاً." },
          { name: "سهولة الوصول", desc: "لغة واضحة ورسوم عادلة، بلا تعقيد ولا مبالغة." },
          { name: "الشراكة", desc: "نقيس نجاحنا بالحماية التي نحققها لك، لا بعدد الساعات المفوترة." },
        ],
      },
      licences: {
        title: "التراخيص والاعتمادات",
        list: [
          { authority: "وزارة العدل، المملكة العربية السعودية", credential: "ترخيص مزاولة مهنة المحاماة" },
          { authority: "الهيئة السعودية للملكية الفكرية", credential: "وكيل ملكية فكرية معتمد" },
          { authority: "وزارة الموارد البشرية والتنمية الاجتماعية", credential: "شهادة العمل الحر" },
        ],
      },
    },
    why: {
      eyebrow: "لماذا تختار برايم ليكس",
      title: "ما يُميّز برايم ليكس",
      subtitle: "محامٍ متخصص في الملكية الفكرية يعرف محفظتكم، يجيب على اتصالاتكم، ويقدم خبرة بمستوى مؤسسي في كل ملف.",
      licence: "مرخّص من وزارة العدل السعودية",
      reasons: [
        {
          title: "خبرة الهيئة واهتمام مباشر",
          desc: "خبرة سابقة في فحص العلامات لدى الهيئة السعودية للملكية الفكرية تُترجم إلى دعم شخصي ومركّز.",
        },
        {
          title: "استراتيجية إيداع واضحة",
          desc: "نصوغ ملفات الإيداع والمحافظ وخطط الإنفاذ وفق أهداف الأعمال الفعلية.",
        },
        {
          title: "تواصل مباشر مع الهيئة",
          desc: "نتولى الإيداع والفحص والاعتراض والمتابعة مع منظومة الملكية الفكرية السعودية نيابةً عنكم.",
        },
        {
          title: "صياغة ثنائية اللغة",
          desc: "أعمال العلامات وحقوق المؤلف والترخيص والإنفاذ بصياغة واضحة بالعربية والإنجليزية.",
        },
      ],
    },
    process: {
      eyebrow: "منهجية عملنا",
      title: "كيف نعمل",
      subtitle: "أسلوب عمل واضح ومنظم يبقيك على اطلاع وتحكم في كل مرحلة.",
      note: "نرد عليك خلال يوم عمل.",
      steps: [
        {
          title: "استشارة مجانية",
          desc: "جلسة مجانية وسرية لفهم أعمالك وموضوعك والأهداف التي تسعى إليها.",
        },
        {
          title: "دراسة الحالة",
          desc: "نقيّم المخاطر والفرص، ونرسم أوضح مسار للمضي قدماً، ونتفق معك مسبقاً على نطاق العمل والرسوم.",
        },
        {
          title: "التنفيذ",
          desc: "نتولى الصياغة والإيداع والمتابعة مع الجهات المختصة، ونسلّم العمل في الوقت المحدد.",
        },
        {
          title: "المتابعة",
          desc: "نشرح لك النتائج بلغة واضحة، ونبقى متاحين للإجابة عن استفساراتك.",
        },
      ],
    },
    clients: {
      eyebrow: "نتائج العملاء",
      title: "نتائج ملموسة عبر القطاعات السعودية الحيوية.",
      stats: [
        { value: "98%", label: "التزام بمواعيد الإيداع النظامي" },
        { value: "<24h", label: "تقييم أولي للمخاطر" },
        { value: "4", label: "ركائز قانونية متخصصة" },
        { value: "2", label: "لغتان متزامنتان في الصياغة" },
      ],
      quotes: [
        {
          quote:
            "سهّلت برايم ليكس إجراءات ترخيص وزارة الاستثمار ومحفظة علاماتنا التجارية في وقت قياسي، مما منح مجلس إدارتنا وضوحاً تنظيمياً كاملاً.",
          role: "المستشار العام · مجموعة تقنية إقليمية",
          tag: "دخول السوق والملكية الفكرية",
        },
        {
          quote:
            "تمكّنهم من إدارة مخاطر عقود الفيديك والتسجيل العيني للعقار وفّر على تحالفنا التطويري شهوراً من التأخير المحتمل.",
          role: "المدير التنفيذي · البنية التحتية والعقار",
          tag: "قانون الإنشاءات",
        },
        {
          quote:
            "استجابة سريعة، صياغة ثنائية اللغة، وفهم تجاري عميق—تعمل برايم ليكس كشريك قانوني مدمج وليس مجرد مكتب استشارات خارجي.",
          role: "نائب رئيس العمليات · التجزئة الدولية",
          tag: "الاستشارات المؤسسية",
        },
      ],
    },
    contact: {
      eyebrow: "تواصل معنا",
      title: "استشارة أونلاين",
      accent: "في الملكية الفكرية",
      intro: "تواصلوا معنا لتحديد موعد استشارة مجانية وسرية في الملكية الفكرية. نلتزم بالرد خلال يوم عمل واحد.",
      phone: "الهاتف", whatsapp: "واتساب", email: "البريد الإلكتروني", location: "الموقع",
      credentials: "مرخّص من",
      licences: ["وزارة العدل، المملكة العربية السعودية", "شهادة العمل الحر، وزارة الموارد البشرية والتنمية الاجتماعية", "وكيل ملكية فكرية معتمد، الهيئة السعودية للملكية الفكرية"],
      form: "طلب استشارة",
      name: "الاسم الكامل", company: "الشركة", optional: "اختياري", code: "مفتاح الدولة",
      area: "مجال الحاجة", choose: "اختر الخدمة",
      services: ["تسجيل العلامات التجارية وإدارة المحافظ", "حقوق المؤلف وحماية المحتوى", "استراتيجية البراءات والمتابعة", "التصاميم الصناعية والعلامات التجارية", "ترخيص الملكية الفكرية والامتياز والمعاملات", "إنفاذ الملكية الفكرية وحل النزاعات", "مراقبة العلامات والإنفاذ الرقمي", "العناية الواجبة والتدقيق في الملكية الفكرية", "الترجمة القانونية", "السجل العقاري", "قانون الإنشاءات", "دخول السوق السعودي", "موضوع آخر"],
      message: "وصف موجز للطلب", submit: "تجهيز الطلب بالبريد الإلكتروني",
      note: "جميع المراسلات سرية تمامًا. راجع المسودة في تطبيق بريدك ثم أرسلها.",
      subject: "طلب استشارة",
      book: "احجز موعدًا (اختياري)",
    },
    footer: {
      eyebrow: "برايم ليكس للاستشارات · الرياض",
      ctaTitle: "مستعد لحماية وتوسيع أعمالك في المملكة العربية السعودية؟",
      ctaBtn: "احجز استشارة مجانية",
      about: "استشارات ومناصرة في الملكية الفكرية للعلامات والمبدعين والأعمال في السعودية والمنطقة.",
      colPractice: "الخدمات",
      colFirm: "الشركة",
      colContact: "تواصل",
      address: "الرياض، المملكة العربية السعودية",
      hours: "الأحد – الخميس · 9:00 ص – 6:00 م",
      rights: "© 2026 برايم ليكس للاستشارات. جميع الحقوق محفوظة.",
      badge: "مرخّص · وزارة العدل، المملكة العربية السعودية",
      services: ["تسجيل العلامات التجارية", "حقوق المؤلف", "البراءات", "إنفاذ الملكية الفكرية", "الترخيص والامتياز", "الترجمة القانونية"],
      contactUs: "تواصل معنا",
      disclaimer: "برايم ليكس محامٍ متخصص معتمد بالكامل ومرخّص من وزارة العدل في المملكة العربية السعودية. جميع الاستشارات والتعاقدات ملزمة قانونياً ومحمية.",
    },
  },
} as const satisfies Record<Lang, unknown>;
