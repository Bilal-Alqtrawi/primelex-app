"use client";

import {
  BadgeCheck,
  FileSearch,
  Landmark,
  Languages,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";

/** Same order as `t.why.reasons`. */
const ICONS: LucideIcon[] = [BadgeCheck, FileSearch, Landmark, Languages];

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
            const lead = index === 0;
            return (
              <Reveal
                key={reason.title}
                delay={index * 80}
                className={lead ? "lg:col-span-3" : ""}
              >
                <article
                  data-spotlight
                  className={`group relative isolate flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-7 transition-colors duration-300 sm:p-9 ${
                    lead
                      ? "border-transparent bg-secondary text-white lg:p-12"
                      : "border-border bg-card hover:border-primary/50"
                  }`}
                >
                  {lead && (
                    <Logo className="absolute -bottom-24 -end-24 -z-10 size-64 opacity-15 transition-transform duration-1000 ease-out motion-safe:group-hover:rotate-45 lg:-end-12 lg:top-1/2 lg:bottom-auto lg:size-96 xl:size-[30rem] lg:-translate-y-1/2 lg:opacity-100" />
                  )}

                  <span
                    className={`grid size-12 shrink-0 place-items-center rounded-2xl ${
                      lead ? "bg-primary text-primary-foreground" : "bg-primary/10 text-primary"
                    }`}
                  >
                    <Icon aria-hidden="true" className="size-5" />
                  </span>

                  <h3
                    className={`mt-6 font-semibold leading-snug tracking-tight text-balance ${
                      lead ? "max-w-xl text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {reason.title}
                  </h3>
                  <p
                    className={`mt-3 leading-relaxed ${
                      lead ? "max-w-xl text-white/75" : "text-sm text-muted-foreground sm:text-base"
                    }`}
                  >
                    {reason.desc}
                  </p>

                  {lead && (
                    <p className="mt-8 flex w-fit items-center gap-2.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold">
                      <ShieldCheck aria-hidden="true" className="size-4 shrink-0" />
                      {t.why.licence}
                    </p>
                  )}
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
