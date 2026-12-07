export type Lang = "en" | "ar";

export const DICTIONARY = {
  en: {
    nav: [
      { label: "Who we are", href: "#practice-os" },
      { label: "Vision & Mission", href: "#practice-os" },
      { label: "Services", href: "#practice-os" },
      { label: "Why PrimeLex", href: "#why-primelex" },
      { label: "Clients", href: "#clients" },
      { label: "Contact", href: "#footer" },
    ],
    ctaHeader: "Free Consultation",
    hero: {
      badge: "RIYADH · FULL SAUDI MARKET COVERAGE",
      titleTop: "Strategic Legal Counsel.",
      titleAccent: "Built for Modern Commerce.",
      subtitle:
        "PrimeLex Advisory delivers specialized representation across Intellectual Property, Construction Law, Real Estate Registration, and International Business Entry in Saudi Arabia.",
      ctaPrimary: "Free Online Consultation",
      ctaSecondary: "Explore Practice Areas",
      metrics: [
        { label: "Jurisdiction", value: "100%", sub: "Saudi Market Coverage", accent: true },
        { label: "Core Pillars", value: "04", sub: "IP, Construction, Real Estate, Entry", accent: false },
        { label: "Counsel", value: "EN / AR", sub: "Bilingual Drafting & Advisory", accent: false },
        { label: "Response SLA", value: "< 24h", sub: "Initial Case Assessment", accent: true },
      ],
      marquee: [
        "SAIP Trademark Protection",
        "FIDIC Construction Advisory",
        "Real Estate Title Registration",
        "MISA Foreign Investment Entry",
        "Bilingual AR / EN Counsel",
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
    why: {
      eyebrow: "WHY PRIMELEX · EXECUTION MODEL",
      title: "Legal engineering that moves at the speed of your business.",
      subtitle:
        "Traditional firms react after disputes happen. PrimeLex builds preventative legal infrastructure from day one.",
      steps: [
        {
          num: "01",
          tag: "INTAKE & DIAGNOSTIC",
          title: "Structured Risk & Regulatory Audit",
          desc: "We map your commercial objective against Saudi statutory frameworks (SAIP, MISA, RER) within 24 hours—identifying exposure before contracts are signed.",
          meta: "SLA · < 24 HOURS",
        },
        {
          num: "02",
          tag: "EXECUTION & FILINGS",
          title: "Bilingual Drafting & Authority Liaison",
          desc: "From FIDIC construction clauses to trademark filings and MISA licensing, our Riyadh counsel executes every step in synchronized Arabic and English.",
          meta: "AR / EN · CERTIFIED",
        },
        {
          num: "03",
          tag: "COMPOUNDING PROTECTION",
          title: "Continuous Enforcement & Governance",
          desc: "Ongoing portfolio monitoring, renewal alerts, and rapid dispute resolution ensure your intellectual property and real estate assets stay protected at scale.",
          meta: "STATUS · ACTIVE SHIELD",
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
    footer: {
      eyebrow: "PRIMELEX ADVISORY · RIYADH",
      ctaTitle: "Ready to protect and scale your business in Saudi Arabia?",
      ctaBtn: "Book Free Consultation",
      about:
        "Riyadh-based legal advisory specializing in IP Law, Construction, Real Estate Registration, and International Market Entry.",
      colPractice: "Practice Areas",
      colFirm: "Firm",
      colContact: "Contact",
      address: "Riyadh, Kingdom of Saudi Arabia",
      hours: "Sun – Thu · 9:00 AM – 5:00 PM AST",
      rights: "© 2026 PrimeLex Legal Advisory.",
    },
    modal: {
      eyebrow: "CLIENT INTAKE",
      title: "Request a Free Consultation",
      nameLabel: "Full Name",
      namePlaceholder: "e.g., Tariq Al-Mansour",
      emailLabel: "Work Email",
      practiceLabel: "Practice Area",
      submit: "Submit Inquiry",
      success: "Inquiry received. Our Riyadh advisory team responds within 24 hours.",
    },
  },
  ar: {
    nav: [
      { label: "من نحن", href: "#practice-os" },
      { label: "الرؤية والرسالة", href: "#practice-os" },
      { label: "خدماتنا", href: "#practice-os" },
      { label: "لماذا برايم ليكس", href: "#why-primelex" },
      { label: "العملاء", href: "#clients" },
      { label: "تواصل معنا", href: "#footer" },
    ],
    ctaHeader: "استشارة مجانية",
    hero: {
      badge: "الرياض · تغطية شاملة للسوق السعودي",
      titleTop: "استشارات قانونية استراتيجية.",
      titleAccent: "مصممة للأعمال الحديثة.",
      subtitle:
        "تقدّم برايم ليكس تمثيلاً قانونياً متخصصاً في الملكية الفكرية، عقود الإنشاءات، التسجيل العيني للعقار، ودخول الشركات الدولية إلى السوق السعودي.",
      ctaPrimary: "استشارة قانونية مجانية",
      ctaSecondary: "استكشف مجالات الممارسة",
      metrics: [
        { label: "النطاق", value: "100%", sub: "تغطية السوق السعودي", accent: true },
        { label: "الركائز", value: "04", sub: "ملكية فكرية، إنشاءات، عقار، استثمار", accent: false },
        { label: "الصياغة", value: "AR / EN", sub: "تمثيل وصياغة ثنائية اللغة", accent: false },
        { label: "سرعة الرد", value: "< 24h", sub: "تقييم مبدئي للحالة", accent: true },
      ],
      marquee: [
        "حماية العلامات التجارية SAIP",
        "استشارات عقود الفيديك FIDIC",
        "التسجيل العيني للعقار",
        "تراخيص الاستثمار الأجنبي MISA",
        "صياغة قانونية بالعربية والإنجليزية",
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
    why: {
      eyebrow: "لماذا برايم ليكس · نموذج التنفيذ",
      title: "هندسة قانونية تتحرك بسرعة أعمالك.",
      subtitle:
        "المكاتب التقليدية تتحرك بعد وقوع النزاع. برايم ليكس تبني بنية قانونية وقائية منذ اليوم الأول.",
      steps: [
        {
          num: "01",
          tag: "الفحص والتشخيص",
          title: "تدقيق تنظيمي ومخاطر مهيكلة",
          desc: "نطابق أهدافك التجارية مع الأنظمة السعودية (SAIP، MISA، السجل العقاري) خلال 24 ساعة لاكتشاف المخاطر قبل التوقيع.",
          meta: "الاستجابة · < 24 ساعة",
        },
        {
          num: "02",
          tag: "التنفيذ والإيداع",
          title: "صياغة ثنائية اللغة ومتابعة الجهات",
          desc: "من بنود الفيديك إلى تسجيل العلامات وتراخيص الاستثمار، ينفذ فريقنا في الرياض كل إجراء بالعربية والإنجليزية بدقة متزامنة.",
          meta: "عربي / إنجليزي · معتمد",
        },
        {
          num: "03",
          tag: "حماية مستدامة",
          title: "إنفاذ مستمر وحوكمة للأصول",
          desc: "مراقبة دائمة للمحفظة وتنبيهات التجديد وتسوية سريعة للمنازعات لضمان بقاء أصولك الفكرية والعقارية محمية.",
          meta: "الحالة · حماية نشطة",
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
    footer: {
      eyebrow: "برايم ليكس للاستشارات · الرياض",
      ctaTitle: "مستعد لحماية وتوسيع أعمالك في المملكة العربية السعودية؟",
      ctaBtn: "احجز استشارة مجانية",
      about:
        "مكتب استشارات قانونية في الرياض متخصص في الملكية الفكرية، الإنشاءات، التسجيل العيني للعقار، ودخول الأسواق الدولية.",
      colPractice: "مجالات الممارسة",
      colFirm: "المكتب",
      colContact: "التواصل",
      address: "الرياض، المملكة العربية السعودية",
      hours: "الأحد – الخميس · 9:00 ص – 5:00 م",
      rights: "© 2026 برايم ليكس للاستشارات القانونية.",
    },
    modal: {
      eyebrow: "استقبال العملاء",
      title: "اطلب استشارة مجانية",
      nameLabel: "الاسم الكامل",
      namePlaceholder: "مثال: طارق المنصور",
      emailLabel: "البريد الإلكتروني للعمل",
      practiceLabel: "مجال الممارسة",
      submit: "إرسال الطلب",
      success: "تم استلام طلبك بنجاح. يرد فريقنا في الرياض خلال 24 ساعة.",
    },
  },
} as const;