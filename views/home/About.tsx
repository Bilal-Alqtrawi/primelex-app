"use client";

import Link from "next/link";
import { ArrowRight, BadgeCheck, BriefcaseBusiness, Landmark, type LucideIcon } from "lucide-react";
import { Registered } from "@/components/icons/LegalMarks";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import { ABOUT_PATH } from "@/lib/routes";

/** Same order as `t.aboutPage.licences.list`. */
const LICENCE_ICONS: LucideIcon[] = [Landmark, Registered, BriefcaseBusiness];

export default function About() {
  const { href, t } = useLang();
  const { eyebrow, title, lead, more } = t.about;

  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-12 border-b border-border bg-card px-4 py-16 sm:px-6 sm:py-20"
    >
      <div className="mx-auto max-w-6xl">
        <div className="grid items-center gap-10 lg:grid-cols-[1.25fr_1fr] lg:gap-16">
          <Reveal className="flex flex-col items-start">
            <p className="nash-eyebrow">{eyebrow}</p>
            <h2
              id="about-heading"
              className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-balance rtl:leading-snug sm:text-4xl"
            >
              {title}
            </h2>
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">{lead}</p>
            <Link
              href={href(ABOUT_PATH)}
              className="group mt-6 inline-flex items-center gap-2 border-b-2 border-primary pb-1 text-sm font-semibold transition-colors hover:text-primary"
            >
              {more}
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-primary transition-transform group-hover:translate-x-0.5 rtl:rotate-180 rtl:group-hover:-translate-x-0.5"
              />
            </Link>
          </Reveal>

          {/* The licences behind the lead paragraph, rather than the figures the hero already shows. */}
          <Reveal delay={100}>
            <ul className="grid gap-3">
              {t.aboutPage.licences.list.map(({ credential, authority }, i) => {
                const Icon = LICENCE_ICONS[i];
                return (
                  <li
                    key={credential}
                    data-spotlight
                    className="group relative flex items-center gap-4 rounded-2xl border border-border bg-background p-5 transition-colors duration-300 hover:border-primary/50"
                  >
                    <span className="grid size-12 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary transition-colors group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold leading-snug">{credential}</span>
                      {authority && (
                        <span className="mt-0.5 block text-sm text-muted-foreground">
                          {authority}
                        </span>
                      )}
                    </span>
                    <BadgeCheck
                      aria-hidden="true"
                      className="ms-auto size-5 shrink-0 text-primary"
                    />
                  </li>
                );
              })}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
