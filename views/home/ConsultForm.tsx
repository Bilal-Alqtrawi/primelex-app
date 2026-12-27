"use client";

import { useEffect, useImperativeHandle, useRef, useState, type Ref, type RefObject } from "react";
import {
  ArrowUpRight,
  CalendarDays,
  Clock,
  FileCheck2,
  LoaderCircle,
  Mail,
  RotateCcw,
} from "lucide-react";
import { useLang } from "@/components/LanguageProvider";
import { useForm } from "react-hook-form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import type { ConsultationForm } from "@/lib/api";
import {
  accessibility,
  BotTrap,
  FormField,
  openDraft,
  showErrors,
  TopicField,
  useFormRules,
} from "./FormFields";
import { sendConsultation, SERVICE_TOPICS, takeRequest, TOPICS } from "@/lib/consultation";
import type { ServiceSlug } from "@/lib/routes";
import styles from "./Contact.module.css";

type Values = Required<Omit<ConsultationForm, "source">> & { code: string };
export type ConsultationHandle = {
  select: (topic: string, description: string) => void;
};

// Accept pasted phone formatting and Arabic or Persian digits without changing the caret.
const latin = (text: string) =>
  text.trim().replace(/[٠-٩۰-۹]/g, (d) => String(d.charCodeAt(0) & 0xf));
const nationalNumber = (value: string) => latin(value).replace(/[ ()-]/g, "");

interface ConsultFormProps {
  formRef?: Ref<ConsultationHandle>;
  /** Prefix for the element ids, so two forms can share a page. */
  id: string;
  /** Service whose page this form sits on; it starts chosen in the list. */
  slug?: ServiceSlug;
  /** Fill in what the visitor chose elsewhere (a service page, a review). Only the contact page does. */
  prefill?: boolean;
  /** The homepage hero version: shorter message box and tighter spacing. */
  compact?: boolean;
  className?: string;
}

const TYPE_MS = 45;
const ERASE_MS = 18;
const HOLD_MS = 1800;

/**
 * Types example requests into the empty message box as its placeholder, one after another,
 * like nash.ai's chat card. Stops for good once the visitor focuses the box or it has text,
 * pauses off screen, and does nothing under reduced motion or [data-lite].
 */
