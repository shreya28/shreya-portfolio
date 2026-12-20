"use client";

import { useId, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownToLine, ArrowUpRight, Check, CircleAlert, CircleCheck, Copy, LoaderCircle, Mail, Send } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { SectionLabel } from "@/components/ui/SectionHeading";
import { LinkButton } from "@/components/ui/Button";
import { GithubIcon, LinkedinIcon } from "@/components/ui/BrandIcons";
import { site } from "@/content/site";
import { LIMITS, validateContact, type ContactErrors, type ContactInput } from "@/lib/contact";

type Status = { state: "idle" } | { state: "submitting" } | { state: "success" } | { state: "error"; code: string };

const empty: ContactInput = { name: "", email: "", subject: "", message: "" };

function errorCopy(code: string) {
  if (code === "not_configured") {
    return site.email
      ? `The contact form isn't connected yet — please email ${site.email} directly.`
      : site.linkedin || site.github
        ? "The contact form isn't connected yet. Please reach out through one of the links on this page."
        : "The contact form isn't connected yet. Please try again later.";
  }
  if (code === "rate_limited") return "Too many messages in a short time — please try again in a few minutes.";
  if (code === "network") return "Couldn't reach the server. Check your connection and try again.";
  return "Something went wrong sending your message. Please try again.";
}

function Field({
  label,
  name,
  value,
  error,
  onChange,
  onBlur,
  type = "text",
  textarea,
  autoComplete,
  maxLength,
}: {
  label: string;
  name: keyof ContactInput;
  value: string;
  error?: string;
  onChange: (v: string) => void;
  onBlur: () => void;
  type?: string;
  textarea?: boolean;
  autoComplete?: string;
  maxLength: number;
}) {
  const id = useId();
  const errId = `${id}-err`;
  const cls = `peer w-full rounded-lg border bg-ink-900/70 px-4 text-[15px] text-fg placeholder:text-subtle transition-[border-color,background-color] duration-300 focus:bg-ink-900 focus:outline-none ${
    error ? "border-[#ff8a8a]/60 focus:border-[#ff8a8a]" : "border-line hover:border-line-strong focus:border-cyan focus:shadow-[0_0_0_3px_rgba(0,245,255,0.12)]"
  }`;
  const common = {
    id,
    name,
    value,
    maxLength,
    autoComplete,
    "aria-invalid": Boolean(error) || undefined,
    "aria-describedby": error ? errId : undefined,
    onBlur,
  };
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
        {label}
      </label>
      {textarea ? (
        <textarea {...common} rows={6} onChange={(e) => onChange(e.target.value)} className={`${cls} resize-y py-3.5 leading-relaxed`} />
      ) : (
        <input {...common} type={type} onChange={(e) => onChange(e.target.value)} className={`${cls} h-12`} />
      )}
      <AnimatePresence initial={false}>
        {error && (
          <motion.p
            id={errId}
            initial={{ opacity: 0, y: -4 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-2 flex items-center gap-1.5 text-[13px] text-[#ff9c9c]"
          >
            <CircleAlert className="size-3.5 shrink-0" aria-hidden />
            {error}
          </motion.p>
        )}
      </AnimatePresence>
    </div>
  );
}

function ContactForm() {
  const [values, setValues] = useState<ContactInput>(empty);
  const [touched, setTouched] = useState<Partial<Record<keyof ContactInput, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<Status>({ state: "idle" });
  const [honeypot, setHoneypot] = useState("");

  const errors: ContactErrors = validateContact(values);
  const visible = (k: keyof ContactInput) => (submitted || touched[k] ? errors[k] : undefined);
  const set = (k: keyof ContactInput) => (v: string) => setValues((s) => ({ ...s, [k]: v }));
  const blur = (k: keyof ContactInput) => () => setTouched((t) => ({ ...t, [k]: true }));

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length) {
      // Move focus to the first invalid field once errors render.
      const form = e.currentTarget as HTMLFormElement;
      setTimeout(() => form.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus(), 0);
      return;
    }
    setStatus({ state: "submitting" });
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, company: honeypot }),
      });
      const data = await res.json().catch(() => ({}));
      if (res.ok && data.ok) {
        setStatus({ state: "success" });
        setValues(empty);
        setTouched({});
        setSubmitted(false);
      } else {
        setStatus({ state: "error", code: data.error ?? "unknown" });
      }
    } catch {
      setStatus({ state: "error", code: "network" });
    }
  }

  if (status.state === "success") {
    return (
      <motion.div
        role="status"
        initial={{ opacity: 0, scale: 0.98 }}
        animate={{ opacity: 1, scale: 1 }}
        className="flex min-h-[460px] flex-col items-start justify-center rounded-2xl border border-acid/25 bg-ink-850/70 p-8 md:p-10"
      >
        <span className="inline-flex size-12 items-center justify-center rounded-lg bg-acid/15 text-acid">
          <CircleCheck className="size-6" aria-hidden />
        </span>
        <h3 className="mt-6 text-3xl font-medium tracking-[-0.03em]">Message sent.</h3>
        <p className="mt-3 max-w-sm text-muted">Thank you for reaching out — your message is on its way.</p>
        <button
          type="button"
          onClick={() => setStatus({ state: "idle" })}
          className="mt-8 text-sm font-medium text-fg underline decoration-line-strong underline-offset-4 transition-colors hover:decoration-fg"
        >
          Send another message
        </button>
      </motion.div>
    );
  }

  const busy = status.state === "submitting";

  return (
    <form noValidate onSubmit={onSubmit} aria-describedby="form-privacy" className="glass rounded-2xl border border-line-strong p-6 md:p-8">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" value={values.name} error={visible("name")} onChange={set("name")} onBlur={blur("name")} autoComplete="name" maxLength={LIMITS.name.max} />
        <Field label="Email" name="email" type="email" value={values.email} error={visible("email")} onChange={set("email")} onBlur={blur("email")} autoComplete="email" maxLength={LIMITS.email.max} />
      </div>
      <div className="mt-5 space-y-5">
        <Field label="Subject" name="subject" value={values.subject} error={visible("subject")} onChange={set("subject")} onBlur={blur("subject")} maxLength={LIMITS.subject.max} />
        <Field label="Message" name="message" textarea value={values.message} error={visible("message")} onChange={set("message")} onBlur={blur("message")} maxLength={LIMITS.message.max} />
      </div>

      {/* Honeypot — hidden from people and assistive tech. */}
      <div aria-hidden className="absolute left-[-9999px] h-0 w-0 overflow-hidden">
        <label>
          Company
          <input tabIndex={-1} autoComplete="off" value={honeypot} onChange={(e) => setHoneypot(e.target.value)} />
        </label>
      </div>

      <AnimatePresence>
        {status.state === "error" && (
          <motion.div
            role="alert"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="overflow-hidden"
          >
            <p className="mt-6 flex items-start gap-2.5 rounded-lg border border-[#ff8a8a]/25 bg-[#ff8a8a]/[0.06] p-4 text-[14px] leading-relaxed text-[#ffc2c2]">
              <CircleAlert className="mt-0.5 size-4 shrink-0" aria-hidden />
              {errorCopy(status.code)}
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="mt-7 flex flex-col-reverse gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p id="form-privacy" className="text-[12.5px] leading-relaxed text-subtle">
          Your details are used only to reply to your message.
        </p>
        <button
          type="submit"
          disabled={busy}
          aria-busy={busy}
          className="group inline-flex h-12 shrink-0 items-center justify-center gap-2 rounded-lg bg-fg px-6 text-sm font-medium text-ink-950 transition-[background-color,opacity,transform,box-shadow] duration-300 hover:shadow-[0_0_0_1px_rgba(0,245,255,0.5),0_8px_30px_-8px_rgba(0,245,255,0.45)] active:scale-[0.98] disabled:cursor-wait disabled:opacity-70"
        >
          {busy ? (
            <>
              Sending <LoaderCircle className="size-4 animate-spin" aria-hidden />
            </>
          ) : (
            <>
              Send message
              <Send className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden />
            </>
          )}
        </button>
      </div>
    </form>
  );
}

function EmailRow({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <li className="flex items-center justify-between gap-4 border-b border-line py-5">
      <a href={`mailto:${email}`} className="group flex min-w-0 items-center gap-4">
        <Mail className="size-4 shrink-0 text-muted" aria-hidden />
        <span className="truncate text-[17px] text-fg transition-colors group-hover:text-cyan">{email}</span>
      </a>
      <button
        type="button"
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(email);
            setCopied(true);
            setTimeout(() => setCopied(false), 1800);
          } catch {
            /* clipboard unavailable — the mailto link still works */
          }
        }}
        className="inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-line text-muted transition-colors hover:border-cyan/50 hover:text-fg"
        aria-label={copied ? "Email copied" : "Copy email address"}
      >
        {copied ? <Check className="size-4" aria-hidden /> : <Copy className="size-4" aria-hidden />}
      </button>
    </li>
  );
}

