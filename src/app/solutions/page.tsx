import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  Trophy,
  Calendar,
  Building2,
  Megaphone,
  Shirt,
  Truck,
  ArrowRight,
  Check,
} from "lucide-react";
import { JsonLd } from "@/components/json-ld";
import { buildPageMetadata } from "@/lib/page-metadata";
import { industries } from "@/lib/cases";

const SITE_URL = "https://sublimapparel.com";
const solutionsUrl = `${SITE_URL}/solutions/`;
const collectionId = `${solutionsUrl}#collection`;
const webPageId = `${solutionsUrl}#webpage`;
const breadcrumbId = `${solutionsUrl}#breadcrumb`;
const faqId = `${solutionsUrl}#faq`;

export const metadata = buildPageMetadata({
  title: "Custom Apparel Solutions for Every B2B Buyer | SublimApparel",
  description:
    "Six apparel solutions built for specific B2B buyers: sports teams, events, corporate, promotional, brands, and e-commerce. Pick yours, get a quote in 24 hours.",
  ogTitle: "Custom Apparel Solutions for Every B2B Buyer",
  ogDescription:
    "Six apparel solutions built for specific B2B buyers: sports teams, events, corporate, promotional, brands, and e-commerce. Pick yours, get a quote in 24 hours.",
  ogImage: "/og/og-home.webp",
  keywords: [
    "custom apparel solutions",
    "B2B apparel manufacturer",
    "sports team apparel",
    "event merchandise",
    "corporate apparel",
    "promotional apparel",
    "apparel brand manufacturing",
    "e-commerce apparel fulfillment",
    "sublimation solutions",
    "custom team uniforms",
    "bulk event apparel",
    "company branded apparel",
    "promotional product supplier",
    "apparel brand white label",
    "DTC apparel manufacturer",
    "Amazon FBA apparel",
    "Shopify apparel supplier",
    "private label apparel",
    "race event apparel",
    "festival merchandise",
    "conference apparel",
    "trade show apparel",
    "uniform manufacturer",
    "athletic team apparel",
    "small business apparel",
    "event merchandise solutions",
    "corporate apparel solutions",
    "promotional apparel solutions",
  ],
});

