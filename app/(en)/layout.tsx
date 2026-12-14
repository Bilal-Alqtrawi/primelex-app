import SiteLayout from "@/app/SiteLayout";

export default function Layout({ children }: { children: React.ReactNode }) {
  return <SiteLayout lang="en">{children}</SiteLayout>;
}
