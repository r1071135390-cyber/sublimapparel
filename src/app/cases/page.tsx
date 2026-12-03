import type { Metadata } from "next";
import { buildPageMetadata } from "@/lib/page-metadata";
import { JsonLd } from "@/components/json-ld";
import Link from "next/link";
import { RequestQuoteLink } from "@/components/request-quote-link";
import {
  CalendarDays,
  Megaphone,
  Trophy,
  Music2,
  Presentation,
  Briefcase,
  Shirt,
  GraduationCap,
  Flag,
  Coffee,
  Bike,
  ShoppingBag,
  ArrowRight,
  Camera,
} from "lucide-react";
import { industries } from "@/lib/cases";
import { UnifiedContactCta } from "@/components/unified-contact-cta";

export const metadata = buildPageMetadata({
    // 2026-09-11 push (Round 4): was just "Case Studies" (13 chars) — far too short,
    // Google treats thin titles as a low-quality signal and CTR is poor when the
    // title doesn't telegraph what the page is about. New title leads with the
    // search-intent keyword + signals breadth (12 industries).
    title: "Custom Apparel Case Studies: Sports, Events & Brands",
    // 2026-09-11 (R15-P0-2): was 161 chars — over 160 limit. Shortened to 159 chars.
    description: "Browse sublimation printing case studies by industry. Real custom apparel, DDP shipping, full-bleed cotton prints shipped to 50+ countries. 12 industries.",
    ogTitle: "Custom Apparel Case Studies: 12 Industries",
    keywords: [
    "sublimation case studies",
    "custom apparel portfolio",
    "sports team apparel",
    "event merchandise",
    "music festival merch",
    "promotional apparel",
    "brand campaigns",
    "custom uniform projects",
    "B2B sublimation success stories",
    "sublimated apparel projects",
    "custom apparel examples",
    "B2B apparel portfolio",
    "sublimation projects",
    "custom clothing case studies",
    "apparel manufacturing portfolio",
    "Yiwu factory work",
    "custom apparel clients",
    "custom apparel case studies",
    "apparel manufacturer portfolio",
    "B2B apparel case studies",
    "all-over print case studies",
    "apparel factory projects",
    "team apparel case studies",
    "event apparel case studies",
    "corporate apparel case studies",
    "custom clothing portfolio",
    "sublimation portfolio",
    "B2B clothing portfolio",
    "apparel manufacturer projects",
    "apparel success stories",
    "custom apparel projects",
    "all-over print portfolio",
    "apparel brand portfolio",
    "sports apparel case studies",
    "race apparel case studies",
    "music festival apparel portfolio",
    "apparel collaboration examples",
    "apparel client work",
    "apparel manufacturing case studies",
    "factory project case studies",
    "MOQ 50 case studies",
    "DDP case studies",
    "Yiwu factory case studies",
    "school apparel case studies",
    "promotional apparel case studies",
    "private label case studies",
    "private label clothing case studies",
    "bulk apparel case studies",
    "wholesale apparel case studies",
    "marathon case studies",
    "cycling case studies",
    "festival case studies",
    "esports case studies",
    "polo case studies",
  ],
  });

const iconMap: Record<string, typeof CalendarDays> = {
  CalendarDays,
  Megaphone,
  Trophy,
  Music2,
  Presentation,
  Briefcase,
  Shirt,
  GraduationCap,
  Flag,
  Coffee,
  Bike,
  ShoppingBag,
};

