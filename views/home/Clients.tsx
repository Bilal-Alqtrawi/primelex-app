"use client";

import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";

export default function Clients() {
  const { t } = useLang();

  return (
    <section
      id="clients"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6"
    >
      <div className="max-w-6xl mx-auto relative">
        {/* Nash-Style Rounded Results Banner */}
        <Reveal>
          <div className="nash-card rounded-[28px] p-7 sm:p-10 mb-10 grid lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <p className="nash-eyebrow">{t.clients.eyebrow}</p>
              <h2 className="mt-3 text-2xl sm:text-3xl font-semibold tracking-tight">
                {t.clients.title}
              </h2>
            </div>

            <div className="lg:col-span-7 grid grid-cols-2 sm:grid-cols-4 gap-4">
              {t.clients.stats.map((s) => (
                <div
                  key={s.label}
                  className="p-4 rounded-2xl border border-border bg-white/[0.02]"
                >
                  <p className="text-2xl sm:text-3xl font-semibold text-primary">
                    {s.value}
                  </p>
                  <p className="mt-1 text-xs text-muted-foreground leading-snug">
                    {s.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </Reveal>

        {/* 3-Col Editorial Quotes */}
        <div className="grid md:grid-cols-3 gap-5">
          {t.clients.quotes.map((item, idx) => (
            <Reveal key={item.role} delay={idx * 90}>
              <div className="nash-card nash-surface-hover rounded-3xl p-6 sm:p-7 h-full flex flex-col justify-between">
                <div>
                  <span className="font-mono text-[11px] uppercase tracking-wider text-primary">
                    {item.tag}
                  </span>
                  <blockquote className="mt-4 ps-4 border-s-2 border-primary text-sm sm:text-base leading-relaxed text-foreground/90">
                    “{item.quote}”
                  </blockquote>
                </div>
                <p className="mt-6 pt-4 border-t border-border text-xs font-mono text-muted-foreground">
                  {item.role}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