export function Contact({ resume }: { resume: string | null }) {
  const links = [
    site.linkedin && { href: site.linkedin, label: "LinkedIn", Icon: LinkedinIcon, external: true },
    site.github && { href: site.github, label: "GitHub", Icon: GithubIcon, external: true },
    resume && { href: resume, label: "Resume (PDF)", Icon: ArrowDownToLine, external: false, download: true },
  ].filter(Boolean) as { href: string; label: string; Icon: React.ComponentType<{ className?: string }>; external: boolean; download?: boolean }[];

  return (
    <section id="contact" aria-labelledby="contact-title" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="absolute inset-x-0 bottom-0 -z-10 h-[70%] bg-[radial-gradient(60%_60%_at_30%_100%,rgba(168,85,247,0.10),transparent)]" />
      <div className="container-x">
        <Reveal>
          <SectionLabel index="07" label="Contact" />
        </Reveal>
        <Reveal delay={0.05}>
          <h2 id="contact-title" className="mt-8 max-w-[1100px] text-balance text-[clamp(2.6rem,7vw,6.2rem)] font-medium leading-[0.96] tracking-[-0.045em]">
            Have an interesting <span className="text-gradient">problem</span> to solve?
          </h2>
        </Reveal>

        <div className="mt-16 grid gap-12 md:mt-24 lg:grid-cols-12 lg:gap-14">
          <Reveal className="lg:col-span-5">
            <p className="max-w-md text-pretty text-[17px] leading-relaxed text-muted">{site.contactIntro}</p>
            {site.email && (
              <div className="mt-8">
                <LinkButton href={`mailto:${site.email}`} icon={<Mail className="size-4" aria-hidden />}>
                  Email me
                </LinkButton>
              </div>
            )}
            {(site.email || links.length > 0) && (
              <ul className="mt-10 border-t border-line">
                {site.email && <EmailRow email={site.email} />}
                {links.map(({ href, label, Icon, external }) => (
                  <li key={label} className="border-b border-line">
                    <a
                      href={href}
                      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : { download: "" })}
                      className="group flex items-center justify-between gap-4 py-5"
                    >
                      <span className="flex items-center gap-4">
                        <Icon className="size-4 text-muted" />
                        <span className="text-[17px] text-fg transition-colors group-hover:text-cyan">{label}</span>
                      </span>
                      <ArrowUpRight className="size-4 text-muted transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-fg" aria-hidden />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </Reveal>
          <Reveal delay={0.1} className="relative lg:col-span-7">
            <ContactForm />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
