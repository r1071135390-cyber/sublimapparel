import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { buildPageMetadata } from "@/lib/page-metadata";
import { JsonLd } from "@/components/json-ld";
import { buildBreadcrumbJsonLd, buildFaqPageNode } from "@/lib/breadcrumb";
import { SearchClient } from "@/components/search-client";
import { Search, FileText, ChevronRight } from "lucide-react";

// 2026-09-11 (R25-C): dedicated /search/ landing page. The root
// WebSite schema has a SearchAction that points here, so:
//   1. Google's sitelinks searchbox can route queries to a real page
//      that actually filters against a query (previously the
//      SearchAction target was /products/?q= which is a flat category
//      hub, not a search results page).
//   2. Buyers typing a query in the address bar land on a real
//      full-text search page, not a category list.
//   3. The page itself is indexable, so it can rank for queries like
//      "SublimApparel search", "SublimApparel product lookup" and
//      the brand-level "site search" intent. We also emit a
//      FAQPage schema so the page can win People Also Ask slots for
//      "how to search SublimApparel" style queries.
//
// The actual filtering runs in the client component so the page
// stays a static export and the index is small. When a user appends
// ?q=... the client component also updates the URL, but the page
// metadata switches to noindex, follow so Google doesn't index an
// unbounded set of search-result pages (only the canonical /search/
// stays in the index).

// 2026-09-14 (R64 follow-up): the page is now a fully static shell.
// Previously the server component did `await searchParams` to read
// `?q=` server-side, but `output: "export"` forbids any dynamic
// function in route handlers — Next.js treats `await searchParams`
// as making the route dynamic and the build dies with
//   "Route /search with `dynamic = "error"` couldn't be rendered
//    statically because it used `await searchParams`".
// The actual search logic was already client-side (SearchClient reads
// the URL via useSearchParams), so the server-side `?q=` extraction
// was redundant. Removing it turns the page into a 100% static
// renderable shell; the SearchClient now derives its initial query
// from useSearchParams() on the client. The indexable /search/ page
// keeps its static metadata; the SearchClient adds a noindex meta
// tag on the client when ?q= is present (so Google still doesn't
// index unbounded search-result variants).

export const metadata: Metadata = buildPageMetadata({
  title: "Site Search | SublimApparel Products, Fabric, Blog",
  description: "Search the full SublimApparel site — 100+ products, 60+ fabrics, 20 techniques, blog & guides. Live full-text results, instant filter, no signup needed.",
  keywords: [
    "SublimApparel search",
    "site search",
    "product lookup",
    "fabric search",
    "apparel search",
    "search sublimation factory",
  ],
  alternates: { canonical: "https://sublimapparel.com/search/" },
  ogTitle: "SublimApparel Site Search — Products, Fabric, Blog",
  ogDescription:
    "Search the full SublimApparel site. Live full-text search across 100+ products, 60+ fabrics, 20 techniques, and our blog.",
  ogImage: "/og/og-default.jpg",
});

const breadcrumbJsonLd = buildBreadcrumbJsonLd([
  { name: "Home", path: "/" },
  { name: "Search", path: "/search/" },
]);

const webPageJsonLd = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://sublimapparel.com/search/#webpage",
  url: "https://sublimapparel.com/search/",
  name: "SublimApparel Site Search",
  description:
    "Live full-text search across 100+ products, 60+ fabrics, 20 techniques, the SublimApparel blog, industry case studies, and top-level pages.",
  inLanguage: "en",
  isPartOf: { "@id": "https://sublimapparel.com/#website" },
  about: { "@id": "https://sublimapparel.com/#organization" },
  // Speakable: name + first 2 paragraphs (Google Assistant / screen
  // readers can read the page intro out loud).
  speakable: {
    "@type": "SpeakableSpecification",
    xpath: ["/html/body//h1", "/html/body//section[1]//p"],
  },
  // The SearchAction lives on the WebSite node, not the page, so we
  // don't duplicate it here. We do however point the canonical at
  // the same URL the WebSite SearchAction targets so Google can
  // resolve the round trip.
};

