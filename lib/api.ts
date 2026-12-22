import type { Lang } from "./routes";

export const API_URL = process.env.NEXT_PUBLIC_API_URL;

/**
 * Where requests go. The API only answers browsers on the production origin, so in development the
 * browser's requests (the forms) go through the dev server's /backend proxy (next.config.ts), from
 * the same origin. The server, and production browsers, call the API directly.
 */
export const DEV_PROXY = "/backend";
const base = () =>
  process.env.NODE_ENV === "development" && typeof window !== "undefined" ? DEV_PROXY : API_URL;

interface Envelope<T> {
  error: boolean;
  message: string;
  data: T;
  /** Only on a 422: the messages of each invalid field. */
  errors?: Record<string, string[]>;
}

export class ApiError extends Error {
  constructor(
    public status: number,
    message: string,
    /** Field messages of a 422. */
    public errors: Record<string, string[]> = {},
    /** Seconds to wait, on a 429. */
    public retryAfter?: number,
  ) {
    super(message);
  }
}

export async function api<T>(
  path: string,
  lang: Lang,
  init: RequestInit = {},
): Promise<{ data: T; message: string }> {
  const response = await fetch(`${base()}/api/v1${path}`, {
    ...init,
    headers: {
      Accept: "application/json",
      "app-language": lang,
      ...(init.body ? { "Content-Type": "application/json" } : {}),
      ...init.headers,
    },
  });
  // A 500 keeps Laravel's own shape, and a proxy error may not be JSON at all.
  const answer = (await response
    .json()
    .catch(() => null)) as Envelope<T> | null;
  if (!response.ok || !answer || answer.error) {
    throw new ApiError(
      response.status,
      answer?.message || "Request failed",
      answer?.errors,
      Number(response.headers.get("Retry-After")) || undefined,
    );
  }
  return { data: answer.data, message: answer.message };
}

// ---- Articles

export type ApiArticleBlock =
  | { type: "paragraph"; text: string }
  | { type: "points"; items: string[] }
  | { type: "note"; text: string };

export interface ApiArticleSummary {
  slug: string;
  title: string;
  excerpt: string;
  category: { slug: string; name: string } | null;
  cover_url: string | null;
  cover_alt: string | null;
  author: string;
  is_featured: boolean;
  /** ISO 8601, UTC. */
  published_at: string;
  updated_at: string;
  reading_minutes: number;
}

export interface ApiArticle extends ApiArticleSummary {
  content: {
    intro: string[];
    sections: { heading: string; blocks: ApiArticleBlock[] }[];
  } | null;
  body: string;
  related: ApiArticleSummary[];
}

export interface ApiArticlesPage {
  items: ApiArticleSummary[];
  meta: {
    current_page: number;
    last_page: number;
    per_page: number;
    total: number;
  };
  /** Left out of `items`. Always null when searching. */
  featured: ApiArticleSummary | null;
}

// ---- Catalog

export interface ApiService {
  slug: string;
  name: string;
  group: string | null;
  tagline: string | null;
}

export interface ApiPracticeArea {
  slug: string;
  name: string;
  short_name: string;
  summary: string | null;
  services_count: number;
  groups: { name: string | null; services: ApiService[] }[];
}

// ---- Reviews

/** GET /reviews: approved reviews, newest first. */
export interface ApiReview {
  uuid: string;
  /** The name of the "Area of need" the review is about, in the language asked. */
  service: string | null;
  /** 1 to 5. */
  rating: number;
  name: string;
  role: string | null;
  /** Plain text, in the language the reviewer wrote; not translated. */
  body: string;
  published_at: string;
}

export interface ReviewForm {
  topic: string;
  rating: number;
  name: string;
  body: string;
  role?: string;
  /** The bot trap, as on the consultation form. */
  website?: string;
}

// ---- Logos and forms

export interface ApiLogo {
  uuid: string;
  title: string | null;
  image_url: string;
}

export interface EnquiryTopic {
  slug: string;
  name: string;
}

export interface ConsultationForm {
  full_name: string;
  email: string;
  phone: string;
  topic: string;
  company?: string;
  description?: string;
  /** The page the form was sent from. */
  source?: string;
  /** The bot trap: what the hidden input holds, empty for a person. */
  website?: string;
}
