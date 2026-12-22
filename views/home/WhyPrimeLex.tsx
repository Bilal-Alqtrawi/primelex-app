"use client";

import { BadgeCheck, Clock, Banknote, Briefcase, type LucideIcon } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Same order as `t.why.reasons`. */
const ICONS: LucideIcon[] = [BadgeCheck, Clock, Banknote, Briefcase];

export default function WhyPrimeLex() {
  const { t, lang } = useLang();

  return (
    <section id="why-primelex" className="relative scroll-mt-12 py-20 sm:py-28 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <SectionHeading eyebrow={t.why.eyebrow} title={t.why.title} subtitle={t.why.subtitle} />

        <div className="grid gap-5 md:grid-cols-2">
          {t.why.reasons.map((reason, index) => {
            const Icon = ICONS[index];
            return (
              <Reveal key={reason.title} delay={index * 80}>
                <article
                  data-spotlight
                  className="group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-border bg-card p-7 transition-colors duration-300 hover:border-primary/50 sm:p-9"
                >
                  <div className="flex items-start justify-between gap-4">
                    <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary/10 text-primary transition-colors duration-300 group-hover:bg-primary group-hover:text-primary-foreground">
                      <Icon aria-hidden="true" className="size-5" />
                    </span>
                    <span
                      aria-hidden="true"
                      className="text-5xl font-semibold leading-none tracking-tight text-primary/15 transition-colors duration-300 group-hover:text-primary/40"
                    >
                      {String(index + 1)
                        .padStart(2, "0")
                        .replace(/\d/g, (d) => (lang === "ar" ? "٠١٢٣٤٥٦٧٨٩"[+d] : d))}
                    </span>
                  </div>
                  <h3 className="mt-6 text-xl font-semibold leading-snug tracking-tight text-balance">
                    {reason.title}
                  </h3>
                  <p className="mt-3 mb-6 text-sm leading-relaxed text-muted-foreground sm:text-base">
                    {reason.desc}
                  </p>
                  {/* What the value means in practice. */}
                  <p className="mt-auto flex items-center gap-2 border-t border-border pt-5 text-sm font-semibold text-primary">
                    <span aria-hidden="true" className="size-1.5 rounded-full bg-primary" />
                    {reason.proof}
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
