// functions/api/inquiry.ts
//
// POST /api/inquiry — receives the website quote forms.
//
// The contact form (/contact/), the "Request a quote" modal and the
// newsletter signup all post here. Before R142 those forms only built a
// `mailto:` link, which means nothing ever reached the server and the
// customer had to press Send in their own mail client. This endpoint is
// the actual delivery path.
//
// It stores the inquiry in Supabase (table `inquiries`) and notifies the
// sales inbox over SMTP. Either one succeeding is enough for the
// customer to see a success message; both failing returns an error so
// the front-end can fall back to a mailto: link.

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

interface InquiryBody {
  kind?: string;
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
  artworkFiles?: unknown;
  sourcePath?: string;
  sourceLabel?: string;
  pageUrl?: string;
  /** Honeypot — a human never sees this field, so it must stay empty. */
  website?: string;
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: inquiryCorsHeaders });
}

export async function onRequestPost(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { request, env } = context;

  let body: InquiryBody;
  try {
    body = (await request.json()) as InquiryBody;
  } catch {
    return jsonResponse({ ok: false, error: "Invalid JSON body" }, 400);
  }

  // Honeypot: silently accept, never store, never email.
  if (clamp(body.website, 200).length > 0) {
    return jsonResponse({ ok: true, id: null, stored: false, email_sent: false });
  }

  const kind = body.kind === "newsletter" ? "newsletter" : "quote";
  const email = clamp(body.email, 200);
  const name = clamp(body.name, 120);

  if (!email || !isValidEmail(email)) {
    return jsonResponse({ ok: false, error: "A valid email address is required." }, 400);
  }
  if (kind === "quote" && !name) {
    return jsonResponse({ ok: false, error: "Your name is required." }, 400);
  }

  const message = clamp(body.message, 5000);
  const artworkFiles = Array.isArray(body.artworkFiles)
    ? body.artworkFiles
        .filter((item): item is string => typeof item === "string")
        .slice(0, 10)
        .map((item) => item.slice(0, 200))
    : [];

  const row: InquiryRow = {
    kind,
    name: optional(name),
    email,
    company: optional(clamp(body.company, 160)),
    phone: optional(clamp(body.phone, 60)),
    product: optional(clamp(body.product, 120)),
    quantity: optional(clamp(body.quantity, 60)),
    process: optional(clamp(body.process, 60)),
    fabric: optional(clamp(body.fabric, 60)),
    design_status: optional(clamp(body.designStatus, 60)),
    size_breakdown: optional(clamp(body.sizeBreakdown, 300)),
    ship_country: optional(clamp(body.shipCountry, 80)),
    ship_zip: optional(clamp(body.shipZip, 40)),
    deadline: optional(clamp(body.deadline, 40)),
    message: optional(message),
    topic: null,
    artwork_files: artworkFiles.length > 0 ? artworkFiles : null,
    source_path: optional(clamp(body.sourcePath, 300)),
    source_label: optional(clamp(body.sourceLabel, 160)),
    page_url: optional(clamp(body.pageUrl, 500)),
    user_agent: optional(clamp(request.headers.get("user-agent"), 240)),
  };

  const db = resolveInquiryDb(env);
  const stored = await insertInquiry(db.url, db.key, row);

  const mailTo = resolveMailTo(env);
  const subject =
    kind === "newsletter"
      ? `Newsletter subscription — ${email}`
      : `Website inquiry: ${row.product ?? "Custom apparel"} — ${row.quantity ?? "TBD"} — ${name || email}`;

  const mail = await sendMail(env, {
    to: mailTo,
    subject,
    replyTo: email,
    text: buildPlainText(row, kind),
    html: buildHtml(row, kind),
  });

  // Nothing reached the business: tell the client so it can offer the
  // mailto: fallback instead of pretending the inquiry went through.
  //
  // The status is 503, NOT 502. Cloudflare replaces the body of a 502
  // response that comes from a Pages Function with its own bare
  // "error code: 502" text (verified in production), which threw away the
  // explanation the browser needs to show the mailto: fallback. A 503
  // response keeps its body.
  if (!stored.id && !mail.ok) {
    console.error(
      `[inquiry] delivery failed — storage: ${stored.error ?? "ok"}; mail: ${mail.error ?? "ok"}`,
    );
    return jsonResponse(
      {
        ok: false,
        error: "Your inquiry could not be delivered. Please email info@sublimapparel.com.",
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

function buildPlainText(row: InquiryRow, kind: string): string {
  if (kind === "newsletter") {
    return [`Newsletter subscription request`, ``, `Email: ${row.email}`, ``, `Sent from the sublimapparel.com website.`].join(
      "\n",
    );
  }

  const lines = [
    `New inquiry from sublimapparel.com`,
    ``,
    `Name: ${row.name ?? "—"}`,
    `Email: ${row.email}`,
    `Company: ${row.company ?? "—"}`,
    `Phone: ${row.phone ?? "—"}`,
    ``,
    `Product: ${row.product ?? "—"}`,
    `Quantity: ${row.quantity ?? "—"}`,
    `Print method: ${row.process ?? "—"}`,
    `Fabric: ${row.fabric ?? "—"}`,
    `Design status: ${row.design_status ?? "—"}`,
    `Size breakdown: ${row.size_breakdown ?? "—"}`,
    ``,
    `Ship to country: ${row.ship_country ?? "—"}`,
    `Ship to ZIP: ${row.ship_zip ?? "—"}`,
    `Required delivery: ${row.deadline ?? "—"}`,
    ``,
    `Project details:`,
    row.message ?? "(no details provided)",
    ``,
    `Artwork files mentioned: ${row.artwork_files?.length ? row.artwork_files.join(", ") : "none"}`,
    `Source page: ${row.page_url ?? "—"}`,
  ];
  return lines.join("\n");
}

function buildHtml(row: InquiryRow, kind: string): string {
  const rowHtml = (label: string, value: string | null) =>
    `<tr><td style="padding:6px 14px 6px 0;color:#666;font-size:13px;white-space:nowrap;vertical-align:top">${escapeHtml(
      label,
    )}</td><td style="padding:6px 0;color:#111;font-size:14px">${escapeHtml(value ?? "—")}</td></tr>`;

  if (kind === "newsletter") {
    return [
      `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111">`,
      `<p><strong>Newsletter subscription</strong></p>`,
      `<p>${escapeHtml(row.email)}</p>`,
      `</div>`,
    ].join("");
  }

  return [
    `<div style="font-family:Arial,Helvetica,sans-serif;font-size:14px;color:#111">`,
    `<p><strong>New inquiry from sublimapparel.com</strong></p>`,
    `<table style="border-collapse:collapse;margin:0">`,
    rowHtml("Name", row.name),
    rowHtml("Email", row.email),
    rowHtml("Company", row.company),
    rowHtml("Phone", row.phone),
    rowHtml("Product", row.product),
    rowHtml("Quantity", row.quantity),
    rowHtml("Print method", row.process),
    rowHtml("Fabric", row.fabric),
    rowHtml("Design status", row.design_status),
    rowHtml("Size breakdown", row.size_breakdown),
    rowHtml("Ship to country", row.ship_country),
    rowHtml("Ship to ZIP", row.ship_zip),
    rowHtml("Required delivery", row.deadline),
    rowHtml("Artwork files", row.artwork_files?.join(", ") ?? null),
    rowHtml("Source page", row.page_url),
    `</table>`,
    `<p style="white-space:pre-wrap;margin-top:14px">${escapeHtml(row.message ?? "(no details provided)")}</p>`,
    `</div>`,
  ].join("");
}
