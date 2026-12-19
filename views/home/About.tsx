"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import { ABOUT_PATH } from "@/lib/routes";

export default function About() {
  const { href, t } = useLang();
  const { eyebrow, title, lead, body, more, stats } = t.about;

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
            <p className="mt-4 max-w-xl leading-relaxed text-muted-foreground">
              {lead} {body}
            </p>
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

          <Reveal delay={100}>
            <dl className="grid grid-cols-2 gap-4">
              {stats.map(({ value, label }) => (
                <div
                  key={label}
                  data-spotlight
                  className="relative flex flex-col-reverse justify-end gap-3 rounded-3xl border border-border bg-background p-6 transition-colors duration-300 hover:border-primary/50 sm:p-8"
                >
                  <dt className="text-sm leading-snug text-muted-foreground">{label}</dt>
                  <dd className="text-4xl font-semibold leading-none tracking-tight tabular-nums sm:text-5xl">
                    <bdi dir="ltr" data-count>
                      {value}
                      <span className="text-primary">+</span>
                    </bdi>
                  </dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
