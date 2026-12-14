"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";

function FooterColumn({ registry, delay, children }: {
  registry?: boolean;
  delay: number;
  children: ReactNode;
}) {
  return registry ? <div>{children}</div> : <Reveal delay={delay}>{children}</Reveal>;
}

interface SiteFooterProps {
  registry?: boolean;
}

export default function Footer({ registry }: SiteFooterProps) {
  const { home, t } = useLang();
  const brand = (
    <div className={`flex items-center gap-2.5 ${registry ? "mb-4" : "mb-10"}`}>
      <Logo className="size-8" />
      <span className="font-semibold tracking-tight text-lg">
        Prime<span className="text-primary">Lex</span>
      </span>
    </div>
  );

  return (
    <div id="footer" className="relative">
      <footer className={registry ? "text-foreground pb-24" : "nash-footer-bg pt-14 pb-10 px-4 sm:px-6"}>
        <div className={`max-w-6xl mx-auto ${registry ? "px-4 sm:px-6" : ""}`}>
          {!registry && <Reveal>{brand}</Reveal>}
          <div className={registry
            ? "grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_.7fr_1fr] text-sm leading-relaxed [&_ul]:text-sm [&_.font-mono]:text-primary [&_.font-mono]:font-semibold"
            : "grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-border text-sm"
          }>
            <FooterColumn registry={registry} delay={40}>
              {registry && <Link href={home}>{brand}</Link>}
              <p className={`leading-relaxed text-muted-foreground max-w-xs ${registry ? "text-sm" : "text-xs"}`}>
                {t.footer.about}
              </p>
            </FooterColumn>

            <FooterColumn registry={registry} delay={90}>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider mb-3 text-foreground/80">
                  {t.footer.colPractice}
                </p>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li>
                    <Link
                      href={home + "#practice-os"}
                      className="hover:text-foreground transition-colors"
                    >
                      {t.practice.pillars.ip.tab}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={home + "#practice-os"}
                      className="hover:text-foreground transition-colors"
                    >
                      {t.practice.pillars.construction.tab}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={home + "#practice-os"}
                      className="hover:text-foreground transition-colors"
                    >
                      {t.practice.pillars.entry.tab}
                    </Link>
                  </li>
                  <li>
                    <Link href={(home === "/" ? "" : home) + "/services/real-estate-registry"} className="hover:text-foreground">
                      {t.registry.title}
                    </Link>
                  </li>
                </ul>
              </div>
            </FooterColumn>

            <FooterColumn registry={registry} delay={140}>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider mb-3 text-foreground/80">
                  {t.footer.colFirm}
                </p>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li>
                    <Link
                      href={home + "#practice-os"}
                      className="hover:text-foreground transition-colors"
                    >
                      {t.nav[0].label}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={home + "#why-primelex"}
                      className="hover:text-foreground transition-colors"
                    >
                      {t.nav[2].label}
                    </Link>
                  </li>
                </ul>
              </div>
            </FooterColumn>

            <FooterColumn registry={registry} delay={190}>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider mb-3 text-foreground/80">
                  {t.footer.colContact}
                </p>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  <li>{t.footer.address}</li>
                  {registry ? <li className="wrap-anywhere">
                    <a href="mailto:advisory@primelexlawyers.com" className="hover:text-primary" dir="ltr">
                      advisory@primelexlawyers.com
                    </a>
                  </li> : <li className="wrap-anywhere"><a href="mailto:info@primelexlawyers.com" dir="ltr">info@primelexlawyers.com</a></li>}
                  <li>{t.footer.hours}</li>
                </ul>
              </div>
            </FooterColumn>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-muted-foreground">
            <p>{t.footer.rights}</p>
            {!registry && <p className="font-mono">{t.footer.address}</p>}
          </div>
        </div>
      </footer>
    </div>
  );
}
