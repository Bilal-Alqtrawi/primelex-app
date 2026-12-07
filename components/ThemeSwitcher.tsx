"use client";

import { useEffect, useState } from "react";
import { Contrast, Moon, Sun } from "lucide-react";

type ThemeMode = "system" | "light" | "dark";

export default function ThemeSwitcher() {
  const [mode, setMode] = useState<ThemeMode>("dark");

  const applyTheme = (nextMode: ThemeMode) => {
    const root = document.documentElement;
    if (nextMode === "light") {
      root.classList.add("light");
    } else if (nextMode === "dark") {
      root.classList.remove("light");
    } else {
      const prefersLight = window.matchMedia(
        "(prefers-color-scheme: light)",
      ).matches;
      root.classList.toggle("light", prefersLight);
    }
  };

  useEffect(() => {
    try {
      const saved =
        (localStorage.getItem("primelex-theme") as ThemeMode) || "dark";
      setMode(saved);
      applyTheme(saved);
    } catch {
      applyTheme("dark");
    }

    const media = window.matchMedia("(prefers-color-scheme: light)");
    const onSystemChange = () => {
      try {
        const current = localStorage.getItem("primelex-theme") as ThemeMode;
        if (current === "system") applyTheme("system");
      } catch {}
    };

    media.addEventListener("change", onSystemChange);
    return () => media.removeEventListener("change", onSystemChange);
  }, []);

  const handleSelect = (nextMode: ThemeMode) => {
    setMode(nextMode);
    applyTheme(nextMode);
    try {
      localStorage.setItem("primelex-theme", nextMode);
    } catch {}
  };

  const options: { id: ThemeMode; label: string; Icon: typeof Contrast }[] = [
    { id: "system", label: "System theme", Icon: Contrast },
    { id: "light", label: "Light theme", Icon: Sun },
    { id: "dark", label: "Dark theme", Icon: Moon },
  ];

  return (
    <div
      role="group"
      aria-label="Theme switcher"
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
