// functions/api/debug/r144-recon.ts
//
// TEMPORARY — R145 Supabase project migration recon.
//
// Dumps the OpenAPI schema and the row count of every table of the
// project the site currently points at, so the target project can be
// given exactly the same structure. No row contents are returned —
// only column names, types and counts — so nothing customer-facing is
// exposed while this endpoint is live.
//
// DELETE this file once the migration is verified.

import { normalizeSupabaseUrl } from "../_utils";

interface Env {
  COZE_SUPABASE_URL: string;
  COZE_SUPABASE_SERVICE_ROLE_KEY: string;
}

export async function onRequestGet(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { env } = context;
  const base = normalizeSupabaseUrl(env.COZE_SUPABASE_URL);
  const key = env.COZE_SUPABASE_SERVICE_ROLE_KEY;

  if (!base || !key) {
    return new Response(JSON.stringify({ error: "Supabase not configured" }), {
      status: 500,
      headers: { "Content-Type": "application/json" },
    });
  }

  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    Accept: "application/openapi+json",
  };

  const specRes = await fetch(`${base}/rest/v1/`, { headers });
  const specText = await specRes.text();
  let spec: unknown;
  try {
    spec = JSON.parse(specText);
  } catch {
    spec = { raw: specText.slice(0, 2000) };
  }

  const paths =
    (spec as { paths?: Record<string, unknown> }).paths ?? {};
  const tables = Object.keys(paths)
    .filter((p) => p.startsWith("/") && !p.startsWith("/rpc/"))
    .map((p) => p.slice(1))
    .filter((n) => n.length > 0 && !n.includes("?"));

  // The count request must NOT carry the OpenAPI Accept header: with it
  // PostgREST answers with the schema document instead of rows, and the
  // `content-range` header that carries the total never appears.
  const rowHeaders = {
    apikey: key,
    Authorization: `Bearer ${key}`,
  };
  const counts: Record<string, number | null> = {};
  for (const table of tables) {
    const res = await fetch(`${base}/rest/v1/${table}?select=*&limit=1`, {
      headers: { ...rowHeaders, Prefer: "count=exact" },
    });
    const range = res.headers.get("content-range") ?? "";
    const match = /\/(\d+)\s*$/.exec(range);
    counts[table] = match ? Number(match[1]) : null;
  }

  const functions = Object.keys(paths).filter((p) => p.startsWith("/rpc/"));

  return new Response(
    JSON.stringify({
      source: base,
      tables,
      functions,
      counts,
      spec,
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": "no-store" },
    },
  );
}