// 2026-09-12 (R47): search FAQs are now kept as a raw items array and
// inlined into the page @graph via buildFaqPageNode at render time
// (was previously emitted as a standalone buildFaqJsonLd wrapper that
// had to be stripped and merged back into the @graph — the helper now
// produces the same shape with the inLanguage + isPartOf + about
// cross-link fields, so the strip dance is gone).
const searchFaqItems = [
  {
    q: "How do I search the SublimApparel site?",
    a: "Type any word (e.g. 'sublimation', 'cotton', 'cycling jersey', 'DDP', 'polyester 220gsm') in the search bar at the top of /search/. Results filter live as you type across products, fabric types, print techniques, blog posts, and the 12 industry verticals we serve. No signup is required.",
  },
  {
    q: "Can I search by fabric weight (GSM) or material?",
    a: "Yes. The search index covers composition (100% polyester, 100% cotton, blends), weight (110gsm, 160gsm, 220gsm, etc.), spec/width, and every fabric's primary use. Try queries like '220gsm polyester', 'cotton jersey', 'fleece', or 'recycled rPET'.",
  },
  {
    q: "Can I search for a specific print technique?",
    a: "Yes. All 20 print and decoration techniques in our /technique/ encyclopedia are indexed, including sublimation, DTG, DTF, screen printing, embroidery, 3D puff, rhinestone, appliqué, and discharge. Try 'sublimation', 'DTF cotton', or 'embroidery polo'.",
  },
  {
    q: "Does the search include the SublimApparel blog?",
    a: "Yes. Every post in our /blog/ is indexed with title, excerpt, body content, and tags. Long-tail queries like 'how to wash sublimated shirts', 'sublimation vs DTG', 'DDP vs FOB', and 'esports jersey fabric' all return matching blog posts.",
  },
  {
    q: "What if my search returns no results?",
    a: "The page shows a no-results state with shortcuts to the inquiry form, WhatsApp chat, and the popular searches buyers ask. You can also browse by section (All products, Fabric library, Techniques, Blog) using the empty-state cards below the search bar.",
  },
  {
    q: "Do I need an account to search the site?",
    a: "No. The /search/ page is fully public. There is no login, no signup, and no paywall — we want buyers to find the right product, fabric, or technique as fast as possible. To request a quote you can move directly from a result card to /get-a-quote/.",
  },
];

// 2026-12-04 (R147): the browse shortcuts that sit under the search
// box. They exist for two reasons: they give the indexable /search/ page
// enough crawlable body text and internal links to stop reading as a
// near-empty shell, and they let a buyer who does not know what to type
// jump straight into the catalogue.
const BROWSE_SHORTCUTS = [
  {
    href: "/products/",
    label: "All products",
    desc: "The full apparel catalogue",
  },
  {
    href: "/fabric/",
    label: "Fabric library",
    desc: "60+ fabrics with weight and hand feel",
  },
  {
    href: "/technique/",
    label: "Print techniques",
    desc: "20 decoration and printing methods",
  },
  {
    href: "/cases/",
    label: "Case studies",
    desc: "Real projects across 12 industries",
  },
  {
    href: "/blog/",
    label: "Journal",
    desc: "Buying guides and production explainers",
  },
  {
    href: "/shipping/",
    label: "Shipping terms",
    desc: "DDP, FOB and lead times",
  },
  {
    href: "/products/all/",
    label: "Browse with filters",
    desc: "Filter by garment, sport and use case",
  },
  {
    href: "/get-a-quote/",
    label: "Get a quote",
    desc: "Send artwork, reply within one business day",
  },
  {
    href: "/about/factory/",
    label: "Our factory",
    desc: "Yiwu plant, production floor and QC",
  },
  {
    href: "/shipping/us-warehouse/",
    label: "US warehouse",
    desc: "Buffer stock and 2-3 day domestic shipping",
  },
  {
    href: "/compare/ddp-vs-fob/",
    label: "DDP vs FOB",
    desc: "Which incoterm suits your order",
  },
  {
    href: "/samples/",
    label: "Sample program",
    desc: "What a sample run includes and costs",
  },
];

