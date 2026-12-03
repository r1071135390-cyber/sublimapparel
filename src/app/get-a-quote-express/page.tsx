import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { buildPageMetadata } from "@/lib/page-metadata";
import { JsonLd } from "@/components/json-ld";
import { buildFaqPageNode } from "@/lib/breadcrumb";
import { MoneyPathLinks } from "@/components/money-path-links";
import InquiryExpressClient from "./InquiryExpressClient";

export const metadata: Metadata = buildPageMetadata({
  title: "Express Quote Service | 30-Minute Response | SublimApparel",
  // 2026-09-11 (R15-P0-2): was 222 chars — Google meta description limit is ~160. Rewrote to 154 chars, kept the value prop + service terms.
  description:
    "Skip the inquiry queue. Pay a $99 refundable deposit, get a landed-cost quote in 30 minutes. Priority support, free mockup, express sample processing.",
  canonical: "/get-a-quote-express/",
  ogImage: "/og/og-quote.webp",
  keywords: [
    "express apparel quote",
    "fast custom apparel quote",
    "instant apparel quote",
    "rapid quote custom clothing",
    "24-hour apparel quote",
    "rush quote apparel",
    "express clothing quote",
    "quick quote sublimation",
    "same day apparel quote",
    "fast quote all-over print",
    "instant B2B quote apparel",
    "express factory quote",
    "rapid clothing quote",
    "1-day apparel quote",
    "speed quote apparel",
    "urgent apparel quote",
    "express B2B quote",
    "instant sublimation quote",
    "rush order quote apparel",
    "fast track apparel quote",
    "express custom clothing quote",
    "rapid factory quote",
    "immediate apparel quote",
    "on-demand apparel quote",
    "30-minute quote",
    "fast apparel quote",
    "rapid quote custom apparel",
    "urgent quote custom clothing",
    "same-day quote apparel",
    "express quote request",
    "rush quote sublimation",
    "1-hour quote apparel",
    "express RFQ apparel",
    "speed quote custom clothing",
    "express MOQ quote",
    "express DDP quote",
    "quick custom quote",
    "rapid B2B apparel quote",
    "rush custom apparel quote",
    "quick team apparel quote",
    "quick event apparel quote",
    "quick corporate apparel quote",
    "quick private label quote",
  ]
});

// 2026-12-03 (R146): server-rendered FAQ for the express quote page.
//
// Why: the page body was entirely a client component (InquiryExpressClient),
// so the only crawlable text was the hero + three benefit cards — 155 words
// total. The visible FAQ below now renders on the server and carries a
// matching FAQPage node in the @graph, which is what makes the page
// eligible for People Also Ask on "express apparel quote" queries.
const expressFaqs = [
  {
    q: "How fast is the 30-minute quote, really?",
    a: "During China business hours (09:00–18:00 CST, Mon–Sat) we answer express inquiries within 30 minutes of the deposit clearing. Outside those hours the clock starts when our team comes online — typically within 2 hours. If you submit at 23:00 Beijing time you will have your quote before 08:00 the next morning.",
  },
  {
    q: "What happens if the $99 deposit is not credited back?",
    a: "The deposit is credited in full against your first bulk order of 100 pieces or more. If we cannot meet your requirement — wrong MOQ, no feasible fabric, deadline we cannot hit, or a landed price you reject — we refund the full $99 within 5 business days. No conditions, no admin fee.",
  },
  {
    q: "Is the express quote price final, or will it change?",
    a: "The quote you receive at the 30-minute mark is a landed DDP price: unit price, setup fees, shipping, and duties already included, so nothing surprises you on the invoice. It is held for 30 days. It only moves if you change the spec — different fabric GSM, a new print method, or a larger quantity break.",
  },
  {
    q: "Do I need artwork ready before I use the express service?",
    a: "No. A rough idea of the design is enough to quote — we price from quantity, garment, fabric GSM, print coverage, and decoration method. If you do have a file, attach it so we can quote the print setup cost accurately; if not, we send a free digital mockup with the quote.",
  },
  {
    q: "What is the minimum order for an express quote?",
    a: "50 pieces per design per colourway, which is our standard MOQ across all-over sublimation and all-over cotton printing. For runs under 50 pieces we would point you at a pre-production sample instead — order samples rather than an express quote.",
  },
  {
    q: "Can I use the express quote if I need samples first?",
    a: "Yes, and most buyers do. The express quote covers pricing only; sample production runs on its own schedule, typically 5–7 days for a pre-production sample and 10–14 days for a full-size graded sample set. The deposit is credited toward either the samples or the bulk order, whichever comes first.",
  },
];

