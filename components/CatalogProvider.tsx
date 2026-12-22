"use client";

import { createContext, use, useEffect, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import type { ApiPracticeArea, EnquiryTopic } from "@/lib/api";

interface Catalog {
  areas: ApiPracticeArea[] | null;
  topics: EnquiryTopic[] | null;
}

const CatalogContext = createContext<Catalog>({ areas: null, topics: null });

/** The backend's practice areas and form choices, loaded in the root layout (lib/catalog.ts). */
export function CatalogProvider({ children, ...catalog }: Catalog & { children: ReactNode }) {
  const router = useRouter();
  useEffect(() => {
    // Dashboard edits happen on another origin, without a push channel.
    const refresh = () => {
      if (document.visibilityState === "visible") router.refresh();
    };
    const timer = window.setInterval(refresh, 30_000);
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
