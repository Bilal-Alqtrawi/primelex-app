"use client";

import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

interface BreadcrumbProps {
  /** Pages above the current one, from the top down. */
  parents: { label: string; to: string }[];
  /** Leave out when the page's own title follows right below. */
  current?: string;
}

/** Path to the current page, which is highlighted. Follows the text direction. */
export default function Breadcrumb({ parents, current }: BreadcrumbProps) {
  const { t } = useLang();

  return (
    <nav aria-label={t.service.breadcrumb}>
      <ol className="flex flex-wrap items-center gap-x-2.5 gap-y-2 text-sm font-medium">
        {parents.map(({ label, to }, index) => (
          <li key={to} className="flex items-center gap-2.5">
            <Link
              href={to}
              className="text-foreground/75 underline-offset-4 transition-colors hover:text-foreground hover:underline"
            >
              {label}
            </Link>
            {(current || index < parents.length - 1) && (
              <ChevronRight aria-hidden="true" className="size-4 text-primary rtl:rotate-180" />
            )}
          </li>
        ))}
        {current && (
          <li
            aria-current="page"
            className="rounded-full border border-primary/35 bg-primary/10 px-3.5 py-1 font-semibold text-primary"
          >
            {current}
          </li>
        )}
      </ol>
    </nav>
  );
}
