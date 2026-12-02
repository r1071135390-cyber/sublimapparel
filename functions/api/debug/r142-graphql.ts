// functions/api/debug/r142-graphql.ts
// TEMPORARY probe.
//
// PostgREST answers PGRST205 both when a table does not exist and when it
// exists but is missing from the PostgREST schema cache. pg_graphql reads
// the system catalog directly, so it tells the two apart.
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

  // 1. Which project is this deployment really talking to?
  let host = "unknown";
  try {
    host = new URL(supabaseUrl).host;
  } catch {
    host = "unparseable";
  }

  // 2. Does pg_graphql see the table? It resolves names against the
  //    live catalog, not against the PostgREST schema cache.
  const introspection = {
    query: `query { __type(name: "inquiries") { name fields { name } } }`,
  };

  let graphql: { status: number; body: string } | null = null;
  try {
    const res = await fetch(`${supabaseUrl}/graphql/v1`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify(introspection),
    });
    graphql = { status: res.status, body: (await res.text()).slice(0, 2000) };
  } catch (err) {
    graphql = { status: 0, body: String(err) };
  }

  // 3. List every table the live catalog knows about, via the
  //    information_schema-backed GraphQL type map.
  let catalog: { status: number; body: string } | null = null;
  try {
    const res = await fetch(`${supabaseUrl}/graphql/v1`, {
      method: "POST",
      headers: {
        apikey: key,
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        query: `query { __schema { queryType { fields { name } } } }`,
      }),
    });
    catalog = { status: res.status, body: (await res.text()).slice(0, 4000) };
  } catch (err) {
    catalog = { status: 0, body: String(err) };
  }

  return jsonResponse({ host, graphql, catalog });
}
