"use client";

import type { ReactNode } from "react";

interface RevealProps {
  children: ReactNode;
  delay?: number;
  variant?: "up" | "scale";
  className?: string;
}

export default function Reveal({
  children,
  delay = 0,
  variant = "up",
  className = "",
}: RevealProps) {
  return (
    <div
      className={className}
      data-reveal={variant}
      style={{ animationDelay: Math.min(delay, 160) + "ms" }}
    >
      {children}
    </div>
  );
}
