"use client";

import Image from "next/image";
import Link from "next/link";
import { BadgeCheck, Globe, Stamp, Briefcase, HardHat, House, type LucideIcon } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import type { ArticleSummary } from "@/lib/insights";
import { articlePath, type ServiceSlug } from "@/lib/routes";

const ICONS: Record<ServiceSlug, LucideIcon> = {
  "intellectual-property": BadgeCheck,
  projects: Briefcase,
  litigation: Stamp,
  "construction-law": HardHat,
  "real-estate-registry": House,
  "market-entry": Globe,
};

const tag =
  "w-fit rounded-full border border-primary/35 bg-primary/10 px-3 py-1 text-xs font-semibold text-primary";

/** The article's photo, or a drawn cover with its category's icon. Fills its parent. */
export function Cover({
  article,
  sizes,
  preload,
}: {
  article: ArticleSummary;
  sizes: string;
  preload?: boolean;
}) {
  if (article.image) {
    return (
      <Image
        src={article.image}
        alt={article.imageAlt}
        fill
        preload={preload}
        sizes={sizes}
        className="object-cover transition-transform duration-700 ease-out motion-safe:group-hover:scale-[1.03]"
      />
    );
  }
  const Icon = article.category ? ICONS[article.category] : BadgeCheck;
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 grid place-items-center overflow-hidden bg-secondary text-white"
    >
      <div className="absolute inset-0 bg-radial-[at_20%_15%] from-primary/35 to-transparent to-60%" />
      <Logo className="absolute -bottom-[35%] -end-[12%] h-[120%] w-auto opacity-10 transition-transform duration-1000 ease-out motion-safe:group-hover:rotate-45" />
      <span className="relative grid size-20 place-items-center rounded-full border border-white/20 bg-white/10">
        <Icon strokeWidth={1.4} className="size-9" />
      </span>
    </div>
  );
}

export function Meta({ article, author }: { article: ArticleSummary; author?: boolean }) {
  const { insights } = useLang().t;
  return (
    <p className="flex flex-wrap items-center gap-x-2 text-sm text-muted-foreground">
      {author && (
        <>
          {article.author || insights.author}
          <span aria-hidden="true">·</span>
        </>
      )}
      <time dateTime={article.publishedAt}>{article.date}</time>
      <span aria-hidden="true">·</span>
      {insights.minutes.replace("{n}", String(article.minutes))}
    </p>
  );
}

/** The whole card is clickable through the title's link. */
const link =
  "after:absolute after:inset-0 after:rounded-3xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-offset-4 focus-visible:after:outline-primary";

export default function ArticleCard({ article }: { article: ArticleSummary }) {
  const { href, t } = useLang();
  return (
    <article className="group relative flex h-full flex-col">
      <div
        data-spotlight
        className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-border"
      >
        <Cover
          article={article}
          sizes="(min-width: 1536px) 24vw, (min-width: 1152px) 360px, (min-width: 640px) 50vw, 100vw"
        />
      </div>
      {(article.category || article.categoryName) && (
        <p className={`${tag} mt-5`}>
          {article.categoryName || (article.category && t.insights.categories[article.category])}
        </p>
      )}
      <h3 className="mb-3 mt-3 text-xl font-semibold leading-snug text-balance transition-colors group-hover:text-primary rtl:leading-relaxed">
        <Link href={href(articlePath(article.slug))} className={link}>
          {article.title}
        </Link>
      </h3>
      <div className="mt-auto">
        <Meta article={article} />
      </div>
    </article>
  );
}

export function FeaturedArticle({ article }: { article: ArticleSummary }) {
  const { href, t } = useLang();
  return (
    <article className="group relative grid items-center gap-6 sm:gap-8 lg:grid-cols-[1.25fr_1fr] lg:gap-12">
      <div
        data-spotlight
        className="relative aspect-[3/2] overflow-hidden rounded-3xl border border-border"
      >
        <Cover
          article={article}
          preload
          sizes="(min-width: 1536px) 41vw, (min-width: 1152px) 620px, 100vw"
        />
      </div>
      <div>
        <p className={tag}>{t.insights.featured}</p>
        <h2 className="mt-4 text-3xl font-semibold leading-tight text-balance transition-colors group-hover:text-primary rtl:leading-snug sm:text-4xl">
          <Link href={href(articlePath(article.slug))} className={link}>
            {article.title}
          </Link>
        </h2>
        <p className="mb-6 mt-4 leading-relaxed text-muted-foreground sm:text-lg sm:leading-relaxed">
          {article.excerpt}
        </p>
        <Meta article={article} author />
      </div>
    </article>
  );
}
