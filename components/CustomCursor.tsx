"use client";

import { useEffect, useRef } from "react";

export default function CustomCursor() {
  const dotRef = useRef<HTMLDivElement>(null);
  const ringRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    if (
      matchMedia("(prefers-reduced-motion: reduce)").matches ||
      navigator.hardwareConcurrency <= 4
    )
      return;
    const root = dotRef.current?.parentElement;
    root?.classList.add("custom-pointer");

    let mx = -100;
    let my = -100;
    let rx = -100;
    let ry = -100;
    let isHover = false;
    let isPressed = false;
    let isVisible = false;
    let rafId = 0;

    const updateDot = () => {
      if (!dotRef.current) return;
      const scale = isPressed ? 0.75 : 1;
      dotRef.current.style.opacity = isVisible ? "1" : "0";
      dotRef.current.style.transform = `translate3d(${mx - 3.5}px, ${my - 3.5}px, 0) scale(${scale})`;
    };

    const onMove = (e: PointerEvent) => {
      mx = e.clientX;
      my = e.clientY;
      if (!isVisible) {
        rx = mx;
        ry = my;
        isVisible = true;
      }
      const target = e.target as HTMLElement | null;
      const interactive = Boolean(
        target?.closest("a, button, [role='tab'], input, select"),
      );
      if (interactive !== isHover) {
        isHover = interactive;
        ringRef.current?.classList.toggle("cursor-ring-hover", isHover);
      }
      if (!rafId) rafId = requestAnimationFrame(loop);
    };

    const onDown = () => {
      isPressed = true;
      ringRef.current?.classList.add("cursor-ring-pressed");
      if (!rafId) rafId = requestAnimationFrame(loop);
    };

    const onUp = () => {
      isPressed = false;
      ringRef.current?.classList.remove("cursor-ring-pressed");
      if (!rafId) rafId = requestAnimationFrame(loop);
    };

    const onLeave = () => {
      isVisible = false;
      if (dotRef.current) dotRef.current.style.opacity = "0";
      if (ringRef.current) ringRef.current.style.opacity = "0";
    };

    function loop() {
      updateDot();
      rx += (mx - rx) * 0.65;
      ry += (my - ry) * 0.65;
      if (Math.abs(mx - rx) < 0.5) rx = mx;
      if (Math.abs(my - ry) < 0.5) ry = my;

      if (ringRef.current) {
        const half = isHover ? 22 : 15;
        const scale = isPressed ? 0.85 : 1;
        ringRef.current.style.opacity = isVisible ? "1" : "0";
        ringRef.current.style.transform = `translate3d(${rx - half}px, ${ry - half}px, 0) scale(${scale})`;
      }
      rafId =
        isVisible && (rx !== mx || ry !== my) ? requestAnimationFrame(loop) : 0;
    }

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onDown, { passive: true });
    window.addEventListener("pointerup", onUp, { passive: true });
    document.addEventListener("mouseleave", onLeave);

    return () => {
      root?.classList.remove("custom-pointer");
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.removeEventListener("mouseleave", onLeave);
    };
  }, []);

  return (
    <>
      <div
        ref={dotRef}
        aria-hidden="true"
        style={{
          backgroundImage: `var("../app/favicon.ico")`,
        }}
        className="fixed top-0 left-0 w-[7px] h-[7px] rounded-full bg-primary pointer-events-none z-[9999] opacity-0 will-change-transform"
      />
      <div
        ref={ringRef}
        aria-hidden="true"
        className="fixed top-0 left-0 w-[30px] h-[30px] rounded-full border-[1.5px] border-primary bg-transparent pointer-events-none z-[9998] opacity-0 transition-[width,height,background-color,box-shadow] duration-100 ease-out [&.cursor-ring-hover]:w-[44px] [&.cursor-ring-hover]:h-[44px] [&.cursor-ring-hover]:bg-primary/15 [&.cursor-ring-hover]:shadow-[0_0_20px_-4px_var(--brand-glow)] will-change-transform"
      />
    </>
  );
}
