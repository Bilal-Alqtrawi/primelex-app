import { cacheLife, cacheTag } from "next/cache";
import { api, type ApiLogo } from "./api";
import type { Lang } from "./routes";

/**
 * The client logos of the homepage strip (GET /logos), in the order the team set in the dashboard.
 * An empty list, or an unreachable backend, leaves the strip showing the client groups as text.
 */
export async function loadLogos(lang: Lang): Promise<ApiLogo[]> {
  "use cache";
  cacheTag("logos");
  cacheLife({ stale: 300, revalidate: 300, expire: 3600 });
  try {
    return (await api<ApiLogo[]>("/logos", lang)).data;
  } catch (error) {
    console.error("Logos could not be loaded", error);
    return [];
  }
}
