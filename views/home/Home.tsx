"use client";

import { useRef } from "react";
import CustomCursor from "@/components/CustomCursor";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import { useLiteMode } from "@/components/useLiteMode";
import { useVisibility } from "@/components/useVisibility";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import About from "@/views/home/About";
import Contact from "@/views/home/Contact";
import Hero from "@/views/home/Hero";
import Practice from "@/views/home/Practice";
import Process from "@/views/home/Process";
import Services from "@/views/home/Services";
import TrustedBy from "@/views/home/TrustedBy";
import WhyPrimeLex from "@/views/home/WhyPrimeLex";

export default function Home() {
  const home = useRef<HTMLDivElement>(null);
  const lite = useLiteMode();
  useVisibility(home);

  function openContact() {
    window.location.hash = "contact";
    document.getElementById("contact")?.focus();
  }

  /** Opens the contact form with a service chosen, by its position in `t.contact.services`. */
  function askAbout(service: number) {
    const select = document.querySelector<HTMLSelectElement>("#contact select[name=service]");
    if (select) select.value = String(service);
    openContact();
  }

  return (
    <div ref={home} data-lite={lite || undefined} className="flex-1 flex flex-col">
      {!lite && <CustomCursor />}
      <Header onOpenConsult={openContact} />
      <main className="flex-1">
        <Hero onOpenConsult={openContact} />
        <TrustedBy />
        <Services onOpenConsult={openContact} onAsk={askAbout} />
        {/* <Practice onOpenConsult={openContact} /> */}
        <About />
        <WhyPrimeLex />
        <Process />
        <Contact />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
