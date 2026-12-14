import Registry from "@/app/services/real-estate-registry/Registry";
import catalogue from "@/lib/registry.json";
import { pageMetadata, StructuredData } from "@/lib/seo";

export const metadata = pageMetadata("en", "standalone");

export default function Page() {
  return (
    <>
      <StructuredData lang="en" registry={true} />
      <Registry data={catalogue.en} standalone />
    </>
  );
}
