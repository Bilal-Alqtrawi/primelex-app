import type { MetadataRoute } from "next";
import { getArticleIndex } from "@/lib/insights";
import { SERVICE_PAGES } from "@/lib/routes";
import { articleUrls, urls } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const pages = [urls(), urls("about"), urls("services"), urls("insights"), urls("contact"), ...SERVICE_PAGES.map(slug => urls(slug))];
  const articles = await getArticleIndex();
  return [
    ...pages.map(languages => ({ languages, lastModified: undefined })),
    ...articles.map(({ slug, publishedAt }) => ({ languages: articleUrls(slug), lastModified: publishedAt })),
  ].flatMap(({ languages, lastModified }) =>
    Object.values(languages).map(url => ({ url, lastModified, alternates: { languages } }))
  );
}
