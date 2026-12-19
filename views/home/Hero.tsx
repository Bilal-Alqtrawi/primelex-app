"use client";

import Link from "next/link";
import { ArrowRight, Layers } from "lucide-react";
import Reveal from "@/components/ui/Reveal";
import WordCycle from "@/components/ui/WordCycle";
import Logo from "@/components/Logo";
import { useLang } from "@/components/LanguageProvider";
import ConsultForm from "@/views/home/ConsultForm";

interface HeroSectionProps {
  onOpenConsult: () => void;
}

export default function Hero({ onOpenConsult }: HeroSectionProps) {
  const { lang, t } = useLang();

  return (
    <section
      id="hero"
      className="relative bg-nash-hero pt-14 pb-16 sm:pt-24 sm:pb-20 px-4 sm:px-6 border-b border-border overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-[38rem] h-[22rem] rounded-full ambient-light" />
        <Logo className="absolute top-12 left-1/2 -translate-x-1/2 size-[34rem] opacity-[0.035] animate-logo-aura" />
      </div>

      <div className="max-w-6xl mx-auto relative">
        {/* Text on the start side, the request form on the end side; stacked on phones and tablets. */}
        <div className="grid items-center gap-10 lg:grid-cols-[1.08fr_1fr] lg:gap-14">
          <div className="min-w-0 text-center lg:text-start">
            <Reveal delay={0}>
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full  text-xs font-mono text-primary mb-7">
                <span>{t.hero.badge}</span>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.25rem] font-semibold tracking-tight leading-[1.1] rtl:leading-[1.4] text-balance max-w-4xl mx-auto lg:mx-0">
                {t.hero.titleTop} <br className="hidden sm:inline" />
                <span className="italic rtl:not-italic rtl:block font-normal text-primary">
                  <WordCycle phrases={[t.hero.titleAccent, ...t.hero.titleCycle]} byWord={lang === "ar"} />
                </span>
              </h1>
            </Reveal>

            <Reveal delay={160}>
              <p className="mt-6 text-base sm:text-lg max-w-2xl mx-auto lg:mx-0 leading-relaxed text-muted-foreground">
                {t.hero.subtitle}
              </p>
            </Reveal>

            <Reveal delay={220}>
              <div className="mt-9 flex flex-wrap items-center justify-center lg:justify-start gap-3.5">
                <button
                  type="button"
                  onClick={onOpenConsult}
                  className="group inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-semibold bg-primary text-primary-foreground transition-all hover:shadow-[0_0_26px_-4px_var(--brand-glow)] active:scale-95"
                >
                  <span>{t.hero.ctaPrimary}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-0.5 rtl:group-hover:-translate-x-0.5" />
                </button>

                <Link href="#services" className="nash-orbit-btn inline-flex">
                  <span className="nash-orbit-btn-inner px-6 py-3 text-sm font-medium">
                    <span>{t.hero.ctaSecondary}</span>
                    <Layers className="w-4 h-4 text-primary" />
                  </span>
                </Link>
              </div>
            </Reveal>
          </div>

          <Reveal delay={160}>
            <ConsultForm id="hero-request" compact className="mx-auto w-full max-w-xl lg:max-w-none" />
          </Reveal>
        </div>

        <div className="mt-14 grid grid-cols-2 lg:grid-cols-4 gap-3.5 text-start">
          {t.hero.metrics.map((item, idx) => (
            <Reveal key={item.label} delay={280 + idx * 70}>
              <div data-spotlight className="nash-card nash-surface-hover relative rounded-2xl p-5 h-full">
                <p className="font-mono text-xs uppercase tracking-wider text-muted-foreground">
                  {item.label}
                </p>
                <p
                  className={`mt-2 text-2xl sm:text-3xl font-semibold ${
                    item.accent ? "text-primary" : "text-foreground"
                  }`}
                >
                  <bdi dir="auto" data-count>{item.value}</bdi>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">{item.sub}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
