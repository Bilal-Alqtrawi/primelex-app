import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { loadLogos } from "@/lib/logos";
import { loadReviews } from "@/lib/reviews";
import { isLang } from "@/lib/routes";
import { pageMetadata, StructuredData } from "@/lib/seo";
import Home from "@/views/home/Home";

export async function generateMetadata({ params }: PageProps<"/[lang]">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMetadata(lang) : {};
}

export default async function Page({ params }: PageProps<"/[lang]">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const [logos, reviews] = await Promise.all([loadLogos(lang), loadReviews(lang)]);
  return (
    <>
      <StructuredData lang={lang} />
      <Home logos={logos} reviews={reviews} />
    </>
  );
}