// 2026-12-04 (R147): the search tips block explains what the index
// actually contains. It doubles as an explanation for buyers who get
// no results, and it gives the page enough body text to stop reading
// as a thin shell to crawlers.
const SEARCH_TIPS = [
  {
    title: "Search by product type when you know the garment",
    body: "Product names, garment categories and sport tags are all indexed, so a query like \"cycling jersey\", \"basketball jersey\" or \"cropped hoodie\" lands you on the product page directly. If you are ordering for a team rather than yourself, searching the sport name gives you the full coordinated kit options in one place, including the matching shorts, base layers and warm-up jackets.",
  },
  {
    title: "Search by fabric when the print method is already decided",
    body: "Every fabric in the library is indexed by composition, weight in grams per square metre, width, hand feel and recommended use. If you already know you want polyester, searching \"220gsm polyester\" or \"rPET interlock\" takes you straight to the spec sheet, the print compatibility notes and the care instructions for that cloth.",
  },
  {
    title: "Search by technique when you are comparing processes",
    body: "The twenty print and decoration methods are indexed with their cost, minimum order, colour limits and best substrates. Queries like \"DTF vs sublimation\", \"embroidery on fleece\" or \"applique on nylon\" pull the relevant technique page, which carries a side-by-side comparison table against the other methods.",
  },
  {
    title: "Search the journal when you need the reasoning, not the product",
    body: "The journal is indexed by title, excerpt, body text and tag, so buying questions have a written answer: how to prepare artwork, how to write a tech pack, what actually happens during a sample round, how to wash sublimated apparel, and what DDP shipping changes about your landed cost.",
  },
];

