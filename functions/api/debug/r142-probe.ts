// functions/api/debug/r142-probe.ts
//
// TEMPORARY diagnostic endpoint for R142 (delete before the next round).
//
// It answers four questions that a single deploy can settle:
//   1. Does the `inquiries` table exist in Supabase yet?
//   2. What does a POST to that table actually return?
//   3. Does Cloudflare replace the body of a 5xx response returned by a
//      Pages Function? (the production /api/inquiry returned a bare
//      "error code: 502" text with no CORS headers, which suggested the
//      body was being swallowed)
//   4. Are the SMTP environment variables present on the deployment?

import { normalizeSupabaseUrl } from "../_utils";
import { connect } from "cloudflare:sockets";

interface Env {
  COZE_SUPABASE_URL: string;
  COZE_SUPABASE_SERVICE_ROLE_KEY: string;
  SMTP_HOST?: string;
  SMTP_PORT?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
  MAIL_FROM?: string;
  MAIL_TO?: string;
}

export async function onRequestGet(context: {
  request: Request;
  env: Env;
}): Promise<Response> {
  const { env, request } = context;
  const url = new URL(request.url);
  const mode = url.searchParams.get("mode") ?? "supabase";

  const corsHeaders = {
    "Access-Control-Allow-Origin": "*",
    "Access-Control-Allow-Methods": "GET, OPTIONS",
    "Access-Control-Allow-Headers": "Content-Type, Authorization",
  };

  // ── mode=status ────────────────────────────────────────────────────────
  // Returns a response with the requested status code and a recognisable
  // body so we can see whether Cloudflare passes the body through.
  if (mode === "status") {
    const code = Number(url.searchParams.get("code") ?? "502");
    return new Response(`CUSTOM-BODY-${code}`, {
      status: code,
      headers: { "Content-Type": "text/plain; charset=UTF-8", ...corsHeaders },
    });
  }

  // ── mode=env ───────────────────────────────────────────────────────────
  if (mode === "env") {
    const supabaseUrl = normalizeSupabaseUrl(env.COZE_SUPABASE_URL);
    return new Response(
      JSON.stringify({
        supabase_url_present: Boolean(env.COZE_SUPABASE_URL),
        supabase_url_host: supabaseUrl ? new URL(supabaseUrl).host : null,
        service_role_key_present: Boolean(env.COZE_SUPABASE_SERVICE_ROLE_KEY),
        smtp_host_present: Boolean(env.SMTP_HOST),
        smtp_port_present: Boolean(env.SMTP_PORT),
        smtp_user_present: Boolean(env.SMTP_USER),
        smtp_pass_present: Boolean(env.SMTP_PASS),
        mail_from_present: Boolean(env.MAIL_FROM),
        mail_to_present: Boolean(env.MAIL_TO),
        sockets_connect_type: typeof connect,
      }),
      { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } },
    );
  }

  // ── mode=supabase ──────────────────────────────────────────────────────
  const supabaseUrl = normalizeSupabaseUrl(env.COZE_SUPABASE_URL);
  const key = env.COZE_SUPABASE_SERVICE_ROLE_KEY;
  const headers = {
    apikey: key,
    Authorization: `Bearer ${key}`,
    "Content-Type": "application/json",
  };

  const getRes = await fetch(`${supabaseUrl}/rest/v1/inquiries?select=id&limit=1`, {
    headers,
  });
  const getText = await getRes.text();

  const postRes = await fetch(`${supabaseUrl}/rest/v1/inquiries`, {
    method: "POST",
    headers: { ...headers, Prefer: "return=representation" },
    body: JSON.stringify({
      kind: "newsletter",
      name: "R142 probe",
      email: "probe@example.com",
    }),
  });
  const postText = await postRes.text();

  return new Response(
    JSON.stringify({
      get: { status: getRes.status, body: getText.slice(0, 400) },
      post: { status: postRes.status, body: postText.slice(0, 400) },
    }),
    { status: 200, headers: { "Content-Type": "application/json", ...corsHeaders } },
  );
}
