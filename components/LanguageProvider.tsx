"use client";

import {
  createContext,
  useContext,
  type ReactNode,
} from "react";
import { DICTIONARY, type Lang } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  home: string;
  t: (typeof DICTIONARY)[Lang];
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children, lang }: { children: ReactNode; lang: Lang }) {
  const home = lang === "ar" ? "/ar" : "/";
  const toggleLang = () => {
    const url = new URL(location.href);
    url.pathname = lang === "en"
      ? "/ar" + (url.pathname === "/" ? "" : url.pathname)
      : url.pathname.slice(3) || "/";
    location.assign(url);
  };

  return (
    <LanguageContext.Provider value={{ lang, home, t: DICTIONARY[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
