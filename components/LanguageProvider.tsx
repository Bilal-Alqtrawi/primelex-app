"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { DICTIONARY, type Lang } from "@/lib/i18n";

interface LanguageContextValue {
  lang: Lang;
  t: (typeof DICTIONARY)[Lang];
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextValue | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>("en");

  const applyDir = (next: Lang) => {
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  };

  useEffect(() => {
    try {
      const saved = (localStorage.getItem("primelex-lang") as Lang) || "en";
      setLang(saved);
      applyDir(saved);
    } catch {
      applyDir("en");
    }
  }, []);

  const toggleLang = () => {
    const next: Lang = lang === "en" ? "ar" : "en";
    setLang(next);
    applyDir(next);
    try {
      localStorage.setItem("primelex-lang", next);
    } catch {}
  };

  return (
    <LanguageContext.Provider value={{ lang, t: DICTIONARY[lang], toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLang() {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLang must be used inside LanguageProvider");
  return ctx;
}
