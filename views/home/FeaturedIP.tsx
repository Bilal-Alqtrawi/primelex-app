"use client";

import { TOPICS } from "@/lib/consultation";
import Link from "next/link";
import { ArrowRight, BadgeCheck, ShieldCheck, Stamp, type LucideIcon } from "lucide-react";
import { Patent, Trademark } from "@/components/icons/LegalMarks";
import { useCatalog } from "@/components/CatalogProvider";
import { useLang } from "@/components/LanguageProvider";
import { servicePath } from "@/lib/routes";

/** Same order as the first four entries of `t.contact.services`, the IP services. */
const ICONS: LucideIcon[] = [Trademark, Stamp, Patent, ShieldCheck];

/**
 * Intellectual property, the firm's lead practice, in the featured style the registry used to
 * have (v2 copy: "a featured IP section in place of the registry section"): full width, outlined
 * and lit in the brand color, unlike the other service cards.
 */
export default function FeaturedIP() {
  const { href, t, lang } = useLang();
  const featured = t.services.featured;
  // How many IP services the dashboard has switched on; the copy's figure if it is unreachable.
  const { areas, topics } = useCatalog();
  const area = areas?.find((item) => item.slug === "intellectual-property");
  if (areas && !area) return null;
  const total = area?.services_count;
  const count =
    total !== undefined
      ? (total > 10 ? t.service.countMany : t.service.count).replace(
          "{n}",
          String(total).replace(/\d/g, (d) => (lang === "ar" ? "٠١٢٣٤٥٦٧٨٩"[+d] : d)),
        )
      : featured.count;
  const page = href(servicePath("intellectual-property"));

  return (
    <article
      data-spotlight
      className="relative overflow-hidden rounded-[2rem] border border-primary/60 bg-card p-6 sm:p-10 shadow-[0_24px_48px_-30px_var(--primary)]"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_25%_0%,color-mix(in_srgb,var(--primary)_18%,transparent),transparent)] rtl:-scale-x-100"
      />
      <Trademark
        aria-hidden="true"
        strokeWidth={0.6}
        className="pointer-events-none absolute -bottom-24 -end-20 size-80 text-primary opacity-[0.06]"
      />

      <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground shadow-[0_0_28px_-6px_var(--brand-glow)]">
              <Trademark aria-hidden="true" className="size-7" />
            </span>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
              {featured.badge}
            </span>
            <span className="text-sm font-medium text-muted-foreground">{count}</span>
          </div>

          <h3 className="mt-6 text-3xl font-semibold leading-tight text-balance sm:text-4xl">
            {featured.title}
          </h3>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{featured.desc}</p>

          {/* The experience behind the claim. */}
          <ul className="mt-5 flex flex-wrap gap-x-5 gap-y-2 text-sm font-medium">
            {featured.proof.map((item) => (
              <li key={item} className="inline-flex items-center gap-2">
                <BadgeCheck aria-hidden="true" className="size-4 shrink-0 text-primary" />
                {item}
              </li>
            ))}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={page + "#finder"}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
            >
              {featured.cta}
              <ArrowRight
                aria-hidden="true"
                className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
            <Link
              href={page + "#contact"}
              className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {featured.ask}
            </Link>
          </div>
        </div>

        <ul className="grid gap-3 text-sm font-medium sm:grid-cols-2">
          {t.contact.services.slice(0, ICONS.length).map((item, index) => {
            const topic = topics?.find((entry) => entry.slug === TOPICS[index]);
            if (topics && !topic) return null;
            const Icon = ICONS[index];
            return (
              <li
                key={topic?.name ?? item}
                className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-3.5 leading-snug transition-colors hover:border-primary/50"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                {topic?.name ?? item}
              </li>
            );
          })}
        </ul>
      </div>
    </article>
  );
}
