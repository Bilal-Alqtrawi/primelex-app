"use client";

import { useState } from "react";
import CustomCursor from "@/components/CustomCursor";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import ConsultationModal from "@/components/modals/ConsultationModal";
import Hero from "@/views/home/Hero";
import Practice from "@/views/home/Practice";
import WhyPrimeLex from "@/views/home/WhyPrimeLex";
import Clients from "@/views/home/Clients";

export default function Page() {
  const [consultOpen, setConsultOpen] = useState(false);

  return (
    <div className="flex-1 flex flex-col">
      <CustomCursor />
      <Header onOpenConsult={() => setConsultOpen(true)} />
      <main className="flex-1">
        <Hero onOpenConsult={() => setConsultOpen(true)} />
        <Practice onOpenConsult={() => setConsultOpen(true)} />
        {/* <WhyPrimeLex />
        <Clients /> */}
      </main>
      <Footer onOpenConsult={() => setConsultOpen(true)} />
      <ThemeSwitcher />
      <ConsultationModal
        open={consultOpen}
        onClose={() => setConsultOpen(false)}
      />
    </div>
  );
}
