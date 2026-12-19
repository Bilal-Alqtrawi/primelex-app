"use client";

import Link from "next/link";
import {
  ArrowRight,
  ArrowRightLeft,
  FileCheck2,
  KeyRound,
  Landmark,
  MessagesSquare,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { servicePath } from "@/lib/routes";
import ServiceCards from "@/views/home/ServiceCards";

interface RegistryCardProps {
  onOpenConsult: () => void;
}

interface ServicesProps extends RegistryCardProps {
  /** Receives the position of a service in `t.services.list`. */
  onAsk: (service: number) => void;
}

export default function Services({ onOpenConsult, onAsk }: ServicesProps) {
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

        <ServiceCards onAsk={onAsk} />

        <Reveal variant="scale" delay={100} className="mt-5">
          <RegistryCard onOpenConsult={onOpenConsult} />
        </Reveal>
      </div>
    </section>
  );
}

/** Same order as `t.services.featured.items`. */
const REGISTRY_ICONS: LucideIcon[] = [FileCheck2, ArrowRightLeft, KeyRound, MessagesSquare];

/** The special one: full width, last in the section, highlighted in the brand color. */
function RegistryCard({ onOpenConsult }: RegistryCardProps) {
  const { href, t } = useLang();
  const featured = t.services.featured;

  return (
    <article className="relative overflow-hidden rounded-[2rem] border border-primary/60 bg-card p-6 sm:p-10 shadow-[0_24px_48px_-30px_var(--primary)]">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_70%_90%_at_25%_0%,color-mix(in_srgb,var(--primary)_18%,transparent),transparent)] rtl:-scale-x-100"
      />

      <div className="relative grid gap-8 lg:grid-cols-2 lg:items-center lg:gap-14">
        <div>
          <div className="flex flex-wrap items-center gap-x-4 gap-y-3">
            <span className="grid size-14 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
              <Landmark aria-hidden="true" className="size-6" />
            </span>
            <span className="rounded-full border border-primary/40 bg-primary/10 px-3.5 py-1.5 text-xs font-semibold text-primary">
              {featured.badge}
            </span>
            <span className="text-sm font-medium text-muted-foreground">{featured.count}</span>
          </div>

          <h3 className="mt-6 text-3xl font-semibold sm:text-4xl">
            {featured.title}
          </h3>
          <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">
            {featured.desc}
          </p>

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

        <ul className="grid gap-3 text-sm font-medium sm:grid-cols-2">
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
      </div>
    </article>
  );
}
