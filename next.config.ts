import type { NextConfig } from "next";
import {
  ABOUT_PATH,
  CONTACT_PATH,
  DEFAULT_LANG,
  INSIGHTS_PATH,
  LANGS,
  LOCALES,
  SERVICE_PAGES,
  SERVICE_SLUGS,
} from "./lib/routes";

const nextConfig: NextConfig = {
  /* config options here */
  experimental: {
    agentFeedback: true,
  },
  // The default language has no URL prefix: "/" renders app/[lang] with lang "en".
  async rewrites() {
    const slugs = SERVICE_PAGES.join("|");
    return {
      // Cache Components answers unknown slugs with a 200 fallback shell, so send them to a path with no route.
      beforeFiles: [
        // Development only: the browser reaches the API through the dev server (see lib/api.ts),
        // because the API refuses browsers on localhost. Production calls it directly.
        ...(process.env.NODE_ENV === "development" && process.env.NEXT_PUBLIC_API_URL
          ? [
              {
                source: "/backend/:path*",
                destination: process.env.NEXT_PUBLIC_API_URL + "/:path*",
              },
            ]
          : []),
        {
          source: `/:lang(${LANGS.join("|")})/services/:slug((?!(?:${slugs})(?:/|$))[^/]+)/:rest*`,
          destination: "/404/unknown-service",
        },
      ],
      afterFiles: [
        { source: "/", destination: "/" + DEFAULT_LANG },
        { source: "/services", destination: "/" + DEFAULT_LANG + "/services" },
        { source: ABOUT_PATH, destination: "/" + DEFAULT_LANG + ABOUT_PATH },
        { source: CONTACT_PATH, destination: "/" + DEFAULT_LANG + CONTACT_PATH },
        {
          source: INSIGHTS_PATH + "/:slug*",
          destination: "/" + DEFAULT_LANG + INSIGHTS_PATH + "/:slug*",
        },
        {
          source: `/services/:slug(${slugs})/:rest*`,
          destination: "/" + DEFAULT_LANG + "/services/:slug/:rest*",
        },
      ],
      fallback: [],
    };
  },
  async redirects() {
    const withoutPage = SERVICE_SLUGS.filter(
      (slug) => !SERVICE_PAGES.some((page) => page === slug),
    );
    return [
      { source: "/" + DEFAULT_LANG + "/:path*", destination: "/:path*", permanent: true },
      // Each service has one layout and one URL; the separate standalone URLs are retired.
      {
        source: "/:prefix*/services/:slug/standalone",
        destination: "/:prefix*/services/:slug",
        permanent: true,
      },
      // Temporary, because these pages may come back.
      ...withoutPage.flatMap((slug) =>
        LANGS.map((lang) => ({
          source: LOCALES[lang].prefix + "/services/" + slug,
          destination: LOCALES[lang].prefix + "/services#registry",
          permanent: false,
        })),
      ),
    ];
  },
  // Article covers and logos are served by the backend under /storage (lib/api.ts).
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "primelex-api.fekritak.com", pathname: "/storage/**" },
    ],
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
