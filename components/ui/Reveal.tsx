"use client";

import type { ReactNode } from "react";
import { motion } from "motion/react";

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
  const initial =
    variant === "scale"
      ? { opacity: 0, scale: 0.94, filter: "blur(6px)" }
      : { opacity: 0, y: 28, filter: "blur(6px)" };

  return (
    <motion.div
      initial={initial}
      whileInView={{ opacity: 1, y: 0, scale: 1, filter: "blur(0px)" }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.75,
        delay: delay / 1000,
        ease: [0.16, 1, 0.3, 1],
      }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
