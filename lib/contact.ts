/** Shared contact-form validation — used by the client form and the API route. */

export type ContactInput = { name: string; email: string; subject: string; message: string };
export type ContactErrors = Partial<Record<keyof ContactInput, string>>;

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 200 },
  subject: { min: 3, max: 150 },
  message: { min: 20, max: 5000 },
} as const;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(input: ContactInput): ContactErrors {
  const e: ContactErrors = {};
  const name = input.name.trim();
  const email = input.email.trim();
  const subject = input.subject.trim();
  const message = input.message.trim();

  if (name.length < LIMITS.name.min) e.name = "Please enter your name.";
  else if (name.length > LIMITS.name.max) e.name = `Keep it under ${LIMITS.name.max} characters.`;

  if (!email) e.email = "Please enter your email.";
  else if (email.length > LIMITS.email.max || !EMAIL_RE.test(email)) e.email = "That email doesn't look right.";

  if (subject.length < LIMITS.subject.min) e.subject = "Add a short subject.";
  else if (subject.length > LIMITS.subject.max) e.subject = `Keep it under ${LIMITS.subject.max} characters.`;

  if (message.length < LIMITS.message.min) e.message = `A little more detail, please (at least ${LIMITS.message.min} characters).`;
  else if (message.length > LIMITS.message.max) e.message = `Keep it under ${LIMITS.message.max} characters.`;

  return e;
}
