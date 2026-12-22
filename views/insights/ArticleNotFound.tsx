"use client";

import Link from "next/link";
import { useLang } from "@/components/LanguageProvider";
import { INSIGHTS_PATH } from "@/lib/routes";
import InsightsShell from "./InsightsShell";

export default function ArticleNotFound() {
  const { href, t } = useLang();
  return (
    <InsightsShell>
      <div className="py-20 text-center">
        <h1 className="text-4xl font-semibold leading-tight sm:text-5xl">{t.insights.missing}</h1>
        <p className="mt-4 text-muted-foreground">{t.insights.missingText}</p>
        <Link
          href={href(INSIGHTS_PATH)}
          className="mt-8 inline-block rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground"
        >
          {t.insights.reset}
        </Link>
      </div>
    </InsightsShell>
  );
}
