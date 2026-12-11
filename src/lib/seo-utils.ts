// Shared SERP title / meta-description builders.
//
// Why these live in one place: `src/app/layout.tsx` sets
// `title.template = "%s | SublimApparel"`, so a page-level title is
// suffixed with " | SublimApparel" (16 chars) unless the page opts out with
// `title: { absolute: ... }`. Google renders roughly 60 characters of a
// SERP title, so the page budget is:
//   - templated pages  -> 44 chars of page-level title
//   - absolute pages   -> 60 chars including the brand suffix
// Every title/description on the landing-page templates (product / fabric /
// tag) is produced here so the budget is enforced in exactly one spot
// instead of drifting per route.
//
// 2026-12-03 (R146): the 121 product pages, 64 fabric pages and 81 tag
// archives all shipped titles over 60 chars because each route appended its
// own suffix ("— Custom All-Over Print | MOQ 50") on top of a product name
// that already started with "Custom All-Over Print ". These builders strip
// the duplication and clamp the result.
//
// Budget rule used everywhere below: keep the highest-value search terms
// (product identity + process keyword + brand) and drop the least valuable
// one first — never truncate mid-word, never emit a duplicate title.

export const TITLE_MAX = 60;
export const DESC_MAX = 155;
const BRAND = " | SublimApparel";

/** Cut a string to `max` on a word boundary, never leaving a dangling word. */
export function clampTitle(text: string, max: number = TITLE_MAX): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  const boundary = cut.lastIndexOf(" ");
  const trimmed = boundary > 0 ? cut.slice(0, boundary) : cut;
  return trimmed.replace(/[\s,;:.·\-—|]+$/, "");
}

/**
 * Clamp a meta description to `max` characters, preferring a sentence break
 * so the snippet ends on a complete thought instead of mid-phrase.
 */
export function clampDescription(text: string, max: number = DESC_MAX): string {
  if (text.length <= max) return text;
  const window = text.slice(0, max + 1);
  const sentenceEnd = window.lastIndexOf(". ");
  // Only fall back to a sentence break when it keeps most of the snippet.
  // Otherwise a long second sentence dropped the description to its first
  // sentence only (e.g. 60 characters instead of ~150).
  if (sentenceEnd > max * 0.7) return window.slice(0, sentenceEnd + 1);
  const cut = window.slice(0, max);
  const boundary = cut.lastIndexOf(" ");
  const trimmed = boundary > 0 ? cut.slice(0, boundary) : cut;
  return trimmed.replace(/[\s,;:.·\-—]+$/, "") + "…";
}

/** Pick the first candidate that fits `max`, else clamp the first one. */
export function pickTitle(candidates: string[], max: number = TITLE_MAX): string {
  for (const candidate of candidates) {
    if (candidate.length <= max) return candidate;
  }
  return clampTitle(candidates[0] ?? "", max);
}

// ---- Product ---------------------------------------------------------------

/**
 * Product identity, in progressively shorter variants:
 *  - full       : name minus the "Custom All-Over Print " prefix and any
 *                 parenthetical, e.g. "Mens Loose Sleeveless Hoodie 320GSM"
 *  - noGsm      : full minus the GSM weight token
 *  - noWith     : full minus a trailing "With …" clause
 *  - noGsmNoWith: both
 */
