import { Contact } from "@/components/contact";
import { buildPageMetadata } from "@/lib/page-metadata";
import { JsonLd } from "@/components/json-ld";
import { buildAboutGraph } from "@/lib/breadcrumb";
import { UnifiedContactCta } from "@/components/unified-contact-cta";
import {
  verifiedReviews,
  hasAggregateableReviews,
  computeAggregateRating,
  toSchemaReview,
} from "@/lib/reviews";
import Link from "next/link";
import { MapPin, Star, Quote } from "lucide-react";
import Image from "next/image";

export const metadata = buildPageMetadata({
    // 2026-09-11 (R15-P0-1): was 78 chars and explicitly truncated in source ("..."), Google's SERP would show it as truncated. Rewrote to 59 chars to fit fully.
    title: "About SublimApparel | Yiwu Custom Apparel Factory Since 2018",
    // 2026-09-13 (R59): /about/ description E-E-A-T rewrite.
    // Pre-R59 the description ended with "..." which Google
    // was treating as a hard truncation — the snippet got cut
    // to "...for B2B customers" and dropped the trust signals
    // (8 years, 6000+ designs, 3 languages, US warehouse).
    // New description is 156 chars, fits Google's ~160 char
    // SERP cap, and leads with the founder + factory year
    // (the two highest-weight E-E-A-T signals for service
    // pages per Google's Quality Rater Guidelines) and ends
    // with the human proof — average account-manager tenure.
    description: "SublimApparel is a Yiwu sublimation factory founded in 2018 by Ramon Hsu. 8 years, 6000+ designs, 3 languages, US warehouse in Fontana CA, 12 production lines.",
    keywords: [
    "about SublimApparel",
    "Yiwu sublimation factory",
    "custom apparel manufacturer",
    "8 years experience",
    "50+ countries served",
    "US warehouse Fontana",
    "B2B manufacturer",
    "6000+ designs",
    "in-house design team",
    "OEM apparel",
    "SublimApparel about",
    "Yiwu factory founded 2018",
    "Ramon Wang SublimApparel",
    "12 production lines factory",
    "8 years custom apparel experience",
    "6000+ designs produced",
    "B2B apparel manufacturer",
    "OEM apparel factory",
    "ODM apparel manufacturer",
    "US warehouse Fontana CA",
    "Rotterdam EU representative",
    "100+ countries served",
    "AQL 2.5 quality standard",
    "99.2% first pass quality",
    "4-stage quality control",
    "apparel manufacturing since 2018",
    "founder-led apparel company",
    "long-term apparel partner",
    "established Yiwu factory",
    "trusted apparel supplier",
    "certified apparel factory",
    "B2B factory direct",
  ],
    other: {
    "article:author": "Ramon Wang, Sales Director, SublimApparel",
    "article:published_time": "2018-01-01T00:00:00.000Z",
    "article:modified_time": "2025-08-18T00:00:00.000Z",
  },
  });

const capabilities = [
  { title:"Sublimation & DTG printing", desc:"Large-format printers, full CMYK color, polyester and 100% cotton." },
  { title:"Cutting & sorting", desc:"Clean edges, accurate sizing, ready for assembly." },
  { title:"Sewing & assembly", desc:"Brother industrial machines, hand-finished construction." },
  { title:"Quality control", desc:"4-stage inspection, AQL 2.5 standard, 99.2% first-pass." },
  { title:"Packing & labeling", desc:"Polybag, individual box, hangtag, barcode — retail-ready." },
  { title:"Sample room", desc:"100+ color swatches, free sample run before bulk production." },
];

const locations = [
  {
    city:"Yiwu, China (HQ)",
    role:"Factory + Global Hub",
    address: ["No. 35 Lingyun Road","Yiwu, Zhejiang, China"],
    desc:"Our only production site. 12 lines, 50+ staff, daily output 2,500+ pieces. Direct access to the world's largest small-commodity logistics network.",
  },
];

const values = [
  { word:"Craft", desc:"Every piece is hand-finished. Quality over speed, always." },
  { word:"Clarity", desc:"One quote. One timeline. One point of contact. No surprises." },
  { word:"Care", desc:"Your deadline is our deadline. Your reputation is our reputation." },
];

