"use client";

import { useState } from "react";
import { X } from "lucide-react";
import { useLang } from "@/components/LanguageProvider";

interface ConsultationModalProps {
  registrySubject?: string;
  open: boolean;
  onClose: () => void;
}

export default function ConsultationModal({
  open,
  onClose,
  registrySubject,
}: ConsultationModalProps) {
  const [submitted, setSubmitted] = useState(false);
  const { t } = useLang();

  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="modalTitle"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="nash-card nash-glow-border rounded-3xl w-full max-w-md p-6 sm:p-7 relative">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-5 end-5 p-1.5 rounded-full border border-border text-muted-foreground hover:text-foreground"
        >
          <X className="w-4 h-4" />
        </button>

        <p className="nash-eyebrow">{t.modal.eyebrow}</p>
        <h3 id="modalTitle" className="mt-1.5 text-xl font-semibold">
          {registrySubject ? t.registry.title : t.modal.title}
        </h3>

        <form
          className="mt-5 space-y-3.5"
          onSubmit={(e) => {
            e.preventDefault();
            if (registrySubject) {
              const form = new FormData(e.currentTarget);
              const service = e.currentTarget.querySelector("select")?.selectedOptions[0].text ?? registrySubject;
              const body = [form.get("name"), form.get("email"), service].join("\n");
              window.location.href = `mailto:advisory@primelexlawyers.com?subject=${encodeURIComponent(service)}&body=${encodeURIComponent(body)}`;
              return;
            }
            setSubmitted(true);
          }}
        >
          <div>
            <label
              htmlFor="clientName"
              className="block text-xs font-medium mb-1"
            >
              {t.modal.nameLabel}
            </label>
            <input
              id="clientName"
              name="name"
              type="text"
              required
              placeholder={t.modal.namePlaceholder}
              className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-transparent text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="clientEmail"
              className="block text-xs font-medium mb-1"
            >
              {t.modal.emailLabel}
            </label>
            <input
              id="clientEmail"
              name="email"
              type="email"
              required
              placeholder="name@company.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-transparent text-sm outline-none focus:border-primary"
            />
          </div>

          <div>
            <label
              htmlFor="practiceSelect"
              className="block text-xs font-medium mb-1"
            >
              {t.modal.practiceLabel}
            </label>
            <select
              defaultValue={registrySubject ? "registry" : "ip"}
              id="practiceSelect"
              className="w-full px-3.5 py-2.5 rounded-xl border border-border bg-card text-foreground text-sm outline-none focus:border-primary"
            >
              {registrySubject && <option value="registry">{registrySubject}</option>}
              <option value="ip">{t.practice.pillars.ip.title}</option>
              <option value="construction">
                {t.practice.pillars.construction.title}
              </option>
              <option value="entry">{t.practice.pillars.entry.title}</option>
            </select>
          </div>

          <button
            type="submit"
            className="w-full mt-2 py-2.5 rounded-full text-sm font-semibold bg-primary text-primary-foreground transition-transform active:scale-95"
          >
            {registrySubject ? t.registry.email : t.modal.submit}
          </button>
        </form>

        {submitted && (
          <div className="mt-4 p-3.5 rounded-xl border border-primary/45 bg-primary/15 text-xs">
            {t.modal.success}
          </div>
        )}
      </div>
    </div>
  );
}
