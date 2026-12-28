"use client";

import Link from "next/link";
import { useId, useRef, useState } from "react";
import { TrackedLink } from "@/components/TrackedLink";
import { submitLead } from "@/lib/leads";
import { PREVIEW_NOTICE } from "@/lib/site";
import { track } from "@/lib/track";

export const GUIDE_URL = "/downloads/power-passion-purpose-guide.pdf";

/**
 * The one email form on the site, used for the free guide and for a seat
 * request. The guide is handed over on the page, so nobody waits for an email
 * and the page never promises one.
 *
 * The box beside the consent line is recorded as evidence that this person
 * agreed to be emailed, so it starts empty and each wording has its own
 * reference. Change the words and the reference has to change too.
 */
const KINDS = {
  seat: {
    disclosureRef: "cad-reserve-seat-v2",
    source: "reserve-seat-cohort",
    campaign: "founding-cohort",
    step: "seat-request",
    button: "Save my seat",
    consent: "Email me about my seat, with occasional updates from Change A Destiny.",
    doneTitle: "Your seat request is in.",
    doneBody:
      "Nothing has been charged. When the start date is set, you’ll get it by email with the three options, and you choose then.",
  },
  guide: {
    disclosureRef: "cad-free-guide-v1",
    source: "power-passion-purpose-guide",
    campaign: "free-guide",
    step: "guide-request",
    button: "Get the free guide",
    consent:
      "Email me occasional updates from Change A Destiny, including the book, the course and Faithcations.",
    doneTitle: "Your guide is ready.",
    doneBody: "Start with the first three exercises. They take about 15 minutes. Print it, or use a notebook beside your screen.",
  },
} as const;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

type Errors = { email?: string; consent?: string; send?: string };

export function EmailForm({ kind, dark = false }: { kind: keyof typeof KINDS; dark?: boolean }) {
  const copy = KINDS[kind];
  const id = useId();
  const emailRef = useRef<HTMLInputElement>(null);
  const consentRef = useRef<HTMLInputElement>(null);
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [errors, setErrors] = useState<Errors>({});
  const [state, setState] = useState<"idle" | "sending" | "done" | "preview">("idle");

  const errorColour = dark ? "text-leaf" : "text-ember-bright";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (state === "sending") return;

    const address = email.trim();
    const found: Errors = {};
    if (!address) found.email = "Type your email address.";
    else if (!EMAIL_PATTERN.test(address))
      found.email = "Check the address. It should look like name@example.com.";
    if (!consent) found.consent = "Tick this box so we’re allowed to email you.";
    setErrors(found);
    if (found.email) return emailRef.current?.focus();
    if (found.consent) return consentRef.current?.focus();

    setState("sending");
    const result = await submitLead({
      email: address,
      consent: true,
      disclosureRef: copy.disclosureRef,
      source: copy.source,
      campaign: copy.campaign,
    });

    if (result.ok) {
      track(copy.step);
      setState("done");
    } else if (result.preview) {
      setState("preview");
    } else {
      setErrors({ send: result.error });
      setState("idle");
    }
  }

  if (state === "done" || state === "preview") {
    return (
      <div role="status" className={`border-l-4 pl-5 ${dark ? "border-leaf" : "border-moss"}`}>
        <p className="font-display text-2xl font-semibold">{copy.doneTitle}</p>
        <p className="mt-1">{copy.doneBody}</p>
        {kind === "guide" && (
          <TrackedLink
            href={GUIDE_URL}
            step="guide-download"
            className={`btn mt-4 ${dark ? "btn-light" : "btn-main"}`}
          >
            Open the guide (PDF)
          </TrackedLink>
        )}
        {state === "preview" && <p className={`mt-2 font-semibold ${errorColour}`}>{PREVIEW_NOTICE}</p>}
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} noValidate>
      <label htmlFor={`${id}-email`} className="block font-semibold">
        Email address
      </label>
      <div className="mt-2 flex flex-col gap-3 sm:flex-row">
        <input
          ref={emailRef}
          id={`${id}-email`}
          type="email"
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          aria-invalid={Boolean(errors.email)}
          aria-describedby={errors.email ? `${id}-email-error` : undefined}
          className="min-h-13 w-full min-w-0 rounded-md border-2 bg-white px-4 text-navy sm:flex-1"
        />
        <button
          type="submit"
          aria-disabled={state === "sending"}
          className={`btn shrink-0 ${dark ? "btn-light" : "btn-main"}`}
        >
          {state === "sending" ? "Sending…" : copy.button}
        </button>
      </div>
      {errors.email && (
        <p id={`${id}-email-error`} role="alert" className={`mt-2 font-semibold ${errorColour}`}>
          {errors.email}
        </p>
      )}

      <label className="mt-3 flex min-h-11 cursor-pointer items-start gap-3 py-1.5 text-base leading-snug">
        <input
          ref={consentRef}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          aria-invalid={Boolean(errors.consent)}
          aria-describedby={errors.consent ? `${id}-consent-error` : undefined}
          className="h-6 w-6 shrink-0 accent-moss"
        />
        <span className="pt-0.5">{copy.consent} Unsubscribe any time.</span>
      </label>
      {errors.consent && (
        <p id={`${id}-consent-error`} role="alert" className={`mt-1 font-semibold ${errorColour}`}>
          {errors.consent}
        </p>
      )}
      <p className="mt-1 text-base">
        <Link href="/privacy-policy" className="inline-flex min-h-11 items-center underline underline-offset-4">
          Privacy Policy
        </Link>
        <Link href="/terms" className="ml-5 inline-flex min-h-11 items-center underline underline-offset-4">
          Terms
        </Link>
      </p>
      {errors.send && (
        <p role="alert" className={`mt-2 font-semibold ${errorColour}`}>
          {errors.send}
        </p>
      )}
    </form>
  );
}
