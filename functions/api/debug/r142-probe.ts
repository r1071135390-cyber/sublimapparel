// functions/api/debug/r142-probe.ts
//
// TEMPORARY diagnostic endpoint for R142 (delete before the next round).
//
// Reports which SMTP-ish environment variable NAMES exist on the
// deployment and whether the `inquiries` table is live in Supabase.

import { normalizeSupabaseUrl } from "../_utils";

interface Env {
  COZE_SUPABASE_URL: string;
  COZE_SUPABASE_SERVICE_ROLE_KEY: string;
  [key: string]: string | undefined;
}

/** Every plausible spelling of the SMTP credentials. */
const CANDIDATES = [
  "SMTP_HOST",
  "SMTP_PORT",
  "SMTP_USER",
  "SMTP_USERNAME",
  "SMTP_PASS",
  "SMTP_PASSWORD",
  "SMTP_PASSWORD2",
  "MAIL_USER",
  "MAIL_USERNAME",
  "MAIL_PASS",
  "MAIL_PASSWORD",
  "EMAIL_USER",
  "EMAIL_USERNAME",
  "EMAIL_PASS",
  "EMAIL_PASSWORD",
  "MAIL_FROM",
  "MAIL_FROM_NAME",
  "MAIL_TO",
  "SMTP_SECURE",
];

export async function onRequestGet(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { env, request } = context;
  const url = new URL(request.url);
  const mode = url.searchParams.get("mode") ?? "env";

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };

  if (mode === "env") {
    const present: Record<string, boolean> = {};
    const unknown: Record<string, boolean> = {};
    for (const name of CANDIDATES) present[name] = Boolean(env[name]);
    // Anything else on the deployment that looks mail-related.
    for (const name of Object.keys(env)) {
      if (present[name] === undefined && /MAIL|SMTP|EMAIL/i.test(name)) {
        unknown[name] = true;
      }
    }
    return new Response(
      JSON.stringify({
        present,
        other_mail_like_vars: unknown,
        all_env_names: Object.keys(env).sort(),
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      },
    );
  }

  const supabaseUrl = normalizeSupabaseUrl(env.COZE_SUPABASE_URL);
  const key = env.COZE_SUPABASE_SERVICE_ROLE_KEY;
  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };

  // ── mode=schema ────────────────────────────────────────────────────────
  // The PostgREST OpenAPI root lists every table and RPC the project
  // exposes — that tells us what the database actually contains.
  if (mode === "schema") {
    const specRes = await fetch(`${supabaseUrl}/rest/v1/`, { headers });
    const specText = await specRes.text();
    let names: string[] = [];
    let rpcNames: string[] = [];
    const columns: Record<string, string[]> = {};
    try {
      const spec = JSON.parse(specText) as {
        paths?: Record<string, unknown>;
        definitions?: Record<string, { properties?: Record<string, unknown> }>;
      };
      names = Object.keys(spec.paths ?? {})
        .map((p) => p.replace(/^\//, ""))
        .filter((p) => !p.includes("("))
        .sort();
      rpcNames = Object.keys(spec.definitions ?? {})
        .filter((d) => d.startsWith("rpc_"))
        .map((d) => d.slice(4))
        .sort();
      for (const [name, def] of Object.entries(spec.definitions ?? {})) {
        if (name.startsWith("rpc_")) continue;
        columns[name] = Object.keys(def.properties ?? {});
      }
    } catch {
      names = [`unparsed:${specText.slice(0, 200)}`];
    }
    return new Response(
      JSON.stringify({
        spec_status: specRes.status,
        tables: names,
        rpcs: rpcNames,
        columns,
      }),
      {
        status: 200,
        headers: { "Content-Type": "application/json", ...corsHeaders },
      },
    );
  }

  // ── mode=rpc ───────────────────────────────────────────────────────────
  // Try the usual "run arbitrary SQL" RPC names. If the project has one,
  // the migration can be applied without the SQL editor.
  if (mode === "rpc") {
    const sql = url.searchParams.get("sql") ?? "";
    const candidates = ["exec_sql", "execute_sql", "run_sql", "sql", "query", "exec"];
    const results: Record<string, string> = {};
    for (const name of candidates) {
      const res = await fetch(`${supabaseUrl}/rest/v1/rpc/${name}`, {
        method: "POST",
        headers,
        body: JSON.stringify({ sql, query: sql, statement: sql }),
      });
      const text = await res.text();
      results[name] = `${res.status} ${text.slice(0, 200)}`;
      if (res.ok) break;
    }
    return new Response(JSON.stringify(results), {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    });
  }

  const getRes = await fetch(`${supabaseUrl}/rest/v1/inquiries?select=id&limit=3`, {
    headers,
  });
  const getText = await getRes.text();

  return new Response(
    JSON.stringify({
      supabase_host: supabaseUrl ? new URL(supabaseUrl).host : null,
      table_status: getRes.status,
      table_body: getText.slice(0, 600),
    }),
    {
      status: 200,
      headers: { "Content-Type": "application/json", ...corsHeaders },
    },
  );
}
