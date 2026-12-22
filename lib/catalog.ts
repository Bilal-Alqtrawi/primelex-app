import {
  api,
  ApiError,
  type ApiServiceDetail,
  type ApiPracticeArea,
  type EnquiryTopic,
} from "./api";
import type { Lang } from "./routes";

/**
 * The practice areas with their services (GET /practice-areas), in the team's order. Switched-off
 * areas, such as the registry until launch, are left out by the backend. Null if it is unreachable:
 * the site then shows the v2 content of its own files.
 */
export async function loadAreas(lang: Lang): Promise<ApiPracticeArea[] | null> {
  try {
    return (await api<ApiPracticeArea[]>("/practice-areas", lang)).data;
  } catch (error) {
    console.error("Catalog: the practice areas could not be loaded", error);
    return null;
  }
}

/** The "Service needed" choices of the forms (GET /enquiry-topics). Null if unreachable. */
export async function loadTopics(lang: Lang): Promise<EnquiryTopic[] | null> {
  try {
    return (await api<EnquiryTopic[]>("/enquiry-topics", lang)).data;
  } catch (error) {
    console.error("Catalog: the enquiry topics could not be loaded", error);
    return null;
  }
}

/** A missing area is disabled. During an outage try the area index, then editorial copy. */
export async function loadArea(lang: Lang, slug: string) {
  try {
    return (await api<ApiPracticeArea>("/practice-areas/" + encodeURIComponent(slug), lang)).data;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    const areas = await loadAreas(lang);
    return areas === null ? undefined : (areas.find((area) => area.slug === slug) ?? null);
  }
}

export async function loadServiceBody(lang: Lang, slug: string) {
  try {
    return (await api<ApiServiceDetail>("/services/" + encodeURIComponent(slug), lang)).data.body;
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) return null;
    throw error;
  }
}
