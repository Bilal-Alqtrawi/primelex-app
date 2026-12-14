import type { MetadataRoute } from "next";
import { urls } from "@/lib/seo";

export default function sitemap(): MetadataRoute.Sitemap {
  return [urls(false), urls(true)].flatMap(languages =>
    Object.values(languages).map(url => ({ url, alternates: { languages } }))
  );
}
