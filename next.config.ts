import type { NextConfig } from "next";
import { ABOUT_PATH, DEFAULT_LANG, INSIGHTS_PATH, LANGS, SERVICE_SLUGS } from "./lib/routes";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // The default language has no URL prefix: "/" renders app/[lang] with lang "en".
  async rewrites() {
    const slugs = SERVICE_SLUGS.join("|");
    return {
      // Cache Components answers unknown slugs with a 200 fallback shell, so send them to a path with no route.
      beforeFiles: [
        {
          source: `/:lang(${LANGS.join("|")})/services/:slug((?!(?:${slugs})(?:/|$))[^/]+)/:rest*`,
          destination: "/404/unknown-service",
        },
      ],
      afterFiles: [
        { source: "/", destination: "/" + DEFAULT_LANG },
        { source: ABOUT_PATH, destination: "/" + DEFAULT_LANG + ABOUT_PATH },
        { source: INSIGHTS_PATH + "/:slug*", destination: "/" + DEFAULT_LANG + INSIGHTS_PATH + "/:slug*" },
        { source: `/services/:slug(${slugs})/:rest*`, destination: "/" + DEFAULT_LANG + "/services/:slug/:rest*" },
      ],
      fallback: [],
    };
  },
  async redirects() {
    return [
      { source: "/" + DEFAULT_LANG + "/:path*", destination: "/:path*", permanent: true },
      // Each service has one layout and one URL; the separate standalone URLs are retired.
      { source: "/:prefix*/services/:slug/standalone", destination: "/:prefix*/services/:slug", permanent: true },
    ];
  },
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