function productCore(name: string) {
  const full = name
    .replace(/^Custom\s+(All-Over\s+Print\s+)?/i, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const noGsm = full.replace(/\s+\d{2,4}\s*GSM\b/gi, "").trim();
  const noWith = full.replace(/\s+With\s+.*$/i, "").trim();
  const noGsmNoWith = noGsm.replace(/\s+With\s+.*$/i, "").trim();
  return { full, noGsm, noWith, noGsmNoWith };
}

/**
 * Product title.
 *
 * The raw product name already begins with "Custom All-Over Print ", so the
 * old template appended a second "— Custom All-Over Print | MOQ 50" and blew
 * past 100 characters.
 *
 * Priority when the title has to lose something:
 *   1. "Custom All-Over Print {core} | SublimApparel"  (process keyword + brand)
 *   2. "All-Over Print {core} | SublimApparel"         (drop "Custom")
 *   3. "Custom All-Over Print {core}"                   (drop the brand)
 *   4. "Custom {core} | SublimApparel"                 (drop the process keyword)
 *   5. "Custom {core}"
 * The process keyword outranks the brand suffix: "all-over print" is the
 * query modifier this whole site ranks for, while the brand is already shown
 * next to every result by Google. `core` itself is shortened (GSM token /
 * "With …" clause) before we give up on either, because that is the part
 * that identifies the product.
 */
export function buildProductTitle(name: string): string {
  const core = productCore(name);
  const variants = [core.full, core.noGsm, core.noWith, core.noGsmNoWith];
  const candidates: string[] = [];
  for (const v of variants) {
    candidates.push(`Custom All-Over Print ${v}${BRAND}`);
  }
  for (const v of variants) {
    candidates.push(`All-Over Print ${v}${BRAND}`);
  }
  for (const v of variants) {
    candidates.push(`Custom All-Over Print ${v}`);
  }
  for (const v of variants) {
    candidates.push(`Custom ${v}${BRAND}`);
  }
  for (const v of variants) {
    candidates.push(`Custom ${v}`);
  }
  return pickTitle(candidates);
}

/**
 * Product meta description.
 *
 * The old description ran 170–190 characters, so Google cut it mid-phrase
 * and the MOQ / DDP terms were the part that got dropped. Each candidate
 * below keeps the buyer-intent terms (fabric, MOQ, DDP) and we pick the
 * longest one that still fits the 155-character SERP budget.
 */
export function buildProductDescription(input: {
  name: string;
  fabricCount: number;
  moq: number;
  destination: string;
}): string {
  const noun = input.name
    .replace(/^Custom\s+(All-Over\s+Print\s+)?/i, "")
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+/g, " ")
    .trim();
  const { fabricCount, moq, destination } = input;
  const fabricPhrase =
    fabricCount === 1 ? "1 fabric option" : `${fabricCount} fabric options`;
  const candidates = [
    `${noun}. Sublimation & all-over print on cotton, cut & sewn in Yiwu. ${fabricPhrase}, MOQ ${moq} pcs, DDP to ${destination}.`,
    `${noun}. Sublimation & all-over print on cotton, cut & sewn in Yiwu. MOQ ${moq} pcs, DDP to ${destination}.`,
    `${noun}. All-over print on cotton, cut & sewn in Yiwu. MOQ ${moq} pcs, DDP to ${destination}.`,
    `${noun}. All-over print on cotton, cut & sewn in Yiwu.`,
  ];
  for (const candidate of candidates) {
    if (candidate.length <= DESC_MAX) return candidate;
  }
  return clampDescription(candidates[0]);
}

// ---- Fabric ----------------------------------------------------------------

/**
 * Fabric title.
 *
 * 24 of the 64 fabrics live in `fabric-extra.ts` and carry a `title`
 * ("Cotton Jersey Fabric — 100% Cotton Knit for DTG/DTF Printing") but no
 * `h1`, so the route used `fabric.h1` and emitted NO <title> tag at all.
 * We now fall back to `title` and use the part before the em dash, which is
 * the material + fabric-type phrase buyers actually search for.
 *
 * The composition ("100% Polyester", "92% Poly + 8% Spandex") is a real query
 * modifier — "chambray fabric cotton" needs it — so it is kept in preference
 * to the brand suffix when the two no longer fit the 60-character budget.
 */
export function buildFabricTitle(fabric: {
  h1?: string;
  title?: string;
  name: string;
  comp: string;
}): string {
  const raw = fabric.h1 ?? fabric.title ?? fabric.name;
  const head = raw.split(" — ")[0].trim();
  // "100% Cotton or Cotton-Linen" -> "100% Cotton" keeps the primary
  // composition, which is the part buyers filter on.
  const comp = fabric.comp
    .replace(/\s*\([^)]*\)/g, "")
    .replace(/\s+or\s+.*$/i, "")
    .replace(/\s*\+\s*.*$/, "")
    .trim();
  return pickTitle([
    `${head} — ${comp}${BRAND}`,
    `${head}${BRAND}`,
    `${head} — ${comp}`,
    head,
  ]);
}

