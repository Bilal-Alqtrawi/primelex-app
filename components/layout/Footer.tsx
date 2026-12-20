"use client";

import type { ReactNode } from "react";
import Link from "next/link";
import Logo from "@/components/Logo";
import Reveal from "@/components/ui/Reveal";
import { useLang } from "@/components/LanguageProvider";
import {
  CONTACT_PATH,
  INSIGHTS_PATH,
  PILLAR_SERVICES,
  servicePath,
} from "@/lib/routes";

const SOCIAL = [
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/primelex-saudi-advisory/",
    path: "M0 1.146C0 .513.526 0 1.175 0h13.65C15.474 0 16 .513 16 1.146v13.708c0 .633-.526 1.146-1.175 1.146H1.175C.526 16 0 15.487 0 14.854zm4.943 12.248V6.169H2.542v7.225zm-1.2-8.212c.837 0 1.358-.554 1.358-1.248-.015-.709-.52-1.248-1.342-1.248S2.4 3.226 2.4 3.934c0 .694.521 1.248 1.327 1.248zm4.908 8.212V9.359c0-.216.016-.432.08-.586.173-.431.568-.878 1.232-.878.869 0 1.216.662 1.216 1.634v3.865h2.401V9.25c0-2.22-1.184-3.252-2.764-3.252-1.274 0-1.845.7-2.165 1.193v.025h-.016l.016-.025V6.169h-2.4c.03.678 0 7.225 0 7.225z",
  },
  {
    label: "X",
    href: "https://x.com/primelex63746",
    path: "M12.6.75h2.454l-5.36 6.142L16 15.25h-4.937l-3.867-5.07-4.425 5.07H.316l5.733-6.57L0 .75h5.063l3.495 4.633L12.601.75Zm-.86 13.028h1.36L4.323 2.145H2.865z",
  },
];

function FooterColumn({
  registry,
  delay,
  children,
}: {
  registry?: boolean;
  delay: number;
  children: ReactNode;
}) {
  return registry ? (
    <div>{children}</div>
  ) : (
    <Reveal delay={delay}>{children}</Reveal>
  );
}

interface SiteFooterProps {
  registry?: boolean;
}

export default function Footer({ registry }: SiteFooterProps) {
  const { home, href, t, lang } = useLang();
  /** The services as listed on the live site, then the practice areas. Each has its own detail page. */
  const links = [
    ...t.footer.services.map((label) => ({ label, to: home + "#services" })),
    {
      label: t.service.registry,
      to: href(servicePath("real-estate-registry")),
    },
    {
      label: t.practice.pillars.construction.title,
      to: href(servicePath(PILLAR_SERVICES.construction)),
    },
    {
      label: t.practice.pillars.entry.title,
      to: href(servicePath(PILLAR_SERVICES.entry)),
    },
  ];
  const brand = (
    <div className={`flex items-center gap-2.5 ${registry ? "mb-4" : "mb-10"}`}>
      <Logo className="size-8" />
      <span className="font-semibold tracking-tight text-lg">
        {lang === "ar" ? (
          <>
            برايم {" "}
            <span className="text-primary">ليكس</span>
          </>
        ) : (
          <>
            Prime<span className="text-primary">Lex</span>
          </>
        )}
      </span>
    </div>
  );

  return (
    <div id="footer" className="relative">
      <footer
        className={
          registry
            ? "text-foreground pb-40 sm:pb-24"
            : "nash-footer-bg pt-14 pb-40 sm:pb-10 px-4 sm:px-6"
        }
      >
        <div className={`max-w-6xl mx-auto ${registry ? "px-4 sm:px-6" : ""}`}>
          {!registry && <Reveal>{brand}</Reveal>}
          <div
            className={
              registry
                ? "grid gap-8 sm:grid-cols-2 lg:grid-cols-[1.2fr_1fr_.7fr_1fr] text-sm leading-relaxed [&_ul]:text-sm [&_.font-mono]:text-primary [&_.font-mono]:font-semibold"
                : "grid grid-cols-2 md:grid-cols-4 gap-8 pb-10 border-b border-border text-sm"
            }
          >
            <FooterColumn registry={registry} delay={40}>
              {registry && <Link href={home}>{brand}</Link>}
              <p
                className={`leading-relaxed text-muted-foreground max-w-xs ${registry ? "text-sm" : "text-xs"}`}
              >
                {t.footer.about}
              </p>
              <p className="mt-4 w-fit rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground">
                {t.footer.badge}
              </p>
              <ul className="mt-4 flex gap-2">
                {SOCIAL.map(({ label, href: url, path }) => (
                  <li key={label}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="grid size-10 place-items-center rounded-full border border-border text-muted-foreground transition-colors hover:border-primary hover:text-primary"
                    >
                      <svg
                        viewBox="0 0 16 16"
                        className="size-4 fill-current"
                        aria-hidden="true"
                      >
                        <path d={path} />
                      </svg>
                    </a>
                  </li>
                ))}
              </ul>
            </FooterColumn>

            <FooterColumn registry={registry} delay={90}>
              <div>
                <p className="font-mono text-xs uppercase tracking-wider mb-3 text-foreground/80">
                  {t.footer.colPractice}
                </p>
                <ul className="space-y-2.5 text-xs text-muted-foreground">
                  {links.map(({ label, to }) => (
                    <li key={label}>
                      <Link
                        href={to}
                        className="hover:text-foreground transition-colors"
                      >
                        {label}
                      </Link>
                    </li>
                  ))}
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
                      href={href(t.nav[0].href)}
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
                  <li>
                    <Link
                      href={href(INSIGHTS_PATH)}
                      className="hover:text-foreground transition-colors"
                    >
                      {t.insights.title}
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={href(CONTACT_PATH)}
                      className="hover:text-foreground transition-colors"
                    >
                      {t.footer.contactUs}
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
                  <li>
                    <a
                      href="tel:+966530028660"
                      className="hover:text-primary"
                      dir="ltr"
                    >
                      +966 53 002 8660
                    </a>
                  </li>
                  {registry ? (
                    <li className="wrap-anywhere">
                      <a
                        href="mailto:advisory@primelexlawyers.com"
                        className="hover:text-primary"
                        dir="ltr"
                      >
                        advisory@primelexlawyers.com
                      </a>
                    </li>
                  ) : (
                    <li className="wrap-anywhere">
                      <a href="mailto:info@primelexlawyers.com" dir="ltr">
                        info@primelexlawyers.com
                      </a>
                    </li>
                  )}
                  <li>{t.footer.hours}</li>
                </ul>
              </div>
            </FooterColumn>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-x-10 gap-y-3 text-xs text-muted-foreground">
            <p className="shrink-0">{t.footer.rights}</p>
            <p className="max-w-2xl leading-relaxed text-center sm:text-end">
              {t.footer.disclaimer}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