export default function SearchPage() {
  // 2026-09-14 (R64 follow-up): the page is now fully static. The
  // previous version did `await searchParams` to extract `initialQuery`
  // and pass it to SearchClient, but `output: "export"` rejects any
  // dynamic function in route code (searchParams counts as dynamic).
  // The SearchClient component already reads the URL `?q=` via
  // useSearchParams() on the client, so the prop was redundant. We
  // just pass nothing now and the client derives everything itself.
  const faqId = "https://sublimapparel.com/search/#faq";
  const webPageId = "https://sublimapparel.com/search/#webpage";

  // 2026-09-12 (R47): FAQ inlined into the @graph via buildFaqPageNode
  // (was previously a standalone buildFaqJsonLd that had to be stripped
  // of its @context + merged back into the @graph manually — the helper
  // now produces the same shape with inLanguage + isPartOf + about
  // cross-link fields, so the strip dance is gone).
  const pageGraph = {
    "@context": "https://schema.org",
    "@graph": [
      (() => {
        const { "@context": _c, ...rest } = breadcrumbJsonLd;
        return rest;
      })(),
      {
        ...webPageJsonLd,
        "@id": webPageId,
        mainEntity: { "@id": faqId },
      },
      buildFaqPageNode(faqId, webPageId, searchFaqItems),
    ],
  };

  return (
    <>
      <JsonLd data={pageGraph} />

      <main className="min-h-screen bg-white text-[#0a0a0a]">
        {/* HERO */}
        <section className="border-b-2 border-[#0a0a0a] bg-[#0a0a0a] text-[#faf9f6]">
          <div className="mx-auto max-w-5xl px-4 py-12 md:px-8 md:py-20">
            <div className="mb-4 inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-[#29b6f6]">
              <Search className="h-4 w-4" strokeWidth={2.5} />
              [ site search ]
            </div>
            <h1 className="max-w-3xl text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
              Search the SublimApparel site.
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[#a0a0a0] md:text-lg">
              Live full-text search across 100+ products, 60+ fabric types,
              20 print techniques, our blog, and 12 industry verticals.
              Type any word — results filter instantly.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[#a0a0a0]">
              <span className="inline-flex items-center gap-1.5">
                <FileText className="h-3 w-3" strokeWidth={2.5} />
                250+ indexed pages
              </span>
              <span aria-hidden="true">·</span>
              <span>No login</span>
              <span aria-hidden="true">·</span>
              <span>Live filter</span>
              <span aria-hidden="true">·</span>
              <span>Mobile-friendly</span>
            </div>
          </div>
        </section>

        {/* Search box + results */}
        <section className="py-10 md:py-14">
          {/* useSearchParams in SearchClient requires a Suspense
              boundary at the page level so Next.js can statically
              pre-render the page shell. */}
          <Suspense
            fallback={
              <div className="mx-auto max-w-5xl px-4 py-12 text-center text-sm text-[#6b6b6b]">
                Loading search…
              </div>
            }
          >
            <SearchClient />
          </Suspense>
        </section>

        {/* 2026-12-04 (R147): browse shortcuts. Without them the indexable
            /search/ page shipped ~77 words of body text because every
            result is rendered client-side, which reads to Google as a
            near-empty shell. These six links give the page crawlable
            anchor text and a clear path into the catalogue. */}
        <section className="border-t-2 border-[#0a0a0a] bg-[#faf9f6]">
          <div className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-20">
            <p className="mb-2 text-xs font-mono uppercase tracking-widest text-[#cc3d00]">
              [ browse instead ]
            </p>
            <h2 className="max-w-3xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
              Or skip the search box and jump straight to a section.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0a0a0a]/70">
              The search index covers products, fabric types, print techniques, journal
              articles, case studies and top-level pages. If you already know what you
              need, the section links below get you there in one click.
            </p>
            <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {BROWSE_SHORTCUTS.map((s) => (
                <Link
                  key={s.href}
                  href={s.href}
                  className="group flex items-center justify-between gap-3 border-2 border-[#0a0a0a] bg-white p-5 transition-colors hover:bg-[#0a0a0a] hover:text-[#faf9f6]"
                >
                  <span>
                    <span className="block text-base font-bold">{s.label}</span>
                    <span className="mt-1 block text-sm text-[#6b6b6b] group-hover:text-[#a0a0a0]">
                      {s.desc}
                    </span>
                  </span>
                  <ChevronRight className="h-4 w-4 shrink-0 text-[#cc3d00]" />
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* 2026-12-04 (R147): search tips. Explains what the index holds
            so a buyer with no results knows which wording to try next,
            and it carries the keywords that a search-results page has
            no other natural place to place. */}
        <section className="border-t-2 border-[#0a0a0a] bg-[#faf9f6]">
          <div className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-20">
            <p className="mb-2 text-xs font-mono uppercase tracking-widest text-[#cc3d00]">
              [ how to search ]
            </p>
            <h2 className="max-w-3xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
              Four ways to get a better result set.
            </h2>
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#0a0a0a]/70">
              The index covers every product, fabric, technique, case study and
              journal article on this site. What you type decides which part of
              it you reach.
            </p>
            <div className="mt-10 grid gap-8 md:grid-cols-2">
              {SEARCH_TIPS.map((tip) => (
                <div key={tip.title}>
                  <h3 className="text-lg font-bold leading-snug tracking-tight">
                    {tip.title}
                  </h3>
                  <p className="mt-3 text-base leading-relaxed text-[#0a0a0a]/75">
                    {tip.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 2026-12-04 (R147): visible FAQ. The page already emitted a
            FAQPage node with these six questions, but the answers were
            never rendered on the page itself. Google requires FAQPage
            structured data to match visible content, so the schema alone
            was a mismatch. Rendering the same six answers fixes that and
            gives the page real body text. */}
        <section className="border-t-2 border-[#0a0a0a] bg-white">
          <div className="mx-auto max-w-5xl px-4 py-14 md:px-8 md:py-20">
            <p className="mb-2 text-xs font-mono uppercase tracking-widest text-[#cc3d00]">
              [ search faq ]
            </p>
            <h2 className="max-w-3xl text-2xl font-black leading-tight tracking-tight md:text-4xl">
              How the SublimApparel search works.
            </h2>
            <div className="mt-8 space-y-3">
              {searchFaqItems.map((f) => (
                <details
                  key={f.q}
                  className="group border-2 border-[#0a0a0a] bg-[#faf9f6] p-5 md:p-6"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-4 text-base font-bold leading-snug text-[#0a0a0a] md:text-lg">
                    <span>{f.q}</span>
                    <span
                      aria-hidden="true"
                      className="mt-0.5 shrink-0 text-[#cc3d00] transition-transform group-open:rotate-45"
                    >
                      +
                    </span>
                  </summary>
                  <p className="mt-4 border-t-2 border-[#0a0a0a]/10 pt-4 text-base leading-relaxed text-[#0a0a0a]/80">
                    {f.a}
                  </p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
