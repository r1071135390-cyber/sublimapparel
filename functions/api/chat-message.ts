// functions/api/chat-message.ts
//
// POST /api/chat-message — receives the floating chat widget messages.
//
// The widget (src/components/floating-chat.tsx) already posted here, but
// there was no matching Pages Function, so every message came back as
// "405 Method Not Allowed" and the widget showed a misleading
// "Network error" message. The Next.js Route Handler that used to serve
// this route (src/app/api/chat-message/route.ts) is dead code — the site
// is a static export, so Route Handlers are never deployed.
//
// The payload contract is kept identical to that dead Route Handler so
// the front-end did not have to change shape.

import {
  clamp,
  insertInquiry,
  inquiryCorsHeaders,
  isValidEmail,
  jsonResponse,
  optional,
  resolveInquiryDb,
  type InquiryRow,
} from "../lib/inquiry-lib";
import {
  escapeHtml,
  resolveMailTo,
  sendMail,
  type MailEnv,
} from "../lib/mailer";

interface Env extends MailEnv {
  COZE_SUPABASE_URL: string;
  COZE_SUPABASE_SERVICE_ROLE_KEY: string;
  /** Optional: write the inquiry log to a different Supabase project. */
  INQUIRY_SUPABASE_URL?: string;
  INQUIRY_SUPABASE_SERVICE_ROLE_KEY?: string;
}

interface ChatMessageBody {
  name?: string;
  email?: string;
  topic?: string;
  message?: string;
  pageUrl?: string;
  /** Honeypot — a human never sees this field, so it must stay empty. */
  website?: string;
}

const TOPIC_LABELS: Record<string, string> = {
  quote: "Get a quote",
  sample: "Sample kit",
  bulk: "Bulk order",
  other: "Other",
};

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: inquiryCorsHeaders });
}

export async function onRequestPost(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { request, env } = context;

  let body: ChatMessageBody;
  try {
    body = (await request.json()) as ChatMessageBody;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400);
  }

  if (clamp(body.website, 200).length > 0) {
    return jsonResponse({ ok: true, id: null, stored: false, email_sent: false });
  }

  const name = clamp(body.name, 120);
  const email = clamp(body.email, 200);
  const topic = clamp(body.topic, 40) || "other";
  const message = clamp(body.message, 4000);
  const pageUrl = clamp(body.pageUrl, 500);

  if (!name) {
    return jsonResponse({ ok: false, error: "Name is required." }, 400);
  }
  if (!email || !isValidEmail(email)) {
    return jsonResponse({ ok: false, error: "A valid email address is required." }, 400);
  }
  if (message.length < 4) {
    return jsonResponse({ ok: false, error: "Message is required (4-4000 chars)." }, 400);
  }

  const row: InquiryRow = {
    kind: "chat",
    name,
    email,
    company: null,
    phone: null,
    product: null,
    quantity: null,
    process: null,
    fabric: null,
    design_status: null,
    size_breakdown: null,
    ship_country: null,
    ship_zip: null,
    deadline: null,
    message,
    topic,
    artwork_files: null,
    source_path: optional(pageUrl),
    source_label: optional(TOPIC_LABELS[topic] ?? topic),
    page_url: optional(pageUrl),
    user_agent: optional(clamp(request.headers.get("user-agent"), 240)),
  };

  const db = resolveInquiryDb(env);
  const stored = await insertInquiry(db.url, db.key, row);

  const topicLabel = TOPIC_LABELS[topic] ?? topic;
  const mail = await sendMail(env, {
    to: resolveMailTo(env),
    subject: `Chat message (${topicLabel}) — ${name}`,
    replyTo: email,
    text: [
      `New chat message from sublimapparel.com`,
      ``,
      `Topic: ${topicLabel}`,
      `Name: ${name}`,
      `Email: ${email}`,
      `Page: ${pageUrl || "—"}`,
      ``,
      message,
    ].join("\n"),
    html: [
      `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111">`,
      `<p><strong>New chat message from sublimapparel.com</strong></p>`,
      `<p><strong>Topic:</strong> ${escapeHtml(topicLabel)}<br>`,
      `<strong>Name:</strong> ${escapeHtml(name)}<br>`,
      `<strong>Email:</strong> ${escapeHtml(email)}<br>`,
      `<strong>Page:</strong> ${escapeHtml(pageUrl || "—")}</p>`,
      `<p style="white-space:pre-wrap">${escapeHtml(message)}</p>`,
      `</div>`,
    ].join(""),
  });

  // 503, not 502 — Cloudflare replaces the body of a 502 response that
  // comes from a Pages Function with its own bare "error code: 502" text,
  // which throws away the explanation the browser needs. 503 keeps it.
  if (!stored.id && !mail.ok) {
    console.error(
      `[chat-message] delivery failed — storage: ${stored.error ?? "ok"}; mail: ${mail.error ?? "ok"}`,
    );
    return jsonResponse(
      {
        ok: false,
        error: "Your message could not be delivered. Please email info@sublimapparel.com.",
        stored: false,
        email_sent: false,
        detail: mail.error ?? stored.error,
        email_error: mail.error ?? "notification unavailable",
        storage_error: stored.error ?? "row not stored",
      },
      503,
    );
  }

  return jsonResponse({
    ok: true,
    id: stored.id,
    stored: Boolean(stored.id),
    email_sent: mail.ok,
    received_at: new Date().toISOString(),
    ...(mail.ok ? {} : { email_error: mail.error ?? "notification unavailable" }),
    ...(stored.error ? { storage_error: stored.error } : {}),
  });
}
