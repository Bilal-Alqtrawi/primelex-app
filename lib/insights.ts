import { cacheLife, cacheTag } from "next/cache";
import {
  api,
  ApiError,
  type ApiArticle,
  type ApiArticleBlock,
  type ApiArticleSummary,
  type ApiArticlesPage,
} from "./api";
import { isService, LOCALES, type Lang, type ServiceSlug } from "./routes";

/** What cards need: everything but the body. */
export interface ArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  /** The practice area, when it is one the site has; `categoryName` labels it otherwise. */
  category: ServiceSlug | null;
  categoryName: string;
  /** ISO 8601. */
  publishedAt: string;
  updatedAt: string;
  author: string;
  /** `publishedAt` written out in the page's language. */
  date: string;
  minutes: number;
  /** Null shows a drawn cover with the category's icon. */
  image: string | null;
  /** Describes `image`; empty when there is none. */
  imageAlt: string;
}

export type ArticleBlock = ApiArticleBlock;

export interface Article extends ArticleSummary {
  intro: string[];
  /** Each heading becomes an entry in the table of contents; the blocks keep the team's order. */
  sections: { heading: string; blocks: ArticleBlock[] }[];
}

export interface ArticleFilters {
  category?: string;
  query?: string;
  page?: number;
}

export interface ArticleList {
  /** On the first page, when the team featured an article and nothing is searched. */
  featured: ArticleSummary | null;
  articles: ArticleSummary[];
  page: number;
  pages: number;
  unavailable?: boolean;
}

/** Real estate articles wait for the registry launch (Website Texts v2). */
const HELD: string[] = ["real-estate-registry"];
const shown = (item: ApiArticleSummary) => !item.category || !HELD.includes(item.category.slug);

/** The dashboard has no webhook: articles refresh every five minutes. */
const FRESH = { stale: 300, revalidate: 300, expire: 3600 };

function summary(item: ApiArticleSummary, lang: Lang): ArticleSummary {
  const slug = item.category?.slug ?? "";
  return {
    slug: item.slug,
    title: item.title,
    excerpt: item.excerpt,
    category: isService(slug) ? slug : null,
    categoryName: item.category?.name ?? "",
    publishedAt: item.published_at,
    updatedAt: item.updated_at,
    author: item.author,
    date: new Intl.DateTimeFormat(LOCALES[lang].hrefLang + "-u-ca-gregory-nu-latn", {
      dateStyle: "long",
      timeZone: "UTC",
    }).format(new Date(item.published_at)),
    minutes: item.reading_minutes,
    image: item.cover_url,
    imageAlt: item.cover_alt ?? "",
  };
}

/**
 * The articles come from the backend (GET /articles); the team publishes them in the dashboard.
 * An unreachable backend shows the empty list rather than an error page.
 */
export async function listArticles(
  lang: Lang,
  { category, query = "", page = 1 }: ArticleFilters,
): Promise<ArticleList> {
  "use cache";
  cacheTag("insights");
  cacheLife(FRESH);
  const params = new URLSearchParams({ page: String(Math.max(1, Math.trunc(page) || 1)) });
  if (category) params.set("category", category);
  if (query.trim()) params.set("search", query.trim());
  try {
    const { data } = await api<ApiArticlesPage>("/articles?" + params, lang);
    const featured =
      data.featured && shown(data.featured) && data.meta.current_page === 1
        ? summary(data.featured, lang)
        : null;
    return {
      featured,
      articles: data.items.filter(shown).map((item) => summary(item, lang)),
      page: data.meta.current_page,
      pages: Math.max(1, data.meta.last_page),
    };
  } catch (error) {
    console.error("Insights: the article list could not be loaded", error);
    return { unavailable: true, featured: null, articles: [], page: 1, pages: 1 };
  }
}

async function loadArticle(lang: Lang, slug: string): Promise<ApiArticle | null> {
  "use cache";
  cacheTag("insights");
  cacheLife(FRESH);
  try {
    return (await api<ApiArticle>("/articles/" + encodeURIComponent(slug), lang)).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}

export async function getArticle(lang: Lang, slug: string): Promise<Article | null> {
  const item = await loadArticle(lang, slug);
  if (!item || !shown(item)) return null;
  return {
    ...summary(item, lang),
    intro: item.content?.intro ?? [],
    sections: item.content?.sections ?? [],
  };
}

/** Up to three others, the same practice area first (chosen by the backend). */
export async function getRelated(lang: Lang, { slug }: ArticleSummary): Promise<ArticleSummary[]> {
  const item = await loadArticle(lang, slug);
  return (item?.related ?? []).filter(shown).map((related) => summary(related, lang));
}

/** Answers 404, for generateStaticParams while there is no article: it must return at least one. */
export const PLACEHOLDER = "__placeholder__";

/** Every published article, for prerendering and the sitemap. Empty if the backend is unreachable. */
export async function getArticleIndex(): Promise<{ slug: string; updatedAt: string }[]> {
  "use cache";
  cacheTag("insights");
  cacheLife(FRESH);
  const all: ApiArticleSummary[] = [];
  try {
    for (let page = 1, last = 1; page <= last; page++) {
      const { data } = await api<ApiArticlesPage>(`/articles?limit=100&page=${page}`, "en");
      last = data.meta.last_page;
      all.push(...(page === 1 && data.featured ? [data.featured] : []), ...data.items);
    }
  } catch (error) {
    console.error("Insights: the article index could not be loaded", error);
  }
  return all.filter(shown).map(({ slug, updated_at }) => ({ slug, updatedAt: updated_at }));
}
