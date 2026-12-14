import Registry from "@/app/services/real-estate-registry/Registry";
import catalogue from "@/lib/registry.json";
import { pageMetadata, StructuredData } from "@/lib/seo";

export const metadata = pageMetadata("ar", "standalone");

export default function Page() {
  return (
    <>
      <StructuredData lang="ar" registry={true} />
      <Registry data={catalogue.ar} standalone />
    </>
  );
}
