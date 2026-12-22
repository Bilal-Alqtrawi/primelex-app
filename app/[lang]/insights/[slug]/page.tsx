import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getArticle, getRelated } from "@/lib/insights";
import { isLang } from "@/lib/routes";
import { articleMetadata, StructuredData } from "@/lib/seo";
import ArticlePage from "@/views/insights/ArticlePage";

type Props = PageProps<"/[lang]/insights/[slug]">;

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
