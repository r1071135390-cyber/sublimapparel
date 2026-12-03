// functions/api/debug/r144-migrate.ts
//
// TEMPORARY — R145 Supabase project migration.
//
// Copies the whole site database from the OLD Supabase project (the one
// COZE_SUPABASE_* points at) into the NEW one (the one INQUIRY_SUPABASE_*
// points at). The new project was created empty; this endpoint fills it.
//
// Safety rails:
//   * A credential is required (fails closed like every other admin
//     route): either the normal ADMIN_TOKEN / roster, or the TARGET
//     project's service-role key presented as a bearer token.
//   * Aborts when source and target resolve to the same project — that
//     would copy a table onto itself.
//   * The source is only ever READ. Nothing in this file writes to it.
//   * Re-running is safe: rows are inserted with
//     `resolution=ignore-duplicates`, so an already-copied id is skipped
//     instead of colliding.
//   * `action=plan` writes nothing at all — it only reports.
//
// Usage:
//   GET /api/debug/r144-migrate/?token=ADMIN_TOKEN
//       -> plan: row counts + distinct enum values + target reachability
//   GET /api/debug/r144-migrate/ -H "Authorization: Bearer <TARGET_SERVICE_ROLE_KEY>"
//       -> the same, using the target project's service-role key
//   GET /api/debug/r144-migrate/?token=ADMIN_TOKEN&action=copy
//       -> copy every table
//   GET /api/debug/r144-migrate/?token=ADMIN_TOKEN&action=copy&table=payments
//       -> copy one table
//   GET /api/debug/r144-migrate/?token=ADMIN_TOKEN&action=verify
//       -> source vs target row counts
//
// DELETE this file once the migration is verified.

import { normalizeSupabaseUrl } from "../_utils";
import { requireAdmin } from "../_admin-auth";
import { resolveInquiryDb } from "../../lib/inquiry-lib";

interface Env {
  COZE_SUPABASE_URL?: string;
  COZE_SUPABASE_SERVICE_ROLE_KEY?: string;
  INQUIRY_SUPABASE_URL?: string;
  INQUIRY_SUPABASE_SERVICE_ROLE_KEY?: string;
  ADMIN_TOKEN?: string;
  ADMIN_USERS?: string;
}

interface Db {
  url: string;
  key: string;
}

/**
 * Tables that carry site data, in dependency-free order.
 *
 * The source project has NO foreign keys (its OpenAPI schema exposes no
 * `embed` parameters), so the order is irrelevant — it is listed in a
 * readable order only. `inquiries` is NOT here: it never existed in the
 * source project (that is why the contact form returned PGRST205) and
 * `proforma_invoices_revisions` is likewise new.
 */
const TABLES = [
  "bank_accounts",
  "customers",
  "proforma_invoices",
  "payments",
] as const;

type TableName = (typeof TABLES)[number];

const PAGE = 1000;

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "no-store",
    },
  });
}

function authHeaders(db: Db): Record<string, string> {
  return {
    apikey: db.key,
    Authorization: `Bearer ${db.key}`,
  };
}

/**
 * Row count of one table, via the `content-range` response header.
 *
 * `Prefer: count=exact` makes PostgREST answer with
 * `content-range: 0-0/<total>`. Note the deliberate absence of the
 * OpenAPI `Accept` header here — with it, PostgREST returns the schema
 * document instead of rows and the count comes back null.
 */
async function countRows(db: Db, table: string): Promise<number | null> {
  const res = await fetch(`${db.url}/rest/v1/${table}?select=id`, {
    headers: { ...authHeaders(db), Prefer: "count=exact" },
  });
  if (!res.ok) return null;
  const range = res.headers.get("content-range") ?? "";
  const match = /\/(\d+)\s*$/.exec(range);
  return match ? Number(match[1]) : null;
}

/**
 * Distinct values of one column, used to spot values that would trip a
 * CHECK constraint on the way in.
 */
async function distinctValues(
  db: Db,
  table: string,
  column: string,
): Promise<string[]> {
  const res = await fetch(
    `${db.url}/rest/v1/${table}?select=${column}&limit=1000`,
    { headers: authHeaders(db) },
  );
  if (!res.ok) return [];
  const rows = (await res.json()) as Array<Record<string, unknown>>;
  const seen = new Set<string>();
  for (const row of rows) {
    const v = row[column];
    if (typeof v === "string") seen.add(v);
  }
  return [...seen].sort();
}

