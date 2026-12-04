import { JsonLd } from "@/components/json-ld";
import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RequestQuoteLink } from "@/components/request-quote-link";
import { buildBreadcrumbJsonLd, buildFaqPageNode, buildComparisonJsonLd } from "@/lib/breadcrumb";
import { buildPageMetadata } from "@/lib/page-metadata";
import { UnifiedContactCta } from "@/components/unified-contact-cta";
import { PageGeoAnswerBlock } from "@/components/geo-answer-block";

// 2026-09-11 push (Round 4): same fix as /production/ — switch to buildPageMetadata
// so the title doesn't pick up a duplicate "| SublimApparel" suffix from the
// layout's title template. Title becomes keyword-rich; brand signals come from
// canonical + OG siteName.
export const metadata: Metadata = buildPageMetadata({
  title: "DDP vs FOB Shipping: Which Is Right?",
  // 2026-09-11 push (Round 5): tightened from 165 → 152 chars to fit Google's
  // 160-char SERP cap.
  description:
    "DDP (Delivered Duty Paid) vs FOB (Free on Board) shipping for overseas apparel: who pays duties, who handles customs, risk, and which saves money.",
  ogTitle: "DDP vs FOB — Which Shipping Terms Fit Your Apparel Order?",
  ogDescription:
    "Duty exposure, customs clearance, risk, and total landed cost. Side-by-side for B2B buyers sourcing from China.",
  keywords: [
    "DDP vs FOB shipping",
    "DDP shipping China",
    "FOB vs DDP apparel",
    "customs duty B2B",
    "landed cost China apparel",
    "DDP shipping USA",
    "FOB shipping apparel",
    "import duty customs",
    "apparel shipping terms",
    "DDP to door shipping",
    "China apparel import",
    "apparel logistics terms",
    "DDP vs FOB comparison",
    "which is better DDP or FOB",
    "DDP shipping explained",
    "FOB shipping explained",
    "import shipping DDP FOB",
    "DDP FOB difference",
    "DDP vs FOB for small business",
    "DDP vs FOB cost",
    "DDP vs FOB pros cons",
    "China shipping DDP FOB",
    "DDP FOB decision guide",
    "apparel shipping DDP FOB",
    "import duty DDP FOB",
    "DDP vs FOB custom apparel",
    "FOB DDP comparison chart",
    "DDP FOB which to choose",
    "first time importer DDP FOB",
    "DDP vs FOB bulk apparel",
    "DDP FOB for Amazon FBA",
    "DDP FOB Shopify brands",
    "DDP FOB for e-commerce",
    "DDP FOB clothing import",
    "DDP FOB textile shipping",
    "delivered duty paid vs free on board",
    "DDP vs FOB for Amazon FBA",
    "DDP vs FOB cost comparison",
    "DDP vs FOB customs clearance",
    "DDP vs FOB tariff paid",
    "DDP vs FOB shipping apparel",
    "DDP vs FOB bulk shipping",
    "DDP vs FOB international shipping",
    "DDP vs FOB which is better",
    "DDP vs FOB for Shopify brands",
    "DDP vs FOB startup shipping",
    "DDP vs FOB B2B shipping",
    "DDP vs FOB shipping guide",
    "DDP vs FOB clothing import",
    "DDP vs FOB apparel import",
    "DDP vs FOB from China",
    "DDP vs FOB Yiwu shipping",
    "DDP vs FOB buyer responsibilities",
    "DDP vs FOB seller responsibilities",
    "DDP vs FOB landed cost",
  ],
});

const breadcrumb = buildBreadcrumbJsonLd([
  { name: "Home", path: "https://sublimapparel.com/" },
  { name: "Compare", path: "https://sublimapparel.com/compare/" },
  { name: "DDP vs FOB", path: "https://sublimapparel.com/compare/ddp-vs-fob/" },
]);