function useTypingExamples(
  box: RefObject<HTMLTextAreaElement | null>,
  examples: readonly string[],
) {
  useEffect(() => {
    const node = box.current;
    if (!node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let timer = 0;
    let visible = false;
    let stopped = false;
    let example = 0;
    let length = 0;
    let erasing = false;

    const stop = () => {
      stopped = true;
      clearTimeout(timer);
      node.placeholder = "";
    };
    const step = () => {
      if (stopped) return;
      if (node.value || document.activeElement === node) return stop();
      if (!visible || document.hidden || document.documentElement.hasAttribute("data-lite")) {
        timer = window.setTimeout(step, 500);
        return;
      }
      const text = examples[example];
      length += erasing ? -1 : 1;
      node.placeholder = text.slice(0, length) + (erasing ? "" : "|");
      let wait = erasing ? ERASE_MS : TYPE_MS;
      if (!erasing && length >= text.length) {
        node.placeholder = text;
        erasing = true;
        wait = HOLD_MS;
      } else if (erasing && length <= 0) {
        erasing = false;
        example = (example + 1) % examples.length;
        wait = 400;
      }
      timer = window.setTimeout(step, wait);
    };

    const observer = new IntersectionObserver(([entry]) => (visible = entry.isIntersecting));
    observer.observe(node);
    node.addEventListener("focus", stop);
    timer = window.setTimeout(step, 1200);
    return () => {
      clearTimeout(timer);
      observer.disconnect();
      node.removeEventListener("focus", stop);
      node.placeholder = "";
    };
  }, [box, examples]);
}

export default function ConsultForm({
  id,
  slug,
  prefill,
  compact,
  className = "",
  formRef,
}: ConsultFormProps) {
  const { t, lang } = useLang();
  const c = t.contact;
  const v = t.validation;
  const rules = useFormRules();
  const { choices, hasTopic } = rules;
  const initial = slug && SERVICE_TOPICS[slug];
  const [sent, setSent] = useState<{ message: string; email: string } | null>(null);
  const {
    register,
    handleSubmit,
    reset,
    setValue,
    setFocus,
    setError,
    formState: { errors, isSubmitting },
  } = useForm<Values>({
    mode: "onTouched",
    defaultValues: {
      full_name: "",
      company: "",
      email: "",
      code: "+966",
      phone: "",
      topic: initial && hasTopic(initial) ? initial : "",
      description: "",
      website: "",
    },
  });
  const emailRules = {
    ...rules.text(190),
    required: v.required,
    pattern: {
      value:
        /^(?!\.)(?!.*\.\.)[^\s@<>(),;:"]+(?<!\.)@(?:[\p{L}\d](?:[\p{L}\d-]*[\p{L}\d])?\.)+[\p{L}]{2,}$/u,
      message: v.email,
    },
  };
  const message = useRef<HTMLTextAreaElement>(null);
  const description = register("description", rules.text(5000));
  useTypingExamples(message, c.examples);

  function select(topic: string, text: string) {
    setSent(null);
    setValue("topic", hasTopic(topic) ? topic : "", {
      shouldValidate: !!topic,
    });
    setValue("description", text, { shouldValidate: true });
  }
  useImperativeHandle(formRef, () => ({ select }));

  useEffect(() => {
    if (!prefill) return;
    const request = takeRequest();
    if (!request) return;
    const topic =
      request.service !== undefined
        ? TOPICS[request.service]
        : request.slug && SERVICE_TOPICS[request.slug];
    setValue("topic", topic && hasTopic(topic) ? topic : "");
    setValue("description", request.message ?? "");
  }, [prefill, setValue, hasTopic]);

  async function send({ code, ...fields }: Values) {
    const label = choices.find((choice) => choice.slug === fields.topic)?.name ?? "";
    const phone = code + " " + fields.phone;
    const result = await sendConsultation(
      { ...fields, phone, source: window.location.pathname },
      lang,
    );
    if (result.ok) {
      reset();
      setSent({ message: result.message || c.sent, email: fields.email });
    } else if (result.reason === "offline") {
      setError("root.server", { message: v.offline });
      openDraft(c.subject + " — " + label, [
        c.name + ": " + fields.full_name,
        fields.company && c.company + ": " + fields.company,
        c.email + ": " + fields.email,
        c.phone + ": " + phone,
        label,
        fields.description,
      ]);
    } else {
      showErrors<Values>(
        result,
        setError,
        ["full_name", "company", "email", "phone", "topic", "description"],
        { later: c.later, retryAfter: v.retryAfter, invalid: v.invalid },
      );
    }
  }

  const Title = compact ? "h2" : "h3";

  return (
    <form
      noValidate
      className={`${styles.form} relative ${className}`}
      onSubmit={handleSubmit(send)}
      aria-labelledby={`${id}-title`}
      aria-busy={isSubmitting}
    >
      <Title
        id={`${id}-title`}
        className={`font-semibold text-start ${compact ? "text-lg sm:text-xl mb-5" : "text-xl sm:text-2xl mb-6"}`}
      >
        {c.form}
      </Title>
      <div inert={!!sent}>
        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-x-4 text-start ${compact ? "gap-y-4" : "gap-y-5"}`}
        >
          <FormField label={c.name} error={errors.full_name}>
            {(props) => (
              <Input
                {...props}
                {...register("full_name", rules.name)}
                autoComplete="name"
                required
                maxLength={120}
              />
            )}
          </FormField>
          <FormField label={c.company} optional={c.optional} error={errors.company}>
            {(props) => (
              <Input
                {...props}
                {...register("company", rules.text(160))}
                autoComplete="organization"
                maxLength={160}
              />
            )}
          </FormField>
          <FormField label={c.email} error={errors.email}>
            {(props) => (
              <Input
                {...props}
                type="email"
                autoComplete="email"
                dir="ltr"
                required
                maxLength={190}
                {...register("email", emailRules)}
              />
            )}
          </FormField>
          <Field data-invalid={!!(errors.code || errors.phone)}>
            <FieldLabel htmlFor={id + "-phone"}>{c.phone}</FieldLabel>
            <div dir="ltr" className="flex gap-2">
              <Input
                {...accessibility(id + "-code", errors.code)}
                type="tel"
                className="max-w-20 text-center"
                aria-label={c.code}
                autoComplete="tel-country-code"
                required
                {...register("code", {
                  required: v.required,
                  setValueAs: latin,
                  pattern: { value: /^\+[1-9]\d{0,2}$/, message: v.code },
                })}
              />
              <Input
                {...accessibility(id + "-phone", errors.phone)}
                type="tel"
                inputMode="tel"
                autoComplete="tel-national"
                required
                {...register("phone", {
                  required: v.required,
                  setValueAs: nationalNumber,
                  pattern: { value: /^\d{6,15}$/, message: v.phone },
                })}
              />
            </div>
            <FieldError id={id + "-code-error"}>{errors.code?.message}</FieldError>
            <FieldError id={id + "-phone-error"}>{errors.phone?.message}</FieldError>
          </Field>
          <TopicField
            className="sm:col-span-2"
            label={c.area}
            choices={choices}
            registration={register("topic", rules.topic)}
            error={errors.topic}
          />
          <FormField
            className="sm:col-span-2"
            label={c.message}
            optional={c.optional}
            error={errors.description}
          >
            {(props) => (
              <Textarea
                {...props}
                {...description}
                ref={(node) => {
                  description.ref(node);
                  message.current = node;
                }}
                rows={compact ? 2 : 4}
                maxLength={5000}
                dir="auto"
              />
            )}
          </FormField>
        </div>
        <BotTrap registration={register("website")} />
        <FieldError className="mt-4">{errors.root?.server?.message}</FieldError>
        <button
          type="submit"
          disabled={isSubmitting || !choices.length}
          className={`${compact ? "mt-5" : "mt-6"} flex w-full items-center justify-center gap-2 rounded-full bg-primary text-primary-foreground py-3.5 font-semibold text-sm disabled:opacity-70`}
        >
          {isSubmitting ? (
            <>
              <LoaderCircle aria-hidden="true" className="size-4 animate-spin" />
              {c.sending}
            </>
          ) : (
            <>
              {c.submit}
              <ArrowUpRight className="size-4 rtl:-scale-x-100" />
            </>
          )}
        </button>
        <p className="text-center text-xs leading-5 mt-3 text-muted-foreground">{c.note}</p>
        <a
          href="https://calendly.com/primelexlawyers-info/30min"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-4 flex w-full items-center justify-center gap-2 rounded-full border border-border py-3 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
        >
          <CalendarDays className="size-4" aria-hidden="true" />
          {c.book}
        </a>
      </div>
      {sent && (
        <Sent
          {...sent}
          compact={compact}
          onAgain={() => {
            setSent(null);
            requestAnimationFrame(() => setFocus("full_name"));
          }}
        />
      )}
    </form>
  );
}

/**
 * Covers the form once the request is sent: a check that draws itself, the backend's message,
 * where the reply goes, and the next steps in the v2 copy's own words. Takes focus, so screen
 * readers announce it, and gives the form back with "Send another request".
 */
function Sent({
  message,
  email: address,
  compact,
  onAgain,
}: {
  message: string;
  email: string;
  compact?: boolean;
  onAgain: () => void;
}) {
  const { t } = useLang();
  const c = t.contact;
  const panel = useRef<HTMLDivElement>(null);
  useEffect(() => panel.current?.focus(), []);
  const assessment = t.process.steps[1];
  return (
    <div ref={panel} role="status" tabIndex={-1} className={`${styles.sent} text-center`}>
      <span aria-hidden="true" className={styles.mark}>
        <svg viewBox="0 0 52 52">
          <path d="M15 27.5l7.5 7.5L38 18" />
        </svg>
      </span>
      <h3 className={`font-semibold ${compact ? "text-xl" : "text-2xl"}`}>{c.sentTitle}</h3>
      <p className="mt-2 max-w-sm text-sm leading-relaxed text-muted-foreground">{message}</p>
      {address && (
        <p className="mt-4 inline-flex max-w-full items-center gap-2 rounded-full border border-border bg-background/70 px-3.5 py-1.5 text-xs font-medium">
          <Mail aria-hidden="true" className="size-3.5 shrink-0 text-primary" />
          <span className="truncate">
            {c.replyTo.replace("{email}", "")}
            <bdi dir="ltr">{address}</bdi>
          </span>
        </p>
      )}
      <div className="mt-6 w-full max-w-sm text-start">
        <p className="text-xs font-semibold uppercase tracking-wider text-primary rtl:normal-case rtl:tracking-normal">
          {c.next}
        </p>
        <ol className="mt-3 grid gap-3 text-sm">
          <li className={styles.step} style={{ animationDelay: "550ms" }}>
            <Clock aria-hidden="true" className="size-4 shrink-0 text-primary" />
            <span>{t.hero.trust}</span>
          </li>
          <li className={styles.step} style={{ animationDelay: "700ms" }}>
            <FileCheck2 aria-hidden="true" className="size-4 shrink-0 text-primary" />
            <span>
              <strong className="font-semibold">{assessment.title}</strong> {assessment.desc}
            </span>
          </li>
        </ol>
      </div>
      <button
        type="button"
        onClick={onAgain}
        className="mt-7 inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary hover:text-primary"
      >
        <RotateCcw aria-hidden="true" className="size-4" />
        {c.again}
      </button>
    </div>
  );
}
