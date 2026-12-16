"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  FileCheck2,
  KeyRound,
  Landmark,
  Scale,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicePath } from "@/lib/routes";
import ServiceSlider from "@/views/home/ServiceSlider";

interface ServicesProps {
  onOpenConsult: () => void;
}

export default function Services({ onOpenConsult }: ServicesProps) {
  const { t } = useLang();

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

        <Reveal variant="scale" delay={100}>
          <RegistryCard onOpenConsult={onOpenConsult} />
        </Reveal>

        <Reveal delay={140} className="mt-12">
          <ServiceSlider />
        </Reveal>
      </div>
    </section>
  );
}

/** Same order as `t.services.featured.items`. */
const REGISTRY_ICONS: LucideIcon[] = [FileCheck2, ArrowRightLeft, KeyRound, Scale];

/** The special one: full width, sharing the slider's active-card look, with the photo in its own frame. */
function RegistryCard({ onOpenConsult }: ServicesProps) {
  const { href, t } = useLang();
  const featured = t.services.featured;

  return (
    <article className="group/registry relative overflow-hidden rounded-[2rem] border border-primary/60 bg-card p-3 shadow-[0_24px_48px_-30px_var(--primary)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_25%_0%,color-mix(in_srgb,var(--primary)_18%,transparent),transparent)] rtl:-scale-x-100"
      />

      <div className="relative grid gap-3 lg:grid-cols-[1.15fr_1fr]">
        <div className="flex flex-col p-4 sm:p-8">
          <div className="flex items-center gap-4">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Landmark aria-hidden="true" className="size-6" />
            </span>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
              {featured.badge}
            </span>
          </div>

          <h3 className="mt-6 text-3xl font-semibold sm:text-4xl">
            {featured.title}
          </h3>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            {featured.desc}
          </p>

          <ul className="mt-7 grid gap-3 text-sm font-medium sm:grid-cols-2">
            {featured.items.map((item, index) => {
              const Icon = REGISTRY_ICONS[index];
              return (
                <li
                  key={item}
                  className="flex items-center gap-3 rounded-2xl border border-border bg-background/60 p-3.5 leading-snug"
                >
                  <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                  {item}
                </li>
              );
            })}
          </ul>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link
              href={href(servicePath("real-estate-registry"))}
              className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
            >
              {featured.cta}
              <ArrowRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5" />
            </Link>
            <button
              type="button"
              onClick={onOpenConsult}
              className="rounded-full border border-border bg-card px-6 py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {featured.ask}
            </button>
          </div>
        </div>

        <div className="relative order-first aspect-16/10 overflow-hidden rounded-[1.4rem] lg:order-none lg:aspect-auto">
          <Image
            src="/registry-riyadh.webp"
            alt=""
            fill
            sizes="(min-width: 1024px) 560px, 100vw"
            className="object-cover object-[72%_65%] transition-transform duration-700 ease-out motion-safe:group-hover/registry:scale-[1.04]"
          />
          <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-transparent" />
          <p className="absolute bottom-5 start-6 text-2xl font-semibold text-white sm:text-3xl">
            {featured.count}
          </p>
        </div>
      </div>
    </article>
  );
}
