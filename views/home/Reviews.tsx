"use client";

import { useRef, useState, type FormEvent, type RefObject } from "react";
import { CheckCircle2, ChevronDown, LoaderCircle, MessageSquareHeart, PenLine, Send, Star, X } from "lucide-react";
import { useCatalog } from "@/components/CatalogProvider";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ApiReview } from "@/lib/api";
import { sendReview, TOPICS } from "@/lib/consultation";
import { email } from "@/views/home/Contact";

const input =
  "w-full rounded-xl border border-border bg-background py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";
const field = `${input} mt-2 px-4`;
const labelClass = "block text-sm font-medium";

/**
 * Client reviews: the ones the team approved in the dashboard (lib/reviews.ts), and a button that
 * opens a short form to send one (POST /reviews). Without approved reviews only the invitation shows.
 */
export default function Reviews({ reviews: list }: { reviews: ApiReview[] }) {
  const { t } = useLang();
  const reviews = t.reviews;
  const dialog = useRef<HTMLDialogElement>(null);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-title"
      className="relative scroll-mt-12 py-20 sm:py-28 px-4 sm:px-6 border-b border-border"
    >
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          id="reviews-title"
          eyebrow={reviews.eyebrow}
          title={reviews.title}
          subtitle={reviews.subtitle}
        />

        {list.length > 0 && (
          // grid-cols-1 caps the column at the screen width; without it the one-line service pill widens the cards on phones.
          <ul className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-3">
            {list.map((review, index) => (
              <li key={review.uuid}>
                <Reveal delay={(index % 3) * 80} className="h-full">
                  <figure data-spotlight className="nash-surface-hover relative flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/50 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      {review.service ? (
                        <span className="inline-flex min-w-0 items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                          <span className="sr-only">{reviews.about}: </span>
                          <span className="truncate">{review.service}</span>
                        </span>
                      ) : <span />}
                      <Stars rating={review.rating} label={reviews.stars.replace("{n}", String(review.rating))} />
                    </div>

                    <blockquote className="mt-5 mb-6 leading-relaxed text-pretty" dir="auto">
                      <p className="whitespace-pre-line">{review.body}</p>
                    </blockquote>

                    <figcaption className="mt-auto flex items-center gap-3">
                      <span
                        aria-hidden="true"
                        className="grid size-10 shrink-0 place-items-center rounded-full bg-primary text-sm font-semibold text-primary-foreground"
                      >
                        {review.name.charAt(0)}
                      </span>
                      <span className="min-w-0">
                        <span className="block text-sm font-semibold">{review.name}</span>
                        {review.role && <span className="block text-xs text-muted-foreground">{review.role}</span>}
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            ))}
          </ul>
        )}

        <Reveal delay={120}>
          <div className="flex flex-col items-start gap-5 rounded-[1.75rem] border border-primary/40 bg-primary/5 p-6 sm:flex-row sm:items-center sm:justify-between sm:p-7">
            <div className="flex items-center gap-4">
              <span className="grid size-12 shrink-0 place-items-center rounded-2xl bg-primary text-primary-foreground">
                <MessageSquareHeart aria-hidden="true" className="size-5" />
              </span>
              <div>
                <p className="font-semibold">{reviews.share}</p>
                <p className="mt-1 text-sm text-muted-foreground">{reviews.shareText}</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => dialog.current?.showModal()}
              className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
            >
              <PenLine aria-hidden="true" className="size-4" />
              {reviews.write}
            </button>
          </div>
        </Reveal>
      </div>

      <ReviewDialog dialog={dialog} />
    </section>
  );
}

function Stars({ rating = 5, label }: { rating?: number; label: string }) {
  return (
    <div role="img" aria-label={label} className="flex shrink-0 items-center gap-0.5 text-primary">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} aria-hidden="true" className={`size-4 ${index < rating ? "fill-current" : "opacity-30"}`} />
      ))}
    </div>
  );
}

/** The backend's field names, and the form's. */
const FIELDS: Record<string, string> = { topic: "service", rating: "rating", name: "name", role: "role", body: "review" };

type Status = { state: "idle" | "sending" } | { state: "sent"; message: string } | { state: "error"; message: string; fields: Record<string, string> };

/**
 * The review form, in a modal so the section stays light. It sends the review to the backend
 * (sendReview), where it waits for the team's approval; when the backend cannot be reached it
 * opens an email draft instead.
 */
