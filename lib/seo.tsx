import type { Metadata } from "next";
import type { Lang } from "./i18n";

export const origin = new URL(process.env.SITE_URL || "https://primelexlawyers.com").origin;
const servicePath = "/services/real-estate-registry";

export function urls(registry: boolean) {
  const path = registry ? servicePath : "";
  return { en: origin + (path || "/"), "ar-SA": origin + "/ar" + path };
}

const copy = {
  ar: {
    home: {
      title: "برايم ليكس | استشارات قانونية في الرياض للشركات والأفراد",
      description: "تحتاج مشورة قانونية في السعودية؟ فريق برايم ليكس في الرياض يساعدك في حماية علامتك التجارية ومراجعة عقود الإنشاءات وتسجيل عقارك ودخول السوق السعودي.",
    },
    registry: {
      title: "خدمات السجل العقاري في السعودية والتسجيل العيني للعقار | برايم ليكس",
      description: "تبي تسجّل عقارك لأول مرة أو تنقل ملكيته أو تفكّ الرهن؟ اختر نوع عقارك وتعرّف على خطوات المعاملة، واطلب استشارة من فريق برايم ليكس في الرياض.",
    },
  },
  en: {
    home: {
      title: "PrimeLex Advisory | Legal Counsel in Riyadh, Saudi Arabia",
      description: "Get legal support in Saudi Arabia for intellectual property, construction contracts, real estate registration and international market entry.",
    },
    registry: {
      title: "Real Estate Registry Services in Saudi Arabia | PrimeLex",
      description: "Explore first property registration, title checks, transfers and mortgage releases. Discuss your property with a PrimeLex advisor in Riyadh.",
    },
  },
};

export function pageMetadata(lang: Lang, kind: "home" | "registry" | "standalone"): Metadata {
  const registry = kind !== "home";
  const words = copy[lang][registry ? "registry" : "home"];
  const languages = urls(registry);
  const canonical = languages[lang === "ar" ? "ar-SA" : "en"];
  return {
    ...words,
    alternates: { canonical, languages: { ...languages, "x-default": languages.en } },
    openGraph: {
      ...words, url: canonical, type: "website", siteName: "PrimeLex",
      locale: lang === "ar" ? "ar_SA" : "en_US",
      images: [origin + "/registry-riyadh.webp"],
    },
    twitter: { ...words, card: "summary_large_image", images: [origin + "/registry-riyadh.webp"] },
  };
}

export function StructuredData({ lang, registry }: { lang: Lang; registry: boolean }) {
  const ar = lang === "ar";
  const key = ar ? "ar-SA" : "en";
  const firm = {
    "@type": "LegalService", "@id": origin + "/#firm", url: urls(false)[key],
    name: ar ? "برايم ليكس للاستشارات القانونية" : "PrimeLex Advisory",
    address: { "@type": "PostalAddress", addressLocality: ar ? "الرياض" : "Riyadh", addressCountry: "SA" },
    areaServed: "SA", telephone: "+966530028660", email: "info@primelexlawyers.com",
  };
  const data = registry ? {
    "@type": "Service", provider: firm, url: urls(true)[key], areaServed: "SA",
    name: ar ? "خدمات السجل العقاري" : "Real Estate Registry Services",
    description: copy[lang].registry.description,
  } : firm;
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
  }} />;
}