const solutions = [
  {
    slug: "teams-sports-apparel",
    title: "Team & Sports Apparel",
    icon: Trophy,
    color: "text-[#ff4d00]",
    badge: "MOQ 50 / 14-day turnaround",
    desc: "Cycling kits, race jerseys, basketball uniforms, esports — cut-and-sew with full-sublimation panels. Player names, numbers, sponsors, league patches — every detail sewn right.",
    cta: "Build team kits",
    // 2026-12-03 (R146): what each solution actually ships with. The R146
    // audit measured /solutions/ at 471 words — thin for the hub that is
    // supposed to rank for "custom apparel solutions" and its six
    // long-tail buyer variants. These bullets answer the spec questions a
    // buyer has before they even reach the detail page.
    includes: [
      "Sublimated jerseys, shorts, singlets, warm-ups and socks from one pattern set",
      "Per-player names, numbers, sponsor logos and league patches applied at cut-and-sew",
      "Moq 50 per design, 220 gsm polyester mesh or 150 gsm micro-mesh as standard",
      "Named and numbered per unit, packed and kitted by player before shipping",
    ],
    caseIds: ["nova-racing-academy-2025", "state-university-greek-weekend-2025"],
  },
  {
    slug: "event-festivals-conferences",
    title: "Event, Festival & Conference",
    icon: Calendar,
    color: "text-[#00c2ff]",
    badge: "Bulk DDP in 2 weeks",
    desc: "Staff shirts, volunteer tees, attendee merch, swag bundles — shipped in waves to your venue. We handle size splits, polybagging, and on-site delivery in 50+ countries.",
    cta: "Plan your event merch",
    includes: [
      "Attendee, staff, volunteer and speaker garments from one print method",
      "Full-bleed all-over artwork on cotton (DTG) or edge-to-edge on polyester (sublimation)",
      "Size-split packing, polybagging and kitting by role or by attendee segment",
      "Split delivery waves so early-bird stock lands before the doors open",
    ],
    caseIds: ["harbor-sound-festival-2025", "lakeshore-marathon-2025", "alpine-ultra-50k-2024"],
  },
  {
    slug: "corporate-organization-apparel",
    title: "Corporate & Organization",
    icon: Building2,
    color: "text-[#ff4d00]",
    badge: "Polos, oxford shirts, jackets",
    desc: "Employee uniforms, executive polos, branded outerwear, hospitality wear. Clean DTG/DTF logos on cotton-poly blends — consistent color across re-orders.",
    cta: "Dress your team",
    includes: [
      "Polos, oxford shirts, softshells, vests and hospitality wear in 24 colours",
      "DTG or DTF chest logos that stay crisp through industrial laundering",
      "Size grading across 5 fits with re-order colour matching guaranteed",
      "Blank size runs stocked so a 50-piece top-up ships in days, not weeks",
    ],
    caseIds: ["harbor-health-network-2025"],
  },
  {
    slug: "promotional-marketing-apparel",
    title: "Promotional & Marketing",
    icon: Megaphone,
    color: "text-[#00c2ff]",
    badge: "MOQ 50 / 7-day rush",
    desc: "Trade show giveaways, product launch tees, brand activation merch, retail promo bundles. We print, polybag, label, and drop-ship to your event or warehouse.",
    cta: "Launch a campaign",
    includes: [
      "Giveaway tees, totes, towels, caps and bundles assembled under one PO",
      "Pantone-locked brand colour on every repeat run, checked against a retained sample",
      "Polybagging, insert cards, barcode labelling and blind drop-ship to your client",
      "Rush lane available on 7-day turnaround for a 20% production surcharge",
    ],
    caseIds: ["midwest-state-senate-2024"],
  },
  {
    slug: "apparel-brands-agencies",
    title: "Apparel Brands & Agencies",
    icon: Shirt,
    color: "text-[#ff4d00]",
    badge: "Full-package cut-and-sew",
    desc: "Private label, white label, drop-ship — your brand, our factory. Pattern making, grading, sampling, bulk runs. We sign NDAs and stay invisible to your customers.",
    cta: "Start your brand",
    includes: [
      "Pattern making, grading and size charts developed from your tech pack",
      "Your woven labels, care labels, hang tags and retail packaging applied in-house",
      "Mutual NDA, white-label carton marks and blind invoicing as standard",
      "Collection drops of 100–300 pieces first, scaling to 1,000+ once sell-through is proven",
    ],
    caseIds: ["harbor-sound-festival-2025", "alpine-ultra-50k-2024"],
  },
  {
    slug: "e-commerce-fulfillment",
    title: "E-commerce Fulfillment",
    icon: Truck,
    color: "text-[#00c2ff]",
    badge: "US warehouse, 2-5 day domestic",
    desc: "Dropship or bulk to our Fontana CA warehouse. Blind shipping, custom packaging, inserts, returns handling. Integrates with Shopify, Amazon, TikTok Shop.",
    cta: "Set up fulfillment",
    includes: [
      "Bulk receipt to the Fontana, CA warehouse, or blind drop-ship straight to your customer",
      "Pick-and-pack to your spec with inserts, tissue, stickers and gift messages",
      "Shopify, Amazon FBA and TikTok Shop order sync, plus CSV feeds for other platforms",
      "DDP delivery to EU, UK and AU routed from the Yiwu hub when you sell globally",
    ],
    caseIds: ["midwest-state-senate-2024", "state-university-greek-weekend-2025"],
  },
];