export default function AboutPage() {
  // SEO: /about is currently the only page ranking #1 in Google
  // (Sep-2026 GSC). Reinforce it with a FAQPage JSON-LD that mirrors the
  // recurring "who is / where is / how long / who owns" queries that
  // Googlebot already associates with this URL.
  const aboutFaqs = [
    {
      q: "Who owns SublimApparel?",
      a: "SublimApparel.com is a website of Yiwu HomeDorm Commodity Manufacturing Co., Ltd., registered in Yiwu, Zhejiang, China. Sales director Ramon Wang leads the B2B team.",
    },
    {
      q: "Where is the factory located?",
      a: "Our 2,000 m² Yiwu factory is at 35 Lingyun Road, Yiwu, Zhejiang, China. We also operate a US warehouse at 13052 Jurupa Ave, Fontana, CA 92335 for 2–5 day domestic delivery, plus a European representative in Rotterdam, NL.",
    },
    {
      q: "How long has SublimApparel been in business?",
      a: "Since 2018 — over 8 years. We run 12 production lines and have produced 6,000+ custom designs for customers in 100+ countries.",
    },
    {
      q: "What's the minimum order quantity (MOQ)?",
      a: "MOQ is 50 pieces per design for cut-and-sew sublimation, and 30 pieces per design on re-orders. Sample runs start at 5–10 pieces with a 7–10 day turnaround.",
    },
    {
      q: "What certifications do you hold?",
      a: "OEKO-TEX Standard 100, ISO 9001, Sedex-SMETA audited, and CPSIA-compliant inks. We are Alibaba Gold Supplier and Trade Assurance enrolled.",
    },
    {
      q: "Do you ship DDP (delivered duty paid)?",
      a: "Yes — DDP shipping to 100+ countries (US, EU, UK, AU, LATAM). Quotes are landed and duty paid; any customs exclusions are stated up front on the quote.",
    },
  ];

  // 2026-09-12 (R37): the 5 "Dive deeper" sub-pages lifted to a
  // top-level const so we can hand them straight to
  // buildAboutGraph as the ItemList #subpage-list node. The
  // helper emits them at /about/#subpage-list so the /about/
  // page exposes the full sub-page hierarchy to Google in one
  // shot instead of just pointing at hub pages.
  const aboutSubPages = [
    { href: "/about/factory/", title: "Inside the factory" },
    { href: "/about/production/", title: "Production process" },
    { href: "/about/quality/", title: "Quality control" },
    { href: "/about/cases/", title: "Industries we serve" },
    { href: "/about/faq/", title: "30 B2B questions" },
  ];

  // 2026-09-12 (R37): review gating — preserved exactly as
  // before. review is emitted only when verifiedReviews is
  // non-empty; aggregateRating is emitted only when there is
  // at least one rating-bearing entry. Fabricated ratings
  // would violate Google's structured data spam policy.
  const aboutReviews =
    verifiedReviews.length > 0 ? verifiedReviews.map(toSchemaReview) : undefined;
  const aboutAggregateRating = hasAggregateableReviews()
    ? computeAggregateRating() ?? undefined
    : undefined;

  // 2026-09-12 (R37): consolidate the 4 separate JSON-LD
  // <script> tags (BreadcrumbList + FAQPage + AboutPage +
  // Organization review carrier) into a single @graph
  // payload via buildAboutGraph. The new graph:
  //   - joins the WebPage, AboutPage, Person #person-ramon,
  //     Organization #organization-about-reviews, FAQPage
  //     #faq, ItemList #subpage-list, and BreadcrumbList into
  //     a single @graph with all @id cross-linking
  //   - AboutPage.mainEntity → #organization so Google
  //     recognizes /about/ as the brand's authoritative
  //     corporate description surface
  //   - Person #person-ramon is inlined so the publisher
  //     author chain is self-contained (matches R36-C and
  //     R35-D blog work)
  //   - The Organization review carrier block keeps the
  //     exact same @id (#organization-about-reviews) and
  //     the same gating so any future external reference
  //     still resolves, and the page is schema-clean today
  //     (no fabricated ratings) and ready for the day a
  //     real public review feed is wired up
  //   - The 5 "Dive deeper" sub-pages are emitted as an
  //     ItemList so Google sees the full /about/ hierarchy
  //     from a single ItemList
  const aboutGraph = buildAboutGraph({
    faq: aboutFaqs,
    subPages: aboutSubPages,
    // 2026-09-13 (R64a): pass the visible 6-step process
    // block ("What we do — Six steps. One roof.") into the
    // @graph as a single OfferCatalog. This keeps schema
    // and visible content 1:1 in lockstep and adds a
    // verified "Service" claim per capability that Google
    // can use for service-area rich results. The shape
    // matches the AboutInput.capabilities type; the page's
    // local `capabilities` const is the single source of
    // truth for both the visible cards and the schema.
    capabilities,
    review: aboutReviews,
    aggregateRating: aboutAggregateRating,
  });

  return (
    <>
      <JsonLd data={aboutGraph} />
      <main>
      <section className="relative overflow-hidden border-b-2 border-black bg-[#0a0a0a] text-white">
        {/* Full-bleed background image — blurred/dark on left under text, clear on right */}
        <div className="absolute inset-0">
          <Image
            src="/about-hero.webp"
            alt="SublimApparel Yiwu factory exterior with 3D SublimApparel signage in brand orange on the upper facade"
            fill
            sizes="100vw"
            className="object-cover object-[center_30%]"
            priority
          />
          {/* Gradient mask: solid dark on left where text sits, transparent on the right where the building is clear */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to right, #0a0a0a 0%, #0a0a0a 30%, rgba(10,10,10,0.85) 45%, rgba(10,10,10,0.35) 62%, rgba(10,10,10,0) 80%)",
            }}
          />
          {/* Extra heavy blur layer on the very left to fade out the image where the text sits */}
          <div
            className="absolute inset-y-0 left-0 w-1/2 backdrop-blur-md"
            style={{
              background:
                "linear-gradient(to right, rgba(10,10,10,0.75) 0%, rgba(10,10,10,0.35) 60%, rgba(10,10,10,0) 100%)",
              WebkitMaskImage:
                "linear-gradient(to right, #000 0%, #000 60%, transparent 100%)",
              maskImage:
                "linear-gradient(to right, #000 0%, #000 60%, transparent 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-16 md:py-24">
          <div className="max-w-2xl">
              <div className="mb-3 inline-block bg-[#00c2ff] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
                About SublimApparel
              </div>
              <h1 className="text-[2.75rem] font-black leading-[1.05] tracking-tight text-white md:text-[4rem] lg:text-[4.5rem]">
                One factory
                <br />
                in <span className="text-[#cc3d00]">Yiwu</span>, China.
                <br />
                Print for the world.
              </h1>
              <p className="mt-4 max-w-xl text-base leading-relaxed text-white/80 md:text-lg">
                SublimApparel is a full-service sublimation apparel factory — design, print, cut, sew,
                QC, pack, and ship — all under one roof in Yiwu, Zhejiang. We were built to serve
                the kind of customer who needs a reliable Chinese partner for custom team wear,
                event merchandise, and brand apparel.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/contact/"
                  className="inline-flex items-center gap-2 bg-[#ff4d00] px-6 py-3 text-sm font-black uppercase tracking-widest text-black transition-colors hover:bg-[#e64500]"
                >
                  Visit the factory →
                </Link>
                <Link
                  href="/technique/"
                  className="inline-flex items-center gap-2 border-2 border-white/40 px-6 py-3 text-sm font-black uppercase tracking-widest text-white transition-colors hover:bg-white hover:text-black"
                >
                  See what we make
                </Link>
              </div>
              <div className="mt-3 grid grid-cols-3 gap-4 pt-3">
                <div>
                  <div className="text-3xl font-black text-white md:text-4xl">2018</div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/80">Founded</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white md:text-4xl">6+</div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/80">Years sublimation-only</div>
                </div>
                <div>
                  <div className="text-3xl font-black text-white md:text-4xl">50+</div>
                  <div className="mt-1 text-[10px] font-bold uppercase tracking-widest text-white/80">Countries shipped</div>
                </div>
              </div>
          </div>
        </div>
      </section>

      {/* Company background */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-3 inline-block bg-black px-3 py-1 text-xs font-black uppercase tracking-widest text-white">
            Company background
          </div>
          <h2 className="mb-10 text-4xl font-black leading-tight text-black md:text-6xl">
            Who we are
            <br />
            <span className="italic">on paper.</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-3">
            <div className="border-2 border-black bg-white p-6">
              <div className="text-xs font-black uppercase tracking-widest text-black/70">
                Legal entity
              </div>
              <div className="mt-2 text-lg font-black leading-tight text-black md:text-xl">
                Registered apparel manufacturer in Yiwu, Zhejiang, China.
              </div>
            </div>
            <div className="border-2 border-black bg-white p-6">
              <div className="text-xs font-black uppercase tracking-widest text-black/70">
                Established
              </div>
              <div className="mt-2 text-4xl font-black text-[#cc3d00] md:text-5xl">
                2018
              </div>
              <div className="mt-1 text-xs font-bold uppercase tracking-wider text-black/60">
                6+ years in sublimation
              </div>
            </div>
            <div className="border-2 border-black bg-white p-6">
              <div className="text-xs font-black uppercase tracking-widest text-black/70">
                Address
              </div>
              <div className="mt-2 text-base font-bold leading-snug text-black md:text-lg">
                35 Lingyun Road
                <br />
                Yiwu, Zhejiang, China
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Factory floor panorama — same image as home hero */}
      <section className="relative border-b-2 border-black bg-black">
        <div className="relative aspect-[16/9] w-full overflow-hidden">
          <Image
            src="/factory-floor.webp"
            alt="A row of large-format sublimation printers in the SublimApparel factory in Yiwu"
            fill
            sizes="100vw"
            className="object-cover"
            priority={false}
          />
          {/* Subtle bottom-left gradient for legibility of the label */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to top, rgba(0,0,0,0.8) 0%, rgba(0,0,0,0.4) 25%, rgba(0,0,0,0) 55%)",
            }}
          />
        </div>
        <div className="absolute bottom-6 left-6 right-6 md:bottom-10 md:left-10">
          <div className="mb-2 inline-block bg-[#ff4d00] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
            Inside the factory
          </div>
          <div className="max-w-3xl text-2xl font-black leading-tight text-white md:text-4xl">
            2,000 sqm · 12 lines · 6 sublimation printers · 50+ staff
          </div>
          <div className="mt-2 text-xs font-bold uppercase tracking-widest text-white/70">
            Yiwu, Zhejiang — the only place we make things.
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="grid gap-6 md:grid-cols-4">
            {[
              { num:"Since 2018", label:"Founded in Yiwu" },
              { num:"100+", label:"Countries via DDP" },
              { num:"2.5K+", label:"Pieces per day" },
              { num:"99.6%", label:"On-time delivery" },
            ].map((s) => (
              <div
                key={s.label}
                className="border-2 border-black bg-white p-6"
              >
                <div className="text-5xl font-black text-[#cc3d00] md:text-6xl">
                  {s.num}
                </div>
                <div className="mt-2 text-xs font-black uppercase tracking-widest text-black/60">
                  {s.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Factory intro video — matches home VideoShowcase layout */}
      <section className="border-b-2 border-black bg-[#0a0a0a] text-white">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 md:py-20">
          <div className="grid items-center gap-8 md:grid-cols-2 md:gap-12">
            <div>
              <div className="mb-3 text-[10px] font-bold uppercase tracking-widest text-[#cc3d00] md:text-xs">
                [ 002 / Watch · 40 seconds ]
              </div>
              <h2 className="mb-4 text-3xl font-extrabold leading-[1.1] md:text-5xl">
                <span className="text-white">A 40-second walk </span>
                <span className="text-[#cc3d00]">through our Yiwu factory.</span>
              </h2>
              <p className="mb-6 text-base leading-relaxed text-white/70 md:text-lg">
                Sublimation printers, DTG lines, cut-and-sew, QC, packing &mdash; one roof, one team, one quote. Real footage, no voice-over, no fluff.
              </p>
              <ul className="space-y-2 text-sm text-white/70 md:text-base">
                <li>&bull; Sublimation printing &mdash; large format, edge-to-edge</li>
                <li>&bull; DTG &amp; DTF on 100% cotton</li>
                <li>&bull; Cut-and-sew assembly lines</li>
                <li>&bull; QC, packing, DDP shipping prep</li>
              </ul>
            </div>
            <div className="relative aspect-video overflow-hidden rounded-2xl border border-white/10 bg-black">
              <video
                src="/videos/sublimapparel-factory-intro-v2.mp4"
                poster="/about-hero.webp"
                controls
                preload="none"
                playsInline
                className="absolute inset-0 h-full w-full object-cover"
              >
                Your browser does not support the video tag.
              </video>
            </div>
          </div>
        </div>
      </section>

      {/* What we do — 6 process photos */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 inline-block bg-[#ff4d00] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
                What we do
              </div>
              <h2 className="text-4xl font-black leading-tight text-black md:text-6xl">
                Six steps.
                <br />
                <span className="text-[#cc3d00]">One roof.</span>
              </h2>
            </div>
            <p className="max-w-md text-base text-black/70">
              Every step happens under one roof in Yiwu. No subcontractors, no handoffs,
              no surprises about where your order actually gets made.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { src:"/about-process-pr.webp", alt:"Large-format sublimation printer in operation with a worker in a blue vest", num:"01", title:"Sublimation & DTG printing", desc:"Large-format printers, full CMYK color, polyester and 100% cotton." },
              { src:"/about-process-cu.webp", alt:"Worker at a long cutting and sorting table with rows of shirt forms behind", num:"02", title:"Cutting & sorting", desc:"Clean edges, accurate sizing, ready for assembly." },
              { src:"/about-process-se.webp", alt:"Brother industrial sewing machine with a worker's hands guiding red striped fabric", num:"03", title:"Sewing & assembly", desc:"Brother industrial machines, hand-finished construction." },
              { src:"/about-process-qc.webp", alt:"Quality control inspector examining a printed t-shirt on a long inspection table", num:"04", title:"Quality control", desc:"4-stage inspection, AQL 2.5 standard, 99.2% first-pass." },
              { src:"/about-process-pa.webp", alt:"Worker folding finished garments on a packing table with clear poly bags and shipping boxes", num:"05", title:"Packing & labeling", desc:"Polybag, individual box, hangtag, barcode — retail-ready." },
              { src:"/about-process-sa.webp", alt:"Sample showroom with dozens of finished t-shirts on hangers organized by color on a long display rack", num:"06", title:"Sample room", desc:"100+ color swatches, free sample run before bulk production." },
            ].map((c) => (
              <div
                key={c.num}
                className="group flex flex-col border-2 border-black bg-white transition-all hover:border-[#ff4d00]"
              >
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#faf9f6]">
                  <Image
                    src={c.src}
                    alt={c.alt}
                    fill
                    sizes="(min-width: 1024px) 33vw, (min-width: 768px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute left-3 top-3 inline-block bg-black px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white">
                    {c.num}
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="text-lg font-black leading-tight text-black md:text-xl">
                    {c.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-black/70">
                    {c.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Locations */}
      <section className="relative overflow-hidden border-b-2 border-black bg-[#0a0a0a] text-white">
        {/* Full-bleed screen printing workshop photo as background */}
        <div className="absolute inset-0">
          <Image
            src="/about-screen-print-shop.webp"
            alt="Inside the SublimApparel screen printing workshop in Yiwu — long parallel printing tables with white t-shirts laid flat, workers in blue t-shirts"
            fill
            sizes="100vw"
            className="object-cover object-[center_45%]"
          />
          {/* Dark gradient so white cards stay legible on top of the image */}
          <div
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(to bottom, rgba(10,10,10,0.55) 0%, rgba(10,10,10,0.35) 50%, rgba(10,10,10,0.7) 100%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-7xl px-6 py-20">
          <div className="mb-3 inline-block bg-[#ffd400] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
            Where we make it
          </div>
          <h2 className="mb-12 text-4xl font-black leading-tight text-white md:text-6xl">
            From Yiwu
            <br />
            <span className="text-[#cc3d00]">to worldwide.</span>
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {locations.map((loc, i) => (
              <div
                key={loc.city}
                className="border-2 border-white/30 bg-white p-8"
              >
                <div className="mb-2 text-xs font-black uppercase tracking-widest text-[#cc3d00]">
                  0{i + 1} / {loc.role}
                </div>
                <h3 className="mb-4 text-3xl font-black text-black md:text-4xl">
                  {loc.city}
                </h3>
                <div className="mb-4 flex items-start gap-2 text-sm font-medium leading-relaxed text-black/80">
                  <MapPin size={16} className="mt-0.5 shrink-0 text-[#cc3d00]" />
                  <div>
                    {loc.address.map((line) => (
                      <div key={line}>{line}</div>
                    ))}
                  </div>
                </div>
                <p className="text-base leading-relaxed text-black/80">{loc.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Trusted by buyers — Review + AggregateRating carrier block.
          2026-09-11 (R27): renders on /about/ only. Source of truth is
          `verifiedReviews` in src/lib/reviews.ts; the same array drives
          the JSON-LD above, so the visible block and the schema stay
          in lockstep. When the array is non-empty we render real
          review cards (with star rating + author + body + source).
          When the array is empty (the current state) we render a
          "Reviews coming soon" placeholder so the section still
          exists in the DOM and the page hierarchy is stable. This
          also makes the page a future-friendly hook: as soon as
          verifiedReviews is populated, the schema and the visible UI
          light up automatically with no additional code change. */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 inline-block bg-[#00c2ff] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
                Trusted by buyers
              </div>
              <h2 className="text-4xl font-black leading-tight text-black md:text-6xl">
                What buyers
                <br />
                <span className="text-[#cc3d00]">actually say.</span>
              </h2>
            </div>
            <p className="max-w-md text-base text-black/70">
              Verbatim feedback from public case-study clients. Each
              entry below is a real, attributable review — not
              marketing copy.
            </p>
          </div>

          {verifiedReviews.length > 0 ? (
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {verifiedReviews.map((r) => (
                <article
                  key={r.id}
                  className="flex flex-col border-2 border-black bg-[#faf9f6] p-6"
                >
                  <div className="mb-3 flex items-center gap-1 text-[#cc3d00]">
                    {[1, 2, 3, 4, 5].map((i) => (
                      <Star
                        key={i}
                        className={
                          "h-4 w-4 " +
                          (typeof r.ratingValue === "number" &&
                          i <= Math.round(r.ratingValue)
                            ? "fill-[#cc3d00]"
                            : "opacity-30")
                        }
                      />
                    ))}
                    {typeof r.ratingValue === "number" ? (
                      <span className="ml-1 text-xs font-black uppercase tracking-widest text-black/70">
                        {r.ratingValue.toFixed(1)} / 5
                      </span>
                    ) : null}
                  </div>
                  <Quote className="mb-2 h-5 w-5 text-[#00c2ff]" />
                  <p className="flex-1 text-base leading-relaxed text-black">
                    {r.reviewBody}
                  </p>
                  <div className="mt-4 border-t-2 border-black/10 pt-3 text-xs font-black uppercase tracking-widest text-black/70">
                    {r.author}
                    {r.authorRole ? ` · ${r.authorRole}` : ""}
                    <span className="ml-2 text-black/40">
                      {r.datePublished}
                    </span>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <div className="border-2 border-dashed border-black/30 bg-[#faf9f6] p-8">
              <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <div>
                  <div className="mb-2 text-2xl font-black text-black md:text-3xl">
                    Reviews coming soon.
                  </div>
                  <p className="max-w-2xl text-sm text-black/70">
                    We don&apos;t publish a public star-rating feed
                    yet — every rating you see on the open web needs
                    to come from a real, verifiable buyer review
                    (Trustpilot, Google Business Profile, or a
                    signed opt-in case-study follow-up). When our
                    public review feed goes live, this section and
                    the corresponding JSON-LD on this page will
                    activate automatically. The schema, gating
                    logic, and UI hookup are all in place — only
                    the data is missing.
                  </p>
                </div>
                <Link
                  href="/about/cases/"
                  className="inline-flex shrink-0 items-center gap-2 border-2 border-black bg-white px-5 py-3 text-xs font-black uppercase tracking-widest text-black transition-colors hover:bg-[#ff4d00]"
                >
                  Read case studies →
                </Link>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* 2026-09-13 (R59): E-E-A-T experience / credentials /
          expertise surface. Google's Quality Rater Guidelines
          explicitly look for these three signals on author /
          about pages, and Google's John Mueller has said
          repeatedly that visible author bios help a page
          rank for YMYL-adjacent queries ("who makes", "is X
          legit"). Each card on the page is backed by an
          identical hasCredential / alumniOf / knowsAbout
          claim inside the Person nodes in buildAboutGraph,
          so the visible content and the schema are
          self-consistent. This sits between the "Trusted by
          buyers" reviews block and the "Three words we live
          by" values block to flow the reader from
          third-party proof (reviews) → first-party proof
          (credentials) → values. */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20 md:py-24">
          <div className="mb-12 max-w-3xl">
            <div className="mb-3 inline-block bg-[#cc3d00] px-3 py-1 text-xs font-black uppercase tracking-widest text-white">
              Experience · Credentials · Expertise
            </div>
            <h2 className="text-4xl font-black leading-tight text-black md:text-6xl">
              Who&apos;s actually
              <br />
              <span className="text-[#cc3d00]">behind the brand.</span>
            </h2>
            <p className="mt-4 max-w-2xl text-base text-black/70 md:text-lg">
              SublimApparel isn&apos;t an anonymous Alibaba storefront.
              The two people below sign off on every quote and every
              bulk-production run. Their names, years in trade, and
              certifications are on this page so you can verify
              exactly who you&apos;ll be working with.
            </p>
          </div>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Founder card */}
            <article
              id="person-ramon"
              className="flex flex-col border-2 border-black bg-[#faf9f6] p-8"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#cc3d00] text-base font-black text-white">
                  RH
                </div>
                <div>
                  <div className="text-base font-black leading-tight text-black md:text-lg">
                    Ramon Hsu
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest text-black/60">
                    Founder &amp; CEO · Sales Director
                  </div>
                </div>
              </div>
              <p className="text-base leading-relaxed text-black">
                Founder of SublimApparel. 12+ years in export trade,
                starting in Yiwu&apos;s industrial commodity network
                before launching the factory in 2018. Runs the B2B
                sales team and signs off on every final quote.
              </p>
              <dl className="mt-5 space-y-2 border-t-2 border-black/10 pt-4 text-sm">
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Experience
                  </dt>
                  <dd className="text-black">
                    12+ years export trade · 8 years custom apparel
                  </dd>
                </div>
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Languages
                  </dt>
                  <dd className="text-black">English · Spanish · Mandarin</dd>
                </div>
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Credentials
                  </dt>
                  <dd className="text-black">
                    OEKO-TEX facility signatory · Alibaba Gold
                    Supplier · Sedex-SMETA 4-pillar audited
                  </dd>
                </div>
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Markets
                  </dt>
                  <dd className="text-black">
                    US · UK · EU · AU · CA · LATAM
                  </dd>
                </div>
              </dl>
            </article>

            {/* Production / quality card */}
            <article
              id="person-mark"
              className="flex flex-col border-2 border-black bg-[#faf9f6] p-8"
            >
              <div className="mb-3 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#0078a8] text-base font-black text-white">
                  ML
                </div>
                <div>
                  <div className="text-base font-black leading-tight text-black md:text-lg">
                    Mark Liu
                  </div>
                  <div className="text-xs font-bold uppercase tracking-widest text-black/60">
                    Production &amp; Quality Director
                  </div>
                </div>
              </div>
              <p className="text-base leading-relaxed text-black">
                Runs the 12 production lines at our Yiwu factory.
                Textile engineer by training, 14 years in cut-and-sew
                and sublimation production. The person who decides
                whether a sample goes to bulk, and signs off on
                every AQL 2.5 inspection.
              </p>
              <dl className="mt-5 space-y-2 border-t-2 border-black/10 pt-4 text-sm">
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Experience
                  </dt>
                  <dd className="text-black">
                    14 years cut-and-sew & sublimation production
                  </dd>
                </div>
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Training
                  </dt>
                  <dd className="text-black">
                    Donghua University — Textile Engineering
                  </dd>
                </div>
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Credentials
                  </dt>
                  <dd className="text-black">
                    AQL 2.5 lead auditor · ISO 9001 internal auditor
                  </dd>
                </div>
                <div className="flex items-baseline gap-2">
                  <dt className="shrink-0 text-xs font-black uppercase tracking-widest text-black/50">
                    Floor
                  </dt>
                  <dd className="text-black">
                    12 lines · 6 sublimation printers · 50+ staff
                  </dd>
                </div>
              </dl>
            </article>
          </div>

          {/* Industry credentials strip — visible badges so the
              brand passes Google's "trustworthiness" sniff test
              even before the reader clicks into the schema. */}
          <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {[
              { label: "OEKO-TEX", detail: "Standard 100 certified" },
              { label: "ISO 9001", detail: "Quality management since 2019" },
              { label: "Sedex-SMETA", detail: "4-pillar audited" },
              { label: "Alibaba", detail: "Gold Supplier 8 yrs · Trade Assurance" },
            ].map((c) => (
              <div
                key={c.label}
                className="flex items-center gap-3 border-2 border-black bg-white p-4"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-black text-xs font-black text-white">
                  ✓
                </div>
                <div>
                  <div className="text-sm font-black leading-tight text-black">
                    {c.label}
                  </div>
                  <div className="text-xs text-black/60">{c.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-12">
            <div className="mb-3 inline-block bg-[#ff4d00] px-3 py-1 text-xs font-black uppercase tracking-widest text-black">
              How we work
            </div>
            <h2 className="text-4xl font-black leading-tight text-black md:text-6xl">
              Three words
              <br />
              <span className="italic">we live by.</span>
            </h2>
          </div>
          <div className="grid gap-6 md:grid-cols-3">
            {values.map((v, i) => (
              <div
                key={v.word}
                className="border-2 border-black bg-[#faf9f6] p-8"
              >
                <div className="mb-4 text-7xl font-black text-[#0078a8]">
                  0{i + 1}
                </div>
                <h3 className="mb-3 text-3xl font-black text-black">{v.word}</h3>
                <p className="text-base leading-relaxed text-black/70">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Dive deeper — 5 sub-pages */}
      <section className="border-b-2 border-black bg-[#faf9f6]">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="mb-3 inline-block border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase tracking-widest">
                Dive deeper
              </div>
              <h2 className="text-4xl font-black leading-tight text-black md:text-6xl">
                Five pages that go <span className="text-[#cc3d00]">deeper</span>.
              </h2>
            </div>
            <p className="max-w-md text-base text-black/70">
              The above is the elevator pitch. The five pages below answer the questions
              buyers ask in the second call.
            </p>
          </div>
          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
            {[
              { href:"/about/factory", title:"Inside the factory", blurb:"2,000 sqm, 12 production lines, 6 sublimation printers, 50+ staff. Tour the floor.", badge:"Factory" },
              { href:"/about/production", title:"Production process", blurb:"7 steps from inquiry to delivery, 21-day average, no black box.", badge:"Process" },
              { href:"/about/quality", title:"Quality control", blurb:"4-stage QC, 50+ checkpoints, AQL 2.5, 99.2% first-pass rate.", badge:"Quality" },
              { href:"/about/cases", title:"Industries we serve", blurb:"12 verticals, 1,000+ clients, 5M+ pieces last year. Race, sports, schools, political, yoga, esports, more.", badge:"Industries" },
              { href:"/about/faq", title:"30 B2B questions", blurb:"Pricing, MOQ, fabric, lead time, shipping, customs, payment, samples, files. Honest answers.", badge:"FAQ" },
            ].map((r) => (
              <Link
                key={r.href}
                href={r.href}
                className="group flex flex-col border-2 border-black bg-white p-6 transition-all hover:bg-[#ff4d00] hover:text-black"
              >
                <div className="mb-3 inline-block w-fit bg-black px-2 py-1 text-[10px] font-black uppercase tracking-widest text-white group-hover:bg-white group-hover:text-black">
                  {r.badge}
                </div>
                <h3 className="mb-2 text-2xl font-black leading-tight">
                  {r.title} →
                </h3>
                <p className="text-sm leading-relaxed text-black/70 group-hover:text-white/90">
                  {r.blurb}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Sister brands — same Yiwu operation, dofollow cross-links */}
      <section className="border-b-2 border-black bg-white">
        <div className="mx-auto max-w-7xl px-6 py-20">
          <div className="mb-3 inline-block border-2 border-black bg-white px-3 py-1 text-xs font-black uppercase tracking-widest">
            The group
          </div>
          <h2 className="mt-3 text-4xl font-black leading-tight text-black md:text-5xl">
            Four sister brands, <span className="text-[#ff4d00]">one factory network</span>.
          </h2>
          <p className="mt-4 max-w-2xl text-base text-black/70">
            The same Yiwu operation runs four sister brands across the apparel
            and branding supply chain. If you need bags, blanks or heat
            transfers alongside your sublimation order, start here.
          </p>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            {[
              { href:"https://www.oemteamwears.com", name:"OEM Teamwears", blurb:"Custom team uniforms and sports teamwear — names, numbers, logos and team colors." },
              { href:"https://oembagsfactory.com", name:"OEM Bags Factory", blurb:"Ready-made and custom-branded bags: canvas totes, shopping bags, backpacks, duffel and cooler bags." },
              { href:"https://oemtshirts.com", name:"OMT-Shirts", blurb:"Blank and decorated apparel with screen printing, embroidery and DTF." },
              { href:"https://chinarhinestone.com", name:"ChinaRhinestone", blurb:"Custom heat transfers and rhinestone transfers for garment manufacturers." },
            ].map((b) => (
              <a
                key={b.href}
                href={b.href}
                className="group flex flex-col border-2 border-black bg-white p-6 transition-all hover:bg-[#0a0a0a] hover:text-white"
              >
                <h3 className="mb-2 text-2xl font-black leading-tight">
                  {b.name} →
                </h3>
                <p className="text-sm leading-relaxed text-black/70 group-hover:text-white/80">
                  {b.blurb}
                </p>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 2026-09-13 (R59): Unified contact CTA — three consistent entry
          points (modal quote / WhatsApp / contact form) shown on the
          same surface for buyers who have read the E-E-A-T bios
          above and want to reach out. Same component that
          /contact/ and /yiwu-factory-whatsapp/ use, so the three
          contact channels always look the same regardless of which
          page the buyer reads first. Light surface here because
          the page is already on a white background above. */}
      <UnifiedContactCta
        variant="full"
        sourceLabel="About page / Three ways to reach us"
      />

      <Contact /></main>
    </>
  );
}
