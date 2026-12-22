import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/routes";
import { pageMetadata, StructuredData } from "@/lib/seo";
import ServicesPage from "@/views/services/ServicesPage";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/services">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMetadata(lang, "services") : {};
}

export default async function Page({ params }: PageProps<"/[lang]/services">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <StructuredData lang={lang} page="services" />
      <ServicesPage />
    </>
  );
}
