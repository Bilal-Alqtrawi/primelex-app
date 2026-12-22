import { connection } from "next/server";
import { loadAreas } from "@/lib/catalog";
import type { MetadataRoute } from "next";
import { getArticleIndex } from "@/lib/insights";
import { SERVICE_PAGES } from "@/lib/routes";
import { articleUrls, urls } from "@/lib/seo";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  await connection();
  const [areas, articles] = await Promise.all([loadAreas("en"), getArticleIndex()]);
  const pages = [
    urls(),
    urls("about"),
    urls("services"),
    urls("insights"),
    urls("contact"),
    ...SERVICE_PAGES.filter((slug) => !areas || areas.some((area) => area.slug === slug)).map(
      (slug) => urls(slug),
    ),
  ];
  return [
    ...pages.map((languages) => ({ languages, lastModified: undefined })),
    ...articles.map(({ slug, updatedAt }) => ({
      languages: articleUrls(slug),
      lastModified: updatedAt,
    })),
  ].flatMap(({ languages, lastModified }) =>
    Object.values(languages).map((url) => ({ url, lastModified, alternates: { languages } })),
  );
}
