"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { startProgress } from "@/components/progress";
import { DICTIONARY } from "@/lib/i18n";
import { LANGS, LOCALES, localePath, type Lang } from "@/lib/routes";

interface LanguageContextValue {
  lang: Lang;
  home: string;
  /** Adds the active language's URL prefix to a path. */
  href: (path: string) => string;
  t: (typeof DICTIONARY)[Lang];
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, lang }: { children: ReactNode; lang: Lang }) {
  const home = localePath(lang);
  const href = (path: string) => localePath(lang, path);
  const toggleLang = () => {
    const url = new URL(location.href);
    const next = LANGS[(LANGS.indexOf(lang) + 1) % LANGS.length];
    url.pathname = localePath(next, url.pathname.slice(LOCALES[lang].prefix.length) || "/");
    startProgress();
    location.assign(url);
  };

  return (
    <LanguageContext.Provider value={{ lang, home, href, t: DICTIONARY[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
