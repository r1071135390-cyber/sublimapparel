// functions/types/cloudflare-sockets.d.ts
//
// Minimal ambient declaration for the `cloudflare:sockets` module used by
// the SMTP client (functions/lib/mailer.ts).
//
// Why this file exists:
//   @cloudflare/workers-types ships the declaration, but only inside a
//   file that TypeScript treats as a *module* (it is imported with
//   `import type { EventContext } from "@cloudflare/workers-types"` in
//   several admin endpoints). Its `declare module "cloudflare:sockets"`
//   block is therefore an *augmentation* rather than an ambient module
//   declaration, so `import { connect } from "cloudflare:sockets"` does
//   not resolve.
//
//   Pulling the whole package in as a global script
//   (`/// <reference types="@cloudflare/workers-types" />`) does resolve
//   it, but it also merges the Workers globals into the DOM lib scope
//   and breaks unrelated code (e.g. `Response.json()` becomes
//   `unknown` in src/app/administered/bank-accounts/BankAccountsClient.tsx).
//
//   So we declare just the slice of the API we use. The runtime module
//   is provided by the Workers runtime — this file only tells TypeScript
//   what it looks like.

declare module "cloudflare:sockets" {
  /** Options accepted by `connect()`. */
  export interface SocketOptions {
    /** "on" = TLS from the first byte, "off" = plain TCP, "starttls" = upgrade after EHLO. */
    secureTransport?: "on" | "off" | "starttls";
    /** Keep the socket half-open when the remote side closes the write side. */
    allowHalfOpen?: boolean;
    /** Size of the socket's internal buffer, in bytes. */
    highWaterMark?: number;
  }

  /** Host + port pair for `connect()`. */
  export interface SocketAddress {
    hostname: string;
    port: number;
  }

  /** A TCP (or TLS) socket. */
  export interface Socket {
    /** Bytes coming from the remote end. */
    readable: ReadableStream<Uint8Array>;
    /** Bytes going to the remote end. */
    writable: WritableStream<Uint8Array>;
    /** Resolves when the socket is fully closed. */
    closed: Promise<void>;
    /** Resolves with the local/remote addresses once connected. */
    opened: Promise<{ remoteAddress?: string; localAddress?: string }>;
    /** True once the socket has been upgraded to TLS. */
    upgraded: boolean;
    /** The TLS mode this socket was opened with. */
    secureTransport: "on" | "off" | "starttls";
    /** Close the socket. */
    close(): Promise<void>;
    /** Upgrade a plain socket to TLS. */
    startTls(options?: { expectedServerHostname?: string }): Socket;
  }

  /** Open a TCP socket to `address`. */
  export function connect(
    address: string | SocketAddress,
    options?: SocketOptions
  ): Socket;
}