const faqItems = [
  {
    q: "Is DDP more expensive than FOB?",
    a:
      "On paper, FOB looks cheaper because you only pay the factory + ocean freight. With DDP, the freight forwarder's quote includes duties, customs brokerage, and last-mile delivery. In practice, DDP is often cheaper in total because the forwarder buys duties at trade rates and consolidates shipments — most B2B buyers see 5-15% savings on landed cost with DDP.",
  },
  {
    q: "What happens if customs holds a FOB shipment?",
    a:
      "If you're on FOB terms, the shipment is in your name. You (or your broker) have to clear it, pay any duties owed, respond to any customs query, and arrange final delivery. If you're a small brand without a US/EU customs broker, this can stall your shipment at the port for 2-4 weeks. DDP avoids that because the factory's forwarder handles everything before delivery.",
  },
  {
    q: "Can I switch from FOB to DDP on the same order?",
    a:
      "Yes, but only before the goods leave the origin port. Once the cargo is on the vessel under FOB terms, ownership has transferred. If you realize mid-production that you can't handle customs, you can re-route the cargo to a DDP forwarder — but expect a 10-20% premium for the late change.",
  },
  {
    q: "Do US buyers really need DDP for small orders?",
    a:
      "For orders under $800 per shipment entering the US, Section 321 de minimis lets the package enter duty-free under a single consignee — this is what most dropshippers and small brands use. Once your shipment exceeds $800 (per consignee, per day), full customs clearance kicks in, and DDP becomes valuable.",
  },
  {
    q: "Which incoterm is best for first-time importers?",
    a:
      "DDP. If you have never imported before, you don't have a customs broker relationship, you don't know HTS classification, and you don't have a duty-payment account set up. DDP lets you receive the goods at your warehouse with one invoice. FOB is appropriate once you're doing 5+ containers per year and have a broker on retainer.",
  },
];

// 2026-09-12 (R47): FAQ inlined into the page @graph via buildFaqPageNode
// (additive cross-link fields: inLanguage, isPartOf → #webpage, about →
// #organization) so the FAQ joins the brand entity graph like every
// other page on the site.
const faqId = "https://sublimapparel.com/compare/ddp-vs-fob/#faq";
const webpageId = "https://sublimapparel.com/compare/ddp-vs-fob/#webpage";

// 2026-09-11 push (Round 8 part 2): add a proper WebPage entry so
// this comparison page joins the brand entity graph. The page is
// the canonical answer for "DDP vs FOB" / "which shipping term to
// use" type queries, so it deserves full structured data.
const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://sublimapparel.com/compare/ddp-vs-fob/#webpage",
  url: "https://sublimapparel.com/compare/ddp-vs-fob/",
  name: "DDP vs FOB Shipping: Which Is Right? | SublimApparel",
  description:
    "DDP (Delivered Duty Paid) vs FOB (Free on Board) shipping for overseas apparel: who pays duties, who handles customs, risk, and which saves money.",
  inLanguage: "en",
  isPartOf: { "@id": "https://sublimapparel.com/#website" },
  about: { "@id": "https://sublimapparel.com/#organization" },
  primaryImageOfPage: {
    "@type": "ImageObject",
    url: "https://sublimapparel.com/og/og-home.webp",
  },
  speakable: {
    "@type": "SpeakableSpecification",
    xpath: ["/html/body//h1", "/html/body//section[1]//p"],
  },
};

