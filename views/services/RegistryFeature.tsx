"use client";

import { BadgeCheck, ShieldCheck } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";

/**
 * Wide trust card on the real estate registry page, after "How we work": the large PrimeLex
 * mark on the end side, turning on hover. Uses the page's gold tokens (copy in t.registryFeature).
 */
export default function RegistryFeature() {
  const { title, desc, licence } = useLang().t.registryFeature;

  return (
    <section>
      <article
        data-spotlight
        className="group relative isolate flex flex-col overflow-hidden rounded-[1.75rem] border border-primary/25 bg-card p-7 sm:p-9 lg:p-12"
      >
        <Logo className="absolute -bottom-24 -end-24 -z-10 size-64 opacity-15 transition-transform duration-1000 ease-out motion-safe:group-hover:rotate-45 lg:-end-12 lg:top-1/2 lg:bottom-auto lg:size-96 lg:-translate-y-1/2 lg:opacity-90" />

        <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
          <BadgeCheck aria-hidden="true" className="size-5" />
        </span>
        <h2
          style={{ marginBottom: 0 }}
          className="mt-6 max-w-xl text-2xl font-semibold leading-snug tracking-tight text-balance sm:text-3xl"
        >
          {title}
        </h2>
        <p className="mt-3 max-w-xl leading-relaxed text-muted-foreground">{desc}</p>
        <p className="mt-8 flex w-fit items-center gap-2.5 rounded-full border border-primary/30 bg-primary/10 px-4 py-2 text-sm font-semibold">
          <ShieldCheck aria-hidden="true" className="size-4 shrink-0 text-primary" />
          {licence}
        </p>
      </article>
    </section>
  );
}
