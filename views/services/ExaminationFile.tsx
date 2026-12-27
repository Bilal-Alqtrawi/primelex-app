"use client";

import type { CSSProperties } from "react";
import { CornerDownRight, ScanSearch } from "lucide-react";
import { Trademark } from "@/components/icons/LegalMarks";
import { useLang } from "@/components/LanguageProvider";
import styles from "./ExaminationFile.module.css";

/** The stage of `featured.stages` where refusals happen, and where the appeal branch leaves. */
const EXAMINATION = 2;

/**
 * A trademark application's path through SAIP, with the two places the founder has worked
 * (examination, the appeal committee) marked. Shown beside "Why PrimeLex for IP" on the IP page,
 * so the claim "experience inside SAIP" reads as something concrete. A light runs down the stages.
 */
export default function ExaminationFile() {
  const { t } = useLang();
  const { file, stages, refusal, appeal, inside } = t.services.featured;
  const tag = (
    <span className="inline-flex items-center gap-1.5 rounded-full bg-primary px-2.5 py-1 text-[0.7rem] font-semibold text-primary-foreground">
      <ScanSearch aria-hidden="true" className="size-3.5" />
      {inside}
    </span>
  );

  return (
    <figure
      data-loop
      data-no-reveal
      className={`${styles.file} relative overflow-hidden rounded-3xl border border-primary/40 bg-card p-6 sm:p-8`}
    >
      <figcaption className="flex items-center justify-between gap-3 border-b border-border pb-4">
        <span className="inline-flex items-center gap-3 font-semibold">
          <span className="grid size-10 place-items-center rounded-xl bg-primary/10 text-primary">
            <Trademark aria-hidden="true" className="size-5" />
          </span>
          {file}
        </span>
        <span aria-hidden="true" className="font-mono text-xs text-muted-foreground">
          SAIP · KSA
        </span>
      </figcaption>

      <div className="relative mt-6">
        <span aria-hidden="true" className={styles.track} />
        <ol className="relative grid gap-5">
          {stages.map((stage, i) => (
            <li key={stage}>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span
                  aria-hidden="true"
                  data-number={i + 1}
                  style={{ "--i": i, "--n": stages.length } as CSSProperties}
                  className={`${styles.node} grid size-[2.1rem] shrink-0 place-items-center rounded-full border border-primary bg-card text-xs font-semibold text-primary`}
                >
                  {i + 1}
                </span>
                <span className="font-medium">{stage}</span>
                {i === EXAMINATION && tag}
              </div>
              {i === EXAMINATION && (
                <div className="ms-[3.1rem] mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 rounded-2xl border border-dashed border-primary/40 bg-primary/5 px-4 py-3 text-sm">
                  <CornerDownRight
                    aria-hidden="true"
                    className="size-4 shrink-0 text-primary rtl:-scale-x-100"
                  />
                  <span className="text-muted-foreground">{refusal}</span>
                  <span aria-hidden="true" className="inline-block text-primary rtl:-scale-x-100">
                    →
                  </span>
                  <span className="font-semibold">{appeal}</span>
                  {tag}
                </div>
              )}
            </li>
          ))}
        </ol>
      </div>
    </figure>
  );
}
