import Home from "@/views/home/Home";
import { pageMetadata, StructuredData } from "@/lib/seo";

export const metadata = pageMetadata("ar", "home");

export default function Page() {
  return (
    <>
      <StructuredData lang="ar" registry={false} />
      <Home />
    </>
  );
}