/**
 * Column names the TARGET project actually has for a table.
 *
 * Read from the target's own OpenAPI schema. Used to drop columns that
 * exist in the source but not in the target (and vice versa) so one
 * unexpected extra column cannot abort the whole copy.
 */
async function targetColumns(
  db: Db,
  table: string,
): Promise<string[] | null> {
  const res = await fetch(`${db.url}/rest/v1/`, {
    headers: { ...authHeaders(db), Accept: "application/openapi+json" },
  });
  if (!res.ok) return null;
  const spec = (await res.json()) as {
    definitions?: Record<string, { properties?: Record<string, unknown> }>;
  };
  const def = spec.definitions?.[table];
  const props = def?.properties;
  if (!props) return null;
  return Object.keys(props);
}

async function fetchPage(
  db: Db,
  table: string,
  offset: number,
): Promise<Array<Record<string, unknown>>> {
  const res = await fetch(
    `${db.url}/rest/v1/${table}?select=*&order=id.asc&limit=${PAGE}&offset=${offset}`,
    { headers: authHeaders(db) },
  );
  if (!res.ok) {
    const text = await res.text();
    throw new Error(`source read failed for ${table}: ${res.status} ${text}`);
  }
  return (await res.json()) as Array<Record<string, unknown>>;
}

async function insertRows(
  db: Db,
  table: string,
  rows: Array<Record<string, unknown>>,
): Promise<{ inserted: number; error: string | null }> {
  if (rows.length === 0) return { inserted: 0, error: null };
  const res = await fetch(`${db.url}/rest/v1/${table}`, {
    method: "POST",
    headers: {
      ...authHeaders(db),
      "Content-Type": "application/json",
      // ON CONFLICT DO NOTHING → a re-run skips ids that are already there.
      Prefer: "resolution=ignore-duplicates,return=minimal",
    },
    body: JSON.stringify(rows),
  });
  if (!res.ok) {
    const text = await res.text();
    return { inserted: 0, error: `${res.status} ${text}` };
  }
  return { inserted: rows.length, error: null };
}

export async function onRequestGet(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  return handle(context);
}

export async function onRequestPost(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  return handle(context);
}