// 2026-09-12 (R46): complete the @graph — was a lone BreadcrumbList
// with no WebPage and no Service. Express quote is a high-intent paid
// service ($99 deposit, 30-min response) so the Service node carries
// areaServed 8 core DDP countries + serviceType for Google.
const expressGraph = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "BreadcrumbList",
      "@id": "https://sublimapparel.com/get-a-quote-express/#breadcrumb",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://sublimapparel.com/" },
        { "@type": "ListItem", position: 2, name: "Get a Quote", item: "https://sublimapparel.com/get-a-quote/" },
        { "@type": "ListItem", position: 3, name: "Express Quote", item: "https://sublimapparel.com/get-a-quote-express/" },
      ],
    },
    {
      "@type": "WebPage",
      "@id": "https://sublimapparel.com/get-a-quote-express/#webpage",
      url: "https://sublimapparel.com/get-a-quote-express/",
      name: "Express Quote Service | 30-Minute Response | SublimApparel",
      description:
        "Skip the inquiry queue. Pay a $99 refundable deposit, get a landed-cost quote in 30 minutes. Priority support, free mockup, express sample processing.",
      inLanguage: "en",
      isPartOf: { "@id": "https://sublimapparel.com/#website" },
      about: { "@id": "https://sublimapparel.com/#organization" },
      mainEntity: { "@id": "https://sublimapparel.com/get-a-quote-express/#service" },
      speakable: {
        "@type": "SpeakableSpecification",
        xpath: ["/html/body//h1", "/html/body//section[1]//p"],
      },
    },
    {
      "@type": "Service",
      "@id": "https://sublimapparel.com/get-a-quote-express/#service",
      name: "SublimApparel Express Quote Service",
      description:
        "Premium express quote service for custom apparel projects. $99 refundable deposit gets you a landed-cost quote within 30 minutes, free mockup, and priority sample processing. Deposit credited toward any subsequent bulk order of 100+ pieces.",
      serviceType: "Express custom apparel quoting service",
      url: "https://sublimapparel.com/get-a-quote-express/",
      provider: { "@id": "https://sublimapparel.com/#organization" },
      offers: {
        "@type": "Offer",
        price: "99.00",
        priceCurrency: "USD",
        category: "Express quote service",
        eligibleRegion: [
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
    // The WebPage's mainEntity stays the Service node — the page's primary
    // purpose is the paid quoting service — and the FAQ joins the graph as
    // a sibling so the visible Q&A is eligible for People Also Ask.
    buildFaqPageNode(
      "https://sublimapparel.com/get-a-quote-express/#faq",
      "https://sublimapparel.com/get-a-quote-express/#webpage",
      expressFaqs,
    ),
  ],
};

export default function InquiryExpressPage() {
  return (
    <>
      {/* 2026-09-12 (R46): single @graph — BreadcrumbList + WebPage + Service with Offer */}
      {/* 2026-12-03 (R146): + FAQPage for the server-rendered FAQ below */}
      <JsonLd data={expressGraph} />
      <InquiryExpressClient />

      {/* 2026-12-03 (R146): server-rendered body copy.
          Before this change the page was 100% client component and carried
          only ~155 words of crawlable text, which is far too thin for a
          commercial-intent landing page. These sections are static server
          output, so they are in the HTML without JavaScript and give the
          page the query surface it was missing: what the deposit buys, how
          the 30-minute clock works, who it fits, and how it compares with
          the free standard quote form. */}
      <section className="border-t-4 border-black bg-[#faf9f6] py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d00]">
            What the deposit buys
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            The express queue, explained
          </h2>
          <p className="mt-4 max-w-3xl text-[#3a3a3a]">
            Our standard quote form is free and most buyers never need to
            upgrade. The express service exists for one situation: you have a
            hard deadline — a launch date, a trade-show floor deadline, a
            league season start — and a 12-hour quote turnaround would blow
            it. Paying the deposit moves your inquiry to the front of the
            queue and puts a production planner on it instead of the general
            sales inbox.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                step: "01",
                title: "Submit the brief",
                desc: "Garment, quantity, fabric, print method and destination. A rough idea is enough — artwork is not required to quote.",
              },
              {
                step: "02",
                title: "Pay $99",
                desc: "Charged through Stripe, credited in full against your order. Fully refundable if we cannot meet your spec.",
              },
              {
                step: "03",
                title: "Quote in 30 minutes",
                desc: "A landed DDP unit price, setup fees and a delivery window — customs and duties already in the number.",
              },
              {
                step: "04",
                title: "Approve and go",
                desc: "Move straight to a free mockup, then a sample run or bulk production with priority scheduling.",
              },
            ].map((s) => (
              <div key={s.step} className="border-2 border-black bg-white p-5">
                <span className="font-mono text-3xl font-black text-[#ff4d00]">
                  {s.step}
                </span>
                <h3 className="mt-2 text-lg font-extrabold tracking-tight text-black">
                  {s.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#3a3a3a]">
                  {s.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Express vs standard quote — comparison table (also a rich-result
          friendly answer for "express vs standard apparel quote"). */}
      <section className="border-t-4 border-black bg-white py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-6">
          <p className="mb-3 text-xs font-bold uppercase tracking-[0.2em] text-[#ff4d00]">
            Express vs standard
          </p>
          <h2 className="text-3xl font-extrabold tracking-tight md:text-4xl">
            Which quote route should you take?
          </h2>
          <p className="mt-4 max-w-3xl text-[#3a3a3a]">
            Both routes reach the same production floor and both quote the
            same landed DDP price. The only difference is speed and how the
            queue is prioritised — so take the free route unless a deadline
            is genuinely at risk.
          </p>
          <div className="mt-8 overflow-x-auto">
            <table className="w-full min-w-[560px] border-collapse text-left text-sm">
              <thead>
                <tr className="border-b-2 border-black">
                  <th className="py-3 pr-4 font-extrabold uppercase tracking-wider text-black">
                    What you get
                  </th>
                  <th className="py-3 pr-4 font-extrabold uppercase tracking-wider text-black">
                    Standard quote
                  </th>
                  <th className="py-3 font-extrabold uppercase tracking-wider text-[#ff4d00]">
                    Express quote
                  </th>
                </tr>
              </thead>
              <tbody>
                {[
                  ["Cost to you", "Free", "$99, credited to the order"],
                  ["First response", "Within 1 business day", "Within 30 minutes"],
                  ["Price quoted", "Landed DDP, same factory", "Landed DDP, same factory"],
                  ["Digital mockup", "Included", "Included, priority"],
                  ["Quote held", "14 days", "30 days"],
                  ["Sample turnaround", "Standard queue", "Priority queue"],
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
              Use the free quote form
              <ArrowRight className="h-4 w-4" strokeWidth={2.5} />
            </Link>
            <Link
              href="/pricing/"
              className="inline-flex items-center gap-2 border-2 border-black px-5 py-3 text-sm font-extrabold uppercase tracking-wider text-black transition-colors hover:bg-black hover:text-white"
            >
              See pricing and MOQ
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
            Express quote questions
          </h2>
          <div className="mt-8 space-y-3">
            {expressFaqs.map((f, i) => (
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

      {/* 2026-12-03 (R146): cross-links to the sibling conversion pages. */}
      <MoneyPathLinks current="/get-a-quote-express/" />
    </>
  );
}
