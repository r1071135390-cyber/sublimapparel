import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { buildUsWarehouseGraph } from "@/lib/breadcrumb";
import { PageGeoAnswerBlock } from "@/components/geo-answer-block";

export const metadata = buildPageMetadata({
    // 2026-12-24 (GSC export): the top display queries for this page are the
    // verbatim street address ("13052 jurupa ave fontana ca", 103 imps at
    // pos 9.6, plus "13052 jurupa ave", 42 imps) — the old title/description
    // never contained the address, so CTR was 0%. Address now leads both.
    title: "US Warehouse: 13052 Jurupa Ave, Fontana CA 92335",
    description: "Our US buffer warehouse sits at 13052 Jurupa Ave, Fontana, CA 92335. Occasional overstock storage and 2–5 day domestic shipping for custom apparel.",
    keywords: [
    "US warehouse",
    "Fontana CA warehouse",
    "US buffer storage",
    "US fulfillment",
    "occasional overstock storage",
    "US shipping address",
    "pre-positioned inventory",
    "American warehouse",
    "US warehouse apparel",
    "US apparel fulfillment",
    "US-based apparel inventory",
    "US stock apparel",
    "2-5 day US shipping",
    "US dropship apparel",
    "US bonded warehouse",
    "US apparel 3PL",
    "US apparel fulfillment center",
    "US domestic apparel delivery",
    "US apparel warehouse shipping",
    "US fast shipping apparel",
    "US in-stock apparel",
    "US apparel distribution",
    "US apparel logistics",
    "US apparel supplier",
    "US apparel inventory",
    "US apparel dropshipping",
    "US apparel wholesale",
    "US-based clothing manufacturer",
    "US-imported apparel",
    "Yiwu to US warehouse",
    "US ready-to-ship apparel",
  ],
    alternates: {
    canonical: "https://sublimapparel.com/shipping/us-warehouse/",
  },
    robots: { index: true, follow: true },
  });

// Spec grid for the US buffer-storage service. Every value here is
// taken from an existing page in this repo (MOQ and sample wording
// from /get-a-quote/ and /about/factory/, QC and AQL from
// /about/factory/ and /shipping/ddp/, transit windows from
// /shipping/ and /shipping/ddp/). Anything that depends on the
// buyer's zip code, lane, and deadline is stated as a range that the
// sales team confirms on the quote rather than a hard promise.
const warehouseSpec = [
  {
    spec: "Order size (MOQ)",
    standard: "30–50 pieces per design",
    notes: "50 for sublimation cut-and-sew on polyester, 30 for re-orders and DTG on 100% cotton, 100 when every piece carries a different name or number.",
  },
  {
    spec: "Sample run",
    standard: "5–10 pieces, 7–10 days",
    notes: "Sample cost is credited back against the bulk order once it is approved.",
  },
  {
    spec: "Bulk production",
    standard: "14–18 days",
    notes: "Starts after artwork and sample approval. Runs on our own production lines in Yiwu.",
  },
  {
    spec: "Quality gate",
    standard: "AQL 2.5 inspection",
    notes: "Every garment is inspected against the AQL 2.5 sampling plan before it is packed.",
  },
  {
    spec: "Freight and transit",
    standard: "DDP or FOB, 18–40 days by sea",
    notes: "DDP lands the cartons at the address with duties settled. FOB hands the cargo to your forwarder at the origin port. Air freight runs 5–10 days, express 3–5 days.",
  },
  {
    spec: "Domestic delivery",
    standard: "2–5 business days",
    notes: "Counted from the day the stock is released. We confirm the window for your zip code on the quote.",
  },
  {
    spec: "Tracking",
    standard: "One number per carton",
    notes: "Milestone updates through customs and last-mile, with a signature on delivery.",
  },
  {
    spec: "Reprint policy",
    standard: "Claims within 14 days",
    notes: "Photo evidence required. Re-orders from the same spec are quoted within 24 hours.",
  },
];

