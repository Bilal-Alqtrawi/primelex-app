import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang } from "@/lib/routes";
import { pageMetadata, StructuredData } from "@/lib/seo";
import ContactPage from "@/views/contact/ContactPage";

export async function generateMetadata({
  params,
}: PageProps<"/[lang]/contact">): Promise<Metadata> {
  const { lang } = await params;
  return isLang(lang) ? pageMetadata(lang, "contact") : {};
}

export default async function Page({ params }: PageProps<"/[lang]/contact">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  return (
    <>
      <StructuredData lang={lang} page="contact" />
      <ContactPage />
    </>
  );
}
