"use client";

import { useLayoutEffect, useSyncExternalStore } from "react";
import { useLang } from "./LanguageProvider";
import { Contrast, Moon, Sun } from "lucide-react";

type ThemeMode = "system" | "light" | "dark";

const key = "primelex-theme";
let temporary: ThemeMode | undefined;

function readTheme(): ThemeMode {
  if (temporary) return temporary;
  try {
    const mode = localStorage.getItem(key);
    if (mode === "light" || mode === "system") return mode;
  } catch {}
  return "dark";
}

function subscribe(update: () => void) {
  window.addEventListener("storage", update);
  window.addEventListener(key, update);
  return () => {
    window.removeEventListener("storage", update);
    window.removeEventListener(key, update);
  };
}

function handleSelect(mode: ThemeMode) {
  try {
    localStorage.setItem(key, mode);
    temporary = undefined;
  } catch {
    temporary = mode;
  }
  window.dispatchEvent(new Event(key));
}

export default function ThemeSwitcher() {
  const ar = useLang().lang === "ar";
  const mode = useSyncExternalStore(subscribe, readTheme, () => "dark");

  useLayoutEffect(() => {
    const media = matchMedia("(prefers-color-scheme: light)");
    const apply = () =>
      document.documentElement.classList.toggle(
        "light",
        mode === "light" || (mode === "system" && media.matches),
      );
    apply();
    if (mode !== "system") return;
    media.addEventListener("change", apply);
    return () => media.removeEventListener("change", apply);
  }, [mode]);

  const options: { id: ThemeMode; label: string; Icon: typeof Contrast }[] = [
    { id: "system", label: ar ? "حسب الجهاز" : "System theme", Icon: Contrast },
    { id: "light", label: ar ? "فاتح" : "Light theme", Icon: Sun },
    { id: "dark", label: ar ? "داكن" : "Dark theme", Icon: Moon },
  ];

  return (
    <div
      role="group"
      aria-label={ar ? "المظهر" : "Theme switcher"}
      className="fixed bottom-5 right-5 z-40 nash-pill-nav p-1 flex items-center gap-0.5 shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
    >
      {options.map(({ id, label, Icon }) => {
        const active = mode === id;
        return (
          <button
            key={id}
            type="button"
            onClick={() => handleSelect(id)}
            aria-label={label}
            aria-pressed={active}
            className={`p-2 rounded-full transition-all duration-200 ${
              active
                ? "bg-primary/20 text-primary ring-1 ring-primary/40"
                : "text-muted-foreground hover:text-foreground"
            }`}
          >
            <Icon className="w-3.5 h-3.5" />
          </button>
        );
      })}
    </div>
  );
}
