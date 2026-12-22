import type { Lang } from "./routes";

export const DICTIONARY = {
  en: {
    service: {
      registry: "Real Estate Registry Services",
      breadcrumb: "Breadcrumb",
      home: "Home",
      email: "Email us",
      whatsapp: "WhatsApp",
      browse: "Explore all services",
      audience: "Who we help",
      faq: "Frequently asked questions",
      search: "Search services or keywords",
      empty: "No matches. Try another keyword.",
      change: "Change selection",
      ask: "Ask a question",
      read: "View service",
      insights: "Related insights",
      details: "View service details",
      count: "{n} services",
      /** From 11 up: Arabic counts take the singular. */
      countMany: "{n} services",
    },
    nav: [
      {
        label: "About",
        href: "/about"
      },
      {
        label: "Services",
        href: "#services"
      },
      {
        label: "Why PrimeLex",
        href: "#why-primelex"
      },
      {
        label: "Insights",
        href: "/insights"
      },
      {
        label: "Contact",
        href: "/contact"
      }
    ],
    insights: {
      title: "Insights",
      subtitle: "Short, practical notes on Saudi law, written for decision-makers.",
      search: "Search articles",
      submit: "Search",
      topics: "Topics",
      all: "All",
      categories: {
        "intellectual-property": "Intellectual Property",
        "construction-law": "Construction & FIDIC",
        "real-estate-registry": "Real Estate",
        "market-entry": "Corporate & Market Entry",
        projects: "Projects",
        litigation: "Litigation"
      },
      featured: "Featured",
      author: "PrimeLex Team",
      minutes: "{n} min read",
      results: "Articles",
      empty: "No articles match your search.",
      reset: "Show all articles",
      pages: "Pages",
      previous: "Previous",
      next: "Next",
      contents: "Contents",
      note: "Keep in mind",
      similar: "Have a similar case?",
      similarText: "Tell us what happened and we will explain your options.",
      disclaimer: "This article gives general information and is not legal advice. Speak to a lawyer about your own situation.",
      related: "Related articles",
      missing: "Article not found",
      missingText: "It may have been moved or removed."
    },
    banner: {
      label: "Announcement",
      title: "IP services",
      cta: "Register and protect your trademark",
      close: "Close announcement",
      signsLabel: "What we handle",
      signs: [
        "Fees and payments",
        "Trademarks",
        "Registered marks",
        "Patents",
        "Legal advice",
        "Real estate"
      ]
    },
    ctaHeader: "Book a consultation",
    loading: "Loading",
    hero: {
      badge: "Law and legal advisory · Riyadh",
      titleTop: "Legal services to international-firm standards,",
      titleAccent: "delivered at the pace of your business, at competitive fees.",
      subtitle: "Specialised legal counsel for companies, startups, SMEs and brands, across intellectual property, construction, projects, regulatory, corporate and real estate. Dedicated to protecting what you have built, without the complexity and cost of a large practice.",
      ctaPrimary: "Book a consultation",
      ctaSecondary: "Explore our services",
      trust: "Every request is acknowledged in under two hours.",
      metrics: [
        {
          value: "8",
          label: "years of legal practice"
        },
        {
          value: "300+",
          label: "IP disputes handled"
        },
        {
          value: "< 1 day",
          label: "We respond in less than a day"
        },
        {
          value: "AR · EN",
          label: "Arabic and English"
        }
      ],
      hours: "Open 24/7",
      signs: ["Trademarks", "Patents", "Litigation", "Fees", "Quality"]
    },
    trusted: {
      eyebrow: "Who we serve",
      title: "We work across sectors",
      intro: "We work with banks, brokers, companies, institutions and sectors of every kind, and with professionals outside the law, including contractors, engineers, doctors and finance specialists. We explain the legal position clearly, in terms that serve the business decision.",
      groups: [
        "Banks and financial institutions",
        "Brokers",
        "Companies and business owners",
        "Institutions",
        "Contractors and engineers",
        "Doctors and healthcare providers",
        "Finance professionals",
        "Lawyers and correspondent firms"
      ]
    },
    reviews: {
      eyebrow: "CLIENT REVIEWS",
      title: "What our clients say",
      subtitle: "Owners, founders and companies on working with PrimeLex.",
      stars: "{n} out of 5 stars",
      about: "Service",
      share: "Worked with us? Share your experience.",
      shareText: "Your review helps other clients choose with confidence.",
      write: "Write a review",
      close: "Close",
      form: {
        title: "Rate your experience",
        text: "Pick the service, rate it, and tell us how it went.",
        service: "Which service did you use?",
        ip: "Intellectual property",
        more: "More services",
        other: "Which service?",
        otherPlaceholder: "Write the service name",
        rating: "Your rating",
        name: "Your name",
        role: "Role or company",
        optional: "optional",
        review: "Your review",
        placeholder: "What did we help you with, and how was it?",
        submit: "Submit review",
        note: "Submitting opens an email draft to our team. We publish reviews after confirming them.",
        subject: "New client review",
        thanks: "Thank you!",
        thanksText:
          "Send the email draft that opened, and we will publish your review once we confirm it.",
        again: "Write another review",
      },
      list: [
        {
          quote:
            "They explained every step of transferring our family property and handled the registry for us. What we expected to take months was done in a few weeks.",
          name: "Abdullah M.",
          role: "Property owner, Riyadh",
          service: 11,
        },
        {
          quote:
            "Our trademark was registered with SAIP without a single surprise. They told us exactly what to file first and why.",
          name: "Sara K.",
          role: "Founder, e-commerce brand",
          service: 0,
        },
        {
          quote:
            "Quick, precise answers in both Arabic and English. That made entering the Saudi market far easier for our team.",
          name: "James R.",
          role: "Regional director, tech company",
          service: 8,
        },
      ],
    },
    services: {
      eyebrow: "Services",
      title: "What we do",
      subtitle: "We provide comprehensive legal services to business, led by intellectual property, as follows:",
      more: "View details",
      all: "All services",
      list: [
        {
          title: "Intellectual Property",
          desc: "We handle trademark searches, filing, protection and enforcement in Saudi Arabia and the GCC, including oppositions and appeals."
        },
        {
          title: "Projects Advisory",
          desc: "We advise on projects from structuring through to operation, across energy, telecommunications and infrastructure."
        },
        {
          title: "Construction & FIDIC",
          desc: "We draft and review construction contracts and manage claims under FIDIC forms and government contracts."
        },
        {
          title: "Litigation & Dispute Resolution",
          desc: "We represent clients before courts and judicial and quasi-judicial committees, and pursue settlement where it serves the client."
        },
        {
          title: "Real Estate Registration",
          desc: "A dedicated service for real estate title registration. Coming soon."
        }
      ],
      featured: {
        badge: "Featured",
        count: "9 services",
        ask: "Book an IP consultation",
        title: "Intellectual property, informed by experience inside SAIP",
        desc: "Having worked at SAIP on trademark examination and appeal committees, we understand how a mark is examined, why it may be refused and how it is best protected.",
        cta: "Start with a trademark search",
        file: "Trademark application",
        stages: ["Filing", "Formal examination", "Substantive examination", "Publication and opposition", "Registration"],
        refusal: "Refusal",
        appeal: "Appeal committee",
        inside: "Where we have worked",
        proof: ["Former SAIP examiner", "Appeal-committee member", "300+ IP disputes"]
      },
      intro: "We provide full legal support for business. We lead with intellectual property and cover projects, construction and litigation, alongside the contracts and everyday advice every company needs.",
      soon: "Coming soon",
      registry: "PrimeLex Title Registry",
      registryText: "A dedicated real estate registration service, launching soon.",
      other: "Other legal services",
      extras: [
        {
          title: "Commercial Contracts",
          desc: "Drafting, reviewing and negotiating contracts, and tracking obligations after signing."
        },
        {
          title: "Legal Advice & Opinions",
          desc: "Clear written opinions that support the decision."
        },
        {
          title: "Corporate, Investment & Market Entry",
          desc: "Company formation, governance, and support for foreign investors entering the Saudi market."
        },
        {
          title: "Technology & Digital Platforms",
          desc: "Terms and conditions, privacy policies and personal data protection."
        },
        {
          title: "Government Procedures & Compliance",
          desc: "Handling procedures with government bodies, and regulatory compliance."
        },
        {
          title: "Legal Translation & Attestation",
          desc: "Translation and attestation of legal documents."
        }
      ]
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
            {
              title: "Trademark Search & Filing",
              sub: "Full clearance & SAIP class registration",
            },
            {
              title: "Commercial Licensing",
              sub: "Franchise, SaaS & IP assignment agreements",
            },
            {
              title: "Opposition & Enforcement",
              sub: "Cease-and-desist & counterfeit takedowns",
            },
            {
              title: "Portfolio Monitoring",
              sub: "Renewals & cross-border GCC alignment",
            },
          ],
        },
        construction: {
          tab: "02 · Construction & Real Estate",
          scope: "KSA · RER & Engineering Contracts",
          title: "Construction & Real Estate Registration",
          desc: "Structured legal support for developers, contractors, and institutional investors—covering FIDIC contract negotiation, real estate title registration, and claims.",
          items: [
            {
              title: "Real Estate Registration",
              sub: "Title deeds, parcel division & RER compliance",
            },
            {
              title: "FIDIC & EPC Contracting",
              sub: "Risk allocation, variations & delay claims",
            },
            {
              title: "Development Joint Ventures",
              sub: "Landowner & investor structuring",
            },
            {
              title: "Dispute Resolution",
              sub: "Arbitration & commercial litigation defense",
            },
          ],
        },
        entry: {
          tab: "03 · Market Entry",
          scope: "KSA · MISA & Ministry of Commerce",
          title: "International Business Entry",
          desc: "Seamless market-entry execution for foreign companies establishing operations in Saudi Arabia—from MISA investment licensing to corporate governance.",
          items: [
            {
              title: "MISA Investment Licensing",
              sub: "100% foreign-owned entity setup",
            },
            {
              title: "Corporate Structuring",
              sub: "LLCs, regional HQs & branch offices",
            },
            {
              title: "Regulatory Compliance",
              sub: "Labor, Saudization & commercial permits",
            },
            {
              title: "Cross-Border Agreements",
              sub: "Distribution, agency & JV contracts",
            },
          ],
        },
        vision: {
          tab: "04 · Vision & Mission",
          scope: "PRIMELEX ADVISORY · RIYADH",
          title: "Vision, Mission & Core Values",
          desc: "We pair deep Saudi regulatory mastery with modern, preventative legal engineering—turning complex statutory frameworks into a clear competitive advantage.",
          items: [
            {
              title: "Vision",
              sub: "Premier legal partner for Saudi & global growth",
            },
            {
              title: "Mission",
              sub: "Delivering decisive, commercially grounded counsel",
            },
            {
              title: "Preventative Strategy",
              sub: "Eliminating risk before disputes arise",
            },
            {
              title: "Bilingual Precision",
              sub: "Seamless Arabic & English legal execution",
            },
          ],
        },
      },
    },
    about: {
      eyebrow: "About",
      title: "About PrimeLex",
      lead: "PrimeLex Advisory is a Saudi law and legal advisory firm led by a licensed lawyer and registered IP agent, whose experience was gained at international law firms, major government entities and the Saudi Authority for Intellectual Property.",
      more: "About us",
      cta: "Discuss your matter directly with a lawyer."
    },
    map: {
      eyebrow: "OUR CLIENTS, MAPPED",
      title: "From Riyadh to clients across the region and beyond",
      subtitle:
        "We work with clients in the Kingdom and abroad, entirely online when that suits them. Pick a location to see the work we do there.",
      label:
        "Map linking the PrimeLex office to the cities and countries where our clients are",
      hq: "PrimeLex",
      tagline: "We serve every kind of client digitally",
      client: "OUR CLIENT IN",
      cta: "View the service",
      spots: [
        {
          short: "Riyadh",
          name: "Riyadh, Saudi Arabia",
          service: "Intellectual property",
          note: "Trademark filings, licensing and IP disputes for companies based in the capital.",
        },
        {
          short: "Jeddah",
          name: "Jeddah, Saudi Arabia",
          service: "Construction law",
          note: "Contracts, claims and disputes on development projects, handled by our Riyadh team.",
        },
        {
          short: "Yemen",
          name: "Yemen",
          service: "Foreign market entry",
          note: "Company setup and investment licences for Yemeni investors entering the Saudi market.",
        },
        {
          short: "UAE",
          name: "United Arab Emirates",
          service: "Intellectual property",
          note: "Registering Gulf brands with SAIP and protecting them in Saudi Arabia.",
        },
        {
          short: "Egypt",
          name: "Egypt",
          service: "Real estate registration",
          note: "Registering and transferring property in the Kingdom for owners who live abroad.",
        },
        {
          short: "China",
          name: "China",
          service: "Foreign market entry",
          note: "MISA licensing and company setup for Chinese manufacturers and technology firms.",
        },
      ],
    },
    aboutPage: {
      title: "About",
      statement: "International experience. Regulator-side knowledge.",
      intro: "PrimeLex Advisory is a digital Saudi law firm providing comprehensive legal services to business, led by intellectual property and followed by projects advisory, construction and FIDIC, real estate and litigation.",
      photoAlt: "The PrimeLex sign at a building entrance, with the Riyadh skyline behind it",
      story: {
        title: "International-firm standards, without the overheads",
        text: "We are a fully digital firm. Our time goes into the work itself, and clients see the difference in speed and fees. Every matter is handled directly by a licensed lawyer, with no intermediaries."
      },
      vision: {
        title: "Our vision",
        statement: "To be a trusted legal adviser to clients in Saudi Arabia and internationally, including across the Gulf, in China and in Europe."
      },
      mission: {
        title: "Our mission",
        statement: "Deliver practical legal support that helps clients protect their rights and address business needs with clarity."
      },
      founder: {
        name: "Abdulrahman AlBassam",
        role: "Founder · Lawyer & Legal Consultant",
        paragraphs: [
          "Abdulrahman AlBassam is a Saudi lawyer licensed by the Ministry of Justice, a registered IP agent with the Saudi Authority for Intellectual Property, and the founder of PrimeLex Advisory. He has eight years of legal practice.",
          "He practised in the Real Estate team of an international law firm, advising clients across Saudi Arabia and Bahrain, with a focus on construction and the energy and infrastructure sector.",
          "At SAIP he served as a trademark examiner and a member of the appeals committee. He has also worked with major government institutions.",
          "Today he brings international-firm standards and regulator-side knowledge to companies and institutions, at fees proportionate to the work."
        ],
        areas: "Intellectual Property · Construction & FIDIC · Projects (energy and infrastructure) · Real Estate · Litigation",
        languages: "Arabic · English · French",
        cta: "Contact Abdulrahman"
      },
      licences: {
        title: "Licences",
        list: [
          {
            credential: "Licence to practise law",
            authority: "Ministry of Justice"
          },
          {
            credential: "Registered IP agent",
            authority: "Saudi Authority for Intellectual Property"
          },
          {
            credential: "Freelance certificate",
            authority: ""
          }
        ]
      }
    },
    registryFeature: {
      title: "Registry experience, direct attention",
      desc: "A licensed Saudi lawyer follows your registration personally, from checking the first document to receiving your registered title deed.",
      licence: "Licensed by the Saudi Ministry of Justice",
    },
    why: {
      eyebrow: "Our values",
      title: "Why PrimeLex",
      subtitle: "In everything we do, we are committed to the following:",
      reasons: [
        {
          title: "Quality to international standards",
          desc: "We deliver our services to the highest quality and to international-firm standards in drafting, analysis and review, drawing on experience gained at international law firms and major government entities.",
          proof: "International firms · major government entities"
        },
        {
          title: "Speed",
          desc: "Business and commerce run on speed and attention, all the more so in a fast-moving world. We therefore deliver our clients' work with the utmost speed, and respond to every request in under two hours.",
          proof: "Every request answered in under two hours"
        },
        {
          title: "Competitive fees",
          desc: "PrimeLex is a fully digital Saudi firm, built for a digital world and free of the overheads of a traditional office. This allows us to offer an exceptional service at competitive fees.",
          proof: "Fully digital, no traditional office overheads"
        },
        {
          title: "Business focus",
          desc: "We are business-oriented. We work with banks, brokers, companies, institutions and sectors of every kind, engage readily with clients from outside the law, and give advice that serves the business decision.",
          proof: "Advice that serves the business decision"
        }
      ]
    },
    process: {
      eyebrow: "OUR PROCESS",
      title: "How we work",
      steps: [
        {
          title: "Get in touch.",
          desc: "Send your request by form or WhatsApp. We respond within two hours."
        },
        {
          title: "Assessment.",
          desc: "We review the matter and confirm scope, fees and timeline in writing."
        },
        {
          title: "Delivery.",
          desc: "We carry out the work and keep you informed at every step."
        },
        {
          title: "Follow-up.",
          desc: "We track deadlines, renewals and next steps."
        }
      ]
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
      title: "Speak to",
      accent: "a lawyer",
      intro: "Tell us briefly what you need. We respond to every request within two hours and confirm next steps and fees in writing before we start.",
      phone: "Phone",
      whatsapp: "WhatsApp",
      email: "Email",
      location: "Location",
      credentials: "Licences",
      licences: [
        "Licence to practise law — Ministry of Justice",
        "Registered IP agent — Saudi Authority for Intellectual Property",
        "Freelance certificate"
      ],
      form: "Request a consultation",
      name: "Full name",
      company: "Company",
      optional: "optional",
      code: "Country code",
      area: "Service needed",
      choose: "Select a service",
      services: [
        "Trademark registration and portfolio management",
        "Oppositions and appeals",
        "Copyright, patents and industrial designs",
        "IP licensing and enforcement",
        "Projects advisory",
        "Construction and FIDIC contracts",
        "Litigation and dispute resolution",
        "Contracts and legal advice",
        "Corporate, investment and market entry",
        "Technology and data protection",
        "Legal translation and attestation",
        "Other matter"
      ],
      message: "Brief description",
      submit: "Prepare email request",
      examples: [
        "I want to register my trademark in Saudi Arabia.",
        "Someone is using my brand name without permission.",
        "We are opening a company in Riyadh and need a MISA licence."
      ],
      note: "All communications are strictly confidential. Nothing will be shared without your prior approval.",
      subject: "Consultation request",
      book: "Book an appointment (optional)"
    },
    footer: {
      eyebrow: "PRIMELEX ADVISORY · RIYADH",
      ctaTitle: "Discuss your matter directly with your lawyer.",
      ctaBtn: "Book a consultation",
      about: "PrimeLex Advisory is a Saudi law and legal advisory firm, providing services to international-firm standards, with direct access to counsel and competitive fees.",
      colPractice: "Services",
      colFirm: "The firm",
      colContact: "Contact",
      address: "Riyadh, Saudi Arabia · We work digitally with clients wherever they are",
      hours: "We receive your requests 24/7.",
      rights: "© 2026 PrimeLex Advisory",
      badge: "Licensed by the Ministry of Justice · Registered IP agent, SAIP · Freelance certificate",
      services: [
        "Intellectual Property",
        "Projects Advisory",
        "Construction & FIDIC",
        "Litigation",
        "Contracts & Advice",
        "Real Estate Registration (coming soon)"
      ],
      contactUs: "Contact",
      disclaimer: "All communications are confidential. Services are provided under a written engagement letter."
    },
  },
  ar: {
    service: {
      registry: "خدمات السجل العقاري",
      breadcrumb: "مسار التنقل",
      home: "الرئيسية",
      email: "راسلنا بالبريد",
      whatsapp: "واتساب",
      browse: "تصفّح جميع الخدمات",
      audience: "من نخدم",
      faq: "الأسئلة الشائعة",
      search: "ابحث باسم الخدمة أو بكلمة مفتاحية",
      empty: "لا توجد نتائج. جرّب كلمة أخرى.",
      change: "تعديل الاختيار",
      ask: "اطرح سؤالك",
      read: "عرض الخدمة",
      insights: "مقالات ذات صلة",
      details: "عرض تفاصيل الخدمة",
      count: "{n} خدمات",
      countMany: "{n} خدمة"
    },
    nav: [
      {
        label: "من نحن",
        href: "/about"
      },
      {
        label: "الخدمات",
        href: "#services"
      },
      {
        label: "لماذا برايم ليكس",
        href: "#why-primelex"
      },
      {
        label: "المعرفة",
        href: "/insights"
      },
      {
        label: "تواصل معنا",
        href: "/contact"
      }
    ],
    insights: {
      title: "المعرفة",
      subtitle: "قراءات قصيرة وعملية في الأنظمة السعودية، تكتب لأصحاب القرار.",
      search: "ابحث في المقالات",
      submit: "بحث",
      topics: "التصنيفات",
      all: "الكل",
      categories: {
        "intellectual-property": "الملكية الفكرية",
        "construction-law": "الإنشاءات وفيديك",
        "real-estate-registry": "العقار",
        "market-entry": "الشركات ودخول السوق",
        projects: "المشاريع",
        litigation: "التقاضي"
      },
      featured: "مقال مميز",
      author: "فريق برايم ليكس",
      minutes: "قراءة {n} د",
      results: "المقالات",
      empty: "لا توجد مقالات تطابق بحثك.",
      reset: "عرض جميع المقالات",
      pages: "الصفحات",
      previous: "السابق",
      next: "التالي",
      contents: "محتويات المقال",
      note: "تذكّر",
      similar: "لديك حالة مشابهة؟",
      similarText: "أخبرنا بما حدث ونوضّح لك خياراتك.",
      disclaimer: "يقدم هذا المقال معلومات عامة ولا يُعد استشارة قانونية. تحدث مع محامٍ بشأن حالتك.",
      related: "مقالات ذات صلة",
      missing: "المقال غير موجود",
      missingText: "ربما نُقل المقال أو حُذف."
    },
    banner: {
      label: "إعلان",
      title: "خدمات الملكية الفكرية",
      cta: "سجّل علامتك التجارية واحمها",
      close: "إغلاق الإعلان",
      signsLabel: "ما نتولاه",
      signs: [
        "الرسوم والمدفوعات",
        "العلامات التجارية",
        "العلامات المسجلة",
        "براءات الاختراع",
        "الاستشارات القانونية",
        "العقار"
      ]
    },
    ctaHeader: "احجز استشارة",
    loading: "جارٍ التحميل",
    hero: {
      badge: "مكتب محاماة واستشارات قانونية · الرياض",
      titleTop: "خدمات قانونية بمعايير المكاتب الدولية،",
      titleAccent: "بسرعة تواكب أعمالكم، وبأتعاب تنافسية.",
      subtitle: "نقدّم استشارات قانونية متخصصة للشركات والشركات الناشئة والمنشآت الصغيرة والمتوسطة وأصحاب العلامات التجارية، في مجالات الملكية الفكرية والإنشاءات والمشاريع والشؤون التنظيمية والشركات والعقارات، ونحرص على حماية ما بنيتموه، بعيدًا عن التعقيد والتكاليف المرتفعة للمكاتب الكبيرة.",
      ctaPrimary: "احجز استشارة",
      ctaSecondary: "استعرض خدماتنا",
      trust: "نستقبل كل طلب ونرد عليه خلال أقل من ساعتين.",
      metrics: [
        {
          value: "٨",
          label: "سنوات من الممارسة القانونية"
        },
        {
          value: "٣٠٠+",
          label: "نزاع في الملكية الفكرية"
        },
        {
          value: "أقل من يوم",
          label: "للرد على كل طلب"
        },
        {
          value: "AR · EN",
          label: "العربية والإنجليزية"
        }
      ],
      hours: "على مدار الساعة",
      signs: ["العلامات التجارية", "براءات الاختراع", "التقاضي", "الأتعاب", "الجودة"]
    },
    trusted: {
      eyebrow: "من نخدم",
      title: "نعمل مع مختلف القطاعات",
      intro: "نتعامل مع البنوك والوسطاء والشركات والمؤسسات ومختلف القطاعات، كما نقدّم خدماتنا للمهنيين من غير القانونيين، كالمقاولين والمهندسين والأطباء والمختصين في الشؤون المالية وغيرهم، ونحرص على إيضاح الموقف القانوني بلغة واضحة تخدم قرار العمل.",
      groups: [
        "البنوك والمؤسسات المالية",
        "الوسطاء",
        "الشركات وأصحاب الأعمال",
        "الجهات والمؤسسات",
        "المقاولون والمهندسون",
        "الأطباء والمنشآت الصحية",
        "المختصون في المال",
        "المحامون والمكاتب المراسلة"
      ]
    },
    reviews: {
      eyebrow: "آراء العملاء",
      title: "ماذا يقول عملاؤنا",
      subtitle: "ملّاك ورواد أعمال وشركات يتحدثون عن تجربتهم مع برايم ليكس.",
      stars: "{n} من 5 نجوم",
      about: "الخدمة",
      share: "تعاملت معنا؟ شاركنا تجربتك.",
      shareText: "رأيك يساعد العملاء الآخرين على الاختيار بثقة.",
      write: "اكتب تقييمك",
      close: "إغلاق",
      form: {
        title: "قيّم تجربتك",
        text: "اختر الخدمة، وقيّمها، وأخبرنا كيف كانت التجربة.",
        service: "ما الخدمة التي تعاملت معنا فيها؟",
        ip: "الملكية الفكرية",
        more: "خدمات أخرى",
        other: "ما الخدمة؟",
        otherPlaceholder: "اكتب اسم الخدمة",
        rating: "تقييمك",
        name: "اسمك",
        role: "صفتك أو شركتك",
        optional: "اختياري",
        review: "رأيك",
        placeholder: "بماذا ساعدناك، وكيف كانت التجربة؟",
        submit: "أرسل التقييم",
        note: "عند الإرسال تُفتح مسودة بريد إلى فريقنا، وننشر التقييمات بعد التأكد منها.",
        subject: "تقييم جديد من عميل",
        thanks: "شكرًا لك!",
        thanksText:
          "أرسل مسودة البريد التي فُتحت، وسننشر تقييمك بعد التأكد منه.",
        again: "اكتب تقييمًا آخر",
      },
      list: [
        {
          quote:
            "شرحوا لنا كل خطوة في نقل ملكية عقار العائلة وتولّوا إجراءات السجل نيابةً عنا. ما توقعنا أن يستغرق أشهرًا انتهى خلال أسابيع.",
          name: "عبدالله م.",
          role: "مالك عقار، الرياض",
          service: 11,
        },
        {
          quote:
            "سُجّلت علامتنا التجارية لدى SAIP دون أي مفاجآت. أخبرونا بدقة بما نبدأ به ولماذا.",
          name: "سارة ك.",
          role: "مؤسِّسة متجر إلكتروني",
          service: 0,
        },
        {
          quote:
            "إجابات سريعة ودقيقة بالعربية والإنجليزية، وهذا سهّل دخول فريقنا إلى السوق السعودي كثيرًا.",
          name: "جيمس ر.",
          role: "مدير إقليمي، شركة تقنية",
          service: 8,
        },
      ],
    },
    services: {
      eyebrow: "الخدمات",
      title: "ما نقدمه",
      subtitle: "نقدّم خدمات قانونية متكاملة لقطاع الأعمال، وفي مقدمتها خدمات الملكية الفكرية، وذلك على النحو الآتي:",
      more: "عرض التفاصيل",
      all: "جميع الخدمات",
      list: [
        {
          title: "الملكية الفكرية",
          desc: "نتولى البحث المسبق عن العلامات التجارية وتسجيلها وحمايتها وإنفاذها في المملكة ودول الخليج، بما في ذلك الاعتراضات والتظلمات."
        },
        {
          title: "استشارات المشاريع",
          desc: "نقدّم المشورة القانونية للمشاريع من مرحلة الهيكلة حتى التشغيل، في قطاعات الطاقة والاتصالات والبنية التحتية."
        },
        {
          title: "الإنشاءات وعقود فيديك",
          desc: "نتولى صياغة عقود الإنشاء ومراجعتها وإدارة المطالبات، وفق نماذج فيديك والعقود الحكومية."
        },
        {
          title: "التقاضي وتسوية النزاعات",
          desc: "نمثّل عملاءنا أمام المحاكم واللجان القضائية وشبه القضائية، ونسعى إلى التسوية الودية متى كانت تخدم مصلحة العميل."
        },
        {
          title: "التسجيل العقاري",
          desc: "خدمة متخصصة في التسجيل العيني للعقار. قريبًا."
        }
      ],
      featured: {
        badge: "الخدمة الأبرز",
        count: "٩ خدمات",
        ask: "احجز استشارة الملكية الفكرية",
        title: "الملكية الفكرية بخبرة من داخل الهيئة",
        desc: "سبق لنا العمل في الهيئة السعودية للملكية الفكرية في فحص العلامات التجارية وفي لجان التظلمات، ومن ثمّ فإننا ندرك كيف تفحص العلامة، وأسباب رفضها، وسبل حمايتها.",
        cta: "ابدأ بفحص علامتك",
        file: "طلب تسجيل علامة تجارية",
        stages: ["الإيداع", "الفحص الشكلي", "الفحص الموضوعي", "النشر والاعتراض", "التسجيل"],
        refusal: "الرفض",
        appeal: "لجنة التظلمات",
        inside: "حيث عملنا",
        proof: ["فاحص علامات سابق في الهيئة", "عضو سابق في لجنة التظلمات", "أكثر من ٣٠٠ نزاع ملكية فكرية"]
      },
      intro: "نقدم خدمات قانونية متكاملة للأعمال. نبدأ بالملكية الفكرية، ونغطي المشاريع والإنشاءات والتقاضي، إلى جانب العقود والاستشارات اليومية التي تحتاجها كل شركة.",
      soon: "قريبًا",
      registry: "برايم ليكس للتسجيل العقاري",
      registryText: "خدمة متخصصة في التسجيل العيني للعقار، نعمل على إطلاقها قريبًا.",
      other: "خدمات قانونية أخرى",
      extras: [
        {
          title: "العقود التجارية وإدارتها",
          desc: "صياغة العقود ومراجعتها والتفاوض عليها، ومتابعة الالتزامات بعد التوقيع."
        },
        {
          title: "الاستشارات والآراء القانونية",
          desc: "آراء قانونية مكتوبة وواضحة تخدم القرار."
        },
        {
          title: "الشركات والاستثمار ودخول السوق",
          desc: "تأسيس الشركات والحوكمة، ودعم المستثمرين الأجانب في دخول السوق السعودي."
        },
        {
          title: "التقنية والمنصات الرقمية",
          desc: "الشروط والأحكام، وسياسات الخصوصية، وحماية البيانات الشخصية."
        },
        {
          title: "الإجراءات الحكومية والامتثال",
          desc: "متابعة الإجراءات مع الجهات الحكومية، والامتثال للأنظمة واللوائح."
        },
        {
          title: "الترجمة القانونية والتصديق",
          desc: "ترجمة الوثائق القانونية والتصديق عليها."
        }
      ]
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
            {
              title: "التراخيص التجارية",
              sub: "عقود الامتياز والبرمجيات ونقل الملكية",
            },
            {
              title: "الاعتراض وإنفاذ الحقوق",
              sub: "الإنذارات القانونية ومكافحة التقليد",
            },
            { title: "مراقبة المحفظة", sub: "التجديدات والمواءمة الخليجية" },
          ],
        },
        construction: {
          tab: "02 · الإنشاءات والعقار",
          scope: "السعودية · التسجيل العيني وعقود الفيديك",
          title: "قانون الإنشاءات والتسجيل العيني للعقار",
          desc: "دعم قانوني متكامل للمطورين والمقاولين والمستثمرين—يشمل صياغة عقود الفيديك، التسجيل العيني للعقار، وتسوية المطالبات.",
          items: [
            {
              title: "التسجيل العيني للعقار",
              sub: "الصكوك والفرز والامتثال النظامي",
            },
            {
              title: "عقود الفيديك و EPC",
              sub: "توزيع المخاطر والأوامر التغييرية",
            },
            {
              title: "تحالفات التطوير العقاري",
              sub: "هيكلة الشراكات بين الملاك والمستثمرين",
            },
            {
              title: "تسوية المنازعات",
              sub: "التحكيم والدفاع أمام المحاكم التجارية",
            },
          ],
        },
        entry: {
          tab: "03 · دخول السوق",
          scope: "السعودية · وزارة الاستثمار والتجارة",
          title: "دخول الأعمال والاستثمار الدولي",
          desc: "تأسيس سلس للشركات الأجنبية الراغبة في دخول السوق السعودي—بدءاً من تراخيص وزارة الاستثمار (MISA) وحتى حوكمة الشركات.",
          items: [
            {
              title: "تراخيص وزارة الاستثمار",
              sub: "تأسيس كيانات مملوكة أجنبياً 100%",
            },
            {
              title: "الهيكلة المؤسسية",
              sub: "الشركات ذات المسؤولية المحدودة والفروع",
            },
            {
              title: "الامتثال التنظيمي",
              sub: "الأنظمة العمالية والتراخيص التجارية",
            },
            {
              title: "الاتفاقيات العابرة للحدود",
              sub: "عقود التوزيع والوكالة والمشاريع المشتركة",
            },
          ],
        },
        vision: {
          tab: "04 · الرؤية والرسالة",
          scope: "برايم ليكس · الرياض",
          title: "الرؤية والرسالة والقيم المؤسسية",
          desc: "ندمج الإلمام العميق بالأنظمة السعودية مع هندسة قانونية وقائية تحوّل الأطر التشريعية المعقدة إلى ميزة تنافسية واضحة.",
          items: [
            { title: "الرؤية", sub: "الشريك القانوني الأول للنمو في المملكة" },
            {
              title: "الرسالة",
              sub: "تقديم استشارات حاسمة ومرتكزة على الأعمال",
            },
            {
              title: "الاستراتيجية الوقائية",
              sub: "معالجة المخاطر قبل نشوء النزاعات",
            },
            {
              title: "دقة ثنائية اللغة",
              sub: "تنفيذ قانوني متناغم بالعربية والإنجليزية",
            },
          ],
        },
      },
    },
    about: {
      eyebrow: "من نحن",
      title: "عن برايم ليكس",
      lead: "برايم ليكس للاستشارات مكتب محاماة واستشارات قانونية سعودي، يقوده محامٍ مرخّص ووكيل ملكية فكرية معتمد، اكتسب خبرته في مكاتب محاماة دولية وجهات حكومية كبرى والهيئة السعودية للملكية الفكرية.",
      more: "تعرّف علينا",
      cta: "ناقش احتياجك مع محامٍ مباشرة."
    },
    map: {
      eyebrow: "عملاؤنا على الخريطة",
      title: "من الرياض إلى عملائنا في المنطقة وخارجها",
      subtitle:
        "نعمل مع عملاء داخل المملكة وخارجها، وعن بُعد بالكامل متى ناسبهم ذلك. اختر موقعاً لترى ما ننجزه لعملائنا فيه.",
      label: "خريطة تربط مكتب برايم ليكس بالمدن والدول التي يوجد فيها عملاؤنا",
      hq: "برايم ليكس",
      tagline: "نقدم الخدمات رقمياً لجميع أنواع العملاء",
      client: "عميلنا في",
      cta: "اطّلع على الخدمة",
      spots: [
        {
          short: "الرياض",
          name: "الرياض، المملكة العربية السعودية",
          service: "الملكية الفكرية",
          note: "تسجيل العلامات التجارية وترخيصها ونزاعات الملكية الفكرية للشركات في العاصمة.",
        },
        {
          short: "جدة",
          name: "جدة، المملكة العربية السعودية",
          service: "قانون الإنشاءات",
          note: "عقود المشاريع التطويرية ومطالباتها ونزاعاتها، يتولاها فريقنا في الرياض.",
        },
        {
          short: "اليمن",
          name: "اليمن",
          service: "دخول السوق السعودي",
          note: "تأسيس الشركات وتراخيص الاستثمار للمستثمرين اليمنيين في السوق السعودي.",
        },
        {
          short: "الإمارات",
          name: "الإمارات العربية المتحدة",
          service: "الملكية الفكرية",
          note: "تسجيل العلامات الخليجية لدى SAIP وحمايتها في المملكة.",
        },
        {
          short: "مصر",
          name: "مصر",
          service: "التسجيل العيني للعقار",
          note: "تسجيل العقارات في المملكة ونقل ملكيتها للملاك المقيمين في الخارج.",
        },
        {
          short: "الصين",
          name: "الصين",
          service: "دخول السوق السعودي",
          note: "تراخيص MISA وتأسيس الشركات للمصنّعين وشركات التقنية الصينية.",
        },
      ],
    },
    aboutPage: {
      title: "من نحن",
      statement: "خبرة دولية، ومعرفة من داخل الجهة.",
      intro: "برايم ليكس للاستشارات مكتب محاماة سعودي رقمي، نقدّم من خلاله خدمات قانونية متكاملة لقطاع الأعمال، وفي مقدمتها الملكية الفكرية، تليها استشارات المشاريع والإنشاءات وعقود فيديك والعقارات والتقاضي.",
      photoAlt: "شعار برايم ليكس على مدخل مبنى وخلفه أفق مدينة الرياض",
      story: {
        title: "معايير المكاتب الدولية، دون تكاليفها",
        text: "مكتبنا رقمي بالكامل. نضع الوقت والجهد في العمل نفسه، ويصل هذا الفرق إلى العميل في السرعة والأتعاب. ويتولى كل ملف محامٍ مرخص مباشرة، دون وسطاء."
      },
      vision: {
        title: "رؤيتنا",
        statement: "أن نكون المستشار القانوني الموثوق لعملائنا في المملكة وخارجها، بما في ذلك الخليج والصين وأوروبا."
      },
      mission: {
        title: "رسالتنا",
        statement: "تقديم دعم قانوني عملي يساعد العملاء على حماية حقوقهم وتلبية احتياجات أعمالهم بوضوح."
      },
      founder: {
        name: "عبدالرحمن البسام",
        role: "المؤسس · محامٍ ومستشار قانوني",
        paragraphs: [
          "عبدالرحمن البسام محامٍ سعودي مرخص من وزارة العدل، ووكيل ملكية فكرية مسجل لدى الهيئة السعودية للملكية الفكرية، ومؤسس برايم ليكس للاستشارات. له ثماني سنوات من الممارسة القانونية.",
          "عمل في مكتب محاماة دولي ضمن فريق العقارات، وقدّم المشورة لعملاء في المملكة ومملكة البحرين، مع تركيز على الإنشاءات وقطاع الطاقة والبنية التحتية.",
          "وعمل في الهيئة السعودية للملكية الفكرية فاحصًا للعلامات التجارية وعضوًا في لجنة التظلمات، إلى جانب عمله في جهات حكومية كبرى.",
          "يجمع اليوم بين معايير المكاتب الدولية والمعرفة من داخل الجهات التنظيمية، ويقدمها للشركات والمؤسسات بأتعاب تتناسب مع العمل."
        ],
        areas: "الملكية الفكرية · الإنشاءات وفيديك · المشاريع (الطاقة والبنية التحتية) · العقارات · التقاضي",
        languages: "العربية · الإنجليزية · الفرنسية",
        cta: "تواصل مع عبدالرحمن"
      },
      licences: {
        title: "التراخيص",
        list: [
          {
            credential: "ترخيص مزاولة المحاماة",
            authority: "وزارة العدل"
          },
          {
            credential: "وكيل ملكية فكرية مسجل",
            authority: "الهيئة السعودية للملكية الفكرية"
          },
          {
            credential: "وثيقة العمل الحر",
            authority: ""
          }
        ]
      }
    },
    registryFeature: {
      title: "خبرة في التسجيل واهتمام مباشر",
      desc: "يتابع محامٍ سعودي مرخّص تسجيل عقارك بنفسه، من مراجعة أول مستند حتى استلام صك التسجيل العيني.",
      licence: "مرخّص من وزارة العدل السعودية",
    },
    why: {
      eyebrow: "قيمنا",
      title: "لماذا برايم ليكس",
      subtitle: "نحرص في كل ما نقدمه على الالتزامات الآتية:",
      reasons: [
        {
          title: "الجودة بمعايير دولية",
          desc: "نقدّم خدماتنا بأعلى درجات الجودة وبمعايير المكاتب الدولية في الصياغة والتحليل والمراجعة، استنادًا إلى خبرة اكتسبناها في مكاتب محاماة دولية وجهات حكومية كبرى.",
          proof: "مكاتب محاماة دولية · جهات حكومية كبرى"
        },
        {
          title: "السرعة",
          desc: "ندرك أن الأعمال والتجارة تقوم على السرعة والاهتمام، ولا سيما في عالم تتسارع فيه الأعمال، وعليه فإننا نحرص على إنجاز أعمال عملائنا بأعلى درجات السرعة، ونرد على كل طلب خلال أقل من ساعتين.",
          proof: "رد على كل طلب خلال أقل من ساعتين"
        },
        {
          title: "أتعاب تنافسية",
          desc: "برايم ليكس مكتب سعودي رقمي بالكامل، يعمل بما يتواءم مع العالم الرقمي ودون التكاليف التشغيلية للمكاتب التقليدية، وهو ما يمكّننا من تقديم خدمة استثنائية بأتعاب تنافسية.",
          proof: "مكتب رقمي بالكامل دون تكاليف المكاتب التقليدية"
        },
        {
          title: "التوجه نحو الأعمال",
          desc: "نحرص على أن نكون متوائمين مع قطاع الأعمال، فنعمل مع البنوك والوسطاء والشركات والمؤسسات ومختلف القطاعات، ونتعامل باحترافية مع غير المختصين في الشأن القانوني، ونقدّم رأيًا قانونيًا يخدم قرار العمل.",
          proof: "رأي قانوني يخدم قرار العمل"
        }
      ]
    },
    process: {
      eyebrow: "منهجية عملنا",
      title: "كيف نعمل",
      steps: [
        {
          title: "تواصل.",
          desc: "أرسل طلبك عبر النموذج أو واتساب، ونرد خلال ساعتين."
        },
        {
          title: "تقييم.",
          desc: "نراجع الموقف ونؤكد النطاق والأتعاب والمدة كتابيًا."
        },
        {
          title: "تنفيذ.",
          desc: "ننفذ العمل ونبقيك على اطلاع بكل خطوة."
        },
        {
          title: "متابعة.",
          desc: "نتابع المواعيد والتجديدات والخطوات اللاحقة."
        }
      ]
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
      title: "تحدث مع",
      accent: "محامٍ",
      intro: "أخبرنا باختصار عن احتياجك. نرد على كل طلب خلال ساعتين، ونؤكد الخطوات والأتعاب كتابيًا قبل البدء.",
      phone: "الجوال",
      whatsapp: "واتساب",
      email: "البريد الإلكتروني",
      location: "الموقع",
      credentials: "التراخيص",
      licences: [
        "ترخيص مزاولة المحاماة — وزارة العدل",
        "وكيل ملكية فكرية مسجل — الهيئة السعودية للملكية الفكرية",
        "وثيقة العمل الحر"
      ],
      form: "اطلب استشارة",
      name: "الاسم الكامل",
      company: "الشركة",
      optional: "اختياري",
      code: "مفتاح الدولة",
      area: "الخدمة المطلوبة",
      choose: "اختر الخدمة",
      services: [
        "تسجيل العلامات التجارية وإدارة المحفظة",
        "الاعتراضات والتظلمات",
        "حقوق المؤلف وبراءات الاختراع والنماذج الصناعية",
        "ترخيص الملكية الفكرية وإنفاذها",
        "استشارات المشاريع",
        "الإنشاءات وعقود فيديك",
        "التقاضي وتسوية النزاعات",
        "العقود والاستشارات القانونية",
        "الشركات والاستثمار ودخول السوق",
        "التقنية وحماية البيانات",
        "الترجمة القانونية والتصديق",
        "أخرى"
      ],
      message: "وصف مختصر",
      submit: "إعداد الطلب بالبريد",
      examples: [
        "أرغب في تسجيل علامتي التجارية في السعودية.",
        "هناك من يستخدم اسم علامتي التجارية دون إذن.",
        "نؤسس شركة في الرياض ونحتاج ترخيص MISA."
      ],
      note: "جميع المراسلات سرّية، ولن نشارك أي معلومات دون موافقتكم المسبقة.",
      subject: "طلب استشارة",
      book: "حجز موعد (اختياري)"
    },
    footer: {
      eyebrow: "برايم ليكس للاستشارات · الرياض",
      ctaTitle: "ناقش احتياجك مع المحامي مباشرة.",
      ctaBtn: "احجز استشارة",
      about: "برايم ليكس مكتب محاماة واستشارات قانونية سعودي، يقدّم خدماته بمعايير المكاتب الدولية، مع تواصل مباشر مع المحامي وأتعاب تنافسية.",
      colPractice: "الخدمات",
      colFirm: "المكتب",
      colContact: "تواصل",
      address: "الرياض، المملكة العربية السعودية · نعمل رقميًا مع عملائنا أينما كانوا",
      hours: "نستقبل طلباتكم على مدار الساعة، طوال أيام الأسبوع.",
      rights: "© ٢٠٢٦ برايم ليكس للاستشارات",
      badge: "مرخّص من وزارة العدل · وكيل ملكية فكرية مسجّل لدى الهيئة السعودية للملكية الفكرية · وثيقة العمل الحر",
      services: [
        "الملكية الفكرية",
        "استشارات المشاريع",
        "الإنشاءات وفيديك",
        "التقاضي",
        "العقود والاستشارات",
        "التسجيل العقاري (قريبًا)"
      ],
      contactUs: "تواصل معنا",
      disclaimer: "جميع المراسلات سرّية، وتُقدّم الخدمات بموجب اتفاقية أتعاب مكتوبة."
    },
  },
} as const satisfies Record<Lang, unknown>;
