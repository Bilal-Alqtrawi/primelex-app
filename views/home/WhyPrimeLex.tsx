"use client";

import { FileSearch, Landmark, Languages, type LucideIcon } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Same order as `t.why.reasons`. */
const ICONS: LucideIcon[] = [FileSearch, Landmark, Languages];

export default function WhyPrimeLex() {
  const { t } = useLang();

  return (
    <section
      id="why-primelex"
      className="relative scroll-mt-12 py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          eyebrow={t.why.eyebrow}
          title={t.why.title}
          subtitle={t.why.subtitle}
        />

        <div className="grid gap-5 lg:grid-cols-3">
          {t.why.reasons.map((reason, index) => {
            const Icon = ICONS[index];
            return (
              <Reveal key={reason.title} delay={index * 80}>
                <article
                  data-spotlight
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/50 sm:p-9"
                >
                  <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary">
                    <Icon aria-hidden="true" className="size-5" />
                  </span>
                  <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight text-balance">
                    {reason.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {reason.desc}
                  </p>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
