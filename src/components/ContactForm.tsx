"use client";

import { useRef, useState, type FormEvent, type ReactNode } from "react";

import { LINKS, PROFILE } from "@/data/profile";

import { Mail, Send } from "./Icons";

/**
 * Enquiry form.
 *
 * There is no server behind this. Submitting composes the answers into a
 * structured plain-text enquiry and hands a `mailto:` to the visitor's own mail
 * client, addressed to `LINKS.email`. Chosen over a route handler posting to a
 * mail API because:
 *
 * - No API key, no third-party form service, no endpoint to monitor, and no
 *   spam surface at all. Nothing on a public site accumulates bots the way an
 *   unauthenticated POST endpoint does.
 * - It cannot fail silently. A form returning a 500 loses enquiries; a mail
 *   client either opens, or the fallback below is used.
 *
 * The cost is that it needs a mail client, which is not always present on a
 * locked-down work machine — and a job enquiry is exactly the kind of thing
 * someone writes from one. So the submitted state repeats the plain address and
 * offers to copy the composed enquiry. The form is the fast path, not the only
 * path.
 *
 * Five fields, no more. An enquiry form competes with the visitor's own
 * judgement about whether to bother, and every extra field is a reason to close
 * it instead.
 */

type Fields = {
  name: string;
  email: string;
  intent: string;
  timeline: string;
  brief: string;
};

/**
 * What the visitor is getting in touch about.
 *
 * Ordered by how likely each is to be true, because a `select` opens on the
 * first option and the common case should not need two clicks to reach.
 *
 * Declared before `EMPTY`, which reads the first entry of each to seed the
 * form. A `const` cannot be read before it is initialised, so the order is
 * load-bearing rather than cosmetic.
 */
const INTENTS = [
  { value: "A tester internship", label: "A tester internship" },
  { value: "A full-time tester role", label: "A full-time tester role" },
  { value: "A website or app to test", label: "A website or app to test" },
  { value: "Freelance QA work", label: "Freelance QA work" },
  { value: "Something else", label: "Something else" },
];

const TIMELINES = [
  "No fixed timeline",
  "Next few weeks",
  "One to three months",
  "Urgent — a date is fixed",
];

const EMPTY: Fields = {
  name: "",
  email: "",
  intent: INTENTS[0].value,
  timeline: TIMELINES[0],
  brief: "",
};

/** Caps the composed `mailto:` so it stays inside what browsers will open. */
const BRIEF_MAX = 1500;