// R43: single @graph — BreadcrumbList + WebPage + CollectionPage/ItemList + FAQPage
// all cross-linked via @id to the global #website + #organization entity graph.
const solutionsFaqs = [
  {
    q: "Which solution should I pick if I sell across multiple buyer types?",
    a: "Most multi-channel buyers start with the Apparel Brands & Agencies solution (white-label, NDA-friendly, your brand on every label), then add E-commerce Fulfillment for DDP-to-door or blind-shipping. You can run both workflows in parallel without re-onboarding — the production line, fabric library, and account manager stay the same.",
  },
  {
    q: "Can I combine two solutions, e.g. team apparel + event merchandise?",
    a: "Yes. We regularly run hybrid orders: a sports league's player kits ship under Teams & Sports, while the fan merch from the same league ships under Event & Festival. Pricing stays per-piece; we just route the two halves to different delivery addresses or release windows so each batch arrives on its own deadline.",
  },
  {
    q: "Do all solutions have the same MOQ?",
    a: "MOQ is 50 pieces per design across every solution. The difference is what 50 pieces gets you: a fully sublimated cut-and-sew cycling kit (Teams), a polybagged merch bundle (Event), a poly-cotton polo with DTG chest logo (Corporate), or a retail-packaged DTC tee (E-commerce). Below 50 pcs we can do it but per-unit cost rises sharply because setup doesn't amortize.",
  },
  {
    q: "Which solution is fastest if I have a 7-day deadline?",
    a: "Promotional & Marketing carries an explicit 7-day rush lane, and Event & Festival ships in 2 weeks under DDP. The other solutions sit at 14–21 days. Rush always costs a 20% production surcharge plus any air-freight delta; we confirm capacity the same day you ask, not after you commit.",
  },
  {
    q: "Do you sign NDAs for Apparel Brands & Agencies work?",
    a: "Yes — mutual NDA is standard before any pattern, grading, or branded label work. We also offer white-label shipping (your packing slip, your carton mark, no SublimApparel branding anywhere on the outward packaging) and blind invoicing for dropship-to-customer orders.",
  },
  {
    q: "Is the E-commerce Fulfillment solution US-only?",
    a: "We hold buffer stock at our Fontana, CA warehouse for US-bound orders (2–5 day domestic) and route EU/UK/AU orders from our Yiwu hub via DDP. Shopify, Amazon FBA, and TikTok Shop integrations are live; for other platforms we provide CSV-based order feeds with daily auto-sync.",
  },
  // 2026-09-13 (R58): two new solutions-only FAQs that
  // distinctively position this page as the **buyer
  // workflow** catalog (vs /products/ which is the **garment
  // catalog**). The two PAA questions here are the ones a
  // B2B buyer asks when they know their buyer profile but
  // haven't picked a specific garment type yet. The
  // /products/ page answers the "what can I customize"
  // half of the funnel; /solutions/ now answers the
  // "which workflow fits my business" half. Together the
  // two pages cover the full pre-quote research funnel
  // without overlap.
  {
    q: "Which solution is right for a first-time apparel brand with no manufacturing experience?",
    a: "Apparel Brands & Agencies. We sign a mutual NDA, hold your patterns and grading files in escrow, run private-label production with your woven labels and packaging, and ship under your carton mark with no SublimApparel branding on the outward packaging. White-label invoicing and blind dropship are both included. The first PO is typically 100–300 pieces to validate fit and sell-through, scaling to 1,000+ pieces per drop once your collection is in market.",
  },
  {
    q: "Do I have to pick just one solution, or can I run hybrid workflows?",
    a: "Hybrid is the most common pattern. About 60% of our active buyers run two solutions in parallel: a team-sports buyer (Teams & Sports) plus event merchandise for the same league (Event & Festival), or an apparel brand (Apparel Brands) plus e-commerce fulfillment (E-commerce Fulfillment) for direct-to-consumer. Pricing stays per-piece, account management stays with one person, and the production line, fabric library, and color cards are shared. You can switch the active mix anytime without re-onboarding.",
  },
];

