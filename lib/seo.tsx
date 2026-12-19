import type { Metadata } from "next";
import type { Article } from "./insights";
import { ABOUT_PATH, articlePath, CONTACT_PATH, DEFAULT_LANG, INSIGHTS_PATH, LANGS, LOCALES, localePath, servicePath, type Lang, type ServiceSlug } from "./routes";
import { SERVICES } from "./services";

export const origin = new URL(process.env.SITE_URL || "https://primelexlawyers.com").origin;

/** A page other than the homepage. */
type PageKey = ServiceSlug | "about" | "insights" | "contact";

const allLanguages = (path: string): Record<string, string> =>
  Object.fromEntries(LANGS.map(lang => [LOCALES[lang].hrefLang, origin + localePath(lang, path)]));

export const articleUrls = (slug: string) => allLanguages(articlePath(slug));

/** Absolute URL of a page in every language, keyed by hreflang. */
export function urls(page?: PageKey): Record<string, string> {
  return allLanguages(
    !page ? "/" : page === "about" ? ABOUT_PATH : page === "insights" ? INSIGHTS_PATH : page === "contact" ? CONTACT_PATH : servicePath(page)
  );
}

const home = {
  en: {
    title: "PrimeLex Advisory | Legal Counsel in Riyadh, Saudi Arabia",
    description: "Get legal support in Saudi Arabia for intellectual property, construction contracts, real estate registration and international market entry.",
    firm: "PrimeLex Advisory", city: "Riyadh",
  },
  ar: {
    title: "برايم ليكس | استشارات قانونية في الرياض للشركات والأفراد",
    description: "تحتاج مشورة قانونية في السعودية؟ فريق برايم ليكس في الرياض يساعدك في حماية علامتك التجارية ومراجعة عقود الإنشاءات وتسجيل عقارك ودخول السوق السعودي.",
    firm: "برايم ليكس للاستشارات القانونية", city: "الرياض",
  },
} satisfies Record<Lang, object>;

const about = {
  en: {
    title: "Who We Are | PrimeLex Advisory, Riyadh",
    description: "Meet PrimeLex: a boutique legal practice in Riyadh founded by a licensed Saudi attorney and former SAIP trademark examiner. Our story, vision, values and licences.",
  },
  ar: {
    title: "من نحن | برايم ليكس للاستشارات القانونية في الرياض",
    description: "تعرّف على برايم ليكس: مكتب قانوني متخصص في الرياض أسسه محامٍ سعودي مرخّص وفاحص علامات تجارية سابق. قصتنا ورؤيتنا وقيمنا وتراخيصنا.",
  },
} satisfies Record<Lang, object>;

const insights = {
  en: {
    title: "Legal Insights for Business in Saudi Arabia | PrimeLex",
    description: "Practical articles on trademarks, construction contracts, property registration and market entry in Saudi Arabia, from the PrimeLex team in Riyadh.",
  },
  ar: {
    title: "مقالات قانونية للأعمال في السعودية | برايم ليكس",
    description: "مقالات عملية عن العلامات التجارية وعقود الإنشاءات وتسجيل العقار ودخول السوق السعودي من فريق برايم ليكس في الرياض.",
  },
} satisfies Record<Lang, object>;

const contact = {
  en: {
    title: "Contact PrimeLex Advisory | Legal Consultation in Riyadh",
    description: "Send PrimeLex your legal question or book a consultation. Our Riyadh team replies about trademarks, construction contracts, property registration and market entry.",
  },
  ar: {
    title: "تواصل مع برايم ليكس | استشارة قانونية في الرياض",
    description: "أرسل سؤالك القانوني إلى برايم ليكس أو احجز استشارة. يرد فريقنا في الرياض بشأن العلامات التجارية وعقود الإنشاءات وتسجيل العقار ودخول السوق.",
  },
} satisfies Record<Lang, object>;

const pageWords = (lang: Lang, page?: PageKey) =>
  !page ? home[lang] : page === "about" ? about[lang] : page === "insights" ? insights[lang] : page === "contact" ? contact[lang] : SERVICES[page][lang].meta;

const shareImage = (image?: string | null) => new URL(image ?? "/registry-riyadh.webp", origin).href;

export function pageMetadata(lang: Lang, page?: PageKey): Metadata {
  const { title, description } = pageWords(lang, page);
  return metadata(lang, urls(page), { title, description });
}

export function articleMetadata(lang: Lang, article: Article): Metadata {
  const { slug, title, excerpt, image, publishedAt } = article;
  const words = { title: title + " | " + (lang === "ar" ? "برايم ليكس" : "PrimeLex"), description: excerpt };
  return metadata(lang, articleUrls(slug), words, { image, publishedTime: publishedAt });
}

function metadata(
  lang: Lang,
  languages: Record<string, string>,
  words: { title: string; description: string },
  article?: { image: string | null; publishedTime: string },
): Metadata {
  const images = [shareImage(article?.image)];
  const canonical = languages[LOCALES[lang].hrefLang];
  return {
    ...words,
    alternates: { canonical, languages: { ...languages, "x-default": languages[LOCALES[DEFAULT_LANG].hrefLang] } },
    openGraph: {
      ...words, url: canonical, siteName: "PrimeLex",
      locale: LOCALES[lang].openGraph,
      images,
      ...(article ? { type: "article", publishedTime: article.publishedTime } : { type: "website" }),
    },
    twitter: { ...words, card: "summary_large_image", images },
  };
}

export function StructuredData({ lang, page, article }: { lang: Lang; page?: PageKey; article?: Article }) {
  const key = LOCALES[lang].hrefLang;
  const firm = {
    "@type": "LegalService", "@id": origin + "/#firm", url: urls()[key],
    name: home[lang].firm,
    address: { "@type": "PostalAddress", addressLocality: home[lang].city, addressCountry: "SA" },
    areaServed: "SA", telephone: "+966530028660", email: "info@primelexlawyers.com",
  };
  const data = article ? {
    "@type": "BlogPosting", url: articleUrls(article.slug)[key], inLanguage: key,
    headline: article.title, description: article.excerpt,
    datePublished: article.publishedAt, image: shareImage(article.image),
    author: firm, publisher: firm,
  } : !page ? firm : page === "about" || page === "insights" || page === "contact" ? {
    "@type": page === "about" ? "AboutPage" : page === "contact" ? "ContactPage" : "Blog", url: urls(page)[key], inLanguage: key,
    name: pageWords(lang, page).title, description: pageWords(lang, page).description,
    ...(page === "about" || page === "contact" ? { mainEntity: firm } : { publisher: firm }),
  } : {
    "@type": "Service", provider: firm, url: urls(page)[key], areaServed: "SA",
    name: SERVICES[page][lang].title,
    description: SERVICES[page][lang].meta.description,
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{
    __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
  }} />;
}
