"use client";

import { useRouter } from "next/navigation";
import { useLang } from "@/components/LanguageProvider";
import type { ApiLogo, ApiReview } from "@/lib/api";
import ThemeSwitcher from "@/components/ThemeSwitcher";
import Footer from "@/components/layout/Footer";
import Header from "@/components/layout/Header";
import About from "@/views/home/About";
import ClientMap from "@/views/home/ClientMap";
import Hero from "@/views/home/Hero";
import ConsultCta from "@/components/ConsultCta";
import { CONTACT_PATH } from "@/lib/routes";
import Process from "@/views/home/Process";
import Reviews from "@/views/home/Reviews";
import Services from "@/views/home/Services";
import TrustedBy from "@/views/home/TrustedBy";
import WhyPrimeLex from "@/views/home/WhyPrimeLex";

export default function Home({ logos, reviews }: { logos: ApiLogo[]; reviews: ApiReview[] }) {
  const { href } = useLang();
  const router = useRouter();

  function openContact() {
    router.push(href(CONTACT_PATH));
  }

  return (
    <div className="flex-1 flex flex-col">
      <Header onOpenConsult={openContact} />
      <main className="flex-1">
        <Hero onOpenConsult={openContact} />
        <Services />
        <TrustedBy logos={logos} />
        <WhyPrimeLex />
        <About />
        <ClientMap />
        <Process />
        <Reviews reviews={reviews} />
        <ConsultCta home />
      </main>
      <Footer />
      <ThemeSwitcher />
    </div>
  );
}
