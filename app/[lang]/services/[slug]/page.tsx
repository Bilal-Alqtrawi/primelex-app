import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { hasPage, isLang } from "@/lib/routes";
import { pageMetadata, StructuredData } from "@/lib/seo";
import { loadArea } from "@/lib/catalog";
import { SERVICES, withCatalog } from "@/lib/services";
import ServiceDetails from "@/views/services/ServiceDetails";

type Props = PageProps<"/[lang]/services/[slug]">;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return isLang(lang) && hasPage(slug) ? pageMetadata(lang, slug) : {};
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang) || !hasPage(slug)) notFound();
  const area = await loadArea(lang, slug);
  if (area === null) notFound();
  return (
    <>
      <StructuredData lang={lang} page={slug} />
      <ServiceDetails slug={slug} data={withCatalog(slug, SERVICES[slug][lang], lang, area)} />
    </>
  );
}
