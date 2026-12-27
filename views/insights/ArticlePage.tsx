"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import Breadcrumb from "@/components/ui/Breadcrumb";
import Reveal from "@/components/ui/Reveal";
import { saveRequest } from "@/lib/consultation";
import type { Article, ArticleSummary } from "@/lib/insights";
import { CONTACT_PATH, INSIGHTS_PATH } from "@/lib/routes";
import ArticleCard, { Cover, Meta } from "./ArticleCard";
import InsightsShell from "./InsightsShell";
import { listUrl } from "./listUrl";

const sectionId = (index: number) => "section-" + (index + 1);

export default function ArticlePage({
  article,
  related,
}: {
  article: Article;
  related: ArticleSummary[];
}) {
  const { home, href, t } = useLang();
  const router = useRouter();
  const words = t.insights;
  const list = href(INSIGHTS_PATH);
  const category = article.category && {
    label: article.categoryName || words.categories[article.category],
    to: listUrl(list, { category: article.category }),
  };

  /** The contact page opens with the practice area chosen and the article named. */
  function consult() {
    saveRequest({ slug: article.category ?? undefined, message: article.title });
    router.push(href(CONTACT_PATH));
  }

  return (
    <InsightsShell onConsult={consult}>
      <article>
        <header className="max-w-4xl">
          <Breadcrumb
            parents={[
              { label: t.service.home, to: home },
              { label: words.title, to: list },
              ...(category ? [category] : []),
            ]}
          />
          <h1 className="mt-8 text-4xl font-semibold leading-[1.12] text-balance rtl:leading-snug sm:text-5xl lg:text-6xl lg:rtl:leading-snug">
            {article.title}
          </h1>
          <div className="mt-6 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="grid size-11 shrink-0 place-items-center rounded-full border border-border bg-card"
            >
              <Logo className="size-6" />
            </span>
            <Meta article={article} author />
          </div>
        </header>

        <div className="relative mt-10 aspect-[4/3] overflow-hidden rounded-3xl border border-border sm:aspect-[21/9] sm:rounded-[2rem]">
          <Cover
            article={article}
            preload
            sizes="(min-width: 1536px) 72vw, (min-width: 1152px) 1104px, 100vw"
          />
        </div>

        <div className="mt-12 grid items-start gap-12 sm:mt-16 lg:grid-cols-[minmax(0,1fr)_20rem] lg:gap-16">
          <div className="max-w-2xl text-[1.0625rem] leading-8 rtl:leading-9 sm:text-lg sm:leading-8">
            <div className="space-y-5 text-xl leading-relaxed rtl:leading-loose">
              {article.intro.map((text, i) => (
                <p key={i} className="whitespace-pre-line">
                  {text}
                </p>
              ))}
            </div>
            {article.sections.map(({ heading, blocks }, index) => (
              <section
                key={index}
                aria-labelledby={heading ? sectionId(index) : undefined}
                className="mt-12 space-y-5"
              >
                {heading && (
                  <h2
                    id={sectionId(index)}
                    className="scroll-mt-28 text-2xl font-semibold leading-snug text-balance sm:text-3xl sm:leading-snug"
                  >
                    {heading}
                  </h2>
                )}
                {/* In the team's order. Texts are plain text and may hold line breaks. */}
                {blocks.map((block, i) => {
                  if (block.type === "points")
                    return (
                      <ul key={i} className="space-y-3 text-foreground/85">
                        {block.items.map((item, j) => (
                          <li key={j} className="flex gap-3">
                            {/* As tall as one line of text, so the mark centers on the first. */}
                            <span className="flex h-[1lh] shrink-0 items-center">
                              <Logo className="size-5" />
                            </span>
                            <span className="whitespace-pre-line">{item}</span>
                          </li>
                        ))}
                      </ul>
                    );
                  if (block.type === "note")
                    return (
                      <aside
                        key={i}
                        className="rounded-2xl border border-primary/25 bg-primary/8 px-6 py-5"
                      >
                        <p className="text-sm font-semibold text-primary">{words.note}</p>
                        <p className="mt-1 whitespace-pre-line">{block.text}</p>
                      </aside>
                    );
                  return (
                    <p key={i} className="whitespace-pre-line text-foreground/85">
                      {block.text}
                    </p>
                  );
                })}
              </section>
            ))}
            <p className="mt-12 border-t border-border pt-6 text-sm leading-relaxed text-muted-foreground">
              {words.disclaimer}
            </p>
          </div>

          <aside className="grid gap-5 sm:grid-cols-2 lg:sticky lg:top-28 lg:grid-cols-1">
            {article.sections.some((section) => section.heading) && (
              <nav
                aria-labelledby="contents"
                className="rounded-3xl border border-border bg-card p-6"
              >
                <h2 id="contents" className="font-semibold">
                  {words.contents}
                </h2>
                <ol className="mt-4 space-y-3 text-sm leading-relaxed">
                  {article.sections.map(
                    ({ heading }, index) =>
                      heading && (
                        <li key={index} className="flex gap-3">
                          <span
                            aria-hidden="true"
                            className="font-medium tabular-nums text-primary"
                          >
                            {index + 1}
                          </span>
                          <a
                            href={"#" + sectionId(index)}
                            className="text-muted-foreground underline-offset-4 transition-colors hover:text-foreground hover:underline"
                          >
                            {heading}
                          </a>
                        </li>
                      ),
                  )}
                </ol>
              </nav>
            )}
            <div className="relative isolate flex flex-col items-start overflow-hidden rounded-3xl bg-secondary p-6 text-white">
              <Logo className="absolute -bottom-12 -end-12 -z-10 size-40 opacity-10" />
              <h2 className="text-xl font-semibold">{words.similar}</h2>
              <p className="mb-6 mt-2 text-sm leading-relaxed text-white/75">{words.similarText}</p>
              <button
                type="button"
                onClick={consult}
                className="mt-auto rounded-full bg-white px-5 py-2.5 text-sm font-semibold text-neutral-900 transition-transform active:scale-95"
              >
                {t.ctaHeader}
              </button>
            </div>
          </aside>
        </div>
      </article>

      {related.length > 0 && (
        <section
          aria-labelledby="related"
          className="mt-20 border-t border-border pt-14 sm:mt-24 sm:pt-16"
        >
          <Reveal>
            <h2 id="related" className="text-3xl font-semibold leading-tight">
              {words.related}
            </h2>
            <ul className="mt-8 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {related.map((item) => (
                <li key={item.slug}>
                  <ArticleCard article={item} />
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {/* Beside ThemeSwitcher, which sits at the right in both languages. */}
      <button
        type="button"
        onClick={consult}
        className="fixed bottom-5 left-4 right-36 z-40 h-10 rounded-full bg-primary text-sm font-semibold text-primary-foreground shadow-[0_10px_28px_-8px_var(--primary)] transition-transform active:scale-95 lg:hidden"
      >
        {t.ctaHeader}
      </button>
    </InsightsShell>
  );
}
