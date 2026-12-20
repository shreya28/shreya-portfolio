"use client";

import { useState } from "react";
import { Check, Loader2, Send } from "lucide-react";
import { LIMITS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";

type Status = { state: "idle" | "submitting" | "success" } | { state: "error"; code: string };

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

export function ContactForm({ email }: { email: string }) {
  const [values, setValues] = useState<ContactInput>(empty);
  const [errors, setErrors] = useState<ContactErrors>({});
  const [status, setStatus] = useState<Status>({ state: "idle" });

  function update(k: keyof ContactInput, v: string) {
    setValues((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  }

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const found = validateContact(values);
    setErrors(found);
    if (Object.keys(found).length) {
      document.getElementById(`f-${Object.keys(found)[0]}`)?.focus();
      return;
    }
    const company = (new FormData(e.currentTarget).get("company") as string) ?? "";
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus({ state: "success" });
        setValues(empty);
      } else {
        if (data.fields) setErrors(data.fields);
        setStatus({ state: "error", code: data.error ?? "unknown" });
      }
    } catch {
      setStatus({ state: "error", code: "network" });
    }
  }

  if (status.state === "success") {
    return (
      <div className="fade-in flex flex-col items-start rounded-2xl border border-line bg-surface p-6" role="status">
        <span className="grid size-10 place-items-center rounded-full bg-accent-soft text-accent">
          <Check className="size-5" />
        </span>
        <p className="mt-4 text-lg font-semibold">Message sent.</p>
        <p className="mt-1 text-muted">Thanks for reaching out — I&apos;ll reply by email.</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-5 text-sm font-medium text-muted underline underline-offset-4 hover:text-fg"
        >
          Send another
        </button>
      </div>
    );
  }

  const errorText =
    status.state === "error"
      ? status.code === "not_configured"
        ? `The form isn't connected yet. Please email me directly at ${email}.`
        : status.code === "rate_limited"
          ? "Too many messages in a short time. Please try again in a few minutes."
          : status.code === "validation"
            ? "Please fix the highlighted fields."
            : `Something went wrong sending that. Please try again, or email ${email}.`
      : null;

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4 rounded-2xl border border-line bg-surface p-5 md:p-6">
      <div className="grid gap-4 sm:grid-cols-2">
        <Field id="name" label="Name" value={values.name} error={errors.name} onChange={update} autoComplete="name" max={LIMITS.name.max} />
        <Field id="email" label="Email" type="email" value={values.email} error={errors.email} onChange={update} autoComplete="email" max={LIMITS.email.max} />
      </div>
      <Field id="subject" label="Subject" value={values.subject} error={errors.subject} onChange={update} max={LIMITS.subject.max} />
      <Field id="message" label="Message" multiline value={values.message} error={errors.message} onChange={update} max={LIMITS.message.max} />

      {/* Honeypot: hidden from people, tempting to bots. */}
      <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

      {errorText && (
        <p role="alert" className="rounded-lg border border-line-strong bg-surface-2 px-3.5 py-2.5 text-sm">
          {errorText}
        </p>
      )}

      <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-xs text-subtle">Your details are used only to reply to you.</p>
        <button
          type="submit"
          disabled={status.state === "submitting"}
          className="inline-flex h-11 items-center justify-center gap-2 rounded-xl bg-fg px-5 text-sm font-medium text-bg transition-opacity disabled:opacity-60"
        >
          {status.state === "submitting" ? <Loader2 className="size-4 animate-spin" /> : <Send className="size-4" />}
          {status.state === "submitting" ? "Sending…" : "Send message"}
        </button>
      </div>
    </form>
  );
}

function Field({
  id,
  label,
  value,
  error,
  onChange,
  type = "text",
  multiline,
  autoComplete,
  max,
}: {
  id: keyof ContactInput;
  label: string;
  value: string;
  error?: string;
  onChange: (k: keyof ContactInput, v: string) => void;
  type?: string;
  multiline?: boolean;
  autoComplete?: string;
  max: number;
}) {
  const cls = `w-full rounded-xl border bg-bg px-3.5 text-[15px] text-fg outline-none transition-colors placeholder:text-subtle focus:border-accent ${
    error ? "border-red-400/70" : "border-line-strong"
  }`;
  const common = {
    id: `f-${id}`,
    name: id,
    value,
    maxLength: max,
    "aria-invalid": !!error || undefined,
    "aria-describedby": error ? `f-${id}-err` : undefined,
  };
  return (
    <div>
      <label htmlFor={`f-${id}`} className="mb-1.5 block text-sm font-medium">
        {label}
      </label>
      {multiline ? (
        <textarea {...common} rows={5} onChange={(e) => onChange(id, e.target.value)} className={`${cls} resize-y py-3`} />
      ) : (
        <input {...common} type={type} autoComplete={autoComplete} onChange={(e) => onChange(id, e.target.value)} className={`${cls} h-11`} />
      )}
      {error && (
        <p id={`f-${id}-err`} className="mt-1.5 text-sm text-red-400">
          {error}
        </p>
      )}
    </div>
  );
}
