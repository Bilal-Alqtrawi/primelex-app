"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Clock, HardHat, Landmark, Stamp } from "lucide-react";
import { useCatalog } from "@/components/CatalogProvider";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import { MAIN_SERVICES, servicePath } from "@/lib/routes";

/** Same order as `t.services.list`; the first entry, intellectual property, has FeaturedIP instead. */
const ICONS = [null, Briefcase, HardHat, Stamp, Landmark];

const card =
  "nash-surface-hover group relative flex h-full flex-col rounded-3xl border bg-card p-6 sm:p-7";
/** Stretches the link over the whole card, so a click anywhere on it counts. */
const cover =
  "mt-auto inline-flex w-fit items-center gap-3 rounded-full text-sm font-semibold transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:text-primary";

/** The services after intellectual property, named and described as in the dashboard (lib/catalog.ts). The registry closes as a coming-soon card without a link. */
export default function ServiceCards({ overview = false }: { overview?: boolean }) {
  const { href, t } = useLang();
  const { areas } = useCatalog();
  const { list, more, soon } = t.services;

  const ordered = areas
    ? [
        ...areas
          .map((area) => MAIN_SERVICES.findIndex((slug) => slug === area.slug))
          .filter((i) => i >= 0),
        MAIN_SERVICES.length,
      ]
    : list.map((_, i) => i);
  return (
    <ul className="grid gap-5 sm:grid-cols-2">
      {ordered.map((index) => {
        const service = list[index];
        const Icon = ICONS[index];
        if (!Icon) return null;
        const slug = MAIN_SERVICES[index];
        // Name and summary from the dashboard; a service it switched off is left out.
        const area = slug && areas?.find((item) => item.slug === slug);

        const title = (area && area.short_name) || service.title;
        const desc = (area && area.summary) || service.desc;
        return (
          <li id={!slug ? "registry" : undefined} key={service.title} className="scroll-mt-28">
            <Reveal delay={(index - 1) * 70} className="h-full">
              <article
                data-spotlight
                className={`${card} ${slug ? "border-border" : "border-dashed border-primary/40 bg-transparent"}`}
              >
                <span className="grid size-13 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold leading-snug text-balance">
                  {!slug && overview ? t.services.registry : title}
                </h3>
                <p className="mt-3 mb-7 text-sm leading-relaxed text-muted-foreground">
                  {!slug && overview ? t.services.registryText : desc}
                </p>
                {slug ? (
                  <Link href={href(servicePath(slug))} className={cover}>
                    <span className="grid size-9 place-items-center rounded-full border border-border transition duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
                      <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
                    </span>
                    {more}
                    <span className="sr-only">: {title}</span>
                  </Link>
                ) : (
                  <span className="mt-auto inline-flex w-fit items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-sm font-semibold text-primary">
                    <Clock aria-hidden="true" className="size-4" />
                    {soon}
                  </span>
                )}
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
