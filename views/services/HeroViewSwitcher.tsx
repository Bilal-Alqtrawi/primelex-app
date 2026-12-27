"use client";

import { useSyncExternalStore } from "react";
import { AlignCenter, Image as Photo } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

export type HeroView = "photo" | "centered";

const key = "primelex-service-hero";
/** Holds the choice for this visit when the browser blocks storage. */
let temporary: HeroView | undefined;

function readView(): HeroView {
  if (temporary) return temporary;
  try {
    if (localStorage.getItem(key) === "centered") return "centered";
  } catch {}
  return "photo";
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}

function select(view: HeroView) {
  try {
    localStorage.setItem(key, view);
    temporary = undefined;
  } catch {
    temporary = view;
  }
  window.dispatchEvent(new Event(key));
}

/** The hero layout the visitor chose, shared by every service page and kept between visits. */
export function useHeroView() {
  return useSyncExternalStore(subscribe, readView, () => "photo" as const);
}

export default function HeroViewSwitcher({ view }: { view: HeroView }) {
  const { heroView } = useLang().t.service;
  const options = [
    { id: "photo", label: heroView.photo, Icon: Photo },
    { id: "centered", label: heroView.centered, Icon: AlignCenter },
  ] as const;

  return (
    <div
      role="group"
      aria-label={heroView.label}
      className="flex shrink-0 items-center gap-0.5 rounded-full border border-border bg-card p-1"
    >
      {options.map(({ id, label, Icon }) => (
        <button
          key={id}
          type="button"
          onClick={() => select(id)}
          aria-label={label}
          aria-pressed={view === id}
          title={label}
          className="rounded-full p-2 text-muted-foreground transition-colors hover:text-foreground aria-pressed:bg-primary/20 aria-pressed:text-primary aria-pressed:ring-1 aria-pressed:ring-primary/40"
        >
          <Icon aria-hidden="true" className="size-4" />
        </button>
      ))}
    </div>
  );
}
