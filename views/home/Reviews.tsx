"use client";

import { useRef, useState, type FormEvent, type RefObject } from "react";
import {
  CheckCircle2,
  ChevronDown,
  Ellipsis,
  Globe,
  HardHat,
  Landmark,
  LayoutGrid,
  MessageSquareHeart,
  PenLine,
  Send,
  Star,
  X,
  type LucideIcon,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import { email } from "@/views/home/Contact";
import { ICONS } from "@/views/home/ServiceCards";

/** Same order as `t.contact.services`: the nine service cards, then registry, construction, market entry and "other". */
const SERVICE_ICONS: LucideIcon[] = [...ICONS, Landmark, HardHat, Globe, Ellipsis];
/** In `t.contact.services`, the first eight are intellectual property and the last is "other". */
const IP_COUNT = 8;

const input =
  "w-full rounded-xl border border-border bg-background py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/70 focus:border-primary";
const field = `${input} mt-2 px-4`;
const labelClass = "block text-sm font-medium";

/** Client reviews: published quotes, and a button that opens a short form to add one. */
export default function Reviews() {
  const { t } = useLang();
  const reviews = t.reviews;
  const dialog = useRef<HTMLDialogElement>(null);
  const fiveStars = reviews.stars.replace("{n}", "5");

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

        {/* grid-cols-1 caps the column at the screen width; without it the one-line service pill widens the cards on phones. */}
        <ul className="grid grid-cols-1 gap-5 md:grid-cols-3">
          {reviews.list.map((review, index) => {
            const ServiceIcon = SERVICE_ICONS[review.service];
            return (
              <li key={review.name}>
                <Reveal delay={index * 80} className="h-full">
                  <figure data-spotlight className="nash-surface-hover relative flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/50 sm:p-7">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex min-w-0 items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                        <ServiceIcon aria-hidden="true" className="size-3.5 shrink-0" />
                        <span className="sr-only">{reviews.about}: </span>
                        <span className="truncate">{t.contact.services[review.service]}</span>
                      </span>
                      <Stars label={fiveStars} />
                    </div>

                    <blockquote className="mt-5 mb-6 leading-relaxed text-pretty">
                      <p>{review.quote}</p>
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
                        <span className="block text-xs text-muted-foreground">{review.role}</span>
                      </span>
                    </figcaption>
                  </figure>
                </Reveal>
              </li>
            );
          })}
        </ul>

        <Reveal delay={120} className="mt-5">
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

function Stars({ label }: { label: string }) {
  return (
    <div role="img" aria-label={label} className="flex shrink-0 items-center gap-0.5 text-primary">
      {Array.from({ length: 5 }, (_, index) => (
        <Star key={index} aria-hidden="true" className="size-4 fill-current" />
      ))}
    </div>
  );
}

/**
 * The review form, in a modal so the section stays light.
 * With no backend, the review goes out as an email draft for the team to confirm and publish.
 */
function ReviewDialog({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const { t } = useLang();
  const reviews = t.reviews;
  const f = reviews.form;
  const services = t.contact.services;
  const otherIndex = services.length - 1;

  const [service, setService] = useState("");
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [sent, setSent] = useState(false);
  const shown = hover || rating;
  const isOther = service === String(otherIndex);
  const ServiceIcon = service ? SERVICE_ICONS[Number(service)] : LayoutGrid;

  function close() {
    dialog.current?.close();
  }

  function reset() {
    setService("");
    setRating(0);
    setHover(0);
    setSent(false);
  }

  function prepareEmail(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const fields = new FormData(event.currentTarget);
    const value = (key: string) => String(fields.get(key) ?? "").trim();
    const chosen = isOther && value("other") ? `${services[otherIndex]}: ${value("other")}` : services[Number(service)];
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
    setSent(true);
  }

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
            {!sent && <p className="mt-1.5 text-sm text-muted-foreground">{f.text}</p>}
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

        {sent ? (
          <div role="status" className="flex flex-col items-center py-8 text-center">
            <span className="grid size-16 place-items-center rounded-full bg-primary text-primary-foreground">
              <CheckCircle2 aria-hidden="true" className="size-8" />
            </span>
            <p className="mt-5 text-xl font-semibold">{f.thanks}</p>
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{f.thanksText}</p>
            <button
              type="button"
              onClick={reset}
              className="mt-7 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {f.again}
            </button>
          </div>
        ) : (
          <form onSubmit={prepareEmail} className="mt-6 flex flex-col gap-5">
            <label className={labelClass}>
              {f.service}
              <span className="relative mt-2 block">
                <span className="pointer-events-none absolute inset-y-0 start-2 my-auto grid size-8 place-items-center rounded-lg bg-primary/10 text-primary">
                  <ServiceIcon aria-hidden="true" className="size-4" />
                </span>
                <select
                  name="service"
                  required
                  value={service}
                  onChange={(event) => setService(event.target.value)}
                  className={`${input} cursor-pointer appearance-none ps-12 pe-10 ${service ? "" : "text-muted-foreground"}`}
                >
                  <option value="" disabled>{t.contact.choose}</option>
                  <optgroup label={f.ip}>
                    {services.slice(0, IP_COUNT).map((name, index) => (
                      <option key={name} value={index}>{name}</option>
                    ))}
                  </optgroup>
                  <optgroup label={f.more}>
                    {services.slice(IP_COUNT, otherIndex).map((name, index) => (
                      <option key={name} value={IP_COUNT + index}>{name}</option>
                    ))}
                  </optgroup>
                  <option value={otherIndex}>{services[otherIndex]}</option>
                </select>
                <ChevronDown aria-hidden="true" className="pointer-events-none absolute inset-y-0 end-3.5 my-auto size-4 text-muted-foreground" />
              </span>
            </label>

            {isOther && (
              <label className={labelClass}>
                {f.other}
                <input name="other" required pattern=".*\S.*" maxLength={80} placeholder={f.otherPlaceholder} className={field} />
              </label>
            )}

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
            </fieldset>

            <div className="grid gap-5 sm:grid-cols-2">
              <label className={labelClass}>
                {f.name}
                <input name="name" autoComplete="name" required pattern=".*\S.*" maxLength={80} className={field} />
              </label>
              <label className={labelClass}>
                {f.role} <span className="font-normal text-muted-foreground">({f.optional})</span>
                <input name="role" autoComplete="organization-title" maxLength={100} className={field} />
              </label>
            </div>

            <label className={labelClass}>
              {f.review}
              <textarea
                name="review"
                rows={4}
                required
                minLength={10}
                maxLength={600}
                dir="auto"
                placeholder={f.placeholder}
                className={`${field} resize-none`}
              />
            </label>

            <div>
              <button
                type="submit"
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-95"
              >
                {f.submit}
                <Send aria-hidden="true" className="size-4 rtl:-scale-x-100" />
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">{f.note}</p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
