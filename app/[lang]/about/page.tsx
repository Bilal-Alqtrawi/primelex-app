import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/routes";
import { pageMetadata, StructuredData } from "@/lib/seo";
import AboutPage from "@/views/about/AboutPage";

export async function generateMetadata({ params }: PageProps<"/[lang]/about">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMetadata(lang, "about") : {};
}

export default async function Page({ params }: PageProps<"/[lang]/about">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <StructuredData lang={lang} page="about" />
      <AboutPage />
    </>
  );
}