// 2026-09-12 (R33-B1): Comparison schema node for the
// DDP vs FOB side-by-side. The audience here is B2B buyers
// choosing an incoterm: DDP is best for first-time / small
// buyers who want one landed-cost invoice, FOB is best for
// high-volume importers with a customs broker on retainer.
// The two Thing nodes mirror the way the page frames them
// (incoterm = shipping term, not a physical product).
const comparisonJsonLd = buildComparisonJsonLd({
  slug: "ddp-vs-fob",
  name: "DDP vs FOB shipping terms — international apparel sourcing comparison",
  description:
    "Side-by-side comparison of DDP (Delivered Duty Paid) vs FOB (Free on Board) shipping terms for overseas apparel: who pays duties, who handles customs, who owns the risk in transit, cash flow, and which fits a small brand vs a high-volume importer.",
  sideA: {
    name: "DDP (Delivered Duty Paid)",
    description:
      "Incoterm where the factory's forwarder takes responsibility from the Yiwu factory all the way to the buyer's door: freight, customs clearance, duties, taxes, and last-mile delivery. One invoice, one lead time, risk on the forwarder.",
  },
  sideB: {
    name: "FOB (Free on Board)",
    description:
      "Incoterm where the buyer takes ownership once goods cross the ship's rail at the origin port. Buyer arranges ocean freight, customs clearance, duties, and final delivery. Cheaper on paper, but requires a customs broker and exposes the buyer to clearance risk.",
  },
  sharedContent:
    "International shipping term (incoterm) selection for B2B apparel orders",
  // 2026-09-12 (R54): cross-link the Comparison node to the two
  // related HowTo nodes (/shipping/ddp/ and /shipping/fob/).
  // Each entry is emitted as a `hasPart` HowTo on the
  // Comparison node so Google's entity graph knows the
  // comparison page points at the DDP and FOB detail HowTos.
  // Backward-compat: dropping these two entries reverts the
  // schema to the pre-R54 baseline (no `hasPart` on the
  // Comparison node).
  //
  // 2026-09-13 (R57): extend the `hasPart` list with the 5
  // country-specific DDP shipping HowTos (R55) so the
  // comparison node surfaces a complete 7-entry provenance
  // chain: DDP + FOB (the two incoterms being compared) and
  // the 5 country destinations buyers actually ship to. Each
  // entry resolves to a #howto @id that already lives on the
  // country landing pages' @graph, so the cross-link is
  // single-pass — Google parses the comparison page, sees the
  // 7 @id references, and joins all 7 HowTos in one go.
  // Gating: when the 5 country entries are dropped, the
  // schema reverts to the R56 baseline (2 hasPart entries
  // only), so this change is purely additive.
  hasPart: [
    {
      id: "https://sublimapparel.com/shipping/ddp/#howto",
      name: "How DDP Shipping from China to Your Door Works — Step by Step",
      url: "https://sublimapparel.com/shipping/ddp/",
    },
    {
      id: "https://sublimapparel.com/shipping/fob/#howto",
      name: "How FOB Shipping from China to Your Port Works — Step by Step",
      url: "https://sublimapparel.com/shipping/fob/",
    },
    // 2026-09-13 (R57): 5 country destination HowTos (USA /
    // UK / EU / AU / Canada). Each @id resolves to a #howto
    // node emitted by buildCountryDdpHowToNode in
    // /shipping/{slug}/. Names follow the helper's
    // `How DDP Shipping from China to <country> Works — Step
    // by Step` convention so Google can match the human-
    // readable title to the structured-data title.
    {
      id: "https://sublimapparel.com/shipping/usa/#howto",
      name: "How DDP Shipping from China to United States Works — Step by Step",
      url: "https://sublimapparel.com/shipping/usa/",
    },
    {
      id: "https://sublimapparel.com/shipping/uk/#howto",
      name: "How DDP Shipping from China to United Kingdom Works — Step by Step",
      url: "https://sublimapparel.com/shipping/uk/",
    },
    {
      id: "https://sublimapparel.com/shipping/eu/#howto",
      name: "How DDP Shipping from China to European Union Works — Step by Step",
      url: "https://sublimapparel.com/shipping/eu/",
    },
    {
      id: "https://sublimapparel.com/shipping/au/#howto",
      name: "How DDP Shipping from China to Australia Works — Step by Step",
      url: "https://sublimapparel.com/shipping/au/",
    },
    {
      id: "https://sublimapparel.com/shipping/canada/#howto",
      name: "How DDP Shipping from China to Canada Works — Step by Step",
      url: "https://sublimapparel.com/shipping/canada/",
    },
  ],
});

// 2026-09-12 (R35): consolidate all JSON-LD into a single @graph block.
// R47: FAQ now inlined via buildFaqPageNode.
const pageGraph = {
  "@context": "https://schema.org",
  "@graph": [
    breadcrumb,
    webPageJsonLd,
    buildFaqPageNode(faqId, webpageId, faqItems),
    comparisonJsonLd,
  ],
};

