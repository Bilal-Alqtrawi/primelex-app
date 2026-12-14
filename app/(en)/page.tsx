import Home from "@/views/home/Home";
import { pageMetadata, StructuredData } from "@/lib/seo";

export const metadata = pageMetadata("en", "home");

export default function Page() {
  return (
    <>
      <StructuredData lang="en" registry={false} />
      <Home />
    </>
  );
}