export function ContactForm() {
  const [values, setValues] = useState<Fields>(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<keyof Fields, string>>>(
    {},
  );
  const [sent, setSent] = useState(false);
  const [copied, setCopied] = useState(false);

  const briefRef = useRef<HTMLTextAreaElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);

  const set = (key: keyof Fields) => (value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    // Clear the error as soon as the field is touched, rather than waiting for
    // the next submit — re-reporting a message the visitor is already fixing is
    // noise.
    setErrors((prev) => (prev[key] ? { ...prev, [key]: undefined } : prev));
  };

  /**
   * Cheap, deliberately permissive checks.
   *
   * The only real test of an email address is sending to it, and a stricter
   * pattern than this rejects valid addresses. Over-validating loses enquiries
   * from people whose address merely looks unusual.
   */
  function validate(next: Fields): Partial<Record<keyof Fields, string>> {
    const found: Partial<Record<keyof Fields, string>> = {};

    if (!next.name.trim()) {
      found.name = "A name to reply to is required.";
    }

    if (!next.email.trim()) {
      found.email = "An email address is required so there is somewhere to reply.";
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(next.email.trim())) {
      found.email = "That does not look like an email address.";
    }

    if (next.brief.trim().length < 10) {
      found.brief =
        next.intent === "A tester internship" ||
        next.intent === "A full-time tester role"
          ? "A sentence about the role and the team is enough."
          : "A sentence or two — what needs testing, and what worries you now.";
    }

    return found;
  }

  /** One readable plain-text enquiry, not the answers as loose fields. */
  function composeBody(fields: Fields): string {
    return [
      `Name: ${fields.name.trim()}`,
      `Email: ${fields.email.trim()}`,
      `Interested in: ${fields.intent}`,
      `Timeline: ${fields.timeline}`,
      "",
      "Details:",
      fields.brief.trim(),
      "",
      "--- Sent from Ruchika Sahu's portfolio ---",
    ].join("\n");
  }

  function mailtoFor(fields: Fields): string {
    const subject = `${fields.intent} — via Ruchika's portfolio`;
    /*
     * encodeURIComponent, not a hand-rolled `+`/`%20` scheme. Mail clients
     * disagree about how they decode a mailto body, and a stray `&` or `?` in a
     * description ("is it worth it? cost & timeline") would otherwise truncate
     * the message at the first ampersand.
     */
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(composeBody(fields))}`;
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const found = validate(values);
    setErrors(found);

    if (Object.keys(found).length > 0) {
      // Send focus to the first thing that needs fixing rather than only
      // painting it red — a message nobody scrolled back to see is no use.
      (nameRef.current?.getAttribute("aria-invalid") === "true"
        ? nameRef.current
        : emailRef.current?.getAttribute("aria-invalid") === "true"
          ? emailRef.current
          : briefRef.current
      )?.focus();
      return;
    }

    window.location.href = mailtoFor(values);
    setSent(true);
  }

  async function copyEnquiry() {
    try {
      await navigator.clipboard.writeText(composeBody(values));
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      /* Clipboard can be denied; the visible address below still works. */
    }
  }

  const invalid = (key: keyof Fields) => errors[key] !== undefined;

  return (
    <div className="neu-raised mt-6 p-6 text-left sm:p-8">
      {sent ? (
        <div className="flex flex-col items-center py-4 text-center">
          <span className="neu-well grid size-16 place-items-center text-success">
            <Mail size={28} weight="bold" />
          </span>

          <h3 className="mt-5 text-2xl">Your email app should have opened</h3>

          <p className="mx-auto mt-3 max-w-lg leading-relaxed text-ink-muted">
            The enquiry is written out and ready to send — press send in the
            window that just appeared. If nothing opened, the details are below
            and the address is plain text, so it can be pasted into whatever you
            use.
          </p>

          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <a href={LINKS.email} className="neu-btn">
              <Mail size={16} weight="bold" />
              {PROFILE.email}
            </a>
            <button type="button" onClick={copyEnquiry} className="neu-btn">
              {copied ? "Copied" : "Copy the details"}
            </button>
          </div>

          <button
            type="button"
            onClick={() => {
              setSent(false);
              setCopied(false);
            }}
            className="neu-btn mt-4 !min-h-0 !px-4 !py-2"
          >
            Edit the enquiry
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} noValidate>
          <div className="flex flex-col gap-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <Field
                id="name"
                label="Your name"
                error={errors.name}
                invalid={invalid("name")}
              >
                <input
                  id="name"
                  ref={nameRef}
                  type="text"
                  autoComplete="name"
                  className="neu-input"
                  value={values.name}
                  onChange={(e) => set("name")(e.target.value)}
                  aria-invalid={invalid("name")}
                  aria-describedby={errors.name ? "name-error" : undefined}
                />
              </Field>

              <Field
                id="email"
                label="Email"
                error={errors.email}
                invalid={invalid("email")}
              >
                <input
                  id="email"
                  ref={emailRef}
                  type="email"
                  autoComplete="email"
                  className="neu-input"
                  value={values.email}
                  onChange={(e) => set("email")(e.target.value)}
                  aria-invalid={invalid("email")}
                  aria-describedby={errors.email ? "email-error" : undefined}
                />
              </Field>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="intent" label="What this is about">
                <select
                  id="intent"
                  className="neu-input"
                  value={values.intent}
                  onChange={(e) => set("intent")(e.target.value)}
                >
                  {INTENTS.map((option) => (
                    <option key={option.value} value={option.value}>
                      {option.label}
                    </option>
                  ))}
                </select>
              </Field>

              <Field id="timeline" label="Timeline">
                <select
                  id="timeline"
                  className="neu-input"
                  value={values.timeline}
                  onChange={(e) => set("timeline")(e.target.value)}
                >
                  {TIMELINES.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </Field>
            </div>

            <Field
              id="brief"
              label="Tell me about it"
              error={errors.brief}
              invalid={invalid("brief")}
              hint={`${BRIEF_MAX - values.brief.length} characters left.`}
            >
              <textarea
                id="brief"
                ref={briefRef}
                rows={5}
                maxLength={BRIEF_MAX}
                className="neu-input resize-y"
                value={values.brief}
                onChange={(e) => set("brief")(e.target.value)}
                aria-invalid={invalid("brief")}
                aria-describedby={errors.brief ? "brief-error" : "brief-hint"}
                placeholder="For a role, the team and what the work involves. For a site or app, what it does and where it worries you."
              />
            </Field>
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button type="submit" className="neu-btn neu-btn-primary">
              <Send size={18} weight="bold" />
              Send this enquiry
            </button>

            <p className="text-sm leading-relaxed text-ink-muted">
              Opens in your email app, addressed to {PROFILE.email}.
            </p>
          </div>

          <p className="mt-4 text-sm leading-relaxed text-ink-faint">
            Nothing is sent anywhere until you press send in that window. There
            is no mailing list and nothing is added to one.
          </p>
        </form>
      )}
    </div>
  );
}

/**
 * Label + control + message, with the message wired up as the control's
 * accessible description.
 *
 * Declared once so every field gets the same label and error wiring — the part
 * that is tedious and easy to half-do when repeated per field.
 */
function Field({
  id,
  label,
  hint,
  error,
  invalid,
  children,
}: {
  id: string;
  label: string;
  hint?: string;
  error?: string;
  invalid?: boolean;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={id} className="neu-label">
        {label}
      </label>

      {children}

      {hint && !error && (
        <p id={`${id}-hint`} className="mt-1.5 text-xs leading-relaxed text-ink-faint">
          {hint}
        </p>
      )}

      {error && (
        <p
          id={`${id}-error`}
          role="alert"
          className="mt-1.5 text-xs font-semibold leading-relaxed text-accent"
        >
          {error}
        </p>
      )}
    </div>
  );
}