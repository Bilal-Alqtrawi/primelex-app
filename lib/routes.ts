/** Add a language here, then its copy in lib/i18n.ts and lib/services/*.json. */
export const LOCALES = {
  en: { dir: "ltr", prefix: "", hrefLang: "en", openGraph: "en_US" },
  ar: { dir: "rtl", prefix: "/ar", hrefLang: "ar-SA", openGraph: "ar_SA" },
} as const;

export type Lang = keyof typeof LOCALES;

/** Served without a URL prefix, through the rewrites in next.config.ts. */
export const DEFAULT_LANG: Lang = "en";
export const LANGS = Object.keys(LOCALES) as Lang[];

export const isLang = (value: string): value is Lang => Object.hasOwn(LOCALES, value);

/** Public URL of a page: localePath("ar", "/services/x") is "/ar/services/x". */
export const localePath = (lang: Lang, path = "/") =>
  LOCALES[lang].prefix + (path === "/" ? "" : path) || "/";

export const SERVICE_SLUGS = [
  "intellectual-property",
  "construction-law",
  "real-estate-registry",
  "market-entry",
] as const;

export type ServiceSlug = (typeof SERVICE_SLUGS)[number];

export const isService = (value: string): value is ServiceSlug =>
  (SERVICE_SLUGS as readonly string[]).includes(value);

/**
 * Services that have a detail page. The others show their details on the homepage cards,
 * and next.config.ts redirects their old URLs there. Uncomment a slug to bring its page back,
 * then link to it again from the footer.
 */
export const SERVICE_PAGES: readonly ServiceSlug[] = [
  "intellectual-property",
  "construction-law",
  "real-estate-registry",
  "market-entry",
];

export const hasPage = (value: string): value is ServiceSlug =>
  (SERVICE_PAGES as readonly string[]).includes(value);

export const ABOUT_PATH = "/about";

export const CONTACT_PATH = "/contact";

export const INSIGHTS_PATH = "/insights";

export const articlePath = (slug: string) => INSIGHTS_PATH + "/" + slug;

export const servicePath = (slug: ServiceSlug) => "/services/" + slug;

/** Detail page for each practice pillar in lib/i18n.ts that describes a service. */
export const PILLAR_SERVICES = {
  ip: "intellectual-property",
  construction: "construction-law",
  entry: "market-entry",
} as const satisfies Record<string, ServiceSlug>;