const rows = [
  {
    label: "Who pays duties",
    fob: "You (the buyer)",
    ddp: "The factory's forwarder",
  },
  {
    label: "Who handles customs clearance",
    fob: "You or your broker",
    ddp: "Factory's forwarder",
  },
  {
    label: "Who owns goods in transit",
    fob: "You, once goods cross the ship's rail at origin port",
    ddp: "Forwarder, until goods are delivered to your door",
  },
  {
    label: "Risk during transit",
    fob: "Yours (from origin port onward)",
    ddp: "Forwarder's (door-to-door)",
  },
  {
    label: "Best for small / first-time buyers",
    fob: "No — requires customs broker",
    ddp: "Yes — one invoice, no broker needed",
  },
  {
    label: "Best for high-volume importers",
    fob: "Yes — direct control, lower per-unit duty",
    ddp: "Sometimes — depends on forwarder rates",
  },
  {
    label: "Total landed cost visibility",
    fob: "Hidden — duty added on top of factory + freight quote",
    ddp: "Transparent — all-in one delivered price",
  },
  {
    label: "Cash flow",
    fob: "Pay factory, then freight, then duties (3 invoices, 3 timings)",
    ddp: "Pay one delivered invoice",
  },
  {
    label: "Customs holdup risk",
    fob: "High if you don't have a broker",
    ddp: "Low — forwarder handles it daily",
  },
  {
    label: "Lead time from PO to door",
    fob: "25-45 days (port-to-port, plus your clearance)",
    ddp: "20-40 days (door-to-door, predictable)",
  },
];

