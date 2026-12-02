// src/lib/inquiry-client.ts
//
// Shared front-end helper for the website forms.
//
// R142: the contact form, the quote modal, the newsletter signup and the
// floating chat used to build a `mailto:` link and pretend the message
// had been sent. They now post to the Pages Functions that store the
// inquiry and email the sales inbox, and fall back to mailto: only when
// the server could not accept the submission.

export interface InquiryPayload {
  kind?: "quote" | "newsletter";
  name?: string;
  email?: string;
  company?: string;
  phone?: string;
  product?: string;
  quantity?: string;
  process?: string;
  fabric?: string;
  designStatus?: string;
  sizeBreakdown?: string;
  shipCountry?: string;
  shipZip?: string;
  deadline?: string;
  message?: string;
  artworkFiles?: string[];
  sourcePath?: string;
  sourceLabel?: string;
  pageUrl?: string;
}

export interface ChatPayload {
  name: string;
  email: string;
  topic: string;
  message: string;
  pageUrl?: string;
}

export interface SubmitResult {
  /** The server accepted the submission. */
  ok: boolean;
  /** The notification email went out. */
  emailSent: boolean;
  /** The submission was stored in the database. */
  stored: boolean;
  /** User-facing error message (empty when ok). */
  error: string;
}

interface ApiResponse {
  ok?: boolean;
  error?: string;
  email_sent?: boolean;
  stored?: boolean;
}

export const CONTACT_EMAIL = "info@sublimapparel.com";

async function postJson(path: string, body: unknown): Promise<SubmitResult> {
  let res: Response;
  try {
    res = await fetch(path, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
    });
  } catch {
    return {
      ok: false,
      emailSent: false,
      stored: false,
      error: `Network error — please check your connection, or email us at ${CONTACT_EMAIL}.`,
    };
  }

  const raw = await res.text().catch(() => "");
  let data: ApiResponse | null = null;
  if (raw) {
    try {
      data = JSON.parse(raw) as ApiResponse;
    } catch {
      data = null;
    }
  }

  if (res.status === 404 || res.status === 405) {
    return {
      ok: false,
      emailSent: false,
      stored: false,
      error: `Our form endpoint is not available yet (HTTP ${res.status}). Please email ${CONTACT_EMAIL} directly.`,
    };
  }

  if (!res.ok || !data?.ok) {
    const detail =
      typeof data?.error === "string" && data.error.length > 0
        ? data.error
        : `Submission failed (HTTP ${res.status}). Please try again or email ${CONTACT_EMAIL}.`;
    return { ok: false, emailSent: false, stored: false, error: detail };
  }

  return {
    ok: true,
    emailSent: data.email_sent === true,
    stored: data.stored === true,
    error: "",
  };
}

/** Submit the contact form / quote modal. */
export function submitInquiry(payload: InquiryPayload): Promise<SubmitResult> {
  return postJson("/api/inquiry", { ...payload, website: "" });
}

/** Submit a floating-chat message. */
export function submitChatMessage(payload: ChatPayload): Promise<SubmitResult> {
  return postJson("/api/chat-message", { ...payload, website: "" });
}

/** Build the mailto: fallback for a payload the server refused. */
export function buildMailto(subject: string, lines: string[]): string {
  return `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join("\n"))}`;
}
