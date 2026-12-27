"use client";

import { createContext, use, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { ApiPracticeArea, EnquiryTopic } from "@/lib/api";

const LITE_REFRESH_MS = 300_000;

interface Catalog {
  areas: ApiPracticeArea[] | null;
  topics: EnquiryTopic[] | null;
}

const CatalogContext = createContext<Catalog>({ areas: null, topics: null });

/** The backend's practice areas and form choices, loaded in the root layout (lib/catalog.ts). */
export function CatalogProvider({ children, ...catalog }: Catalog & { children: ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    // Dashboard edits happen on another origin, without a push channel. A refresh renders the
    // whole page again, so it waits for a quiet moment, and weak devices do it less often.
    let last = performance.now();
    const refresh = () => {
      if (document.visibilityState !== "visible") return;
      last = performance.now();
      if (typeof requestIdleCallback === "function") {
        requestIdleCallback(() => router.refresh(), { timeout: 5000 });
      } else router.refresh();
    };
    const timer = window.setInterval(() => {
      const lite = document.documentElement.hasAttribute("data-lite");
      if (!lite || performance.now() - last >= LITE_REFRESH_MS) refresh();
    }, 30_000);
    document.addEventListener("visibilitychange", refresh);
    return () => {
      window.clearInterval(timer);
      document.removeEventListener("visibilitychange", refresh);
    };
  }, [router]);

  return <CatalogContext value={catalog}>{children}</CatalogContext>;
}

/** Null when the backend was unreachable: callers fall back to the copy in lib/i18n.ts. */
export const useCatalog = () => use(CatalogContext);
