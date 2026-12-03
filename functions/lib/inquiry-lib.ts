// functions/lib/inquiry-lib.ts
//
// Shared plumbing for the public web-form endpoints (/api/inquiry and
// /api/chat-message).
//
// Both endpoints do the same three things:
//   1. validate the payload that came from the browser,
//   2. store it in Supabase so the lead is not lost even if email fails,
//   3. notify the sales inbox over SMTP.
//
// The storage step is deliberately best-effort: the `inquiries` table is
// created by supabase/migrations/20261202_r142_inquiries.sql, and a
// site that has not run that migration yet must still deliver the
// inquiry by email rather than dropping it.

import { normalizeSupabaseUrl } from "../api/_utils";

export const inquiryCorsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "POST, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

export function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...inquiryCorsHeaders },
  });
}

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export function isValidEmail(value: string): boolean {
  return EMAIL_RE.test(value);
}

/** Trim a value and clamp it to `max` characters. */
export function clamp(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value.trim().slice(0, max);
}

/** A plain string or null, for optional text columns. */
export function optional(value: string): string | null {
  return value.length > 0 ? value : null;
}

/** The row shape of the `inquiries` table. */
export interface InquiryRow {
  kind: "quote" | "chat" | "newsletter";
  name: string | null;
  email: string;
  company: string | null;
  phone: string | null;
  product: string | null;
  quantity: string | null;
  process: string | null;
  fabric: string | null;
  design_status: string | null;
  size_breakdown: string | null;
  ship_country: string | null;
  ship_zip: string | null;
  deadline: string | null;
  message: string | null;
  topic: string | null;
  artwork_files: string[] | null;
  source_path: string | null;
  source_label: string | null;
  page_url: string | null;
  user_agent: string | null;
}

export interface StoreResult {
  id: string | null;
  error: string | null;
}

/**
 * The Supabase project the inquiry log is written to.
 *
 * The site keeps its operational data (proforma invoices, bank accounts,
 * customers, payments) in the project behind COZE_SUPABASE_URL. The
 * inquiry log does not have to live there: INQUIRY_SUPABASE_URL /
 * INQUIRY_SUPABASE_SERVICE_ROLE_KEY point it at a different project
 * instead. When the override is not fully configured the operational
 * project is used, so an existing deployment keeps working unchanged.
 */
export interface InquiryDbEnv {
  COZE_SUPABASE_URL?: string;
  COZE_SUPABASE_SERVICE_ROLE_KEY?: string;
  INQUIRY_SUPABASE_URL?: string;
  INQUIRY_SUPABASE_SERVICE_ROLE_KEY?: string;
}

export interface InquiryDb {
  url: string;
  key: string;
}

export function resolveInquiryDb(env: InquiryDbEnv): InquiryDb {
  const overrideUrl = normalizeSupabaseUrl(env.INQUIRY_SUPABASE_URL);
  const overrideKey = (env.INQUIRY_SUPABASE_SERVICE_ROLE_KEY ?? "").trim();
  if (overrideUrl && overrideKey) {
    return { url: overrideUrl, key: overrideKey };
  }
  return {
    url: normalizeSupabaseUrl(env.COZE_SUPABASE_URL),
    key: (env.COZE_SUPABASE_SERVICE_ROLE_KEY ?? "").trim(),
  };
}

/**
 * Insert one inquiry row.
 *
 * Returns `{ id }` on success and `{ error }` when the row could not be
 * stored (missing table, RLS, network). The caller decides what to do
 * with that — the inquiry is still worth emailing.
 */
export async function insertInquiry(
  supabaseUrl: string,
  serviceRoleKey: string,
  row: InquiryRow,
): Promise<StoreResult> {
  if (!supabaseUrl || !serviceRoleKey) {
    return { id: null, error: "Supabase credentials not configured" };
  }
  try {
    const res = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        Prefer: "return=representation",
      },
      body: JSON.stringify(row),
    });
    if (!res.ok) {
      const detail = await res.text().catch(() => "");
      return { id: null, error: `status=${res.status}; body=${detail.slice(0, 500)}` };
    }
    const inserted = (await res.json()) as Array<{ id?: string | number }>;
    const id = inserted[0]?.id;
    return { id: id === undefined ? null : String(id), error: null };
  } catch (err) {
    const detail = err instanceof Error ? err.message : String(err);
    return { id: null, error: detail };
  }
}
