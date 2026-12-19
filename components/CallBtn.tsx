import { Phone } from "lucide-react";
import type { Lang } from "@/lib/routes";

/** Floating call button, stacked above WhatsAppBtn. `call-pulse` (globals.css) sends rings out of it and shakes the handset. */
export default function CallBtn({ lang }: { lang: Lang }) {
  return (
    <a
      href="tel:+966530028660"
      aria-label={lang === "ar" ? "اتصل بنا" : "Call us"}
      className="call-pulse fixed bottom-35 end-5 z-40 grid size-12 place-items-center rounded-full bg-primary text-primary-foreground shadow-[0_10px_28px_-8px_var(--primary)] ring-1 ring-white/15 motion-safe:transition motion-safe:duration-200 motion-safe:hover:-translate-y-1 hover:shadow-[0_14px_32px_-8px_var(--primary)] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-primary"
    >
      <Phone aria-hidden="true" className="size-5.5 fill-current" strokeWidth={1.5} />
    </a>
  );
}
