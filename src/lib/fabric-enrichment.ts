// 2026-12-04 (R147): shared type for the fabric enrichment maps.
//
// The 64 fabric detail pages under /fabric/[slug]/ were measured at
// 469-620 visible words each — below the ~700-word floor where Google
// treats a page as thin content. Three sets of authored-but-never-
// rendered fields were the reason:
//
//   1. fabric-extra.ts (24 fabrics): `characteristics` and `bestForList`
//      were never populated, so the "Key characteristics" list rendered
//      empty and the "Best for" grid did not appear at all.
//   2. fabric-data.ts (40 fabrics): `sections`, `processCompatibility` and
//      `sublimationSuitability` were never populated, so those pages had
//      no long-form guide, no print-process rating table and no
//      "can I sublimation-print on this?" answer block.
//
// The enrichment maps below fill those gaps. Each map is keyed by fabric
// slug and merged onto the base catalogue in fabric-data.ts.

import type { PrintMethod } from "./fabric-data";

export type FabricEnrichment = {
  characteristics?: string[];
  bestForList?: string[];
  sections?: { heading: string; body: string }[];
  sublimationSuitability?: string;
  processCompatibility?: { process: PrintMethod; rating: number; note: string }[];
};
