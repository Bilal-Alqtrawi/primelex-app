import type { ApiPracticeArea } from "./api";
import { MAIN_SERVICES, type Lang, type ServiceSlug } from "./routes";
import projects from "./services/projects.json";
import litigation from "./services/litigation.json";
import construction from "./services/construction-law.json";
import intellectualProperty from "./services/intellectual-property.json";
import marketEntry from "./services/market-entry.json";
import registry from "./services/real-estate-registry.json";

export type Overview = (typeof projects)[Lang];
export type Service = {
  title: string;
  headline?: string;
  description: string;
  steps?: string[];
  cta: string;
};

export type Catalogue = Omit<(typeof registry)[Lang], "groups" | "help" | "bookingNote"> & {
  name?: string;
  groups: { title: string; services: Service[] }[];
  help?: string;
  bookingNote?: string;
  bookingCta?: string;
  answers?: string[];
  why?: string;
  reasons?: string[];
};

/** Server only: pages pass one language of one service to the client. */
export const SERVICES: Record<ServiceSlug, Record<Lang, Catalogue | Overview>> = {
  projects,
  litigation,
  "intellectual-property": intellectualProperty,
  "construction-law": construction,
  "real-estate-registry": registry,
  "market-entry": marketEntry,
};

/**
 * A main service page with its services from the backend (the practice area of the same slug):
 * names, groups and descriptions come from the dashboard, the rest of the page (hero, steps, FAQ)
 * from the files above. Without that area, or with no service in it, the page keeps its own list.
 */
export function withCatalog(slug: ServiceSlug, data: Catalogue | Overview, area?: ApiPracticeArea): Catalogue | Overview {
  const count = area?.groups.reduce((sum, group) => sum + group.services.length, 0) ?? 0;
  if (!area || !count || !(MAIN_SERVICES as readonly string[]).includes(slug)) return data;
  if ("items" in data) {
    return { ...data, items: area.groups.flatMap(group => group.services.map(service => ({ title: service.name, desc: service.tagline ?? "" }))) };
  }
  const cta = data.groups[0]?.services[0]?.cta ?? "";
  return {
    ...data,
    groups: area.groups.map(group => ({
      title: group.name ?? "",
      services: group.services.map(service => ({ title: service.name, description: service.tagline ?? "", cta })),
    })),
  };
}