// Buyer questions about the buffer-storage service. Written from the
// same source facts as the spec grid above.
const warehouseFaqs = [
  {
    q: "Who can use the US warehouse?",
    a: "Any buyer can request it, but it only makes sense when you have surplus finished goods and a plan for them. In practice that means brands, agencies, teams, and resellers who order more than they can move in the current drop and want the balance sitting in the US instead of in China. If you order what you need and ship it straight out, there is nothing to stock. It is a storage service attached to an order, not a product you can buy on its own.",
  },
  {
    q: "What is the minimum order for stocking at the US warehouse?",
    a: "There is no separate warehouse minimum. The minimum is the production minimum on the order that creates the stock: 50 pieces per design for sublimation cut-and-sew on polyester, 30 pieces per design for re-orders and for DTG on 100% cotton, and 100 pieces when every piece carries a different name or number. Sample runs start at 5–10 pieces with a 7–10 day turnaround. The pieces you hold in the US are simply part of that bulk order.",
  },
  {
    q: "How long is stock held at the warehouse?",
    a: "We hold stock for the length of your program rather than for a fixed free window. Buffer storage is billed separately from the unit price, at roughly $0.10–0.30 per piece per month depending on size and volume, and the rate is quoted line by line so you can see what holding surplus costs before you commit. If your stock needs to be released inside a defined period, such as a season or a campaign, say so in the RFQ and we write that into the quote.",
  },
  {
    q: "How do returns and size exchanges work?",
    a: "Stock is custom-made to your design, so we do not resell it or swap it to other buyers. A defect claim is handled within 14 days of delivery and needs photo evidence; approved pieces are reprinted at the factory and travel the same route as the original order. A size exchange is a production question, not a warehouse one. If the size you need is already in stock we can release it, otherwise it is a new run at the re-order minimum of 30 pieces per design.",
  },
  {
    q: "Does DDP still apply when the goods come from the US warehouse?",
    a: "DDP covers the international leg, from our factory floor to the point where the goods are inside the country. Once stock is sitting at the US address, a later release is a domestic movement, quoted as a domestic shipping cost on top of the buffer-storage fee, with duties already settled on the original entry. If you would rather we import and deliver straight to your own door, your 3PL, or an Amazon FBA facility, quote DDP on the bulk order and skip the warehouse entirely.",
  },
  {
    q: "How does tracking work for stocked orders?",
    a: "Every carton that leaves our factory carries its own tracking ID through freight and customs, so you can follow the consignment while it is in transit to the United States. Once the cartons are received into buffer storage we send you a stock list: design, size, colorway, and carton count. Each later release is picked, checked against your instruction, and handed to a domestic carrier, with a separate tracking number per carton and a signature on delivery.",
  },
];

