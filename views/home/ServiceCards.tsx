"use client";

import Link from "next/link";
import {
  ArrowRight,
  ClipboardCheck,
  Copyright,
  FileBadge,
  Handshake,
  Languages,
  Radar,
  ShieldAlert,
  type LucideIcon,
} from "lucide-react";
import { Registered, Trademark } from "@/components/icons/LegalMarks";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import { servicePath, type ServiceSlug } from "@/lib/routes";

/** Same order as `t.services.list`. */
export const ICONS: LucideIcon[] = [
  Trademark,
  Copyright,
  FileBadge,
  Registered,
  Handshake,
  ShieldAlert,
  Radar,
  ClipboardCheck,
  Languages,
];

/** Detail page of each service in `t.services.list`: the first eight are intellectual property.
 *  Legal translation has none, so its card opens the contact page instead. */
const PAGES: (ServiceSlug | undefined)[] = [
  ...Array<ServiceSlug>(8).fill("intellectual-property"),
  undefined,
];

interface ServiceCardsProps {
  /** Receives the position of a service in `t.services.list`. */
  onAsk: (service: number) => void;
}

const card = "nash-surface-hover group relative flex h-full flex-col rounded-3xl border border-border bg-card p-6 sm:p-7";
/** Stretches the link or button over the whole card, so a click anywhere on it counts. */
const cover = "mt-auto inline-flex w-fit items-center gap-3 rounded-full text-sm font-semibold transition-colors after:absolute after:inset-0 after:rounded-3xl group-hover:text-primary";

/** Grid of services. Each card leads to its service's detail page. */
export default function ServiceCards({ onAsk }: ServiceCardsProps) {
  const { href, t } = useLang();
  const { list, more, ask } = t.services;

  return (
    <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {list.map((service, index) => {
        const Icon = ICONS[index];
        const slug = PAGES[index];
        const label = (
          <>
            <span className="grid size-9 place-items-center rounded-full border border-border transition duration-300 group-hover:border-primary group-hover:bg-primary group-hover:text-primary-foreground">
              <ArrowRight aria-hidden="true" className="size-4 rtl:rotate-180" />
            </span>
            {slug ? more : ask}
            <span className="sr-only">: {service.title}</span>
          </>
        );
        return (
          // Nine cards leave one alone in a two-column row, so it takes the full row there.
          <li key={service.title} className="sm:max-lg:last:col-span-2">
            <Reveal delay={(index % 3) * 70} className="h-full">
              <article data-spotlight className={card}>
                <span className="grid size-13 place-items-center rounded-2xl border border-primary/25 bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                  <Icon aria-hidden="true" className="size-6" />
                </span>
                <h3 className="mt-6 text-xl font-semibold leading-snug text-balance">{service.title}</h3>
                <p className="mt-3 mb-7 text-sm leading-relaxed text-muted-foreground">{service.desc}</p>
                {slug ? (
                  <Link href={href(servicePath(slug))} className={cover}>{label}</Link>
                ) : (
                  <button type="button" onClick={() => onAsk(index)} className={cover}>{label}</button>
                )}
              </article>
            </Reveal>
          </li>
        );
      })}
    </ul>
  );
}
