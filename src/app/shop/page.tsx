import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/page-metadata";
import { JsonLd } from "@/components/json-ld";
import { buildFaqPageNode } from "@/lib/breadcrumb";
import ShopClient from "./ShopClient";
import { MoneyPathLinks } from "@/components/money-path-links";

export const metadata = buildPageMetadata({
  title: "Shop Stock Sublimated Apparel & Sample Packs | SublimApparel",
  description:
    "Stock sublimated t-shirts, fabric swatch packs, and rush sample runs. Pay securely via Stripe. Ships in 3-7 days. For custom orders 100+ pcs, request a quote.",
  ogTitle: "Stock Apparel & Sample Packs — Buy Online",
  ogDescription:
    "Off-the-shelf sublimated apparel and sample packs. Pay securely online. Ships in 3-7 days.",
  ogImage: "/og/og-products.webp",
  keywords: [
    "sublimated apparel samples",
    "fabric swatch pack",
    "sublimation samples",
    "rush sample apparel",
    "stock sublimated t-shirts",
    "small batch sublimation",
    "buy custom apparel online",
  ],
});

// 2026-12-03 (R146): server-rendered FAQ for the shop.
//
// Why: the shop page body was a single client component (ShopClient) with
// no FAQ and no explanatory copy — 289 words of crawlable text on a page
// that is a commercial-intent landing page for "buy sublimated apparel
// online". The visible FAQ below renders on the server and is backed by a
// matching FAQPage node in the @graph.
const shopFaqs = [
  {
    q: "What is the difference between the shop and a custom bulk order?",
    a: "The shop sells off-the-shelf items that ship in 3–7 days with no artwork and no setup fee: fabric swatch packs, pre-printed sample tees, custom name tags and rush sample runs. A custom bulk order goes through the quote form, starts from your artwork, has a 50-piece MOQ per design, and takes 22–30 days. Use the shop to evaluate quality before you commit; use the quote form to actually produce your design.",
  },
  {
    q: "How fast do shop orders ship?",
    a: "Stock swatch packs and name tags ship within 3–5 business days, pre-printed tees within 3–5 days, and the express sample run ships DHL Express within 7 days. Delivery to the US takes a further 2–5 days from our Fontana, California warehouse, so most US orders land within a week of ordering. International orders ship by the standard express service.",
  },
  {
    q: "Is payment on the shop secure?",
    a: "Yes. Checkout is handled entirely by Stripe. We never see or store your card number — the payment details go directly to Stripe's PCI-compliant servers and only the order confirmation comes back to us. You will receive a Stripe receipt and a shipping confirmation by email.",
  },
  {
    q: "Is sample cost refunded when I place a bulk order?",
    a: "Sample fees are credited against the bulk order when you reach 100 pieces or more on the same design. The swatch pack is credited at $25 and the express sample run at $99. This applies to pre-production samples ordered through the quote route as well, so validating quality never becomes a sunk cost.",
  },
  {
    q: "Can I order custom artwork through the shop?",
    a: "No. The shop is deliberately limited to items that do not need artwork so it can ship in days instead of weeks. For custom designs, all-over sublimation and all-over cotton printing, request a quote — we will quote a landed DDP price within one business day and can fold the sample cost into the bulk order.",
  },
  {
    q: "Do you ship shop orders to my country?",
    a: "We ship worldwide with DDP delivery — duties and customs are prepaid so nothing is collected on delivery. US orders route through the Fontana, California warehouse with 2–5 day domestic delivery and no customs. For the rest of the world we ship by express air with 7–12 day transit to most destinations.",
  },
];