export default function DdpVsFobPage() {
  return (
    <>
      <main className="min-h-screen bg-white text-black">
        {/* 2026-09-18 (R73 GEO): AI-crawler Direct Answer block at the very top
            of <main> so Perplexity / ChatGPT Search / Gemini can lift a
            stable 60-word answer before they hit the visual hero. */}
        <PageGeoAnswerBlock path="/compare/ddp-vs-fob/" />
        <section className="border-b-4 border-black bg-[#f5f5f5] py-20">
          <div className="mx-auto max-w-5xl px-6">
            <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#00c2ff]">
              Buyer&apos;s Guide · Shipping Terms Comparison
            </p>
            <h1 className="text-4xl font-extrabold leading-[1.1] tracking-tight md:text-6xl">
              DDP vs FOB shipping: which terms fit your order?
            </h1>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/shipping/ddp/"
                className="inline-flex items-center gap-2 border-2 border-black bg-[#ff4d00] px-5 py-3 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
              >
                Full DDP guide
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                href="/shipping/fob/"
                className="inline-flex items-center gap-2 border-2 border-black bg-white px-5 py-3 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
              >
                Full FOB guide
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
              <Link
                href="/shipping/"
                className="inline-flex items-center gap-2 px-5 py-3 text-sm font-black uppercase tracking-wider text-black underline underline-offset-4 hover:text-[#cc3d00]"
              >
                All shipping terms
                <ArrowRight size={16} strokeWidth={2.5} />
              </Link>
            </div>
            <p className="mt-6 max-w-3xl text-lg text-[#6b6b6b] md:text-xl">
              Both terms get the goods from China to your door. The difference is who
              pays duties, who handles customs, and who owns the risk in transit. Here&apos;s
              the side-by-side.
            </p>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Quick answer
            </h2>
            <div className="mt-6 grid gap-4 md:grid-cols-2">
              <div className="rounded-lg border-2 border-black bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#00c2ff]">
                  Choose FOB if
                </p>
                <p className="mt-2 text-lg font-bold">
                  You have a US/EU customs broker and import 5+ containers per year.
                </p>
                <p className="mt-2 text-sm text-[#6b6b6b]">
                  Best for: large brands, vertical retailers, frequent importers.
                </p>
              </div>
              <div className="rounded-lg border-2 border-black bg-white p-6">
                <p className="text-xs font-bold uppercase tracking-widest text-[#ff4d00]">
                  Choose DDP if
                </p>
                <p className="mt-2 text-lg font-bold">
                  You&apos;re a small brand, first-time importer, or want a one-invoice landed cost.
                </p>
                <p className="mt-2 text-sm text-[#6b6b6b]">
                  Best for: dropshippers, e-com brands, agencies, event merch.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="border-y-2 border-black bg-white py-16">
          <div className="mx-auto max-w-6xl px-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Side-by-side comparison
            </h2>
            <div className="mt-8 overflow-x-auto">
              {/* 2026-09-11 (R21-B): explicit Schema.org Table markup so Google
                  AI Overviews can reuse this side-by-side comparison as a
                  direct answer for "DDP vs FOB" PAA queries. */}
              <table
                itemScope
                itemType="https://schema.org/Table"
                className="w-full border-collapse text-left"
              >
                <thead>
                  <tr className="border-b-2 border-black">
                    <th className="w-1/4 py-4 pr-4 text-sm font-bold uppercase tracking-widest">
                      Dimension
                    </th>
                    <th className="w-3/8 py-4 pr-4 text-sm font-bold uppercase tracking-widest text-[#00c2ff]">
                      FOB
                    </th>
                    <th className="w-3/8 py-4 text-sm font-bold uppercase tracking-widest text-[#ff4d00]">
                      DDP
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((row) => (
                    <tr key={row.label} className="border-b border-[#e5e5e5] align-top">
                      <td className="py-5 pr-4 font-bold">{row.label}</td>
                      <td className="py-5 pr-4 text-sm text-[#1a1a1a]">{row.fob}</td>
                      <td className="py-5 text-sm text-[#1a1a1a]">{row.ddp}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        <section className="bg-[#0a0a0a] py-16 text-white">
          <div className="mx-auto max-w-5xl px-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              When DDP saves money
            </h2>
            <p className="mt-4 max-w-3xl text-lg text-[#a0a0a0]">
              DDP looks like a premium service, but on small-to-medium B2B orders the
              factory&apos;s forwarder usually beats your own broker on three line items:
            </p>
            <ul className="mt-6 space-y-4 text-lg">
              <li className="flex gap-3">
                <span className="text-[#00c2ff]">›</span>
                <p>
                  <span className="font-bold">Duty rate.</span>{" "}
                  <span className="text-[#a0a0a0]">
                    Forwarders negotiate trade-rate discounts (often 1-3% below posted
                    duty) and consolidate HTS classifications across clients.
                  </span>
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-[#00c2ff]">›</span>
                <p>
                  <span className="font-bold">Last-mile delivery.</span>{" "}
                  <span className="text-[#a0a0a0]">
                    They have daily consolidation trucks; a one-off importer pays LTL
                    rates that are 30-50% higher per carton.
                  </span>
                </p>
              </li>
              <li className="flex gap-3">
                <span className="text-[#00c2ff]">›</span>
                <p>
                  <span className="font-bold">Demurrage risk.</span>{" "}
                  <span className="text-[#a0a0a0]">
                    If customs holds the shipment, demurrage at the destination port is
                    $80-300/day. The forwarder absorbs that on DDP; you pay it on FOB.
                  </span>
                </p>
              </li>
            </ul>
          </div>
        </section>

        <section className="py-16">
          <div className="mx-auto max-w-3xl px-6">
            <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
              Frequently asked questions
            </h2>
            <div className="mt-8 space-y-3">
              {faqItems.map((item) => (
                <details
                  key={item.q}
                  className="group rounded-lg border-2 border-[#e5e5e5] bg-white p-5 [&[open]]:border-black"
                >
                  <summary className="cursor-pointer text-lg font-bold marker:hidden">
                    {item.q}
                  </summary>
                  <p className="mt-3 text-base leading-relaxed text-[#3a3a3a]">
                    {item.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* 2026-09-13 (R61): unified 3-channel CTA. Replaces the
            legacy "Want a DDP quote with all duties included?" section
            so /compare/ddp-vs-fob/ shows the same quote-modal /
            WhatsApp / contact-form trio as the shipping hub and the
            other high-intent B2B comparison pages. The /shipping/ddp/
            learn-more anchor stays as an explicit link inside the
            quote card via the existing /shipping/ddp/ cross-link. */}
      </main>
      <UnifiedContactCta
        variant="full"
        sourceLabel="DDP vs FOB comparison"
        className="border-t-4 border-black"
      />
      {/* 2026-09-12 (R35): consolidated to single @graph block */}
      <JsonLd data={pageGraph} />
    </>
  );
}
