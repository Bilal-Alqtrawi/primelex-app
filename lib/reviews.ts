import { api, type ApiReview } from "./api";
import type { Lang } from "./routes";

/**
 * Client reviews the team approved in the dashboard (GET /reviews), newest first. A review sent
 * from the site shows here only after approval. Empty if there are none or the backend is unreachable.
 */
export async function loadReviews(lang: Lang): Promise<ApiReview[]> {
  try {
    return (await api<ApiReview[]>("/reviews?limit=6", lang)).data;
  } catch (error) {
    console.error("Reviews could not be loaded", error);
    return [];
  }
}
