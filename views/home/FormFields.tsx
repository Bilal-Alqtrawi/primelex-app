"use client";

import { useCallback, useId, useMemo, type ReactNode } from "react";
import {
  type FieldError as ErrorInfo,
  type FieldValues,
  type Path,
  type UseFormRegisterReturn,
  type UseFormSetError,
} from "react-hook-form";
import { useCatalog } from "@/components/CatalogProvider";
import { useLang } from "@/components/LanguageProvider";
import { Field, FieldError, FieldLabel } from "@/components/ui/field";
import { NativeSelect, NativeSelectOption } from "@/components/ui/native-select";
import { TOPICS, type SendResult } from "@/lib/consultation";

export const email = "info@primelexlawyers.com";

export function useFormRules() {
  const { t } = useLang();
  const { topics } = useCatalog();
  const v = t.validation;
  const choices = useMemo(
    () => topics ?? t.contact.services.map((name, i) => ({ name, slug: TOPICS[i] })),
    [topics, t.contact.services],
  );
  const hasTopic = useCallback(
    (slug: string) => choices.some((choice) => choice.slug === slug),
    [choices],
  );
  const text = (max: number) => ({
    setValueAs: (value: string) => value.trim(),
    maxLength: { value: max, message: v.limit.replace("{n}", String(max)) },
  });
  return {
    choices,
    hasTopic,
    text,
    name: {
      ...text(120),
      required: v.required,
      pattern: {
        value: /^(?=.*\p{L})[\p{L}\p{M}\p{Pd}\p{Zs}.'’·\u200c\u200d]+$/u,
        message: v.name,
      },
    },
    topic: { required: v.topic, validate: (slug: string) => hasTopic(slug) || v.topic },
  };
}

/** The API and registered controls share names. Never pass arbitrary response keys to RHF. */
export function showErrors<T extends FieldValues>(
  result: Extract<SendResult, { reason: "invalid" | "busy" }>,
  setError: UseFormSetError<T>,
  names: Path<T>[],
  messages: { later: string; retryAfter: string; invalid: string },
) {
  if (result.reason === "busy") {
    setError("root.server", {
      message: result.retryAfter
        ? messages.retryAfter.replace("{n}", String(result.retryAfter))
        : messages.later,
    });
    return;
  }
  let focus = true;
  for (const name of names) {
    const message = result.fields[name];
    if (!message) continue;
    setError(name, { type: "server", message }, { shouldFocus: focus });
    focus = false;
  }
  if (focus) setError("root.server", { message: result.message || messages.invalid });
}

export function accessibility(id: string, error?: ErrorInfo) {
  return { id, "aria-invalid": !!error, "aria-describedby": error ? id + "-error" : undefined };
}

export function FormField({
  label,
  optional,
  error,
  children,
  className,
}: {
  label: string;
  optional?: string;
  error?: ErrorInfo;
  children: (props: ReturnType<typeof accessibility>) => ReactNode;
  className?: string;
}) {
  const id = useId();
  return (
    <Field data-invalid={!!error} className={className}>
      <FieldLabel htmlFor={id}>
        {label}
        {optional && <span className="font-normal text-muted-foreground">({optional})</span>}
      </FieldLabel>
      {children(accessibility(id, error))}
      <FieldError id={id + "-error"}>{error?.message}</FieldError>
    </Field>
  );
}

export function TopicField({
  label,
  choices,
  registration,
  error,
  className,
}: {
  label: string;
  choices: { slug: string; name: string }[];
  registration: UseFormRegisterReturn<"topic">;
  error?: ErrorInfo;
  className?: string;
}) {
  const { t } = useLang();
  return (
    <FormField label={label} error={error} className={className}>
      {(props) => (
        <NativeSelect disabled={!choices.length} required {...props} {...registration}>
          <NativeSelectOption value="" disabled>
            {choices.length ? t.contact.choose : t.validation.noTopics}
          </NativeSelectOption>
          {choices.map(({ slug, name }) => (
            <NativeSelectOption key={slug} value={slug}>
              {name}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      )}
    </FormField>
  );
}

export function BotTrap({ registration }: { registration: UseFormRegisterReturn<"website"> }) {
  return (
    <input
      {...registration}
      tabIndex={-1}
      autoComplete="off"
      aria-hidden="true"
      className="absolute inset-s-[-9999px] size-px opacity-0"
    />
  );
}

export function openDraft(subject: string, lines: string[]) {
  window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.filter(Boolean).join("\r\n"))}`;
}
