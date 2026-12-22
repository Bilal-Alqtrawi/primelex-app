import { api, ApiError, type ConsultationForm, type ReviewForm } from "./api";
import type { Lang, ServiceSlug } from "./routes";

const KEY = "primelex-consultation";

interface ConsultationRequest {
  slug?: ServiceSlug;
  /** The property type and service chosen on the detail page, if the visitor chose one. */
  message?: string;
  /** Position in `t.contact.services`, when the visitor chose one on the homepage cards. */
  service?: number;
}

/** Carries a selection made elsewhere to the contact page form. */
export function saveRequest(request: ConsultationRequest) {
  try {
    sessionStorage.setItem(KEY, JSON.stringify(request));
  } catch {}
}

/** Reads the saved selection once, so a later visit starts with an empty form. */
export function takeRequest(): ConsultationRequest | null {
  try {
    const saved = sessionStorage.getItem(KEY);
    sessionStorage.removeItem(KEY);
    return saved ? JSON.parse(saved) : null;
  } catch {
    return null;
  }
}

/**
 * The dashboard's topic slug for each choice of `t.contact.services` (Website Texts v2), by
 * position. The form shows the dashboard's list (useCatalog); this is its fallback when the
 * backend was unreachable at build time, and maps the positions other pages pass to the form.
 */
export const TOPICS = [
  "trademark-registration-portfolio-management",
  "oppositions-and-appeals",
  "copyright-content-protection",
  "ip-licensing-franchising-transactions",
  "projects-advisory",
  "construction-law",
  "litigation-and-dispute-resolution",
  "contracts-and-legal-advice",
  "saudi-market-entry",
  "technology-and-data-protection",
  "legal-translation",
  "other-matter",
] as const;

/** The topic of each service page's form. Intellectual property covers several, so it starts open. */
export const SERVICE_TOPICS: Partial<Record<ServiceSlug, string>> = {
  projects: "projects-advisory",
  "construction-law": "construction-law",
  litigation: "litigation-and-dispute-resolution",
  "market-entry": "saudi-market-entry",
};

export type SendResult =
  | { ok: true; message: string }
  /** 422: the backend's message, and one message per field (by the backend's field names). */
  | { ok: false; reason: "invalid"; message: string; fields: Record<string, string> }
  /** 429: this address sent too many requests this hour. */
  | { ok: false; reason: "busy"; retryAfter?: number }
  /** Not reachable: an origin the API refuses (localhost, previews), a network or server error. */
  | { ok: false; reason: "offline" };

// Submit once from the visitor's browser. Never substitute another topic after a 422.
async function submit(
  path: string,
  form: ConsultationForm | ReviewForm,
  lang: Lang,
): Promise<SendResult> {
  try {
    const { message } = await api<unknown>(path, lang, {
      method: "POST",
      body: JSON.stringify(form),
    });
    return { ok: true, message };
  } catch (error) {
    if (error instanceof ApiError && error.status === 422) {
      const fields = Object.fromEntries(
        Object.entries(error.errors).map(([key, list]) => [key, list[0]]),
      );
      return { ok: false, reason: "invalid", message: error.message, fields };
    }
    if (error instanceof ApiError && error.status === 429)
      return { ok: false, reason: "busy", retryAfter: error.retryAfter };
    return { ok: false, reason: "offline" };
  }
}

export const sendConsultation = (form: ConsultationForm, lang: Lang) =>
  submit("/consultation-requests", form, lang);
export const sendReview = (form: ReviewForm, lang: Lang) => submit("/reviews", form, lang);
