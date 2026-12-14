import { Cairo } from "next/font/google";
import SiteLayout from "@/app/SiteLayout";

const cairo = Cairo({ variable: "--font-arabic", subsets: ["arabic"], display: "swap" });

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="ar" font={cairo.variable}>{children}</SiteLayout>;
}
