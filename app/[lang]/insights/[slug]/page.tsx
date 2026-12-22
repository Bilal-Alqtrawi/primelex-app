import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle, getArticleIndex, getRelated, PLACEHOLDER } from "@/lib/insights";
import { isLang } from "@/lib/routes";
import { articleMetadata, StructuredData } from "@/lib/seo";
import ArticlePage from "@/views/insights/ArticlePage";

type Props = PageProps<"/[lang]/insights/[slug]">;

// Articles published after the build are rendered in full on their first visit, and unknown slugs answer 404.
export const ensureStatic = "navigation";
export const instant = false;

export async function generateStaticParams() {
  const slugs = (await getArticleIndex()).map(({ slug }) => ({ slug }));
  // Cache Components needs at least one; the placeholder answers 404 (no such article).
  return slugs.length ? slugs : [{ slug: PLACEHOLDER }];
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  const article = isLang(lang) && (await getArticle(lang, slug));
  return article ? articleMetadata(lang, article) : {};
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();
  const article = await getArticle(lang, slug);
  if (!article) notFound();
  return (
    <>
      <StructuredData lang={lang} article={article} />
      <ArticlePage article={article} related={await getRelated(lang, article)} />
    </>
  );
}