async function handle(context: { request: Request; env: Env }): Promise<Response> {
  const { env, request } = context;
  const url = new URL(request.url);

  const source: Db = {
    url: normalizeSupabaseUrl(env.COZE_SUPABASE_URL),
    key: (env.COZE_SUPABASE_SERVICE_ROLE_KEY ?? "").trim(),
  };
  // The target is the project INQUIRY_SUPABASE_* points at. The same
  // pair of variables also fixes the inquiry form (R142), so one set of
  // Cloudflare variables serves both jobs.
  const target: Db = resolveInquiryDb(env);

  // ── auth (fails closed) ─────────────────────────────────────────
  // Two accepted credentials:
  //
  //   1. The normal admin token / roster (requireAdmin).
  //   2. The TARGET project's service-role key, as a bearer token.
  //
  // (2) exists because this endpoint is the one place that must be
  // callable while the operator is still setting the project up, and the
  // service-role key is the one value they are pasting into Cloudflare
  // anyway. Presenting it proves ownership of the target project.
  const bearer = (request.headers.get("Authorization") ?? "")
    .replace(/^Bearer\s+/i, "")
    .trim();
  const ownsTarget = target.key.length > 0 && bearer === target.key;

  const guard = requireAdmin(request, url, env);
  if (guard && !ownsTarget) return guard;

  if (!source.url || !source.key) {
    return jsonResponse(
      { error: "Source Supabase (COZE_SUPABASE_*) is not configured" },
      503,
    );
  }
  if (!target.url || !target.key) {
    return jsonResponse(
      {
        error:
          "Target Supabase (INQUIRY_SUPABASE_URL + INQUIRY_SUPABASE_SERVICE_ROLE_KEY) is not configured",
        target_url_seen: target.url || null,
      },
      503,
    );
  }
  if (source.url === target.url) {
    return jsonResponse(
      {
        error:
          "Source and target resolve to the same project — refusing to copy a table onto itself",
        project: target.url,
      },
      503,
    );
  }

  const action = url.searchParams.get("action") ?? "plan";
  const only = url.searchParams.get("table");

  if (action === "plan") {
    const counts: Record<string, number | null> = {};
    for (const table of TABLES) {
      counts[table] = await countRows(source, table);
    }
    const targetCounts: Record<string, number | null> = {};
    for (const table of TABLES) {
      targetCounts[table] = await countRows(target, table);
    }
    return jsonResponse({
      ok: true,
      action,
      source: source.url,
      target: target.url,
      source_counts: counts,
      target_counts: targetCounts,
      distinct: {
        proforma_invoices_status: await distinctValues(
          source,
          "proforma_invoices",
          "status",
        ),
        proforma_invoices_payment_site: await distinctValues(
          source,
          "proforma_invoices",
          "payment_site",
        ),
        payments_status: await distinctValues(source, "payments", "status"),
        payments_scenario: await distinctValues(source, "payments", "scenario"),
        payments_payment_site: await distinctValues(
          source,
          "payments",
          "payment_site",
        ),
        bank_accounts_site_slug: await distinctValues(
          source,
          "bank_accounts",
          "site_slug",
        ),
        bank_accounts_currency: await distinctValues(
          source,
          "bank_accounts",
          "currency",
        ),
      },
    });
  }

  if (action === "verify") {
    const sourceCounts: Record<string, number | null> = {};
    const targetCounts: Record<string, number | null> = {};
    const match: Record<string, boolean | null> = {};
    for (const table of TABLES) {
      sourceCounts[table] = await countRows(source, table);
      targetCounts[table] = await countRows(target, table);
      match[table] =
        sourceCounts[table] === null || targetCounts[table] === null
          ? null
          : sourceCounts[table] === targetCounts[table];
    }
    return jsonResponse({
      ok: true,
      action,
      source: source.url,
      target: target.url,
      source_counts: sourceCounts,
      target_counts: targetCounts,
      match,
      all_match: Object.values(match).every((v) => v === true),
    });
  }

  if (action !== "copy") {
    return jsonResponse(
      { error: `Unknown action "${action}". Use plan | copy | verify.` },
      400,
    );
  }

  // ── copy ────────────────────────────────────────────────────────
  const tables: TableName[] = only
    ? ([only] as TableName[]).filter((t) =>
        (TABLES as readonly string[]).includes(t),
      )
    : [...TABLES];

  if (tables.length === 0) {
    return jsonResponse(
      { error: `Unknown table "${only}". Known: ${TABLES.join(", ")}` },
      400,
    );
  }

  const results: Record<
    string,
    { source_rows: number | null; copied: number; error: string | null }
  > = {};

  for (const table of tables) {
    const total = await countRows(source, table);
    if (total === null) {
      results[table] = {
        source_rows: null,
        copied: 0,
        error: "could not read the source row count",
      };
      continue;
    }

    const allowed = await targetColumns(target, table);
    if (allowed === null) {
      results[table] = {
        source_rows: total,
        copied: 0,
        error:
          "table is missing in the target project — run supabase/migrations/20261203_r145_target_project.sql first",
      };
      continue;
    }
    const allowedSet = new Set(allowed);

    let copied = 0;
    let error: string | null = null;
    for (let offset = 0; offset < total; offset += PAGE) {
      const rows = await fetchPage(source, table, offset);
      if (rows.length === 0) break;
      // Drop columns the target does not know about so one extra column
      // in the source cannot abort the whole copy.
      const trimmed = rows.map((row) => {
        const out: Record<string, unknown> = {};
        for (const [k, v] of Object.entries(row)) {
          if (allowedSet.has(k)) out[k] = v;
        }
        return out;
      });
      const ins = await insertRows(target, table, trimmed);
      if (ins.error) {
        error = ins.error;
        break;
      }
      copied += ins.inserted;
    }

    results[table] = { source_rows: total, copied, error };
  }

  const targetCounts: Record<string, number | null> = {};
  for (const table of tables) {
    targetCounts[table] = await countRows(target, table);
  }

  return jsonResponse({
    ok: Object.values(results).every((r) => r.error === null),
    action,
    source: source.url,
    target: target.url,
    results,
    target_counts: targetCounts,
    note:
      "Row counts are the number of rows INSERTED. Re-running is safe (ignore-duplicates), so 'copied' can be lower than 'source_rows' on a second pass.",
  });
}
