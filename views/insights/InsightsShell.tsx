"use client";

import { useRef, type ReactNode } from "react";
import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { useVisibility } from "@/components/useVisibility";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import { CONTACT_PATH, INSIGHTS_PATH } from "@/lib/routes";

interface InsightsShellProps {
  children: ReactNode;
  /** Opens the consultation form. Defaults to an empty one. */
  onConsult?: () => void;
}

/** Header, footer and backdrop shared by the listing, the article and its not-found page. */
export default function InsightsShell({ children, onConsult }: InsightsShellProps) {
  const { href } = useLang();
  const router = useRouter();
  const root = useRef<HTMLDivElement>(null);
  useVisibility(root);

  return (
    <div ref={root} className="flex flex-1 flex-col">
      <Header active={INSIGHTS_PATH} onOpenConsult={onConsult ?? (() => router.push(href(CONTACT_PATH)))} />
      <main className="relative isolate flex-1 px-4 pb-20 pt-12 sm:px-6 sm:pb-28 sm:pt-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 -top-20 -z-10 h-[36rem] bg-nash-hero mask-b-from-40%"
        />
        <div className="mx-auto max-w-6xl">{children}</div>
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