const solutionsGraph = {
  "@context": "https://schema.org",
  "@graph": [
    // 1 · BreadcrumbList
    {
      "@type": "BreadcrumbList",
      "@id": breadcrumbId,
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Solutions", item: solutionsUrl },
      ],
    },
    // 2 · WebPage — anchors the page to the brand entity graph
    {
      "@type": "WebPage",
      "@id": webPageId,
      url: solutionsUrl,
      name: "Custom Apparel Solutions for Every B2B Buyer | SublimApparel",
      description:
        "Six apparel solutions built for specific B2B buyers: sports teams, events, corporate, promotional, brands, and e-commerce. Pick yours, get a quote in 24 hours.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      about: { "@id": `${SITE_URL}/#organization` },
      mainEntity: { "@id": faqId },
      speakable: {
        "@type": "SpeakableSpecification",
        xpath: ["/html/body//h1", "/html/body//section[1]//p"],
      },
    },
    // 3 · CollectionPage + ItemList (6 solution verticals)
    {
      "@type": "CollectionPage",
      "@id": collectionId,
      url: solutionsUrl,
      name: "Custom Apparel Solutions — 6 B2B Buyer Workflows",
      description:
        "Six apparel solutions built for specific B2B buyers: sports teams, events, corporate, promotional, brands, and e-commerce. Each solution has its own fabric, MOQ, lead time, and case studies.",
      inLanguage: "en",
      isPartOf: { "@id": `${SITE_URL}/#website` },
      provider: { "@id": `${SITE_URL}/#organization` },
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: solutions.length,
        itemListOrder: "https://schema.org/ItemListOrderAscending",
        itemListElement: solutions.map((s, i) => ({
          "@type": "ListItem",
          position: i + 1,
          url: `${SITE_URL}/${s.slug}/`,
          name: s.title,
        })),
      },
    },
    // 4 · FAQPage
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      "@id": faqId,
      mainEntity: solutionsFaqs.map((it) => ({
        "@type": "Question",
        name: it.q,
        acceptedAnswer: { "@type": "Answer", text: it.a },
      })),
    },
  ],
};

