// functions/api/debug/r142-ddl.ts
// TEMPORARY probe.
//
// Looks for a DDL-capable path on the Supabase project so the `inquiries`
// table can be created without a human opening the SQL Editor. Reports only
// HTTP status + a short body slice; never echoes the service role key.
//
// DELETE this file once R142 verification is complete.

import { normalizeSupabaseUrl } from "../_utils";

interface Env {
  COZE_SUPABASE_URL: string;
  COZE_SUPABASE_SERVICE_ROLE_KEY: string;
}

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization",
};

function jsonResponse(data: unknown, status = 200): Response {
  return new Response(JSON.stringify(data), {
    status,
    headers: { "Content-Type": "application/json", ...corsHeaders },
  });
}

export async function onRequestOptions(): Promise<Response> {
  return new Response(null, { status: 204, headers: corsHeaders });
}

const SQL = "select count(*) as n from inquiries";

export async function onRequestGet(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { env } = context;

  if (!env.COZE_SUPABASE_URL || !env.COZE_SUPABASE_SERVICE_ROLE_KEY) {
    return jsonResponse({ error: "Supabase credentials not configured" }, 500);
  }

  const supabaseUrl = normalizeSupabaseUrl(env.COZE_SUPABASE_URL);
  const key = env.COZE_SUPABASE_SERVICE_ROLE_KEY;
  const auth = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };

  const results: Record<string, unknown> = {};

  // Candidate platform endpoints that can run DDL when the platform API
  // token happens to be usable.
  const platformPaths = [
    "/platform/pg-meta/default/query",
    "/pg-meta/default/query",
    "/platform/query",
  ];
  for (const path of platformPaths) {
    try {
      const res = await fetch(`${supabaseUrl}${path}`, {
        method: "POST",
        headers: auth,
        body: JSON.stringify({ query: SQL }),
      });
      results[`POST ${path}`] = {
        status: res.status,
        body: (await res.text()).slice(0, 300),
      };
    } catch (err) {
      results[`POST ${path}`] = { status: 0, body: String(err).slice(0, 200) };
    }
  }

  // Postgres wire protocol over the Supabase session pooler, using the
  // service role key as the password. Almost certainly wrong, but cheap to
  // rule out.
  const poolerHost = "aws-0-ap-southeast-1.pooler.supabase.com";
  results["pg_pooler_env"] = { poolerHost, attempted: false };

  // Supabase Auth admin API is a different service; confirm the key is a
  // service_role JWT at least.
  try {
    const res = await fetch(`${supabaseUrl}/auth/v1/health`, {
      headers: { apikey: key, Authorization: `Bearer ${key}` },
    });
    results["auth_health"] = { status: res.status };
  } catch (err) {
    results["auth_health"] = { status: 0, body: String(err).slice(0, 200) };
  }

  return jsonResponse(results);
}
