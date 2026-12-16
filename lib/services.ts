import type { Lang, ServiceSlug } from "./routes";
import construction from "./services/construction-law.json";
import intellectualProperty from "./services/intellectual-property.json";
import marketEntry from "./services/market-entry.json";
import registry from "./services/real-estate-registry.json";

export type Catalogue = (typeof registry)[Lang];
export type Service = Catalogue["groups"][number]["services"][number];

/** Server only: pages pass one language of one service to the client. */
export const SERVICES: Record<ServiceSlug, Record<Lang, Catalogue>> = {
  "intellectual-property": intellectualProperty,
  "construction-law": construction,
  "real-estate-registry": registry,
  "market-entry": marketEntry,
};
