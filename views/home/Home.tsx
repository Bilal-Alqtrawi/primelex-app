"use client";

import { useEffect, useRef } from "react";
import CustomCursor from "@/components/CustomCursor";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import Contact from "@/views/home/Contact";
import Hero from "@/views/home/Hero";
import Practice from "@/views/home/Practice";
import WhyPrimeLex from "@/views/home/WhyPrimeLex";
import Clients from "@/views/home/Clients";

export default function Home() {
  const home = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!home.current || !("IntersectionObserver" in window)) return;
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        entry.target.toggleAttribute("data-visible", entry.isIntersecting);
        if (entry.isIntersecting && entry.target.hasAttribute("data-reveal")) {
          observer.unobserve(entry.target);
        }
      }
    });
    const observe = (selector: string) =>
      home.current?.querySelectorAll(selector).forEach(node => observer.observe(node));
    if (matchMedia("(hover: hover) and (prefers-reduced-motion: no-preference)").matches) {
      observe("main > section:not(#hero) [data-reveal], footer [data-reveal], .animate-logo-aura");
    }
    observe(".animate-marquee, .nash-orbit-btn");
    return () => observer.disconnect();
  }, []);

  function openContact() {
    window.location.hash = "contact";
    document.getElementById("contact")?.focus();
  }

  return (
    <div ref={home} className="flex-1 flex flex-col">
      <CustomCursor />
      <Header onOpenConsult={openContact} />
      <main className="flex-1">
        <Hero onOpenConsult={openContact} />
        <Practice onOpenConsult={openContact} />
        <WhyPrimeLex />
        <Clients />
        <Contact />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
