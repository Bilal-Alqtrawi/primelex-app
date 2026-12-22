"use client";

import { Suspense, type ReactNode } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight, SearchX } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import type { ArticleList } from "@/lib/insights";
import Logo from "@/components/Logo";
import { CONTACT_PATH, INSIGHTS_PATH } from "@/lib/routes";
import ArticleCard, { FeaturedArticle } from "./ArticleCard";
import Filters, { FiltersForm } from "./Filters";
import InsightsShell from "./InsightsShell";
import { LIST_ID, ListNavigation, useListNavigation } from "./ListNavigation";
import { listUrl } from "./listUrl";

const grid = "grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3";

/** /insights. `children` is the list, streamed in once the filters in the URL are known. */
export default function InsightsPage({ children }: { children: ReactNode }) {
  const { insights } = useLang().t;
  return (
    <InsightsShell>
      <ListNavigation>
        <header className="text-center">
          <h1 className="text-5xl font-semibold leading-tight rtl:leading-[1.4] sm:text-6xl">
            {insights.title}
          </h1>
          <p className="mx-auto mt-4 max-w-xl leading-relaxed text-balance text-muted-foreground sm:text-lg">
            {insights.subtitle}
          </p>
          <Suspense fallback={<FiltersForm />}>
            <Filters />
          </Suspense>
        </header>
        <div id={LIST_ID} className="mt-12 min-h-[60svh] scroll-mt-32 sm:mt-16">
          {children}
        </div>
      </ListNavigation>
    </InsightsShell>
  );
}

interface ResultsProps {
  list: ArticleList;
  query: string;
  category: string;
}

export function Results(props: ResultsProps) {
  const { target } = useListNavigation();
  const { query, category, list } = props;
  return (
    <div
      aria-busy={target !== null}
      className={`transition-opacity duration-200 ${target === null ? "" : "pointer-events-none opacity-40"}`}
    >
      {/* A new key replays the entrance for every new list. */}
      <div key={[category, query, list.page].join("|")} className="animate-panel">
        <ResultList {...props} />
      </div>
    </div>
  );
}

function ResultList({
  list: { featured, articles, page, pages, unavailable },
  query,
  category,
}: ResultsProps) {
  const { target, go } = useListNavigation();
  const { href, t } = useLang();
  const base = href(INSIGHTS_PATH);

  if (unavailable)
    return (
      <p role="status" className="py-12 text-center">
        {t.validation.articlesUnavailable}
      </p>
    );
  // No article published yet (nothing searched or filtered): say so, rather than "no match".
  if (!featured && !articles.length && !query && !category) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-dashed border-border px-6 py-20 text-center"
      >
        <Logo aria-hidden="true" className="mx-auto size-10 text-primary" />
        <p className="mt-4 text-lg font-medium">{t.insights.none}</p>
        <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-muted-foreground">
          {t.insights.noneText}
        </p>
        <Link
          href={href(CONTACT_PATH)}
          className="mt-5 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          {t.insights.ask}
        </Link>
      </div>
    );
  }

  if (!featured && !articles.length) {
    return (
      <div
        role="status"
        className="rounded-3xl border border-dashed border-border px-6 py-20 text-center"
      >
        <SearchX aria-hidden="true" strokeWidth={1.4} className="mx-auto size-10 text-primary" />
        <p className="mt-4 text-lg font-medium">{t.insights.empty}</p>
        <Link
          href={base}
          scroll={false}
          onNavigate={(event) => {
            event.preventDefault();
            go(base);
          }}
          className="mt-3 inline-block font-semibold text-primary underline-offset-4 hover:underline"
        >
          {t.insights.reset}
        </Link>
      </div>
    );
  }

  const pageUrl = (target: number) => listUrl(base, { q: query, category, page: target });
  const selected =
    target === null ? page : Number(new URLSearchParams(target.split("?")[1]).get("page") ?? 1);
  /** Glides back to the start of the list while the next page loads. */
  const linkTo = (number: number) => ({
    href: pageUrl(number),
    scroll: false,
    onNavigate: (event: { preventDefault: () => void }) => {
      event.preventDefault();
      if (number !== selected) go(pageUrl(number), { toTop: true });
    },
  });
  const step =
    "inline-flex h-11 items-center gap-1 rounded-full border border-border bg-card px-4 text-sm font-medium transition-colors hover:border-primary/50 hover:text-primary";

  return (
    <>
      {featured && (
        <div className="mb-14 border-b border-border pb-14 sm:mb-16 sm:pb-16">
          <FeaturedArticle article={featured} />
        </div>
      )}
      <h2 className="sr-only">{t.insights.results}</h2>
      <ul className={grid}>
        {articles.map((article) => (
          <li key={article.slug}>
            <ArticleCard article={article} />
          </li>
        ))}
      </ul>
      {pages > 1 && (
        <nav
          aria-label={t.insights.pages}
          className="mt-16 flex flex-wrap items-center justify-center gap-2"
        >
          {page > 1 && (
            <Link {...linkTo(page - 1)} rel="prev" className={step}>
              <ChevronLeft aria-hidden="true" className="size-4 rtl:rotate-180" />
              {t.insights.previous}
            </Link>
          )}
          {Array.from({ length: pages }, (_, i) => i + 1).map((number) => (
            <Link
              key={number}
              {...linkTo(number)}
              aria-current={number === selected ? "page" : undefined}
              className="grid size-11 place-items-center rounded-full border border-border bg-card text-sm font-medium transition-colors hover:border-primary/50 aria-[current]:border-foreground aria-[current]:bg-foreground aria-[current]:text-background"
            >
              {number}
            </Link>
          ))}
          {page < pages && (
            <Link {...linkTo(page + 1)} rel="next" className={step}>
              {t.insights.next}
              <ChevronRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </Link>
          )}
        </nav>
      )}
    </>
  );
}

export function ResultsSkeleton() {
  return (
    <div aria-hidden="true" className={`${grid} motion-safe:animate-pulse`}>
      {Array.from({ length: 6 }, (_, i) => (
        <div key={i}>
          <div className="aspect-[3/2] rounded-3xl bg-foreground/8" />
          <div className="mt-5 h-6 w-28 rounded-full bg-foreground/8" />
          <div className="mt-4 h-5 w-5/6 rounded-full bg-foreground/8" />
          <div className="mt-3 h-4 w-1/2 rounded-full bg-foreground/8" />
        </div>
      ))}
    </div>
  );
}
