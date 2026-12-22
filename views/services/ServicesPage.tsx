"use client";

import { useCatalog } from "@/components/CatalogProvider";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { CONTACT_PATH } from "@/lib/routes";
import { saveRequest } from "@/lib/consultation";
import FeaturedIP from "@/views/home/FeaturedIP";
import ServiceCards from "@/views/home/ServiceCards";

const options = [7, 7, 8, 9, 11, 10];

export default function ServicesPage() {
  const { href, t } = useLang();
  const { areas } = useCatalog();
  const market = areas?.find((area) => area.slug === "market-entry");
  const router = useRouter();
  const services = t.services;
  return (
    <div className="flex flex-1 flex-col">
      <Header active="#services" onOpenConsult={() => router.push(href(CONTACT_PATH))} />
      <main className="flex-1 bg-nash-hero px-4 py-16 sm:px-6">
        <div className="mx-auto max-w-6xl">
          <h1 className="text-4xl font-semibold sm:text-6xl">{services.title}</h1>
          <p className="mb-12 mt-6 max-w-3xl text-lg leading-relaxed text-muted-foreground">
            {services.intro}
          </p>
          <FeaturedIP />
          <div className="mt-5">
            <ServiceCards overview />
          </div>
          <h2 id="other" className="mb-8 mt-16 scroll-mt-28 text-3xl font-semibold">
            {services.other}
          </h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.extras.map(({ title, desc }, index) =>
              index === 2 && areas && !market ? null : (
                <Link
                  key={title}
                  href={href(index === 2 ? "/services/market-entry" : CONTACT_PATH)}
                  onClick={
                    index === 2
                      ? undefined
                      : () => saveRequest({ service: options[index], message: title })
                  }
                  className="rounded-3xl border border-border bg-card p-7 hover:border-primary"
                >
                  <h3 className="text-xl font-semibold">
                    {index === 2 ? market?.short_name || title : title}
                  </h3>
                  <p className="mt-3 leading-relaxed text-muted-foreground">
                    {index === 2 ? market?.summary || desc : desc}
                  </p>
                </Link>
              ),
            )}
          </div>
        </div>
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
