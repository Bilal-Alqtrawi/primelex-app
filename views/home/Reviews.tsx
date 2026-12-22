"use client";

import { useRef, useState, type RefObject } from "react";
import {
  CheckCircle2,
  LoaderCircle,
  MessageSquareHeart,
  PenLine,
  Send,
  Star,
  X,
} from "lucide-react";
import { useForm, useWatch } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { FieldError, FieldLegend, FieldSet } from "@/components/ui/field";
import { BotTrap, FormField, openDraft, showErrors, TopicField, useFormRules } from "./FormFields";
import { useLang } from "@/components/LanguageProvider";
import Reveal from "@/components/ui/Reveal";
import SectionHeading from "@/components/ui/SectionHeading";
import type { ApiReview, ReviewForm } from "@/lib/api";
import { sendReview } from "@/lib/consultation";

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
                  <figure
                    data-spotlight
                    className="nash-surface-hover relative flex h-full flex-col rounded-[1.75rem] border border-border bg-card p-6 transition-colors duration-300 hover:border-primary/50 sm:p-7"
                  >
                    <div className="flex items-center justify-between gap-3">
                      {review.service ? (
                        <span className="inline-flex min-w-0 items-center gap-2 rounded-full bg-primary/10 px-3 py-1.5 text-xs font-semibold text-primary">
                          <span className="sr-only">{reviews.about}: </span>
                          <span className="truncate">{review.service}</span>
                        </span>
                      ) : (
                        <span />
                      )}
                      <Stars
                        rating={review.rating}
                        label={reviews.stars.replace("{n}", String(review.rating))}
                      />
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
                        {review.role && (
                          <span className="block text-xs text-muted-foreground">{review.role}</span>
                        )}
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
        <Star
          key={index}
          aria-hidden="true"
          className={`size-4 ${index < rating ? "fill-current" : "opacity-30"}`}
        />
      ))}
    </div>
  );
}

type Values = Omit<Required<ReviewForm>, "rating"> & { rating: string };

function ReviewDialog({ dialog }: { dialog: RefObject<HTMLDialogElement | null> }) {
  const { t, lang } = useLang();
  const reviews = t.reviews;
  const f = reviews.form;
  const v = t.validation;
  const rules = useFormRules();
  const {
    register,
    control,
    handleSubmit,
    reset,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    mode: "onTouched",
    defaultValues: { topic: "", rating: "", name: "", role: "", body: "", website: "" },
  });
  const [hover, setHover] = useState(0);
  const [sent, setSent] = useState("");
  const rating = useWatch({ control, name: "rating" });
  const shown = hover || Number(rating);

  function close() {
    dialog.current?.close();
  }

  function clear() {
    reset();
    setHover(0);
    setSent("");
  }

  async function send(fields: Values) {
    const rating = Number(fields.rating);
    const result = await sendReview({ ...fields, rating }, lang);
    if (!dialog.current?.open) return;
    if (result.ok) {
      setSent(result.message || f.thanksText);
    } else if (result.reason === "offline") {
      const chosen = rules.choices.find((choice) => choice.slug === fields.topic)?.name;
      setError("root.server", { message: v.offline });
      openDraft(`${f.subject} — ${chosen} — ${rating}/5`, [
        reviews.about + ": " + chosen,
        f.rating + ": " + "★".repeat(rating) + "☆".repeat(5 - rating) + ` (${rating}/5)`,
        f.name + ": " + fields.name,
        fields.role && f.role + ": " + fields.role,
        fields.body,
      ]);
    } else {
      showErrors<Values>(result, setError, ["topic", "rating", "name", "role", "body"], {
        later: t.contact.later,
        retryAfter: v.retryAfter,
        invalid: v.invalid,
      });
    }
  }

  return (
    <dialog
      ref={dialog}
      aria-labelledby="review-form-title"
      onClose={clear}
      // A click on the dimmed backdrop lands on the dialog itself, not on its content.
      onClick={(event) => event.target === event.currentTarget && close()}
      className="m-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] max-w-lg overflow-y-auto rounded-[1.75rem] border border-border bg-card p-0 text-foreground shadow-2xl backdrop:bg-black/60 backdrop:backdrop-blur-sm"
    >
      <div className="p-6 sm:p-8">
        <div className="flex items-start justify-between gap-4">
          <div>
            <h3 id="review-form-title" className="text-2xl font-semibold">
              {f.title}
            </h3>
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
            <p className="mt-2 max-w-xs text-sm leading-relaxed text-muted-foreground">{sent}</p>
            <button
              type="button"
              onClick={clear}
              className="mt-7 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
            >
              {f.again}
            </button>
          </div>
        ) : (
          <form
            noValidate
            onSubmit={(event) => handleSubmit(send)(event)}
            className="relative mt-6 flex flex-col gap-5"
            aria-busy={isSubmitting}
          >
            <TopicField
              label={f.service}
              choices={rules.choices}
              registration={register("topic", rules.topic)}
              error={errors.topic}
            />

            <FieldSet data-invalid={!!errors.rating}>
              <FieldLegend variant="label">{f.rating}</FieldLegend>
              <div className="flex items-center gap-1" onMouseLeave={() => setHover(0)}>
                {[1, 2, 3, 4, 5].map((n) => (
                  <label
                    key={n}
                    onMouseEnter={() => setHover(n)}
                    className="cursor-pointer rounded-lg p-0.5 has-focus-visible:outline-2 has-focus-visible:outline-primary"
                  >
                    <input
                      type="radio"
                      {...register("rating", {
                        required: v.rating,
                        pattern: { value: /^[1-5]$/, message: v.rating },
                      })}
                      aria-describedby={errors.rating ? "review-rating-error" : undefined}
                      value={n}
                      required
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
              <FieldError id="review-rating-error">{errors.rating?.message}</FieldError>
            </FieldSet>

            <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
              <FormField label={f.name} error={errors.name}>
                {(props) => (
                  <Input
                    {...props}
                    {...register("name", rules.name)}
                    autoComplete="name"
                    required
                    maxLength={120}
                  />
                )}
              </FormField>
              <FormField label={f.role} optional={f.optional} error={errors.role}>
                {(props) => (
                  <Input
                    {...props}
                    {...register("role", rules.text(160))}
                    autoComplete="organization-title"
                    maxLength={160}
                  />
                )}
              </FormField>
            </div>
            <FormField label={f.review} error={errors.body}>
              {(props) => (
                <Textarea
                  {...props}
                  required
                  rows={4}
                  maxLength={2000}
                  dir="auto"
                  placeholder={f.placeholder}
                  {...register("body", {
                    ...rules.text(2000),
                    required: v.required,
                    minLength: { value: 10, message: v.review },
                  })}
                />
              )}
            </FormField>
            <BotTrap registration={register("website")} />
            <FieldError>{errors.root?.server?.message}</FieldError>
            <div>
              <button
                type="submit"
                disabled={isSubmitting || !rules.choices.length}
                className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-transform active:scale-95 disabled:opacity-70"
              >
                {isSubmitting ? (
                  <>
                    <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
                    {t.contact.sending}
                  </>
                ) : (
                  <>
                    {f.submit}
                    <Send aria-hidden="true" className="size-4 rtl:-scale-x-100" />
                  </>
                )}
              </button>
              <p className="mt-3 text-center text-xs leading-relaxed text-muted-foreground">
                {f.note}
              </p>
            </div>
          </form>
        )}
      </div>
    </dialog>
  );
}
