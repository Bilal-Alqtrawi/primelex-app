import type { ApiPracticeArea } from "./api";
import { type Lang, type ServiceSlug } from "./routes";
import projects from "./services/projects.json";
import litigation from "./services/litigation.json";
import construction from "./services/construction-law.json";
import intellectualProperty from "./services/intellectual-property.json";
import marketEntry from "./services/market-entry.json";
import registry from "./services/real-estate-registry.json";

type BaseOverview = (typeof projects)[Lang];
export type Overview = Omit<BaseOverview, "items"> & {
  items: (BaseOverview["items"][number] & { slug?: string })[];
};
export type Service = {
  slug?: string;
  originalIndex?: number;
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

// Stable IDs connect editorial text and form choices to dashboard rows across reorders.
const editorialIds: Partial<Record<ServiceSlug, string[]>> = {
  "market-entry": [
    "misa-investment-licensing",
    "company-formation",
    "branches-and-regional-headquarters",
    "employment-and-saudization",
    "commercial-permits",
    "corporate-governance",
    "distribution-and-agency",
    "joint-ventures",
    "cross-border-contracts",
  ],
  "intellectual-property": [
    "trademark-search-and-filing",
    "opposition-and-refusals",
    "renewals-and-portfolio-monitoring",
    "copyright-protection",
    "patents-and-industrial-designs",
    "trade-secrets-and-confidentiality",
    "licensing-and-franchising",
    "infringement-and-counterfeits",
    "ip-disputes",
  ],
};
export function withCatalog(
  slug: ServiceSlug,
  data: Catalogue | Overview,
  lang: Lang,
  area?: ApiPracticeArea,
): Catalogue | Overview {
  if (!area) return data;
  if ("items" in data) {
    return {
      ...data,
      items: area.groups.flatMap((group) =>
        group.services.map((service) => ({
          slug: service.slug,
          title: service.name,
          desc: service.tagline ?? "",
        })),
      ),
    };
  }
  const originals = data.groups.flatMap((group) => group.services);
  return {
    ...data,
    answers:
      slug === "market-entry" ? [0, 2, 3, 6, 7].map((i) => originals[i].description) : data.answers,
    groups: area.groups
      .filter((group) => group.services.length)
      .map((group) => ({
        title: group.name ?? "",
        services: group.services.map((service) => {
          const originalIndex = editorialIds[slug]?.indexOf(service.slug) ?? -1;
          const original = originals[originalIndex];
          const market = slug === "market-entry";
          const tagline =
            market && original && lang === "ar" && !/\p{Script=Arabic}/u.test(service.tagline ?? "")
              ? original.headline
              : service.tagline;
          return {
            headline: market ? tagline || original?.headline : undefined,
            steps: original?.steps,
            slug: service.slug,
            originalIndex,
            title: service.name,
            description: (market ? original?.description : tagline || original?.description) ?? "",
            cta: original?.cta ?? originals[0]?.cta ?? "",
          };
        }),
      })),
  };
}
