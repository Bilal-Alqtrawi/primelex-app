import type { ServiceSlug } from "./routes";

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
