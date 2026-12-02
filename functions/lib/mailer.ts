// functions/lib/mailer.ts
//
// Minimal SMTP client for the Cloudflare Pages Functions runtime.
//
// Why this file exists:
//   The site is a static export (`output: "export"` in next.config.ts), so
//   Next.js Route Handlers are never deployed — the only server-side
//   runtime is the Pages Functions worker under `functions/`. That worker
//   has no Node.js net/TLS stack (so nodemailer cannot run there) and it
//   does not expose `process.env` (Workers reads configuration from the
//   `env` argument of the handler instead).
//
//   So we speak SMTP directly over a TCP socket. The Workers runtime
//   provides `connect()` through the `cloudflare:sockets` module and SMTP
//   is one of the documented use cases for it.
//
// Configuration comes from Cloudflare Pages environment variables:
//
//   SMTP_HOST       SMTP host                (default: smtp.exmail.qq.com)
//   SMTP_PORT       SMTP port                (default: 465 — implicit TLS)
//   SMTP_USER       SMTP account             (e.g. info@sublimapparel.com)
//   SMTP_PASS       SMTP / client password   (the mailbox's "授权码")
//   MAIL_FROM       envelope + header sender (default: SMTP_USER)
//   MAIL_FROM_NAME  display name             (default: SublimApparel)
//   MAIL_TO         inbox for notifications  (default: info@sublimapparel.com)
//
// When SMTP_USER / SMTP_PASS are missing the module degrades gracefully:
// sendMail() reports `{ ok: false, error }` instead of throwing, so the
// calling endpoint can still store the inquiry and let the front-end
// offer the customer a mailto: fallback.

import { connect } from "cloudflare:sockets";
import type { Socket } from "cloudflare:sockets";

export interface MailEnv {
  SMTP_HOST?: string;
  SMTP_PORT?: string;
  SMTP_USER?: string;
  SMTP_PASS?: string;
  MAIL_FROM?: string;
  MAIL_FROM_NAME?: string;
  MAIL_TO?: string;
}

export interface MailMessage {
  /** Recipient. Falls back to MAIL_TO when omitted. */
  to?: string;
  subject: string;
  /** Plain-text body. */
  text: string;
  /** Optional HTML alternative. */
  html?: string;
  /** Address the reply should go to (usually the customer). */
  replyTo?: string;
}

export interface MailResult {
  ok: boolean;
  error?: string;
}

const DEFAULT_HOST = "smtp.exmail.qq.com";
const DEFAULT_PORT = 465;
const DEFAULT_FROM_NAME = "SublimApparel";
const DEFAULT_TO = "info@sublimapparel.com";
const EHLO_NAME = "sublimapparel.com";

/** True when both SMTP_USER and SMTP_PASS are present. */
export function isMailerConfigured(env: MailEnv): boolean {
  return Boolean(env.SMTP_USER?.trim() && env.SMTP_PASS?.trim());
}

/** The inbox notifications are delivered to. */
export function resolveMailTo(env: MailEnv): string {
  return env.MAIL_TO?.trim() || DEFAULT_TO;
}

// ── Low level helpers ─────────────────────────────────────────────────────

function toBase64(value: string): string {
  const bytes = new TextEncoder().encode(value);
  let binary = "";
  for (const byte of bytes) binary += String.fromCharCode(byte);
  return btoa(binary);
}

/** Base64 body split into 76-character lines, as required by RFC 5321. */
function encodeBody(value: string): string {
  const encoded = toBase64(value);
  const lines: string[] = [];
  for (let i = 0; i < encoded.length; i += 76) lines.push(encoded.slice(i, i + 76));
  return lines.join("\r\n");
}

/** RFC 2047 encoding — only applied when the value is not plain ASCII. */
function encodeHeaderValue(value: string): string {
  const cleaned = value.replace(/[\r\n]+/g, " ").trim();
  // eslint-disable-next-line no-control-regex
  if (/^[\x20-\x7E]*$/.test(cleaned)) return cleaned;
  return `=?UTF-8?B?${toBase64(cleaned)}?=`;
}

