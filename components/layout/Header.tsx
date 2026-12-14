"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import { useLang } from "@/components/LanguageProvider";

interface SiteHeaderProps {
  onOpenConsult: () => void;
}

export default function Header({ onOpenConsult }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { home, lang, t, toggleLang } = useLang();

  return (
    <header className="sticky top-4 z-40 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto nash-pill-nav rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
        <Link href={home + "#hero"} className="flex items-center gap-2.5 shrink-0">
          <Logo className="size-8" />
          <span className="font-semibold tracking-tight text-base">
            Prime<span className="text-primary">Lex</span>
          </span>
        </Link>

        <nav
          aria-label={lang === "ar" ? "القائمة الرئيسية" : "Primary navigation"}
          className="hidden lg:flex items-center gap-6 text-sm font-medium text-muted-foreground"
        >
          {t.nav.map((item) => (
            <Link
              key={item.label}
              href={home + item.href}
              className="hover:text-foreground transition-colors"
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={toggleLang}
            aria-label={lang === "ar" ? "English" : "العربية"}
            className="font-mono text-xs px-3 py-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground transition-colors"
          >
            {lang === "en" ? "AR" : "EN"}
          </button>

          <button
            type="button"
            onClick={onOpenConsult}
            className="hidden sm:inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold px-4 py-2 rounded-full bg-primary text-primary-foreground transition-transform active:scale-95"
          >
            <span>{t.ctaHeader}</span>
            <ArrowUpRight className="w-3.5 h-3.5 rtl:-scale-x-100" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label="Toggle menu"
            className="lg:hidden p-2 rounded-full border border-border"
          >
            {mobileOpen ? (
              <X className="w-4 h-4" />
            ) : (
              <Menu className="w-4 h-4" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="lg:hidden max-w-6xl mx-auto mt-2 nash-card rounded-2xl p-4 space-y-2">
          {t.nav.map((item) => (
            <Link
              key={item.label}
              href={home + item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-2 rounded-lg text-sm hover:bg-white/5"
            >
              {item.label}
            </Link>
          ))}
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              onOpenConsult();
            }}
            className="w-full mt-2 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground"
          >
            {t.ctaHeader}
          </button>
        </div>
      )}
    </header>
  );
}
