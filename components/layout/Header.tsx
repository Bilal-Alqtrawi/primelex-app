"use client";

import { useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Menu, X } from "lucide-react";
import Logo from "@/components/Logo";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import { useLang } from "@/components/LanguageProvider";

interface SiteHeaderProps {
  /** The `t.nav` href this page belongs to, highlighted in the menu. */
  active?: string;
  onOpenConsult: () => void;
}

export default function Header({ active, onOpenConsult }: SiteHeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { home, href, lang, t, toggleLang } = useLang();

  return (
    <>
      <AnnouncementBar />
      <header className="sticky top-4 z-40 mt-4 px-4 sm:px-6">
        <div className="relative max-w-6xl mx-auto nash-pill-nav rounded-full px-4 sm:px-6 py-2.5 flex items-center justify-between gap-3">
          {/* Fills as the page scrolls (globals.css). */}
          <span aria-hidden="true" className="nav-progress" />
          <Link href={home} className="flex items-center gap-2.5 shrink-0">
            <Logo className="size-8" />
            <span className="font-semibold tracking-tight text-base">
              {lang === "ar" ? (
                <>
                  برايم <span className="text-primary">ليكس</span>
                </>
              ) : (
                <>
                  Prime<span className="text-primary">Lex</span>
                </>
              )}
            </span>
          </Link>

          <nav
            aria-label={
              lang === "ar" ? "القائمة الرئيسية" : "Primary navigation"
            }
            className="hidden lg:flex items-center gap-6 text-sm font-medium text-muted-foreground"
          >
            {t.nav.map((item) => (
              <Link
                key={item.label}
                href={
                  item.href.startsWith("#") ? home + item.href : href(item.href)
                }
                aria-current={item.href === active ? "true" : undefined}
                className="relative py-1 transition-colors hover:text-foreground aria-[current]:font-semibold aria-[current]:text-foreground aria-[current]:after:absolute aria-[current]:after:inset-x-0 aria-[current]:after:-bottom-0.5 aria-[current]:after:h-0.5 aria-[current]:after:rounded-full aria-[current]:after:bg-primary"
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
              aria-label={lang === "ar" ? "القائمة" : "Menu"}
              aria-expanded={mobileOpen}
              className="lg:hidden p-2 rounded-full border border-border"
            >
              <span
                aria-hidden="true"
                className="grid *:[grid-area:1/1] *:size-4 *:transition *:duration-300"
              >
                <Menu className={mobileOpen ? "rotate-90 opacity-0" : ""} />
                <X className={mobileOpen ? "" : "-rotate-90 opacity-0"} />
              </span>
            </button>
          </div>
        </div>

        <div
          inert={!mobileOpen}
          className={`lg:hidden absolute inset-x-4 top-full mt-2 nash-card bg-card! rounded-2xl p-4 space-y-2 origin-top shadow-[0_24px_48px_-24px_rgb(0_0_0/45%)] transition-[opacity,translate,scale,visibility] duration-300 ease-out motion-reduce:transition-none sm:inset-x-6 ${
            mobileOpen ? "" : "invisible -translate-y-2 scale-[.98] opacity-0"
          }`}
        >
          {t.nav.map((item) => (
            <Link
              key={item.label}
              href={
                item.href.startsWith("#") ? home + item.href : href(item.href)
              }
              onClick={() => setMobileOpen(false)}
              aria-current={item.href === active ? "true" : undefined}
              className="block px-3 py-2 rounded-lg text-sm hover:bg-white/5 aria-[current]:bg-primary/10 aria-[current]:font-semibold aria-[current]:text-primary"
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
      </header>
    </>
  );
}