function formatAddress(name: string, address: string): string {
  if (!name) return `<${address}>`;
  return `${encodeHeaderValue(name)} <${address}>`;
}

// ── SMTP session ──────────────────────────────────────────────────────────

/**
 * One SMTP conversation over a single socket.
 *
 * The socket is typed with the local ambient declaration in
 * functions/types/cloudflare-sockets.d.ts — see the comment there for
 * why the declaration cannot come straight from @cloudflare/workers-types.
 */
class SmtpSession {
  private socket: Socket;
  private reader: ReadableStreamDefaultReader<Uint8Array>;
  private writer: WritableStreamDefaultWriter<Uint8Array>;
  private buffer = "";
  private readonly encoder = new TextEncoder();
  private readonly decoder = new TextDecoder("utf-8");

  constructor(socket: Socket) {
    this.socket = socket;
    this.reader = socket.readable.getReader();
    this.writer = socket.writable.getWriter();
  }

  /** Read one CRLF-terminated line out of the socket stream. */
  private async readLine(): Promise<string> {
    for (;;) {
      const newline = this.buffer.indexOf("\n");
      if (newline !== -1) {
        const line = this.buffer.slice(0, newline).replace(/\r$/, "");
        this.buffer = this.buffer.slice(newline + 1);
        return line;
      }
      const { value, done } = await this.reader.read();
      if (done) throw new Error("SMTP connection closed by the server");
      this.buffer += this.decoder.decode(value, { stream: true });
    }
  }

  /**
   * Read one SMTP reply. Multi-line replies ("250-A" … "250 B") are
   * collected until the final line arrives.
   */
  async readReply(): Promise<{ code: number; text: string }> {
    for (;;) {
      const line = await this.readLine();
      const match = /^(\d{3})([ -]?)/.exec(line);
      if (!match) continue;
      const code = Number(match[1]);
      if (match[2] !== "-") return { code, text: line };
    }
  }

  async write(raw: string): Promise<void> {
    await this.writer.write(this.encoder.encode(raw));
  }

  /** Send a command and assert the reply code is one of `expected`. */
  async command(raw: string, expected: number[]): Promise<string> {
    await this.write(raw);
    const reply = await this.readReply();
    if (!expected.includes(reply.code)) {
      throw new Error(
        `SMTP command failed: ${raw.split("\r\n")[0].trim()} -> ${reply.text.trim()}`,
      );
    }
    return reply.text;
  }

  /** Upgrade a plaintext socket to TLS and rebind the streams. */
  async startTls(hostname: string): Promise<void> {
    await this.command("STARTTLS\r\n", [220]);
    const secure = this.socket.startTls({ expectedServerHostname: hostname });
    this.socket = secure;
    this.reader = secure.readable.getReader();
    this.writer = secure.writable.getWriter();
    this.buffer = "";
  }

  async close(): Promise<void> {
    try {
      await this.writer.close();
    } catch {
      // The socket may already be gone — nothing to clean up.
    }
    try {
      await this.socket.close();
    } catch {
      // Same.
    }
  }
}

// ── Message assembly ──────────────────────────────────────────────────────

interface BuiltMessage {
  from: string;
  fromName: string;
  to: string;
  subject: string;
  text: string;
  html?: string;
  replyTo?: string;
}