export default function ShopPage() {
  // 2026-09-12 (R45): merge 2 separate JsonLd calls into a single @graph.
// Adds a Service node with areaServed for 8 core export countries to
// reinforce regional DDP shipping intent for the self-serve shop.
const shopGraph = {
  "@context": "https://schema.org",
  "@graph": [
    // 1 · BreadcrumbList
    {
      "@type": "BreadcrumbList",
      "@id": "https://sublimapparel.com/shop/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sublimapparel.com/" },
        { "@type": "ListItem", position: 2, name: "Shop", item: "https://sublimapparel.com/shop/" },
      ],
    },
    // 2 · CollectionPage + WebPage (Shop as both — CollectionPage signals
    // a shoppable listing; WebPage anchors the brand entity graph.)
    {
      "@type": "CollectionPage",
      "@id": "https://sublimapparel.com/shop/#collection",
      url: "https://sublimapparel.com/shop/",
      name: "Shop Stock Sublimated Apparel & Sample Packs",
      description:
        "Stock sublimated t-shirts, fabric swatch packs, and rush sample runs. Pay securely via Stripe. Ships in 3-7 days. For custom orders 100+ pcs, request a quote.",
      inLanguage: "en",
      isPartOf: { "@id": "https://sublimapparel.com/#website" },
      about: { "@id": "https://sublimapparel.com/#organization" },
      provider: { "@id": "https://sublimapparel.com/#organization" },
    },
    {
      "@type": "WebPage",
      "@id": "https://sublimapparel.com/shop/#webpage",
      url: "https://sublimapparel.com/shop/",
      name: "Shop Stock Sublimated Apparel & Sample Packs | SublimApparel",
      description:
        "Off-the-shelf sublimated apparel and sample packs. Pay securely online via Stripe. Ships in 3-7 days.",
      inLanguage: "en",
      isPartOf: { "@id": "https://sublimapparel.com/#website" },
      about: { "@id": "https://sublimapparel.com/#organization" },
      provider: { "@id": "https://sublimapparel.com/#organization" },
    },
    // 3 · Service — commercial / self-serve shop product
    {
      "@type": "Service",
      "@id": "https://sublimapparel.com/shop/#service",
      name: "SublimApparel Stock Shop — Samples & Small-Batch Apparel",
      description:
        "Purchase stock sublimated apparel, fabric swatch packs, and rush sample runs online via Stripe. Ships worldwide in 3-7 days. For custom orders 100+ pcs, use the quote form.",
      url: "https://sublimapparel.com/shop/",
      provider: { "@id": "https://sublimapparel.com/#organization" },
      areaServed: [
        { "@type": "Country", name: "United States" },
        { "@type": "Country", name: "Canada" },
        { "@type": "Country", name: "United Kingdom" },
        { "@type": "Country", name: "Australia" },
        { "@type": "Country", name: "Germany" },
        { "@type": "Country", name: "France" },
        { "@type": "Country", name: "Spain" },
        { "@type": "Country", name: "Japan" },
      ],
    },
    // 2026-12-03 (R146): FAQPage node for the server-rendered FAQ below.
    // The CollectionPage stays the primary entity of the page; the FAQ
    // joins the graph as a sibling so the visible Q&A is eligible for
    // People Also Ask on "buy sublimated apparel online" queries.
    buildFaqPageNode(
      "https://sublimapparel.com/shop/#faq",
      "https://sublimapparel.com/shop/#webpage",
      shopFaqs,
    ),
  ],
};

  return (
    <>
      {/* 2026-09-12 (R45): single @graph — BreadcrumbList + CollectionPage + WebPage + Service */}
      {/* 2026-12-03 (R146): + FAQPage for the server-rendered FAQ below */}
      <JsonLd data={shopGraph} />
      <ShopClient />

      {/* 2026-12-03 (R146): server-rendered body copy.
          Before this change the page body was a single client component
          (ShopClient) with 289 words of crawlable text and no explanation
          of what the shop is for. These sections are static server output,
          so they are in the HTML without JavaScript. They answer the
          questions a buyer has before checking out: what the shop sells,
          how it differs from a custom bulk order, how shipping and payment
          work, and what happens to the sample cost. */}
      <section className="border-t-4 border-black bg-[#faf9f6] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d00]">
            What you can buy
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Four ways to test us before you commit
          </h2>
          <p className="mt-4 max-w-3xl text-[#3a3a3a]">
            Every product in the shop comes out of the same Yiwu production
            floor that runs your bulk order. Nothing here is a sample of a
            sample — it is the same substrate, the same printers and the same
            QC checkpoints, so what you receive tells you what a 500-piece
            run will look like.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              {
                name: "Fabric swatch pack",
                price: "$25",
                desc: "Eight polyester and cotton swatches at 4×4 inches, each with GSM, composition and print-suitability specs printed on the back. Use it to pick the fabric before you commit to a bulk order.",
              },
              {
                name: "Stock sublimated tee",
                price: "$19",
                desc: "A pre-printed blank tee carrying our own sample design, so you can judge print quality, hand-feel and sizing against a real garment instead of a mockup. Minimum 10 pieces.",
              },
              {
                name: "Custom name tag",
                price: "$5",
                desc: "A 1×3 inch sublimated name tag with a pin backing — the fastest way to test edge quality and colour accuracy on a small surface. Minimum 50 pieces.",
              },
              {
                name: "Express sample run",
                price: "$99",
                desc: "One design, five finished samples in your size choice, shipped DHL Express inside 7 days. This is the closest thing to a finished bulk order you can buy before ordering one.",
              },
            ].map((p) => (
              <div key={p.name} className="border-2 border-black bg-white p-5">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="text-lg font-extrabold tracking-tight text-black">
                    {p.name}
                  </h3>
                  <span className="font-mono text-lg font-black text-[#ff4d00]">
                    {p.price}
                  </span>
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#3a3a3a]">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Shop vs bulk — comparison table (answers "how do I buy sublimated
          apparel in small quantities" and separates the two intent sets). */}
      <section className="border-t-4 border-black bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d00]">
            Shop vs bulk
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Buy in the shop, or order custom?
          </h2>
          <p className="mt-4 max-w-3xl text-[#3a3a3a]">
            Both come from the same factory and both ship DDP — duties and
            customs prepaid, so nothing is collected on delivery. The shop
            is for evaluating and small quantities; a custom order is for
            producing your own design at volume.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-black">
                  <th className="py-3 pr-4 font-extrabold uppercase tracking-wider text-black">
                    What you get
                  </th>
                  <th className="py-3 pr-4 font-extrabold uppercase tracking-wider text-black">
                    Shop
                  </th>
                  <th className="py-3 font-extrabold uppercase tracking-wider text-[#ff4d00]">
                    Custom bulk order
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Your own artwork", "No", "Yes"],
                  ["Minimum quantity", "1–50 pieces", "50 pieces per design"],
                  ["Lead time", "3–7 days", "22–30 days"],
                  ["Pricing", "Fixed, listed", "DDP unit price by quantity break"],
                  ["Setup fee", "None", "Quoted per design"],
                  ["Payment", "Card via Stripe", "30% deposit, 70% before shipment"],
                  ["Sample cost credited back", "Yes, at 100+ pieces", "Yes, at 100+ pieces"],
                ].map((row) => (
                  <tr key={row[0]} className="border-b border-black/10">
                    <th
                      scope="row"
                      className="py-3 pr-4 font-semibold text-black"
                    >
                      {row[0]}
                    </th>
                    <td className="py-3 pr-4 text-[#3a3a3a]">{row[1]}</td>
                    <td className="py-3 text-[#3a3a3a]">{row[2]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/get-a-quote/"
              className="inline-flex items-center gap-2 border-2 border-black px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
            >
              Request a custom quote
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
            <Link
              href="/samples/"
              className="inline-flex items-center gap-2 border-2 border-black px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
            >
              All sample tiers
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
          </div>
        </div>
      </section>

      {/* FAQ — server-rendered, backed by the FAQPage node in the @graph */}
      <section className="border-t-4 border-black bg-[#f5f5f5] py-16 md:py-20">
        <div className="mx-auto max-w-4xl px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d00]">
            FAQ
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Shop questions
          </h2>
          <div className="mt-8 space-y-3">
            {shopFaqs.map((f, i) => (
              <details
                key={f.q}
                className="group border-2 border-black bg-white p-5"
                open={i === 0}
              >
                <summary className="flex cursor-pointer items-center justify-between gap-4 font-bold text-[#0a0a0a]">
                  <span>{f.q}</span>
                  <span className="text-xl font-black text-[#ff4d00] transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-black/70">
                  {f.a}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* 2026-12-03 (R146): cross-links to the sibling conversion pages.
          /shop/ had ZERO inbound internal links before this change. */}
      <MoneyPathLinks current="/shop/" />
    </>
  );
}
