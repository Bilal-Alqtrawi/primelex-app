import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { listArticles } from "@/lib/insights";
import { isLang, type Lang } from "@/lib/routes";
import { pageMetadata, StructuredData } from "@/lib/seo";
import InsightsPage, { Results, ResultsSkeleton } from "@/views/insights/InsightsPage";

type Props = PageProps<"/[lang]/insights">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMetadata(lang, "insights") : {};
}

export default async function Page({ params, searchParams }: Props) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <StructuredData lang={lang} page="insights" />
      <InsightsPage>
        <Suspense fallback={<ResultsSkeleton />}>
          <ArticleResults lang={lang} searchParams={searchParams} />
        </Suspense>
      </InsightsPage>
    </>
  );
}

const first = (value: string | string[] | undefined) =>
  (Array.isArray(value) ? value[0] : value) ?? "";

async function ArticleResults({
  lang,
  searchParams,
}: {
  lang: Lang;
  searchParams: Props["searchParams"];
}) {
  const params = await searchParams;
  const query = first(params.q);
  const category = first(params.category);
  const list = await listArticles(lang, { query, category, page: Number(first(params.page)) });
  return <Results list={list} query={query} category={category} />;
}