function buildMessage(message: BuiltMessage): string {
  const headers: string[] = [
    `Date: ${new Date().toUTCString()}`,
    `From: ${formatAddress(message.fromName, message.from)}`,
    `To: <${message.to}>`,
    `Subject: ${encodeHeaderValue(message.subject)}`,
    `Message-ID: <${Date.now()}.${Math.random().toString(36).slice(2, 10)}@${EHLO_NAME}>`,
    "MIME-Version: 1.0",
  ];
  if (message.replyTo) headers.push(`Reply-To: <${message.replyTo}>`);

  if (message.html) {
    const boundary = `----=_SA_${Date.now().toString(36)}${Math.random().toString(36).slice(2, 8)}`;
    headers.push(`Content-Type: multipart/alternative; boundary="${boundary}"`);
    const body = [
      `--${boundary}`,
      'Content-Type: text/plain; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      encodeBody(message.text),
      `--${boundary}`,
      'Content-Type: text/html; charset="UTF-8"',
      "Content-Transfer-Encoding: base64",
      "",
      encodeBody(message.html),
      `--${boundary}--`,
      "",
    ].join("\r\n");
    return `${headers.join("\r\n")}\r\n\r\n${body}`;
  }

  headers.push('Content-Type: text/plain; charset="UTF-8"');
  headers.push("Content-Transfer-Encoding: base64");
  return `${headers.join("\r\n")}\r\n\r\n${encodeBody(message.text)}`;
}

// ── Public API ────────────────────────────────────────────────────────────

/**
 * Send one email over SMTP.
 *
 * Never throws — failures come back as `{ ok: false, error }` so the
 * calling endpoint can decide what to do (store the lead, fall back to
 * mailto, …).
 */
export async function sendMail(env: MailEnv, message: MailMessage): Promise<MailResult> {
  const user = env.SMTP_USER?.trim();
  const pass = env.SMTP_PASS?.trim();
  if (!user || !pass) {
    return { ok: false, error: "SMTP is not configured (SMTP_USER / SMTP_PASS missing)" };
  }

  const host = env.SMTP_HOST?.trim() || DEFAULT_HOST;
  const port = Number(env.SMTP_PORT?.trim() || String(DEFAULT_PORT));
  const from = env.MAIL_FROM?.trim() || user;
  const fromName = env.MAIL_FROM_NAME?.trim() || DEFAULT_FROM_NAME;
  const to = message.to?.trim() || resolveMailTo(env);

  let session: SmtpSession | null = null;
  try {
    const socket = connect(
      { hostname: host, port },
      { secureTransport: port === 465 ? "on" : port === 587 ? "starttls" : "off" },
    );
    session = new SmtpSession(socket);

    const greeting = await session.readReply();
    if (greeting.code !== 220) {
      throw new Error(`Unexpected SMTP greeting: ${greeting.text.trim()}`);
    }

    await session.command(`EHLO ${EHLO_NAME}\r\n`, [250]);

    if (port !== 465) {
      await session.startTls(host);
      await session.command(`EHLO ${EHLO_NAME}\r\n`, [250]);
    }

    // AUTH LOGIN — the mechanism QQ Exmail accepts for SMTP clients.
    await session.command("AUTH LOGIN\r\n", [334]);
    await session.command(`${toBase64(user)}\r\n`, [334]);
    await session.command(`${toBase64(pass)}\r\n`, [235]);

    await session.command(`MAIL FROM:<${from}>\r\n`, [250]);
    await session.command(`RCPT TO:<${to}>\r\n`, [250]);
    await session.command("DATA\r\n", [354]);

    const payload = buildMessage({
      from,
      fromName,
      to,
      subject: message.subject,
      text: message.text,
      html: message.html,
      replyTo: message.replyTo,
    });
    await session.write(`${payload}\r\n.\r\n`);
    const accepted = await session.readReply();
    if (accepted.code !== 250) {
      throw new Error(`SMTP rejected the message: ${accepted.text.trim()}`);
    }

    await session["command"]("QUIT\r\n", [221]);
    await session.close();
    return { ok: true };
  } catch (err) {
    if (session) await session.close();
    const detail = err instanceof Error ? err.message : String(err);
    return { ok: false, error: detail };
  }
}

/** Escape a value for safe inclusion in an HTML body. */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}