/**
 * Fabric meta description.
 *
 * The stored descriptions run 140–180 characters. Clamping happens at
 * render time (not in the data file) so the on-page copy, the JSON-LD
 * description and the internal-search blurb keep the full sentence.
 */
export function buildFabricDescription(description: string): string {
  return clampDescription(description);
}

// ---- Case study categories -------------------------------------------------

/**
 * Case-study category title.
 *
 * These 12 pages shipped `${ind.title} Case Studies — SublimApparel` as a
 * plain string, so the root layout appended a SECOND " | SublimApparel" on
 * top. Every one of them rendered "… — SublimApparel | SublimApparel", and
 * the three longest labels ("Schools, Universities & Greek Life",
 * "Promotional Products Distributors") also blew past 60 characters.
 *
 * The brand suffix is written explicitly here so the whole string fits the
 * SERP budget, and the fallback drops the brand before it drops "Case
 * Studies" — the case-study keyword is what the page actually ranks for.
 */
export function buildCaseCategoryTitle(label: string): string {
  return pickTitle([
    `${label} Case Studies | SublimApparel`,
    `${label} Case Studies`,
    label,
  ]);
}

/**
 * Case-study category meta description.
 *
 * The industry blurbs run 140–174 characters. Clamping mid-sentence would
 * cut the commercial terms ("Fontana warehouse", "duty paid") off the end,
 * so the blurb is trimmed on a sentence boundary instead — which keeps the
 * first complete sentence and drops the rest.
 */
export function buildCaseCategoryDescription(blurb: string): string {
  return clampDescription(blurb);
}

// ---- Tag archive ------------------------------------------------------------

export type SeoTagDimension = "category" | "sport" | "scenario";

/**
 * Tag archive title.
 *
 * The old templates ended with "… | All-Over Print" and then the layout
 * appended " | SublimApparel" on top, pushing 20 of the 81 pages past 60
 * characters. The brand suffix is now written in explicitly so the whole
 * string fits the SERP budget.
 */
export function buildTagTitle(dim: SeoTagDimension, label: string): string {
  const candidates: Record<SeoTagDimension, string[]> = {
    category: [
      `Custom ${label} | All-Over Print | MOQ 50${BRAND}`,
      `Custom ${label} | All-Over Print${BRAND}`,
      `Custom ${label}${BRAND}`,
    ],
    sport: [
      `Custom ${label} Jerseys | All-Over Print${BRAND}`,
      `Custom ${label} Jerseys${BRAND}`,
      `Custom ${label} | All-Over Print${BRAND}`,
    ],
    scenario: [
      `Custom ${label} Apparel | All-Over Print${BRAND}`,
      `Custom ${label} Apparel${BRAND}`,
      `Custom ${label} | All-Over Print${BRAND}`,
    ],
  };
  return pickTitle(candidates[dim]);
}

/**
 * Tag archive meta description.
 *
 * The old descriptions were 160–185 characters, so Google truncated them
 * before the "MOQ 50 / DDP" proof points. The rewritten versions lead with
 * the material + process and close with MOQ, sample time and shipping.
 */
export function buildTagDescription(dim: SeoTagDimension, label: string): string {
  const tail = "MOQ 50 pcs, 7–10 day sample, DDP to 50+ countries.";
  const candidates: Record<SeoTagDimension, string[]> = {
    category: [
      `Custom ${label} with edge-to-edge sublimation & all-over print on cotton. ${tail}`,
      `Custom ${label} with all-over print on cotton, cut & sewn in Yiwu. ${tail}`,
    ],
    sport: [
      `Custom ${label} jerseys and kits with edge-to-edge all-over sublimation print. ${tail}`,
      `Custom ${label} jerseys with all-over sublimation print, cut & sewn in Yiwu. ${tail}`,
    ],
    scenario: [
      `Custom ${label} apparel and merch in full-coverage all-over sublimation print. ${tail}`,
      `Custom ${label} apparel with all-over sublimation print, cut & sewn in Yiwu. ${tail}`,
    ],
  };
  for (const candidate of candidates[dim]) {
    if (candidate.length <= DESC_MAX) return candidate;
  }
  return clampDescription(candidates[dim][0]);
}
