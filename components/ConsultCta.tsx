"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import Reveal from "@/components/ui/Reveal";
import { CONTACT_PATH } from "@/lib/routes";

/** Closing call to action above the footer. Leads to the contact page. */
export default function ConsultCta({ home = false }: { home?: boolean }) {
  const { href, t } = useLang();

  return (
    <section className="relative px-4 py-20 sm:px-6 sm:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-linear-to-b from-transparent to-primary/8"
      />
      <Reveal variant="scale" className="relative mx-auto max-w-6xl">
        <div className="nash-cta-mesh relative overflow-hidden rounded-[2rem] px-6 py-16 text-center sm:py-24">
          <Logo className="pointer-events-none absolute -bottom-12 -end-12 size-64 opacity-10 animate-logo-aura" />
          <p className="nash-eyebrow">{t.footer.eyebrow}</p>
          <h2 className="mx-auto mt-5 max-w-3xl text-3xl font-semibold leading-tight text-balance rtl:leading-snug sm:text-4xl lg:text-5xl">
            {home ? t.about.cta : t.footer.ctaTitle}
          </h2>
          <Link
            href={href(CONTACT_PATH)}
            className="nash-orbit-btn mt-9 inline-flex active:scale-95"
          >
            <span className="nash-orbit-btn-inner px-8 py-3.5 text-sm font-semibold sm:text-base">
              {t.footer.ctaBtn}
            </span>
          </Link>
        </div>
      </Reveal>
    </section>
  );
}
