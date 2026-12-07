"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  Building2,
  Compass,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";

interface PracticeProps {
  onOpenConsult: () => void;
}

type PillarKey = "ip" | "construction" | "entry" | "vision";

const ICONS = {
  ip: ShieldCheck,
  construction: Building2,
  entry: Globe,
  vision: Compass,
} as const;

export default function Practice({ onOpenConsult }: PracticeProps) {
  const { t } = useLang();
  const [activeKey, setActiveKey] = useState<PillarKey>("ip");
  const active = t.practice.pillars[activeKey];
  const ActiveIcon = ICONS[activeKey];

  return (
    <section
      id="practice-os"
      className="relative overflow-hidden py-20 sm:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[44rem] h-[24rem] rounded-full bg-primary/10 blur-[130px]"
      />

      <div className="max-w-6xl mx-auto relative">
        <Reveal>
          <div className="text-center max-w-2xl mx-auto mb-12">
            <p className="nash-eyebrow">{t.practice.eyebrow}</p>
            <h2 className="mt-3 text-3xl sm:text-4xl font-semibold tracking-tight">
              {t.practice.title}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-muted-foreground">
              {t.practice.subtitle}
            </p>
          </div>
        </Reveal>

        <Reveal variant="scale" delay={100}>
          <div className="nash-card nash-glow-border rounded-[28px] overflow-hidden">
            <div className="border-b border-border px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 bg-white/[0.02]">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="tablist"
                aria-label="Practice Modules"
              >
                {(Object.keys(t.practice.pillars) as PillarKey[]).map((key) => {
                  const selected = activeKey === key;
                  return (
                    <button
                      key={key}
                      type="button"
                      role="tab"
                      aria-selected={selected}
                      onClick={() => setActiveKey(key)}
                      className={`relative font-mono text-xs px-3.5 py-2 rounded-full transition-colors ${
                        selected
                          ? "text-primary-foreground font-semibold"
                          : "text-muted-foreground hover:text-foreground"
                      }`}
                    >
                      {selected && (
                        <motion.span
                          layoutId="activePracticeTab"
                          transition={{
                            type: "spring",
                            stiffness: 360,
                            damping: 30,
                          }}
                          className="absolute inset-0 rounded-full bg-primary shadow-[0_0_20px_-4px_var(--brand-glow)]"
                        />
                      )}
                      <span className="relative z-10">
                        {t.practice.pillars[key].tab}
                      </span>
                    </button>
                  );
                })}
              </div>

              <span className="font-mono text-[11px] text-muted-foreground hidden md:inline">
                {active.scope}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={activeKey}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                className="p-6 sm:p-10 grid lg:grid-cols-12 gap-8 items-center"
              >
                <div className="lg:col-span-5">
                  <div className="w-11 h-11 rounded-2xl bg-primary/15 border border-primary/30 flex items-center justify-center text-primary mb-5">
                    <ActiveIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-semibold tracking-tight">
                    {active.title}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-muted-foreground">
                    {active.desc}
                  </p>

                  <div className="mt-7 flex items-center gap-4">
                    <button
                      type="button"
                      onClick={onOpenConsult}
                      className="group inline-flex items-center gap-2 text-sm font-semibold px-5 py-2.5 rounded-full bg-primary text-primary-foreground transition-all hover:shadow-[0_0_20px_-4px_var(--brand-glow)] active:scale-95"
                    >
                      <span>{t.practice.cta}</span>
                      <ArrowRight className="w-4 h-4 rtl:rotate-180 transition-transform group-hover:translate-x-0.5" />
                    </button>
                  </div>
                </div>

                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-3.5">
                  {active.items.map((deliv, i) => (
                    <motion.div
                      key={deliv.title}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.25, delay: i * 0.05 }}
                      className="p-4 sm:p-5 rounded-2xl border border-border bg-white/[0.02] nash-surface-hover"
                    >
                      <p className="font-semibold text-sm">{deliv.title}</p>
                      <p className="text-xs mt-1.5 text-muted-foreground leading-relaxed">
                        {deliv.sub}
                      </p>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
