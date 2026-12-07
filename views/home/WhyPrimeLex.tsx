"use client";

import { useLang } from "@/components/LanguageProvider";
import Logo from "@/components/Logo";
import Reveal from "@/components/ui/Reveal";

export default function WhyPrimeLex() {
  const { t } = useLang();

  return (
    <section
      id="why-primelex"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 w-[32rem] h-[20rem] rounded-full bg-primary/10 blur-[130px]"
      />

      <div className="max-w-6xl mx-auto relative">
        <Reveal>
          <div className="max-w-2xl mb-12">
            <p className="nash-eyebrow">{t.why.eyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              {t.why.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground leading-relaxed">
              {t.why.subtitle}
            </p>
          </div>
        </Reveal>

        {/* Asymmetric 12-Col Bento Layout (1 Wide + 2 Stacked/Side) */}
        <div className="grid lg:grid-cols-12 gap-5">
          {t.why.steps.map((step, idx) => (
            <Reveal
              key={step.num}
              delay={idx * 90}
              className={idx === 0 ? "lg:col-span-12" : "lg:col-span-6"}
            >
              <div
                className={`nash-card nash-surface-hover rounded-3xl p-6 sm:p-8 h-full flex flex-col justify-between ${
                  idx === 0
                    ? "lg:flex-row lg:items-center lg:gap-10 nash-glow-border"
                    : ""
                }`}
              >
                <div className={idx === 0 ? "lg:flex-1" : ""}>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-2xl font-semibold text-primary">
                      {step.num}
                    </span>
                    <span className="font-mono text-[11px] px-3 py-1 rounded-full border border-border text-muted-foreground">
                      {step.tag}
                    </span>
                  </div>
                  <h3 className="mt-4 text-xl font-semibold tracking-tight">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-sm text-muted-foreground leading-relaxed max-w-2xl">
                    {step.desc}
                  </p>
                </div>

                <div
                  className={`mt-6 pt-4 border-t border-border flex items-center justify-between ${
                    idx === 0
                      ? "lg:mt-0 lg:pt-0 lg:border-t-0 lg:border-s lg:ps-8 lg:min-w-[180px]"
                      : ""
                  }`}
                >
                  <span className="font-mono text-xs text-primary">
                    {step.meta}
                  </span>
                  <Logo  />
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
