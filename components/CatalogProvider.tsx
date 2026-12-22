"use client";

import { createContext, use, type ReactNode } from "react";
import type { ApiPracticeArea, EnquiryTopic } from "@/lib/api";

interface Catalog {
  areas: ApiPracticeArea[] | null;
  topics: EnquiryTopic[] | null;
}

const CatalogContext = createContext<Catalog>({ areas: null, topics: null });

/** The backend's practice areas and form choices, loaded once in the root layout (lib/catalog.ts). */
export function CatalogProvider({ children, ...catalog }: Catalog & { children: ReactNode }) {
  return <CatalogContext value={catalog}>{children}</CatalogContext>;
}

/** Null when the backend was unreachable: callers fall back to the copy in lib/i18n.ts. */
export const useCatalog = () => use(CatalogContext);
