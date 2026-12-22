"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import FeaturedIP from "@/views/home/FeaturedIP";
import ServiceCards from "@/views/home/ServiceCards";

export default function Services() {
  const { t, href } = useLang();

  return (
    <section
      id="services"
      className="relative scroll-mt-12 overflow-hidden py-20 sm:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div className="max-w-6xl mx-auto relative">
        <SectionHeading
          eyebrow={t.services.eyebrow}
          title={t.services.title}
          subtitle={t.services.subtitle}
        />

        <ServiceCards />

        <Reveal variant="scale" delay={100} className="mt-5">
          <FeaturedIP />
        </Reveal>

        <div className="mt-8 text-center">
          <Link
            className="group inline-flex items-center gap-2 font-semibold text-primary hover:underline"
            href={href("/services")}
          >
            {t.services.all}
            <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
          </Link>
        </div>
      </div>
    </section>
  );
}
