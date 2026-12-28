import { isLiveSite, PREVIEW_NOTICE } from "@/lib/site";

/**
 * Sends a Contact page message to Change A Destiny's VOS Inbox, and emails a copy.
 *
 * It goes to `/api/website-messages`, never `/api/leads`: the leads door records
 * an answer about marketing email, and writing to someone is neither a yes nor a
 * no. The workspace comes from the hostname, so this is a full URL.
 *
 * The message counts as sent when either copy lands, so nobody is asked to send
 * it again when a person already has it.
 */
export const MESSAGES_ENDPOINT =
  process.env.NEXT_PUBLIC_MSLCHECKOUT_MESSAGES_URL ??
  "https://cad.vosapp.dev/api/website-messages";

/** VOS keeps up to 2,000 characters. This leaves room for the phone line. */
export const MESSAGE_MAX = 1900;
export const MESSAGE_MIN = 5;

export type ContactSubmission = {
  readonly name: string;
  readonly email: string;
  readonly phone?: string;
  readonly message: string;
  readonly privacyAcknowledged: boolean;
  readonly termsAgreed: boolean;
  readonly smsConsent: boolean;
  /** Honeypot: must stay empty. A human never sees or fills this field. */
  readonly company?: string;
};

export type ContactResult = { ok: true } | { ok: false; error: string };

async function post(url: string, body: unknown, headers: Record<string, string> = {}): Promise<ContactResult> {
  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json", ...headers },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(15_000),
    });
    if (res.ok) return { ok: true };
    const data = (await res.json().catch(() => ({}))) as { error?: string };
    return { ok: false, error: data.error ?? "Something went wrong. Try again." };
  } catch {
    return { ok: false, error: "Couldn't reach the server. Check your connection and try again." };
  }
}

/** `key` stays the same when the visitor retries, so VOS stores one message. */
export async function submitContactMessage(
  submission: ContactSubmission,
  key: string
): Promise<ContactResult> {
  if (!isLiveSite()) return { ok: false, error: PREVIEW_NOTICE };
  // A bot filled the hidden field. Look successful and send nothing.
  if (submission.company?.trim()) return { ok: true };

  const [vos, email] = await Promise.all([
    post(
      MESSAGES_ENDPOINT,
      {
        kind: "question",
        source: "website",
        name: submission.name.slice(0, 120),
        email: submission.email,
        page: "/contact",
        message: submission.phone
          ? `${submission.message}\n\nPhone: ${submission.phone.slice(0, 40)}`
          : submission.message,
      },
      { "Idempotency-Key": key }
    ),
    post("/api/contact", submission),
  ]);
  return vos.ok || email.ok ? { ok: true } : vos;
}
