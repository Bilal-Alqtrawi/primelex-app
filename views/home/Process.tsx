"use client";

import type { CSSProperties } from "react";
import { useLang } from "@/components/LanguageProvider";
import SectionHeading from "@/components/ui/SectionHeading";
import styles from "./Process.module.css";

export default function Process() {
  const { t } = useLang();

  return (
    <section
      id="how-we-work"
      aria-labelledby="process-heading"
      className={`${styles.band} scroll-mt-12 py-20 sm:py-24 px-4 sm:px-6`}
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="process-heading"
          eyebrow={t.process.eyebrow}
          title={t.process.title}
          subtitle={t.process.subtitle}
        />

        {/* The steps have their own scroll animation (Process.module.css). */}
        <ol data-no-reveal className="grid lg:grid-cols-4">
          {t.process.steps.map((step, index) => (
            <li
              key={step.title}
              style={{ "--i": index } as CSSProperties}
              className={`${styles.step} group/step relative flex gap-5 pb-10 last:pb-0 lg:block lg:pb-0 lg:text-center`}
            >
              <span
                aria-hidden="true"
                className={`${styles.track} absolute top-0 start-6 h-full w-0.5 bg-primary/20 group-last/step:hidden lg:top-6 lg:start-1/2 lg:h-0.5 lg:w-full`}
              >
                <span
                  className={`${styles.fill} block size-full bg-primary origin-top lg:origin-left lg:rtl:origin-right`}
                />
              </span>
              <span
                aria-hidden="true"
                className={`${styles.node} relative grid size-12 shrink-0 place-items-center rounded-full border border-primary bg-primary text-lg font-semibold text-primary-foreground shadow-[0_0_28px_var(--brand-glow)] lg:mx-auto`}
              >
                {index + 1}
              </span>
              <div className="pt-2.5 lg:px-4 lg:pt-6">
                <h3 className="text-lg font-semibold tracking-tight">
                  {step.title}
                </h3>
                <p className="mt-2 text-sm text-muted-foreground leading-relaxed">
                  {step.desc}
                </p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
