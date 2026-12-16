import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLang, isService, SERVICE_SLUGS } from "@/lib/routes";
import { pageMetadata, StructuredData } from "@/lib/seo";
import { SERVICES } from "@/lib/services";
import ServiceDetails from "@/views/services/ServiceDetails";

type Props = PageProps<"/[lang]/services/[slug]">;

// Every service is prerendered, so navigation waits for the page instead of showing a placeholder.
export const instant = false;

export function generateStaticParams() {
  return SERVICE_SLUGS.map(slug => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  return isLang(lang) && isService(slug) ? pageMetadata(lang, slug) : {};
}

export default async function Page({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang) || !isService(slug)) notFound();
  return (
    <>
      <StructuredData lang={lang} page={slug} />
      <ServiceDetails slug={slug} data={SERVICES[slug][lang]} />
    </>
  );
}