function ReviewDialog({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const { t, lang } = useLang();
  const { topics } = useCatalog();
  const reviews = t.reviews;
  const f = reviews.form;
  /** The dashboard's choices; the v2 copy with its known slugs if the backend was unreachable. */
  const choices = topics.length ? topics : t.contact.services.map((name, i) => ({ slug: TOPICS[i] ?? "other-matter", name }));

  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const shown = hover || rating;

  function close() {
    dialog.current?.close();
  }

  function reset() {
    setRating(0);
    setHover(0);
    setStatus({ state: "idle" });
  }

  function emailDraft(fields: FormData) {
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const chosen = choices.find(choice => choice.slug === value("service"))?.name ?? "";
    const body = [
      reviews.about + ": " + chosen,
      f.rating + ": " + "★".repeat(rating) + "☆".repeat(5 - rating) + ` (${rating}/5)`,
      f.name + ": " + value("name"),
      value("role") ? f.role + ": " + value("role") : null,
      "",
      value("review"),
    ].filter((line) => line !== null).join("\r\n");
    const subject = encodeURIComponent(`${f.subject} — ${chosen} — ${rating}/5`);
    window.location.href = `mailto:${email}?subject=${subject}&body=${encodeURIComponent(body)}`;
  }

  async function send(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status.state === "sending") return;
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    setStatus({ state: "sending" });
    const result = await sendReview({
      topic: value("service"),
      rating,
      name: value("name"),
      role: value("role"),
      body: value("review"),
      website: value("website"),
    }, lang);
    if (result.ok) {
      setStatus({ state: "sent", message: result.message || f.thanksText });
    } else if (result.reason === "invalid") {
      const errors = Object.fromEntries(Object.entries(result.fields).map(([key, text]) => [FIELDS[key] ?? key, text]));
      setStatus({ state: "error", message: result.message, fields: errors });
    } else if (result.reason === "busy") {
      setStatus({ state: "error", message: t.contact.later, fields: {} });
    } else {
      // The backend is not reachable from here: open the email draft instead.
      emailDraft(fields);
      setStatus({ state: "sent", message: f.thanksText });
    }
  }

  const fieldError = (name: string) => {
    const text = status.state === "error" ? status.fields[name] : undefined;
    return text ? <span id={`review-${name}-error`} className="mt-1.5 block text-xs font-medium text-primary">{text}</span> : null;
  };
  const invalid = (name: string) =>
    status.state === "error" && status.fields[name] ? { "aria-invalid": true, "aria-describedby": `review-${name}-error` } : {};

  return (
    <dialog
      ref={dialog}
      aria-labelledby="review-form-title"
      onClose={reset}
      // A click on the dimmed backdrop lands on the dialog itself, not on its content.
      onClick={(event) => event.target === event.currentTarget && close()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[1.75rem] border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="review-form-title" className="text-2xl font-semibold">{f.title}</h3>
            {status.state !== "sent" && <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>}
          </div>
          <button
            type="button"
            onClick={close}
            aria-label={reviews.close}
            className="grid size-9 shrink-0 place-items-center rounded-full border border-border transition-colors hover:border-primary hover:text-primary"
          >
            <X aria-hidden="true" className="size-4" />
          </button>
        </div>

        {status.state === "sent" ? (
          <div role="status" className="flex flex-col items-center py-8 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground">
              <CheckCircle2 aria-hidden="true" className="size-8" />
            </span>
            <p className="mt-5 text-xl font-semibold">{f.thanks}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{status.message}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-7 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {f.again}
            </button>
          </div>
        ) : (
          <form onSubmit={send} className="relative mt-6 flex flex-col gap-5" aria-busy={status.state === "sending"}>
            <label className={labelClass}>
              {f.service}
              <span className="relative mt-2 block">
                <select name="service" required defaultValue="" {...invalid("service")} className={`${input} cursor-pointer appearance-none ps-4 pe-10`}>
                  <option value="" disabled>{t.contact.choose}</option>
                  {choices.map(choice => <option key={choice.slug} value={choice.slug}>{choice.name}</option>)}
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-3.5 my-auto size-4 text-muted-foreground" />
              </span>
              {fieldError("service")}
            </label>

            <fieldset>
              <legend className="text-sm font-medium">{f.rating}</legend>
              <div className="mt-2 flex items-center gap-1" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label
                    key={n}
                    onMouseEnter={() => setHover(n)}
                    className="cursor-pointer rounded-lg p-0.5 has-focus-visible:outline-2 has-focus-visible:outline-primary"
                  >
                    <input
                      type="radio"
                      name="rating"
                      value={n}
                      required
                      checked={rating === n}
                      onChange={() => setRating(n)}
                      className="sr-only"
                    />
                    <span className="sr-only">{reviews.stars.replace("{n}", String(n))}</span>
                    <Star
                      aria-hidden="true"
                      className={`size-8 transition duration-200 motion-safe:hover:scale-110 ${
                        n <= shown ? "fill-current text-primary" : "text-muted-foreground/40"
                      }`}
                    />
                  </label>
                ))}
              </div>
              {fieldError("rating")}
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                {f.name}
                <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={120} className={field} {...invalid("name")} />
                {fieldError("name")}
              </label>
              <label className={labelClass}>
                {f.role} <span className="font-normal text-muted-foreground">({f.optional})</span>
                <input name="role" autoComplete="organization-title" maxLength={160} className={field} {...invalid("role")} />
                {fieldError("role")}
              </label>
            </div>

            <label className={labelClass}>
              {f.review}
              <textarea
                name="review"
                rows={4}
                required
                minLength={10}
                maxLength={2000}
                dir="auto"
                placeholder={f.placeholder}
                className={`${field} resize-none`}
                {...invalid("review")}
              />
              {fieldError("review")}
            </label>

            {/* The backend's bot trap: people never see or reach it, so it stays empty. */}
            <input name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="absolute inset-s-[-9999px] size-px opacity-0" />

            {status.state === "error" && (
              <p role="alert" className="rounded-2xl border border-primary/30 bg-primary/8 p-4 text-sm font-medium text-primary">{status.message}</p>
            )}

            <div>
              <button
                type="submit"
                disabled={status.state === "sending"}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 disabled:opacity-70"
              >
                {status.state === "sending" ? (
                  <><LoaderCircle aria-hidden="true" className="size-4 animate-spin" />{t.contact.sending}</>
                ) : (
                  <>{f.submit}<Send aria-hidden="true" className="size-4 rtl:-scale-x-100" /></>
                )}
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">{f.note}</p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