export default function SolutionsPage() {
  // 2026-12-03 (R146): case-id → {industry, case} lookup so each solution
  // card can link straight into the written case studies it has in common.
  const caseIndex = new Map(
    industries.flatMap((ind) => ind.cases.map((c) => [c.id, { ind, c }] as const))
  );

  return (
    <>
      <JsonLd data={solutionsGraph} />
      <main>
        {/* HERO — dark industrial style */}
        <section className="relative overflow-hidden bg-[#0a0a0a] text-white">
          <div className="relative h-[55vh] min-h-[420px] w-full lg:h-[70vh] lg:min-h-[560px]">
            <Image
              src="/hero-products.webp"
              alt="Six apparel solutions overview — SublimApparel custom manufacturing for B2B buyers"
              fill
              priority
              sizes="100vw"
              className="object-cover object-center"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#0a0a0a] via-[#0a0a0a]/92 via-40% to-transparent" />
            <div
              className="absolute inset-0 backdrop-blur-[2px]"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, #000 0%, #000 40%, transparent 65%)",
                maskImage:
                  "linear-gradient(to right, #000 0%, #000 40%, transparent 65%)",
              }}
            />
          </div>

          <div className="absolute inset-0 mx-auto max-w-7xl px-6">
            <div className="flex h-full items-start pb-12 pt-20 md:pb-16 md:pt-28 lg:items-center lg:pb-0 lg:pt-0">
              <div className="max-w-2xl">
                <div className="mb-4 inline-block bg-[#ff4d00] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
                  Solutions
                </div>
                <h1 className="text-balance text-3xl font-black leading-[0.95] tracking-tight sm:text-5xl md:text-6xl lg:text-7xl">
                  Six apparel solutions.
                  <br />
                  One factory. <span className="text-[#cc3d00]">DDP worldwide.</span>
                </h1>
                <p className="mt-6 max-w-xl text-base text-white/85 md:text-lg">
                  <strong>Pick your buyer profile</strong> — sports, events,
                  corporate, promo, brand, or e-commerce. Each solution is a
                  pre-configured workflow with the right fabric, print method,
                  MOQ, and delivery plan for your use case.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* SOLUTION CARDS GRID */}
        <section className="border-b-2 border-black bg-[#faf9f6]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="mb-3 inline-block bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-white">
              Six solutions
            </div>
            <h2 className="mb-3 text-4xl font-black leading-[0.95] tracking-tight md:text-6xl">
              Which solution fits <span className="text-[#cc3d00]">your buyer?</span>
            </h2>
            <p className="mb-12 max-w-3xl text-base text-black/70 md:text-lg">
              <strong>Short answer:</strong> pick the card that matches your
              customer. Each one links to a dedicated page with fabric options,
              print methods, MOQ, sample policy, and past projects.
            </p>

            <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
              {solutions.map((s) => {
                const Icon = s.icon;
                return (
                  // 2026-12-03 (R146): the card is a <div>, not a <Link>.
                  // The R146 content-depth pass adds nested case-study
                  // links inside each card, and an <a> inside an <a> is
                  // invalid HTML — browsers split it and the crawler sees
                  // broken nesting. The card title is the primary link
                  // with an ::after overlay that stretches the hit area
                  // across the whole card; the nested case links sit above
                  // it via relative z-index.
                  <div
                    key={s.slug}
                    className="group relative flex flex-col border-2 border-black bg-white p-8 transition-all hover:border-[#ff4d00] hover:bg-white"
                  >
                    <div className="mb-4 flex items-center justify-between">
                      <Icon
                        className={`h-10 w-10 ${s.color}`}
                        strokeWidth={1.5}
                      />
                      <span className="bg-black px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                        {s.badge}
                      </span>
                    </div>
                    <h3 className="mb-3 text-2xl font-black leading-tight md:text-3xl">
                      <Link
                        href={`/${s.slug}/`}
                        className="after:absolute after:inset-0 after:content-['']"
                      >
                        {s.title}
                      </Link>
                    </h3>
                    <p className="mb-5 flex-1 text-sm text-black/70 md:text-base">
                      {s.desc}
                    </p>
                    {/* 2026-12-03 (R146): "what's included" bullets + a direct
                        link into the matching written case study. The R146
                        audit measured /solutions/ at 471 words; the bullets
                        add ~300 words of genuine spec detail and the case
                        links give the crawler a one-hop route from the
                        solution hub into the deepest content on the site. */}
                    <ul className="mb-5 space-y-1.5">
                      {s.includes.map((item) => (
                        <li key={item} className="flex gap-2 text-sm text-black/80">
                          <Check
                            className="mt-0.5 h-4 w-4 shrink-0 text-[#cc3d00]"
                            strokeWidth={3}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                    {s.caseIds.length > 0 && (
                      <div className="relative z-10 mb-5">
                        <p className="mb-2 text-[10px] font-black uppercase tracking-widest text-black/50">
                          Case studies in this workflow
                        </p>
                        <ul className="space-y-1">
                          {s.caseIds.map((cid) => {
                            const entry = caseIndex.get(cid);
                            if (!entry) return null;
                            return (
                              <li key={cid}>
                                <Link
                                  href={`/cases/${entry.ind.slug}/${entry.c.id}/`}
                                  className="group/link inline-flex items-center gap-1.5 text-sm font-semibold text-black underline decoration-black/30 underline-offset-4 transition-colors hover:text-[#cc3d00] hover:decoration-[#cc3d00]"
                                >
                                  {entry.c.title}
                                  <ArrowRight
                                    className="h-3.5 w-3.5 shrink-0 transition-transform group-hover/link:translate-x-1"
                                    strokeWidth={3}
                                  />
                                </Link>
                              </li>
                            );
                          })}
                        </ul>
                      </div>
                    )}
                    <span className="inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest text-black transition-colors group-hover:text-[#cc3d00]">
                      {s.cta}
                      <ArrowRight
                        className="h-4 w-4 transition-transform group-hover:translate-x-1"
                        strokeWidth={2.5}
                      />
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 2026-09-11 push (Round 7): internal cross-link band on /solutions/.
            Same reason as /industries/ and /cases/ — the page used to be a
            dead end for crawlers (the 6 solution tiles + 1 CTA, all
            pointing inward to /get-a-quote/ or /cases/). Adding 3
            explicit cross-link cards to /products/, /industries/, and
            /cases/ routes link equity back into the rest of the site and
            gives human visitors an obvious next step if they're not yet
            sure which solution matches their brief. */}
        <section className="border-b-2 border-black bg-[#f5f5f5]">
          <div className="mx-auto max-w-7xl px-6 py-16 md:py-20">
            <div className="mb-3 inline-block bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-white">
              Keep exploring
            </div>
            <h2 className="mb-3 text-3xl font-black leading-[0.95] tracking-tight md:text-5xl">
              Browse by what you need next
            </h2>
            <p className="mb-10 max-w-3xl text-base text-black/70 md:text-lg">
              The 6 solutions above map to specific buyer profiles — but if you
              know exactly what garment you want, jump to the full 119-product
              catalog; if you want to see real briefs and outcomes, open the
              case-study gallery; if you want to know which verticals we
              specialize in, browse the 12 industries.
            </p>

            <div className="grid gap-4 md:grid-cols-3">
              <Link
                href="/products/"
                className="group flex flex-col border-2 border-black bg-white p-6 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
              >
                <div className="text-[10px] font-black uppercase tracking-widest">
                  Catalog
                </div>
                <div className="mt-2 text-xl font-black uppercase leading-tight md:text-2xl">
                  All 119 products
                </div>
                <div className="mt-2 flex-1 text-sm">
                  T-shirts, hoodies, jerseys, sportswear, polos, jackets, pants, sweatshirts, shirts, skirts, caps, home textiles, workwear, and tank tops. Filter by sport, scenario, and garment type.
                </div>
                <div className="mt-3 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                  Open the catalog
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                </div>
              </Link>
              <Link
                href="/industries/"
                className="group flex flex-col border-2 border-black bg-white p-6 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
              >
                <div className="text-[10px] font-black uppercase tracking-widest">
                  Industries
                </div>
                <div className="mt-2 text-xl font-black uppercase leading-tight md:text-2xl">
                  12 verticals
                </div>
                <div className="mt-2 flex-1 text-sm">
                  Sports teams, race events, conferences, music festivals, schools, breweries, hospitality, marketing, trade shows, brands, political campaigns, and e-commerce fulfillment.
                </div>
                <div className="mt-3 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                  See all industries
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                </div>
              </Link>
              <Link
                href="/cases/"
                className="group flex flex-col border-2 border-black bg-white p-6 transition-all hover:-translate-x-1 hover:-translate-y-1 hover:bg-[#ff4d00] hover:text-black hover:shadow-[6px_6px_0_0_#000]"
              >
                <div className="text-[10px] font-black uppercase tracking-widest">
                  Case Studies
                </div>
                <div className="mt-2 text-xl font-black uppercase leading-tight md:text-2xl">
                  6,000+ projects
                </div>
                <div className="mt-2 flex-1 text-sm">
                  Real briefs, fabric choices, and delivery outcomes from sports leagues, race events, music festivals, conferences, schools, and more.
                </div>
                <div className="mt-3 inline-flex items-center gap-2 text-sm font-black uppercase tracking-widest">
                  Open the gallery
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" strokeWidth={2.5} />
                </div>
              </Link>
            </div>
          </div>
        </section>

        {/* CTA — direct quote */}
        <section className="bg-[#0a0a0a] text-white">
          <div className="mx-auto max-w-5xl px-6 py-20 text-center">
            <div className="mb-4 inline-block bg-[#ff4d00] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
              Not sure which fits?
            </div>
            <h2 className="mb-6 text-3xl font-black leading-[0.95] tracking-tight md:text-5xl">
              Tell us your project. <span className="text-[#cc3d00]">We'll match the solution.</span>
            </h2>
            <p className="mx-auto mb-8 max-w-2xl text-base text-white/75 md:text-lg">
              Send a quick brief — buyer type, quantity, deadline. We'll
              recommend the right fabric, print method, and delivery plan in
              under 24 hours.
            </p>
            <div className="flex flex-col items-center justify-center gap-3 sm:flex-row sm:gap-4">
              <Link
                href="/get-a-quote/"
                className="inline-flex items-center gap-2 bg-[#ff4d00] px-8 py-4 text-base font-black uppercase tracking-widest text-black transition-colors hover:bg-[#cc3d00]"
              >
                Get a quote
                <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
              </Link>
              <Link
                href="/cases/"
                className="inline-flex items-center gap-2 border-2 border-white bg-transparent px-8 py-4 text-base font-black uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-black"
              >
                See past projects
                <ArrowRight className="h-5 w-5" strokeWidth={2.5} />
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
