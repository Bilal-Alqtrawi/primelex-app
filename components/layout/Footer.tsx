"use client";

import Link from "next/link";
import Logo from "@/components/Logo";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";

interface SiteFooterProps {
  onOpenConsult: () => void;
}

export default function Footer({ onOpenConsult }: SiteFooterProps) {
  const { t } = useLang();

  return (
    <div id="footer" className="relative">
      {/* 1. Pre-Footer Atmospheric CTA Band (Nash.ai style) */}
      <section className="relative overflow-hidden py-20 sm:py-24 px-4 sm:px-6">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-transparent via-primary/[0.05] to-primary/[0.08]"
        />
        <div className="max-w-5xl mx-auto relative">
          <Reveal variant="scale">
            <div className="nash-cta-mesh rounded-[28px] px-6 py-16 sm:py-20 text-center relative overflow-hidden">
              <Logo className="pointer-events-none absolute -right-12 -bottom-12 size-64 opacity-[0.06] animate-logo-aura" />

              <p className="nash-eyebrow mb-4">{t.footer.eyebrow}</p>
              <h2 className="text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-tight max-w-2xl mx-auto leading-[1.12]">
                {t.footer.ctaTitle}
              </h2>

              <div className="mt-8 flex justify-center">
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="nash-orbit-btn inline-flex active:scale-95"
                >
                  <span className="nash-orbit-btn-inner px-7 py-3 text-sm font-semibold">
                    {t.footer.ctaBtn}
                  </span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 2. Contrasting Footer Band (Matches image_abad25.jpg) */}
      <footer className="nash-footer-bg pt-14 pb-10 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto">
          <Reveal>
            <div className="mb-10 flex items-center gap-2.5">
              <Logo className="size-8" />
              <span className="font-semibold tracking-tight text-lg">
                Prime<span className="text-primary">Lex</span>
              </span>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-border text-sm">
            <Reveal delay={40}>
              <p className="text-xs leading-relaxed text-muted-foreground max-w-xs">
                {t.footer.about}
              </p>
            </Reveal>

            <Reveal delay={90}>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider mb-3 text-foreground/80">
                  {t.footer.colPractice}
                </p>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li>
                    <Link
                      href="#practice-os"
                      className="hover:text-foreground transition-colors"
                    >
                      {t.practice.pillars.ip.tab}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#practice-os"
                      className="hover:text-foreground transition-colors"
                    >
                      {t.practice.pillars.construction.tab}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#practice-os"
                      className="hover:text-foreground transition-colors"
                    >
                      {t.practice.pillars.entry.tab}
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider mb-3 text-foreground/80">
                  {t.footer.colFirm}
                </p>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li>
                    <Link
                      href="#practice-os"
                      className="hover:text-foreground transition-colors"
                    >
                      {t.nav[0].label}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#practice-os"
                      className="hover:text-foreground transition-colors"
                    >
                      {t.nav[1].label}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="#why-primelex"
                      className="hover:text-foreground transition-colors"
                    >
                      {t.nav[3].label}
                    </Link>
                  </li>
                </ul>
              </div>
            </Reveal>

            <Reveal delay={190}>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider mb-3 text-foreground/80">
                  {t.footer.colContact}
                </p>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li>{t.footer.address}</li>
                  <li>advisory@primelexlawyers.com</li>
                  <li>{t.footer.hours}</li>
                </ul>
              </div>
            </Reveal>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>{t.footer.rights}</p>
            <p className="font-mono">{t.footer.address}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
