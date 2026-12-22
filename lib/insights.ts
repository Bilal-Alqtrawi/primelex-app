import { cacheLife, cacheTag } from "next/cache";
import samples from "./insights/articles.json";
import { hasPage, LOCALES, type Lang, type ServiceSlug } from "./routes";

/** One language of an article, as the backend should return it. */
interface ArticleCopy {
  title: string;
  excerpt: string;
  /** Describes `image`; empty when there is none. */
  imageAlt: string;
  intro: string[];
  /** Each heading becomes an entry in the table of contents. */
  sections: { heading: string; paragraphs: string[]; list?: string[]; note?: string }[];
}

interface ArticleRecord extends Record<Lang, ArticleCopy> {
  slug: string;
  category: ServiceSlug;
  /** YYYY-MM-DD */
  publishedAt: string;
  /** Shown large at the top of the listing. Without one, the newest article is. */
  featured?: boolean;
  /** Null shows a drawn cover with the category's icon. */
  image: string | null;
}

/** What cards need: everything but the body. */
export interface ArticleSummary extends Omit<ArticleCopy, "intro" | "sections"> {
  slug: string;
  category: ServiceSlug;
  publishedAt: string;
  /** `publishedAt` written out in the page's language. */
  date: string;
  minutes: number;
  image: string | null;
}

export interface Article extends ArticleSummary, Pick<ArticleCopy, "intro" | "sections"> {}

const PAGE_SIZE = 6;

/**
 * The only function that knows where articles come from. To connect the backend, replace
 * the return with a fetch that resolves to ArticleRecord[]; pages, search and the sitemap
 * follow. Call revalidateTag("insights", "max") after publishing to show changes at once.
 */
async function loadArticles(): Promise<ArticleRecord[]> {
  "use cache";
  cacheTag("insights");
  cacheLife("hours");
  return (samples as ArticleRecord[]).filter(item => item.category !== "real-estate-registry").toSorted((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

function words({ title, excerpt, intro, sections }: ArticleCopy) {
  return [title, excerpt, ...intro, ...sections.flatMap(s => [s.heading, ...s.paragraphs, ...(s.list ?? []), s.note ?? ""])].join(" ");
}

function summary(record: ArticleRecord, lang: Lang): ArticleSummary {
  const { slug, category, publishedAt, image } = record;
  const { title, excerpt, imageAlt } = record[lang];
  return {
    slug, category, publishedAt, image, title, excerpt, imageAlt,
    date: new Intl.DateTimeFormat(LOCALES[lang].hrefLang + "-u-ca-gregory-nu-latn", { dateStyle: "long", timeZone: "UTC" })
      .format(new Date(publishedAt)),
    minutes: Math.max(1, Math.round(words(record[lang]).split(/\s+/).length / 200)),
  };
}

/** Lets a search match Arabic words written with or without diacritics, hamza and the like. */
const normalize = (text: string) =>
  text.toLowerCase().replace(/[ً-ْـ]/g, "").replace(/[أإآ]/g, "ا").replace(/ة/g, "ه").replace(/ى/g, "ي");

export interface ArticleFilters {
  category?: string;
  query?: string;
  page?: number;
}

export interface ArticleList {
  /** Only on the first page, when nothing is filtered. */
  featured: ArticleSummary | null;
  articles: ArticleSummary[];
  page: number;
  pages: number;
}

export async function listArticles(lang: Lang, { category, query = "", page = 1 }: ArticleFilters): Promise<ArticleList> {
  const all = await loadArticles();
  const terms = normalize(query).split(/\s+/).filter(Boolean);
  const inCategory = category && hasPage(category);
  const featured = inCategory || terms.length ? undefined : all.find(record => record.featured) ?? all[0];
  const matches = all.filter(record => {
    if (record === featured || (inCategory && record.category !== category)) return false;
    const text = terms.length ? normalize(words(record[lang])) : "";
    return terms.every(term => text.includes(term));
  });
  const pages = Math.max(1, Math.ceil(matches.length / PAGE_SIZE));
  const current = Math.min(Math.max(1, Math.trunc(page) || 1), pages);
  return {
    featured: featured && current === 1 ? summary(featured, lang) : null,
    articles: matches.slice((current - 1) * PAGE_SIZE, current * PAGE_SIZE).map(record => summary(record, lang)),
    page: current,
    pages,
  };
}

export async function getArticle(lang: Lang, slug: string): Promise<Article | null> {
  const record = (await loadArticles()).find(item => item.slug === slug);
  if (!record) return null;
  const { intro, sections } = record[lang];
  return { ...summary(record, lang), intro, sections };
}

/** Three other articles, those in the same category first. */
export async function getRelated(lang: Lang, { slug, category }: ArticleSummary): Promise<ArticleSummary[]> {
  const others = (await loadArticles()).filter(record => record.slug !== slug);
  return [...others.filter(r => r.category === category), ...others.filter(r => r.category !== category)]
    .slice(0, 3)
    .map(record => summary(record, lang));
}

/** For prerendering and the sitemap. */
export async function getArticleIndex() {
  return (await loadArticles()).map(({ slug, publishedAt }) => ({ slug, publishedAt }));
}