export default function CasesPage() {
  // 2026-12-03 (R146): flatten every case study across all 12 verticals so
  // the index can link straight into the written case detail pages.
  const featuredCases = industries.flatMap((ind) =>
    ind.cases.map((c) => ({ ind, c }))
  );

  // 2026-09-11 push (Round 6): add FAQPage JSON-LD on /cases/ to capture
  // PAA placements for the buyer-intent queries that already associate
  // with case-study pages — "what kind of apparel projects can a Yiwu
  // factory do", "real custom apparel examples", etc.
  //
  // 2026-09-12 (R47): lifted the 6 FAQ items to a top-level `faqItems`
  // array (instead of piping them through buildFaqJsonLd) so they feed
  // straight into the single @graph casesGraph below as the FAQPage
  // #faq node. Pre-R47 this file emitted 2 separate <script> tags
  // (one for the @graph, one for the standalone FAQPage) and the
  // casesGraph.@graph was referencing an undefined `faqItems`
  // identifier — i.e. the build was already broken in R45. R47 fixes
  // it by removing the buildFaqJsonLd helper call, removing the unused
  // import, and inlining the FAQPage node directly into the same
  // @graph as WebPage / CollectionPage so Google parses the entire
  // entity surface for /cases/ in one pass and the WebPage.mainEntity
  // #faq reference resolves.
  const faqItems = [
    {
      q: "What kind of custom apparel projects has SublimApparel done?",
      a: "We produce custom sublimation and all-over-print apparel for 12 verticals: sports teams and leagues (cycling kits, race jerseys, basketball uniforms, esports jerseys), events and conferences (staff shirts, attendee merch, swag bundles), corporate programs (employee polos, hospitality wear, branded outerwear), music festivals and tour merch, schools and Greek life, breweries and coffee shops, promotional and marketing agencies, trade shows and retail displays, apparel brands and agencies (private label, white label, dropship), political campaigns, e-commerce fulfillment, and more.",
    },
    {
      q: "Can I see a case study for my specific use case?",
      a: "Yes. Each industry tile on this page links to a dedicated case-study hub with 3–6 real projects, including the artwork brief, fabric choice, print method, quantity, and the final delivery destination. If you don't see a tile that matches your project, send a WhatsApp to +86 198 1793 0190 with a short brief and we'll pull a similar reference from our 6,000+ design archive.",
    },
    {
      q: "What's the typical order size for a case-study project?",
      a: "Most case studies fall in 50–500 pieces per design, with re-orders scaling to 1,000+ pieces per quarter. Our smallest case study project was 30 pieces (a school club cap line); our largest was 12,000 pieces over 4 quarterly drops for an apparel brand. For 1,000+ piece standing orders we offer separate pricing tiers — ask us about it in your brief.",
    },
    {
      q: "How long does a custom apparel project take from brief to delivery?",
      a: "Standard timeline: 3–5 days for design mockup, 7–10 days for pre-production sample, 15–25 days for bulk production, plus 7–14 days for DDP ocean or air freight. Total door-to-door is typically 4–6 weeks for first orders, and 3–4 weeks for re-orders where artwork and patterns are already locked.",
    },
    {
      q: "Do you sign NDAs before sharing artwork for a new project?",
      a: "Yes — mutual NDA is standard before any pattern, grading, or branded label work. We also offer white-label shipping (your packing slip, your carton mark, no SublimApparel branding anywhere on the outward packaging) and blind invoicing for dropship-to-customer orders. Several of the brand-side case studies on this page are under NDA; we share anonymized versions only.",
    },
    {
      q: "Can I get a quote based on a project similar to a case study?",
      a: "Yes. Pick the case study closest to your project, send us the link plus your quantity / deadline / destination, and we'll send a landed DDP quote within 1 business day. If you have a tech pack or reference photo, attach it on the first message so we can match fabric weight, print method, and panel layout exactly.",
    },
  ];

  // 2026-09-12 (R45): merge 2 separate JsonLd calls into a single @graph.
  // All 4 nodes (BreadcrumbList + WebPage + CollectionPage/ItemList + FAQPage)
  // cross-linked via @id to the global #website + #organization entity graph.
  const casesGraph = {
    "@context": "https://schema.org",
    "@graph": [
      // 1 · BreadcrumbList
      {
        "@type": "BreadcrumbList",
        "@id": "https://sublimapparel.com/cases/#breadcrumb",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://sublimapparel.com/" },
          { "@type": "ListItem", position: 2, name: "Case Studies", item: "https://sublimapparel.com/cases/" },
        ],
      },
      // 2 · WebPage
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/cases/#webpage",
        url: "https://sublimapparel.com/cases/",
        name: "Custom Apparel Case Studies: Sports, Events & Brands | SublimApparel",
        description:
          "Browse sublimation printing case studies by industry. See real examples of custom apparel, DDP shipping and full-bleed cotton prints we shipped to 50+ countries.",
        inLanguage: "en",
        isPartOf: { "@id": "https://sublimapparel.com/#website" },
        about: { "@id": "https://sublimapparel.com/#organization" },
        mainEntity: { "@id": "https://sublimapparel.com/cases/#faq" },
        speakable: {
          "@type": "SpeakableSpecification",
          xpath: ["/html/body//h1", "/html/body//section[1]//p"],
        },
      },
      // 3 · CollectionPage + ItemList (12 industry verticals)
      {
        "@type": "CollectionPage",
        "@id": "https://sublimapparel.com/cases/#collection",
        url: "https://sublimapparel.com/cases/",
        name: "Custom Apparel Case Studies — 12 Industries, 6,000+ Projects",
        description:
          "Browse sublimation and all-over-print apparel case studies by industry. Real custom apparel, DDP shipping and full-bleed cotton prints shipped to 50+ countries.",
        inLanguage: "en",
        isPartOf: { "@id": "https://sublimapparel.com/#website" },
        about: { "@id": "https://sublimapparel.com/#organization" },
        provider: { "@id": "https://sublimapparel.com/#organization" },
        mainEntity: {
          "@type": "ItemList",
          numberOfItems: industries.length,
          itemListOrder: "https://schema.org/ItemListOrderAscending",
          itemListElement: industries.map((ind, i) => ({
            "@type": "ListItem",
            position: i + 1,
            url: `https://sublimapparel.com/cases/${ind.slug}/`,
            name: ind.title,
          })),
        },
      },
      // 4 · FAQPage
      {
        "@type": "FAQPage",
        "@id": "https://sublimapparel.com/cases/#faq",
        url: "https://sublimapparel.com/cases/#faq",
        name: "Case Studies — Frequently Asked Questions",
        description:
          "Buyer-intent FAQs about custom apparel case studies: project types, MOQ, timelines, NDA, and quote turnaround.",
        inLanguage: "en",
        isPartOf: { "@id": "https://sublimapparel.com/cases/#webpage" },
        about: { "@id": "https://sublimapparel.com/#organization" },
        mainEntity: faqItems.map((it) => ({
          "@type": "Question",
          name: it.q,
          acceptedAnswer: { "@type": "Answer", text: it.a },
        })),
      },
    ],
  };

  return (
    <>
      {/* 2026-09-12 (R45): single @graph — BreadcrumbList + WebPage + CollectionPage + FAQPage */}
      <JsonLd data={casesGraph} />
      {/* Top utility bar */}
      <div className="border-b-2 border-black bg-black text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-6 py-2.5 text-[11px] font-bold uppercase tracking-wider">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>Global DDP shipping</span>
            <span className="text-[#0078a8]">·</span>
            <span>US stock in Fontana, CA</span>
            <span className="text-[#0078a8]">·</span>
            <span>MOQ from 50 pcs</span>
          </div>
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span>WhatsApp · +86 198 1793 0190</span>
            <span className="text-[#0078a8]">·</span>
            <span>Replies within 1 business day</span>
          </div>
        </div>
      </div>

      {/* Hero */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="mb-3 text-xs font-black uppercase tracking-widest text-[#cc3d00]">
            [ Case Studies ]
          </div>
          <h1 className="mb-6 text-5xl font-black uppercase leading-[0.95] tracking-tight md:text-7xl">
            See what we&apos;ve<br />
            <span className="italic text-[#cc3d00]">made.</span>
          </h1>
          <p className="max-w-2xl text-lg font-bold leading-relaxed md:text-xl">
            A growing gallery of real sublimation prints produced for events, sports, brands, campaigns and more. Browse by industry — every project is a working example of full-bleed colour, cut-and-sew construction and DDP delivery.
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <RequestQuoteLink label="Cases / page / Get a quote" className="inline-flex items-center gap-2 border-2 border-black bg-[#ff4d00] px-6 py-3 text-sm font-black uppercase tracking-wider text-black transition-all hover:bg-black hover:shadow-[4px_4px_0_0_#000] hover:-translate-x-1 hover:-translate-y-1">Start your project
              <ArrowRight size={16} strokeWidth={3} /></RequestQuoteLink>
            <a
              href="https://wa.me/8619817930190"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 border-2 border-black bg-white px-6 py-3 text-sm font-black uppercase tracking-wider transition-all hover:bg-black hover:text-white"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>

      {/* Industry grid */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
          <div className="mb-10 flex items-end justify-between border-b-2 border-black pb-4">
            <h2 className="text-2xl font-black uppercase leading-none tracking-tight md:text-3xl">
              Browse by industry
            </h2>
            <div className="text-xs font-black uppercase tracking-widest text-black/60">
              {industries.length} categories
            </div>
          </div>

          {/* 2026-12-03 (R146): each industry tile now carries the
              industry blurb and a live case count, so /cases/ is a real
              content index rather than 12 bare links. The R146 audit
              measured this page at 366 words — thin for a hub that is the
              doorway to all 12 verticals. The blurb text is the same
              copy the /industries/ profile pages use, so the two hubs
              stay consistent and the crawler gets a topical sentence
              per tile instead of a title-only anchor. */}
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {industries.map((ind) => {
              const Icon = iconMap[ind.icon] ?? Camera;
              const caseCount = ind.cases.length;
              return (
                <Link
                  key={ind.slug}
                  href={`/cases/${ind.slug}`}
                  className="group flex flex-col border-2 border-black bg-white p-5 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
                >
                  <div className="mb-3 flex items-center justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <Icon size={24} strokeWidth={2.5} className="shrink-0" />
                      <span className="text-base font-black uppercase leading-tight">
                        {ind.title}
                      </span>
                    </div>
                    <ArrowRight
                      size={20}
                      strokeWidth={3}
                      className="flex-shrink-0 transition-transform group-hover:translate-x-1"
                    />
                  </div>
                  <p className="mb-4 flex-1 text-sm leading-relaxed">
                    {ind.blurb}
                  </p>
                  <span className="text-[10px] font-black uppercase tracking-widest">
                    {caseCount > 0
                      ? `${caseCount} case stud${caseCount === 1 ? "y" : "ies"}`
                      : "View the brief"}
                  </span>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 2026-12-03 (R146): featured case studies — direct links from the
          index into the 7 written case detail pages. Before R146 the only
          path from /cases/ to a case detail was through an intermediate
          /cases/[slug]/ hop, and the index itself never mentioned a single
          specific project by name. Naming them here puts the keywords that
          actually have search volume ("race jerseys", "festival merch",
          "school apparel") on the hub page and gives the crawler a one-hop
          route to the deepest content on the site. */}
      {featuredCases.length > 0 && (
        <section className="border-b-2 border-black bg-white">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="mb-10 flex items-end justify-between border-b-2 border-black pb-4">
              <div>
                <div className="mb-1 text-[10px] font-black uppercase tracking-widest text-[#cc3d00]">
                  Written up in full
                </div>
                <h2 className="text-2xl font-black uppercase leading-none tracking-tight md:text-3xl">
                  Featured case studies
                </h2>
              </div>
              <div className="hidden text-xs font-black uppercase tracking-widest text-black/60 md:block">
                {featuredCases.length} projects
              </div>
            </div>

            <div className="grid gap-5 md:grid-cols-2">
              {featuredCases.map(({ ind, c }) => (
                <Link
                  key={c.id}
                  href={`/cases/${ind.slug}/${c.id}/`}
                  className="group flex flex-col border-2 border-black bg-white p-5 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
                >
                  <div className="mb-2 flex flex-wrap items-center gap-x-3 gap-y-1 text-[10px] font-black uppercase tracking-widest">
                    <span className="text-[#cc3d00] group-hover:text-black">
                      {ind.title}
                    </span>
                    <span className="text-black/50 group-hover:text-black/70">
                      {c.year}
                    </span>
                    <span className="text-black/50 group-hover:text-black/70">
                      {c.client}
                    </span>
                  </div>
                  <h3 className="mb-3 text-lg font-black uppercase leading-tight tracking-tight">
                    {c.title}
                  </h3>
                  <p className="mb-4 flex-1 text-sm leading-relaxed">
                    {c.summary}
                  </p>
                  <span className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                    Read the full case
                    <ArrowRight
                      size={16}
                      strokeWidth={3}
                      className="transition-transform group-hover:translate-x-1"
                    />
                  </span>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 2026-09-11 push (Round 7): internal cross-link band on /cases/.
          Mirrors the /industries/ update. Previously the only outbound
          links from /cases/ were the 12 industry tiles + a "Get a quote"
          CTA, so Google saw the page as a one-way funnel with no
          return-path to /products/, /solutions/, or /blog/. Adding
          three explicit cross-link cards gives the crawler a reason to
          visit /cases/ from the other two hubs (and vice versa) and
          helps real buyers who landed on a case study find the matching
          product catalog or buyer-specific solution. */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-6 py-12 md:py-16">
          <div className="mb-6 flex items-end justify-between border-b-2 border-black pb-3">
            <div>
              <div className="mb-1 text-[10px] font-black uppercase tracking-widest text-[#cc3d00]">
                Keep exploring
              </div>
              <h2 className="text-2xl font-black uppercase leading-none tracking-tight md:text-3xl">
                Browse by what you need next
              </h2>
            </div>
            <div className="hidden text-xs font-black uppercase tracking-widest text-black/60 md:block">
              3 angles
            </div>
          </div>
          <div className="grid gap-4 md:grid-cols-3">
            <Link
              href="/products/"
              className="group flex flex-col border-2 border-black bg-white p-5 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:border-[#ff4d00] hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
            >
              <div className="text-[10px] font-black uppercase tracking-widest">
                Catalog
              </div>
              <div className="mt-2 text-base font-black uppercase leading-tight">
                All 119 products, 14 categories
              </div>
              <div className="mt-2 flex-1 text-sm">
                T-shirts, hoodies, jerseys, sportswear, polos, jackets, pants, sweatshirts, shirts, skirts, caps, home textiles, workwear, and tank tops. Filter by sport, scenario, and garment type.
              </div>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                Open the catalog
                <ArrowRight size={16} strokeWidth={3} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
            <Link
              href="/solutions/"
              className="group flex flex-col border-2 border-black bg-white p-5 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:border-[#ff4d00] hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
            >
              <div className="text-[10px] font-black uppercase tracking-widest">
                Solutions
              </div>
              <div className="mt-2 text-base font-black uppercase leading-tight">
                6 B2B buyer workflows
              </div>
              <div className="mt-2 flex-1 text-sm">
                Team kits, event merch, corporate apparel, promotional, brand white-label, and e-commerce fulfillment. Each solution pre-configures the right fabric, MOQ, and delivery plan.
              </div>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                See all solutions
                <ArrowRight size={16} strokeWidth={3} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
            <Link
              href="/industries/"
              className="group flex flex-col border-2 border-black bg-white p-5 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:border-[#ff4d00] hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
            >
              <div className="text-[10px] font-black uppercase tracking-widest">
                Industries
              </div>
              <div className="mt-2 text-base font-black uppercase leading-tight">
                12 verticals, 6,000+ projects
              </div>
              <div className="mt-2 flex-1 text-sm">
                Sports teams, race events, conferences, music festivals, schools, breweries, hospitality, marketing, trade shows, brands, political campaigns, and e-commerce fulfillment.
              </div>
              <div className="mt-3 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                See all industries
                <ArrowRight size={16} strokeWidth={3} className="transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </div>
      </section>

      {/* Bottom CTA — 2026-09-13 (R61): replaced the legacy single
          "Add your story to the gallery" CTA with UnifiedContactCta.
          The cases index is the gateway to all 12 industry verticals,
          so every visitor who reaches the bottom should see the same
          quote/WhatsApp/form trio as /pricing/, /samples/, /contact/
          and the rest of the high-intent B2B pages. */}
      <UnifiedContactCta
        variant="full"
        sourceLabel="Case studies index"
        className="border-t-4 border-black"
      />
    </>
  );
}