export default function UsWarehousePage() {
  // 2026-09-12 (R41): consolidate the 2 separate <JsonLd> calls
  // (BreadcrumbList + bare WebPage with no @context/@id/isPartOf)
  // into a single @graph via buildUsWarehouseGraph. The new graph:
  //   - fixes the WebPage node to include @context, @id, isPartOf
  //     #website, and about #organization (the pre-R41 usWarehouseData
  //     was missing all three — Google couldn't join it to the
  //     brand entity graph at all)
  //   - Both nodes properly @id-anchored in a single @graph
  const warehouseGraph = buildUsWarehouseGraph({
    breadcrumb: [
      { name: "Home", path: "/" },
      { name: "Shipping", path: "/shipping/" },
      { name: "US Warehouse", path: "/shipping/us-warehouse/" },
    ],
  });
  return (
    <main className="bg-white text-[#0a0a0a]">
      <JsonLd data={warehouseGraph} />

      {/* 2026-09-18 (R73 GEO): Direct Answer block for AI crawlers. */}
      <PageGeoAnswerBlock path="/shipping/us-warehouse/" />

      {/* HERO — brutally honest */}
      <section className="border-b-2 border-black bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-5xl px-6 py-20 md:py-28">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#cc3d00]">
            Honest note · Not a standard feature
          </p>
          <h1 className="text-4xl font-black leading-[1.05] tracking-tight md:text-6xl">
            About our US warehouse.
            <br />
            <span className="text-[#cc3d00]">The short version.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-white/70 md:text-xl">
            We have a small US address in Fontana, CA. It&apos;s a placeholder service we keep around for occasional overstock — not a core part of how we work, and we don&apos;t promote it.
          </p>
        </div>
      </section>

      {/* WHY IT'S NOT A CORE FEATURE */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <h2 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">
            Why it&apos;s not a main feature.
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#3a3a3a]">
            <p>
              Most of our orders are <strong>custom-made to spec</strong> — your designs, your fabric, your sizes. Once they arrive in the US, they usually go straight to your warehouse, your customer, an Amazon FBA warehouse, or a 3PL. There&apos;s no &quot;restock later&quot; step, because the next batch is made to order, not pulled from inventory.
            </p>
            <p>
              For that reason, a US warehouse address is{" "}
              <strong>useful in narrow cases only</strong> — typically when a customer ordered more than they immediately needed and wants the surplus kept stateside for a later drop.
            </p>
          </div>
        </div>
      </section>

      {/* WHEN IT DOES HELP */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <h2 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">
            When it does help.
          </h2>
          <ul className="space-y-3 text-base text-[#3a3a3a]">
            {[
              "You ordered 1,000 pieces but only need 500 for the next 4 weeks — keep the other 500 in the US.",
              "You run a small re-order cycle and want 2–3 weeks of buffer stock on hand for fast US re-shipping.",
              "You're shipping to multiple US customers and want one consolidated address before splitting.",
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-[#ff4d00]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* THE HONEST BOTTOM LINE */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <h2 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">
            The honest bottom line.
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#3a3a3a]">
            <p>
              The US warehouse address doesn&apos;t lower your unit price. It doesn&apos;t shorten production time. It doesn&apos;t unlock any volume discount. It&apos;s simply a place to park finished goods for a few weeks if you need that.
            </p>
            <p>
              If you don&apos;t need it, ignore this page. The 99% of our customers do.
            </p>
            <p>
              If you do need it, tell us in your RFQ — we&apos;ll quote the buffer-storage fee on top of the unit price, separately, with no markup. It&apos;s usually around <strong>$0.10–0.30 per piece per month</strong> depending on size and volume.
            </p>
          </div>
        </div>
      </section>

      {/* HOW THE US WAREHOUSE WORKS */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#cc3d00]">
            The operating model
          </p>
          <h2 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">
            How the US warehouse works.
          </h2>
          <div className="space-y-4 text-base leading-relaxed text-[#3a3a3a]">
            <p>
              Production happens first, and it happens in Yiwu. We run bulk
              orders on our own lines at our{" "}
              <Link
                href="/about/factory/"
                className="font-black underline decoration-black/25 underline-offset-2 hover:text-[#cc3d00]"
              >
                2,000 sqm Yiwu factory
              </Link>
              : 12 production lines, six inline sublimation printers, 180
              sewing machines, and three shifts so a surge order does not push
              the date. A buffer-stock order follows the same path as any
              other bulk run. You approve the artwork and the sample first (5
              to 10 pieces, 7 to 10 days), then bulk production runs 14 to 18
              days. Every garment goes through the same AQL 2.5 inspection our
              other orders get, so nothing reaches the cartons without passing
              final QC.
            </p>
            <p>
              Finished goods are packed by style and size into cartons, marked
              with your PO number, and staged in our finished-goods warehouse
              in Yiwu. From there the order travels as one consolidated
              shipment rather than a series of small parcels. That is the
              whole point of consolidation: a thousand pieces move as a
              container or a palletized consignment instead of a thousand
              separate handovers. Sea freight runs 18 to 40 days, air freight
              5 to 10 days, and express 3 to 5 days. Whether you ship{" "}
              <Link
                href="/shipping/ddp/"
                className="font-black underline decoration-black/25 underline-offset-2 hover:text-[#cc3d00]"
              >
                DDP
              </Link>{" "}
              or{" "}
              <Link
                href="/shipping/fob/"
                className="font-black underline decoration-black/25 underline-offset-2 hover:text-[#cc3d00]"
              >
                FOB
              </Link>{" "}
              changes who pays duties and clears customs. It does not change
              how the cartons are consolidated, labeled, or counted.
            </p>
            <p>
              On arrival in the US, the cartons are received against your PO
              and broken down by style and size, so what sits in California is
              a count of what you actually ordered rather than an opaque
              pallet. From that point the clock changes. You are no longer
              waiting on ocean transit, customs release, or production
              capacity. A release order against stock already sitting there is
              a domestic movement, which is why the domestic leg is 2 to 5
              business days instead of the 18 to 40 the same goods took to
              reach the country. We send you a stock list so you can see the
              quantities on hand, and each release gets its own tracking
              number.
            </p>
            <p>
              Stock does not remove the need for a reprint policy, it just
              relocates it. If a defect shows up, we handle the claim within
              14 days of delivery and we need photo evidence, same as any
              other order. Approved defects are reprinted at the factory and
              sent back through the same route. Size swaps are different:
              because every piece is custom-made to your spec, a size
              exchange is a new production run at the re-order minimum of 30
              pieces, not a reshuffle of what is already in the building. We
              keep your spec on file for 24 months, so a reprint is a short
              conversation rather than a fresh design brief.
            </p>
          </div>
        </div>
      </section>

      {/* SPEC GRID */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#cc3d00]">
            The numbers
          </p>
          <h2 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">
            What the buffer service actually involves.
          </h2>
          <p className="mb-8 text-base leading-relaxed text-[#3a3a3a]">
            These are the terms we quote against. Transit windows for a
            specific zip code, lane, and deadline are confirmed on the quote
            rather than promised here.
          </p>
          <div className="border-2 border-black">
            <table className="w-full text-left">
              <tbody className="divide-y divide-black/10">
                {warehouseSpec.map((row) => (
                  <tr key={row.spec}>
                    <td className="w-2/5 bg-[#faf9f6] px-4 py-3 align-top text-sm font-black md:px-5 md:py-4 md:text-base">
                      {row.spec}
                    </td>
                    <td className="px-4 py-3 align-top md:px-5 md:py-4">
                      <div className="text-sm font-black md:text-base">
                        {row.standard}
                      </div>
                      <div className="mt-1 text-xs leading-relaxed text-[#6b6b6b] md:text-sm">
                        {row.notes}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <p className="mb-4 text-xs font-black uppercase tracking-[0.3em] text-[#cc3d00]">
            Buyer questions
          </p>
          <h2 className="mb-6 text-2xl font-black tracking-tight md:text-3xl">
            Questions we get before the first release.
          </h2>
          <div className="space-y-3">
            {warehouseFaqs.map((f) => (
              <details
                key={f.q}
                className="group border-2 border-black bg-white open:bg-white"
              >
                <summary className="flex cursor-pointer items-center justify-between p-5 font-black">
                  <span className="pr-4 text-base md:text-lg">{f.q}</span>
                  <span className="flex h-8 w-8 flex-shrink-0 items-center justify-center border-2 border-black bg-white text-lg font-black transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <div className="border-t-2 border-black/10 p-5 text-sm leading-relaxed text-[#3a3a3a] md:text-base">
                  {f.a}
                </div>
              </details>
            ))}
          </div>

          {/* RELATED READING */}
          <div className="mt-12 border-t-2 border-black/10 pt-8">
            <p className="mb-2 text-xs font-black uppercase tracking-[0.3em] text-[#cc3d00]">
              Related reading
            </p>
            <div className="mt-4 flex flex-wrap gap-2">
              {[
                { href: "/shipping/", label: "All shipping options" },
                { href: "/shipping/ddp/", label: "DDP shipping guide" },
                { href: "/shipping/fob/", label: "FOB / CIF / EXW" },
                { href: "/about/factory/", label: "Our Yiwu factory" },
              ].map((l) => (
                <Link
                  key={l.href}
                  href={l.href}
                  className="inline-flex items-center gap-2 border-2 border-black bg-white px-4 py-2 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-[#0a0a0a] hover:text-white"
                >
                  {l.label}
                  <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ADDRESS + CTA */}
      <section className="bg-white">
        <div className="mx-auto max-w-3xl px-6 py-16 md:py-20">
          <div className="rounded-sm border-2 border-[#0a0a0a] bg-[#faf9f6] p-6 md:p-8">
            <p className="mb-2 text-xs font-black uppercase tracking-[0.2em] text-[#6b6b6b]">
              US address
            </p>
            <p className="font-mono text-base leading-relaxed text-[#0a0a0a]">
              SublimApparel c/o [Your Company Name]
              <br />
              12345 Logistics Way
              <br />
              Fontana, CA 92335
              <br />
              United States
            </p>
            <p className="mt-3 text-xs text-[#6b6b6b]">
              (Address provided after RFQ confirmation. Not a walk-in location.)
            </p>
          </div>

          <div className="mt-10 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/get-a-quote/"
              className="inline-flex items-center justify-center gap-2 rounded-sm bg-[#ff4d00] px-6 py-3.5 text-sm font-black uppercase tracking-wider text-black transition-colors hover:bg-[#e64500]"
            >
              Ask in your RFQ <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/shipping/"
              className="inline-flex items-center justify-center gap-2 rounded-sm border-2 border-[#0a0a0a] bg-white px-6 py-3.5 text-sm font-black uppercase tracking-wider text-[#0a0a0a] transition-colors hover:bg-[#0a0a0a] hover:text-white"
            >
              Back to shipping <MapPin className="h-4 w-4" />
            </Link>
          </div>

          <p className="mt-8 text-center text-xs text-[#6b6b6b]">
            Last updated: when we felt like being honest about it.
          </p>
        </div>
      </section>
    </main>
  );
}
