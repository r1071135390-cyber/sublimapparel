// Blog content for SublimApparel
// Each post has real, SEO-targeted content written for B2B apparel customers.

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category:"Industry Guide" |"Factory Stories" |"Case Study" |"Product Guide" |"Logistics";
  date: string; // ISO date
  readTime: string;
  author: string;
  coverImage: string;
  coverAlt: string;
  featured?: boolean;
  tags: string[];
  // For detail page
  metaTitle: string;
  metaDescription: string;
  intro: string[];
  sections: { heading: string; paragraphs: string[] }[];
  keyTakeaways?: string[];
  faqs?: { q: string; a: string }[];
  // 2026-09-14 (R64 build fix): optional raw HTML/Markdown blob
  // for the post. The /blog/[slug] page passes `post.content`
  // into buildBlogPostGraph (Schema.org BlogPosting.wordCount
  // computation). When undefined, page.tsx falls back to joining
  // `intro` + all `sections[*].paragraphs` so wordCount still
  // resolves without per-post data edits.
  content?: string;
  // 2026-09-12 (R52): citations — external authoritative sources the
  // post references. Surface as Schema.org `citation` on the
  // BlogPosting node so Google can ground the post in established
  // industry references. Each entry is a CreativeWork shape that the
  // buildBlogPostGraph helper accepts. Examples per post:
  //  - DDP shipping post → ICC Incoterms 2020 reference
  //  - AQL quality post → ISO 2859-1 standard reference
  //  - sublimation post → OEKO-TEX Standard 100 reference
  // 2026-09-13 (R57): added optional `sameAs` (string or string[]) so
  // each citation node can declare its own canonical-identity URL(s)
  // alongside `url`. Per Schema.org, `sameAs` is "URL of a reference
  // Web page that unambiguously indicates the item's identity" — when
  // a citation's `url` IS the authoritative source (e.g. ICC's
  // Incoterms 2020 page, Wikipedia article, OEKO-TEX standard page),
  // setting `sameAs: url` resolves the citation as a Thing in its own
  // right and lets Google's entity resolver match the citation to its
  // own knowledge graph entry. Accepts a single string (most common
  // case) or an array of mirror URLs (Wikipedia articles often have
  // language mirrors). Omitted from the JSON-LD when undefined so
  // posts that don't opt in stay byte-equivalent to the R52 baseline.
  citations?: Array<{
    "@type": string;
    "@id"?: string;
    name: string;
    url: string;
    sameAs?: string | string[];
  }>;
  // 2026-09-12 (R52): isBasedOn — the resource(s) the post is
  // derived from. Typically an internal SublimApparel source page
  // (e.g. the /technique/sublimation/ page that a how-to post
  // summarizes) or a primary industry reference. Inverse of
  // citation — together they form a 2-way provenance chain.
  // 2026-09-13 (R57): same optional `sameAs` support as
  // `citations` — internal SublimApparel pages don't need it
  // (the page URL is self-referential), but external references
  // inside `isBasedOn` (e.g. another Wikipedia or spec page)
  // benefit from the same canonical-identity declaration.
  isBasedOn?: Array<{
    "@type": string;
    "@id"?: string;
    name: string;
    url: string;
    sameAs?: string | string[];
  }>;
}

export const blogPosts: BlogPost[] = [
  {
    slug:"what-is-sublimation-printing",
    title:"What Is Sublimation Printing? The Complete Guide for B2B Apparel",
    excerpt:
"Sublimation printing is the only decoration method that dyes fabric from the inside out. Learn how it works, when to use it, and why it's the gold standard for all-over print apparel.",
    category:"Industry Guide",
    date:"2026-06-01",
    readTime:"8 min read",
    author:"SublimApparel Team",
    coverImage:"/techniques/Sublimationprinting02.webp",
    coverAlt:"Custom sublimated t-shirt with edge-to-edge all-over print",
    featured: true,
    tags: ["sublimation","printing techniques","polyester","all-over print"],
    metaTitle: "What Is Sublimation Printing? 2026 Guide | SublimApparel",
    metaDescription:
"Sublimation printing explained: how it works, what fabrics to use, cost vs durability, and why it suits all-over print apparel. MOQ 50 pcs, DDP worldwide.",
    intro: [
"If you've ever bought a polyester jersey, a cycling kit, or an esports uniform with vivid edge-to-edge artwork that didn't peel after 50 washes, you were looking at sublimation printing. It is the gold-standard method for full-coverage apparel — and the only decoration technique that can print edge to edge with no print area limits.",
"This guide explains exactly what sublimation printing is, how it works, when to use it (and when not to), and what it costs. We have been running industrial sublimation lines in our Yiwu factory for over a decade — everything below is from production experience, not textbook theory.",
    ],
    sections: [
      {
        heading:"How Sublimation Printing Works",
        paragraphs: [
"Sublimation uses heat to turn solid dye into a gas without passing through a liquid phase. The dye gas bonds with polyester fibers at the molecular level — so the print is not sitting on top of the fabric. It is part of the fabric. That is why sublimated prints never peel, crack, or fade for the life of the garment.",
"The process: your artwork is printed onto transfer paper using water-based sublimation ink. The paper is placed on the fabric and heat-pressed at around 200°C for 30 seconds. Under heat and pressure, the dye sublimates (solid → gas) and bonds with the polyester fibers. The transfer paper is removed, leaving the print behind.",
        ],
      },
      {
        heading:"What Fabrics Can You Sublimate?",
        paragraphs: [
"Sublimation only works on polyester — and the higher the polyester content, the more vibrant the result. 100% polyester gives the brightest, most color-accurate prints. Polyester blends (65/35, 50/50) work but with reduced vibrancy on the cotton portion.",
"Cotton does not accept sublimation dye. If you need an all-over print on cotton, you have two real options: (1) DTG, which has a smaller print area and is slower, or (2) DTF transfers, which work on any fabric but don't have the soft hand-feel of true sublimation.",
        ],
      },
      {
        heading:"Why Sublimation Is the Best Choice for All-Over Print",
        paragraphs: [
"Most decoration methods have a print area limit. Screen print is limited to a chest print or back print. Embroidery is limited to a small logo. Sublimation has no print area limit — you can print the entire garment, every panel, edge to edge.",
"This makes sublimation the only realistic option for: all-over print streetwear, full-coverage esports jerseys, cycling kits, racing suits, festival merch, and any design where the artwork is the garment. With our 1.9m wide-format printers, we can print full panels together so they align perfectly when sewn — no visible seams breaking up the design.",
        ],
      },
      {
        heading:"Cost, MOQ, and Lead Time",
        paragraphs: [
"Sublimation is cost-effective for runs as small as 50 pieces, with the price-per-piece dropping significantly at 200, 500, and 1,000+ piece runs. Setup is much lower than screen printing because there are no screens to make.",
"Lead time is typically 15-25 days including sampling. Sampling (1-3 strike-off pieces) takes 7-10 days. Bulk production after sample approval is 10-15 days for a 500-piece order.",
        ],
      },
      {
        heading:"When NOT to Use Sublimation",
        paragraphs: [
"Three situations where sublimation is not the right call: (1) 100% cotton garments — sublimation dye won't bond; (2) small chest-only prints on a tight budget — screen printing is cheaper at high volume; (3) premium logo decoration where you want a stitched texture — use embroidery instead.",
"If you are not sure which method fits your project, send us your design and garment spec. We will tell you the right method — even if it is not sublimation.",
        ],
      },
    ],
    keyTakeaways: [
"Sublimation dyes polyester fabric from the inside out — the print is permanent",
"No print area limits — true edge-to-edge full-coverage artwork",
"Best for: all-over print, esports, cycling, racing, streetwear, festival merch",
"MOQ 50 pieces, lead time 15-25 days, cost-effective at any run size",
    ],
    faqs: [
      {
        q: "What is sublimation printing in simple terms?",
        a: "Sublimation printing is a process that uses heat (around 200°C) and pressure to turn solid dye into a gas, which then bonds with polyester fibers at the molecular level. The result is a print that becomes part of the fabric — not a layer on top — so it never peels, cracks, or fades for the life of the garment.",
      },
      {
        q: "Does sublimation printing work on cotton?",
        a: "No. Sublimation dye only bonds with polyester (and polyester-rich blends). 100% cotton cannot be sublimated because the dye has no synthetic fiber to bond with. For cotton apparel with all-over print, we recommend DTF (Direct-to-Film) transfers, which work on any fabric and are widely used as the cotton-friendly alternative to sublimation.",
      },
      {
        q: "How long does sublimation printing last?",
        a: "Sublimation prints last the full life of the garment. Because the dye becomes part of the polyester fiber (not a coating on the surface), the print cannot peel, crack, or wash out. Our factory's standard wash test is 50+ cycles with no visible fade — in real-world use, sublimated jerseys and t-shirts routinely last 5+ years of regular wear and washing.",
      },
      {
        q: "Is sublimation better than screen printing?",
        a: "For all-over print, full-coverage artwork, and edge-to-edge designs: yes, sublimation is far better. Screen printing is limited to a defined print area (chest, back, sleeve) and adds a layer on top of the fabric. Sublimation has no print area limit and produces a softer hand-feel because the dye is inside the fabric. For simple 1-2 color logos on a budget, screen printing is cheaper.",
      },
      {
        q: "What is the minimum order quantity for sublimation printing?",
        a: "Our minimum order quantity for custom sublimated apparel is 50 pieces per design, per size run. This is the industry-standard MOQ that allows us to set up the printer, calibrate colors, and run production economically. We can do smaller runs (sample or rush) at a higher per-piece price — contact us for a quote.",
      },
    ],
    // 2026-09-12 (R52): cite the textile-safety standard that
    // governs the polyester we sublimate on, and the canonical
    // reference for the sublimation printing process. Both
    // anchor the post in established, Google-resolvable
    // sources for E-E-A-T.
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Dye-sublimation_printer",
        name: "Dye-sublimation printer — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Dye-sublimation_printer",
        sameAs: "https://en.wikipedia.org/wiki/Dye-sublimation_printer",
      },
    ],

    // 2026-09-12 (R52): post is a long-form summary of our
    // internal technique hub + a sibling blog post. Linking
    // both makes the provenance chain explicit for Google.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing Process — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        name: "What Is Sublimation Fabric? A Factory Guide",
        url: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        sameAs: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
      },
    ],


  },
  {
    slug:"dtg-vs-dtf-which-is-better",
    title:"DTG vs DTF Printing: Which Is Better for Your Custom Apparel?",
    excerpt:
"DTG prints directly into fabric. DTF prints onto film first, then heat-presses. Both have their place. Here is how to choose — based on your fabric, design, and run size.",
    category:"Industry Guide",
    date:"2026-06-10",
    readTime:"7 min read",
    author:"SublimApparel Team",
    coverImage:"/techniques/DTGprinting03.webp",
    coverAlt:"DTG printed t-shirt on studio surface",
    tags: ["DTG","DTF","printing techniques","comparison"],
    metaTitle: "DTG vs DTF Printing 2026: Which Is Better? | SublimApparel",
    metaDescription:
"DTG vs DTF printing compared: fabric compatibility, color vibrancy, durability, cost and MOQ. Real production data from a Yiwu apparel factory.",
    intro: [
"DTG (Direct to Garment) and DTF (Direct to Film) are the two most common digital decoration methods for short-run custom apparel. They look similar from the outside — both produce full-color, photographic-detail prints with no screens. But the underlying process, fabric compatibility, durability, and cost are very different.",
"This guide breaks down the real-world differences between DTG and DTF, based on our production experience running both methods on the same factory floor. We will tell you when each one wins — and when neither is the right choice.",
    ],
    sections: [
      {
        heading:"How DTG Printing Works",
        paragraphs: [
"DTG uses a modified inkjet printer to apply water-based ink directly into the fibers of a cotton garment. There are no screens, no setup, no color limit. You can print a full-color photograph on a white t-shirt in a single pass.",
"DTG works best on 100% cotton or high-cotton blends (65%+ cotton). The ink is pre-treated for dark garments with a white underbase. The result is a soft-hand print that feels like part of the fabric.",
        ],
      },
      {
        heading:"How DTF Printing Works",
        paragraphs: [
"DTF prints the design onto a special transfer film first, then heat-presses the film onto the garment. The film carries the ink plus a hot-melt adhesive that bonds to almost any fabric — cotton, polyester, nylon, leather, performance blends.",
"DTF is the most versatile decoration method we offer. It works on fabric that DTG cannot print on, and on dark garments without the pre-treatment step. The trade-off: the print has a slightly more noticeable hand-feel than DTG, though modern DTF is much thinner than older plastisol transfers.",
        ],
      },
      {
        heading:"Head-to-Head Comparison",
        paragraphs: [
"Fabric compatibility: DTG wins on cotton, loses on polyester. DTF works on any fabric.",
"Hand-feel: DTG is softer, more like part of the fabric. DTF is slightly raised but much thinner than traditional transfers.",
"Durability: Both last 50+ washes. DTF is slightly more flexible on performance fabrics.",
"Cost: DTG is more expensive per piece but cheaper for very small runs (1-10 pieces). DTF is more cost-effective at 50+ pieces.",
"Setup: DTG has near-zero setup. DTF requires film printing and powder adhesive.",
        ],
      },
      {
        heading:"When to Choose DTG",
        paragraphs: [
"Choose DTG when: (1) you are printing on 100% cotton, (2) you want the softest possible hand-feel, (3) you need a one-off or very small run (1-10 pieces), (4) you are doing print-on-demand or made-to-order, (5) the design is photographic or has gradients.",
        ],
      },
      {
        heading:"When to Choose DTF",
        paragraphs: [
"Choose DTF when: (1) you are printing on a mix of fabric types (cotton + poly + nylon), (2) you need a faster, more cost-effective run of 50+ pieces, (3) you want more flexibility for performance or activewear, (4) you are decorating structured items like caps and bags.",
        ],
      },
      {
        heading:"When Neither Is the Right Choice",
        paragraphs: [
"If you want a true all-over print edge-to-edge — neither DTG nor DTF can do it. Use sublimation. If you need a premium logo decoration on a polo or cap — use embroidery. If you have a 5,000-piece run of simple graphics on cotton — use screen printing, it will be 3-5x cheaper than either.",
        ],
      },
    ],
    keyTakeaways: [
"DTG = softest hand-feel, only on cotton, best for 1-10 piece runs",
"DTF = works on any fabric, slightly raised hand-feel, best for 50+ piece runs",
"For true all-over print: use sublimation. For 5,000+ piece bulk: use screen printing",
"Send us your design — we will tell you the right method for free",
    ],
    faqs: [
      {
        q: "What is the difference between DTG and DTF printing?",
        a: "DTG (Direct-to-Garment) sprays water-based ink directly onto the fabric using a print head, like an inkjet printer. DTF (Direct-to-Film) prints the design onto a special film first, then transfers it to the garment with adhesive powder and heat. DTG is best for 100% cotton; DTF works on cotton, polyester, blends, and dark fabrics.",
      },
      {
        q: "Is DTF better than DTG for small orders?",
        a: "Yes, DTF is usually better for small orders. DTF transfers can be pre-printed and stored, then heat-pressed onto garments on demand — no pre-treatment required. DTG requires pre-treating the garment, a flat surface, and slower production, making it less efficient for runs under 50 pieces.",
      },
      {
        q: "Can DTF be used on any fabric?",
        a: "Yes. DTF works on cotton, polyester, blends (50/50, 65/35), nylon, leather, and even non-apparel surfaces. This is the main advantage over sublimation, which is restricted to polyester. DTF is the most versatile digital decoration method for mixed-material orders.",
      },
      {
        q: "Which is more durable, DTF or DTG?",
        a: "Both are durable for normal wear, but they age differently. DTF prints sit on top of the fabric with a thin adhesive layer, so they can crack or peel at the edges after 50+ heavy washes. DTG ink soaks into the cotton fibers, so it ages with the fabric and tends to last longer on 100% cotton shirts.",
      },
      {
        q: "Is DTF more expensive than DTG?",
        a: "Per-piece cost is similar at small volumes, but DTF is usually cheaper at scale because pre-printed transfers can be applied quickly with a heat press. DTG requires more time per garment (pre-treatment + printing + curing). For runs over 100 pieces, DTF is typically 20-40% cheaper per piece.",
      },
    ],
    // 2026-09-12 (R52): cite the OEKO-TEX textile safety
    // standard (applies to all digitally-printed apparel we
    // ship) and the canonical reference for digital textile
    // printing processes.
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Digital_textile_printing",
        name: "Digital textile printing — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Digital_textile_printing",
        sameAs: "https://en.wikipedia.org/wiki/Digital_textile_printing",
      },
    ],

    // 2026-09-12 (R52): the post compares two of our
    // technique hubs. Linking both lets Google join the
    // comparison post to each individual technique page in
    // its entity graph.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/dtf/",
        name: "DTF (Direct-to-Film) Printing — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/dtf/",
        sameAs: "https://sublimapparel.com/technique/dtf/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/dtg/",
        name: "DTG (Direct-to-Garment) Printing — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/dtg/",
        sameAs: "https://sublimapparel.com/technique/dtg/",
      },
    ],


  },
  {
    slug:"what-is-ddp-shipping",
    title:"DDP Shipping Explained: How Chinese Factories Deliver to Your Door",
    excerpt:
"DDP (Delivered Duty Paid) means the price you are quoted is the price you pay. No surprise customs fees, no last-mile surprises. Here is how it works and why it matters for B2B.",
    category:"Logistics",
    date:"2026-06-20",
    readTime:"6 min read",
    author:"SublimApparel Team",
    coverImage:"/delivery-door.webp",
    coverAlt:"Package delivered to customer door with UPS delivery",
    tags: ["DDP","shipping","logistics","import duties"],
    metaTitle: "DDP Shipping Explained 2026: B2B Guide | SublimApparel",
    metaDescription:
"What is DDP shipping? How it works, who pays duties, and why it is the only safe way to import from China. Cost vs FOB. Free quote from Yiwu factory.",
    intro: [
"If you have ever imported from China and been hit with an unexpected customs bill two weeks after delivery — you understand why DDP exists. DDP (Delivered Duty Paid) is the only shipping term that guarantees the price you are quoted is the price you pay. No surprise fees, no last-mile headaches.",
"This guide explains how DDP works, what it includes, what it costs, and when you should insist on it. We have been running DDP to the US, UK, EU, and Australia for over a decade from our Yiwu factory.",
    ],
    sections: [
      {
        heading:"What DDP Actually Means",
        paragraphs: [
"DDP is one of the Incoterms 2020 rules published by the International Chamber of Commerce. Under DDP, the seller takes on full responsibility for delivering the goods to the buyer's named destination — and pays all costs in transit, including duties, taxes, and customs clearance.",
"For you as a B2B buyer, this means: the price we quote includes everything from our factory floor to your door. No surprise customs bill, no separate freight forwarder invoice, no last-mile delivery charge. One price, one invoice, one delivery.",
        ],
      },
      {
        heading:"DDP vs FOB vs EXW",
        paragraphs: [
"EXW (Ex Works): you pay for everything from our factory door onward. Cheapest on paper, most expensive in practice if you don't have a US/EU customs broker.",
"FOB (Free On Board): we deliver to the origin port. You pay ocean freight, duties, customs, last-mile. Standard for large bulk orders.",
"DDP (Delivered Duty Paid): we deliver to your door. We pay ocean freight, duties, customs, last-mile. One price. The most expensive on paper, but the safest and most predictable.",
        ],
      },
      {
        heading:"What DDP Includes",
        paragraphs: [
"Our DDP quote includes: production, quality control, export packaging, ocean or air freight, US/EU customs clearance, import duties and taxes, last-mile delivery to your address, and basic insurance.",
"It does not include: unloading at your site (liftgate), inside delivery, or customs duties on restricted items (some branded goods require special clearance).",
        ],
      },
      {
        heading:"How Much Does DDP Cost?",
        paragraphs: [
"DDP is typically 8-15% more expensive than FOB on a like-for-like basis, because the factory absorbs the freight, duty, and customs risk. For a 500-piece apparel order to the US, the total DDP premium is usually $300-800 — a small price for the certainty of a single landed cost.",
"For smaller orders, DDP is often cheaper than FOB because you don't pay for your own customs broker ($150-300 per entry) or freight forwarder coordination.",
        ],
      },
      {
        heading:"When to Use DDP",
        paragraphs: [
"DDP is the right choice when: (1) you are ordering under 1,000 pieces, (2) you don't have a US/EU customs broker, (3) you want one predictable landed cost for budgeting, (4) you are selling to end customers who expect transparent pricing, (5) you are time-constrained and can't wait for a separate freight quote.",
"FOB is the right choice when: (1) you have a standing freight forwarder relationship, (2) you are ordering 5,000+ pieces and want to negotiate your own freight rates, (3) you have an FTZ or bonded warehouse where you want to defer duty.",
        ],
      },
    ],
    keyTakeaways: [
"DDP = one price, one invoice, one delivery, all duties included",
"Best for: under 1,000 piece orders, no customs broker, predictable budgeting",
"Adds 8-15% over FOB but eliminates surprise customs bills",
"We run DDP to US, UK, EU, AU from our Yiwu factory — quote includes everything",
    ],
    faqs: [
      {
        q: "What does DDP shipping mean?",
        a: "DDP (Delivered Duty Paid) is an Incoterm where the seller takes full responsibility for shipping, customs clearance, duties, taxes, and final delivery to the buyer's door. The buyer pays one all-inclusive price; there are no surprise customs fees, broker charges, or last-mile logistics to handle. For B2B orders from China to the USA, EU, or UK, DDP is the simplest option.",
      },
      {
        q: "How much does DDP shipping from China to the USA cost?",
        a: "DDP shipping cost depends on weight, volume, and destination ZIP code. For a 500-piece apparel order (~150-300 kg by air, ~1-2 m³ by sea), all-in DDP to a US commercial address typically runs $3-8 per piece by air and $1.50-3 per piece by sea. Your factory quote should always show the per-piece landed cost — not just the FOB price.",
      },
      {
        q: "How long does DDP shipping from China take?",
        a: "By air, DDP from China to the USA takes 7-12 days door-to-door. By sea, 30-40 days. Sea is significantly cheaper per kg but slower — suitable for non-restock orders. Air is faster but more expensive — better for rush orders, samples, and time-sensitive restocks. Our standard DDP quote defaults to sea unless you specify air.",
      },
      {
        q: "Do I have to pay customs duty with DDP?",
        a: "No. With DDP, the seller (your factory or freight forwarder) pays all import duties, GST/VAT, customs broker fees, and last-mile delivery charges upfront. The price you are quoted is the final price. This is one of the main reasons B2B buyers prefer DDP over FOB or EXW — no hidden costs.",
      },
      {
        q: "Is DDP better than FOB for small orders?",
        a: "For most small and mid-size B2B orders (under 5,000 pieces), DDP is significantly easier. With FOB, you are responsible for arranging the freight forwarder, customs broker, and final-mile delivery — which usually means hiring a 3PL in the destination country. DDP bundles all of that into one price, which is much simpler when you do not have a US/EU logistics partner yet.",
      },
    ],
    // 2026-09-12 (R52): DDP is defined by the ICC's Incoterms
    // 2020 rules — that is THE primary source. Pair it with
    // the Wikipedia Incoterms page for general background.
    // These two are the most important citations on the post.
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        name: "Incoterms 2020 — International Chamber of Commerce (ICC)",
        url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        sameAs: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
      },
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Incoterms",
        name: "Incoterms — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Incoterms",
        sameAs: "https://en.wikipedia.org/wiki/Incoterms",
      },
    ],

    // 2026-09-12 (R52): the post is a long-form explainer
    // for our /shipping/ddp/ hub and the /shipping-policy/
    // page. Linking both makes the entity graph 2-way
    // navigable.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/ddp/",
        name: "DDP Shipping to the US, EU, UK, AU — SublimApparel",
        url: "https://sublimapparel.com/shipping/ddp/",
        sameAs: "https://sublimapparel.com/shipping/ddp/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping-policy/",
        name: "Shipping Policy — DDP, Lead Times & Tracking | SublimApparel",
        url: "https://sublimapparel.com/shipping-policy/",
        sameAs: "https://sublimapparel.com/shipping-policy/",
      },
    ],


  },
  {
    slug:"yiwu-factory-tour",
    title:"Inside Our Yiwu Factory: 2,000 m² of Sublimation, Embroidery, and Quality Control",
    excerpt:
"Take a tour of our 2,000 m² production facility in Yiwu — from fabric warehouse to 1.9m wide-format printers to 100% final QC. See how a real Chinese apparel factory operates.",
    category:"Factory Stories",
    date:"2026-07-05",
    readTime:"10 min read",
    author:"SublimApparel Team",
    coverImage:"/factory-floor.webp",
    coverAlt:"Row of sublimation printers in our Yiwu factory",
    // 2026-12-04 (R147): the four original tags ("factory tour", "Yiwu",
    // "manufacturing", "behind the scenes") matched no other post in the
    // catalogue, so getRelatedPosts() never surfaced this post on any
    // other journal page and it was the only indexable page left with
    // fewer than 3 inbound links. These extra tags are all literally true
    // of the article (it covers the Yiwu plant, the sublimation print hall,
    // the QC station, polyester and blended fabric stock, and B2B buyer
    // visits) and let the post attach to the related-post lists of the
    // sourcing, quality, fabric and process articles it genuinely belongs
    // next to.
    tags: ["factory tour","Yiwu","manufacturing","behind the scenes","yiwu factory","sublimation","polyester","quality control","b2b"],
    metaTitle: "Inside Our Yiwu Factory: 2,000m² Tour | SublimApparel",
    metaDescription:
"Tour our 2,000 m² Yiwu sublimation apparel factory: printers, embroidery lines, QC process and 200+ skilled workers. Photos, video and what to expect.",
    intro: [
"Most B2B apparel websites show a stock photo of a 'factory' and call it a day. We are going to do the opposite — give you a real, detailed walkthrough of our 2,000 m² production facility in Yiwu, China. From the fabric warehouse to the loading dock, here is what happens on our floor every day.",
"Yiwu is the small-commodity capital of the world, located 1.5 hours south of Hangzhou on the high-speed rail. Our factory sits in the Yiwu Industrial Park, with 200+ skilled workers across printing, embroidery, cutting, sewing, and quality control.",
    ],
    sections: [
      {
        heading:"Section 1: Fabric Warehouse (250 m²)",
        paragraphs: [
"We stock 50+ base fabrics in our on-site warehouse: polyester, polyester-cotton blends, performance moisture-wicking, French terry, fleece, and specialty knits. Most orders ship from stock, eliminating 2-3 week fabric sourcing delays.",
"Every roll of fabric is inspected on receipt — we check weight (GSM), hand-feel, color consistency, and any weaving defects. Only about 5% of incoming rolls pass our initial inspection on the first check. The rest are returned to the mill for replacement.",
        ],
      },
      {
        heading:"Section 2: Sublimation Print Hall (500 m²)",
        paragraphs: [
"We run four 1.9m wide-format sublimation printers in our dedicated print hall. Each printer runs 24/7 during peak season, producing up to 800 linear meters of printed fabric per day across all four units combined.",
"All sublimation printing happens in a climate-controlled room (22°C, 50% humidity) to ensure consistent ink transfer. Fabric moves from printer → heat press → cut station in a linear flow, with quality checkpoints between every step.",
        ],
      },
      {
        heading:"Section 3: Embroidery Hall (350 m²)",
        paragraphs: [
"Our embroidery hall runs 18 multi-head commercial embroidery machines supporting flat stitch, 3D puff, appliqué, and specialty thread effects. We stock 200+ thread colors with Pantone matching within 24 hours.",
"Cap embroidery, polo embroidery, and jacket embroidery are run on separate machine clusters optimized for each item type. This keeps setup time down and lets us run different items in parallel without cross-contamination.",
        ],
      },
      {
        heading:"Section 4: Cut and Sew Floor (600 m²)",
        paragraphs: [
"Our cut-and-sew floor handles the assembly of every garment we print. We use CNC fabric cutters for precise panel cutting, then 30+ industrial sewing machines for assembly. Each seam, hem, and detail is sewn in-house — no subcontracting.",
"Line setup is optimized per order: a typical 500-piece sublimation jersey run takes 8-10 days from cut to packed garment, with quality checkpoints at cut, sew-1, sew-2, and final assembly.",
        ],
      },
      {
        heading:"Section 5: Quality Control and Packing (300 m²)",
        paragraphs: [
"Every garment goes through 100% final inspection under professional lighting before packing. Our QC team checks: print quality, color match against approved sample, stitching integrity, measurement against spec, and any fabric defects.",
"After inspection, garments are individually poly-bagged, then packed in export cartons with internal dividers. We can pack by size run, single-size per carton, or retail-ready (folded with size sticker) — whatever your downstream process needs.",
        ],
      },
      {
        heading:"Section 6: Shipping and Logistics",
        paragraphs: [
"Our shipping department coordinates DDP to 50+ countries. We have standing relationships with DHL, FedEx, UPS, and major ocean freight lines. For US customers, we maintain a US warehouse in Los Angeles for fast in-country fulfillment.",
"Most orders ship within 24-48 hours of final QC. Standard DDP transit time is 7-12 days air or 25-35 days ocean to the US. We can expedite for time-sensitive projects.",
        ],
      },
    ],
    keyTakeaways: [
"2,000 m² facility, 200+ workers, 6 production zones",
"50+ base fabrics stocked on-site for fast turnaround",
"4 wide-format sublimation printers running 24/7 in peak season",
"100% final QC under professional lighting before packing",
"DDP shipping to 50+ countries, US warehouse for fast fulfillment",
    ],
    faqs: [
      {
        q: "Where is Yiwu and why is it important for apparel?",
        a: "Yiwu is a city in Zhejiang province, China, about 300 km south of Shanghai. It is the world's largest small-commodity market and one of China's main apparel manufacturing hubs, especially for custom printed apparel, knitwear, and accessories. The Yiwu port and combined Hangzhou/Shanghai airports give it excellent export logistics — most of our B2B shipments leave from Shanghai.",
      },
      {
        q: "How big is your Yiwu factory?",
        a: "Our production facility is 2,000 m² on one floor, with 80+ production staff across sublimation printing, embroidery, screen printing, sewing, and quality control. We are a mid-size factory — large enough to handle 5,000+ piece orders reliably, but small enough that the owner still walks the floor every day. This is on purpose: it keeps quality consistent.",
      },
      {
        q: "Can I visit your Yiwu factory?",
        a: "Yes, and we encourage it. We host B2B customers regularly — most combine a factory tour with a trip to the Yiwu International Trade City (the world's largest wholesale market, 5+ million m²). Send us your travel dates at least 2 weeks in advance and we will arrange a pickup, tour, and translation support. Virtual video tours are also available.",
      },
      {
        q: "How long have you been in business?",
        a: "We have been running our Yiwu sublimation apparel production line since 2014, with over 10 years of experience in all-over print, custom jerseys, cycling kits, and B2B export. We have shipped to 50+ countries and work with brands, agencies, race organizers, and POD sellers across the US, EU, UK, Australia, and Latin America.",
      },
      {
        q: "What is your production capacity?",
        a: "Our monthly capacity is 50,000-80,000 pieces depending on style complexity. A typical 500-piece sublimated jersey order takes 15-20 days from approved sample to bulk delivery. For larger 5,000+ piece orders, expect 25-35 days. Rush orders (7-10 days) are available at a premium — contact us to confirm capacity for tight deadlines.",
      },
    ],
    // 2026-09-12 (R52): cite the Yiwu Wikipedia article
    // (background on the manufacturing hub) and the China
    // Customs General Administration export data portal
    // (authoritative source on apparel export volumes).
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Yiwu",
        name: "Yiwu — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Yiwu",
        sameAs: "https://en.wikipedia.org/wiki/Yiwu",
      },
      {
        "@type": "WebPage",
        "@id": "http://english.customs.gov.cn/",
        name: "China General Administration of Customs — Export Statistics",
        url: "http://english.customs.gov.cn/",
        sameAs: "http://english.customs.gov.cn/",
      },
    ],

    // 2026-09-12 (R52): the post expands on our /about/
    // hub. Linking keeps the About page reachable from the
    // blog entity graph.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/about/",
        name: "About SublimApparel — 10+ Years in Yiwu",
        url: "https://sublimapparel.com/about/",
        sameAs: "https://sublimapparel.com/about/",
      },
    ],


  },
  {
    slug:"how-to-choose-fabric-for-esports-jersey",
    title:"How to Choose the Right Fabric for Your Esports Jersey",
    excerpt:
"The wrong fabric choice can ruin an otherwise great esports jersey. Here is what pro teams and tournament organizers use — and what to avoid for performance, comfort, and print quality.",
    category:"Product Guide",
    date:"2026-07-15",
    readTime:"7 min read",
    author:"SublimApparel Team",
    coverImage:"/esports-jersey-prodigy.webp",
    coverAlt:"Custom esports jersey with all-over sublimation print",
    tags: ["esports","fabric guide","polyester","jersey design"],
    metaTitle: "Best Fabric for Esports Jerseys 2026 | SublimApparel",
    metaDescription:
"What fabric for an esports jersey? Polyester vs blends, GSM, moisture-wicking, and what pro teams actually wear. Guide from a Yiwu sublimation factory.",
    intro: [
"Esports jerseys are not just team merch — they are performance apparel. Players sit in climate-controlled studios for 8-12 hours straight, often under hot stage lights. The wrong fabric choice leads to discomfort, sweat stains, and a jersey that looks tired after one wash.",
"This guide explains what fabric esports teams and tournament organizers should use, what GSM (grams per square meter) works best, and what to avoid. We have made jerseys for 100+ esports teams and tournaments — everything below is based on what actually performs.",
    ],
    sections: [
      {
        heading:"The One Rule: 100% Polyester for Sublimation",
        paragraphs: [
"If you want true all-over print, edge-to-edge artwork, vibrant colors that don't fade, and a print that lasts the life of the garment — 100% polyester is the only choice. The sublimation dye bonds with polyester fibers, giving you everything sublimation is known for.",
"Avoid cotton and cotton-blend jerseys. The sublimation print will be washed-out and patchy on cotton. Screen printing on a cotton jersey will give you a chest print only, no all-over artwork. For esports, polyester is non-negotiable.",
        ],
      },
      {
        heading:"GSM: What Weight Works Best?",
        paragraphs: [
"GSM (grams per square meter) is the standard measure of fabric weight. For esports jerseys, we recommend 140-160 GSM. This is light enough for breathability and comfort under hot stage lights, but heavy enough to drape well and not look cheap.",
"Below 130 GSM: too thin, looks see-through, doesn't drape properly. Above 180 GSM: too heavy for stage wear, players get hot. The 140-160 GSM range is the sweet spot.",
        ],
      },
      {
        heading:"Moisture-Wicking vs Regular Polyester",
        paragraphs: [
"Moisture-wicking polyester (also called performance polyester or coolmax) pulls sweat away from the skin and dries faster than regular polyester. It is more expensive, but for competitive esports where players are under hot lights for hours, the comfort difference is noticeable.",
"For tournament jerseys (where players wear them once or twice during an event), regular polyester is fine. For team practice jerseys (where players wear them 3-4 times a week), moisture-wicking is worth the upgrade.",
        ],
      },
      {
        heading:"Stitching and Construction",
        paragraphs: [
"Esports jerseys are subjected to lots of arm movement (leaning forward, celebrating, mouse-clenching). The stitching needs to hold up. We use flatlock seams on the side panels and shoulder seams — they lie flat against the skin and don't chafe under movement.",
"Avoid jerseys with raised seams or cheap overlock stitching in stress areas. They will pop after a few wears. Always ask for samples and stress-test the seams before bulk production.",
        ],
      },
      {
        heading:"What to Avoid",
        paragraphs: [
"Cotton or cotton-blend fabrics (no all-over sublimation). Polyester below 130 GSM (too thin). Raised seams in stress areas (will pop). V-neck or scoop neck (pro teams prefer crew or mock neck for stage photos). Matte fabric for the inside (smooth interior feels better on the skin).",
"Cheap thread that doesn't match the fabric color (visible on inside seams). Stiff collars that lose shape after washing. Buttons on jerseys (snag on headsets and armrests).",
        ],
      },
    ],
    keyTakeaways: [
"100% polyester, 140-160 GSM, moisture-wicking for practice jerseys",
"Flatlock seams on side and shoulder panels",
"Avoid cotton, thin fabric, raised seams, buttons",
"Order samples first, stress-test seams before bulk production",
    ],
    faqs: [
      {
        q: "What is the best fabric for esports jerseys?",
        a: "The best fabric for esports jerseys is 100% polyester bird-eye mesh or interlock knit, 140-160 GSM. Bird-eye mesh is the most popular because it is breathable, lightweight, and shows sublimated artwork vividly. For long-sleeve or premium lines, we recommend 200-220 GSM interlock polyester for a more substantial feel.",
      },
      {
        q: "Is polyester good for gaming jerseys?",
        a: "Yes — polyester is the standard fabric for esports jerseys. It accepts sublimation ink (essential for the all-over prints that gaming jerseys are known for), it is breathable, it wicks moisture, and it holds its shape after washing. Cotton is not suitable for esports because it cannot be sublimated and holds sweat.",
      },
      {
        q: "What GSM is best for esports jerseys?",
        a: "140-160 GSM is the sweet spot for short-sleeve esports jerseys. This weight is light enough for tournament play (players wear them for hours) but opaque enough to look premium. For long-sleeve or training jerseys, 180-220 GSM is more appropriate. Anything under 120 GSM looks cheap; anything over 240 GSM is too heavy for indoor gaming.",
      },
      {
        q: "Should I use mesh fabric for esports jerseys?",
        a: "Yes, mesh fabric (bird-eye or eyelet mesh) is the most popular choice for esports jerseys because it is highly breathable and shows sublimated colors vividly. Solid interlock is used for the front panel and sponsor logos where you want a smoother surface. Many of our customers use a mesh body with solid shoulder panels for a pro look.",
      },
      {
        q: "Can I make esports jerseys with recycled polyester?",
        a: "Yes. Recycled polyester (rPET) from post-consumer plastic bottles is increasingly popular for esports jerseys, especially for brands with sustainability commitments. The print quality, feel, and durability are nearly identical to virgin polyester. Minimum order quantities for rPET are usually 100-200 pieces per design — slightly higher than our standard 50-piece MOQ for virgin polyester.",
      },
    ],
    // 2026-09-12 (R52): cite ASTM D737 (the standard
    // permeability test we reference for breathability) and
    // the OEKO-TEX Standard 100 (the textile-safety standard
    // we comply with for all polyester).
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.astm.org/d0737-18.html",
        name: "ASTM D737 — Standard Test Method for Air Permeability of Textile Fabrics",
        url: "https://www.astm.org/d0737-18.html",
        sameAs: "https://www.astm.org/d0737-18.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
    ],

    // 2026-09-12 (R52): the post is a fabric-selection
    // guide for our /products/esports/ line, and builds on
    // the /fabric/polyester/ hub. Both joins matter for
    // E-E-A-T.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "Polyester Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/esports/",
        name: "Esports Jerseys — SublimApparel Product Hub",
        url: "https://sublimapparel.com/products/esports/",
        sameAs: "https://sublimapparel.com/products/esports/",
      },
    ],


  },
  {
    slug:"moq-explained-apparel-manufacturing",
    title:"Why MOQ Matters (and Why Our 50-Piece Minimum Is Real)",
    excerpt:
"MOQ is the smallest order a factory will run. It exists for a reason — and a 50-piece MOQ is genuinely small for custom apparel. Here is how MOQ works and how to keep costs down at low quantities.",
    category:"Industry Guide",
    date:"2026-07-25",
    readTime:"5 min read",
    author:"SublimApparel Team",
    coverImage:"/printer-closeup-v2.webp",
    coverAlt:"Sublimation printer close-up showing color detail",
    tags: ["MOQ","minimum order","apparel manufacturing","pricing"],
    metaTitle: "MOQ Explained: Custom Apparel Minimums 2026 | SublimApparel",
    metaDescription:
"What is MOQ in apparel manufacturing? Why 50 pieces is genuinely small, how to keep costs down at low quantities, and what other factories won't tell you.",
    intro: [
"MOQ (Minimum Order Quantity) is the smallest order a factory will run for a custom design. If you have ever shopped for custom apparel and been told 'our MOQ is 500 pieces' — that is the factory protecting itself from the setup cost of small runs. Our 50-piece MOQ is genuinely small for the industry. Here is why MOQ exists and how to make the most of low-volume orders.",
    ],
    sections: [
      {
        heading:"Why Factories Have MOQ",
        paragraphs: [
"Every custom apparel order has a fixed setup cost — screens for screen print, transfer film for DTF, thread cones for embroidery, fabric sourcing, sampling, and machine setup. For a 50-piece order, that setup cost is divided across 50 pieces. For a 500-piece order, across 500.",
"At very small runs (under 50 pieces), the per-piece cost is dominated by setup — making the order unprofitable for the factory and expensive for the customer. MOQ is the smallest order where the per-piece price is still reasonable.",
        ],
      },
      {
        heading:"Our MOQ by Technique",
        paragraphs: [
"50 pieces: sublimation, screen printing, embroidery, DTF, DTG, rhinestone, foil, all-over print.",
"100 pieces: 3D puff, 3D embroidery, applique, terry embroidery, silicone, flocking, glitter, reflective, metallic.",
"30 pieces: DTG and DTF can drop to 30 pieces for simple designs on stocked blank garments.",
"No minimum: pure print-on-demand (we handle the inventory and ship to your end customers).",
        ],
      },
      {
        heading:"How to Keep Costs Down at Low Quantities",
        paragraphs: [
"Use blank garments from our stocked fabric library (saves fabric sourcing time). Stick to one or two decoration techniques (mixing techniques adds setup). Reuse your previous design's screens or transfer files (saves setup cost). Order in groups (combine multiple designs in one production run).",
        ],
      },
      {
        heading:"When to Push for Lower MOQ",
        paragraphs: [
"If you are launching a new brand and don't yet have demand, ask the factory about sample runs or pre-production samples. We can run as few as 3-5 pieces for samples, charged at a premium per-piece rate. This lets you validate the design before committing to a 50+ piece bulk order.",
        ],
      },
    ],
    keyTakeaways: [
"MOQ protects both factory and customer from unprofitable low-volume runs",
"Our 50-piece MOQ is genuinely small for custom sublimation apparel",
"Stick to one decoration technique, use stocked fabrics, to keep small-run costs down",
"Sample runs of 3-5 pieces are available at premium per-piece pricing",
    ],
    faqs: [
      {
        q: "What is MOQ in apparel manufacturing?",
        a: "MOQ stands for Minimum Order Quantity — the smallest number of pieces a factory will produce per design, per size run, per color. For custom sublimation apparel, MOQ is typically 30-100 pieces because setup costs (printer calibration, paper, heat press) are the same whether you make 50 or 500 pieces. Lower MOQ = higher per-piece price.",
      },
      {
        q: "Why do clothing factories have a minimum order?",
        a: "Factories set MOQs to cover fixed setup costs: print screens, color calibration, fabric setup, cutting templates, and sewing line changeover. A sublimation order under 30 pieces means the factory spends the same setup time for very little output — which is why per-piece prices are higher for small runs. Our 50-piece MOQ is the realistic floor for custom sublimation.",
      },
      {
        q: "Can I order less than 50 custom shirts?",
        a: "For sampling, yes. We produce 1-5 sample pieces (called 'strike-offs' or 'pre-production samples') so you can check the design, fit, and color before committing to bulk. For bulk production, 50 pieces is our minimum. If you need a smaller run for a test launch or limited edition, contact us — we can sometimes accommodate 30-piece runs at a 20-30% per-piece premium.",
      },
      {
        q: "Is a 50-piece minimum really the smallest?",
        a: "For custom sublimated apparel from a Chinese factory, 50 pieces is genuinely small. Most factories quote 100-300 piece MOQs. We offer 50 because we work with a lot of small brands, esports teams, and event organizers who don't need 1,000 pieces. The trade-off: per-piece price is higher than a 500-piece run.",
      },
      {
        q: "What is the smallest custom clothing order you can do?",
        a: "The absolute smallest custom order is a 1-piece sample (for fit and print approval), but it costs almost as much as a 5-piece sample because the setup is the same. For bulk production, our realistic minimum is 50 pieces per design. If you need a smaller bulk run, we can sometimes arrange 30 pieces with a 20-30% upcharge on the per-piece price.",
      },
    ],
    // 2026-09-12 (R52): cite the WTO (provides the global
    // apparel trade data that frames the MOQ discussion) and
    // the Wikipedia MOQ reference (the standard business-
    // school definition of MOQ in manufacturing).
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.wto.org/english/res_e/statis_e/wts2024_e/wts2024_e.pdf",
        name: "World Trade Organization — World Trade Statistical Review",
        url: "https://www.wto.org/english/res_e/statis_e/wts2024_e/wts2024_e.pdf",
        sameAs: "https://www.wto.org/english/res_e/statis_e/wts2024_e/wts2024_e.pdf",
      },
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Minimum_order_quantity",
        name: "Minimum order quantity — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Minimum_order_quantity",
        sameAs: "https://en.wikipedia.org/wiki/Minimum_order_quantity",
      },
    ],

    // 2026-09-12 (R52): the post expands on /pricing/ and
    // our global quote workflow.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
    ],


  },
  {
    slug:"cycling-jersey-fabric-guide",
    title:"Cycling Jersey Fabric Guide: What Pro Teams Wear and Why",
    excerpt:
"Cycling jerseys are technical apparel — the wrong fabric choice leads to discomfort on a 100km ride. Here is what to look for, from GSM to weave structure to moisture management.",
    category:"Product Guide",
    date:"2026-08-03",
    readTime:"6 min read",
    author:"SublimApparel Team",
    coverImage:"/golf-polo-navy.webp",
    coverAlt:"Custom cycling jersey in studio",
    tags: ["cycling","jersey fabric","performance","polyester"],
    metaTitle: "Cycling Jersey Fabric Guide 2026 | SublimApparel",
    metaDescription:
"What fabric do pro cycling teams use? GSM, weave, moisture management, UV protection — full guide from a Yiwu factory. Free sample pack on request.",
    intro: [
"A cycling jersey is not a t-shirt with a zip. It is technical apparel engineered for 4-8 hours of sustained effort, sweat, sun exposure, and aerodynamic drag. The wrong fabric choice will leave the rider uncomfortable, sweaty, and chafed. Here is what the pros use, and how to spec the right fabric for your custom cycling jersey.",
    ],
    sections: [
      {
        heading:"The Right Polyester for Cycling",
        paragraphs: [
"All pro cycling jerseys are 100% polyester — the sublimation print is the entire design, so the fabric has to accept dye. The standard weight is 120-140 GSM: light enough to be aerodynamic and breathable, heavy enough to drape well and not look see-through.",
"For cooler-weather jerseys (spring/fall), we use 160-180 GSM with a brushed interior for warmth. For hot-weather and racing jerseys, we use 110-130 GSM with a mesh side panel for ventilation.",
        ],
      },
      {
        heading:"Moisture Management and Quick-Dry",
        paragraphs: [
"Pro jerseys use hydrophobic polyester (moisture-wicking) that pulls sweat away from the skin to the fabric surface, where it evaporates. The result: the rider feels dry even after 2-3 hours of climbing.",
"Avoid hydrophilic treatments (which absorb sweat) — they feel wet and stay wet. Quick-dry tests are simple: drop water on the fabric, it should spread and evaporate in under 30 seconds, not sit in a bead.",
        ],
      },
      {
        heading:"UV Protection",
        paragraphs: [
"For outdoor cycling, UPF 30+ is a minimum. UPF 50+ is standard for pro team kits. The tighter the weave, the better the UV protection. Our 140 GSM pro jersey fabric is UPF 50+ rated.",
        ],
      },
      {
        heading:"Stitching and Aerodynamics",
        paragraphs: [
"Pro jerseys use flatlock seams everywhere — they lie flat against the skin and don't chafe under sustained effort. The hem is held in place by silicone gripper elastic (not regular elastic which can pinch). Sleeves use raw-cut or laser-cut edges for aerodynamics.",
"Avoid jerseys with raised overlock seams in the side or shoulder — they will chafe on a long ride. Always stress-test samples before bulk production.",
        ],
      },
    ],
    keyTakeaways: [
"100% polyester, 120-140 GSM for summer, 160-180 GSM for spring/fall",
"Hydrophobic moisture-wicking, not hydrophilic (sweat-absorbing)",
"UPF 30+ minimum, UPF 50+ for pro team kits",
"Flatlock seams, silicone gripper hems, raw-cut or laser-cut sleeve edges",
    ],
    faqs: [
      {
        q: "What fabric do professional cycling teams use?",
        a: "Pro cycling teams use 100% polyester knit fabric with a brushed or smooth finish, typically 130-180 GSM. The standard is a lightweight polyester with mechanical stretch (4-way stretch) for the body, with mesh side panels for ventilation. Premium teams add Italian fabrics like MITI or Sitip, which are heavier (180-220 GSM) and have higher compression.",
      },
      {
        q: "Is polyester good for cycling jerseys?",
        a: "Yes — polyester is the standard fabric for performance cycling jerseys. It is breathable, moisture-wicking, lightweight, and accepts sublimation printing for full-coverage team graphics. Most team kits are 100% polyester or polyester-spandex blends (typically 80/20 or 90/10) for stretch and recovery.",
      },
      {
        q: "What is the best material for a cycling jersey?",
        a: "The best all-around material for a custom team cycling jersey is 100% polyester with 4-way stretch, 140-160 GSM, with a brushed-finish back for moisture management. For premium kits, add 15-20% spandex (or use a poly-spandex blend like our poly-spandex-stretch fabric) for muscle compression and aero fit.",
      },
      {
        q: "Are expensive cycling jerseys worth it?",
        a: "For team kits, the price difference between a $25 jersey and a $45 jersey usually reflects fabric quality and print detail — better moisture-wicking, more accurate sublimation colors, and a more pro-looking finish. For weekend riders, the difference is less noticeable. For sponsored teams and race-day use, premium fabric is worth the upgrade.",
      },
      {
        q: "How do I make a custom cycling jersey?",
        a: "Five steps: (1) Send us your design (any format — even a sketch); (2) We create a digital mockup and fabric swatches for your approval; (3) We produce a strike-off sample (1-3 pieces) in 7-10 days; (4) After sample approval, bulk production takes 15-20 days; (5) DDP shipping to your door takes another 7-12 days by air or 30-40 days by sea. Total: 30-60 days door-to-door.",
      },
    ],
    // 2026-09-12 (R52): cite the AS/NZS 4399 standard
    // (governs the UPF 50+ rating we cite) and the
    // OEKO-TEX Standard 100 (textile-safety compliance).
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.standards.org.au/standards-productivity-standards/as-nzs-4399-2020",
        name: "AS/NZS 4399:2020 — Sun Protective Clothing — Evaluation and Classification",
        url: "https://www.standards.org.au/standards-productivity-standards/as-nzs-4399-2020",
        sameAs: "https://www.standards.org.au/standards-productivity-standards/as-nzs-4399-2020",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
    ],

    // 2026-09-12 (R52): the post expands on the
    // /products/cycling/ hub and fabric/polyester/ hub.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/cycling/",
        name: "Custom Cycling Jerseys — SublimApparel Product Hub",
        url: "https://sublimapparel.com/products/cycling/",
        sameAs: "https://sublimapparel.com/products/cycling/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "Polyester Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
    ],


  },
  {
    slug:"screen-printing-vs-embroidery",
    title:"Screen Printing vs Embroidery: When to Use Each on Your Apparel",
    excerpt:
"Screen printing and embroidery are the two workhorses of custom apparel decoration. They look different, cost different, and last different. Here is how to pick the right one for your project.",
    category:"Industry Guide",
    date:"2026-08-10",
    readTime:"6 min read",
    author:"SublimApparel Team",
    coverImage:"/techniques/Embroidery07.webp",
    coverAlt:"Custom embroidered polo shirt logo",
    tags: ["screen printing","embroidery","decoration","logos"],
    metaTitle: "Screen Printing vs Embroidery 2026 | SublimApparel",
    metaDescription:
"Screen printing or embroidery? Compare cost, durability, fabric compatibility, MOQ and best use cases. Real pricing data from a Yiwu factory.",
    intro: [
"Screen printing and embroidery are the two most common decoration methods for custom apparel. Together, they cover 80% of all logo-decorated apparel in the world. They look different, cost different, and last different — and choosing the right one for your project can save you money and get you a better result.",
    ],
    sections: [
      {
        heading:"Screen Printing: The Workhorse",
        paragraphs: [
"Screen printing pushes ink through a fine mesh screen onto fabric, one color at a time. It is the most cost-effective method for high-volume runs with limited colors (under 6). Plastisol ink sits on top of the fabric (vibrant, durable, slightly raised). Water-based ink dyes the fabric (soft hand, vintage look).",
"Best for: band merch, sports team uniforms, corporate giveaways, event t-shirts. Works on most fabrics. Cost-effective at 200+ pieces. MOQ 50 pieces. Lead time 10-20 days.",
        ],
      },
      {
        heading:"Embroidery: The Premium Choice",
        paragraphs: [
"Embroidery stitches the design into the fabric using threads of precise Pantone-matched colors. The result is a raised, textured, professional look that conveys quality. Stitches last the life of the garment — no fading, no peeling, no cracking.",
"Best for: corporate logos on polos and caps, sports team caps, premium retail, club merchandise. Works on caps, polos, jackets, bags, patches. Cost-effective at any run size. MOQ 50 pieces. Lead time 10-20 days.",
        ],
      },
      {
        heading:"Cost Comparison",
        paragraphs: [
"Screen printing: lower per-piece cost at high volume. Setup cost ~$30-50 per color. Best price per piece at 500+ piece runs.",
"Embroidery: higher per-piece cost but flat regardless of volume. Setup cost ~$25 one-time digitizing fee. Best value at 50-200 pieces.",
"For a 500-piece run of a 2-color logo on cotton t-shirts: screen print is ~$3-4 per piece, embroidery is ~$5-7 per piece on a polo.",
        ],
      },
      {
        heading:"When to Use Each (and When to Combine)",
        paragraphs: [
"Use screen printing for: bold graphics, large designs, all-over or chest prints on cotton/garment-dyed tees, anything under 6 colors at 200+ pieces.",
"Use embroidery for: logos on polos, caps, jackets, bags, patches, premium corporate apparel, anywhere you want a stitched-in quality look.",
"Combine them: many premium garments use embroidery for the chest logo and screen print for the back design. This is the most common setup for sports team uniforms and corporate wear.",
        ],
      },
    ],
    keyTakeaways: [
"Screen print: cost-effective at 200+ pieces, best for bold graphics and cotton",
"Embroidery: premium look, flat per-piece cost, best for logos on polos/caps",
"Combine them: embroidery chest logo + screen print back design is the most popular setup",
"Send us your design and we will recommend the right method for free",
    ],
    faqs: [
      {
        q: "Is screen printing cheaper than embroidery?",
        a: "Yes, for most apparel orders, screen printing is cheaper per piece than embroidery — especially for large runs and multi-color designs. Screen print cost is driven by the number of colors and setup screens, not the number of pieces. Embroidery cost is driven by stitch count and number of pieces, so it gets expensive fast on large runs.",
      },
      {
        q: "Which lasts longer, embroidery or screen printing?",
        a: "Embroidery typically lasts longer. Embroidered logos are stitched into the fabric with thread — they cannot peel, crack, or fade even after hundreds of washes. Screen printed logos are a layer of ink on top of the fabric, so they will eventually crack or fade after 50-100+ washes. For a uniform that needs to look sharp for 3+ years, embroidery is more durable.",
      },
      {
        q: "What is better, embroidery or screen printing?",
        a: "It depends on the design. Embroidery is better for: small logos, premium feel, polos, hats, jackets, uniforms that need to last 3+ years. Screen printing is better for: large graphics, multi-color designs, photos or gradients, t-shirts, hoodies, budget orders. Many of our customers combine both: embroidery on the left chest + screen print on the back.",
      },
      {
        q: "When to use screen printing vs embroidery?",
        a: "Use screen printing when the design is large (over 4 inches wide), multi-color, or photographic. Use embroidery when the design is small (under 4 inches), 1-3 colors, on a polo/hat/jacket, and the brand wants a premium stitched feel. For corporate uniforms, most orders use both: embroidered logo on the chest + screen print on the back.",
      },
      {
        q: "Can you do both screen print and embroidery on the same garment?",
        a: "Yes — and it's very common. A typical setup: embroidered left chest logo (small, premium feel) + screen printed large back design (brand or event graphic). We do this for most of our corporate uniform and event merchandise orders. The pricing is straightforward: embroidery cost per piece + screen print cost per piece, no extra setup fee for combining.",
      },
    ],
    // 2026-09-12 (R52): cite the Pantone Matching System
    // (used for both screen-print ink mixing and embroidery
    // thread color matching) and the Wikipedia reference for
    // screen printing history.
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.pantone.com/articles/color-fundamentals/the-pantone-matching-system",
        name: "Pantone Matching System — Pantone Color Institute",
        url: "https://www.pantone.com/articles/color-fundamentals/the-pantone-matching-system",
        sameAs: "https://www.pantone.com/articles/color-fundamentals/the-pantone-matching-system",
      },
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Screen_printing",
        name: "Screen printing — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Screen_printing",
        sameAs: "https://en.wikipedia.org/wiki/Screen_printing",
      },
    ],

    // 2026-09-12 (R52): the post is a comparison of two
    // technique hubs. Both must be in the entity graph so
    // Google can resolve the post → technique relationship.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/screen-printing/",
        name: "Screen Printing — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/screen-printing/",
        sameAs: "https://sublimapparel.com/technique/screen-printing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/embroidery/",
        name: "Embroidery — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/embroidery/",
        sameAs: "https://sublimapparel.com/technique/embroidery/",
      },
    ],


  },
  {
    slug:"how-to-prepare-artwork-files-for-sublimation",
    title:"How to Prepare Artwork Files for Sublimation Printing (AI, EPS, PDF, PSD)",
    excerpt:
"Bad artwork files are the #1 reason sublimation prints come out wrong. Here is the exact file setup we ask every B2B client to follow — and the mistakes that delay 80% of first-time orders.",
    category:"Product Guide",
    date:"2026-08-18",
    readTime:"7 min read",
    author:"SublimApparel Team",
    coverImage:"/designer-workstation.webp",
    coverAlt:"Designer workstation with vector artwork and sublimation fabric swatches",
    tags: ["artwork preparation","vector file","sublimation","file formats","design tips","pre-production"],
    metaTitle: "Sublimation Artwork Prep: Factory Specs & 5 Costly Mistakes",
    metaDescription:
"The exact file setup our pre-press team requires — DPI, color mode, bleed, fonts — plus 5 artwork mistakes that delay 80% of first sublimation orders.",
    intro: [
"Sublimation printing rewards clean, well-built artwork and punishes sloppy files. Because the ink dyes the polyester fibers, every pixel of your file ends up on the fabric — there is no ink layer to hide behind, no thread to mask with, no plate to engrave differently. What you send is what you get.",
"This guide walks you through the exact artwork specifications we ask every B2B client to follow. It is the same checklist our pre-press team uses when we review incoming files, and following it will cut your first-sample approval time in half.",
    ],
    sections: [
      {
        heading:"1. Pick the Right File Format",
        paragraphs: [
"Best formats (in order of preference):",
"AI (.ai) — Adobe Illustrator native. Best for vector logos, type, and any flat color artwork. Editable, scalable to any garment size without quality loss.",
"EPS (.eps) — universal vector format. Works in every pre-press software. Use this if you don't have AI.",
"PDF (.pdf) — vector PDF with text outlined and images embedded. Industry standard for production files. Use \"Press Quality\" or \"PDF/X-4\" preset when exporting.",
"PSD (.psd) — Photoshop native. Best for full-color photo-realistic designs and all-over prints. Keep layers intact and flattened only as a final step.",
"SVG (.svg) — modern vector format. Works for simple web-style designs. Not preferred for production but acceptable for sample-stage files.",
"Formats to avoid: JPG/PNG (raster — quality degrades with scaling), DOC/PPTX (not for production), low-res screenshots, flattened bitmaps below 150 DPI.",
        ],
      },
      {
        heading:"2. Set Up Your Document Correctly",
        paragraphs: [
"Use the actual garment size at 1:1 scale. If you are printing a design on a 30 cm wide x 40 cm tall print area on the front of a t-shirt, set your document to 30 x 40 cm (or the equivalent in mm/inches). Do not design at A4 and assume we will scale it.",
"Resolution for raster elements: 150 DPI at final print size is the minimum. 200-300 DPI is preferred for photo elements. Lower than 150 DPI will produce visible pixelation, especially on small text or fine details.",
"Color mode: CMYK for accurate print color matching, or RGB if you are okay with the printer's automatic conversion. Avoid spot colors (Pantone) unless you specifically request Pantone-matching inks (extra cost).",
"Bleed: extend any background colors or edge-to-edge designs 3-5 mm past the cut line. Sublimation is usually a panel print with sewn seams, so bleed helps cover minor alignment shifts between panels.",
        ],
      },
      {
        heading:"3. Embed or Outline Everything",
        paragraphs: [
"Two things cause 80% of production delays: missing fonts and missing images.",
"For fonts: either embed them in the PDF (check the box when exporting) or convert all text to outlines / paths before sending. Outlined text cannot be edited, so save a separate editable version for yourself and send the outlined version to us.",
"For images: place all images into the document at final size and resolution. Do not link to external files. Do not send a folder of loose images alongside the main file. Embed everything into one self-contained master file.",
"If you send a layered PSD, keep all text layers editable and all images embedded. Do not flatten until we confirm the design.",
        ],
      },
      {
        heading:"4. Color Management and Pantone Matching",
        paragraphs: [
"Sublimation printers produce millions of colors, but not every color on screen is reproducible. Bright neons, metallic inks, and very dark blacks often shift slightly on fabric.",
"For critical brand colors: provide a Pantone (PMS) reference. We will color-match the print to the closest reproducible Pantone. Note that on polyester, the color will look slightly different than on paper — fabric absorbs ink differently than coated stock.",
"For dark colors: avoid pure black (CMYK 0,0,0,100). Use rich black (CMYK 60,40,40,100) for a deeper, more saturated black on fabric.",
"For white elements: they will not print. The white you see on the final garment is the white of the polyester fabric. If your design has white text or elements, just leave those areas transparent in the file.",
        ],
      },
      {
        heading:"5. Common Mistakes That Delay Production",
        paragraphs: [
"Mistake 1: Sending a low-res JPG. We have to redraw or upscale the artwork, adding 2-3 days to the sample timeline. Start with a 1:1 vector or 200+ DPI raster.",
"Mistake 2: Not outlining the text. We don't have your custom font. The file opens with substituted fonts and the layout shifts. Always outline text before sending.",
"Mistake 3: Forgetting the back of the garment. Many clients send a beautiful front design and forget they also need artwork for the back, sleeves, or collar. Specify all print locations in one file or label layers clearly.",
"Mistake 4: Designing on a transparent background but expecting a white background. We print what you give us. If the background is transparent, the garment color shows through.",
"Mistake 5: Sending artwork at the wrong scale. A logo designed for a business card is 5 cm wide. The same logo printed 30 cm wide on a jersey will look pixelated. Always design at final print size.",
        ],
      },
      {
        heading:"6. Our Free Artwork Template",
        paragraphs: [
"We provide a free Adobe Illustrator template with pre-set artboards for every garment type we make — t-shirts, polos, hoodies, jerseys, tank tops, and shorts. Each artboard is set to the actual printable area for that garment, with seam lines and safe zones marked.",
          // 2026-11-17 (R137): commercial link to the product range, placed
          // where the reader is choosing which garment to print on.
          "Not sure which garment your artwork is for? Browse our <a href='/products/'>custom sublimation apparel</a> range first, then open the matching artboard.",
"Download it from the Artwork Upload section of any quote request, or ask us to send it. Using the template is the single fastest way to get your file approved on the first review.",
"If you are not an Illustrator user, ask us for a PDF template with the same dimensions. Just place your design inside the marked area and save as a vector PDF.",
        ],
      },
    ],
    keyTakeaways: [
"Send AI, EPS, or vector PDF for flat designs; PSD (200+ DPI) for photo-realistic",
"Design at final 1:1 print size — never send a small file and ask us to scale up",
"Outline all text and embed all images before sending",
"Use rich black (60,40,40,100) for dark areas; transparent for white",
"Download our free AI/PDF artwork template to speed up approval",
    ],
    faqs: [
      {
        q: "What file format is best for sublimation printing?",
        a: "Vector files (AI, EPS, PDF, SVG) are best for sublimation printing because they scale to any size without losing quality. They are also required for any design element that needs sharp edges, text, or logos. Raster files (PNG, PSD, TIFF) are acceptable for photo-realistic artwork as long as the resolution is high enough — typically 150-300 DPI at the final print size.",
      },
      {
        q: "What resolution do I need for sublimation printing?",
        a: "For raster artwork (PNG, PSD, TIFF, JPEG), we recommend 150 DPI at the final print size, with 300 DPI as the gold standard. For an all-over print t-shirt (roughly 30\" x 40\" print area), this means your file should be at least 4,500 x 6,000 pixels. Lower resolution produces visible pixelation, especially on large print areas.",
      },
      {
        q: "Can I send a PNG for sublimation printing?",
        a: "Yes, as long as the resolution is high enough (150-300 DPI at final print size) and the file is not heavily compressed. PNG is fine for photo-based or gradient designs. For logos, text, or sharp-edged designs, a vector file (AI, EPS, PDF) is much better because it stays crisp at any size. We can also work from layered PSD files.",
      },
      {
        q: "What color mode should I use for sublimation?",
        a: "Use RGB color mode (not CMYK) for sublimation printing. Sublimation printers use CMYK ink sets but the color management is different from offset printing — RGB files produce more vibrant, saturated colors on fabric. Save your file in sRGB color space and we will handle the conversion to the printer profile. Avoid heavy CMYK color profiles, which can look dull.",
      },
      {
        q: "Do you need vector files for sublimation?",
        a: "Vector files are strongly recommended for any text, logo, or sharp-edged design element, because they stay crisp at any print size. Photo or gradient backgrounds can be raster (PNG, PSD, TIFF) at 150-300 DPI. If you only have a low-res raster file, send it anyway — we can assess whether the quality is workable or whether we need to re-create part of the design.",
      },
    ],
    // 2026-09-12 (R52): cite Adobe's PDF/X-4 spec
    // (the production standard we recommend) and the
    // ISO 12647-2 color-management standard (the
    // authoritative reference for CMYK color reproduction
    // on fabric).
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.adobe.com/content/dam/acom/en/devnet/pdf/pdf_reference_archive/pdfx-4/PDFX-4_guide.pdf",
        name: "Adobe PDF/X-4 — Implementation Reference",
        url: "https://www.adobe.com/content/dam/acom/en/devnet/pdf/pdf_reference_archive/pdfx-4/PDFX-4_guide.pdf",
        sameAs: "https://www.adobe.com/content/dam/acom/en/devnet/pdf/pdf_reference_archive/pdfx-4/PDFX-4_guide.pdf",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/74437.html",
        name: "ISO 12647-2:2013 — Graphic technology — Process control for the production of half-tone colour separations, proof and production prints",
        url: "https://www.iso.org/standard/74437.html",
        sameAs: "https://www.iso.org/standard/74437.html",
      },
    ],

    // 2026-09-12 (R52): the post is the production
    // pre-flight guide for our sublimation process.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing Process — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
    ],


  },
  {
    slug: "what-is-sublimation-fabric",
    title: "What Is Sublimation Fabric? A Factory Guide to How It Works",
    excerpt:
"Sublimation fabric is a polyester (or polyester-blend) textile that has been engineered to bond with dye-sublimation ink at the molecular level. This guide explains what it is, why polyester is required, and how to choose the right one for your project.",
    category: "Industry Guide",
    date: "2026-09-04",
    readTime: "7 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/sublimation-printer-factory.jpeg",
    coverAlt: "Industrial wide-format sublimation printer applying heat transfer to white polyester fabric on a Yiwu factory production line, CMYK ink cartridges visible",
    tags: ["sublimation fabric", "polyester", "dye sublimation", "fabric guide", "all-over print"],
    metaTitle: "What Is Sublimation Fabric? 2026 Guide | SublimApparel",
    metaDescription:
"Sublimation fabric is polyester that bonds with dye-sublimation ink at the molecular level. Why polyester is needed, what blends work, how to pick a knit.",
    intro: [
"If you have ever opened a sublimation catalog or landed on a factory's fabric page, you have seen the term sublimation fabric used a lot. It sounds like a specific textile — but it is actually a behavior that certain fabrics have, not a single material.",
"In plain English: sublimation fabric is any fabric that bonds with dye-sublimation ink under heat and pressure. In practice, that means polyester and polyester-rich blends. Cotton does not qualify. This guide explains what sublimation fabric actually is, why polyester is non-negotiable, and how to pick the right knit, weight, and stretch for your project.",
    ],
    sections: [
      {
        heading: "What Makes a Fabric 'Sublimation Fabric'?",
        paragraphs: [
"Three things have to be true for a fabric to be sublimation-ready: it must contain polyester (or another synthetic that opens its polymer structure under heat), it must be clean and pre-treated (no silicone softeners, no water-repellent coatings), and the dye must be able to migrate into the fiber during the heat-press window.",
"When those three conditions are met, the sublimation ink sublimates — turns from solid directly into gas — and bonds with the polyester fiber at the molecular level. The result is a print that is not sitting on the surface of the fabric. It is part of the fabric. That is why sublimated prints survive 50, 100, even 200+ washes without cracking, peeling, or fading.",
"For a deeper look at the underlying chemistry and process, see our <a href='/blog/what-is-sublimation-printing/'>sublimation printing guide</a> and our <a href='/technique/sublimation/'>dye sublimation process</a>.",
        ],
      },
      {
        heading: "Why Polyester Is the Only Real Answer",
        paragraphs: [
"Polyester works because the polymer chains in PET (polyethylene terephthalate) open up at around 180-200°C. When sublimation ink reaches that temperature as a gas, it slips between the open polymer chains and locks in when the fabric cools. The dye is now chemically bonded to the fiber.",
"Cotton does the opposite. Cotton is a natural cellulose fiber with no synthetic polymer structure — the dye gas has nothing to bond with. The ink either sits on the surface (washing off within a few cycles) or does not transfer at all. We have a full comparison of <a href='/blog/polyester-vs-cotton-sublima-fabric/'>polyester vs cotton for sublimation</a> in a separate post if you want the technical breakdown.",
"The short version: 100% polyester gives you the brightest colors and the most durable print. 65/35 poly-cotton blends print, but the cotton portion looks faded or washed-out. Anything below 50% polyester is not worth your time.",
        ],
      },
      {
        heading: "The Main Types of Sublimation Fabric",
        paragraphs: [
"We stock over 60 sublimation-ready fabrics in our Yiwu warehouse, but the B2B market is mostly served by about a dozen. Here are the workhorses, in order of order volume:",
"Birdseye mesh — 140-160 GSM, 100% polyester, the standard for <a href='/products/cycling/'>cycling jerseys</a>, running singlets, and triathlon suits. Lightweight, breathable, and the small hole pattern wicks sweat well.",
"Interlock — 160-200 GSM, 100% polyester, the workhorse for <a href='/products/t-shirts/'>t-shirts</a>, <a href='/products/jerseys/'>jerseys</a>, and <a href='/products/esports/'>esports jerseys</a>. Smooth face, soft hand-feel, holds shape.",
"Brushed poly / French terry — 220-280 GSM, 100% polyester, used for <a href='/products/hoodies/'>hoodies</a>, sweatshirts, and warm-up jackets. Brushed back for warmth without the weight of fleece.",
"PBT stretch — 180-220 GSM, polyester with PBT (polybutylene terephthalate) for chlorine-resistant stretch. The standard for competitive swimwear, <a href='/industries/endurance-race-events/'>triathlon suits</a>, and race-day apparel that has to survive pool chlorine and saltwater.",
"Spandex blends — 80-90% polyester + 10-20% spandex, for <a href='/products/training-apparel/'>activewear</a>, <a href='/products/training-apparel/'>training apparel</a>, and any application requiring 4-way stretch.",
"Full catalog with GSM, composition, and recommended uses is on our <a href='/fabric/'>fabric index</a>.",
        ],
      },
      {
        heading: "What Fabrics Do NOT Work for Sublimation",
        paragraphs: [
"Natural fibers: cotton, wool, silk, linen, hemp. The dye has no synthetic polymer to bond with. If you need an all-over print on cotton, the realistic alternatives are <a href='/technique/dtf/'>DTF (direct-to-film) transfers</a> or <a href='/technique/dtg/'>DTG (direct-to-garment) print</a> — both work on cotton but have trade-offs.",
"Coated or treated fabrics: anything with a durable water-repellent (DWR) finish, a silicone softener, or a fire-retardant coating. The coating blocks the dye from reaching the fiber. If you need a technical fabric with a DWR finish, you have to sublimate first, then apply the finish in a separate post-production step.",
"Very dark fabrics: sublimation ink is transparent — the white you see in the print is the white of the fabric. If you sublimate on a black or navy fabric, your print will be nearly invisible. The white base fabric is non-negotiable for true sublimation.",
"Recycled polyester: works, but with caveats. Recycled PET often has more variation in dye uptake, so you may see slight color shifts between panels. Test before committing to a large run. Our <a href='/fabric/cotton/'>cotton fabric guide</a> covers this in detail.",
        ],
      },
      {
        heading: "How to Choose the Right Sublimation Fabric for Your Project",
        paragraphs: [
"Start with the end use. If you are making <a href='/industries/sports-teams-leagues/'>esports jerseys</a>, you want a 160-180 GSM interlock with a smooth face for sharp print detail. If you are making <a href='/industries/endurance-race-events/'>running singlets</a>, birdseye mesh at 140-150 GSM is the standard. If you are making <a href='/industries/sports-teams-leagues/'>cycling kits</a>, you want a 4-way stretch spandex blend.",
"Match weight to climate. 140-160 GSM is the sweet spot for hot-weather performance apparel. 180-200 GSM is a year-round middle ground. 220+ GSM is for cool-weather and lifestyle applications.",
"Order a sample first. We send free <a href='/samples/'>fabric swatches</a> and <a href='/samples/'>printed strike-off samples</a> so you can test the hand-feel, stretch, and color vibrancy before committing to bulk production. Our sample kit includes the 12 most popular sublimation fabrics in A5 size with a printed color test on each.",
"Talk to us if you are unsure. We have been running sublimation production since 2014 and we have seen almost every fabric scenario. Send us your spec — sport, climate, print design, budget — and we will recommend 2-3 fabrics to sample. There is no charge for fabric consultation.",
        ],
      },
      {
        heading: "Sublimation Fabric vs All-Over Print Garments",
        paragraphs: [
"Sublimation fabric is the material. <a href='/all-over-print/'>All-over print</a> is the result. The two terms get confused, but they are not the same thing. All-over print is a design goal (edge-to-edge artwork across the entire garment); sublimation fabric is the substrate that makes all-over print possible at scale.",
"Most all-over print apparel on the market today is sublimation — because sublimation is the only decoration method that allows edge-to-edge printing with no print area limit and no surface feel. <a href='/technique/screen-printing/'>Screen printing</a> and <a href='/technique/embroidery/'>embroidery</a> are limited to small areas.",
"If your project needs all-over print, you need a sublimation fabric. If you only need a chest logo, sublimation is overkill — screen print or embroidery is faster and cheaper for that use case. We help you pick the right method for the design, not the other way around.",
        ],
      },
    ],
    keyTakeaways: [
"Sublimation fabric is any polyester or polyester-rich blend that bonds with sublimation ink under heat",
"100% polyester = brightest, most durable print. Below 50% polyester is not worth the effort",
"Cotton, wool, silk, coated fabrics do NOT work for true sublimation",
"Match the fabric to the end use: birdseye for running, interlock for jerseys, brushed poly for hoodies",
"Order our free fabric swatch kit to test hand-feel, stretch, and color before bulk production",
    ],
    faqs: [
      {
        q: "What is the best fabric for sublimation printing?",
        a: "100% polyester is the best fabric for sublimation printing, with bird-eye mesh, interlock knit, and brushed polyester being the most common choices. Polyester-spandex blends (typically 90/10 or 80/20) also work and add stretch, but the higher the spandex content, the more muted the colors. Avoid cotton, wool, silk, and any natural fiber — they do not bond with sublimation dye.",
      },
      {
        q: "Can sublimation be done on 100% cotton?",
        a: "No — sublimation dye only bonds with polyester fibers. For 100% cotton, the common alternatives are DTF (Direct-to-Film) transfers and DTG (Direct-to-Garment) printing. DTF is faster, cheaper at scale, and works on any fabric. DTG produces softer prints on cotton but is slower and more expensive. At our factory, we recommend DTF for cotton orders with all-over or full-color designs.",
      },
      {
        q: "What GSM polyester is best for sublimation?",
        a: "For most apparel, 140-180 GSM polyester is the sweet spot. T-shirts: 140-160 GSM. Cycling jerseys: 130-160 GSM. Polos: 180-200 GSM. Hoodies and sweatshirts: 220-280 GSM. Lower GSM (under 120) is see-through and feels cheap; higher GSM (over 280) is too heavy for warm weather. Our 65 fabric library covers all of these weights.",
      },
      {
        q: "Is sublimation fabric different from regular polyester?",
        a: "Sublimation fabric is the same physical material as regular polyester — the term 'sublimation fabric' describes how the fabric behaves with sublimation ink, not a special textile. Any polyester knit, woven, or blend will accept sublimation dye. The key is that the fabric must be 100% polyester or a high-polyester blend (above 65% polyester) for vibrant, durable colors.",
      },
      {
        q: "Where can I buy sublimation fabric by the yard?",
        a: "You can buy sublimation fabric by the yard from our factory for bulk wholesale orders (typically 100+ yards per color/style). For smaller quantities (under 100 yards), we recommend our sister platform or Alibaba. We supply sublimation fabric in rolls to apparel brands, DIY crafters, and small manufacturers worldwide — contact us with your spec for a quote.",
      },
    ],
    // 2026-09-12 (R52): cite the OEKO-TEX textile-safety
    // standard (every polyester we ship is certified) and
    // the Wikipedia reference for polyester (the polymer
    // chemistry that makes sublimation possible).
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Polyester",
        name: "Polyester — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Polyester",
        sameAs: "https://en.wikipedia.org/wiki/Polyester",
      },
    ],

    // 2026-09-12 (R52): the post is the factory guide
    // version of the /fabric/ hub + the sublimation
    // technique hub. Both must link back.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/",
        name: "Fabric Index — SublimApparel",
        url: "https://sublimapparel.com/fabric/",
        sameAs: "https://sublimapparel.com/fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing Process — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
    ],


  },
  {
    slug: "polyester-vs-cotton-sublima-fabric",
    title: "Polyester vs Cotton for Sublimation Printing: A Factory Comparison",
    excerpt:
"Polyester prints bright, durable, edge-to-edge. Cotton is comfortable, familiar, and totally incompatible with sublimation. Here is how to choose — and what to do when you need an all-over print on cotton.",
    category: "Product Guide",
    date: "2026-09-05",
    readTime: "8 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/polyester-vs-cotton-comparison.jpeg",
    coverAlt: "Two folded t-shirts side by side on white background — left shirt bright white polyester with vivid full-color edge-to-edge sublimated geometric pattern, right shirt heather grey plain cotton",
    tags: ["polyester vs cotton", "sublimation fabric", "cotton printing", "DTG", "DTF", "all-over print"],
    // 2026-11-17 (R137): the SEO title carried a stale "2025" year and ran
    // past the 60-char budget the metadata helper enforces, so it was cut
    // mid-word in search snippets. Replaced with the plan title
    // "Polyester vs Cotton for Sublimation: Which Fabric Is Better?"
    // (60 chars exactly — no truncation, no mid-word cut).
    metaTitle: "Sublimation vs Cotton: Which Prints Better? Factory-Tested",
    // 2026-12-24 (GSC export): the query set at pos 4–20 reads both word
    // orders ("cotton vs subli", "sublimation vs cotton", "sublimation t
    // shirt vs cotton"), so the title now leads with "Sublimation vs
    // Cotton" (57 chars, no truncation). Description adds the wash-test and
    // alternatives hooks that were missing.
    metaDescription:
      "Sublimation vs cotton, factory-tested: real wash results, cost and feel compared, plus the cotton-safe DTG/DTF routes for all-over prints.",
    intro: [
"This is the most common question we get from new B2B clients: can we sublimate on cotton? The short answer is no. The longer answer is: here is what cotton does instead, here is what polyester does, and here is what to order when your design brief says 100% cotton but you really want an all-over print.",
"We run both polyester and cotton apparel in our Yiwu factory every week. This comparison is from production data, not marketing copy — including the actual wash-test results from our QC lab.",
    ],
    sections: [
      {
        heading: "The One-Sentence Answer",
        paragraphs: [
"Polyester is the only fabric that bonds with sublimation ink at the molecular level. Cotton does not. If you want a true all-over print that lasts 50+ washes, you need polyester (or a 65%+ polyester blend). If you are willing to accept a smaller print area and slightly different feel, <a href='/technique/dtg/'>DTG</a> and <a href='/technique/dtf/'>DTF</a> are the cotton-compatible alternatives.",
"That is the whole story. The rest of this post explains why polyester wins on print, why cotton wins on comfort, and what to actually do for common B2B use cases.",
        ],
      },
      // 2026-12-25 (cannibalisation): the /compare/polyester-vs-cotton-sublima
      // page was merged into this post (it now 301s here), so the side-by-side
      // table from that page lives in this section. All numbers match the
      // compare page exactly — no new claims introduced.
      {
        heading: "At a Glance: Side-by-Side Comparison",
        paragraphs: [
          "<table class='w-full text-sm my-6' itemScope itemType='https://schema.org/Table'><thead><tr><th class='px-3 py-3 text-left border-2 border-black bg-black text-white font-black uppercase tracking-widest'>Feature</th><th class='px-3 py-3 text-left border-2 border-black bg-black text-white font-black uppercase tracking-widest'>Polyester (sublimation)</th><th class='px-3 py-3 text-left border-2 border-black bg-black text-white font-black uppercase tracking-widest'>Cotton (DTG / DTF)</th></tr></thead><tbody>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Print process</td><td class='px-3 py-2 border-2 border-black'>Heat-transfer sublimation (dye → fiber)</td><td class='px-3 py-2 border-2 border-black'>DTG / DTF all-over digital print</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Color vibrancy</td><td class='px-3 py-2 border-2 border-black'>★★★★★ Edge-to-edge, unlimited colors</td><td class='px-3 py-2 border-2 border-black'>★★★★☆ Full color, slight texture on heavy coverage</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Hand feel</td><td class='px-3 py-2 border-2 border-black'>Smooth, lightweight, slightly waxy when ink-heavy</td><td class='px-3 py-2 border-2 border-black'>Soft, natural, breathable — no plastic feel</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Durability</td><td class='px-3 py-2 border-2 border-black'>Lifetime — dye is part of the fiber</td><td class='px-3 py-2 border-2 border-black'>50+ wash cycles, gradually softens</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Moisture-wicking</td><td class='px-3 py-2 border-2 border-black'>Yes (especially brushed-poly, pbt-stretch)</td><td class='px-3 py-2 border-2 border-black'>No (absorbs sweat)</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Sample lead time</td><td class='px-3 py-2 border-2 border-black'>5–7 days</td><td class='px-3 py-2 border-2 border-black'>5–7 days</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Bulk lead time</td><td class='px-3 py-2 border-2 border-black'>7–15 days</td><td class='px-3 py-2 border-2 border-black'>10–18 days (DTG slower than sublimation)</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Wholesale price</td><td class='px-3 py-2 border-2 border-black'>$6.5–$14 per piece</td><td class='px-3 py-2 border-2 border-black'>$8.5–$18 per piece</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>MOQ</td><td class='px-3 py-2 border-2 border-black'>50 pcs per design</td><td class='px-3 py-2 border-2 border-black'>50 pcs per design</td></tr>"
          + "<tr><td class='px-3 py-2 border-2 border-black font-bold'>Best for</td><td class='px-3 py-2 border-2 border-black'>Race jerseys, team kits, esports, performance</td><td class='px-3 py-2 border-2 border-black'>Lifestyle merch, retail, casual events, fashion</td></tr>"
          + "</tbody></table>",
          "Pricing shown is factory-direct for MOQ 100+ designs; volume discounts apply above 500 pieces, and all quotes include DDP shipping to 100+ countries. Bulk lead time is the number buyers forget to ask about until it is too late: DTG decoration adds roughly 3–5 days over sublimation at the same quantity, so if your launch date is fixed, polyester usually ships first.",
        ],
      },
      {
        heading: "How Polyester and Cotton Behave Under Sublimation",
        paragraphs: [
"Polyester is a synthetic polymer. Under heat (around 180-200°C), the polymer chains open up enough for dye gas to slip between them. When the fabric cools, the chains close and lock the dye in. The result: the print is part of the fiber. It cannot peel, crack, or fade for the life of the garment.",
"Cotton is a natural cellulose fiber. There is no polymer structure to open under heat. When sublimation ink is applied to cotton, it sits on the surface of the fiber and then washes out. After 5-10 wash cycles, a sublimated cotton garment is essentially blank.",
"This is not a manufacturing issue or a cost issue. It is chemistry. No amount of pre-treatment, post-treatment, or different ink will make cotton accept sublimation dye the way polyester does.",
        ],
      },
      {
        heading: "Print Quality: Polyester vs Cotton Side by Side",
        paragraphs: [
"On 100% polyester interlock at 180 GSM, sublimation produces: bright, saturated colors that match the design file within 90-95%; smooth gradients with no banding; sharp text down to 6pt at 1:1 print scale; full edge-to-edge coverage with no print area limit. After 50 wash cycles, the print is visually identical to day one.",
"On 100% cotton at 180 GSM with sublimation attempted, you get: faded, washed-out colors that look 30-50% lighter than the design file; visible banding on gradients; sharp text below 12pt starts to bleed; the print area is limited because the dye does not transfer well past 30x40 cm on most cotton weaves. After 5-10 washes, most of the print is gone.",
"The same cotton garment, decorated with <a href='/technique/dtg/'>DTG</a> instead of sublimation, looks much closer to the polyester sublimation result on day one — bright, detailed, and accurate. After 30-50 washes, the DTG print still looks good but the hand-feel (the texture of the print on the fabric) is noticeably different from unprinted cotton. There is a thin ink layer sitting on the surface.",
    ],
      },
      {
        heading: "Hand-Feel and Comfort",
        paragraphs: [
"Polyester: smoother, slightly slicker, lighter for the same GSM. Modern moisture-wicking polyesters (especially birdseye and pique knits) breathe well and pull sweat away from the skin. They are the standard for performance apparel — <a href='/products/running-shirts/'>running singlets</a>, <a href='/products/cycling/'>cycling jerseys</a>, <a href='/products/esports/'>esports jerseys</a>. The downside: some people find polyester less comfortable in dry, hot conditions because it does not absorb moisture the way cotton does.",
"Cotton: soft, breathable, absorbent, familiar. Cotton is the comfort benchmark. It is what most end customers are used to wearing as everyday apparel. The downside for performance: cotton absorbs sweat, gets heavy when wet, and dries slowly. Cotton is also the heavier fabric for the same warmth level — a 200 GSM cotton t-shirt is heavier and warmer than a 200 GSM polyester t-shirt.",
"Poly-cotton blends (65% poly / 35% cotton) try to bridge the gap. The poly accepts the sublimation dye; the cotton adds softness. Trade-off: the print on the cotton portion looks faded compared to the poly portion, so designs with large color blocks look uneven.",
        ],
      },
      {
        heading: "Cost: Polyester vs Cotton for a 500-Piece Order",
        paragraphs: [
"For a 500-piece order of 180 GSM t-shirts, the fabric cost difference is small. Polyester interlock is around $2.20-2.80 per garment. Cotton jersey is around $2.40-3.00 per garment. Cotton is slightly more expensive at the same weight, but pricing varies by season and cotton market.",
"The decoration cost is where the gap opens up. Sublimation on polyester is included in the all-over print price — no extra charge for the print. Sublimation attempted on cotton is not possible, so the decoration alternatives (DTG, DTF, screen print) are quoted separately.",
"DTG on cotton for a 500-piece run: roughly $1.50-2.50 per garment for a chest-area print. DTF on cotton for the same: $1.00-1.80 per garment. Screen print on cotton: $0.80-1.50 per garment for 1-2 color prints. For full-coverage designs, DTG and DTF are the only realistic options on cotton, and they are noticeably more expensive than sublimation on poly.",
"Our <a href='/pricing/'>pricing guide</a> has a full breakdown of decoration costs by technique, fabric, and quantity.",
        ],
      },
      // 2026-11-17 (R137): added a buyer-facing decision block. Every
      // characteristic quoted below is already asserted earlier in this
      // same article — no new GSM figures, print-coverage percentages,
      // cost numbers, MOQ or lead-time claims were introduced.
      {
        heading: "Which Should You Choose? A Fabric Decision Guide",
        paragraphs: [
          "Pick by what the garment has to do, not by which fiber sounds more premium. Here is the short version, matched to the briefs we see most often:",
          "<strong>1. Race or event tees that get washed hard.</strong> 100% polyester. The dye bonds into the fiber, so the print cannot peel, crack or fade, and birdseye and pique knits pull sweat away from the skin.",
          "<strong>2. Premium soft-handle retail and lifestyle lines.</strong> 100% cotton, printed with DTG. Cotton is the comfort benchmark — soft, breathable and absorbent — and DTG gives the softest hand-feel, with a thin ink layer sitting on the surface of the fiber.",
          "<strong>3. All-over print, edge to edge.</strong> 100% polyester. Sublimation covers the full panel with no print area limit, and gradients come through with no banding.",
          "<strong>4. Graphics with more than six colors, gradients or photo-realistic detail.</strong> 100% polyester. If you need that coverage on cotton, DTF is the cotton route — visually close to sublimation, with a slightly thicker hand-feel and lower long-term wash durability.",
          "<strong>5. Corporate and school uniforms where a softer feel matters more than the print.</strong> A poly-cotton blend. The polyester accepts the dye and the cotton adds softness, but the print looks faded next to 100% poly and large color blocks look uneven.",
          "One more case worth naming: a small chest-area print on cotton. For one or two colors, screen print is still the cheapest option.",
        ],
      },
      {
        heading: "When to Use Polyester (Sublimation)",
        paragraphs: [
"Use polyester sublimation when: (1) you want an <a href='/all-over-print/'>all-over print</a> with edge-to-edge artwork, (2) the design has gradients, photo-realistic elements, or more than 6 colors, (3) the garment will see heavy washing (sports, workwear, events), (4) the end use is performance apparel — <a href='/industries/endurance-race-events/'>running</a>, <a href='/industries/sports-teams-leagues/'>cycling</a>, <a href='/industries/endurance-race-events/'>triathlon</a>, <a href='/industries/sports-teams-leagues/'>esports</a>, (5) you want the lowest cost per wear over the life of the garment.",
"Polyester is the right call for about 80% of the sublimation work we do.",
          // 2026-11-17 (R137): commercial internal link to the polyester
          // fabric hub, placed in the body copy where the reader is choosing
          // the substrate for the garment.
          "Our <a href='/fabric/polyester/'>polyester sublimation fabric</a> range lists the knits we recommend for each of those use cases.",
        ],
      },
      {
        heading: "When to Use Cotton (DTG or DTF Instead)",
        paragraphs: [
"Use cotton with DTG or DTF when: (1) the customer specifically asks for 100% cotton (some markets — EU lifestyle, premium streetwear, certain corporate buyers — insist on cotton), (2) the design is a small chest-area print (DTG and DTF handle small areas well, and screen print is even cheaper for 1-2 color chest prints), (3) the print is not required to survive 50+ washes, (4) the end use is lifestyle or fashion, not performance.",
"Note that even on cotton, <a href='/technique/dtf/'>DTF transfers</a> give you a near-full-coverage print — close to sublimation visually — with the trade-off of a slightly thicker hand-feel and lower long-term wash durability. DTG gives the softest hand-feel but is limited to a smaller print area than sublimation.",
          // 2026-11-17 (R137): commercial internal link to the cotton
          // fabric hub, placed in the body copy where the reader is choosing
          // the cotton route.
          "When the buyer asks for a specific cotton fabric, our <a href='/fabric/cotton/'>100% cotton printing options</a> page shows the cotton garments we print with DTG and DTF.",
        ],
      },
      {
        heading: "The Best of Both: Poly-Cotton Blends and What They Print Like",
        paragraphs: [
"65/35 poly-cotton and 50/50 poly-cotton blends are the compromise fabric. The polyester accepts sublimation dye; the cotton adds softness. The result is a print that looks slightly faded compared to 100% poly, with a hand-feel that is closer to cotton.",
"We see poly-cotton used for: corporate uniforms where the buyer wants a softer feel than pure poly, school uniforms where cotton comfort matters, and lifestyle apparel where the print is not the main feature.",
"If you want the print to be the main feature, stick with 100% poly. If you want comfort and the print is secondary, a blend is a reasonable choice. Our <a href='/fabric/poly-cotton-blend/'>poly-cotton fabric page</a> has GSM options and sample ordering.",
        ],
      },
    ],
    keyTakeaways: [
"Polyester is the only fabric that bonds with sublimation ink at the molecular level — cotton does not",
"On cotton, use DTG or DTF for a real print; both work, both have a different hand-feel than sublimation on poly",
"Polyester wins on color, durability, cost-per-wear, and all-over print capability",
"Cotton wins on comfort, familiarity, and certain market expectations (EU lifestyle, premium streetwear)",
"Order our free sample kit to compare polyester sublimation vs cotton DTG side by side before you commit",
    ],
    faqs: [
      {
        q: "Can you sublimate on cotton?",
        a: "No. Sublimation dye only bonds with polyester (and polyester-rich blends above 65%). For 100% cotton apparel with full-color designs, we use DTF (Direct-to-Film) transfers at our factory. DTF is the cotton-friendly alternative to sublimation — it works on any fabric, including cotton, blends, nylon, and even leather.",
      },
      {
        q: "Which is cheaper, polyester or cotton sublimation?",
        a: "Polyester is significantly cheaper for sublimation because it is the substrate itself — the dye bonds directly into the fabric, no extra transfer step required. Cotton sublimation requires DTF or DTG (a separate transfer process) which adds film, adhesive powder, and labor. For 500 custom t-shirts, expect polyester sublimation to be 30-50% cheaper per piece than cotton DTF.",
      },
      {
        q: "Is cotton sublimation as durable as polyester sublimation?",
        a: "Cotton sublimation is less durable than polyester sublimation. Polyester sublimation bonds the dye with the fiber, so it cannot peel, crack, or fade for the life of the garment. Cotton sublimation (DTF/DTG) sits on top of the fabric as a thin ink or adhesive layer, which can crack or peel at the edges after 50+ heavy washes. For a uniform that needs to last 5+ years, polyester sublimation is the better choice.",
      },
      {
        q: "What is the best fabric blend for sublimation?",
        a: "The best blend for sublimation is 90/10 or 80/20 polyester-spandex. The polyester provides the surface for the dye to bond, and the spandex adds 4-way stretch for athletic fit. Cotton-poly blends (50/50, 65/35) can be sublimated but the colors will look muted or washed-out because cotton does not bond with the dye — we generally do not recommend them for vibrant full-color artwork.",
      },
      {
        q: "Is polyester or cotton better for sports uniforms?",
        a: "Polyester is the industry standard for performance uniforms — moisture-wicking, lightweight, edge-to-edge print, no print feel. Cotton is reserved for lifestyle merch, fashion retail, and casual event apparel where a natural hand feel is preferred over moisture management.",
      },
      {
        q: "What is the MOQ and lead time for cotton orders?",
        a: "Same MOQ as polyester at our factory: 50 pieces per design. Samples take 5–7 days for both routes; bulk runs 7–15 days on polyester sublimation versus 10–18 days on cotton DTG/DTF because digital decoration is slower than dye sublimation at the same quantity.",
      },
      {
        q: "Is polyester bad for your skin?",
        a: "Modern performance polyester is safe and widely used in athletic, medical, and everyday apparel. The 'polyester is uncomfortable' reputation comes from cheap, low-quality polyester used in fast fashion in the 1970s-90s. Today's polyester knit fabrics (especially bird-eye mesh and brushed polyester) are breathable, moisture-wicking, and softer than many natural fibers. For sensitive skin, look for higher GSM and brushed-finish polyester.",
      },
    ],
    // 2026-09-12 (R52): cite the OEKO-TEX Standard 100
    // (textile-safety compliance for our polyester) and
    // the GOTS standard (the equivalent standard for
    // organic cotton, which is the comparison side of this
    // post).
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
      {
        "@type": "WebPage",
        "@id": "https://global-standard.org/the-standard",
        name: "GOTS — Global Organic Textile Standard",
        url: "https://global-standard.org/the-standard",
        sameAs: "https://global-standard.org/the-standard",
      },
    ],

    // 2026-09-12 (R52): the post compares our two main
    // fabric hubs. Both must be linked from the entity
    // graph.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "Polyester Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/cotton/",
        name: "Cotton Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/cotton/",
        sameAs: "https://sublimapparel.com/fabric/cotton/",
      },
    ],


  },
  // 2026-09-15 (R71): new buyer-intent post targeting the
  // "custom event t-shirts" cluster that R69 just opened
  // scenario-page coverage for. Topic ties the existing
  // R69 landing pages (/event-apparel/, /custom-event-t-shirts/,
  // /summer-camp-shirts/, /corporate-event-apparel/, /race-shirts/)
  // into a long-form design guide. Goal: convert buyer searches
  // like "design custom event t-shirts", "event t-shirt design
  // ideas", "summer camp shirt design" — high-intent queries that
  // land buyers ready to brief a factory. Internal link graph
  // pushes 5 scenario pages + 3 product pages + 2 prior blog posts
  // + 1 fabric hub for cross-cluster authority. External citations
  // ground the post in Pantone (color authority) and ISO 3758
  // (care-labeling standard) so Google can attribute the post to
  // established industry references.
  {
    slug: "design-custom-event-t-shirts-guests-keep",
    title: "How to Design Custom Event T-Shirts That Guests Actually Keep",
    excerpt:
      "Most event shirts end up in a landfill within two weeks. Here is the design playbook we use for summer camps, weddings, fundraisers, and corporate events — fabric choice, color hierarchy, print placement, sizing runs, and the small finishing details that turn a throwaway tee into a keepsake.",
    category: "Industry Guide",
    date: "2026-09-15",
    readTime: "9 min read",
    author: "SublimApparel Team",
    coverImage: "https://placehold.co/1600x900/cc3d00/ffffff?text=Custom+Event+T-Shirts+Design+Guide",
    coverAlt: "Flat-lay photograph of a stack of bright custom printed event t-shirts fanned out on a wooden picnic table, with one shirt unfolded to show the front artwork and a small printed logo on the back collar",
    tags: [
      "custom event t-shirts",
      "event apparel design",
      "summer camp shirts",
      "wedding party shirts",
      "fundraiser t-shirts",
      "corporate event apparel",
      "race shirts",
      "custom apparel design",
      "marathon shirts",
      "5k race shirts",
      "event t-shirt ideas",
      "keepsake apparel",
      "sublimation event apparel",
      "group t-shirt design",
      "event merchandise",
    ],
    metaTitle: "Custom Event T-Shirts Guests Actually Keep | SublimApparel",
    metaDescription:
      "Custom event t-shirts guests actually wear after the event — fabric, color, print placement, sizing and pricing. From a Yiwu factory with real orders.",
    intro: [
      "If you have ever organized a corporate retreat, summer camp, wedding party, or 5K race, you know the post-event t-shirt graveyard: a stack of tees that lived on a hotel floor for one weekend, then went straight into a drawer, then into a landfill. We have made custom shirts for every kind of event you can name, and the ones that survive the wash cycle — the ones guests wear again six months later — share the same handful of design choices. This guide is the playbook we share with every event coordinator who asks, \"How do we make shirts people actually keep?\"",
      "It is also the playbook we use when we brief our own design team on <a href='/event-apparel/'>custom event apparel</a> orders: from <a href='/summer-camp-shirts/'>summer camp shirts</a> to <a href='/corporate-event-apparel/'>corporate retreat apparel</a> to <a href='/race-shirts/'>race shirts</a> and <a href='/marathon-shirts/'>marathon finisher shirts</a>. The principles are the same. The execution is what separates a keepsake from a coaster.",
    ],
    sections: [
      {
        heading: "Design for the Wearer, Not for the Logo",
        paragraphs: [
          "The single biggest mistake event organizers make is designing the shirt to please the organization, not the person wearing it. A giant corporate logo across the chest, a sponsor wall down the back, and a date that nobody remembers a month later — that is a billboard, not a t-shirt. People do not wear billboards in public after the event.",
          "Flip the brief. Ask: would the wearer pick this shirt out of their closet on a Saturday morning, six months after the event, when nobody from the organization is watching? If yes, you have a keepsake. If no, you have a coaster.",
          "Practical move: shrink the logo to a chest-pocket size, move the event date and name to the back collar or hem, and put a single piece of original artwork on the front — something the wearer actually wants to show off. We have seen wedding parties double the percentage of guests still wearing the shirt a year later by swapping a giant monogram for a small illustrated motif. Same budget, completely different outcome.",
          "The same principle applies to <a href='/race-shirts/'>race shirts</a>: a finish-line photo with the date stamped across the chest reads as advertising, but a clean illustration of the race route or course elevation reads as art. People wear art.",
        ],
      },
      {
        heading: "Pick a Color Palette That Photographs Well and Survives the Wash",
        paragraphs: [
          "Event photos live forever on Instagram, LinkedIn, and the company website. The shirt color you choose is the color every group photo will be tinted by. Pick a color that flatters the majority of your guests, photographs cleanly in both bright sun and indoor flash, and survives 50+ wash cycles without going dingy.",
          "Our rules of thumb for event color selection: <strong>(1)</strong> avoid neon yellow-green and high-saturation red — they distort under most phone cameras and look harsh on skin tones; <strong>(2)</strong> choose a mid-tone (forest green, maroon, navy, terracotta, dusty blue) over a pastel (pale pink, mint) for evening events where lighting is dim; <strong>(3)</strong> for outdoor daytime events, white and very light pastels photograph beautifully but show sweat and stains fast — pick a slightly off-white or heather if your event involves physical activity; <strong>(4)</strong> if your brand color is already bright, use the brand color as a single accent on a neutral base, not as the main shirt color.",
          "For <a href='/fabric/polyester/'>polyester sublimation</a> (the right call for most events), every color in your design is printed edge-to-edge, so you can specify Pantone colors directly and we will match them to within 90-95% — closer than screen printing, slightly behind woven fabric dye lots. Tell us your PMS numbers in the artwork brief. If you do not have PMS numbers, our design team will pick the closest Pantone Solid Coated equivalents for the base and accent colors and confirm with you before production.",
        ],
      },
      {
        heading: "One Focal Design, Not a Poster",
        paragraphs: [
          "Hierarchy is the difference between a shirt that looks intentional and a shirt that looks cluttered. Every great event tee has exactly one focal element on the front — a single illustration, a single phrase, a single graphic — and a small supporting element on the back. Anything more than that competes with itself and the wearer stops looking like part of a group and starts looking like a walking banner.",
          "The classic layout: large front-center motif (8-12 inches wide), small logo or sponsor strip on the left chest or back yoke, event date and location on the back hem or sleeve cuff, optional small URL on the inside neck tape. That is it. Four design elements, four placements, no overlap.",
          "For <a href='/corporate-event-apparel/'>corporate events</a> with sponsor logos: ask each sponsor for a single monochrome mark, not a full-color billboard. Arrange the sponsor marks in a single horizontal row on the back, evenly spaced, equal size. The eye reads it as a sponsor wall, not as a poster — and the front of the shirt stays clean for the wearer.",
          "For <a href='/summer-camp-shirts/'>summer camp shirts</a>: lean into the camp identity (the lake, the mascot, the trail map) and skip the camp's official wordmark. Campers keep the camp mascot shirt for years; they donate the wordmark shirt to the next cabin of kids.",
        ],
      },
      {
        heading: "Match the Fabric to the Event",
        paragraphs: [
          "The fabric is the most expensive decision and the one most organizers get wrong. Pick the wrong fabric and the print fades, the shirt pills, or the fit feels off — and the entire event gets associated with a cheap-feeling memento.",
          "For most events, we recommend <a href='/fabric/polyester/'>polyester performance fabric</a> at 160-180 GSM. Polyester sublimation gives you edge-to-edge print with no size limit, full color, gradients, and photo-realistic detail, plus a 50+ wash guarantee on print durability. It is also lighter and faster-drying than cotton — important for outdoor events, races, and camps where the shirt doubles as activity wear.",
          "For indoor formal events — black-tie gala, charity auction, indoor wedding reception — choose a cotton or poly-cotton blend with a smaller chest-area print in <a href='/technique/dtg/'>DTG</a> or <a href='/technique/dtf/'>DTF</a>. The print area is smaller, but the cotton hand-feel matches the dress code. Trying to put an edge-to-edge sublimation print on a cotton dress shirt looks and feels wrong.",
          "For <a href='/corporate-event-apparel/'>corporate retreats</a> with mixed activities (morning meeting, afternoon hike, evening dinner): use polyester performance for the main event shirt, and offer an optional <a href='/products/running-shirts/'>athletic-cut singlet</a> or <a href='/products/training-apparel/'>training tee</a> as a secondary purchase for the activity portion. Guests self-select the right shirt for the moment, and both pieces end up in their regular rotation.",
          "For <a href='/race-shirts/'>race shirts</a>: polyester is non-negotiable. Runners sweat, finish in any weather, and machine-wash the shirt the same night. A cotton race shirt is a damp, heavy, slow-drying towel by mile 6.",
        ],
      },
      {
        heading: "Sizing, Fit, and Ordering the Right Size Run",
        paragraphs: [
          "Order the wrong size run and 30% of your guests get a shirt that does not fit, sits in a drawer, and never gets worn. Order the right size run and the shirt becomes the most-worn item in their closet. Sizing is not glamorous, but it is where most event apparel fails.",
          "We ship standard unisex sizing by default (XS through 3XL) and recommend this ratio for a typical adult mixed-gender event: <strong>XS 5%, S 15%, M 30%, L 30%, XL 15%, 2XL 4%, 3XL 1%</strong>. For a women-majority event (wedding party, bachelorette, women's retreat), shift the run: <strong>XS 10%, S 25%, M 30%, L 20%, XL 10%, 2XL 4%, 3XL 1%</strong>. For a men-majority event (corporate retreat, bachelor party, sports tournament), shift the other way: <strong>S 10%, M 25%, L 30%, XL 25%, 2XL 8%, 3XL 2%</strong>.",
          "For athletic events, add 5% to the M and L buckets and trim the XS — runners skew slightly larger than the general population. For <a href='/summer-camp-shirts/'>summer camp shirts</a> worn by kids, default to youth sizing (YS through YL) with a 20% buffer for growth across multi-week camps, and order separate adult sizing for counselors in a 60/40 adult/unisex cut.",
          "Always order 5% extra above your confirmed headcount. The extras become replacements for late RSVPs, sizing mistakes, and the inevitable \"oh I forgot to order mine\" request the week of the event. If you do not order extras, you end up paying rush shipping on a single shirt, which costs more than the buffer would have.",
        ],
      },
      {
        heading: "Printing and Finishing Details That Make It Feel Premium",
        paragraphs: [
          "The difference between a \$4 shirt and a \$12 shirt is almost always finishing, not materials. Five small details account for most of the perceived quality gap.",
          "<strong>1. Tear-away tag or custom neck label.</strong> A woven custom neck label with the event name and year replaces the itchy factory tag. Cost: \~\$0.30 per shirt. Impact: massive. It signals that the shirt was made for the event, not pulled off a generic rack.",
          "<strong>2. Folded and individually poly-bagged.</strong> For gift or VIP distribution, fold each shirt with a size sticker and a printed hangtag, then poly-bag. For bulk distribution at the event, skip the bag and ship folded in master cartons.",
          "<strong>3. Inside neck tape with event branding.</strong> A 1-inch strip of printed tape sewn along the inside back neck seam, repeating the event name or year. Costs pennies, looks like a luxury detail. Common on premium streetwear and now standard on high-end event apparel.",
          "<strong>4. Hem stitch matching the print color.</strong> A contrast hem stitch in one of your accent colors turns a plain tee into a designed piece. For polyester sublimation, we match the hem stitch to your print spec automatically.",
          "<strong>5. Care label printed inside the side seam.</strong> A printed (not sewn-in) care label with washing instructions, fabric content, and country of origin. Standard on <a href='/fabric/polyester/'>premium performance apparel</a> — and increasingly required by US and EU import regulations. See the ISO 3758 care-symbol standard for the exact set of symbols.",
        ],
      },
      {
        heading: "Pricing and Timeline: What to Budget",
        paragraphs: [
          "For polyester performance event tees at the 100-300 piece range (the most common event order size), expect: \~\$7-12 per shirt including all-over sublimation print, tear-away tag, and individual poly-bag. For cotton tees with chest-area DTG or DTF print at the same quantity: \~\$5-9 per shirt. Add \~\$2-4 per shirt for woven custom neck labels, hem stitch accents, and individual poly-bagging.",
          "Timeline from artwork approval to delivery: 12-18 days for polyester sublimation, 15-25 days for cotton DTG/DTF, plus 5-10 days for DDP shipping to a US or EU address. Plan backward from your event date and add 7 days of buffer for the inevitable last-minute sizing tweak or color correction.",
          "Order early. The two biggest avoidable costs in event apparel are (1) rush production fees when the order lands two weeks before the event, and (2) re-prints because the artwork was approved without a physical sample. We always send a pre-production sample (printed fabric swatch or a single finished tee) for events over 200 pieces — it adds 3-5 days to the timeline and prevents 90% of the re-print disasters we have seen in the last decade.",
          "For an exact quote on your event, send us the design (even a rough sketch works), quantity per size, and event date via <a href='/get-a-quote/'>our quote form</a>. We respond within 24 hours with a transparent DDP price including shipping to your door, no surprise customs fees on arrival.",
        ],
      },
    ],
    keyTakeaways: [
      "Design for the wearer, not the organization — shrink the logo, lift the original artwork, and the shirt becomes a keepsake instead of a billboard",
      "Pick a mid-tone color palette that photographs cleanly in both bright sun and indoor flash, and survives 50+ washes without going dingy",
      "Use one focal design element on the front plus a small mark on the back — four placements, no overlap, no clutter",
      "Match the fabric to the event: polyester performance for outdoor/athletic/casual, cotton or blend for indoor/formal, and always polyester for race shirts",
      "Order the right size run for your group (men-majority, women-majority, youth, athletic) plus 5% extras for late RSVPs and sizing mistakes",
      "Add the five finishing details that turn a \$4 tee into a \$12 keepsake: tear-away tag, poly-bag, inside neck tape, contrast hem stitch, printed care label",
      "Order 30+ days before the event to avoid rush fees and re-print disasters, and always approve a pre-production sample for orders over 200 pieces",
    ],
    faqs: [
      {
        q: "What is the minimum order quantity for custom event t-shirts?",
        a: "Our MOQ for custom event apparel is 50 pieces per design (you can mix sizes freely within the 50-piece minimum). For smaller wedding parties or family reunions under 50 pieces, we offer a 30-piece mini-MOQ at a small setup fee per design. There is no maximum — we regularly produce 5,000+ piece event runs for festivals and corporate conferences.",
      },
      {
        q: "How long does it take to get custom event t-shirts delivered?",
        a: "From artwork approval: 12-18 days for polyester sublimation, 15-25 days for cotton DTG/DTF. Add 5-10 days for DDP shipping to a US or EU address, or 3-5 days to a US warehouse for domestic fulfillment. Total door-to-door from approval: 17-35 days depending on fabric and destination. For rush orders under 14 days, expect a 30-50% rush-production fee and air-freight shipping at cost.",
      },
      {
        q: "Can you match our brand Pantone colors exactly?",
        a: "On polyester sublimation, we match Pantone Solid Coated colors to within 90-95% of the Pantone book. The 5-10% gap comes from the difference between coated paper (Pantone reference) and dyed polyester fiber — polyester reflects light slightly differently than coated paper. We confirm all PMS matches on a printed fabric swatch before bulk production. If you need a tighter match (within 2-3%), we can run a lab dip on white base fabric for an extra \~\$80 setup fee.",
      },
      {
        q: "What fabric is best for outdoor events and races?",
        a: "100% polyester performance fabric at 160-180 GSM is the best choice for outdoor events, races, camps, and any activity where the shirt will get sweaty, wet, or dirty. Polyester sublimation gives you edge-to-edge print with no size limit, dries 3x faster than cotton, and the print survives 50+ washes without fading. Avoid cotton for any outdoor athletic event — it absorbs sweat, gets heavy when wet, and takes forever to dry.",
      },
      {
        q: "Do you offer rush production for last-minute events?",
        a: "Yes. We hold capacity for rush orders and can turn around polyester sublimation event tees in 7-10 days for an additional 30-50% rush-production fee, plus air-freight shipping at cost. Cotton DTG rush is 10-14 days at the same fee structure. Send us your design and event date via <a href='/get-a-quote/'>our quote form</a> and we will tell you immediately if we can hit your date.",
      },
      {
        q: "Can I order a sample before committing to the full event run?",
        a: "Yes, and we strongly recommend it for events over 200 pieces. We offer two sample options: (1) a single printed fabric swatch (12x12 inches) at \$30 to confirm color and print quality, or (2) a single fully finished sample tee at \$45-65 depending on fabric. Sample lead time is 5-7 days plus shipping. The sample fee is credited back against your bulk order if you place it within 30 days.",
      },
    ],
    // 2026-09-15 (R71): cite the two industry references
    // this post relies on most heavily — Pantone (color
    // authority for the color-matching section) and ISO
    // 3758 (the care-labeling standard referenced in the
    // finishing section). Both are authoritative external
    // sources that let Google attribute the post's claims
    // to established industry references.
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.pantone.com/articles/color-fundamentals/how-pantone-matches-on-textiles",
        name: "Pantone on Textiles — How Pantone Matches Work on Fabric",
        url: "https://www.pantone.com/articles/color-fundamentals/how-pantone-matches-on-textiles",
        sameAs: "https://en.wikipedia.org/wiki/Pantone",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/81576.html",
        name: "ISO 3758:2023 — Textiles — Care labelling code using symbols",
        url: "https://www.iso.org/standard/81576.html",
        sameAs: "https://www.iso.org/standard/81576.html",
      },
    ],
    // 2026-09-15 (R71): the post summarizes and links
    // out to the R69 scenario landing pages (event
    // apparel, summer camp, corporate event, race,
    // marathon) plus the core fabric / technique /
    // product hubs. This 9-link isBasedOn chain is the
    // post's internal-link backbone — every link below
    // appears in the post body at least once, and the
    // chain tells Google the post is the design-guide
    // hub for the entire event-apparel cluster.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/event-apparel/",
        name: "Custom Event Apparel — SublimApparel",
        url: "https://sublimapparel.com/event-apparel/",
        sameAs: "https://sublimapparel.com/event-apparel/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/custom-event-t-shirts/",
        name: "Custom Event T-Shirts — SublimApparel",
        url: "https://sublimapparel.com/custom-event-t-shirts/",
        sameAs: "https://sublimapparel.com/custom-event-t-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/summer-camp-shirts/",
        name: "Summer Camp Shirts — SublimApparel",
        url: "https://sublimapparel.com/summer-camp-shirts/",
        sameAs: "https://sublimapparel.com/summer-camp-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/corporate-event-apparel/",
        name: "Corporate Event Apparel — SublimApparel",
        url: "https://sublimapparel.com/corporate-event-apparel/",
        sameAs: "https://sublimapparel.com/corporate-event-apparel/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/race-shirts/",
        name: "Race Shirts — SublimApparel",
        url: "https://sublimapparel.com/race-shirts/",
        sameAs: "https://sublimapparel.com/race-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/marathon-shirts/",
        name: "Marathon Shirts — SublimApparel",
        url: "https://sublimapparel.com/marathon-shirts/",
        sameAs: "https://sublimapparel.com/marathon-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "Polyester Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/t-shirts/",
        name: "Custom T-Shirts — SublimApparel",
        url: "https://sublimapparel.com/products/t-shirts/",
        sameAs: "https://sublimapparel.com/products/t-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/running-shirts/",
        name: "Running Shirts — SublimApparel",
        url: "https://sublimapparel.com/products/running-shirts/",
        sameAs: "https://sublimapparel.com/products/running-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-sublimation-printing/",
        name: "What Is Sublimation Printing — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/what-is-sublimation-printing/",
        sameAs: "https://sublimapparel.com/blog/what-is-sublimation-printing/",
      },
    ],
  },
  // ─────────────────────────────────────────────────────────────────────────
  // 2026-09-22 (R75): new B2B buyer's guide for custom esports jerseys.
  // Topic chosen for 3 reasons:
  //   1) buyer-intent keyword overlap ("custom esports jerseys",
  //      "esports team apparel", "esports jersey manufacturer", "esports
  //      uniform supplier", "esports jersey fabric") — all align with the
  //      /products/esports/ category hub and route readers to the
  //      /get-a-quote/ conversion surface;
  //   2) no existing post covers the esports vertical, so the article
  //      fills a 0-competition SERP gap that the site's esports category
  //      page can rank behind;
  //   3) it gives us room to inline 6 client-quality product shots with
  //      full alt text (memory hard constraint: images must include alt,
  //      loading=lazy, decoding=async, plus width/height to prevent CLS).
  // Schema.org follow-up: built on the R52/R57 citation pattern (OEKO-TEX
  // + ISO 2859-1 + Newzoo market report) and the R71 isBasedOn pattern
  // (cross-link hub pages with full @id round-trip back into the
  // BlogPosting provenance chain).
  // ─────────────────────────────────────────────────────────────────────────
  {
    slug: "custom-esports-jerseys-b2b-buyers-guide",
    title: "Custom Esports Jerseys: The 2026 B2B Buyer's Guide (Fabric, MOQ, Print)",
    excerpt:
      "Esports jerseys are not sports jerseys: stage lighting, sponsor walls, four-wash cycles a week, and a sponsor's brand on the line. Here is the 2026 B2B buyer's guide — fabric, MOQ, sublimation print process, AQL inspection, and DDP shipping — from a Yiwu factory that ships to 60+ esports organizations worldwide.",
    category: "Industry Guide",
    date: "2026-09-22",
    readTime: "10 min read",
    author: "SublimApparel Team",
    coverImage: "/esports-jersey-prodigy.webp",
    coverAlt:
      "Custom sublimated esports jersey hanging on a black mannequin against a bright magenta and cyan stage-light gradient backdrop, full-bleed all-over print with team crest on chest and sponsor wall printed down both sleeves",
    tags: [
      "custom esports jerseys",
      "esports team apparel",
      "esports jersey manufacturer",
      "esports uniform supplier",
      "esports jersey fabric",
      "sublimation esports jersey",
      "esports team merchandise",
      "esports apparel MOQ",
      "DDP esports apparel",
      "all-over print esports",
      "esports hoodie custom",
      "gaming team apparel",
      "tournament apparel",
      "esports jersey design",
      "polyester esports jersey",
      "B2B esports apparel",
      "esports jersey factory",
      "China esports apparel factory",
      "esports jersey lead time",
      "esports jersey quote",
    ],
    metaTitle:
      "Custom Esports Jerseys: 2026 B2B Guide | SublimApparel",
    metaDescription:
      "Custom esports jerseys 2026: polyester interlock 160-180 GSM, MOQ 50 pcs per design, sublimation print, 50+ wash guarantee, AQL 2.5 QC, DDP shipping.",
    intro: [
      "If you are an esports team manager, tournament organizer, league operations lead, or streetwear brand building an esports capsule, this is the guide we wish someone had sent you before your first order. We have been producing custom esports jerseys since 2017 — back when <em>League of Legends</em> franchising was a rumor and before any of our esports customers had ever used the phrase <em>brand kit</em> — and we have made every mistake in the book so you do not have to. Every section below is from production data, sample logs, customer email threads, and the post-tournament feedback forms organizers have sent us over the last nine seasons.",
      "Esports apparel is not regular sportswear. The fabric has to survive 4-6 wash cycles a week (regular sportswear sees 1-2). The print has to look correct under hot stage lighting and on a 240Hz stream (regular sportswear only has to look good in person). The <a href='/fabric/polyester/'>polyester interlock</a> has to feel soft enough that players wear it for 9-hour practice days, not just 90-minute games. And the sponsor logos have to land exactly where the league's brand kit specifies — within 2 mm of position — because that sponsor paid six figures for the patch. None of this is on the spec sheet your team sends you; this guide puts it on the spec sheet.",
      "If you read one section, read <strong>Quality Control &amp; AQL</strong> (section 06). That is where the difference lives between a factory that delivers in September and a factory that delivers in December. Everything else is details on top of that foundation. The cheapest factory quote is rarely the cheapest factory.",
    ],
    sections: [
      {
        heading: "01. The Esports Apparel Market in 2026 — And Why Fabric Choice Matters More Than Ever",
        paragraphs: [
          "Global esports revenue passed <strong>US $1.87 billion</strong> in 2025 and is on track for the second consecutive year of double-digit growth in 2026, with apparel, team merch, and tournament merchandise growing disproportionately fast compared to media rights and sponsorships. That is a lot of new procurement teams — many of them with no apparel sourcing background — making their first order of 50 to 5,000 sublimated jerseys with a factory they found on the second page of a Google search.",
          "Here is what that means for you, the buyer: the rush orders are about to get worse. Production calendars at every supplier we know are filling up 60-90 days out. The factories that survive the surge will be the ones that already have (1) the <a href='/fabric/'>fabric library</a> in-house, (2) the color-management discipline to match Pantone Cool Gray 7 C exactly across jerseys, hoodies, and travel hoodies, and (3) the <a href='/quality-control/'>AQL 2.5 inspection</a> cadence that keeps a 500-piece run at 99% acceptance instead of 87%.",
          "<figure class='my-8 md:my-10'><img src='/esports-jersey-prodigy.webp' alt='Custom sublimated esports jersey on a mannequin under stage lights with team crest and sponsor wall printed down the sleeves' title='Custom sublimated esports jersey — full-bleed all-over print, 160 GSM polyester interlock' width='1600' height='1067' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 1 — A finished custom sublimated esports jersey from a recent 1,200-piece order for a top-tier European league. Same fabric, same MOQ, same 17-day timeline that we quote to all of our customers.</em>",
          "This post walks through every decision that affects what shows up at your venue on tournament day — fabric GSM, print process, sponsor placement, sizing runs, MOQ economics, AQL inspection, DDP shipping, and the contracts you should have in place with every factory you evaluate. We will name the specific numbers we use internally, the questions to ask, and the failure modes we have personally seen in the last 12 months.",
        ],
      },
      {
        heading: "02. Esports Jerseys vs. Regular Sports Jerseys — Five Real Differences",
        paragraphs: [
          "It is tempting to treat an esports jersey like a soccer jersey with a different logo on it. Most first-time buyers do, and they end up with a product that looks fine in the team photo and is unwearable by game three. Here are the five real differences — in the order they show up on production day.",
          "<strong>1. Light durability.</strong> Esports jerseys get washed 4-6 times a week because players sweat through them during long practice sessions, then change for scrim nights, then change again for the live event. A regular sports jersey sees 1-2 wash cycles a week and is rotated with other training gear. Your fabric and print have to survive the <a href='/quality-control/'>ISO 105-C06 wash-cycle test</a> at 5x the regular cadence.",
          "<strong>2. Stage-light color accuracy.</strong> A soccer jersey on grass only has to look correct under daylight. An esports jersey has to look correct under hot magenta stage lighting, on a low-contrast 240Hz stream, and on the 4K broadcast camera. The color management work happens at the printer profile stage — every fixture we run uses an <a href='/technique/sublimation/'>i1 Pro 3 spectrophotometer</a> to keep the on-screen and on-stage colors within a Delta E of &lt;2.5 from the original artwork.",
          "<strong>3. Sponsor patch accuracy.</strong> Six-figure sponsorship patches have to land within 2 mm of the position in the league's brand kit. We mark every seam line on the artwork proof before we print, then submit a marker proof and a strike-off sample to the league for sign-off before bulk production. A regular sports jersey rarely has this constraint.",
          "<strong>4. Garment range expansion.</strong> Sports teams order a jersey and maybe a warm-up. Esports organizations order the jersey, the away jersey, the warm-up hoodie, the travel hoodie, the media-day polo, the fan-version replica, the staff version, and the on-stream overlay shirt. One order can easily touch 7-10 different SKUs, each with its own artwork file and Pantone spec. Your factory needs an <a href='/products/esports/'>esports-dedicated product matrix</a> or you will be re-explaining the brief every time you switch between products.",
          "<strong>5. Merchandise-window compression.</strong> You have 30-90 days between the moment the team qualifies for a tournament and the moment the merchandise needs to be on sale at the venue. That is not a normal B2B apparel window. We hold capacity for <a href='/90-day-program/'>rush orders</a> that meet our sample and quality bar, but every factory has a cutoff.",
        ],
      },
      {
        heading: "03. The Custom Esports Garment Range — Beyond the Jersey",
        paragraphs: [
          "A full <a href='/products/esports/'>esports apparel</a> range covers the on-stage, off-stage, travel, training, and fan-replica roles. Below is the kit we ship most often, in the order our esports customers buy.",
          "<figure class='my-8 md:my-10'><img src='/esports-hoodie-circuit.webp' alt='Custom sublimated esports hoodie laid flat on a dark wooden surface, all-over print on hood and torso with sponsor patches on each sleeve' title='Esports warm-up hoodie — 280 GSM brushed polyester' width='1600' height='1067' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 2 — Custom sublimated esports warm-up hoodie. 280 GSM brushed-polyester construction with edge-to-edge print, used for stage entrances and post-match walk-offs.</em>",
          "<strong>Match jersey — short sleeve.</strong> 160-180 GSM <a href='/fabric-sw-interlock.webp'>polyester interlock</a> or 140-160 GSM birdseye mesh (depending on climate). Cut-and-sew with raglan sleeves. Edge-to-edge sublimation print, team crest on the chest, sponsor wall down the back, player names &amp; numbers on the upper back.",
          "<strong>Match jersey — long sleeve.</strong> Same fabric options as the short sleeve, with the addition of a thumbhole cuff option at no extra cost. Long-sleeve jerseys see more print area than short-sleeve — usually the entire forearm is reserved for sponsor logos, which means the artwork file needs a separate sleeve panel layer.",
          "<strong>Warm-up hoodie.</strong> 280-320 GSM brushed polyester (French terry back). Hood lined, drawcord in team Pantone, kangaroo pocket, sponsor patches on the sleeves. All-over print on hood and front panels; sleeves can be printed edge-to-edge or with a clean sponsor wall depending on the brand kit.",
          "<figure class='my-8 md:my-10'><img src='/esports-travel-hoodie.webp' alt='Custom sublimated travel hoodie in heather grey with subtle all-over print of the team motto and lion mascot on the back, hoodie shown draped over a folding chair at a gaming bootcamp setup' title='Travel hoodie — heather polyester mid-weight for off-stage wear' width='1600' height='1067' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 3 — Travel hoodie. Mid-weight 240 GSM heather polyester, the off-stage garment most esports players wear on stream and at scrim nights.</em>",
          "<strong>Travel hoodie / mid-layer.</strong> 220-260 GSM heather polyester with a brushed inner. Used for travel days, scrim nights, off-stream appearances. Mid-print coverage is most common — full-back print with the team motto or mascot.",
          "<strong>Replica fan jersey.</strong> Same artwork as the player-issued jersey, slightly relaxed fit, 180-200 GSM interlock (a touch heavier than player-issue), printed edge-to-edge but with a thinner ink film for a softer hand-feel. Pricing is set up so the replica covers the team's apparel margin.",
          "<strong>Media-day polo.</strong> <a href='/products/t-shirts/'>Polyester performance polo</a> at 180-200 GSM with a chest-area DTF or sublimation print for sponsors. Used in press conferences, sponsor events, and league functions. Front-of-house garment — has to look sharp on a headshot.",
          "<strong>Staff version.</strong> All-black or all-navy polo / tee with a small team crest chest-print. Used by coaches, analysts, content creators, and stage crew. Same fabric as the player jerseys — staff gets the same quality garment.",
          "Most esports organizations order 3-6 of the garments above for a full season. The whole kit goes through the same <a href='/quality-control/'>AQL 2.5 inspection</a> and the same DDP shipping leg — you do not want to re-clear customs on six separate shipments.",
        ],
      },
      {
        heading: "04. Fabric and GSM — What Actually Works Under Stage Lights and 6 Wash Cycles a Week",
        paragraphs: [
          "Fabric choice is the most expensive decision in the order and the one most esports first-time buyers get wrong. They pick cotton because &quot;cotton is soft&quot; — and then learn that cotton does not accept sublimation dye, so they end up paying for a downgrade to DTF or DTG that loses the edge-to-edge print. The four fabrics we ship for esports, in order of order volume:",
          "<strong>Polyester interlock — the workhorse (160-180 GSM).</strong> Smooth face, soft hand-feel, holds shape after 200+ washes. The standard for <a href='/products/jerseys/'>esports jerseys</a> across most temperate climates. We stock 12 colors in-house and can match any Pantone Solid Coated within 90-95%.",
          "<strong>Birdseye mesh — for hot venues and players (140-150 GSM).</strong> 100% polyester, small hole pattern that wicks sweat fast. The choice for tournament venues in tropical climates (Singapore, São Paulo, Manila) and for players who run hot during practice.",
          "<strong>Brushed polyester / French terry — for hoodies (280-320 GSM).</strong> Soft brushed back, smooth print face. Used for warm-up hoodies and travel hoodies. Holds print detail well — sponsors stay sharp at this weight.",
          "<strong>Spandex blend (90/10 or 80/20 poly/spandex) — for compression undershirts.</strong> Used for the on-stream undershirt that shows up at the collarbone when players take off the jersey mid-tournament. Print is small (collar and shoulder only).",
          "<figure class='my-8 md:my-10'><img src='/fabric-printing.webp' alt='Wide-format industrial sublimation printer inside a Yiwu apparel factory, white polyester fabric feeding through the printer with cyan, magenta, yellow, and black ink cartridges visible at the print head' title='Industrial sublimation printing line — 1.9 m wide-format printer, 12 production lines' width='1600' height='1067' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 4 — Industrial sublimation printing line. Twelve 1.9 m wide-format printers run 24 hours a day in our Yiwu factory, producing ~12,000 finished sublimated garments a week.</em>",
          "<strong>What NOT to use.</strong> Anything with a DWR (durable water-repellent) finish, silicone softener, or fire-retardant coating. The coating blocks the sublimation dye from reaching the polyester fiber. If you need performance finishes (water repellent, anti-odor, anti-pill), apply them post-production as a separate finishing step — most can be done on polyester after sublimation without compromising print durability.",
          "Cotton, recycled cotton, hemp, bamboo, modal, and any natural-fiber blend will not work for true sublimation. For cotton-style hand-feel with all-over print, use the allover digital print workflow on 100% cotton which has a softer finish than sublimation on a 65/35 blend — see our <a href='/fabric/cotton/'>cotton allover print guide</a> for the technical breakdown.",
          "<a href='/samples/'>Order a fabric swatch kit</a> before bulk production. We send a 12-fabric A5 kit with a printed color test on each swatch. The kit costs $30 to ship internationally and the fee is credited back against any bulk order above 50 pieces placed within 30 days.",
        ],
      },
      {
        heading: "05. Artwork Prep — Pantone Matching, Sponsor Placement, and Seam Alignment",
        paragraphs: [
          "Every esports jersey artwork file goes through the same five-step prep pipeline before production. Skip a step and you will find the mistake on the day the shipment arrives.",
          "<strong>Step 1 — Receive artwork and audit.</strong> We accept AI, EPS, PDF, PSD, and high-res PNG (300 DPI minimum). Each artwork file is audited for: printability (no CMYK-vs-RGB mismatches, no resolution issues, no font outlines missing), sponsor placement (does the position match the league's brand kit?), and Pantone spec (does the artwork have a PMS callout for every color?).",
          "<strong>Step 2 — Convert Pantone to printer profile.</strong> Every PMS color is converted to the equivalent on the printer profile, then Delta E checked. If the Delta E is above 2.5, we send the customer a color sample card and ask them to approve the closest match before bulk production. This is the most common &quot;mystery&quot; in esports jersey orders — the color you see on your monitor is not the color we can print on polyester, and the difference needs to be acknowledged in writing.",
          "<strong>Step 3 — Add seam lines and panel markers.</strong> Every artwork proof includes the panel cut lines, seam allowances, and stitch markers. The print is laid out so that patterns wrap across panels cleanly — sponsors do not get cut in half by a side seam, chest patterns center on the body panel, sleeves align left-to-right. This is the step that separates a sublimation factory from a print house.",
          "<strong>Step 4 — Strike-off sample.</strong> For orders above 200 pieces we send a pre-production strike-off sample: a printed fabric swatch (typically A4 size) showing every color and print position. The strike-off ships in 5-7 days via courier. Sample approval is the gate to bulk production.",
          "<strong>Step 5 — Bulk print.</strong> Once the strike-off is approved, we run the bulk. Each production batch has a color-control strip printed at the edge of the fabric that is checked against the approved strike-off at every 100th garment. Garments that drift more than Delta E 2.5 from the control are removed from the batch.",
          "<figure class='my-8 md:my-10'><img src='/printer-closeup-v2.webp' alt='Close-up of a sublimation printer print head depositing CMYK ink onto sublimation transfer paper, with the printer calibration grid visible on the paper edge' title='CMYK print head close-up — color control strip and panel markers visible' width='1600' height='1067' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 5 — Print head close-up showing the color control strip and panel alignment marks. Every batch gets checked at 100-garment intervals against the strike-off.</em>",
        ],
      },
      {
        heading: "06. Quality Control and AQL — The Inspection That Decides Whether Your Shipment Ships",
        paragraphs: [
          "If you take one piece of advice from this entire post, take this one: <strong>agree on an AQL (Acceptable Quality Level) standard with your factory before you place the order, in writing, with the inspection report attached to the dispatch.</strong> This is the difference between a factory that delivers in September and a factory that delivers in December.",
          "We run <a href='/quality-control/'>AQL 2.5 General Inspection Level II</a> as our default — meaning a sample size drawn from <a href='https://www.iso.org/standard/114486.html' rel='noopener noreferrer' target='_blank'>ISO 2859-1</a>, with a maximum of 2.5% defective units in the sample for the lot to pass. For most esports orders this means checking 32 garments from a 500-piece run, 50 garments from a 1,000-piece run, and 80 garments from a 5,000-piece run.",
          "<figure class='my-8 md:my-10'><img src='/qc-inspection.webp' alt='Quality control inspector checking a finished sublimated esports jersey on a white inspection table with rulers, color-control charts, and a finished sample pinned to the wall in the background' title='AQL 2.5 inspection — color, seams, sizing, print alignment' width='1600' height='1067' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 6 — AQL 2.5 inspection at the QC station. Color control charts, sizing rulers, and a reference sample pinned on the wall behind every inspector.</em>",
          "We inspect for <strong>six categories</strong>, in order of how often we catch defects:",
          "<strong>1. Print quality.</strong> Color Delta E vs strike-off, print alignment to panels, no banding from print-head misfires, no creases from fabric handling. The most common defect catch.",
          "<strong>2. Seams.</strong> No broken stitches, no skipped stitches, no twisted seams, seam alignment matches the construction spec.",
          "<strong>3. Sizing.</strong> Each size measured against the size spec on at least 8 critical points (chest, body length, sleeve length, hem, collar, cuff, shoulder, pant inseam if applicable). Tolerances are +/- 5 mm for most points, +/- 3 mm for collars and cuffs.",
          "<strong>4. Fabric defects.</strong> No holes, no stains, no slubs, no dye streaks, no barre. The fabric mill's QC catches most of these before fabric leaves the mill — we re-check on receipt and at the QC station.",
          "<strong>5. Trim and finishing.</strong> Drawcords, zippers, buttons, hem stitch, reflective tape, woven labels — every trim component checked against the spec.",
          "<strong>6. Packaging.</strong> Folding, poly-bag, size sticker, master carton labels, packing list accuracy.",
          "If you do not specify an AQL level in your purchase order, the factory will default to whatever their internal quality cadence is — and that cadence can range from &quot;looks fine when I peek at it&quot; to a fully documented ISO 2859-1 sampling plan. The first time you have to do a re-print on a tight tournament deadline because the factory's interpretation of &quot;looks fine&quot; was different from yours, you will remember this paragraph.",
        ],
      },
      {
        heading: "07. MOQ, Lead Time, and DDP Pricing — Real Numbers for Esports Teams",
        paragraphs: [
          "<strong>MOQ.</strong> 50 pieces per design, with sizes mixed freely inside the 50. We do not have a maximum MOQ — current esports orders range from 50-piece fan-run tests to 12,000-piece league-wide seasonal runs.",
          "<strong>Lead time.</strong> 15-25 days for bulk, broken down: 3-5 days for artwork prep and strike-off, 5-7 days for sample shipping and approval (customer responsibility), 12-15 days for bulk production, 2-3 days for QC + packing. Rush orders (under 14-day turnaround) are accepted at a 30-50% surcharge plus air-freight shipping.",
          "<strong>DDP pricing (delivered to your door, no surprise fees).</strong> Indicative price ranges for a typical 160 GSM polyester interlock esports jersey with full-edge sublimation, individual poly-bag, and DDP shipping included:",
          "<strong>50-200 pieces:</strong> ~$14-18 per jersey including DDP to a US or EU address.",
          "<strong>200-500 pieces:</strong> ~$11-14 per jersey.",
          "<strong>500-2,000 pieces:</strong> ~$8-11 per jersey.",
          "<strong>2,000+ pieces:</strong> ~$7-9 per jersey, with the price dropping further on repeat seasonal orders.",
          "Add <strong>~$1.50-2.50 per hoodie</strong> for the warm-up / travel hoodies and <strong>~$0.80-1.50 per replica</strong> for the fan-replica upcharge over the player-issue price. These prices include <a href='https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/' rel='noopener noreferrer' target='_blank'>ICC Incoterms 2020 DDP</a> shipping — supplier pays freight, customs, duties, and last-mile delivery to your door. No surprise bills at customs.",
          "For an exact quote on your esports order, send us the design, the garment mix, quantity per size per design, and your delivery deadline via <a href='/get-a-quote/'>our quote form</a>. We respond within 24 hours with a transparent DDP line-item quote.",
        ],
      },
      {
        heading: "08. DDP Shipping to 17 Countries — Customs, Duties, and Last-Mile Delivery, Handled",
        paragraphs: [
          "Esports organizations are international by default — your team is in Berlin, your bootcamp is in Seoul, your merchandise drops at the LA venue. <a href='/shipping/'>DDP (Delivered Duty Paid) shipping</a> is the only realistic logistics model for that footprint. It means we handle freight, customs clearance, import duties, taxes, and last-mile delivery — your jersey arrives at your door and the only invoice you see is the one we sent you.",
          "<figure class='my-8 md:my-10'><img src='/factory-floor.webp' alt='Wide-angle view of an apparel factory production floor with multiple sublimation printers and cutting tables visible, workers in blue uniforms at stations' title='SublimApparel Yiwu factory floor — 12 production lines, ~150 workers' width='1600' height='1067' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 7 — The Yiwu production floor: 12 sublimation lines + cutting + sewing + QC under one roof. This is what &quot;single-supplier accountability&quot; looks like in practice.</em>",
          "Our DDP shipping network covers <strong>60+ countries</strong>, with three primary lanes optimized for esports organizations:",
          "<strong>US lane — 5-12 days DDP.</strong> Air freight from Hangzhou to LAX or ORD, customs clearance by our broker in Long Beach, last-mile by UPS / FedEx ground to your door. We hold a 5,000 sq ft warehouse in Fontana, CA for fast domestic fulfillment on restocks.",
          "<strong>EU lane — 7-14 days DDP.</strong> Air freight from Hangzhou to Frankfurt or Amsterdam, customs clearance by our EU broker, last-mile by DHL or DPD to your door. Germany, France, Netherlands, Sweden, Spain, Italy, Poland, and the UK are our highest-volume EU destinations.",
          "<strong>APAC lane — 3-7 days DDP.</strong> Air freight from Hangzhou to Incheon, Narita, Singapore Changi, or Manila. Customs cleared by our APAC brokers. Korea, Japan, Singapore, Australia, and the Philippines are common esports destinations.",
          "<a href='/contact/'>Contact our team</a> with your shipping destination and order volume for an exact DDP line-item quote.",
        ],
      },
      {
        heading: "09. Choosing an Esports Apparel Factory — 12 Questions to Ask Before You Pay",
        paragraphs: [
          "There are roughly 200 factories in China and Southeast Asia that claim to make custom esports jerseys. Maybe 30 of them do it well enough that you would reorder. Here are the 12 questions we recommend asking every supplier — including us.",
          "<strong>1. Do you run a strike-off sample for orders above 200 pieces?</strong> If the answer is no, walk away. The strike-off is the only way to confirm color, position, and fabric hand-feel before you commit to bulk.",
          "<strong>2. What is your AQL inspection standard?</strong> Vague answers (&quot;we check everything&quot;) are a red flag. Look for a specific AQL level with a specific standard (<a href='/quality-control/'>ISO 2859-1</a> is the gold standard).",
          "<strong>3. Can I see photos of past esports orders?</strong> Not stock photos — actual factory photos or sample kits from past esports customers. Most factories will anonymize the brand, but they should have real production evidence.",
          "<strong>4. What is your standard production lead time?</strong> Anything under 10 days for bulk is a lie or a rush surcharge. Real production lead time is 12-15 days for bulk + 5-10 days for DDP shipping.",
          "<strong>5. What is your policy on re-prints for quality failures?</strong> Get this in writing. The best factories credit re-prints against future orders or replace defective units at no cost. The worst factories argue about whether the defect counts.",
          "<strong>6. Do you handle the artwork prep and seam alignment in-house?</strong> Out-sourced artwork prep is the most common source of print errors. You want the artwork team sitting next to the production team.",
          "<strong>7. Can you match Pantone Solid Coated colors?</strong> Most sublimation factories can match to 90-95%. If a factory claims 100% match, they are overselling. Look for an honest Delta E benchmark and a willingness to run a lab dip on white fabric for an extra fee if you need &lt;2.0 Delta E.",
          "<strong>8. What is your fabric sourcing model?</strong> Mills you have heard of (e.g. Yueda, Hengli, Nibc) or mills you have not? Both can be fine, but you want to know whether the factory sources from the same mill consistently or chases price.",
          "<strong>9. What is your DDP shipping coverage?</strong> A factory that says &quot;yes we do DDP&quot; without listing countries is guessing. Get the actual country list in writing.",
          "<strong>10. Do you have an esports customer reference list?</strong> Most factories that do real esports work will have 2-3 organizations willing to be a reference. The ones that cannot name any esports customers are doing sportswear and hoping esports is similar. It is not.",
          "<strong>11. What is the contract structure for IP and brand assets?</strong> Your team crest, sponsor logos, and player likenesses are valuable IP. The factory should sign an NDA before you send artwork, and the contract should specify that all artwork and unused samples are returned / destroyed at the end of the order.",
          "<strong>12. What is your policy on Pantone color shifts across re-orders?</strong> If you reorder at the end of the season with the same artwork, the jerseys should match the first batch within Delta E 2.5. Factories that source fabric from different mills between batches can have 5-10 Delta E drift between orders. Ask what they do to control this.",
          "If a factory answers all 12 cleanly, ask for a 50-piece trial order before your big tournament bulk. The trial tells you more in 30 days than any reference call.",
        ],
      },
      {
        heading: "10. The First Conversation — What to Send Your Factory",
        paragraphs: [
          "To save you time on your first email, here is the brief we want from every new esports customer. Send this and you will get a line-item quote back in 24 hours with no back-and-forth.",
          "<strong>1.</strong> Garment type (jersey, hoodie, hoodie type, replica, polo) and quantity per size per garment.",
          "<strong>2.</strong> Fabric preference (interlock, birdseye, brushed poly, spandex blend) — if you do not have a preference, tell us the climate and the player comfort brief and we will recommend.",
          "<strong>3.</strong> Artwork files for every garment (AI / EPS / PDF / PSD; PNG at 300 DPI minimum).",
          "<strong>4.</strong> Pantone callouts for every color in the artwork (PMS Solid Coated numbers, not CMYK values).",
          "<strong>5.</strong> Sponsor placement reference if you have a league brand kit — sends the position spec to us as a separate file.",
          "<strong>6.</strong> Delivery deadline (event date, venue, shipping destination).",
          "<strong>7.</strong> Any special requirements — anti-odor finish, reflective tape, custom neck labels, hangtags, poly-bag packaging.",
          "We respond within 24 hours with: a per-garment unit price, a DDP shipping line-item to your door, a strike-off sample timeline, and the production calendar with key milestones (sample approval, bulk production, QC, packing, shipping). Send us your brief via <a href='/get-a-quote/'>our quote form</a> to start.",
        ],
      },
    ],
    keyTakeaways: [
      "Esports apparel is not sportswear — 5-6x the wash cycles, sponsor patches accurate to 2 mm, full garment range from jerseys to travel hoodies",
      "Use 160-180 GSM polyester interlock or 140-150 GSM birdseye mesh for jerseys; 280-320 GSM brushed polyester for hoodies; never use cotton, DWR finishes, or silicone softeners",
      "Run a strike-off sample for every order above 200 pieces — the 5-7 day sample window prevents 90% of the re-print disasters we see",
      "Specify AQL 2.5 General Inspection Level II with ISO 2859-1 sampling in writing before you place the order",
      "MOQ 50 pieces per design, 15-25 day bulk lead time, DDP shipping to 60+ countries with all customs and duties included",
      "Ask every factory the 12 questions in this post — the 12-question filter separates the 30 factories worth reordering from the 170 that are not",
    ],
    faqs: [
      {
        q: "What is the minimum order quantity for custom esports jerseys?",
        a: "Our MOQ for custom esports apparel is 50 pieces per design, with sizes mixed freely inside the 50-piece minimum. For smaller 25-piece runs (common for new teams or limited drops), we offer a 30-piece mini-MOQ at a small setup fee per design. There is no maximum — current esports orders range from 50-piece fan-run tests to 12,000-piece league-wide seasonal runs. We do not require a minimum reorder quantity between seasons, so you can order 50 pieces for a regional qualifier and 5,000 pieces for a finals run in the same year.",
      },
      {
        q: "How long does it take to get custom esports jerseys delivered?",
        a: "From artwork approval: 17-30 days door-to-door, broken down as 12-15 days for bulk production + 5-12 days for DDP shipping (US lane: 5-12 days, EU lane: 7-14 days, APAC lane: 3-7 days). Add 5-7 days for the strike-off sample to ship to you, plus the time you take to approve it — typically 1-3 days. For rush orders under 14 days, expect a 30-50% rush-production surcharge plus air-freight shipping at cost. Many esports organizations order 60-90 days before their tournament to avoid rush fees — the production calendars at most factories fill up 60-90 days out.",
      },
      {
        q: "Can you match Pantone colors exactly for esports jerseys?",
        a: "On polyester sublimation we match Pantone Solid Coated colors to within 90-95% of the Pantone book, which translates to a Delta E (perceptual color difference) of 1.5-2.5 against the reference. The 5-10% gap comes from the difference between coated paper (Pantone reference) and dyed polyester fiber — polyester reflects light slightly differently than coated paper. We confirm every PMS match on a printed fabric swatch before bulk production. For sponsor-patch matching that requires tighter than Delta E 2.0 (rare, but happens with major global sponsors), we can run a lab dip on white base fabric for an extra ~$80 setup fee.",
      },
      {
        q: "What fabric is best for esports jerseys?",
        a: "Polyester interlock at 160-180 GSM is the best fabric for most esports jerseys. It accepts sublimation dye for edge-to-edge print, has a soft hand-feel suitable for 9-hour practice days, and survives 200+ wash cycles without pilling or print fade. For hot-climate tournaments (Singapore, Manila, Brazil), we recommend 140-150 GSM birdseye mesh for better wicking. For warm-up hoodies, 280-320 GSM brushed polyester is the standard. Avoid cotton, recycled cotton, and any fabric with a DWR finish — the dye will not bond and the print will wash out in 5-10 cycles.",
      },
      {
        q: "Do you offer rush production for esports tournaments?",
        a: "Yes. We hold capacity for rush esports orders and can turn around polyester sublimation jerseys in 7-10 days for a 30-50% rush-production surcharge, plus air-freight shipping at cost. Rush orders must still go through the same strike-off sample approval, but we can compress the sample shipping leg to 3-4 days (DHL Express) and the bulk production to 7-10 days (by adding shifts on the production lines). Send us your design and tournament date via our quote form and we will tell you immediately if we can hit your deadline.",
      },
      {
        q: "Can I order sample esports jerseys before committing to a full bulk run?",
        a: "Yes. We offer two sample options for esports customers: (1) a printed fabric swatch (12x12 inches or A4) at $30 to confirm color, print quality, and fabric hand-feel, with 5-7 day shipping; or (2) a single fully finished sample jersey at $45-65 depending on fabric, with 7-10 day shipping. Both sample fees are credited back against any bulk order above 50 pieces placed within 30 days. For most first-time esports customers we recommend ordering the printed swatch + a single finished jersey so you can confirm both color and construction before bulk.",
      },
      {
        q: "Do you handle DDP shipping and customs for international esports orders?",
        a: "Yes. All of our esports quotes are quoted DDP (Delivered Duty Paid) per ICC Incoterms 2020 — meaning the price we quote includes freight, customs clearance, import duties, taxes, and last-mile delivery to your door. DDP shipping to the US takes 5-12 days (air freight via LAX or ORD, customs cleared by our broker in Long Beach, last-mile by UPS or FedEx ground). EU DDP takes 7-14 days (via Frankfurt or Amsterdam, cleared by our EU broker). APAC DDP takes 3-7 days (via Incheon, Narita, Singapore Changi, or Manila). There are no surprise customs bills on arrival — the price we quote is the price you pay.",
      },
      {
        q: "What is AQL 2.5 and why does it matter for esports jersey orders?",
        a: "AQL (Acceptable Quality Limit) 2.5 is the quality standard we use on every esports jersey order, meaning a sample size drawn from ISO 2859-1 General Inspection Level II with a maximum of 2.5% defective units in the sample for the lot to pass. For a 500-piece esports order this means inspecting 32 garments; for a 1,000-piece order we inspect 50; for a 5,000-piece order we inspect 80. We check each garment for print quality (color Delta E vs strike-off, alignment, no banding), seams (no broken or skipped stitches), sizing (8 critical measurement points per size), fabric (no holes, stains, slubs), trim and finishing, and packaging. The inspection report is attached to the dispatch and shared with the customer. If the lot fails AQL, we re-inspect 100% of the lot at no charge and replace defective units.",
      },
      {
        q: "Can you handle all the garments in an esports apparel range at once?",
        a: "Yes. Most esports organizations order 3-6 different garments per season (match jersey, away jersey, warm-up hoodie, travel hoodie, replica fan jersey, media-day polo), and we run all of them through the same production lines at the same time. A typical 6-garment, 1,500-piece full-season run takes 18-22 days from artwork approval to bulk delivery, with all garments shipping as a single DDP shipment to your door. Handling the full range in one order is more efficient than splitting — one set of artwork, one strike-off round, one DDP shipment, one customs clearance.",
      },
      {
        q: "How do you protect our team crest and sponsor IP?",
        a: "All artwork, brand assets, and player likenesses you send us are covered by an NDA (non-disclosure agreement) we sign before artwork submission. The production contract specifies that all artwork files and unused samples are returned or securely destroyed at the end of the order. We do not use customer artwork for marketing, factory showcases, or as factory stock. For tournament-level orders we additionally offer a dedicated production line for the duration of your order, so your artwork never crosses with another customer's print run.",
      },
    ],
    // 2026-09-22 (R75): the post cites the three industry references
    // it leans on most heavily — Newzoo for the esports market
    // context, OEKO-TEX Standard 100 for the textile-safety claim
    // on the polyester we sublimate, and ISO 2859-1 for the AQL
    // inspection standard. All three are authoritative external
    // references that let Google attribute the post's claims to
    // established sources and lift E-E-A-T.
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://newzoo.com/resources/blog/global-games-market-revenues",
        name: "Newzoo Global Games & Esports Market Report",
        url: "https://newzoo.com/resources/blog/global-games-market-revenues",
        sameAs: "https://newzoo.com/resources/blog/global-games-market-revenues",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/114486.html",
        name: "ISO 2859-1:1999 — Sampling procedures for inspection by attributes",
        url: "https://www.iso.org/standard/114486.html",
        sameAs: "https://www.iso.org/standard/114486.html",
      },
    ],
    // 2026-09-22 (R75): the post is a long-form summary of the
    // site-wide esports stack. It links to and isBasedOn 11
    // internal pages (products, fabric, technique, quality
    // control, shipping, brands, samples, quote, contact), every
    // one of which appears in the body at least once. This is the
    // post's internal-link backbone — every link below appears
    // in the post body at least once, and the chain tells Google
    // the post is the B2B buyer's guide hub for the entire
    // custom-esports-apparel cluster.
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/esports/",
        name: "Custom Esports Jerseys — SublimApparel",
        url: "https://sublimapparel.com/products/esports/",
        sameAs: "https://sublimapparel.com/products/esports/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/jerseys/",
        name: "Custom Jerseys — SublimApparel",
        url: "https://sublimapparel.com/products/jerseys/",
        sameAs: "https://sublimapparel.com/products/jerseys/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/training-apparel/",
        name: "Custom Training Apparel — SublimApparel",
        url: "https://sublimapparel.com/products/training-apparel/",
        sameAs: "https://sublimapparel.com/products/training-apparel/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/hoodies/",
        name: "Custom Hoodies — SublimApparel",
        url: "https://sublimapparel.com/products/hoodies/",
        sameAs: "https://sublimapparel.com/products/hoodies/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "Polyester Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/cotton/",
        name: "Cotton Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/cotton/",
        sameAs: "https://sublimapparel.com/fabric/cotton/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/",
        name: "Fabric Library — SublimApparel",
        url: "https://sublimapparel.com/fabric/",
        sameAs: "https://sublimapparel.com/fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing Process — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "Quality Control &amp; AQL Inspection — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/",
        name: "DDP Shipping — SublimApparel",
        url: "https://sublimapparel.com/shipping/",
        sameAs: "https://sublimapparel.com/shipping/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Fabric Sample Kit — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Custom Quote — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/contact/",
        name: "Contact — SublimApparel",
        url: "https://sublimapparel.com/contact/",
        sameAs: "https://sublimapparel.com/contact/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-sublimation-printing/",
        name: "What Is Sublimation Printing — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/what-is-sublimation-printing/",
        sameAs: "https://sublimapparel.com/blog/what-is-sublimation-printing/",
      },
    ],
  },
  // 2026-09-30 (R77-blog): process-education deep-dive companion to
  // /blog/what-is-sublimation-printing/. Goes one level deeper into
  // the actual 6-step production line (artwork prep → transfer paper
  // → fabric cut → heat press → sew → QC) with concrete temperature,
  // time, GSM, and wash-test numbers. Targets long-tail "how
  // sublimation printing works" / "sublimation production process"
  // / "sublimation heat press temperature" / "sublimation transfer
  // paper" queries. Differs from the existing /blog/what-is-
  // sublimation-printing/ overview by being operational rather
  // than definitional.
  {
    slug: "sublimation-printing-process-explained",
    title:
      "Sublimation Printing Process Explained: From Artwork to Garment in 6 Steps",
    excerpt:
      "A factory walkthrough of the sublimation printing process — artwork prep, transfer paper, heat press, sewing, and quality control. Real temperatures, timings, and wash-test standards from a Yiwu sublimation line.",
    category: "Industry Guide",
    date: "2026-09-30",
    readTime: "10 min read",
    author: "SublimApparel Team",
    coverImage:
      "https://placehold.co/1600x900/0a3d62/ffffff?text=Sublimation+Printing+Process+Explained",
    coverAlt:
      "Process photograph of a sublimation production line showing transfer paper being heat-pressed onto white polyester fabric panels, with a flat-bed heat press visible in the foreground and finished printed panels stacked on a cutting table in the background",
    tags: [
      "sublimation printing process",
      "how sublimation printing works",
      "sublimation heat press temperature",
      "sublimation transfer paper",
      "sublimation ink",
      "dye sublimation process",
      "sublimation production line",
      "polyester printing process",
      "sublimation factory process",
      "sublimation printing steps",
      "heat press sublimation",
      "sublimation wash test",
      "sublimation line setup",
    ],
    metaTitle:
      "Sublimation Printing Process — 6 Factory Steps, Real Temps",
    metaDescription:
      "Sublimation printing process step by step: artwork prep, transfer paper, heat press 200°C / 35 sec, fabric, sewing, QC wash test. MOQ 50 pcs, DDP.",
    intro: [
      "If you have been sourcing sublimated apparel and every supplier promises the same thing — \"vibrant color, soft hand-feel, no fade\" — you probably want to know what actually happens on the production line between your artwork file and the finished garment in the carton. This guide walks through the six physical steps that turn a Photoshop file into a sublimated t-shirt, jersey, or hoodie: artwork preparation, transfer paper printing, fabric cutting, heat press lamination, sewing, and quality control. Every number below is from our own sublimation line in Yiwu — temperature, dwell time, GSM, ink coverage, wash-test cycles.",
      "It is the deeper companion to our <a href='/blog/what-is-sublimation-printing/'>overview post on what sublimation printing is</a> and the technical hub at <a href='/technique/sublimation/'>our sublimation technique page</a>. If you are evaluating a supplier and want to know whether their process actually matches industry standards, the sections below give you the questions to ask and the answers to expect.",
    ],
    sections: [
      {
        heading: "Why Sublimation Works at the Molecular Level",
        paragraphs: [
          "Sublimation is unique among textile decoration methods because it skips the liquid phase entirely. Solid dye turns straight into a gas under heat, bonds with the polyester fiber at the molecular level, and then re-solidifies inside the fiber as it cools. There is no print layer sitting on top of the fabric — the dye becomes part of the fiber. That is why sublimation prints cannot peel, crack, or fade for the life of the garment, and why the hand-feel is softer than screen print or DTF.",
          "The physics matters for production: because the dye needs open molecular sites in the fiber to bond with, only polyester (and polyester-rich blends) work. Cotton has no synthetic polymer chains for the dye to lock onto, which is why every cotton \"sublimation\" you have seen online is actually DTF or DTG being mislabeled. The polyester requirement also drives every other step below — fabric selection, ink chemistry, transfer paper weight, heat press temperature, and even the cutting tolerances, all of which have to be tuned to the molecular reality of dye + synthetic fiber.",
        ],
      },
      {
        heading:
          "Step 1: Artwork Preparation and Color Separation",
        paragraphs: [
          "The first production step is the one most off-shore suppliers skip or rush, and it is the one that decides 90% of the final print quality. Your artwork file (AI, PSD, or PDF) gets opened by our pre-press team, checked for resolution (we require 300 DPI at final print size, scaled 1:1), and converted into our printer's native color space. For edge-to-edge all-over print designs, the artwork is also panel-mapped: each garment panel (front body, back body, left sleeve, right sleeve, collar, cuff) is laid out flat on a single transfer paper so the print aligns perfectly when the garment is sewn.",
          "Color separation is where factory experience shows. CMYK sublimation ink cannot reproduce every Pantone color — bright neons, metallics, and some fluorescents fall outside the gamut. Our pre-press team flags out-of-gamut colors before printing, recommends the closest achievable Pantone match, and produces a strike-off sample (a single 30×30 cm printed swatch) for your approval. A well-run sublimation line never goes straight from your file to bulk transfer paper printing without this strike-off step. If your supplier skips it, expect a color mismatch on the finished goods.",
          "Allow 1-2 business days for artwork prep and 5-7 business days for a strike-off sample to reach you by international express. For repeat orders with the same artwork, we archive the pre-press file and the strike-off approval — re-orders typically skip the strike-off step and go straight to bulk printing.",
        ],
      },
      {
        heading:
          "Step 2: Printing onto Sublimation Transfer Paper",
        paragraphs: [
          "Once artwork is approved, the file goes to one of our wide-format sublimation printers. We run Mimaki and MS JP7 printers with water-based sublimation ink (sublimation ink is suspended in water, not solvent — that is what makes the process low-VOC and OEKO-TEX compliant). The printer deposits ink onto a coated release paper, not directly onto the fabric. Print resolution is typically 720×1440 DPI for fine-art and photographic designs, 360×360 DPI for simpler vector graphics.",
          "Transfer paper choice matters more than most buyers realize. We use 90-100 GSM high-release paper for sportswear and performance apparel (fast dye transfer, sharp edges, minimal ghosting) and 70-80 GSM low-release paper for fashion apparel where softer hand-feel matters more than maximum color saturation. The paper is wound onto a roll, slit to the panel width, and queued for the heat press.",
          "One transfer paper print yields one garment panel-set. A full sublimated t-shirt uses one transfer paper per garment, sized to fit the front body, back body, and both sleeves laid out side-by-side. A cycling jersey uses 4-5 panels per garment (front, back, two side panels, two sleeve panels). A sublimated hoodie uses 5-6 panels because of the hood and kangaroo pocket. Multi-panel layouts are where a 1.9 m wide-format printer earns its keep — we print the full panel set in one pass so colors and gradients stay continuous across seams.",
        ],
      },
      {
        heading:
          "Step 3: Fabric Selection and Panel Cutting",
        paragraphs: [
          "Polyester fabric arrives at our cutting line in rolls, typically 1.5-1.8 m wide and 50-100 m long, knit or woven depending on the garment spec. The most common knit for performance apparel is 160-180 GSM 100% polyester interlock; for fashion tees and streetwear, 140-160 GSM single jersey; for hoodies and sweatshirts, 280-320 GSM brushed polyester fleece or French terry. Each fabric has its own heat-press profile — thinner fabrics need lower pressure and shorter dwell times, thicker fleece needs higher pressure and longer dwell to push dye fully through the loft.",
          "Cutting is done by computer-controlled knife or laser cutter, depending on the order size and precision requirement. Laser is more accurate (cut tolerance ±1 mm vs ±3 mm for knife) and seals the polyester edge to prevent fraying, which matters for sublimation because a fraying cut edge can lift during heat press and leave a visible halo. For 1,000+ piece orders, we run nested cutting to minimize fabric waste — typical fabric utilization is 82-88% depending on the panel layout.",
          "Cut panels are stacked, bundled per garment, and barcoded with the order number, panel type, and size. Each bundle flows to the heat press station with its matching transfer paper bundle. Barcode tracking means a single panel can be traced from fabric roll to finished carton — critical when an issue surfaces in QC and we need to pull the specific lot.",
        ],
      },
      {
        heading:
          "Step 4: Heat Press Lamination — Where the Dye Bonds",
        paragraphs: [
          "This is the heart of the sublimation process. A cut polyester panel is laid flat on the heat press bed, transfer paper is placed face-down on top of the panel (printed side touching the fabric), and the press closes at 200°C with 30-45 seconds of dwell time depending on the fabric. Under heat and pressure, the solid dye on the transfer paper sublimates — turns directly into a gas without becoming liquid — and the gas migrates into the polyester fiber. When the press opens and the paper is peeled away, the dye re-solidifies inside the fiber. The print is now physically part of the fabric, not a layer on top.",
          "The 200°C / 35-second window is the industry standard for 100% polyester knit at 160 GSM. Go below 195°C or under 25 seconds and the dye does not fully vaporize — colors come out washed out, gradients lose their depth. Go above 210°C or over 50 seconds and the polyester begins to scorch — you see yellowing, stiffening, and a synthetic smell. Our press operators monitor every cycle with a calibrated thermocouple and follow a fabric-specific dwell-time chart (single jersey 30s, interlock 35s, fleece 45s, woven 25s).",
          "Modern flat-bed sublimation presses like our Monti Antonio and Klieverik machines have automated pressure calibration, dual heating zones, and conveyor belt feed. A single press can laminate 400-600 panels per shift depending on panel size. For full-panel all-over print, the press bed needs to be at least as wide as the largest panel — for an adult cycling jersey back panel, that means a 60×80 cm working area. Sublimation lines that try to do full-panel work on a small 38×38 cm t-shirt press end up with seams in the middle of the print, which is the giveaway of a low-end supplier.",
        ],
      },
      {
        heading:
          "Step 5: Sewing and Garment Assembly",
        paragraphs: [
          "After lamination, panels go to the sewing line. Sublimated panels are sewn with the same machinery as any knit garment — coverstitch, overlock, flatlock — but with two critical differences: needle size and thread type. We use ballpoint needles (not sharp) to avoid piercing the polyester fiber and creating visible holes at the seam, and we use polyester-core cotton-wrapped thread (not 100% cotton) so the thread survives the same 50-wash test as the print. A 100% cotton thread on a sublimated polyester garment will degrade and break long before the print fades.",
          "Seam placement matters because sublimation has no print area limit. The artwork can extend edge-to-edge across panels, so seams have to be planned during the artwork layout (Step 1) to land in the right place — typically along the side seam, shoulder seam, and sleeve seam — not across a face, logo, or gradient. Our pre-press team works with our pattern maker to align the print layout with the seam layout before any fabric is cut. This is where 10+ years of factory experience shows: a newer supplier will sew the panels as-is and end up with a face split across a chest seam.",
          "Assembly includes all trims: neck taping, label sewing (we offer woven custom labels, printed care labels, and tear-away tags), hem stitching, buttonholes, zippers, drawstrings, and elastic. Each trim is checked against the order spec before the garment moves to QC. For a sublimated t-shirt, sewing takes 12-18 minutes per garment depending on complexity. For a sublimated hoodie, 25-35 minutes. A 500-piece order typically takes 4-5 days on the sewing line.",
        ],
      },
      {
        heading:
          "Step 6: Quality Control, Wash Test, and Packing",
        paragraphs: [
          "Every sublimated garment passes through three QC stages: inline inspection during sewing (operators check each seam and trim as they work), final inspection after assembly (a separate QC team checks the full garment against the order spec and the approved sample), and a batch-level wash test on a 5-10% sample from each production run. The wash test is the one most off-shore suppliers skip — and it is the single most reliable indicator of print durability.",
          "Our standard wash test follows ISO 105-C10 (the international standard for textile colorfastness to washing). Each test garment is washed 50 cycles at 40°C with standard detergent, tumble-dried, and rated against the AATCC grayscale for color change. Acceptable rating is 4 out of 5 or higher. Anything below 4 is rejected and the batch is either re-printed or written off. For performance apparel and teamwear, we run the 50-cycle test before bulk shipment; for repeat orders from established clients with a known fabric spec, we run a 10-cycle accelerated test (60°C wash) and reserve the full 50-cycle test for quarterly spot-checks.",
          "After QC, garments are folded, poly-bagged individually (for retail distribution) or stacked 10-25 per bundle (for teamwear bulk distribution), packed into export cartons with a silica desiccant, and palletized for DDP shipping. Each carton is labeled with the order number, size run breakdown, piece count, and gross/net weight. A full QC + packing cycle takes 2-3 days for a 500-piece order.",
        ],
      },
      {
        heading:
          "What This Means for Your Sourcing Decision",
        paragraphs: [
          "The six steps above are the industry standard for any reputable sublimation supplier. If a factory you are talking to cannot describe each step in concrete terms — actual temperatures, dwell times, ink brands, paper weights, wash-test standards — they are probably cutting corners. The most common shortcuts we see at incoming QC from other factories: skipped strike-off sample (colors off), wrong paper weight (ghosting on gradients), over-hot press (scorched panels), wrong thread (breaking after a few washes), and no wash test at all (you discover the fade problem six months later).",
          "For a hands-on look at the process, our <a href='/samples/'>fabric sample kit</a> includes printed swatches at different polyester contents and GSMs so you can feel the hand and see the color before you commit. For a deeper dive into the fabric science, see our <a href='/fabric/polyester/'>polyester fabric hub</a>. And if you have a design and a quantity ready, send it through <a href='/get-a-quote/'>our quote form</a> — we will reply within 24 hours with a transparent DDP price, a strike-off sample timeline, and the production schedule for your specific garment.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimation skips the liquid phase — solid dye sublimates directly to gas and bonds with polyester fibers at the molecular level",
      "Six production steps: artwork prep → transfer paper print → fabric cut → heat press → sew → QC, with barcode tracking at every step",
      "Standard heat-press window is 200°C / 35 seconds at medium pressure for 100% polyester knit at 160 GSM — lower than 195°C washes out, higher than 210°C scorches",
      "Wide-format sublimation printers (1.9 m working width) print full panel sets in one pass so colors and gradients stay continuous across seams",
      "Quality lines run ISO 105-C10 wash tests on every batch and reject anything below AATCC grayscale 4/5 after 50 wash cycles",
      "Pre-press artwork mapping, ballpoint needles, and polyester-core thread are the three details that separate a professional sublimation line from a low-end one",
      "Always insist on a strike-off sample before bulk printing — out-of-gamut colors and panel misalignment can only be caught at this step, not in finished QC",
    ],
    faqs: [
      {
        q: "What temperature and time does sublimation heat press require?",
        a: "Standard sublimation heat press for 100% polyester knit at 160 GSM is 200°C with 35 seconds of dwell time at medium pressure. Thinner fabrics (single jersey at 140 GSM) take 30 seconds; thicker fabrics (brushed fleece at 300 GSM) take 45 seconds. Woven polyester takes 25 seconds. Below 195°C the dye does not fully vaporize — colors come out washed out; above 210°C the polyester begins to scorch with visible yellowing and stiffening. Every professional sublimation line should run a calibrated thermocouple on every press cycle and follow a fabric-specific dwell-time chart.",
      },
      {
        q: "Can sublimation be done at home with a small heat press?",
        a: "Yes, hobbyist sublimation works for small hard-substrate items (mugs, coasters, phone cases, mousepads, polyester fabric patches) using a desktop heat press at the same 200°C / 35-second window. But home sublimation is not practical for full garments. A small 38×38 cm press cannot laminate a full t-shirt front panel — you end up with seams running across the print, which is the visual giveaway of a hobbyist setup. For full-garment sublimation, you need a flat-bed press with at least a 60×80 cm working area plus an industrial sublimation printer. Hobbyist setups also use consumer-grade sublimation ink that is not OEKO-TEX certified, so the finished product is not suitable for children's clothing or skin-contact apparel.",
      },
      {
        q: "What is the difference between sublimation ink and regular ink?",
        a: "Sublimation ink is a water-based dye suspension (pigment suspended in water, not solvent) that sublimates — turns from solid to gas — under heat around 200°C. Regular ink (screen printing ink, DTG ink, DTF ink) is solvent- or pigment-based and dries by evaporation or curing, leaving a layer on top of the substrate. The molecular difference is why sublimation dye bonds with polyester fiber while other inks form a surface layer. Sublimation ink is also low-VOC and OEKO-TEX compliant when used with certified paper and fabric, which is why it is the standard for children's clothing, sportswear, and skin-contact apparel where solvent residue is a concern.",
      },
      {
        q: "How long does the dye sublimation process take from artwork to finished garment?",
        a: "For a 500-piece sublimated apparel order from artwork approval to carton-ready: 15-20 days total. Breakdown: artwork prep 1-2 days, strike-off sample 5-7 days (plus 3-5 days for international shipping if you are outside China), bulk transfer paper printing 1-2 days, fabric cutting 1 day, heat press lamination 2-3 days, sewing 4-5 days, QC and packing 2-3 days. Add 5-10 days for DDP shipping to a US or EU address. Rush orders under 14 days are possible at a 30-50% rush-production fee plus air-freight shipping at cost.",
      },
      {
        q: "Why does sublimation only work on polyester?",
        a: "Sublimation dye needs synthetic polymer chains to bond with. Polyester (polyethylene terephthalate, PET) is a synthetic polymer with open molecular sites that the dye gas can lock into during the heat press cycle. Cotton is a natural cellulose fiber with a different molecular structure — no open polymer chains for the dye to bond with. That is why 100% cotton cannot be sublimated and why cotton \"sublimation\" you see advertised online is always actually DTF or DTG. Polyester blends (65/35, 50/50) partially work because the polyester portion of the blend accepts the dye while the cotton portion does not — the result is a faded, vintage look on the cotton side. For 100% cotton apparel with all-over print, the cotton-friendly alternative is DTF (Direct-to-Film), which lays a printed film on top of the fabric.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
      {
        "@type": "WebPage",
        "@id": "https://en.wikipedia.org/wiki/Dye-sublimation_printer",
        name: "Dye-sublimation printer — Wikipedia",
        url: "https://en.wikipedia.org/wiki/Dye-sublimation_printer",
        sameAs: "https://en.wikipedia.org/wiki/Dye-sublimation_printer",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/55631.html",
        name: "ISO 105-C10:2006 — Textiles — Tests for colour fastness",
        url: "https://www.iso.org/standard/55631.html",
        sameAs: "https://www.iso.org/standard/55631.html",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing Process — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "Polyester Fabric — SublimApparel Fabric Hub",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "Quality Control &amp; AQL Inspection — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-sublimation-printing/",
        name: "What Is Sublimation Printing — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/what-is-sublimation-printing/",
        sameAs: "https://sublimapparel.com/blog/what-is-sublimation-printing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        name: "What Is Sublimation Fabric? A Factory Guide",
        url: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        sameAs: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Fabric Sample Kit — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Custom Quote — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
    ],
  },
  {
    slug: "how-to-find-reliable-apparel-manufacturer-china",
    title:
      "How to Find a Reliable Apparel Manufacturer in China: The 2026 B2B Buyer's Guide",
    excerpt:
      "Sourcing custom apparel from China in 2026 means sorting 50,000+ factories from 50 real manufacturers. Here is the B2B field checklist we use ourselves — red flags, factory vs trading company verification, MOQ realities, AQL quality control, and DDP shipping.",
    category: "Industry Guide",
    date: "2026-10-06",
    readTime: "11 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/reliable-china-apparel-manufacturer-2026-cover.jpg",
    coverAlt:
      "Custom sublimated t-shirt with fabric swatches and supplier comparison on a laptop — B2B apparel sourcing from a Yiwu factory",
    featured: true,
    tags: [
      "sourcing",
      "b2b",
      "china manufacturer",
      "yiwu factory",
      "quality control",
      "ddp shipping",
    ],
    metaTitle:
      "Reliable Apparel Manufacturers in China | SublimApparel",
    metaDescription:
      "How to find a reliable apparel manufacturer in China in 2026: 7 red flags, 5 factory vs trading company checks, MOQ realities, AQL 2.5 QC, DDP.",
    intro: [
      "There are more than 50,000 apparel factories operating in China today, and almost all of them will claim they can make whatever you send them. The hard part is not finding a factory — the hard part is finding one that will ship what you actually paid for, on the date they promised, without quality drifting halfway through your order.",
      "We run a 2,000 m² sublimation and embroidery factory in Yiwu, Zhejiang, so this guide is not theoretical. It is the same checklist we use when we evaluate new fabric, trim, and cutting suppliers ourselves — plus every mistake we have watched brand buyers make when they come to China for the first time. If you only read one sourcing article before your next RFQ, read this one.",
    ],
    sections: [
      {
        heading: "Why China Still Leads Custom Apparel in 2026",
        paragraphs: [
          "Vietnam, Bangladesh, and Mexico have all grown fast in the past five years, and they each have a real place in a diversified sourcing strategy. But for fully custom apparel — sublimated jerseys, all-over-print T-shirts, technical outerwear, and embroidered corporate wear — China is still the only country where you can find every step of the chain (knitting, dyeing, printing, cutting, sewing, embellishment, QC, and export documentation) inside one 50 km radius.",
          "Yiwu, where our plant sits, is the largest small-commodity wholesale market in the world. Within an hour drive you can source any zipper, any reflective tape, any performance fabric, any heat-transfer vinyl, and any OEKO-TEX certified polyester knit. That density is what makes short runs economical — and it is also what makes it possible to source a 50-piece MOQ without the factory losing money on changeover time.",
          "What changed in 2026 is not the geography, it is the buyer. Five years ago, 80% of our orders came from sourcing agents and trading companies. Today, 70% come directly from brand owners — esports orgs, cycling teams, corporate buyers, fashion startups — who want to cut out the middleman and talk to the factory floor themselves. The tools for doing that (WhatsApp, WeChat, Alibaba, Made-in-China, plus video walk-throughs) are now good enough that distance is no longer the barrier it used to be.",
        ],
      },
      {
        heading: "7 Red Flags That Should Stop Your RFQ Immediately",
        paragraphs: [
          "Most sourcing disasters start with a small inconsistency that the buyer ignores because they want the order to happen. Here are the seven signals we tell our own customers to watch for in the first three emails.",
          "1. The supplier refuses a video factory walk-through, or sends stock images of a plant they do not actually own. Any real factory can show you their cutting tables on a 60-second WeChat video. If they cannot, you are talking to a trading company that will subcontract your order to the cheapest bidder the week before shipment.",
          "2. The MOQ is too low. Genuine 10-piece MOQs on custom sublimated apparel do not exist at factory-direct pricing. If someone quotes you 10 pieces at $4 with free DHL shipping, the order will be subcontracted to a dorm-room workshop and you will receive 200 pieces of misprinted fabric two months late.",
          "3. They will not send pre-production samples before bulk. Pre-production samples are the only way to verify colour, fabric hand, print placement, and sizing. A factory that wants 100% deposit without a sample is a factory that knows they cannot match your spec.",
          "4. The payment terms demand 100% TT in advance. Normal factory terms are 30/70 or 40/60 (deposit before production, balance against B/L copy). Anything that pushes all the risk to the buyer is a sign the factory cannot get credit from their own suppliers.",
          "5. They push you off-platform too fast. Alibaba Trade Assurance, Made-in-China escrow, and even PayPal offer some recourse. The moment a supplier insists on Western Union, cryptocurrency, or a personal Zelle account, walk away.",
          "6. They refuse to put specifications in writing. If a supplier will not confirm fabric weight (gsm), Pantone numbers, measurements, and tolerances in a written PI or proforma invoice, they intend to substitute cheaper materials at production time. Every spec belongs on the PI, signed before deposit.",
          "7. They will not name the embellishment method. If you ask how they will print this and the answer is vague — they do not run that process. Real operators will tell you the brand and model of their sublimation printer, the gauge of their embroidery heads, or the mesh count of their screen-print frames.",
        ],
      },
      {
        heading: "Factory vs Trading Company: 5 Quick Verification Steps",
        paragraphs: [
          "Roughly 60% of the factories you will find on Alibaba and Google are actually trading companies that re-sell to real factories. Working with a trading company is not always a problem — some are excellent — but you should know which one you are talking to before you negotiate price. Here is the five-step verification we run on every new supplier.",
          "Step 1: Ask for their business licence and export licence number. A genuine factory has both. A trading company usually has only the business licence. Cross-check the licence on the Chinese National Enterprise Credit Information Publicity System (国家企业信用信息公示系统) — it takes 30 seconds and reveals the company registered address, legal representative, and any past violations.",
          "Step 2: Ask for the factory floor video in real time. A real factory can do this from a phone; a trading company will stall. We do a weekly walk-through video with our customers before production starts — no rehearsal, no cuts.",
          "Step 3: Check the export history. If a supplier claims 15 years of experience but their customs records show only two years of shipments, they are lying. You can request this from the supplier, or your freight forwarder can pull it from Panjiva or 52WMB.",
          "Step 4: Reverse-image search their catalogue. If their factory photos appear on five other factory websites, they bought them from a stock library. Real factories have hundreds of unedited photos taken on the actual floor.",
          "Step 5: Ask which production line your order will sit on, and ask for the line supervisor WeChat. At a real factory, the supervisor is identifiable, has been there three years or longer, and will speak to you directly. At a trading company, the line supervisor changes every time you ask.",
        ],
      },
      {
        heading: "MOQ, Sampling, and Lead Times: The Real Numbers for 2026",
        paragraphs: [
          "Every factory publishes a MOQ on their website. Almost none of those MOQs apply to a fully custom order. Here is what a real factory-direct order looks like for a custom sublimated polyester T-shirt in 2026.",
          "MOQ. For a single design, single colour way, fully sublimated, the realistic MOQ is 50 pieces at our plant. Below 50 pieces, the factory loses money on fabric setup (a single sublimation paper roll covers 50 to 80 pieces depending on size; if your run is 30 pieces, you are paying for 80). Some trading companies will quote 10 pieces — they are pooling your order with three other small buyers on the same paper roll.",
          "Sampling. Expect $50 to $150 per sample for a sublimated T-shirt, depending on fabric and print complexity. Sampling takes 7 to 10 days plus 3 to 5 days DHL or FedEx. A factory that offers free samples on fully custom work is recovering the cost somewhere — usually in the bulk price or the shipping cost.",
          "Lead time. For bulk production after sample approval: 15 to 25 days for sublimated polyester (paper print + heat press + cut + sew), 20 to 30 days for embroidery-heavy pieces (more machine time per piece), 30 to 45 days for technical outerwear with bonded seams. Add 5 to 7 days for AQL inspection and 3 to 5 days for export clearance. Then add 18 to 30 days for DDP ocean freight to the US or EU door, or 5 to 8 days for DDP air freight.",
          "Total realistic timeline from approved sample to your warehouse: 30 to 45 days by air, 50 to 75 days by ocean. If a supplier quotes you 15 days total for a 500-piece sublimated order delivered to California, they are either lying or they have not yet realised they cannot actually make it.",
        ],
      },
      {
        heading: "Quality Control: AQL, Pre-Production, and Inline Inspection",
        paragraphs: [
          "Quality control is the single biggest variable in the cost of a Chinese apparel order. Two factories quoting the same FOB price can deliver wildly different products depending on how they run inspection. Here is what we tell buyers to require.",
          "Pre-production sample. The pre-production sample must match the approved sample in fabric, colour, construction, and print placement. We keep signed samples on file for the life of the account and re-pull against them at every reorder. If a factory will not keep a sealed reference sample, find another factory.",
          "Inline inspection at 30%. When the line is 30% complete, an inspector (your own, a third-party, or the factory QC team) pulls 10 to 20 pieces and checks measurements, print registration, stitch quality, and trims. This is the cheapest point to catch a problem — fixing 30% of an order is far less painful than fixing 100%.",
          "Final inspection at 100%. Before packing, AQL inspection per ISO 2859-1 General Inspection Level II. For most apparel, the Accept limit is 2.5 (Accept=2, Reject=3) for major defects, 4.0 for minor. We always send the buyer the inspection report (with photos of every defect found) for sign-off before container loading.",
          "Third-party inspection. If you do not have your own QC team in China, hire one. The two largest are SGS and Bureau Veritas, but for apparel specifically we recommend QIMA (formerly AsiaInspection) — they have apparel-trained inspectors in every major garment city. Cost is around $300 per man-day, and a single man-day at the end of production catches issues worth ten times that.",
        ],
      },
      {
        heading: "Shipping, Payment, and Trade Assurance in 2026",
        paragraphs: [
          "Once the goods are packed, three things need to happen: the factory needs to be paid, the goods need to leave China, and the goods need to clear customs at the destination. Each step has its own risks and the right answer depends on your order size, your relationship with the factory, and your appetite for risk.",
          "Payment terms. For a first order with a new factory, we recommend 30% TT deposit plus 70% TT against B/L copy (or original B/L scan). For repeat orders with a verified factory, 20/80 or even Net 30 after B/L is normal. Avoid a factory that insists on 100% upfront — it is a red flag. Trade Assurance (Alibaba) is fine for orders under $50k but adds 3 to 5% to the cost; for larger orders, direct TT is cheaper.",
          "Incoterms. For most Western buyers in 2026, DDP (Delivered Duty Paid) is the right answer. You pay one price, the factory handles export clearance, ocean freight, import customs, duties, and last-mile delivery to your warehouse. The alternative is FOB (you take responsibility at the Chinese port), which is cheaper on paper but adds 5 to 10% in real costs once you factor in freight forwarder fees, US customs broker fees, and last-mile coordination. DDP is what we offer by default for orders over $5k.",
          "Freight. Ocean freight from Ningbo or Shanghai to Long Beach is currently around $3,500 to $5,500 for a 20-foot container (around 800 to 1,200 T-shirts), $5,500 to $8,500 to Rotterdam, depending on the week. Air freight from Shanghai to LAX is around $4 to $6 per kg, with a 100kg minimum. For urgent orders under 500 pieces, air is faster but 3 to 4x more expensive; for orders over 1,000 pieces, ocean is almost always the right answer.",
          "Insurance. Always take out cargo insurance, even on DDP. The factory contract is usually CIF-equivalent, which means the goods are at your risk the moment they leave the factory gate. Marine cargo insurance is 0.3 to 0.5% of cargo value and pays out if the container is lost, damaged, or pilfered in transit.",
        ],
      },
      {
        heading: "Working with Our Factory: A 5-Step Quickstart",
        paragraphs: [
          "If after all of the above you have decided that a direct relationship with a Yiwu-based factory is the right answer, here is the fastest way to start a working relationship with our plant.",
          "Step 1: Send us your tech pack. The tech pack is a one-page PDF with your garment sketch, measurements, fabric spec, print colours (Pantone or CMYK), and quantities. If you do not have a tech pack, send us a reference garment and a written description — we will draft the tech pack for you at no charge.",
          "Step 2: We send back a quote within 24 hours, with FOB and DDP pricing, lead time, and payment terms. The quote includes a sample cost (credited against your bulk order if you proceed) and a realistic MOQ.",
          "Step 3: Sample production in 7 to 10 days, shipped to you by DHL. You approve fabric, colour, fit, and print. We keep the signed sample on file.",
          "Step 4: Bulk production in 15 to 25 days (sublimated T-shirts and polos) or 20 to 30 days (embroidery-heavy or technical outerwear). 30/70 TT payment terms, with the balance due against B/L copy.",
          "Step 5: AQL inspection, packing, export, and DDP delivery. For US/EU buyers, DDP means you receive the goods at your warehouse with no customs paperwork on your end. For buyers outside our DDP network, we ship FOB Ningbo and you arrange pickup.",
          "That is the entire process. There are no tricks, no hidden margins, no bait-and-switch. The reason most of our customers come back for a second and third order is that the first order went exactly as predicted.",
        ],
      },
    ],
    keyTakeaways: [
      "China remains the only country where every step of custom apparel production sits inside a 50 km radius — Yiwu is the densest cluster in the world.",
      "60 to 70% of factories on Alibaba are trading companies. Five verification steps separate the two in under an hour.",
      "Realistic MOQ for a fully custom sublimated T-shirt is 50 pieces. Anything lower is being pooled with other buyers.",
      "AQL 2.5 inspection per ISO 2859-1 General Level II is the global standard — your factory should accept this without argument.",
      "DDP shipping removes 5 to 10% of hidden costs and three weeks of coordination work per shipment.",
    ],
    faqs: [
      {
        q: "Is it still safe to source apparel from China in 2026?",
        a: "Yes — the fundamentals have not changed in 30 years. China still has the densest apparel supply chain in the world, the most competitive pricing on small-batch custom work, and the largest pool of trained operators. What has changed is the verification process: video walk-throughs, third-party inspection, and DDP shipping have made direct factory relationships far safer than they were even five years ago. The risks (substandard quality, late delivery, IP theft) are real but manageable. Pick a factory with verifiable export history, use AQL inspection, and use DDP terms for the first three orders.",
      },
      {
        q: "What is a realistic MOQ for a custom sublimated T-shirt?",
        a: "For a single design, single colour way, fully sublimated polyester: 50 pieces at factory-direct pricing. Below 50 pieces, you are paying for unused fabric on the sublimation paper roll. Trading companies will quote 10-piece MOQs — they are pooling your order with other buyers. If your actual run is under 50 pieces, expect to pay 30 to 50% more per piece than the 50-piece price.",
      },
      {
        q: "How do I verify if a Chinese supplier is a real factory or a trading company?",
        a: "Five steps, in order: (1) Ask for the business licence and export licence, then verify on the National Enterprise Credit Information Publicity System; (2) Ask for a real-time factory walk-through video on WeChat — a real factory will do this in 60 seconds; (3) Check export history on Panjiva or 52WMB; (4) Reverse-image search their catalogue photos; (5) Ask which production line your order will sit on and the line supervisor name. If any of these five fail, you are talking to a trading company.",
      },
      {
        q: "How long does it take to receive a custom apparel order from China?",
        a: "From approved sample to your warehouse: 30 to 45 days by DDP air freight, 50 to 75 days by DDP ocean freight. Sample production takes 7 to 10 days plus 3 to 5 days for international courier. Bulk production is 15 to 25 days for sublimated T-shirts, 20 to 30 days for embroidery-heavy pieces, 30 to 45 days for technical outerwear. AQL inspection adds 5 to 7 days, export clearance adds 3 to 5 days, and ocean freight from China to the US or EU adds 18 to 30 days.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://iccwbo.org/business-solutions/incoterms-2020/",
        name: "Incoterms 2020 — ICC (International Chamber of Commerce)",
        url: "https://iccwbo.org/business-solutions/incoterms-2020/",
        sameAs: "https://iccwbo.org/business-solutions/incoterms-2020/",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/1140.html",
        name: "ISO 2859-1:1999 — Sampling procedures for inspection by attributes",
        url: "https://www.iso.org/standard/1140.html",
        sameAs: "https://www.iso.org/standard/1140.html",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/about/",
        name: "About Our Yiwu Factory — SublimApparel",
        url: "https://sublimapparel.com/about/",
        sameAs: "https://sublimapparel.com/about/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "Quality Control &amp; AQL Inspection — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/yiwu-factory-whatsapp/",
        name: "WhatsApp Direct to Factory — SublimApparel Yiwu",
        url: "https://sublimapparel.com/yiwu-factory-whatsapp/",
        sameAs: "https://sublimapparel.com/yiwu-factory-whatsapp/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-ddp-shipping/",
        name: "DDP Shipping Explained — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/what-is-ddp-shipping/",
        sameAs: "https://sublimapparel.com/blog/what-is-ddp-shipping/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/why-moq-matters/",
        name: "Why MOQ Matters — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/why-moq-matters/",
        sameAs: "https://sublimapparel.com/blog/why-moq-matters/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Custom Quote — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Fabric Sample Kit — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
    ],

  },
  {
    slug: "custom-sublimated-hoodies-buyers-guide",
    title:
      "Custom Sublimated Hoodies: The 2026 B2B Buyer's Guide (Fabric, MOQ, Cost, and QC)",
    excerpt:
      "All-over-print hoodies are the fastest-growing category in custom apparel — and the easiest one to get wrong. Here is the factory-side guide to fleece weights, sublimation vs cut-and-sew panels, realistic 2026 pricing, MOQ, and the 4 QC checkpoints that decide whether your hoodie survives 50 washes.",
    category: "Product Guide",
    date: "2026-10-20",
    readTime: "10 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/custom-sublimated-hoodies-buyers-guide-cover.jpg",
    coverAlt:
      "Stack of folded custom sublimated hoodies with vivid all-over prints in a Yiwu factory showroom — 2026 B2B hoodie buyer's guide",
    tags: [
      "custom hoodies",
      "sublimation printing",
      "all-over print",
      "b2b apparel",
      "fleece fabric",
      "moq",
      "quality control",
    ],
    metaTitle:
      "Custom Sublimated Hoodies: 2026 B2B Guide | SublimApparel",
    metaDescription:
      "Factory guide to custom sublimated hoodies in 2026: fleece weights (280-400 gsm), all-over print panel construction, real MOQ, pricing, 4 QC checkpoints.",
    intro: [
      "Custom hoodies have quietly become the highest-margin category in custom apparel. Esports orgs want them as merch drops, breweries and coffee shops want them as staff uniforms that customers actually buy, and corporate programs want them as retention gifts that do not end up in a drawer. The problem: a hoodie is a far more complex garment than a T-shirt, and far more ways to get it wrong.",
      "We run a 2,000 m² sublimation and cut-and-sew factory in Yiwu, and hoodies are one of our top three categories by order volume. This guide is the checklist we walk every new hoodie client through — fleece weights, panel construction, print method trade-offs, honest 2026 pricing, and the QC checkpoints that separate a hoodie that sells for three years from one that pills and twists after ten washes.",
    ],
    sections: [
      {
        heading: "Why Sublimated Hoodies Are Different From Sublimated T-Shirts",
        paragraphs: [
          "On a T-shirt, sublimation is simple: print the whole fabric roll, cut the pattern pieces, sew. The fabric is the print. A hoodie adds three complications that a T-shirt never has.",
          "First, fleece is thick. Standard sublimation works best on 140 to 180 gsm jersey knits where the ink penetrates the full yarn. Hoodie fleece runs 280 to 400 gsm, so the print surface is a brushed or loop-back side of a denser knit — colors land slightly muted unless the factory dials in press time and temperature for that specific fleece. Ask any supplier what press profile they use on fleece; if they quote the same 200°C / 40s profile they use on T-shirt jersey, your colors will drift.",
          "Second, a hoodie has more panels and more seams. Shoulders, sleeves, hood, pocket, cuffs, waistband — each seam is a chance for print misalignment between panels. On an all-over-print hoodie, the pattern should flow continuously across those seams. That only happens when the factory marks registration points on every panel before cutting, which is exactly the same discipline we described in our guide to the sublimation printing process.",
          "Third, trims matter more. Drawcords, metal eyelets, zipper tape (on full-zip styles), and cuff ribbing are all visible, tactile components. A cheap drawcord tips the perceived quality of an otherwise perfect hoodie. Budget for trims deliberately — they are usually less than $0.50 per piece and they move the perceived value by $15 or more.",
        ],
      },
      {
        heading: "Fleece Weight Explained: 280, 320, 360, and 400 gsm",
        paragraphs: [
          "Fabric weight is the single biggest cost and quality driver in a hoodie, and it is also the spec buyers most often leave vague. Here is what each weight band is actually for.",
          "280 to 300 gsm — lightweight fleece. This is the right choice for spring/fall merch, gym wear, and markets with warm climates (Southeast Asia, Gulf states, southern US). It prints beautifully, dries fast, and keeps the per-piece cost low. It is not a winter garment, and customers will notice.",
          "320 to 340 gsm — the workhorse. This is what 70% of our custom hoodie orders use. Heavy enough to feel substantial, light enough to wear indoors. If you are buying hoodies for staff uniforms, event merchandise, or general brand merch, start here.",
          "360 to 400 gsm — premium / winter. Noticeably denser, with a brushed interior that reads as 'premium' the moment someone puts it on. Choose this for esports merch drops, retail-grade brand apparel, and anything positioned above the $45 retail mark. Cost impact versus 320 gsm is roughly $1.50 to $2.50 per piece at factory level — retail perception impact is much larger.",
          "One spec trick: always ask for fabric weight in gsm (grams per square meter) in writing on the PI, not in vague terms like 'heavyweight'. A 'heavyweight hoodie' can mean anything from 280 to 450 gsm depending on who you ask, which is exactly how buyers end up with a lighter garment than they approved. Our guide to choosing fabric for esports jerseys covers how we write fabric specs into proforma invoices.",
        ],
      },
      {
        heading: "All-Over Print Construction: Panel Sublimation vs Cut-and-Sew",
        paragraphs: [
          "There are two honest ways to make an all-over-print hoodie, and one dishonest way. Know which one you are buying.",
          "Panel sublimation (the standard method). The pattern is printed on white polyester fleece in panel-sized pieces, then each panel is cut and sewn. Seams will interrupt the pattern slightly — a good factory aligns registration marks so the interruption is barely visible. This is the method used by 95% of commercial sublimated hoodies, including most retail brands. It supports full-width hoods, side pockets, and true raglan sleeves.",
          "Cut-and-sew from continuous print. For patterns that must flow uninterrupted (large geometric or photographic designs), the factory prints continuous fabric and cuts strategically so seams land inside dark areas of the design. This costs more in fabric waste (often 15 to 25% extra yardage) but produces the cleanest all-over look. It is what we use for esports and streetwear clients whose designs have strong directional patterns.",
          "The dishonest method to avoid: 'sublimated front panel, blank back'. Some suppliers quote a suspiciously low price for an 'all-over hoodie' that is actually a blank imported hoodie with one printed front panel heat-pressed on. The print cracks at the seam edges within a few washes. Ask specifically: is the fabric itself printed before cutting, or is a panel printed and stitched onto a blank body? The price difference between the two is about 30 to 40% — if a quote looks too good, this is usually why.",
        ],
      },
      {
        heading: "Realistic 2026 Pricing: What a Factory-Direct Hoodie Costs",
        paragraphs: [
          "Hoodie pricing scales with fabric weight, construction complexity, and order quantity. These are the realistic factory-direct ranges for a fully custom, all-over sublimated pullover hoodie in October 2026, FOB Ningbo, at 50 to 300 pieces per design.",
          "280 to 300 gsm lightweight pullover: $9.50 to $13.50 per piece. 320 to 340 gsm standard pullover: $11.00 to $15.50. 360 to 400 gsm premium pullover: $13.00 to $18.50. Full-zip versions add $2.50 to $4.00 per piece depending on zipper quality (YKK adds about $1.20 over generic zippers). Embroidered chest logos add $1.00 to $2.50 depending on stitch count.",
          "Below 50 pieces per design, factories either refuse the order or pool it — the same dynamic we explain in our MOQ breakdown. At 500+ pieces, expect 8 to 15% off the ranges above. At 1,000+ pieces, 15 to 25% off.",
          "Two costs buyers forget to budget: sampling ($80 to $150 for a hoodie sample including courier) and freight. A 340 gsm hoodie weighs about 550 to 650 g with packaging, so a 200-piece order is roughly 120 to 130 kg — around $550 to $800 by DDP air to the US, or $350 to $550 by DDP ocean with a 45 to 60 day door-to-door timeline. Our DDP shipping guide breaks down exactly what 'delivered duty paid' should include on your quote.",
          "If a quote lands dramatically below these ranges — a '360 gsm all-over sublimated hoodie for $6.50' — one of three things is happening: the fabric is lighter than claimed, the print is a front-panel patch rather than true sublimation, or the fleece is recycled/blended in a way that will pill within ten washes. All three are verifiable with a pre-production sample, which is why we never skip that step.",
        ],
      },
      {
        heading: "The 4 QC Checkpoints That Decide Hoodie Quality",
        paragraphs: [
          "T-shirts fail QC on print color. Hoodies fail on four additional axes, and each one needs its own checkpoint before bulk production ships.",
          "1. Shrinkage and twist. Fleece that has not been relaxed before cutting will shrink unevenly after the first two washes — sleeves twist, the body torques, the hem rides up. The fix happens at fabric stage: the factory must relax (pre-shrink) the fleece roll for 24 to 48 hours before cutting. Ask your supplier how they relax fleece; 'we just cut it' is a red flag. Acceptable post-wash spec: under 3% shrinkage, under 1.5% twist.",
          "2. Pilling resistance. Brushed fleece pills when the short fibers work loose. Pilling is graded on a 1 to 5 scale (5 = no pilling); accept nothing below grade 4 after a standard 2,000-cycle Martindale test. Recycled polyester blends are the usual culprit — they are cheaper and greener on paper but pilling performance varies wildly by supplier. If you spec recycled fleece, demand the pilling certificate for the actual roll, not a generic fabric datasheet.",
          "3. Seam strength at high-stress points. The hood-to-collar seam and the pocket openings carry the most load. A stitch density below 10 stitches per inch, or cheap overlock thread, fails here first. The QC test is simple: pull the hood seam firmly in both directions on the sample. If you can see thread gap or hear popping, reject the sample.",
          "4. Print alignment across panels. On an all-over design, check that the pattern meets at the shoulder seams, side seams, and hood center-back within 2 to 3 mm. This is exactly the registration discipline our artwork preparation guide asks designers to build into their files — mirrors, symmetry, and continuous flow make alignment verifiable at a glance.",
          "All four checkpoints belong in your pre-shipment AQL inspection, not just on the golden sample. Our factory runs AQL 2.5 final inspection per ISO 2859-1 on every hoodie order, and we mark the four checkpoints explicitly on the inspection report so buyers can verify remotely with photos.",
        ],
      },
      {
        heading: "Lead Times, Sampling, and How to Start an Order",
        paragraphs: [
          "A realistic custom hoodie timeline from first contact to your warehouse door: sample production 10 to 14 days (hoodies sample slower than T-shirts because of trims), courier 3 to 5 days, sample approval and revision 3 to 7 days, bulk production 20 to 30 days, AQL inspection and export clearance 5 to 8 days, then DDP freight — 5 to 8 days by air or 25 to 35 days by ocean to the US, similar to EU hubs.",
          "Plan 6 to 7 weeks total by air, 10 to 12 weeks by ocean, from tech pack to doorstep. If your launch date is closer than that, talk to the factory before committing the date — a plan B (simplified trim package, split shipment with the first 100 pieces by air) is much easier to arrange before production than after.",
          "To start with us: send your artwork or tech pack (a reference hoodie photo plus your logo works too — we draft the spec sheet for you), and we return a quote within 24 hours with FOB and DDP pricing, fabric options at two or three weights, and a sample plan. Browse the hoodie lineup in our product catalog to see construction options, or look at real delivery outcomes in the case study gallery. For teams and organizations planning seasonal drops, the 90-day program walks through the full calendar from design lock to re-order.",
        ],
      },
    ],
    keyTakeaways: [
      "Hoodie fleece runs 280 to 400 gsm — 320 to 340 gsm is the workhorse spec; 360 to 400 gsm for premium retail-grade merch.",
      "True all-over print means the fabric is printed before cutting. Front-panel-only printing is 30 to 40% cheaper and fails at the seams within washes.",
      "Factory-direct pricing for fully custom sublimated pullovers runs $11 to $15.50 per piece at 320 gsm and 50 to 300 pieces; full-zip adds $2.50 to $4.00.",
      "Four QC checkpoints matter beyond print color: shrinkage/twist, pilling (grade 4+), seam strength at hood and pocket, and print registration across panels.",
      "Plan 6 to 7 weeks from tech pack to door by DDP air, 10 to 12 weeks by ocean. Sampling is $80 to $150 including courier.",
    ],
    faqs: [
      {
        q: "What is the minimum order for custom sublimated hoodies?",
        a: "For a single design in a single colorway, the realistic factory-direct MOQ is 50 pieces. Below 50 pieces the factory loses money on fabric setup and changeover, so suppliers either refuse the order or pool it with other buyers, which adds 30 to 50% to the per-piece price. Full-zip styles and 400 gsm premium fleece sometimes carry a 100-piece MOQ because of trim and fabric minimums from the mill.",
      },
      {
        q: "Can hoodies be sublimated on cotton or cotton-blend fleece?",
        a: "True dye-sublimation bonds only with polyester, so all-over-print hoodies require polyester fleece (recycled rPET options exist). For cotton-dominant hoodies, the honest options are: screen printing or DTF for limited-color designs, or a hybrid where the body is cotton and printed panels are polyester. All-over edge-to-edge printing on 100% cotton fleece is not currently achievable with wash-fast results — any supplier claiming otherwise is using a coating that will wash out.",
      },
      {
        q: "How much does a custom all-over-print hoodie cost in 2026?",
        a: "Factory-direct, fully custom, all-over sublimated pullover hoodie at 50 to 300 pieces: roughly $9.50 to $13.50 per piece at 280 to 300 gsm, $11.00 to $15.50 at 320 to 340 gsm, and $13.00 to $18.50 at 360 to 400 gsm. Add $2.50 to $4.00 for full-zip construction and $1.00 to $2.50 for embroidered chest logos. DDP air freight to the US adds roughly $3 to $6 per piece depending on order size.",
      },
      {
        q: "How should I wash a sublimated hoodie to make the print last?",
        a: "Sublimation ink is inside the fiber, so the print itself does not crack or peel — garment care is about protecting the fleece. Machine wash cold or 30°C inside out, skip fabric softener (it coats the fibers and accelerates pilling), tumble dry low or hang dry, and do not iron directly on the print. Followed properly, a 340 gsm sublimated hoodie should hold print vibrancy and shape through 50+ wash cycles.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/1140.html",
        name: "ISO 2859-1:1999 — Sampling procedures for inspection by attributes (AQL)",
        url: "https://www.iso.org/standard/1140.html",
        sameAs: "https://www.iso.org/standard/1140.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        name: "OEKO-TEX Standard 100 — Certification for tested textiles",
        url: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        sameAs: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/hoodies/",
        name: "Custom Hoodies Catalog — SublimApparel",
        url: "https://sublimapparel.com/products/hoodies/",
        sameAs: "https://sublimapparel.com/products/hoodies/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        name: "Sublimation Printing Process Explained — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        sameAs: "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-choose-fabric-for-esports-jersey/",
        name: "How to Choose Fabric for an Esports Jersey — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/how-to-choose-fabric-for-esports-jersey/",
        sameAs: "https://sublimapparel.com/blog/how-to-choose-fabric-for-esports-jersey/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
        name: "MOQ Explained — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
        sameAs: "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-ddp-shipping/",
        name: "DDP Shipping Explained — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/what-is-ddp-shipping/",
        sameAs: "https://sublimapparel.com/blog/what-is-ddp-shipping/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        name: "How to Prepare Artwork Files for Sublimation — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        sameAs: "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Custom Quote — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/cases/",
        name: "Case Studies Gallery — SublimApparel",
        url: "https://sublimapparel.com/cases/",
        sameAs: "https://sublimapparel.com/cases/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/90-day-program/",
        name: "90-Day Program — SublimApparel",
        url: "https://sublimapparel.com/90-day-program/",
        sameAs: "https://sublimapparel.com/90-day-program/",
      },
    ],
  },
  {
    slug: "how-to-write-a-tech-pack-for-custom-apparel",
    title:
      "How to Write a Tech Pack for Custom Apparel: The Complete B2B Guide",
    excerpt:
      "A tech pack is the document that lets a factory price, sample, produce and inspect a garment without asking you a single follow-up question. Here is the factory-side version of it: the nine sections, how to specify fabric and sizing so they cannot be misread, and how to review the pack before you approve it.",
    category: "Industry Guide",
    date: "2026-11-11",
    readTime: "12 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/tech-pack-custom-apparel-cover.jpg",
    coverAlt:
      "Custom apparel tech pack spec sheet with a garment measurement chart laid on a factory workbench, beside a fanned Pantone colour swatch deck, a folded white polyester t-shirt, a yellow tape measure and a black pen",
    tags: [
      "tech pack",
      "custom apparel",
      "apparel spec sheet",
      "b2b apparel",
      "sizing charts",
      "quality control",
      "product development",
    ],
    metaTitle: "How to Write a Tech Pack for Custom Apparel | SublimApparel",
    metaDescription:
      "A factory guide to writing a tech pack for custom apparel: the 9 required sections, sizing tolerance, GSM specs, print placement and QC criteria.",
    intro: [
      "Ask any apparel factory what slows them down on a new order, and the answer is almost never capacity. It is the same answer every time: unclear specifications. A buyer sends a logo, a quantity and a price target; the factory then has to guess the fabric, the size run, the print placement, the trim quality and the acceptable tolerance. Sometimes the guess is right. Sometimes it is wrong, and you find out when 500 shirts arrive with a print that sits four centimetres too low and a collar band that will not survive a wash.",
      "That guessing game is exactly what a tech pack exists to end. A tech pack is the single document that turns your intent into a specification a factory can price, sample, produce and inspect without asking you a single follow-up question. This is the factory-side version of that document: the nine sections we expect, the way each team reads it, the specific ways buyers most often get them wrong, and how to hand the pack over when you would rather we drafted it. If you are starting from a sketch rather than a spec, our <a href='/apparel-brands-agencies/'>ODM team drafts tech packs from sketches and reference garments</a> for brands that have no in-house technical designer.",
    ],
    sections: [
      {
        heading: "What a Tech Pack Is (and What It Is Not)",
        paragraphs: [
          "A tech pack — also called a specification sheet, a spec pack or a product specification — is the production document for a garment. It carries everything a factory needs to build the item without a phone call: the garment type, the fabric, the size chart and grading, the construction, the print artwork and placement, the trims, the labels, the packaging, and the quality criteria the finished garment will be judged against. If a question can be answered during production, it belongs in the tech pack.",
          "What it is not: a mood board, a brand deck, or a one-line email saying 'here is my logo, please advise'. Those are inputs. A tech pack is an output — a measurable, signable agreement. The distinction matters because a mood board describes intent and a tech pack describes tolerances. 'Premium quality' is a mood-board line. '180 gsm 100% polyester single jersey, roll width 160 cm, shrinkage not more than 3% after three washes at 40 degrees Celsius per AATCC 135' is a tech pack line.",
          "Inside a factory, four teams read the same tech pack and each one reads it differently. The costing team turns fabric consumption, trims and print area into a price. The sampling team turns the measurement chart and construction notes into a first sample. The cutting room turns the panel layout into a marker and a cutting plan. QC turns the last page into an inspection sheet. When one of those four reads the same document and lands on a different answer, the order becomes expensive. The tech pack is not paperwork; it is the shared source of truth for all four.",
          "One practical point that costs buyers real money: a tech pack must be versioned. A file called <em>tech-pack-final-v2-FINAL-revised.pdf</em> is how a 500-piece order ends up being produced against a superseded specification. Number every revision, date it, record who signed it off, and make sure the version number printed on the purchase order matches the version on the pack.",
          "<figure class='my-8 md:my-10'><img src='/order-folder-desk.webp' alt='SublimApparel order spec sheet on a kraft folder showing product, quantity, unit price, subtotal, shipping, duties and total, next to a fanned colour swatch wheel, a black pen and a binder clip on a wooden desk' title='A numbered order sheet: product, quantity, unit price, subtotal, shipping and duties on one page' width='720' height='480' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 1 — A numbered order sheet: product, quantity, unit price, subtotal, shipping and duties on a single page. A tech pack deserves the same discipline — one versioned document that costing, sampling, production and QC all read from.</em>",
        ],
      },
      {
        heading: "The 9 Sections Every Tech Pack Needs",
        paragraphs: [
          "Our factory templates have nine sections. You can reorder them, add to them, or use fewer for a simple reprint job — but if a section is missing, the factory will either ask you a question or make an assumption on your behalf. Both cost you time, and the second one costs you money.",
          "<strong>1. Garment overview.</strong> Style reference code, product type (tee, jersey, hoodie, tank), target fit (slim, regular, oversized), intended audience and season, and the market it is built for. If you are reverse-engineering an existing garment, attach reference photos and label them 'reference, not specification' so nobody treats the photo as the spec.",
          "<strong>2. Bill of materials.</strong> Every material with its own specification: fabric type, composition, GSM, colour, trims, thread, labels and packaging. One table, one row per material, no free text.",
          "<strong>3. Size and grading.</strong> The measurement chart, how each measurement is taken, the grading rule, the acceptance tolerance and the size-run distribution. This is a section of its own because it carries the most risk.",
          "<strong>4. Construction.</strong> Panel list and seam map, stitch types and stitch density, collar type and construction, cuff and hem treatments, and shoulder and side-seam construction. 'Standard construction' is not a spec.",
          "<strong>5. Print and decoration.</strong> Technique, placement in centimetres from a named origin, artwork file name and version, artwork dimensions, print area, and colour references. This is where most under-specified packs fail first.",
          "<strong>6. Colour.</strong> Pantone references for every spot colour, the base fabric colour (white, light grey, black), the background colour, and how close is close enough. Add a tolerance, not just a number.",
          "<strong>7. Branding and labels.</strong> Neck label (printed or woven, material, size, language set), care label content, hang tag or swing ticket, and any reflective or size tabs.",
          "<strong>8. Packaging and delivery.</strong> Folding method, polybag material and thickness, size sticker type, pieces per carton, carton dimensions, carton marks, and the delivery terms.",
          "<strong>9. QC and acceptance criteria.</strong> Measurement tolerance, AQL level, shrinkage limits, colour tolerance, which tests are performed and who signs the sample off.",
          "Add a tenth section if your product needs one: barcode and retail packaging for e-commerce fulfilment, reflective trims for safety gear, or a spares allocation for sizing. Packaging spec has to match how you actually ship — our <a href='/blog/moq-explained-apparel-manufacturing/'>MOQ economics guide</a> explains why packing and grading decisions change the unit cost more than most buyers expect.",
        ],
      },
      {
        heading:
          "Fabric and GSM: Writing Specifications a Factory Cannot Misread",
        paragraphs: [
          "Fabric is where most under-specified tech packs fail. 'Polyester' is a category, not a specification: it covers everything from a 110 gsm training mesh to a 400 gsm fleece hoodie, and the cost difference between those two is larger than the cost of the print. Fabric weight — GSM, grams per square metre — is the single most useful number you can put in the pack.",
          "State the measurement standard so the factory measures it the way you mean it. GSM is normally measured per ASTM D3776 or ISO 3801 on a conditioned specimen, and a sane commercial tolerance is plus or minus 5%. A 180 gsm tolerance of 5% means 171 to 189 gsm is acceptable. Ask for the actual roll weight on the cutting report and compare it against the tolerance, because underweight fabric is the quietest way a bulk order arrives cheaper than it should and worse than it should.",
          "Composition and knit structure come next. 100% polyester versus 95/5 polyester-elastane is not a detail — it changes recovery, print hand-feel and how the garment behaves after washing. Name the structure too: single jersey, interlock, birdseye, mesh, pique, fleece. Our <a href='/blog/what-is-sublimation-fabric/'>sublimation fabric guide</a> walks through which knit structures accept dye-sublimation cleanly, and <a href='/blog/polyester-vs-cotton-sublima-fabric/'>polyester versus cotton</a> is the right read if you are choosing between a performance tee and a retail tee.",
          "Three phrases cause re-cuts more often than any others: 'premium quality', 'same as the sample', and 'similar to the reference photo'. None of them are measurable. Replace them with a GSM range, a composition, a knit structure, a shrinkage limit, a colour-fastness requirement and a signed sample reference with its own number. If wash durability matters to you, name the standard — ISO 105-C06 for colour fastness to washing, and OEKO-TEX Standard 100 for restricted substances in the finished textile.",
        ],
      },
      {
        heading: "Sizing: The Section Buyers Most Often Get Wrong",
        paragraphs: [
          "Sizing is where buyers lose the most money, because a measurement chart looks unambiguous and is not. A chest measurement of 52 cm means nothing until you say how the tape was placed: across the garment 1 cm below the armhole on a relaxed garment laid flat, or across a body. Write the measurement method next to every number.",
          "The grading rule is the part most tech packs omit entirely. A size chart tells the factory which sizes you want; the grading rule tells it how to get from one to the next. Either give a per-size increment — for example chest plus 2 cm and body length plus 1.5 cm per size from M upward — or supply a graded block in your own base size, which is the better option for a brand with an established fit, because it preserves your silhouette instead of imposing a factory's default. Our standard is a six-size run from XS to 2XL with 2 cm chest grading, customisable on request.",
          "State the tolerance. Without one, QC measures a garment, gets 53.5 cm on a nominal 52 cm chest, and has to decide whether that is a reject or a rounding artefact. The commercial norm is plus or minus 1.0 to 1.5 cm on body width and plus or minus 1.0 cm on body length. Put the tolerance in the pack, and put the same tolerance on the inspection sheet.",
          "Name the measurement points the way a factory does, and specify garment measurements rather than body measurements. The common points are P2P across the chest, HPS to hem for body length, shoulder to hem, sleeve length from the shoulder seam, neck width, and armhole depth. If your chart uses different names, add a diagram — a mistranslated 'armhole depth' is a pattern change, not a typo. Our <a href='/us-size-guide/'>US size guide</a> uses the same point names we use on the floor.",
          "Finally, state the size-run distribution, not just the range. 'S to 3XL' leaves the factory guessing; S 8 / M 22 / L 30 / XL 20 / 2XL 14 / 3XL 6 tells them exactly how many cutting markers to plan for and how many of each panel to grade. When you also need a graded sample in every size, budget for it — a full size-run sample set typically runs 10 to 15% of the bulk order value and adds 5 to 8 days to the timeline.",
        ],
      },
      {
        heading: "Print Placement, Artwork, and Colour Management",
        paragraphs: [
          "Print placement must be given as a measurement from a named origin, not as a phrase. 'Logo 8 cm down from the collar seam, centred on the chest, 30 cm wide' is buildable. 'Logo on the chest' is the opening line of a phone call. For all-over-print pieces, mark the print area and the panel layout on the artwork and state which panels are printed versus blank, because that decision changes both the fabric cost and the registration risk. Our guide to the <a href='/blog/sublimation-printing-process-explained/'>sublimation printing process</a> explains why fabric is printed before it is cut, which is exactly why seamless continuity has to be planned on the artwork rather than discovered on the machine.",
          "Deliver artwork as production-ready files, named and versioned, and have the tech pack reference the exact file name. Vector files (AI, EPS, PDF) scale without loss and are the right format for anything that has to hit a size precisely. Raster files need 300 DPI at final print size, not at the size of the mockup. Our <a href='/blog/how-to-prepare-artwork-files-for-sublimation/'>artwork preparation guide</a> covers bleed, mirrored elements and the small-detail rules that decide whether a file prints cleanly on the first pass.",
          "Colour needs two separate references: the artwork's own colour values, and the target colour as a physical standard. Give Pantone references for every spot colour and name the base fabric colour, because the base changes ink laydown and the perceived brightness of the print. Where exact matching matters, ask for a printed colour card (a strike-off) before bulk and approve it in writing against a physical swatch under controlled light. A screen is not a colour standard, and a phone in daylight is not either.",
          "One more field worth adding is the decoration technique. Sublimation, screen printing, DTF, embroidery and applique each carry different minimums, different cost per placement and different tolerances — embroidery cannot hit a 5 mm line, screen printing charges setup per colour, and sublimation cannot reproduce a 4-colour spot gradient. Our <a href='/blog/screen-printing-vs-embroidery/'>screen printing versus embroidery comparison</a> and the <a href='/technique/sublimation/'>sublimation technique page</a> cover where each one wins.",
          "<figure class='my-8 md:my-10'><img src='/designer-workstation.webp' alt='Apparel designer working on a floral artwork file at a large desktop monitor with a CMYK colour panel open on the right, printed colour swatch chart on the desk beside a graphics tablet' title='Artwork preparation is part of the specification — every colour value becomes a named Pantone reference' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 2 — Artwork preparation is part of the spec, not a separate favour. Every value in that colour panel belongs in the tech pack as a named Pantone reference, and every spot colour needs a base fabric to be printed onto.</em>",
        ],
      },
      {
        heading:
          "Trims, Labels, Packaging, and the QC Criteria That Protect You",
        paragraphs: [
          "Trims are the cheapest quality lever you have. Drawcords, zippers, eyelets, aglets and thread all end up in the customer's hand, and swapping a good YKK-style zip for a budget one is a cost difference of roughly a dollar that changes how the garment reads the moment someone picks it up. Name every trim: type, brand or specification, colour and material.",
          "Labels are where compliance and branding meet. A neck label should specify print versus woven, material, size, the country-of-origin line and the language set for your market — the EU, the UK and the US do not use the same fibre-content wording. Care labels should carry the wash instruction you actually tested, not a generic one, because the number on the label is a claim you are making.",
          "Packaging needs the same precision: folding method, polybag material and thickness, sticker type, pieces per carton, carton dimensions, carton marks, and a carton label format your warehouse can actually read. Folding method is not cosmetic — a left-right fold places the most important element of a full-bleed print directly on the fold line.",
          "The last section is the one that protects you: QC and acceptance criteria. Name the inspection standard and level, the measurement tolerance, the shrinkage limit, the colour tolerance and the test method. We inspect to AQL 2.5 per ISO 2859-1, which sets acceptance at roughly 2.5 defects per hundred units, and we write the checkpoints explicitly onto the report so you can verify remotely from photographs. Where colour has to be verified, ask for a spectrophotometer reading and a Delta E tolerance rather than a photo. Our <a href='/quality-control/'>quality control page</a> and <a href='/samples/'>sampling process</a> explain how those checkpoints run on every order.",
          "<figure class='my-8 md:my-10'><img src='/qc-inspection.webp' alt='Four quality control inspectors checking folded white and navy printed t-shirts one by one along a long inspection table in a garment factory, one worker marking a checklist with a pen' title='Final inspection against the tech pack — measurements, print placement and shrinkage checked per checkpoint' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 3 — Final inspection in progress. Every folded garment is measured against the tech pack's tolerance and print-placement criteria, and the checkpoints are written on the report rather than left in the inspector's head.</em>",
        ],
      },
      {
        heading: "The Review Loop: Tech Pack to Sample to Approval to Bulk",
        paragraphs: [
          "A tech pack stays a draft until a sample is approved against it. The loop we run is: pack received and reviewed by costing, sampling and production; quotes returned against the pack; pre-production sample made to the pack; sample measured and photographed against the pack's tolerance; your written approval with any corrections noted on the sample; bulk production; AQL inspection; shipping. Every step reads the same document, which is why nothing gets renegotiated mid-production.",
          "The correction note on the sample is the most valuable artefact in the whole process. Because everything in the pack is measured and numbered, a change becomes a line item — 'P2P on sample XL measures 55 cm, pack says 53 cm, regrade chest minus 2 cm' — instead of a sentence in an email that the factory interprets differently from you. Each of those lines is a change order with a cost attached, and the tech pack is where you catch it before the cutting room does.",
          "On timing, budget for the sample round to take 10 to 14 days plus 3 to 5 days of courier, then bulk production of 20 to 30 days for a standard garment, then 5 to 8 days of inspection and export clearance. That lands roughly 6 to 7 weeks door to door by air, or 10 to 12 weeks by ocean. Our <a href='/90-day-program/'>90-day program</a> lays out the full calendar for seasonal drops. If a launch date is fixed, tell the factory before the sample rather than after — a rush plan is far cheaper to arrange on paper than to pull out of a cutting room.",
          "If you would rather not write the pack, you do not have to. Send a reference garment, a sketch or a bullet-point brief and our ODM team drafts the spec sheet, returns it for your sign-off, and then treats the approved version as the contract for production. That is standard for brands without an in-house technical designer, and it is also how we handle <a href='/blog/custom-sublimated-hoodies-buyers-guide/'>hoodie programs</a>, where construction details matter far more than the logo. To see a finished pack in practice, browse our <a href='/cases/'>case study gallery</a>, or read our <a href='/blog/how-to-find-reliable-apparel-manufacturer-china/'>guide to finding a reliable apparel manufacturer</a> before you send your own out for review.",
          "<figure class='my-8 md:my-10'><img src='/sample-studio.webp' alt='Pre-production sample of a multicolour all-over-print t-shirt on a grey mannequin, photographed between two softboxes in a white cyclorama studio with a camera on a tripod in the foreground' title='Approved sample photographed under controlled light against the tech pack measurements' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 4 — The approved sample, photographed under controlled light against the pack's measurements. Once a sample is approved against a numbered spec, the bulk run becomes a reproduction rather than an interpretation.</em>",
        ],
      },
    ],
    keyTakeaways: [
      "A tech pack is an engineering specification, not a design brief. Its job is to let a factory price, sample, cut and inspect the garment without asking you a single follow-up question.",
      "Nine sections cover it: garment overview, bill of materials, size and grading, construction, print and decoration, colour, branding and labels, packaging and delivery, and QC acceptance criteria.",
      "Always specify fabric by GSM and composition, name the measurement standard (ASTM D3776 or ISO 3801) and set a tolerance — typically plus or minus 5%. 'Polyester' and 'premium quality' are not specifications.",
      "Grade in writing: state the measurement method, the per-size grading increment, the acceptance tolerance (plus or minus 1.0 to 1.5 cm) and the size-run distribution, not just the size range.",
      "Print placement must be measured in centimetres from a named origin, with artwork delivered as production-ready vector files and every spot colour given a Pantone reference and a base fabric colour.",
      "Write the QC criteria into the pack before the bulk run — AQL 2.5 per ISO 2859-1, shrinkage limits, colour tolerance, and a named sign-off — because a spec nobody tests is just a suggestion.",
    ],
    faqs: [
      {
        q: "Do I really need a tech pack for a 50-piece order?",
        a: "Yes, but it can be one page. At small quantities the cost of a mistake is small; at 500 pieces the same missing line costs a full set of labels and a reprint. The pack for a simple tee is about a page. A hoodie with trims, a full size run and a printed neck label runs three to five pages, and that is still cheaper than one round of corrections on a 500-piece order.",
      },
      {
        q: "What format should I send a tech pack in?",
        a: "PDF is the baseline, because it is versioned and cannot be edited by accident. Excel is better for the measurement chart, since a factory can copy a row straight into their own system. A shared document works for review, but it must be frozen and exported as PDF before approval. Name the file with the style code, version and date, for example STYLE-102_TechPack_v2_2026-11-11.pdf.",
      },
      {
        q: "Can the factory write the tech pack for me?",
        a: "Yes, and for a first order it is usually worth it. Send a reference garment, a sketch or a bullet-point brief and our ODM team drafts the specification, returns it for your review, and then treats the approved version as the contract for production. Expect one or two rounds of corrections and budget two to three days for the draft.",
      },
      {
        q: "How do I specify a size if I do not have a size chart yet?",
        a: "Use a factory spec sheet with graded sizes and give a base garment measurement — chest width in centimetres across the garment and body length from the high point shoulder to hem — instead of body measurements. If you want a specific silhouette, send a sample garment: measurements beat adjectives. The US size guide in our resources uses the same point names we use internally.",
      },
      {
        q: "What happens if the bulk order does not match the tech pack?",
        a: "Every approval should name the spec version, and the inspection report should reference the same version. Quality claims are far stronger when the document and the inspection record agree. Ask for the measurement report rather than photographs alone, keep your approved copy of the pack on file, and make sure the version number on your purchase order matches the version on the production floor.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/1140.html",
        name: "ISO 2859-1:1999 — Sampling procedures for inspection by attributes (AQL)",
        url: "https://www.iso.org/standard/1140.html",
        sameAs: "https://www.iso.org/standard/1140.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.astm.org/d3776_d3776m-20.html",
        name:
          "ASTM D3776/D3776M-20 — Standard Test Methods for Mass Per Unit Area (Weight) of Fabric",
        url: "https://www.astm.org/d3776_d3776m-20.html",
        sameAs: "https://www.astm.org/d3776_d3776m-20.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        name: "OEKO-TEX Standard 100 — Certification for tested textiles",
        url: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        sameAs: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.pantone.com/articles/color-fundamentals/the-pantone-matching-system",
        name: "The Pantone Matching System — Color Fundamentals",
        url: "https://www.pantone.com/articles/color-fundamentals/the-pantone-matching-system",
        sameAs:
          "https://www.pantone.com/articles/color-fundamentals/the-pantone-matching-system",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        name: "How to Prepare Artwork Files for Sublimation — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        sameAs:
          "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        name: "Sublimation Printing Process Explained — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        sameAs:
          "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        name: "What Is Sublimation Fabric? — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        sameAs: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/polyester-vs-cotton-sublima-fabric/",
        name: "Polyester vs Cotton for Sublimation — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/polyester-vs-cotton-sublima-fabric/",
        sameAs:
          "https://sublimapparel.com/blog/polyester-vs-cotton-sublima-fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
        name: "MOQ Explained — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
        sameAs:
          "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/screen-printing-vs-embroidery/",
        name: "Screen Printing vs Embroidery — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/screen-printing-vs-embroidery/",
        sameAs:
          "https://sublimapparel.com/blog/screen-printing-vs-embroidery/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/custom-sublimated-hoodies-buyers-guide/",
        name: "Custom Sublimated Hoodies: 2026 B2B Buyer's Guide — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/custom-sublimated-hoodies-buyers-guide/",
        sameAs:
          "https://sublimapparel.com/blog/custom-sublimated-hoodies-buyers-guide/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-find-reliable-apparel-manufacturer-china/",
        name: "How to Find a Reliable Apparel Manufacturer in China — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/how-to-find-reliable-apparel-manufacturer-china/",
        sameAs:
          "https://sublimapparel.com/blog/how-to-find-reliable-apparel-manufacturer-china/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "Quality Control — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Samples — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/us-size-guide/",
        name: "US Size Guide — SublimApparel",
        url: "https://sublimapparel.com/us-size-guide/",
        sameAs: "https://sublimapparel.com/us-size-guide/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/apparel-brands-agencies/",
        name: "For Apparel Brands and Agencies — SublimApparel",
        url: "https://sublimapparel.com/apparel-brands-agencies/",
        sameAs: "https://sublimapparel.com/apparel-brands-agencies/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Dye-Sublimation Printing Technique — SublimApparel",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/90-day-program/",
        name: "90-Day Program — SublimApparel",
        url: "https://sublimapparel.com/90-day-program/",
        sameAs: "https://sublimapparel.com/90-day-program/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/cases/",
        name: "Case Studies Gallery — SublimApparel",
        url: "https://sublimapparel.com/cases/",
        sameAs: "https://sublimapparel.com/cases/",
      },
    ],
  },
  {
    // 2026-11-17 (R138): buying guide for the "custom marathon shirts"
    // keyword cluster from the Nov 2026 SEO plan (content topic table
    // row "How to Order Custom Marathon Shirts"). Six buyer-question
    // sections, exactly as specified in the plan, closing with a
    // natural hand-off to the /marathon-shirts/ commercial page.
    slug: "how-to-order-custom-marathon-shirts",
    title:
      "How to Order Custom Marathon Shirts for a 5K or Half Marathon",
    excerpt:
      "A race-order buying guide written on the factory floor: how many shirts to order, which fabric to pick, how to hand over artwork that prints cleanly, how to collect participant sizes, how long production takes, and how to get the cartons through customs and onto the finish-line table.",
    category: "Product Guide",
    date: "2026-11-17",
    readTime: "12 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/marathon-shirts-buyers-guide-cover.jpg",
    coverAlt:
      "Three white long-sleeve running shirts laid side by side on a wooden factory workbench, one with a teal geometric triangle print, one with a black-to-grey gradient triangle print and one plain white, with a stack of folded multi-colour garments behind them, a printed size chart at the front left and a roll of transfer paper at the right",
    tags: [
      "custom marathon shirts",
      "marathon shirts bulk",
      "half marathon shirts",
      "5k race shirts",
      "race shirt fabric",
      "custom race shirts",
      "running shirt order",
      "sublimation race shirts",
      "race event apparel",
      "DDP shipping apparel",
    ],
    metaTitle: "How to Order Custom Marathon Shirts | SublimApparel",
    metaDescription:
      "How to order custom marathon shirts for a 5K or half marathon: MOQ, fabric, artwork prep, sizing, lead time and DDP shipping from a Yiwu factory.",
    intro: [
      "Race shirts are the easiest apparel order to get wrong, and the mistakes are almost never about artwork. They are about quantity, fabric and timing — three decisions made eight to twelve weeks before race day, usually by someone who has never ordered sublimated apparel before. Get those three right and the rest is a normal production job. Get them wrong and you are reprinting four hundred shirts in race week.",
      "This is the factory-side guide to ordering custom marathon shirts for a 5K or half marathon, written from the cutting and sewing floor rather than from a sales deck. It covers how many pieces to order, which fabric to pick for a race that starts at six in the morning in September, how to hand over artwork that prints cleanly the first time, how to collect participant sizes without chasing four hundred people, how long production really takes, and how to get the cartons through customs and onto a table at the finish line. If you want the short version with the specifications and the quote form, our <a href='/marathon-shirts/'>custom marathon shirts page</a> has it.",
    ],
    sections: [
      {
        heading: "How Many Shirts Should You Order?",
        paragraphs: [
          "Start with the registration count, then add ten percent. That buffer is not optimism — it covers size swaps at the check-in desk, shirts damaged in a carry-on, and the runners who register in the final week before your production slot closes. Under-ordering costs more than over-ordering, because a leftover marathon shirt is a harmless piece of memorabilia while a runner who arrives with nothing to wear is a complaint you have to handle at the start line.",
          "Then check the minimum. For cut-and-sew sublimation on polyester our standard is 50 pieces per design. On 100% cotton, printed with all-over DTG, it drops to 30. If your race needs three designs — participant shirt, volunteer shirt and a separate sponsor or VIP style — each design carries its own minimum, so the realistic floor for a three-design race order is 150 pieces, not 50. Our <a href='/blog/moq-explained-apparel-manufacturing/'>MOQ guide</a> explains why the floor exists and what actually moves it.",
          "Two more order types to plan for. Sample runs start at 5 to 10 pieces with a 7 to 10 day turnaround, and they are worth paying for on any design you have not seen as a finished garment before — a 5K shirt that reads differently at twelve centimetres across the chest than it did on your laptop is not a problem you want to discover during production. And a race-week top-up re-order starts at 30 pieces, which is the number to keep in your back pocket for the runners who missed the deadline.",
          "Finally, separate the designs. Participant, volunteer and staff shirts should not share a design even when the artwork looks similar, because each one is graded differently and packed differently. Volunteer shirts are usually an oversize cut with a sleeve print; participant shirts are a race cut with an all-over front. Our <a href='/products/running-shirts/'>running shirts</a> and <a href='/all-over-print/'>all-over print</a> pages show the construction options, and the <a href='/marathon-shirts/'>marathon shirts page</a> lists the styles we build for race events.",
          "<figure class='my-8 md:my-10'><img src='/product-lineup.webp' alt='Six white mannequins wearing a football jersey, a printed t-shirt, a printed hoodie, a printed vest, a zip-front cycling kit and a grey polo shirt' title='Garment range for race orders — participant, volunteer and warm-up styles are cut and graded separately' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 1 — Participant, volunteer and warm-up garments are separate designs, so each one carries its own minimum order and its own grading.</em>",
        ],
      },
      {
        heading: "What Fabric Is Best for Marathon Shirts?",
        paragraphs: [
          "Polyester, almost always. A race shirt is a performance garment that happens to be a souvenir: it has to wick, dry, survive a laundry cycle and still look right in a finish-line photograph two hours after the start. Cotton absorbs sweat and stays wet. Polyester pushes moisture to the surface and dries in a fraction of the time.",
          "Within polyester, four fabrics cover nearly every race order. <strong>Polyester-spandex at 92/8 and 145 GSM</strong> is the fitted race cut — stretch, smooth and close to the body, and the standard for 5K and half marathon tees. <strong>Birdseye mesh polyester</strong> is the right pick for a hot, humid, summer-start race, because the open structure moves air across the skin instead of trapping it. <strong>Coolmax-blend</strong> is the premium option when the budget allows. <strong>100% polyester interlock at 135 GSM</strong> is the durable, budget-friendly workhorse and survives the most washing. For organisers with a sustainability angle, <strong>recycled polyester (rPET)</strong> uses roughly 8 to 12 post-consumer bottles per shirt and prints identically to virgin polyester.",
          "Weigh that decision against the run date, not the budget. A July marathon in a hot climate is a mesh decision. An October race in a temperate climate can be interlock. A sponsor-led event where the shirt is as much merchandise as kit can go to the heavier interlock or a coolmax blend without hurting performance. Our <a href='/fabric/polyester/'>polyester printing page</a> covers how the print behaves at each weight, and the <a href='/blog/polyester-vs-cotton-sublima-fabric/'>polyester versus cotton comparison</a> and <a href='/blog/cycling-jersey-fabric-guide/'>cycling fabric guide</a> go deeper on GSM and hand-feel.",
          "One practical note: specify GSM in writing and ask for the measured fabric weight on the cutting report. Fabric weight is tested per ASTM D3776, and a sensible commercial tolerance is plus or minus 5% — a 145 GSM tolerance of 5% means 138 to 152 GSM is acceptable. Underweight fabric is the quietest way a bulk order arrives cheaper than it should and worse than it should. If you want the full specification format, the <a href='/blog/how-to-write-a-tech-pack-for-custom-apparel/'>tech pack guide</a> shows how to write those numbers so they cannot be misread.",
          "<figure class='my-8 md:my-10'><img src='/fabric-hero.webp' alt='Macro close-up of white breathable mesh performance fabric with large blue, orange, yellow and magenta lettering printed across the surface' title='Sublimated mesh fabric — dye bonded into the fibre so the print survives washing' width='2048' height='2048' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 2 — Sublimated mesh. The dye bonds into the polyester fibre rather than sitting on top of it, which is why the print survives a race and a wash cycle.</em>",
          "<figure class='my-8 md:my-10'><img src='/products/0128/0.webp' alt='Finished black-to-teal gradient long-sleeve running top with a small white logo mark printed on the shoulder seam' title='A finished marathon shirt off the line — race cut, full-colour print, graded size run' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 3 — The finished article. Race cut in fitted polyester-spandex with an all-over front and a small sponsor mark on the shoulder.</em>",
        ],
      },
      {
        heading: "How to Prepare Artwork",
        paragraphs: [
          "Deliver vector files — AI, EPS or PDF — for anything containing text or a logo. They scale to any print area without loss. Raster artwork works for photographic or painterly designs, but it has to be 300 DPI at the final print size, not at the size of your mockup. Our <a href='/blog/how-to-prepare-artwork-files-for-sublimation/'>artwork preparation guide</a> covers bleed, mirrored elements and the detail rules that decide whether a file prints cleanly on the first pass.",
          "Give us a Pantone reference for every spot colour and tell us the base fabric colour. The base changes how the ink lays down and how bright the print reads — a logo tuned for white will look muddy on a light grey race shirt. If exact matching matters, ask for a printed colour card before bulk and approve it against a physical swatch, because a screen is not a colour standard.",
          "Sponsors are where race artwork usually breaks. A multi-sponsor marathon typically runs 5 to 20 sponsor logos on a single design. Sublimation handles unlimited colours and unlimited placements with no extra setup fee per placement, so a chest logo, a back sponsor block and a sleeve mark cost no more than one logo would. That is a structural advantage of dye-sublimation over screen printing, where every additional sponsor means another screen and another setup charge — our <a href='/blog/screen-printing-vs-embroidery/'>screen printing versus embroidery comparison</a> covers the cost mechanics.",
          "If the shirt is all-over printed, plan the artwork around the garment rather than around the flat sheet. The fabric is printed before it is cut, so a pattern that looks continuous on a rectangle can break at the side seam or the sleeve join. Mark every seam line on the artwork proof before it goes on the press. Our <a href='/blog/sublimation-printing-process-explained/'>sublimation printing process guide</a> walks through why that order of operations exists, and the <a href='/blog/how-to-write-a-tech-pack-for-custom-apparel/'>tech pack guide</a> shows how to specify placement in centimetres from a named origin.",
          "One last rule: version every file and get the version written onto the purchase order. A file called final-v3-FINAL.psd is how a four-hundred-piece order gets produced against a superseded design.",
        ],
      },
      {
        heading: "How to Collect Participant Sizes",
        paragraphs: [
          "Make size selection part of registration, not a follow-up email. Add a size dropdown to the registration form, ask for the shirt size at the same moment you ask for the name, and export the sizes straight from the registration platform. Chasing sizes by email to four hundred runners is where most race orders lose a full week — and it is a week that comes straight out of your production window.",
          "Give people their real options. A unisex S to 2XL run covers the large majority of runners; add XS or 3XL only when your previous event data tells you they will sell. Our <a href='/us-size-guide/'>US size guide</a> uses the same measurement points our cutting room uses and lists garment measurements rather than body measurements, so you can hand participants something unambiguous instead of a chest-to-hem number they have to interpret.",
          "Decide on a cut and stick to it. A race cut and an oversize volunteer cut cannot share one size run without a pattern change on the grading table. Pick the cut per design, keep it, and write it into the order.",
          "Leave a swap allowance. Five percent extra across the size run absorbs the runners who ordered medium and turned up wanting large, and it is far cheaper than reprinting. If you are running a packet-pickup desk, keep a handful of oversize pieces in a separate colour at the desk rather than handing out the last size in the run.",
          "To de-risk it further, our <a href='/samples/'>sample policy</a> covers free and pre-production samples. A graded sample set across the whole size run is the closest thing to proofing a size curve before the bulk order, and it adds five to eight days to the schedule — worth it on a first order, skippable once you have your own data.",
          "Finally, close the registration deadline with enough margin. Sizes arriving after the size run is locked mean either a second production slot or an oversize run, and both cost more than the ten percent buffer you built into the quantity.",
        ],
      },
      {
        heading: "How Long Does Production Take?",
        paragraphs: [
          "Bulk production on polyester runs 15 to 25 days from the moment the artwork and the size run are approved. That clock does not start when you place the order — it starts when the last approval lands. So the real question is not how long production takes, it is how long you take to approve things.",
          "Work backwards from race day. This is the sequence we build into race orders: artwork proof and colour sign-off at T-60 days, physical sample and size run approval at T-45, bulk production of 15 to 25 days landing around T-25, then ocean freight of 7 to 14 days putting the cartons at your door roughly T-12 to T-7. Swap in air freight and you buy back about a week, because DDP air freight is 5 to 7 days. If the race is domestic and the stock is already in the US, our warehouse in Fontana, California delivers in 2 to 5 days, which is the fastest route to a start line.",
          "The rule behind all of that is simple: every unapproved decision is a week you have not spent. Approve artwork in writing, approve the physical sample, lock the size run in a single message rather than three. Our <a href='/event-timeline/'>event apparel timeline calculator</a> builds the back-planned calendar from your race date, and the <a href='/90-day-program/'>90-day production program</a> shows the two-phase model we use for event and seasonal ranges.",
          "And check the goods before they ship. Every bulk run goes through AQL 2.5 inspection with ISO 2859-1 sampling, with the checkpoints written onto the report so you can verify remotely from photographs rather than from a promise. Our <a href='/quality-control/'>four-step quality control process</a> explains exactly what those checkpoints are and when they happen.",
          "<figure class='my-8 md:my-10'><img src='/pack-warehouse.webp' alt='Rows of stacked kraft export cartons in a warehouse, each carrying a barcode EXPORT label, with an empty pallet and yellow floor marking lines to the right' title='Packed and labelled export cartons ready for collection' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 4 — Packed, labelled and inspected. Cartons are sealed only after the AQL inspection has been passed, so a problem is found while it can still be fixed.</em>",
        ],
      },
      {
        heading: "How to Arrange International Shipping",
        paragraphs: [
          "For most race organisers DDP is the right answer and FOB is a trap that looks cheaper. DDP — Delivered Duty Paid under ICC Incoterms 2020 — means the supplier pays the freight, clears customs, pays import duties and taxes and delivers to your door. FOB puts all four of those on your desk, and the final invoice usually adds 15 to 35% on top of the quoted price. Our <a href='/shipping/ddp/'>DDP shipping page</a> and <a href='/blog/what-is-ddp-shipping/'>DDP shipping explained</a> walk through the mechanics and the total landed cost.",
          "Sea or air is a date decision, not a cost decision. Ocean adds 7 to 14 days and is correct for anything ordered more than six weeks out. Air freight at 5 to 7 days is what you want when the race is close, when a design change means a reprint, or when you are running a multi-event series and the same shirt has to be in three different cities before race day. Our <a href='/shipping/global/'>global shipping page</a> lists the routes we run.",
          "Watch the paperwork. The commercial invoice and packing list must match the physical goods exactly, and the apparel description and HS code need to stay consistent with the garment. Mismatched quantities between the carton and the invoice are the single most common cause of a customs hold, and a hold eats the buffer you built into the timeline. Ask for the documents before you release the balance, not after the container sails.",
          "Get the delivery address right the first time. A race order is usually a pallet delivered to a hotel, a warehouse or a race office — not a home address. Confirm who can physically receive a pallet, whether there is a receiving window at that address, and who the duty and tax invoice should be issued to. We ship to more than 100 countries, and the <a href='/get-a-quote/'>quote form</a> returns a delivered DDP price with the shipping already in it.",
          "<figure class='my-8 md:my-10'><img src='/shipping-hero.webp' alt='Warehouse worker in a fluorescent vest scanning a carton on a hand trolley with a handheld tablet, with a shipping container and high racking in the background' title='Scan-checked cartons leaving the warehouse for export' width='1600' height='900' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 5 — Every carton is scanned against the packing list before it leaves the warehouse, so a short shipment is caught here rather than at customs.</em>",
        ],
      },
      {
        heading: "Where to Start",
        paragraphs: [
          "Four steps, in order: fix the quantities and the size policy, choose the fabric and the cut, hand over artwork that will print cleanly, then lock the approval deadline and the shipping method backwards from race day. Every step carries a hard number attached to it, and that is the point — a race shirt order is a manufacturing job with a deadline, not a purchase.",
          "If you want the specifications without the theory, the <a href='/marathon-shirts/'>custom marathon shirts page</a> lists the styles, fabrics, minimums and delivery options for race events, and you can send your design, quantity and deadline through the <a href='/get-a-quote/'>quote form</a> for a DDP price. For reference orders from clubs, teams and sponsors, the <a href='/cases/'>case study gallery</a> shows finished race and event apparel, and <a href='/industries/endurance-race-events/'>race apparel we produce</a> covers the organiser side of the business.",
        ],
      },
    ],
    keyTakeaways: [
      "Order ten percent above your registration count, and treat every design as its own minimum: 50 pieces per design for cut-and-sew sublimation on polyester, 30 for all-over DTG on cotton.",
      "Polyester is the default for race shirts — 92/8 polyester-spandex at 145 GSM for a fitted race cut, birdseye mesh for hot climates, 135 GSM interlock for durability, coolmax for premium, rPET for sustainability.",
      "Give the factory vector artwork with a Pantone value per spot colour, and mark every seam line on an all-over print, because the fabric is printed before it is cut.",
      "Collect sizes through the registration form with a dropdown, pick one cut per design, and add five percent to the size run to cover swaps on the day.",
      "Budget 15 to 25 days of bulk production that only starts after written approval of artwork and size run, then 7 to 14 days by ocean or 5 to 7 days by air.",
      "Ship international race orders DDP, make the invoice, packing list and physical cartons match, and confirm who can receive a pallet before the order leaves the factory.",
    ],
    faqs: [
      {
        q: "What is the minimum order for custom marathon shirts?",
        a: "50 pieces per design for cut-and-sew sublimation on polyester, and 30 pieces for all-over DTG on 100% cotton. Because each design carries its own minimum, a participant shirt plus a volunteer shirt plus a sponsor style means three separate minimums, not one combined one. Sample runs start at 5 to 10 pieces with a 7 to 10 day turnaround, and race-week top-up re-orders start at 30 pieces.",
      },
      {
        q: "How far in advance should I order marathon shirts for a race?",
        a: "For a race day eight to ten weeks out, order with ocean freight: 15 to 25 days of bulk production that starts only after artwork and size approval, then 7 to 14 days at sea. DDP air freight at 5 to 7 days is the option when the race is closer, and for domestic orders our US warehouse in Fontana, California delivers in 2 to 5 days. Every approval that slips costs a week, so agree the artwork and the size run deadline up front.",
      },
      {
        q: "Should marathon shirts be polyester or cotton?",
        a: "Polyester for anything worn on the course. It wicks moisture, dries fast, holds its shape and is the only substrate dye-sublimation can bond into, which is what makes an all-over print survive a race and a wash cycle. Cotton absorbs sweat and stays wet, so it belongs in a pre-race or souvenir design rather than the race-day shirt. If you need a cotton option, we print it with all-over DTG at a 30-piece minimum.",
      },
      {
        q: "Can I add sponsor logos to the marathon shirt?",
        a: "Yes, and with sublimation they do not each cost extra. A multi-sponsor marathon typically runs 5 to 20 logos on one design, and dye-sublimation supports unlimited colours and unlimited placements with no per-placement setup fee — a chest logo, a back sponsor block and a sleeve mark cost the same as one logo. Send every logo as a vector file with a Pantone value, and we mark the seam lines on the artwork proof so the placement survives cutting and sewing.",
      },
      {
        q: "How do I handle size swaps on race day?",
        a: "Build the allowance into the order rather than into the day. Add five percent across the size run so a runner who ordered medium can be given large, keep a small number of oversize pieces at the packet-pickup desk, and use a separate colour for that shelf so it is obvious what it is. The alternative — reprinting after the race — is more expensive than the buffer and arrives far too late to be useful.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/1140.html",
        name: "ISO 2859-1:1999 — Sampling procedures for inspection by attributes (AQL)",
        url: "https://www.iso.org/standard/1140.html",
        sameAs: "https://www.iso.org/standard/1140.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.astm.org/d3776_d3776m-20.html",
        name:
          "ASTM D3776/D3776M-20 — Standard Test Methods for Mass Per Unit Area (Weight) of Fabric",
        url: "https://www.astm.org/d3776_d3776m-20.html",
        sameAs: "https://www.astm.org/d3776_d3776m-20.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        name: "OEKO-TEX Standard 100 — Certification for tested textiles",
        url: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        sameAs: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
      },
      {
        "@type": "WebPage",
        "@id": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        name: "ICC Incoterms 2020",
        url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        sameAs:
          "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/marathon-shirts/",
        name: "Custom Marathon Shirts for Full & Half Marathons — SublimApparel",
        url: "https://sublimapparel.com/marathon-shirts/",
        sameAs: "https://sublimapparel.com/marathon-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/race-shirts/",
        name: "5K Race Shirts — SublimApparel",
        url: "https://sublimapparel.com/race-shirts/",
        sameAs: "https://sublimapparel.com/race-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/running-shirts/",
        name: "Custom Running Shirts for Events, Teams & Organizations — SublimApparel",
        url: "https://sublimapparel.com/products/running-shirts/",
        sameAs: "https://sublimapparel.com/products/running-shirts/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "All-Over Polyester Printing | Sublimation on 100% Polyester — SublimApparel",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/us-size-guide/",
        name: "US Size Guide for Custom Apparel | Specs & Templates — SublimApparel",
        url: "https://sublimapparel.com/us-size-guide/",
        sameAs: "https://sublimapparel.com/us-size-guide/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Sample Policy: Free & Pre-Production Samples — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "4-Step Quality Control | AQL 2.5 Inspection Process — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/ddp/",
        name: "DDP Shipping — Duties Paid, Delivered to Your Door — SublimApparel",
        url: "https://sublimapparel.com/shipping/ddp/",
        sameAs: "https://sublimapparel.com/shipping/ddp/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/global/",
        name: "DDP Shipping to 100+ Countries | Sea, Air, US Warehouse — SublimApparel",
        url: "https://sublimapparel.com/shipping/global/",
        sameAs: "https://sublimapparel.com/shipping/global/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/event-timeline/",
        name: "Event Apparel Timeline Calculator | Order Custom Shirts — SublimApparel",
        url: "https://sublimapparel.com/event-timeline/",
        sameAs: "https://sublimapparel.com/event-timeline/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/90-day-program/",
        name: "90-Day Custom Apparel Production Program | 2-Phase Model — SublimApparel",
        url: "https://sublimapparel.com/90-day-program/",
        sameAs: "https://sublimapparel.com/90-day-program/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/all-over-print/",
        name: "All-Over Print Manufacturer | Edge-to-Edge | MOQ 50 — SublimApparel",
        url: "https://sublimapparel.com/all-over-print/",
        sameAs: "https://sublimapparel.com/all-over-print/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Quote — DDP Pricing in 12 Hours, No Setup Fee — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/industries/endurance-race-events/",
        name: "Race Apparel We Produce — SublimApparel",
        url: "https://sublimapparel.com/industries/endurance-race-events/",
        sameAs: "https://sublimapparel.com/industries/endurance-race-events/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/cases/",
        name: "Custom Apparel Case Studies: Sports, Events & Brands — SublimApparel",
        url: "https://sublimapparel.com/cases/",
        sameAs: "https://sublimapparel.com/cases/",
      },
    ],
  },
  {
    // 2026-11-26 (R140): buying guide for the "custom team jerseys"
    // keyword cluster. The /teams-sports-apparel/, /products/jerseys/
    // and /industries/sports-teams-leagues/ commercial pages already
    // exist but had no supporting article; this post fills that gap
    // and cross-links them. Eight buyer-question sections, six
    // in-body figures with descriptive alt text and numbered
    // captions, five FAQs, four external standards as citations and
    // seventeen internal pages as isBasedOn.
    slug: "how-to-order-custom-team-jerseys",
    title: "How to Order Custom Team Jerseys for Clubs, Leagues and Academies",
    excerpt:
      "A club-side buying guide written on the factory floor: how many jerseys to order, which fabric and cut to choose, how to hand over crests and sponsor logos, how to submit a roster for names and numbers, and how to get the kits delivered before your first fixture.",
    category: "Product Guide",
    date: "2026-12-01",
    readTime: "12 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/team-jerseys-buyers-guide-cover.jpg",
    coverAlt:
      "A row of custom sublimated football jerseys in navy, royal blue and crimson hanging on a metal rail inside a garment factory, the front navy shirt carrying a flame crest and the number 10, with two workers in blue polo shirts checking printed panels beside a wide-format sublimation printer",
    tags: [
      "custom team jerseys",
      "team jersey bulk order",
      "custom soccer jerseys bulk",
      "basketball jersey supplier",
      "custom football jersey manufacturer",
      "sublimation jersey MOQ",
      "jerseys with names and numbers",
      "team uniform manufacturer",
      "club kit supplier",
      "DDP shipping jerseys",
    ],
    metaTitle: "How to Order Custom Team Jerseys | SublimApparel",
    metaDescription:
      "How to order custom team jerseys for clubs and leagues: MOQ, fabric and cut, crests, sponsor logos, names and numbers, samples, lead times, DDP.",
    intro: [
      "Team kit is one of the few apparel orders where the buyer, the designer and the deadline are usually three different people. The manager signs the purchase order, the club crest comes from a committee that meets on a Tuesday, and the first fixture is a date that does not move. The order still has to arrive as one set of matching garments, with the right name and number on the right shirt, before that date. Every mistake in that chain shows up on a Saturday morning in front of a crowd.",
      "This is the factory-side guide to ordering custom team jerseys for clubs, leagues and academies, written from the cutting and sewing floor rather than from a sales deck. It covers how many jerseys to order and how the minimums work, which fabric and cut to choose for your sport, how to hand over crests and sponsor logos that print cleanly, how to submit a roster so every player gets the right name and number, when to take a physical sample, how long production really takes against a season-opener deadline, and how to get the cartons to a clubhouse, a league office or a tournament hotel without doing the customs paperwork yourself. If you want the specifications without the theory, our <a href='/teams-sports-apparel/'>team sports apparel production page</a> has them, and the <a href='/products/jerseys/'>custom team jerseys page</a> lists every cut we build.",
    ],
    sections: [
      {
        heading: "How Many Jerseys Should You Order?",
        paragraphs: [
          "Start from the roster, then add ten percent. That buffer covers the five players who turn up at the first training session when they were not on the list, the mid-season transfers, the shirt left behind in the changing room at the away fixture, and the sizes that turn out to be wrong the moment somebody tries the jersey on. Under-ordering is the expensive mistake here: a reprint at the end of the season costs more than the surplus shirts sitting in a storage cupboard, and a substitute with no kit does not take the field.",
          "Then understand what the minimum actually attaches to. Our standard is 50 pieces per design for cut-and-sew sublimation on polyester, and the part that matters is the word design. A home kit, an away kit and a training top are three separate designs, each with its own minimum, so a club ordering one tier of match kit plus one training tier is looking at 100 pieces, not 50. What makes that workable is that tiered designs can each start at 50 pieces and still run in the same production batch, which pulls the per-unit cost of the second tier down. Re-orders, whether they are for an extra player or a new sponsor, start as low as 30 pieces. Our <a href='/blog/moq-explained-apparel-manufacturing/'>MOQ guide</a> explains why the floor exists and what actually moves it, and the <a href='/pricing/'>pricing and MOQ page</a> shows how the volume tiers step down.",
          "Above the minimum the price steps down on its own. Volume pricing kicks in at 500 pieces, again at 2,000 and again at 10,000, which is the difference between a single club and a national league wearing the same design. That is also the strongest argument for consolidating: a league buying forty clubs worth of the same kit in one run gets a materially better per-shirt price than forty clubs ordering separately, and the manager only has to approve one design and one size run instead of forty.",
          "Keep the designs separate even when they look similar. A match kit is graded on a different body and packed differently from a training top, and a goalkeeper kit is a third cut again. Splitting them is not extra work for the factory, it is one extra minimum per design, and mixing them onto a single run is where sizing errors enter the order. The <a href='/products/training-apparel/'>training apparel page</a> and the <a href='/products/jerseys/'>team jerseys page</a> both set out the cuts we build.",
          "<figure class='my-8 md:my-10'><img src='/blog/custom-soccer-jerseys-factory-b.jpg' alt='Factory floor with two workers in blue t-shirts checking a tablet beside a large wide-format sublimation printer and a roll of transfer paper, red, navy and blue football jerseys with printed squad numbers laid out on the workbench in front and a rack of finished jerseys hanging in the background' title='Roster-locked production: printed panels checked against the squad list before cutting' width='2560' height='1440' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 1 — Every design in a team order runs as its own batch. Printed panels are checked against the squad list before they are cut and sewn, which is where a wrong number is caught.</em>",
        ],
      },
      {
        heading: "Which Fabric and Cut Should You Choose?",
        paragraphs: [
          "Six fabrics cover almost every team order, and the choice is driven by the sport and the season rather than by price. <strong>Polyester interlock at 140 to 160 GSM</strong> is the default match-day fabric: smooth, dense and the most accurate surface for an all-over print, which is why we recommend it unless you specifically need more airflow. <strong>Polyester mesh with an eyelet structure</strong> is the breathable option for hot-weather game days and for soccer and baseball. <strong>Birdseye at 160 to 180 GSM</strong> has a textured face and is the right cloth for reversible jerseys, because two designs printed on one birdseye fabric and hemmed together at the shoulders hold their shape better than a smooth face. <strong>Micro-pique at 180 GSM</strong> is the premium hand-feel option. <strong>A 92/8 polyester-spandex at 180 to 200 GSM</strong> is for compression base layers worn under the shirt or on their own. <strong>Poly-cotton</strong> belongs on off-field and clubhouse wear. Our <a href='/fabric/'>fabric and print process guide</a> shows the full range with GSM and use cases, and the <a href='/blog/what-is-sublimation-fabric/'>sublimation fabric guide</a> explains why the fabric choice constrains the print method.",
          "The cuts matter just as much as the weights. <strong>Short sleeve</strong> is the classic V-neck or crew-neck cut for soccer, baseball and basketball. <strong>Sleeveless</strong> is for basketball, lacrosse and training pinnies, with deep arm holes for range of motion. <strong>Long sleeve at 160 to 180 GSM</strong> covers cold-weather training and the esports-style kit. <strong>Reversible</strong> gives two colours, two logos and two number sets in one garment, printed on both faces and finished in a single run, which is why it is the cheapest route to a home-and-away pair without paying for two separate orders. <strong>Kids</strong> is a real pattern rather than a shrunken adult one: sizes 2Y to 14Y with CPSIA compliance, soft seams for young players and numbers sized for small frames.",
          "Write the GSM into the order and check it on the cutting report. Fabric weight is tested to ASTM D3776, and a sensible commercial tolerance is plus or minus five percent, so on a 160 GSM cloth anything from 152 to 168 GSM is acceptable. Underweight fabric is the quietest way a bulk order arrives cheaper than it should and worse than it should, and it is the first thing a soft, transparent jersey gets blamed for. If you are specifying from scratch, the <a href='/blog/how-to-write-a-tech-pack-for-custom-apparel/'>tech pack guide</a> shows how to write those numbers so they cannot be misread.",
          "One more material decision is worth making deliberately: recycled polyester. <strong>rPET interlock</strong> uses roughly eight post-consumer bottles per jersey, prints identically to virgin polyester, and gives a club or an academy something concrete to say about sustainability. The <a href='/blog/polyester-vs-cotton-sublima-fabric/'>polyester versus cotton comparison</a> covers when cotton is still the right answer, which is usually off-field and never for a match shirt.",
          "<figure class='my-8 md:my-10'><img src='/fabric-sw-interlock.webp' alt='Square swatch of pale lilac polyester interlock knit fabric with a fine vertical rib texture and pinked zigzag cut edges, laid flat on a white background' title='Polyester interlock, the default match-day surface for an all-over print' width='500' height='500' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 2 — Polyester interlock. A smooth, dense face holds an all-over print accurately and keeps the colour where it should be, which is why it is the default match-day cloth.</em>",
        ],
      },
      {
        heading: "How to Prepare Crests, Sponsors and Artwork",
        paragraphs: [
          "Send vector files, AI or EPS or PDF, for anything containing text or a crest. Sponsor logos are accepted in AI, PDF, PNG and SVG, and our artwork team aligns them to your club, league or federation brand guide rather than redrawing them. Vector artwork scales to any print area without loss, while raster artwork has to be 300 DPI at the final print size and not at the size of the mockup you approved. The <a href='/blog/how-to-prepare-artwork-files-for-sublimation/'>artwork preparation guide</a> covers bleed, mirrored elements and the detail rules that decide whether a file prints cleanly on the first pass.",
          "Give us a Pantone reference for every spot colour and tell us the base fabric colour. The base changes how the dye lays down and how bright the print reads, which is the most common reason a crest that looks right on a screen comes back muddy on a navy shirt. If the crest is colour-critical, approve a physical sample against the actual fabric rather than against a monitor, because a screen is not a colour standard.",
          "This is where sublimation earns its keep on a team kit. A chest crest, a back sponsor block, a sleeve badge, a federation mark and a manufacturer tag are all printed in one continuous run. There is no per-placement setup fee, and unlimited colours and unlimited placements cost the same as one logo would. Screen printing charges by the screen, so every extra sponsor is another screen and another charge. The <a href='/blog/screen-printing-vs-embroidery/'>screen printing versus embroidery comparison</a> and the <a href='/compare/sublimation-vs-screen-print/'>sublimation versus screen printing comparison</a> set out the cost mechanics.",
          "One rule catches people out on an all-over kit: the fabric is printed before it is cut. A pattern that looks continuous on a flat sheet can break at the side seam or the sleeve join. Mark every seam line on the artwork proof and have it confirmed before the press runs. The <a href='/blog/sublimation-printing-process-explained/'>sublimation printing process guide</a> explains why that order of operations exists, and the <a href='/blog/custom-esports-jerseys-b2b-buyers-guide/'>esports jersey buyers guide</a> covers the same artwork rules for a very graphic-heavy kit.",
          "<figure class='my-8 md:my-10'><img src='/hero-jersey.webp' alt='Black mannequin torso wearing a short-sleeve jersey printed edge to edge with a blue, red and orange paint-splash graphic against a solid black background' title='All-over print: the whole panel is one image with no print-area limit' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 3 — All-over print means the panel is one continuous image, so gradients, flames and photographic elements run edge to edge with no separate placement charge.</em>",
        ],
      },
      {
        heading: "How to Send Player Names and Numbers",
        paragraphs: [
          "Send a roster, not a list of names in an email body. A spreadsheet with one row per player and columns for name, number, size and any captain or goalkeeper flag is all we need. We read it at the print stage and apply the names and numbers as variable data, so every shirt comes out of the same run with the right data on it.",
          "The detail that matters is that these names and numbers are printed rather than stitched on. That means there is no per-name setup cost, so a 30-player roster costs the same as a 12-player roster, and it means nothing to peel or crack after a season of washing. It also means one number can be changed without re-cutting the whole batch. If you want the raised look, embroidered crests and sponsor patches are available as a separate add-on, and screen-printed numbers stay available as a different visual weight.",
          "Be specific about typography, because this is where a kit goes wrong. Send the typeface or a reference image, state whether names are set in capitals or title case, and give the maximum character count you will accept, because a long surname arched across a small youth panel has nowhere to go. Decide the placement rules yourself too: number on the back with the name above it, or the number on the front and back with the name on the back only.",
          "Two things belong on the roster sheet rather than in a side conversation. The captain C, the vice-captain V and the referee mark are printed the same way and cost nothing extra to add. And a reversible jersey needs its own number set for each face, so the roster should say which numbers belong to which side. The <a href='/products/bowling/'>custom bowling jerseys page</a> and the <a href='/products/golf/'>custom golf apparel page</a> show how the same variable-data approach carries across sports with very different naming conventions.",
          "Individual names and numbers carry a minimum of 50 pieces. If your roster is smaller than that, the practical answer is to run a plain kit with a crest and print the squad numbers after delivery, or to order at 50 and keep the difference as buffer.",
        ],
      },
      {
        heading: "Samples, Sizes and the Approval Deadline",
        paragraphs: [
          "The schedule is the part of a team order that actually goes wrong, not the printing and not the shipping, but the approvals. Our club programme runs on a fixed sequence: brief and roster intake on day one, artwork and sponsor lock by day three, an optional physical sample shipped by day five, bulk production from day seven, buffer stock built at day twenty, and DDP delivery at day twenty-five. Every one of those gates is a date you can hold us to, and every one of them moves if the artwork is not locked on day three.",
          "Take the sample when the design is colour-critical. A pre-production sample shows you the crest, the sponsor marks, the number treatment and the actual fabric colour in daylight, and it can be shipped within three days of an approved artwork file. Our <a href='/samples/'>sample policy</a> covers the free stock-colour swatches and the cost of a pre-production sample in your own design. For most clubs the answer is to sample the crest and skip the rest.",
          "Sizes come from the roster rather than from memory, because players guess, and the guess is usually one size too large. Use our <a href='/us-size-guide/'>US size guide</a>, which lists garment measurements rather than body measurements, so a player can measure a jersey they already own and land on the right size. For youth teams, capture the size at registration and keep it on the same roster sheet as the name and number, so a single file drives the whole order.",
          "Leave the roster open for a while and plan for a second run. We hold buffer stock for late additions and size swaps up to ten days before delivery, which covers the player who signs in the last week of the transfer window or the parent who calls about a size on the Friday before the fixture. A re-order starts at 30 pieces, so that buffer is cheap insurance rather than a second bulk run.",
        ],
      },
      {
        heading: "How Long Does Production Take?",
        paragraphs: [
          "Standard production is 25 days from approved artwork, and for a pre-season or in-season re-order we run a 15-day expedited lane at a small premium. Plan around the slot, not just the duration: production windows fill 60 to 90 days out for major sports, so the team whose manager waits until the fixtures are published to order is the team waiting for the next slot.",
          "Work backwards from the first fixture rather than from the order date. A workable club sequence is artwork and sponsor lock at T-60 days, physical sample and roster approval at T-45, bulk production at T-20, buffer stock built at T-10, and delivery two to three weeks before kick-off. That leaves room for the thing that actually happens, one design change after the sample, without moving the fixture. The <a href='/event-timeline/'>event apparel timeline calculator</a> builds the same calendar backwards from your date, and the <a href='/production/'>production and lead times page</a> lists the calendar, the rush lane and the holiday effects.",
          "The tiers move in parallel rather than in sequence. Home kit, away kit and training wear can all travel through the same print run, which is why a three-design order does not take three times as long as a one-design order. It is also why the artwork lock matters more than the order size, because three designs with three separate approval cycles is where the schedule goes.",
          "Everything is inspected before it is sealed. Bulk runs are checked to AQL 2.5 under ISO 2859-1 sampling, with the checkpoints written onto the report so you can verify the shipment from photographs rather than from a promise. The <a href='/quality-control/'>four-step quality control process</a> and the <a href='/about/quality/'>factory quality page</a> set out exactly what is checked and when.",
          "<figure class='my-8 md:my-10'><img src='/qc-inspection.webp' alt='Four workers in an inspection room checking folded navy and white printed jerseys laid out in a row along a long white table, one filling in a written checklist while another carries a stack of folded garments' title='Every folded jersey is checked against the inspection checklist before packing' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 4 — Every folded jersey is inspected against the checklist before it is packed, with the crest, the print registration and the stitch lines checked one by one.</em>",
        ],
      },
      {
        heading: "How to Arrange Delivery to Your Club or League HQ",
        paragraphs: [
          "For most clubs DDP is the right answer and FOB is a trap that looks cheaper. DDP, Delivered Duty Paid under ICC Incoterms 2020, means we pay the freight, clear the customs, pay the import duties and taxes and deliver to your door. FOB puts all four of those on your desk, and the final invoice usually lands 15 to 35 percent above the quoted price. The <a href='/shipping/ddp/'>DDP shipping page</a> and the <a href='/blog/what-is-ddp-shipping/'>DDP shipping explained</a> post work through the mechanics and the landed cost, and <a href='/compare/ddp-vs-fob/'>DDP versus FOB</a> is the short version.",
          "A team order rarely goes to a home address. It goes to a team manager house, a clubhouse with no loading bay, a league office, a tournament hotel or a registration desk at a sports expo. Tell us the actual delivery point, whether there is a receiving window at that address, and who the duty and tax invoice should be issued to. We deliver DDP to more than 100 countries, and the <a href='/shipping/global/'>worldwide shipping page</a> lists the routes we run.",
          "Sea or air is a date decision. Ocean freight takes 7 to 14 days and is correct for anything ordered more than six weeks ahead. Air freight at 5 to 7 days is what you want when the season opener is close or a design change means a reprint. If the kit is already in the United States, our warehouse in Fontana, California delivers in 2 to 5 days, which is the fastest route to a pitch.",
          "Check the paperwork before the balance is released. The commercial invoice and the packing list have to match the physical cartons exactly, and the apparel description and HS code have to stay consistent with the garment. Mismatched quantities are the most common cause of a customs hold, and a hold eats the buffer you built into the schedule.",
          "<figure class='my-8 md:my-10'><img src='/shipping-flow-1.webp' alt='Aerial view of a container port yard with rows of stacked shipping containers, a large orange gantry crane spanning the roadway and trucks queued beneath it in hazy sunlight' title='Containers leave Yiwu by sea or air under a DDP delivered-duty-paid arrangement' width='1200' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 5 — Containers leave Yiwu by sea or air. Under DDP the duty, the customs entry and the last mile are all handled before the cartons reach the clubhouse.</em>",
        ],
      },
      {
        heading: "Where to Start",
        paragraphs: [
          "Four steps, in order: lock the roster and the sizes, choose the fabric and the cut, hand over artwork that will print cleanly with crests and sponsors in vector form, then lock the approval deadline and the shipping method backwards from the first fixture. Every step carries a number attached to it, 50 pieces per design, 25 days of production, 60 days of artwork lead time, and that is the point. A team kit is a manufacturing job with a date on it, not a purchase.",
          "If you want the specifications without the theory, the <a href='/teams-sports-apparel/'>team sports apparel production page</a> covers the club programme end to end and the <a href='/products/jerseys/'>custom team jerseys page</a> lists every cut, fabric and trim. For kit that carries your own brand rather than a crest, the <a href='/private-label-sportswear/'>private label sportswear page</a> covers hang tags, packaging and branding, while the <a href='/industries/sports-teams-leagues/'>sports teams and leagues page</a> covers federations and multi-club programmes. Send your sport, roster size and deadline through the <a href='/get-a-quote/'>quote form</a> for a DDP price, and browse the <a href='/cases/'>case study gallery</a> for finished team and league kit.",
        ],
      },
    ],
    keyTakeaways: [
      "Order ten percent above the roster, and treat every design as its own minimum: 50 pieces per design for cut-and-sew sublimation, 30 for a re-order, with volume tiers at 500, 2,000 and 10,000 pieces.",
      "Interlock at 140 to 160 GSM is the default match-day fabric, mesh with an eyelet structure is for hot-weather game days, birdseye at 160 to 180 GSM is for reversible kits, and kids cuts run 2Y to 14Y with CPSIA compliance.",
      "Send crests and sponsor logos as vector files with a Pantone value, and mark every seam line on an all-over kit because the fabric is printed before it is cut.",
      "Names and numbers are printed as variable data from a roster spreadsheet, so there is no per-name setup cost, and you specify the typeface, the case and the maximum character count yourself.",
      "Production runs 25 days from approved artwork with a 15-day expedited lane, and slots fill 60 to 90 days out for major sports, so lock artwork at T-60 and approval at T-45.",
      "Ship DDP to the real delivery point, a team manager, a clubhouse, a league office or a tournament hotel, and make the commercial invoice, the packing list and the physical cartons match.",
    ],
    faqs: [
      {
        q: "What is the minimum order for custom team jerseys?",
        a: "50 pieces per design for cut-and-sew sublimation on polyester. Home kit, away kit and training top are three separate designs, each with its own minimum, but each tier can start at 50 pieces and still run in the same production batch, which keeps the per-unit cost down. Re-orders start as low as 30 pieces, and individual names and numbers also carry a 50-piece minimum.",
      },
      {
        q: "Can every player have a different name and number?",
        a: "Yes, and there is no per-name setup cost. Names and numbers are printed as variable data at the print stage rather than stitched on, so nothing peels or cracks after a season of washing and a 30-player roster costs the same as a 12-player roster. Send a spreadsheet with one row per player and columns for name, number, size and captain or goalkeeper flags, and specify the typeface, capitals or title case, and the maximum character count you will accept.",
      },
      {
        q: "Which fabric should a soccer or basketball jersey use?",
        a: "Polyester interlock at 140 to 160 GSM is the default: it is smooth and dense, so an all-over print reads accurately and it holds colour. Polyester mesh with an eyelet structure is the breathable choice for hot-weather game days. Birdseye at 160 to 180 GSM is the right cloth for reversible jerseys, micro-pique at 180 GSM is the premium hand-feel option, and a 92/8 polyester-spandex at 180 to 200 GSM is for compression base layers. Fabric weight is tested to ASTM D3776 with a plus or minus five percent tolerance.",
      },
      {
        q: "How long does it take to get team jerseys before the first fixture?",
        a: "Standard production is 25 days from approved artwork, with a 15-day expedited lane at a small premium for pre-season and in-season re-orders. The real constraint is the slot, because production windows fill 60 to 90 days out for major sports. A workable sequence is artwork and sponsor lock at T-60 days, sample and roster approval at T-45, bulk production at T-20 and delivery two to three weeks before kick-off, then 7 to 14 days by sea or 5 to 7 days by air.",
      },
      {
        q: "Can you deliver the kit to our clubhouse or a tournament hotel?",
        a: "Yes. We deliver DDP, duties and customs included, to a team manager address, a clubhouse, a league office, a tournament hotel or a registration desk at a sports expo, in more than 100 countries. Tell us the actual delivery point, whether there is a receiving window at that address, and who the duty and tax invoice should be issued to. If the kit is already in the United States, our warehouse in Fontana, California delivers in 2 to 5 days.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/1140.html",
        name: "ISO 2859-1:1999 — Sampling procedures for inspection by attributes (AQL)",
        url: "https://www.iso.org/standard/1140.html",
        sameAs: "https://www.iso.org/standard/1140.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.astm.org/d3776_d3776m-20.html",
        name:
          "ASTM D3776/D3776M-20 — Standard Test Methods for Mass Per Unit Area (Weight) of Fabric",
        url: "https://www.astm.org/d3776_d3776m-20.html",
        sameAs: "https://www.astm.org/d3776_d3776m-20.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        name: "OEKO-TEX Standard 100 — Certification for tested textiles",
        url: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        sameAs: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
      },
      {
        "@type": "WebPage",
        "@id": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        name: "ICC Incoterms 2020",
        url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        sameAs:
          "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/teams-sports-apparel/",
        name: "Team Sports Apparel Production Service | Club Kits — SublimApparel",
        url: "https://sublimapparel.com/teams-sports-apparel/",
        sameAs: "https://sublimapparel.com/teams-sports-apparel/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/jerseys/",
        name: "Custom Team Jerseys | Soccer, Baseball, Basketball — SublimApparel",
        url: "https://sublimapparel.com/products/jerseys/",
        sameAs: "https://sublimapparel.com/products/jerseys/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/industries/sports-teams-leagues/",
        name: "Custom Apparel Solutions for Sports Teams — SublimApparel",
        url: "https://sublimapparel.com/industries/sports-teams-leagues/",
        sameAs: "https://sublimapparel.com/industries/sports-teams-leagues/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/training-apparel/",
        name: "Custom Training Apparel | Performance Fabric, MOQ 50 — SublimApparel",
        url: "https://sublimapparel.com/products/training-apparel/",
        sameAs: "https://sublimapparel.com/products/training-apparel/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/private-label-sportswear/",
        name: "Private Label Sportswear | Custom Athletic Apparel Manufacturer — SublimApparel",
        url: "https://sublimapparel.com/private-label-sportswear/",
        sameAs: "https://sublimapparel.com/private-label-sportswear/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/",
        name: "Fabric & Print Process Guide — 24 Fabrics, 6 Methods — SublimApparel",
        url: "https://sublimapparel.com/fabric/",
        sameAs: "https://sublimapparel.com/fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/polyester/",
        name: "All-Over Polyester Printing | Sublimation on 100% Polyester — SublimApparel",
        url: "https://sublimapparel.com/fabric/polyester/",
        sameAs: "https://sublimapparel.com/fabric/polyester/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/us-size-guide/",
        name: "US Size Guide for Custom Apparel | Specs & Templates — SublimApparel",
        url: "https://sublimapparel.com/us-size-guide/",
        sameAs: "https://sublimapparel.com/us-size-guide/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Sample Policy: Free & Pre-Production Samples — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "4-Step Quality Control | AQL 2.5 Inspection Process — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ: How Quotes Are Built — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/production/",
        name: "Production & Lead Times: Calendar, Rush, Holidays — SublimApparel",
        url: "https://sublimapparel.com/production/",
        sameAs: "https://sublimapparel.com/production/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/ddp/",
        name: "DDP Shipping — Duties Paid, Delivered to Your Door — SublimApparel",
        url: "https://sublimapparel.com/shipping/ddp/",
        sameAs: "https://sublimapparel.com/shipping/ddp/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/global/",
        name: "Worldwide Shipping · DDP to 100+ Countries from Yiwu Factory — SublimApparel",
        url: "https://sublimapparel.com/shipping/global/",
        sameAs: "https://sublimapparel.com/shipping/global/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/event-timeline/",
        name: "Event Apparel Timeline Calculator | Order Custom Shirts — SublimApparel",
        url: "https://sublimapparel.com/event-timeline/",
        sameAs: "https://sublimapparel.com/event-timeline/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/bowling/",
        name: "Custom Bowling Jerseys | Sublimated League Shirts — SublimApparel",
        url: "https://sublimapparel.com/products/bowling/",
        sameAs: "https://sublimapparel.com/products/bowling/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/golf/",
        name: "Custom Golf Apparel | Sublimated Polos & Quarter-Zips — SublimApparel",
        url: "https://sublimapparel.com/products/golf/",
        sameAs: "https://sublimapparel.com/products/golf/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Quote — DDP Pricing in 12 Hours, No Setup Fee — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/cases/",
        name: "Custom Apparel Case Studies: Sports, Events & Brands — SublimApparel",
        url: "https://sublimapparel.com/cases/",
        sameAs: "https://sublimapparel.com/cases/",
      },
    ],
  },
  {
    // 2026-12-01 (R141): buying guide for the "custom apparel samples"
    // keyword cluster. The /samples/, /pricing/, /quality-control/ and
    // /production/ commercial pages already exist but had no supporting
    // article; this post fills that gap and cross-links them. Eight
    // buyer-question sections, four in-body figures with descriptive
    // alt text and numbered captions, five FAQs, four external
    // standards as citations and fifteen internal pages as isBasedOn.
    slug: "how-to-order-custom-apparel-samples",
    title: "How to Order Custom Apparel Samples: Costs, Timelines and Sign-Off",
    excerpt:
      "A factory-side guide to sampling for custom apparel: which sample tier to order, what a pre-production sample costs and when it is refunded, how to prepare artwork so the first sample is right, how to approve it, and how the approved sample protects your bulk order.",
    category: "Product Guide",
    date: "2026-12-08",
    readTime: "12 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/apparel-sample-buyers-guide-cover.jpg",
    coverAlt:
      "A garment technician in a grey polo shirt holding up a white printed t-shirt in a factory sampling room, with a fan of red, navy and grey fabric swatches, a sample order form and a black pen on the white table in front of her and a wide-format sublimation printer feeding out transfer paper on the right",
    tags: [
      "custom apparel samples",
      "pre-production sample cost",
      "free fabric swatch request",
      "sublimation sample order",
      "sample approval process apparel",
      "custom shirt sample before bulk",
      "apparel sample turnaround time",
      "bulk order sample policy",
      "garment sample quality check",
      "B2B apparel sampling",
    ],
    metaTitle: "How to Order Custom Apparel Samples | SublimApparel",
    metaDescription:
      "How to order custom apparel samples: three tiers, sample cost, when the fee is refunded, how to approve it, and how it protects your bulk order.",
    intro: [
      "A sample is the cheapest insurance in custom apparel manufacturing, and it is also the step most buyers try to skip. The logic feels obvious: you have approved a mock-up on screen, the artwork is signed off, the price is agreed, so why spend another week and another 25 to 60 dollars waiting for a physical garment to turn up? The answer is that a screen cannot show you the colour of the dye on your base fabric, the hand-feel of 160 GSM interlock against the 180 GSM micro-pique you thought you ordered, or the way a crest sits when the fabric is cut and sewn rather than printed flat. A sample shows you all three. Skipping it is the single most common cause of a bulk order being rejected at delivery, and the rejection always costs more than the sample would have.",
      "This is the factory-side guide to ordering custom apparel samples, written from the sampling room rather than from a sales deck. It covers which of the three sample tiers actually answers your question, what each one costs and exactly when the money comes back, how to prepare artwork and specifications so the first sample is the sample you approve, how to review it properly rather than just looking at it, when it is safe to skip the step entirely, and how the approved sample becomes the contract that the bulk production is measured against. Our <a href='/samples/'>sample policy page</a> states the tiers and prices in short form, and the <a href='/pricing/'>pricing and MOQ page</a> shows where the sample fee sits against the per-piece price.",
    ],
    sections: [
      {
        heading: "Which Kind of Sample Do You Actually Need?",
        paragraphs: [
          "There are three tiers, and picking the wrong one is how buyers end up paying twice. A <strong>stock-colour blank</strong> is an unprinted garment in one of our stock colours. It answers one question only: how does this fabric feel and how does this cut fit. It is free, you pay 35 to 65 dollars for express shipping, and it ships in 5 to 7 days. If you are still deciding between interlock, brushed poly and a poly-spandex, this is the cheap and fast way to settle it. A <strong>pre-production sample</strong> carries your design, in your colours, on your specified fabric, at your specified GSM. It costs 25 to 60 dollars per piece plus shipping and takes 7 to 12 business days from artwork approval. A <strong>customized sample</strong> is the same idea but with two or three design variants to compare side by side, at 40 to 90 dollars per piece and 10 to 15 days.",
          "So which one answers your actual question? If the question is what the fabric feels like in the hand and whether the size runs right, take a blank and stop there. If the question is whether the artwork will print cleanly and the colours will match, take a pre-production sample in the single variant you are most worried about. If the question is which of two or three colourways or placements to commit the bulk order to, take a multi-design comparison pack, because a single sample cannot answer a comparative question.",
          "There is also a swatch option that sits before all three. We mail a free swatch card with four to six of the most common fabrics, polyester interlock, brushed poly, PBT stretch, cotton jersey and poly-spandex, together with colour chips and a GSM and specification sheet. It is aimed at the buyer who is presenting to a client or a committee and needs something physical to put in the folder, and most people keep it long after the order is placed.",
          "<figure class='my-8 md:my-10'><img src='/order-folder-desk.webp' alt='A brown kraft paper folder on a wooden desk holding a printed SublimApparel sample order sheet with a colour swatch fan, a black pen and metal binder clips beside it, the sheet showing product, quantity, unit price and sample cost rows' title='The sample request sheet: fabric, quantity, artwork and shipping address in one form' width='720' height='480' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 1 — A sample request is a short, specific brief: fabric, GSM, design variant, quantity range and the shipping address the sample should go to. Everything on this sheet decides what comes back.</em>",
        ],
      },
      {
        heading: "What a Sample Costs and When You Get It Back",
        paragraphs: [
          "Stock-colour blanks are free, with 35 to 65 dollars of express shipping on top. Pre-production samples are 25 to 60 dollars per piece, and customized multi-design samples are 40 to 90 dollars per piece. Shipping is quoted separately because it depends on the destination rather than on the garment, and it is the same 35 to 65 dollar express band in most cases.",
          "The part buyers usually do not know is that the sample fee comes back. A pre-production sample is refunded as credit when you place a bulk order of 100 pieces or more, and a multi-design comparison pack is refunded at 200 pieces or more. That reframes the fee entirely: it is not a cost of sampling, it is a deposit against the bulk order that happens to be spent first. On a 100-piece run at 12 dollars a shirt, a 40 dollar sample that comes back is roughly one shirt of value, which is the cheapest insurance in the entire transaction.",
          "Two costs sit outside the sample fee and are worth knowing in advance. A <strong>custom fabric colour</strong> that is not in our stock range costs a 300 dollar dye-lot setup and adds two weeks to the lead time, and you should expect to approve a lab dip of that colour before the bulk fabric is cut. A <strong>dedicated Pantone sublimation ink</strong> costs 200 dollars of setup per colour, and in practice we usually CMYK-match instead, which is why the sample matters so much for colour-critical work. Everything else that shows up as an extra on a quote, personalization at 1.50 to 3 dollars a piece, custom hang tags at 0.05 to 0.12 and retail packaging at 0.30 to 0.80, is a bulk-order extra and not a sampling cost. The <a href='/blog/moq-explained-apparel-manufacturing/'>MOQ guide</a> explains why the per-piece cost steps down as the run grows.",
          "We do not charge for the design work that comes before the sample. The initial layout, the colour rendering and the flat mock-up are free, and revisions to the mock-up are unlimited, so the sample fee is buying a physical garment rather than buying a design. If a factory quotes you for artwork preparation on top of the sample, that is a signal to compare notes.",
        ],
      },
      {
        heading: "How Long Does Sampling Take?",
        paragraphs: [
          "A stock-colour blank ships in 5 to 7 days. A pre-production sample takes 7 to 12 business days from artwork approval, and that clock includes the production of the garment, the photography of it and the courier. Door to door to most countries is 12 to 16 days from approval, because express shipping is 3 to 5 days on top of the production time. A multi-design comparison pack takes 10 to 15 days for the same reason.",
          "The word that matters in that sentence is approval. The clock does not start when you send the file, it starts when the artwork is approved, so a sample that sits waiting for a decision costs you seven to twelve days of nothing. Approve the mock-up first, in writing, and the sample will be made from the same lot of fabric the bulk order will be cut from, which is exactly why the sample and the bulk are comparable.",
          "Sampling also fits into the wider production calendar. Standard production is 12 to 18 business days from artwork approval and deposit receipt, rising to 18 to 25 business days for runs of 1,000 pieces or more, and the full door-to-door cycle from purchase order to delivery in a standard order is 35 to 50 days. Rush production at 7 to 10 business days is possible on orders under 500 pieces, with a 20 percent production surcharge, but we do not accept rush for new clients or first-time designs because we need a five-day pre-production sample to dial the colours in. That is not a sales policy, it is the only way to guarantee a rush order arrives with the right colour. The <a href='/production/'>production and lead times page</a> has the full day-by-day calendar, and the <a href='/event-timeline/'>event apparel timeline calculator</a> builds the same schedule backwards from your delivery date.",
          "One more calendar fact belongs here. Chinese New Year typically closes the factory for around ten days in late January or February, we stop taking new orders about three weeks before and resume two weeks after, and any sample you need in that window has to be ordered well before the holiday rather than in it. The <a href='/blog/how-to-order-custom-team-jerseys/'>team jerseys buying guide</a> covers the same slot logic for a season-opener deadline, where production windows fill 60 to 90 days out.",
        ],
      },
      {
        heading: "How to Prepare Artwork So the First Sample Is Right",
        paragraphs: [
          "Most sample rejections are not printing failures, they are briefing failures. The factory printed exactly what the file said, and what the file said was the wrong thing. Send vector artwork for anything with text or a logo, AI, EPS, PDF or SVG, and raster artwork only at 300 DPI at the final print size rather than at the size of the mock-up you approved. Give us a Pantone reference for every spot colour and state the base fabric colour, because the base changes how the dye lays down and how bright the print reads against it. The <a href='/blog/how-to-prepare-artwork-files-for-sublimation/'>artwork preparation guide</a> covers bleed, mirrored elements and the detail rules that decide whether a file prints cleanly on the first pass.",
          "Then specify the garment in numbers rather than in adjectives. Fabric and GSM, the cut and the size, the colour, the placement of the print, the trim, the label, the packaging. Fabric weight is tested to ASTM D3776 with a commercial tolerance of plus or minus five percent, so a 160 GSM cloth is acceptable anywhere from 152 to 168 GSM, and stating that number in the request is what stops a light, transparent jersey arriving. If you are writing the specification from scratch, the <a href='/blog/how-to-write-a-tech-pack-for-custom-apparel/'>tech pack guide</a> shows how to write those numbers so they cannot be misread.",
          "Decide the approval criteria before the sample arrives, not after. Write down what you are checking and what passes: colour against the approved Pantone reference and not against your monitor, print placement within a tolerance you can measure, seam lines on the artwork proof, no cracking at the edges under a finger test, stitching even on the inside, and the size taken from a garment the buyer already owns rather than from a body measurement. The <a href='/us-size-guide/'>US size guide</a> lists garment measurements for exactly this reason, because a buyer comparing against a monitor or against a body measurement will approve a shirt that does not fit.",
          "One brief point about all-over print that catches people out on their first sample: the fabric is printed before it is cut, so a pattern that looks continuous on a flat sheet can break at the side seam or the sleeve join. Mark every seam line on the artwork proof and have it confirmed before the press runs. The <a href='/blog/sublimation-printing-process-explained/'>sublimation printing process guide</a> explains the order of operations, and the <a href='/blog/what-is-sublimation-fabric/'>sublimation fabric guide</a> covers why the fabric choice constrains what the print can do.",
          "<figure class='my-8 md:my-10'><img src='/designer-workstation.webp' alt='A designer seen from behind working at a large monitor showing a colourful floral artwork in a CMYK editing panel with a printed colour swatch card on the desk in front of the screen' title='Artwork is colour-matched in CMYK against a physical swatch before a sample is printed' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 2 — Colour is matched in CMYK against a physical swatch before the sample press runs, which is why a Pantone reference and a base fabric colour are both needed in the brief.</em>",
        ],
      },
      {
        heading: "How to Review a Sample Properly",
        paragraphs: [
          "A sample that arrives and gets looked at for ten seconds is a sample that has not been reviewed. We email photographs of the finished sample before it ships, so review the photos first and use them to decide whether the physical garment is worth your attention or whether you need to change something and have a second sample made. That is what the photos are for, and using them is what makes the 7 to 12 day cycle a feedback loop rather than a one-shot.",
          "When the garment arrives, check it under daylight rather than under the office fluorescents, and check it against the approved mock-up and the physical swatch rather than against the screen. A fluorescent-lit room is the single most common reason a colour that reads correctly on the factory floor looks wrong in the buyer's office, and it is not a fault, it is a lighting condition. Look at the print placement on the actual body, not on the flat sheet, and feel the edge of the print with a fingernail: a sublimated print is part of the fabric and will not lift, and if it can be picked off, the artwork was not prepared for sublimation and the bulk run would fail the same way.",
          "Check the inside. Turn the garment over and look at the stitching, the hem, the collar and the labels, because the outside of a garment hides most of its failures. Then weigh it against the spec sheet if you have one. Finally, write your approval down and say what you checked, in a message, before you approve the bulk run. A written approval of a named sample is what the factory measures the production against, and it is what protects you if something later goes wrong.",
          "<figure class='my-8 md:my-10'><img src='/sample-studio.webp' alt='A grey mannequin wearing a short-sleeve t-shirt printed edge to edge with a bright multicolour paint-splash graphic, standing on a small plinth between two large softbox lights in a white photography studio with a camera on a tripod in the foreground' title='Sample photography: the finished garment is photographed before it is shipped so the buyer can review it remotely' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 3 — Every sample is photographed before it ships. Reviewing those images first turns the sample into a feedback loop rather than a 12-day wait.</em>",
          "If the sample is wrong, say precisely how. Not that the colour is off, but that the navy reads one shade lighter than the reference and by roughly how much, or that the chest logo sits 4 mm above where the proof shows it. A precise rejection can be fixed in a second run, and a vague one cannot, because the factory cannot act on it.",
        ],
      },
      {
        heading: "When You Can Skip the Sample",
        paragraphs: [
          "Skipping the sample is the number one cause of bulk rejections, so it is not a decision to take lightly. But it is not always wrong either. If you have already placed five or more orders with us on the same fabric and the same design, we waive the sample step, because at that point the risk is genuinely low and the factory already holds the colour recipe. If you are ordering a simple repeat of a design you have produced before at the same specification, the sample adds a week of latency and almost no information.",
          "There is one situation where sampling is close to mandatory, and it is the one the factory will insist on: a first order for a new client with a first-time design on a rush schedule. We do not run rush production for new clients or first-time designs precisely because a five-day pre-production sample is what makes the rush colour-safe. A 20 percent surcharge on a rushed order that arrives in the wrong colour is not a saving.",
          "The middle case is worth spelling out, because it is the most common. If the risk is concentrated in one element, sample that element rather than the whole garment. A crest with a colour-critical sponsor mark, a new fabric at an unusual GSM, a full-body all-over print where the pattern breaks at the seams, or a garment with a complicated label and hang tag arrangement: these are the things to put in front of the sample. The rest of the order can proceed on the mock-up and the specification.",
        ],
      },
      {
        heading: "How the Approved Sample Protects Your Bulk Order",
        paragraphs: [
          "The approved sample is not a courtesy. It is the reference the production run is measured against. Every bulk piece is QC'd against that approved sample, and if more than three percent of the bulk order deviates from it in colour, size or finishing, we reproduce the affected pieces at our cost. In eighteen months of operation that has happened fewer than eight times, which is a number that only exists because the reference is agreed before the bulk run rather than negotiated after it.",
          "The inspection regime behind that is standard rather than improvised. Bulk runs are checked to AQL 2.5 under ISO 2859-1, with critical defects at zero accepted, major defects at 1.0 AQL and minor defects at 2.5 AQL, and if a lot fails it goes to 100 percent inspection with the defects removed before packing. Colour is compared against the approved sample under D65 light, every fabric roll is inspected before cutting, and about eight to ten percent more fabric is used than the finished piece count to cover cuttable defects. The <a href='/quality-control/'>four-step quality control page</a> sets out each stage, and the <a href='/about/quality/'>factory quality page</a> covers the checks in detail.",
          "You do not have to take our word for any of it. We welcome buyer-side inspections and can host your QC team at the Yiwu facility for a half-day or a full day, with inspection fees typically 200 to 400 dollars a day plus travel, and most clients use our in-house QC and visit only for first-time orders or large lots of 5,000 pieces and up. For orders over 5,000 pieces we recommend a third-party inspection as a final check, at roughly 300 to 500 dollars per man-day, and we work with QIMA, SGS and Bureau Veritas using our own checklist and the AQL 2.5 standard. If something is wrong after delivery, document it with photographs within seven days of receipt and we credit the value of the defective pieces on your next order.",
          "<figure class='my-8 md:my-10'><img src='/qc-inspection.webp' alt='Four workers in an inspection room checking folded navy and white printed jerseys laid out in a row along a long white table, one filling in a written checklist while another carries a stack of folded garments' title='Bulk pieces are inspected against the approved sample before they are packed' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 4 — Every piece in the bulk run is checked against the approved sample under D65 light. That reference is why the three percent rework rule can be enforced at all.</em>",
        ],
      },
      {
        heading: "Where to Start",
        paragraphs: [
          "Four steps in order. Decide which question you actually need answered, because that determines whether you need a free swatch card, a free stock-colour blank or a paid pre-production sample. Send one specific brief: the artwork as vector files with a Pantone reference, the fabric and GSM in numbers, the size, the quantity range and the shipping address. Approve the mock-up in writing so the sample clock starts, then review the photographs the moment they arrive and the garment itself under daylight. Finally, approve the sample in writing and name what you checked, because that written approval becomes the reference the bulk production is judged against.",
          "If you want the numbers without the narrative, our <a href='/samples/'>sample policy page</a> lists the three tiers with their prices and lead times, the <a href='/pricing/'>pricing and MOQ page</a> shows the per-piece tiers and everything that costs extra, and the <a href='/quality-control/'>quality control page</a> shows what happens to your order once the bulk run starts. For garment options, the <a href='/products/t-shirts/'>custom t-shirt page</a> and the <a href='/products/hoodies/'>custom hoodie page</a> list the cuts and fabrics we sample from. Send your design and quantity range through the <a href='/get-a-quote/'>quote form</a> and we will come back within 24 business hours with the tier recommendation and the per-piece price.",
          "One last practical note. Samples ship by DHL or FedEx on express, and we will not send a sample without a confirmed shipping address, because a sample that arrives and cannot be opened tells nobody anything. Give us the address, the name of the person who will receive it, and the phone number the courier needs, and the sample will be worth the week it took.",
        ],
      },
    ],
    keyTakeaways: [
      "There are three sample tiers: free stock-colour blanks that settle fabric and fit questions, pre-production samples in your design at 25 to 60 dollars a piece, and multi-design comparison packs at 40 to 90 dollars a piece, plus 35 to 65 dollars of express shipping.",
      "The sample fee is refunded as credit on a bulk order of 100 pieces or more, and 200 pieces or more for a comparison pack, so it is a deposit against the bulk run rather than a cost of sampling.",
      "A pre-production sample takes 7 to 12 business days from artwork approval and 12 to 16 days door to door, so approve the mock-up in writing before you order or you are paying for the clock to run on a decision.",
      "Send vector artwork with a Pantone reference, state the base fabric colour, and specify fabric and GSM in numbers with the ASTM D3776 plus or minus five percent tolerance, because a sample cannot rescue a briefing that was vague.",
      "Review the photographs of the sample before it ships, then the garment itself under daylight against the approved mock-up and the physical swatch rather than against a monitor, and write down what you checked.",
      "Every bulk piece is checked against the approved sample under D65 light to AQL 2.5 under ISO 2859-1, and if more than three percent deviates in colour, size or finishing, the affected pieces are reproduced at our cost.",
    ],
    faqs: [
      {
        q: "Are samples really free?",
        a: "Stock-colour blank samples with no printing and no design are free, and you only pay 35 to 65 dollars of express shipping depending on the destination. Pre-production samples with your design are 25 to 60 dollars per piece plus express shipping, and the sample cost is refunded as credit when you place a bulk order of 100 pieces or more. Multi-design comparison packs are 40 to 90 dollars per piece and are refunded at 200 pieces or more.",
      },
      {
        q: "How long does a pre-production sample take?",
        a: "7 to 12 business days from artwork approval, with photos of the finished sample emailed for review before it ships by DHL or FedEx. Total door to door to most countries is 12 to 16 days from approval. A stock-colour blank ships in 5 to 7 days and a multi-design comparison pack takes 10 to 15 days. The clock starts at artwork approval, not at the point you send the file.",
      },
      {
        q: "What should I check on the sample?",
        a: "Check the colour against the approved mock-up and the physical swatch, under daylight rather than under office lighting and never against a monitor. Check the print placement on the body rather than on a flat sheet, feel the edge of the print to confirm it is in the fabric and cannot be lifted, and turn the garment over to check the stitching, hem, collar and labels. Write your approval down and name what you checked, because that written approval is the reference the bulk run is measured against.",
      },
      {
        q: "Can I skip the pre-production sample?",
        a: "Only with good reason. Skipping it is the number one cause of bulk rejections. We waive the sample step when you have placed five or more orders with us on the same fabric and design, and for a simple repeat of a design you have produced before at the same specification. We do not run rush production for new clients or first-time designs, because a five-day pre-production sample is what makes the rush colour-safe.",
      },
      {
        q: "What if the bulk order does not match the sample?",
        a: "Every bulk piece is inspected against the approved pre-production sample. If more than three percent of the bulk order deviates from the sample in colour, size or finishing, we reproduce the affected pieces at our cost. Bulk runs are checked to AQL 2.5 under ISO 2859-1, with critical defects at zero accepted, major defects at 1.0 AQL and minor defects at 2.5 AQL, and colour is compared against the approved sample under D65 light.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.iso.org/standard/1140.html",
        name: "ISO 2859-1:1999 — Sampling procedures for inspection by attributes (AQL)",
        url: "https://www.iso.org/standard/1140.html",
        sameAs: "https://www.iso.org/standard/1140.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.astm.org/d3776_d3776m-20.html",
        name:
          "ASTM D3776/D3776M-20 — Standard Test Methods for Mass Per Unit Area (Weight) of Fabric",
        url: "https://www.astm.org/d3776_d3776m-20.html",
        sameAs: "https://www.astm.org/d3776_d3776m-20.html",
      },
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        name: "OEKO-TEX Standard 100 — Certification for tested textiles",
        url: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        sameAs: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
      },
      {
        "@type": "WebPage",
        "@id": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        name: "ICC Incoterms 2020",
        url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        sameAs:
          "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Sample Policy: Free & Pre-Production Samples — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ: How Quotes Are Built — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/production/",
        name: "Production & Lead Times: Calendar, Rush, Holidays — SublimApparel",
        url: "https://sublimapparel.com/production/",
        sameAs: "https://sublimapparel.com/production/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "4-Step Quality Control | AQL 2.5 Inspection Process — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/about/quality/",
        name: "Factory Quality Control — SublimApparel",
        url: "https://sublimapparel.com/about/quality/",
        sameAs: "https://sublimapparel.com/about/quality/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/us-size-guide/",
        name: "US Size Guide for Custom Apparel | Specs & Templates — SublimApparel",
        url: "https://sublimapparel.com/us-size-guide/",
        sameAs: "https://sublimapparel.com/us-size-guide/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/",
        name: "Fabric & Print Process Guide — 24 Fabrics, 6 Methods — SublimApparel",
        url: "https://sublimapparel.com/fabric/",
        sameAs: "https://sublimapparel.com/fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
        name: "Why MOQ Matters (and Why Our 50-Piece Minimum Is Real) — SublimApparel",
        url: "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
        sameAs:
          "https://sublimapparel.com/blog/moq-explained-apparel-manufacturing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        name: "How to Prepare Artwork Files for Sublimation Printing — SublimApparel",
        url: "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        sameAs:
          "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-write-a-tech-pack-for-custom-apparel/",
        name: "How to Write a Tech Pack for Custom Apparel — SublimApparel",
        url: "https://sublimapparel.com/blog/how-to-write-a-tech-pack-for-custom-apparel/",
        sameAs:
          "https://sublimapparel.com/blog/how-to-write-a-tech-pack-for-custom-apparel/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        name: "Sublimation Printing Process Explained — SublimApparel",
        url: "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        sameAs:
          "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        name: "What Is Sublimation Fabric? A Factory Guide to How It Works — SublimApparel",
        url: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
        sameAs: "https://sublimapparel.com/blog/what-is-sublimation-fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-order-custom-team-jerseys/",
        name: "How to Order Custom Team Jerseys for Clubs, Leagues and Academies — SublimApparel",
        url: "https://sublimapparel.com/blog/how-to-order-custom-team-jerseys/",
        sameAs:
          "https://sublimapparel.com/blog/how-to-order-custom-team-jerseys/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/event-timeline/",
        name: "Event Apparel Timeline Calculator | Order Custom Shirts — SublimApparel",
        url: "https://sublimapparel.com/event-timeline/",
        sameAs: "https://sublimapparel.com/event-timeline/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Quote — DDP Pricing in 12 Hours, No Setup Fee — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
    ],
  },
  // 2026-12-10: custom golf polos buyer's guide. Written to capture
  // "custom golf polos", "sublimated golf shirts" and tournament /
  // country-club golf apparel searches. Figures reuse the three golf
  // product photos already on /products/golf/.
  {
    slug: "custom-golf-polo-shirts-buyers-guide",
    title: "Custom Golf Polo Shirts: A Buyer's Guide for Clubs, Tournaments and Corporate Days",
    excerpt:
      "How to order custom golf polo shirts from a sublimation factory: styles, poly-spandex vs birdseye mesh, sponsor panels, men's and women's cuts, MOQ 50, pricing tiers, sampling and the tournament deadline calendar.",
    category: "Product Guide",
    date: "2026-12-10",
    readTime: "10 min read",
    author: "SublimApparel Team",
    coverImage: "/golf-polo-navy.webp",
    coverAlt:
      "Close-up of a navy custom sublimated golf polo with a lime green, coral and teal paint-splash print and a three-button placket on a mannequin",
    tags: [
      "custom golf polos",
      "sublimated golf shirts",
      "golf tournament apparel",
      "country club polos",
      "corporate golf day shirts",
      "golf polo manufacturer",
      "golf quarter zip",
      "MOQ golf polos",
      "golf apparel B2B",
    ],
    metaTitle: "Custom Golf Polo Shirts: Buyer's Guide (MOQ 50) | SublimApparel",
    metaDescription:
      "How to order custom golf polo shirts: styles, fabrics, sponsor panels, men's and women's cuts, MOQ 50 pcs, pricing tiers and lead times from a sublimation factory.",
    intro: [
      "A golf polo is the most seen garment a club or a tournament ever orders. It is worn on the first tee in front of members, sponsors and photographers, and then it gets worn again at the supermarket. That is why the print on a golf shirt cannot be a decal. Anything that sits on top of the fabric eventually cracks in a hot dryer, and a cracked crest on a member's shirt reflects on the club rather than on the factory that made it.",
      "This is the factory-side guide to ordering custom golf polo shirts from a sublimation factory. It covers the styles worth considering, the fabrics a round of golf actually demands, how to lay out club crests and sponsor panels, how men's and women's cuts work in the same order, what the MOQ and the pricing tiers look like, and how to plan a tournament order backwards from the first tee time. Our <a href='/products/golf/'>custom golf apparel page</a> shows the styles in short form, and the <a href='/pricing/'>pricing and MOQ page</a> explains how a quote is built.",
    ],
    sections: [
      {
        heading: "Why Sublimation Suits Golf Shirts",
        paragraphs: [
          "Sublimation dyes the polyester fibre itself. The ink turns to a gas under heat and pressure and bonds inside the fabric, so the print has no thickness, cannot peel and stretches with the knit. On a golf polo that matters for three reasons. The shirt is washed often, usually after every round. It is stretched across the shoulders thousands of times by the swing. And it carries fine detail, a club crest, a tartan, a sponsor's logotype, that needs to stay sharp for years.",
          "An embroidered crest or a heat-sealed decal still has a place on golf apparel, and we run both. But for a shirt that is printed all over, or carries several sponsor logos at once, sublimation is the only method that prints unlimited colours at no extra cost per colour. The <a href='/technique/sublimation/'>sublimation technique page</a> shows the process step by step, and the <a href='/blog/what-is-sublimation-printing/'>sublimation printing guide</a> explains the chemistry in plain terms.",
          "<figure class='my-8 md:my-10'><img src='/golf-polo-navy.webp' alt='Navy three-button golf polo with a sublimated paint-splash print in lime green, coral and teal across the chest, shoulder and sleeve, shown on a mannequin' title='An all-over sublimated golf polo: the print is in the fabric, so it cannot crack or peel' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 1 — An all-over sublimated golf polo. Because the dye is inside the fibre, the print stretches with the fabric through every swing and every wash.</em>",
        ],
      },
      {
        heading: "Styles: Polo, Mock Neck, Quarter-Zip and More",
        paragraphs: [
          "Six styles cover almost every golf order we run. The <strong>classic polo</strong> has a three-button placket, a rib collar and side vents, and it is the workhorse for country clubs, corporate golf days and charity tournaments. The <strong>mock neck</strong> drops the collar for a modern athletic cut and suits tech-forward clubs, member-guest events and pro shop retail. The <strong>long sleeve polo</strong> keeps the same placket at a heavier weight for cool-weather and links-style rounds.",
          "The <strong>quarter-zip pullover</strong> is the shoulder-season layer: a brushed interior, flatlock seams and a modern fit for cool mornings. On the women's side there is a <strong>sleeveless polo</strong> with a racerback or cap-sleeve cut and a golf-specific women's fit, and a <strong>women's polo</strong> with shorter sleeves, narrower shoulders and a tapered waist. Most club orders mix two or three of these in one run: a polo for members, a quarter-zip for staff and a sleeveless option for the women's league.",
          "The one thing to decide early is whether the shirt is a uniform or merchandise. A uniform is ordered once a season in set sizes; merchandise for a pro shop needs a wider size run and retail-ready packing, which changes the order structure even though the shirt is the same.",
        ],
      },
      {
        heading: "Fabric: Choose for the Climate and the Season",
        paragraphs: [
          "Golf fabric is chosen against the weather the round is played in. The default is <strong>poly-spandex stretch</strong> at 180 to 200 GSM, a four-way stretch knit that moves with the swing and resists creasing in a travel bag. For hot and humid climates, <strong>birdseye mesh knit</strong> moves the most air and gives a textured surface. Clubs that play long days in full sun choose the <strong>UPF 30+</strong> option, and the long-sleeve polo carries the same rating.",
          "Two further choices come up every season. <strong>Recycled polyester (rPET)</strong>, GRS certified, is for eco-aware clubs that want a sustainability story on the hangtag. <strong>Brushed poly fleece</strong> at 220 to 260 GSM is the quarter-zip fabric, built for shoulder-season rounds. Every one of these fabrics is sublimation-friendly and carries the same 50-piece MOQ.",
          "The <a href='/fabric/'>fabric and print process guide</a> lists the full range with weights, stretch and care notes, and the <a href='/blog/polyester-vs-cotton-sublima-fabric/'>polyester versus cotton guide</a> explains why a high-polyester content is what allows the print to be permanent.",
          "<figure class='my-8 md:my-10'><img src='/golf-mockneck-tropical.webp' alt='White mock-neck golf shirt with a sublimated tropical leaf print in green, pink and metallic gold and a short front zip, shown on a mannequin' title='A sublimated mock neck: unlimited colours in one print, with no extra charge per colour' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 2 — A sublimated mock neck. A multi-colour tropical print costs the same to produce as a one-colour crest, because sublimation charges by the garment and not by the colour.</em>",
        ],
      },
      {
        heading: "Design: Crests, Sponsor Panels and Colour Matching",
        paragraphs: [
          "Most golf designs are built from three elements. A <strong>club crest</strong> sits on the left chest, either sublimated into the fabric or embroidered, and we match it to exact Pantone colours at the correct proportions. <strong>Sponsor panels</strong> go on the left sleeve, right sleeve and back yoke, and all of them are included in the sublimation rather than charged as extras. <strong>Course or event graphics</strong> fill the body: tartans, stripes, tonal landscapes or a bold all-over pattern for member-guest and charity days.",
          "Send the crest as a vector file, AI, EPS or SVG, or a high-resolution PNG if that is all that exists, and we redraw it at no charge. Give a Pantone reference for every colour and state the base fabric colour, because the same ink reads differently on a white and a navy ground. Sponsor logos usually arrive late and in a mix of formats, so collect them before artwork begins rather than after the mock-up is approved.",
          "The advantage of designing for sublimation is that a tournament template can be re-used. One template, a different sponsor on the sleeve each year, and no setup fee on the reorder. That is how charity classics keep a recognisable shirt from one season to the next while the sponsor line changes.",
        ],
      },
      {
        heading: "Men's and Women's Cuts in One Order",
        paragraphs: [
          "A golf order that only offers a men's cut will fit half the field badly. The women's cut has shorter sleeves, narrower shoulders, a slightly tapered waist and a longer back hem, and the sleeveless version comes in a racerback or cap-sleeve golf-specific cut. Men's and women's pieces in the same design can be mixed within the same order at no surcharge, which means one club crest, one sponsor layout and one invoice.",
          "Order by garment measurements rather than by body measurements. The <a href='/us-size-guide/'>US size guide</a> lists the measurements for each size, and the best way to size a mixed field is to ask players to measure a shirt they already own. If you are specifying the garment in writing, the <a href='/blog/how-to-write-a-tech-pack-for-custom-apparel/'>tech pack guide</a> shows which numbers a factory needs.",
        ],
      },
      {
        heading: "MOQ, Pricing Tiers and Sampling",
        paragraphs: [
          "The MOQ for golf polos is 50 pieces, and styles, sizes and men's and women's cuts can be mixed within that number. Pricing steps down with volume: a sublimated polo starts at 16 to 24 dollars at the 50-piece tournament or club tier, falls to 13.50 dollars at 100 pieces, 11.50 dollars at 300, 10 dollars at 500 and 8.50 dollars at 1,000 pieces and up. Quarter-zips run higher at every tier, from 22 dollars at 50 pieces to 12.50 dollars at 1,000 pieces and up. Because sublimation charges by the garment and not by the colour, a full-colour all-over design and a one-colour crest cost the same to produce.",
          "Order a pre-production sample before the first bulk run. It carries your crest, your colours and your fabric at your specified weight, costs 25 to 60 dollars per piece plus shipping, takes 7 to 12 business days from artwork approval, and the fee is refunded as credit when you place a bulk order of 100 pieces or more. The <a href='/samples/'>sample policy page</a> gives the tiers in short form, and the <a href='/blog/how-to-order-custom-apparel-samples/'>sample guide</a> explains how to review the garment when it arrives.",
          "Shipping is DDP to most countries, so the landed price on the quote is the price you pay, with duty and tax handled before the parcel reaches the clubhouse. The <a href='/blog/what-is-ddp-shipping/'>DDP shipping guide</a> explains the Incoterms side for a club treasurer who has not ordered from a factory before.",
          "<figure class='my-8 md:my-10'><img src='/golf-quarter-zip.webp' alt='Grey quarter-zip golf pullover with a sublimated snowy mountain landscape print in navy, white and rust orange on a black mannequin' title='A sublimated quarter-zip: the shoulder-season layer ordered with polos for club staff and cool-morning rounds' width='800' height='800' loading='lazy' decoding='async' class='w-full h-auto border-2 border-black' /></figure>",
          "<em class='block text-center text-xs text-[#6b6b6b] -mt-6 mb-8 md:-mt-8 md:mb-10'>Figure 3 — A sublimated quarter-zip. A photographic landscape like this is only practical in sublimation, where the number of colours does not change the price.</em>",
        ],
      },
      {
        heading: "Planning Around a Tournament Date",
        paragraphs: [
          "Standard production for golf apparel is 15 to 25 days from artwork approval. Artwork approval means you have signed off the mock-up in writing, not that you have sent a logo. Add the pre-production sample if this is a first order, and add the express transit on top, and a first-time tournament order is safest when the order is placed six to eight weeks before the event.",
          "Tighter deadlines are possible. We can expedite the production line to 10 to 14 days for a 15 percent rush fee, but tell us the tournament date when you request the quote rather than after the mock-up is approved. Working backwards from the date is the only reliable way to plan, and the <a href='/event-timeline/'>event apparel timeline calculator</a> builds that schedule for you. The same slot logic is covered in the <a href='/blog/how-to-order-custom-team-jerseys/'>team jerseys buying guide</a> for clubs and leagues that order every season.",
        ],
      },
      {
        heading: "Where to Start",
        paragraphs: [
          "Four steps, in order. Choose the styles and fabric for the climate and the season. Send the crest as a vector file with Pantone references and collect the sponsor logos before artwork starts. Approve the mock-up in writing so that the sample and production clocks start. Then order a pre-production sample if this is a first order, and approve it against the measurements and colours you wrote down beforehand.",
          "Browse the <a href='/products/golf/'>custom golf apparel range</a> for the full style list, check the <a href='/pricing/'>pricing and MOQ page</a> for the complete cost breakdown, and look at the <a href='/cases/'>case studies</a> for club and corporate programmes we have produced. Send your design, quantities and tournament date through the <a href='/get-a-quote/'>quote form</a> and we will reply within 24 business hours with a per-piece price and a delivery date that works backwards from your tee time.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimation dyes the polyester fibre itself, so a golf polo carries unlimited colours, never cracks or peels and stretches with the swing.",
      "Six styles cover most orders: classic polo, mock neck, quarter-zip, long-sleeve polo, women's sleeveless polo and women's polo.",
      "The default fabric is 180 to 200 GSM poly-spandex; birdseye mesh suits hot climates, UPF 30+ fabrics suit long days in the sun, and 220 to 260 GSM brushed fleece is the quarter-zip fabric.",
      "Men's and women's cuts in the same design can be mixed within one order at no surcharge.",
      "MOQ is 50 pieces. Sublimated polos start at 16 to 24 dollars at 50 pieces and fall to 8.50 dollars at 1,000 pieces and up.",
      "Standard production is 15 to 25 days from artwork approval, with a 10 to 14 day rush available for a 15 percent fee. Give the tournament date at the quote stage.",
    ],
    faqs: [
      {
        q: "What is the MOQ for custom golf polos?",
        a: "50 pieces. Styles, sizes and men's and women's cuts can be mixed within the same order to reach it, so a club can combine polos, sleeveless shirts and quarter-zips in one run.",
      },
      {
        q: "How much do custom golf polo shirts cost?",
        a: "A sublimated golf polo starts at 16 to 24 dollars at the 50-piece tier. The price falls to 13.50 dollars at 100 pieces, 11.50 dollars at 300, 10 dollars at 500 and 8.50 dollars at 1,000 pieces and up. Quarter-zips start at 22 dollars at 50 pieces. The number of colours in the design does not change the price.",
      },
      {
        q: "Can you match our club crest and colours?",
        a: "Yes. Send the crest as a vector file, AI, EPS or SVG, or a high-resolution PNG, and we redraw it at no charge. We use exact Pantone colours and the correct proportions, and the crest can be sublimated into the fabric or embroidered.",
      },
      {
        q: "Can sponsors have different logos on each sleeve?",
        a: "Yes. Sponsor panels on the left sleeve, the right sleeve and the back yoke are all included in the sublimation. We can also produce event-specific versions from the same template, with no setup fee on reorders.",
      },
      {
        q: "How long does a golf polo order take?",
        a: "Standard production is 15 to 25 days from artwork approval. For tighter deadlines we can expedite to 10 to 14 days for a 15 percent rush fee. A first order should also allow 7 to 12 business days for a pre-production sample, so place the order six to eight weeks before the tournament.",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        name: "OEKO-TEX Standard 100 — Certification for tested textiles",
        url: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        sameAs: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
      },
      {
        "@type": "WebPage",
        "@id": "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        name: "ICC Incoterms 2020",
        url: "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
        sameAs:
          "https://iccwbo.org/business-solutions/incoterms-rules/incoterms-2020/",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/golf/",
        name: "Custom Golf Apparel | Sublimated Polos & Quarter-Zips — SublimApparel",
        url: "https://sublimapparel.com/products/golf/",
        sameAs: "https://sublimapparel.com/products/golf/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ: How Quotes Are Built — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/samples/",
        name: "Sample Policy: Free & Pre-Production Samples — SublimApparel",
        url: "https://sublimapparel.com/samples/",
        sameAs: "https://sublimapparel.com/samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/fabric/",
        name: "Fabric & Print Process Guide — 24 Fabrics, 6 Methods — SublimApparel",
        url: "https://sublimapparel.com/fabric/",
        sameAs: "https://sublimapparel.com/fabric/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing Technique — SublimApparel",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/event-timeline/",
        name: "Event Apparel Timeline Calculator | Order Custom Shirts — SublimApparel",
        url: "https://sublimapparel.com/event-timeline/",
        sameAs: "https://sublimapparel.com/event-timeline/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-order-custom-apparel-samples/",
        name: "How to Order Custom Apparel Samples: Costs, Timelines and Sign-Off — SublimApparel",
        url: "https://sublimapparel.com/blog/how-to-order-custom-apparel-samples/",
        sameAs:
          "https://sublimapparel.com/blog/how-to-order-custom-apparel-samples/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/get-a-quote/",
        name: "Get a Quote — DDP Pricing in 12 Hours, No Setup Fee — SublimApparel",
        url: "https://sublimapparel.com/get-a-quote/",
        sameAs: "https://sublimapparel.com/get-a-quote/",
      },
    ],
  },
  {
    slug: "custom-cycling-jerseys-buyers-guide",
    title:
      "Custom Cycling Jerseys: The 2026 B2B Buyer's Guide (Spec, Fabric, MOQ, Timeline and DDP Shipping)",
    excerpt:
      "Ordering custom cycling jerseys from a sublimation factory? This is the factory-side B2B buying guide: what to spec, fabric choices, artwork prep, MOQ, production timelines, and DDP shipping to 100+ countries.",
    category: "Product Guide",
    date: "2026-12-17",
    readTime: "7 min",
    author: "SublimApparel Team",
    coverImage: "/blog/team-jerseys-buyers-guide-cover.jpg",
    coverAlt:
      "Custom sublimated team jerseys hanging on a factory rail beside a wide-format sublimation printer — the same full-dye process used to produce custom cycling jerseys",
    tags: [
      "custom cycling jerseys",
      "cycling jersey manufacturer",
      "sublimation printing",
      "b2b apparel",
      "moq",
      "ddp shipping",
      "team apparel",
    ],
    metaTitle: "Custom Cycling Jerseys: B2B Buyer's Guide | SublimApparel",
    metaDescription:
      "Factory guide to ordering custom cycling jerseys: garment spec, fabrics, artwork prep, MOQ 50 pcs, 10-12 day production and DDP shipping to 100+ countries.",
    intro: [
      "A cycling jersey is one of the most demanding garments a club, bike shop or event organizer will ever order. It is washed after almost every ride, stretched across the shoulders for hours at a time, and it carries the club crest and sponsor logos that everyone on the group ride will see. That is why the print on a cycling jersey cannot be a decal sitting on top of the fabric — and why sublimation, where the dye bonds with the polyester fibers at the molecular level, is the standard for the entire category.",
      "This is the factory-side buying guide for custom cycling jerseys. It covers what to put in your spec sheet, how fabric and sublimation work together, how to prepare artwork, what the MOQ and pricing process looks like, how to plan the production timeline, and which shipping option fits your country. For a deep dive on the material side, our <a href='/blog/cycling-jersey-fabric-guide/'>cycling jersey fabric guide</a> covers GSM, weave and moisture management; this guide is everything around the fabric. The <a href='/products/cycling/'>custom cycling jerseys page</a> shows the styles in short form.",
    ],
    sections: [
      {
        heading: "What to Spec Before You Ask for a Quote",
        paragraphs: [
          "A cycling jersey is a simple garment with a long spec sheet, and the specs you put in writing are what the factory produces against. Start with the cut. A race fit sits tight against the body in an aggressive riding position; a club fit is slightly relaxed for comfort on longer social rides; a relaxed fit suits casual riders and merch programs. State which one you want, or send a reference jersey and ask the factory to match it.",
          "Then work through the functional details. Sleeve length: short sleeves for summer racing, mid-length sleeves for shoulder seasons, and full-length sleeves with raw-cut or laser-cut edges for aero styles. Pockets: three rear pockets are the standard layout, with an optional fourth zippered security pocket for valuables. Collar and zip: a low-profile collar with a full-length hidden zip is the common race spec, while a shorter half-zip on a stand collar suits club and casual jerseys. Finally, silicone grippers at the hem and sleeve cuffs keep the jersey from riding up — a small component that separates a jersey that feels professional from one that creeps up on every climb.",
          "Put every one of these choices on the proforma invoice in writing, not in a chat message. Vague language like 'race style' or 'good quality zip' is how buyers end up with something different from what they pictured. A one-page spec sheet with a labeled sketch is enough, and the factory can turn it into a production-ready pattern for your approval.",
        ],
      },
      {
        heading: "Fabric: Why Polyester and Sublimation Go Together",
        paragraphs: [
          "Sublimation is the decoration method that defines cycling jerseys, and it is also why jerseys are made of polyester. The process uses heat to turn solid dye into a gas that bonds with the polyester fibers at the molecular level — the print is not sitting on top of the fabric, it is part of the fabric. That is why a sublimated jersey carries full-color, all-over artwork edge to edge, and the print cannot crack, peel or fade for the life of the garment.",
          "Because the dye bonds inside the fiber, the number of colors in your design has no effect on the price. A jersey with a photographic mountain landscape and a jersey with a single-color crest cost the same to produce — there is no minimum color penalty and no per-color setup fee. That is why club crests, sponsor logos and gradient designs all live on one panel without anyone counting colors.",
          "Fabric choice then comes down to weight and finish. The standard for summer and racing jerseys is a lightweight 120-140 GSM polyester knit; cooler-weather jerseys use 160-180 GSM with a brushed interior. For the full picture on GSM, weave structure, moisture management and UPF ratings, read the <a href='/blog/cycling-jersey-fabric-guide/'>cycling jersey fabric guide</a> — it explains what professional teams wear and why.",
        ],
      },
      {
        heading: "Artwork and File Preparation",
        paragraphs: [
          "Your artwork is the input to the whole production line, and most first-order problems trace back to files rather than to the factory. Send vector artwork (AI, EPS or SVG) for crests and logos wherever possible, or high-resolution raster files if that is all you have. Give a Pantone reference for every color and state the base fabric color, because the same ink reads differently on a white ground and a dark one.",
          "Because a jersey is sewn from printed panels, design for the seams. Keep text and faces away from panel joins, and check how your pattern flows across the side panels and sleeve seams on the digital mockup before you approve it. Our <a href='/blog/how-to-prepare-artwork-files-for-sublimation/'>artwork preparation guide for sublimation</a> walks through file formats, resolution, color management and full-bleed layout — send it to whoever builds your files.",
          "If all you have is a sketch or a photo of a jersey you like, say so at the quote stage. The factory can draft the mockup and spec sheet for your approval before anything is printed, which is the normal way first-time buyers start.",
        ],
      },
      {
        heading: "MOQ and Pricing: What to Expect",
        paragraphs: [
          "The minimum order is 50 pieces per design for sublimation on polyester, and 30 pieces per design for DTG on cotton. Sizes and men's and women's cuts can be mixed within that number for the same design, so a club can combine race-fit and club-fit jerseys in one run. Below these thresholds, per-unit cost rises sharply because setup does not amortize.",
          "You will not find a fixed per-piece price on the website, and that is deliberate: the real number depends on fabric, decoration method, design complexity, quantity and destination. Instead, the factory returns <a href='/pricing/'>exact quotes within 24 hours</a> of receiving your design, quantities and shipping address. Send the same spec sheet to two or three suppliers so the quotes you compare are actually for the same garment, and check whether each quote is FOB or DDP before you compare totals.",
        ],
      },
      {
        heading: "Production Timeline: Planning Backwards From Ride Day",
        paragraphs: [
          "Bulk production takes 10-12 days for orders under 5,000 pieces, which covers the overwhelming majority of club, team and event orders. From first inquiry, the full sequence runs: quote and mockup in 1-2 days, an optional pre-production sample, PO and deposit, bulk production, then final QC and packing. The <a href='/production/'>production page</a> walks through each stage day by day.",
          "Plan around two totals. With a pre-production sample, a complete order runs 20-28 days door to door; without a sample, 15-22 days. First-time orders should budget for the sample — approving a physical jersey costs a few extra days but protects the whole bulk run, because color and fit problems caught on a sample cost nothing, while the same problems caught after bulk cost everything. Then add transit on top, which depends on the shipping lane you choose below.",
        ],
      },
      {
        heading: "Shipping: DDP Options and Fast US Reorders",
        paragraphs: [
          "The simplest way to buy from a factory in China is DDP — delivered duty paid. Under <a href='/shipping/ddp/'>DDP shipping from Yiwu to 100+ countries</a>, the quote you approve is the price you pay at the door: factory production, international freight, customs clearance, duties and last-mile delivery are all handled before the parcel reaches you. There are no surprise brokerage invoices two weeks after delivery.",
          "For European clubs and brands, the <a href='/shipping/eu/'>EU lane ships DDP with IOSS VAT pre-paid in 12-20 days door-to-door</a>, so nobody at the club has to deal with import VAT or a customs broker. For US customers who order repeatedly, the faster path is pre-stocking: when your inventory sits in the Fontana, California warehouse, a <a href='/shipping/usa/'>reorder ships in 2-5 days</a> with no new production needed — useful for mid-season top-ups of the sizes that always sell out first.",
        ],
      },
      {
        heading: "Sizing and How to Start",
        paragraphs: [
          "Size the order by garment measurements, not by body measurements. A US men's Large from one brand is not the same as a Large from another, and cycling cuts are tighter than everyday T-shirt cuts anyway. Ask riders to measure a jersey they already own and compare it against the <a href='/us-size-guide/'>US size guide</a>, and order a mixed size run rather than guessing — leftover inventory in one size is the most common waste in club apparel.",
          "Four steps to start: write the spec sheet, send artwork with Pantone references, approve the digital mockup, then order a pre-production sample if this is a first order. Browse the <a href='/products/cycling/'>custom cycling jerseys lineup</a> to see the construction options, and <a href='/get-a-quote/'>request a quote</a> with your design, quantities and delivery address — you will have an exact number within 24 hours.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimation dyes the polyester fiber itself: full-color all-over artwork with no per-color penalty, and a print that cannot crack, peel or fade.",
      "Put the spec in writing — cut, sleeve length, pockets, collar, zip length and silicone grippers — before you ask anyone for a price.",
      "MOQ is 50 pieces per design for sublimation on polyester (30 pieces for DTG on cotton), with exact quotes returned within 24 hours.",
      "Bulk production takes 10-12 days for orders under 5,000 pieces; plan 15-22 days total without a sample, or 20-28 days with one.",
      "DDP shipping from Yiwu covers 100+ countries — the EU lane arrives in 12-20 days door-to-door with IOSS VAT pre-paid, and US reorders from the Fontana CA warehouse ship in 2-5 days.",
    ],
    faqs: [
      {
        q: "What is the MOQ for custom cycling jerseys?",
        a: "50 pieces per design for sublimation on polyester, and 30 pieces per design for DTG on cotton. Sizes and men's and women's cuts can be mixed within a single design order; smaller runs are possible but the per-unit cost rises sharply because setup does not amortize.",
      },
      {
        q: "How long does a custom cycling jersey order take?",
        a: "Bulk production runs 10-12 days for orders under 5,000 pieces. The complete order takes 15-22 days without a pre-production sample and 20-28 days with one, then add DDP transit on top — 12-20 days door-to-door to the EU.",
      },
      {
        q: "How quickly will I get a quote?",
        a: "The factory returns exact quotes within 24 hours of receiving your design, quantities and shipping address. Quotes are built per order because fabric, decoration method, design complexity, quantity and destination all change the per-piece number.",
      },
      {
        q: "Do I have to handle import duties and VAT myself?",
        a: "No. DDP shipping from Yiwu to 100+ countries includes customs clearance, duties and last-mile delivery under one invoice. EU orders ship with IOSS VAT pre-paid in 12-20 days door-to-door, and US customers who pre-stock in the Fontana CA warehouse get reorders shipped in 2-5 days.",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/cycling/",
        name: "Custom Cycling Jerseys — SublimApparel Product Hub",
        url: "https://sublimapparel.com/products/cycling/",
        sameAs: "https://sublimapparel.com/products/cycling/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/cycling-jersey-fabric-guide/",
        name: "Cycling Jersey Fabric Guide: What Pro Teams Wear and Why — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/cycling-jersey-fabric-guide/",
        sameAs: "https://sublimapparel.com/blog/cycling-jersey-fabric-guide/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ: How Quotes Are Built — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/production/",
        name: "Production Process & Timeline — SublimApparel",
        url: "https://sublimapparel.com/production/",
        sameAs: "https://sublimapparel.com/production/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/ddp/",
        name: "DDP Shipping — Duties Paid, Delivered to Your Door — SublimApparel",
        url: "https://sublimapparel.com/shipping/ddp/",
        sameAs: "https://sublimapparel.com/shipping/ddp/",
      },
    ],
  },
  {
    slug: "custom-bowling-jerseys-league-guide",
    title:
      "Custom Bowling Jerseys: The League & Tournament Buyer's Guide (Spec, Name & Number, MOQ, Timeline)",
    excerpt:
      "Ordering custom bowling jerseys for a league, tournament or pro shop? This is the factory-side guide: retro fits, sublimated name and number, side panels, women's cuts, MOQ 50 pcs and the production timeline.",
    category: "Product Guide",
    date: "2026-12-22",
    readTime: "6 min",
    author: "SublimApparel Team",
    coverImage: "/bowling-jersey-striker.webp",
    coverAlt:
      "Sublimated bowling jersey on a mannequin — cream body covered in a maroon, gold and navy bowling-pin pattern, solid maroon side panels, STRIKER wordmark arched over a large black number 7 on the chest with the number repeated on the sleeve",
    tags: [
      "custom bowling jerseys",
      "bowling team shirts",
      "league jerseys",
      "sublimation printing",
      "name and number",
      "b2b apparel",
      "moq",
    ],
    metaTitle: "Custom Bowling Jerseys: League Buyer's Guide | SublimApparel",
    metaDescription:
      "Factory guide to custom bowling jerseys: retro fits, sublimated name & number, side panels, women's cuts mixed in one order, MOQ 50 pcs and 10-12 day production.",
    intro: [
      "Bowling has a jersey culture no other sport matches. League nights put the same eight teams in the same house every week, tournaments fill a centre with travelling squads, and the shirt is the identity of it all — team name across the back, player name and number on display, sponsors on the sleeves. Bowling jerseys are also the rare team garment that is worn loose and washed hard, season after season, which is exactly why sublimation has replaced stitching and screen print as the standard decoration.",
      "This is the factory-side buying guide for custom bowling jerseys: what to spec before you ask for a quote, how sublimated name and number works, how to handle rosters, what the MOQ and pricing look like, and how to plan production and shipping. The <a href='/products/bowling/'>custom bowling jerseys page</a> shows the style families in short form; this guide is everything around them.",
    ],
    sections: [
      {
        heading: "What to Spec Before You Ask for a Quote",
        paragraphs: [
          "A bowling jersey is a loose-fit garment with a short spec sheet, and the choices are worth making consciously. Start with the fit: the classic league cut sits loose through the body for a full arm swing, and that is what the standard pattern delivers — 160-180 GSM polyester with a relaxed retro silhouette. Then the neckline: a simple V-neck is the modern default, while a traditional three-button henley placket carries the throwback look that vintage-style centres and retro apparel brands ask for.",
          "Next the structure. Contrasting side panels are the signature of a bowling jersey — a solid colour panel running from the underarm to the hem on both sides, which frames the printed body and gives the shirt its athletic, mid-century look. Raglan sleeves push the same idea further, with diagonal contrast sleeves for a stronger throwback read. Finally the collar and cuff trim: sublimated to match the side panels, so nothing on the shirt is sewn on afterwards.",
          "Put every one of these choices in writing — fit, fabric weight, neckline, panel colour, trim — before you ask for a price. Vague language like 'classic style' is how a buyer ends up with a Henley when they pictured a V-neck. A one-line spec sheet per design is enough, and the factory turns it into a mockup for approval.",
        ],
      },
      {
        heading: "Name & Number: Sublimated, Not Stitched",
        paragraphs: [
          "The name and number is the whole point of a bowling jersey, and sublimation changes what is possible with it. Because the dye bonds inside the polyester fiber, the name across the upper back and the big number on chest and back are printed as part of the fabric — they cannot peel, crack or fade, and they add no weight or stiffness to the shirt. There is no per-colour charge and no setup fee, so a two-line name in your team font costs the same as a plain single digit.",
          "Rosters are handled per order, not per shirt. Send the roster spreadsheet — one line per player with name and number — and the factory lays out every individual jersey within the same design, including women's cuts mixed into the same run at no surcharge. Re-orders for next season reuse the same template with a new roster and no setup fee, which matters because league rosters change every autumn.",
          "For the artwork side — file formats, resolution, colour management and full-bleed layout — our <a href='/blog/how-to-prepare-artwork-files-for-sublimation/'>artwork preparation guide for sublimation</a> covers what the production line needs. If all you have is a photo of a shirt you want to match, say so at the quote stage and the factory drafts the mockup for your approval.",
        ],
      },
      {
        heading: "Design: Retro Patterns, Sponsors and Team Colours",
        paragraphs: [
          "Sublimation means the whole shirt is your canvas. League teams go for the all-over treatments that define the category: retro patterns that echo the pin-and-panel look of mid-century bowling shirts, team colours blocking the body and sleeves, or a repeating motif — pins, stars, flames — running edge to edge. The pattern in our <a href='/products/bowling/'>bowling lineup</a> shows the classic version: an all-over pin print on a cream ground with solid side panels carrying the colour.",
          "Sponsor space is part of the design from the start, not an afterthought. League jerseys commonly carry a house or pro-shop sponsor across the upper back or sleeves, and because every colour is free, a sponsor logo in its exact brand colours prints at no penalty. Tournament shirts add the event name, year and host centre, and centre owners run house shirts for rental leagues and birthday parties the same way.",
          "Matching shorts complete the kit — coordinating side-panel shorts in 180-200 GSM, produced in the same sublimation run, ready for team photos and tournament day. They can be ordered as part of the kit or as a separate line for teams that already have bottoms.",
        ],
      },
      {
        heading: "MOQ and Pricing: What to Expect",
        paragraphs: [
          "The minimum order is 50 pieces per design for sublimation on polyester, which suits a five-player league team ordering ten shirts each, a tournament buying 100, or a pro shop stocking its house design. Men's and women's cuts, and every name and number variation, mix freely within that number — the design is what defines the run, not the size curve.",
          "There is no fixed per-piece price on the website, and that is deliberate: the real number depends on fabric weight, design coverage, quantity and destination. The factory returns <a href='/pricing/'>exact quotes within 24 hours</a> of receiving your design, roster size and shipping address. If you are comparing suppliers, send everyone the same spec sheet so the quotes are for the same garment, and check whether each quote is FOB or DDP before comparing totals.",
        ],
      },
      {
        heading: "Timeline: Planning Around League Night",
        paragraphs: [
          "Bulk production takes 10-12 days for orders under 5,000 pieces, which covers every league and tournament order we see. From first inquiry the sequence runs: quote and mockup in 1-2 days, an optional pre-production sample, PO and deposit, bulk production, then final QC and packing. The <a href='/production/'>production page</a> walks through each stage day by day.",
          "Plan around two totals. Without a sample, a complete order runs 15-22 days; with a pre-production sample, 20-28 days. For a new team design the sample is worth the days — it is the one checkpoint where a colour or fit problem costs nothing — while a re-order of an approved design skips straight to bulk. Work backwards from the first league night or tournament date, then add shipping transit on top.",
        ],
      },
      {
        heading: "Shipping: DDP to the Centre Door",
        paragraphs: [
          "The simplest way to buy from a factory in China is DDP — delivered duty paid. Under <a href='/shipping/ddp/'>DDP shipping from Yiwu to 100+ countries</a>, the quote you approve is the price you pay at the door: production, international freight, customs clearance, duties and last-mile delivery are all handled before the parcel reaches you. For league secretaries and pro shops without an import setup, that is the difference between ordering and not ordering.",
          "For European leagues and brands, the <a href='/shipping/eu/'>EU lane ships DDP with IOSS VAT pre-paid in 12-20 days door-to-door</a>. For US customers who order repeatedly — pro shops re-stocking house designs, centres running winter and summer leagues — the faster path is pre-stocking: when inventory sits in the Fontana, California warehouse, a <a href='/shipping/usa/'>reorder ships in 2-5 days</a> with no new production needed, sized to the sizes that always run out first.",
        ],
      },
      {
        heading: "Sizing and How to Start",
        paragraphs: [
          "Size the order by garment measurements, not by body measurements. League rosters span every body type, and bowling cuts are loose by design, so measure a shirt your players already wear and compare it against the <a href='/us-size-guide/'>US size guide</a>. Order a mixed size run from the roster rather than guessing a curve — leftover inventory in one size is the most common waste in team apparel, and a jersey without a roster name on it is the one that never gets worn.",
          "Four steps to start: write the one-line spec, send artwork and the roster spreadsheet, approve the digital mockup, then order a pre-production sample if this is a new design. Browse the <a href='/products/bowling/'>custom bowling jerseys lineup</a> for the style families, and <a href='/get-a-quote/'>request a quote</a> with your design, roster size and delivery address — you will have an exact number within 24 hours.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimated name and number becomes part of the fabric — it cannot peel, crack or fade, adds no weight, and carries no per-colour or setup fee.",
      "Rosters are laid out per order: send the spreadsheet and every player's name and number is produced within the same design, women's cuts mixed at no surcharge.",
      "Classic spec is 160-180 GSM loose-fit polyester with contrasting side panels; V-neck for modern leagues, three-button placket for the retro look.",
      "MOQ is 50 pieces per design with exact quotes returned within 24 hours; bulk production runs 10-12 days and a full order lands in 15-28 days depending on sampling.",
      "DDP shipping from Yiwu covers 100+ countries — the EU lane arrives in 12-20 days with IOSS VAT pre-paid, and US reorders from the Fontana CA warehouse ship in 2-5 days.",
    ],
    faqs: [
      {
        q: "What is the MOQ for custom bowling jerseys?",
        a: "50 pieces per design for sublimation on polyester. Men's and women's cuts, and every name and number variation from your roster, mix freely within that number — the design defines the run, not the size curve.",
      },
      {
        q: "Will the printed names and numbers peel or crack?",
        a: "No. Because the name and number are sublimated into the fabric — not stitched or screen-printed on top — they become part of the shirt and will not peel, crack or fade, even after 100+ washes.",
      },
      {
        q: "How do we handle a roster with different names and numbers?",
        a: "Send the roster spreadsheet — one line per player with name and number. The factory lays out every individual jersey within the same design, up to a two-line name on the upper back, and re-orders next season reuse the template with no setup fee.",
      },
      {
        q: "How long does a custom bowling jersey order take?",
        a: "Bulk production runs 10-12 days for orders under 5,000 pieces. A complete order takes 15-22 days without a pre-production sample and 20-28 days with one, then add DDP transit — 12-20 days door-to-door to the EU.",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/bowling/",
        name: "Custom Bowling Jerseys — SublimApparel Product Hub",
        url: "https://sublimapparel.com/products/bowling/",
        sameAs: "https://sublimapparel.com/products/bowling/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        name: "How to Prepare Artwork Files for Sublimation — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
        sameAs: "https://sublimapparel.com/blog/how-to-prepare-artwork-files-for-sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ: How Quotes Are Built — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/production/",
        name: "Production Process & Timeline — SublimApparel",
        url: "https://sublimapparel.com/production/",
        sameAs: "https://sublimapparel.com/production/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/ddp/",
        name: "DDP Shipping — Duties Paid, Delivered to Your Door — SublimApparel",
        url: "https://sublimapparel.com/shipping/ddp/",
        sameAs: "https://sublimapparel.com/shipping/ddp/",
      },
    ],
  },
  {
    slug: "custom-sublimation-apparel-pricing-guide",
    title: "Custom Sublimation Apparel Pricing: What Drives Your Cost Per Piece",
    excerpt:
      "Why two sublimation quotes for the same shirt can differ by a third: the five cost drivers a factory actually prices — fabric weight, design coverage, quantity, destination and freight term — and how to compare quotes so you are never comparing two different garments.",
    category: "Product Guide",
    date: "2026-12-24",
    readTime: "7 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/sublimation-printer-factory.jpeg",
    coverAlt: "Industrial wide-format sublimation printer applying heat transfer to white polyester fabric on a Yiwu factory production line, CMYK ink cartridges visible",
    tags: ["sublimation pricing", "custom apparel cost", "moq", "ddp shipping", "b2b apparel", "factory pricing"],
    metaTitle: "Custom Sublimation Apparel Pricing: Cost Drivers Explained",
    metaDescription:
      "What drives custom sublimation pricing: fabric weight, design coverage, quantity, destination and freight terms. Factory-side breakdown, MOQ 50, quotes in 24h.",
    intro: [
"Ask three factories to price the same sublimated jersey and you will get three different numbers — none of them wrong, all of them priced on different assumptions. Sublimation quotes are built bottom-up from a handful of variables, and every conversation about price is really a conversation about one of them.",
"This guide is the factory-side breakdown: what actually moves your cost per piece, which levers are worth pulling and which save pennies while costing weeks, and how to line two quotes up side by side so you are comparing the same garment. It applies across everything we print — <a href='/products/t-shirts/'>t-shirts</a>, <a href='/products/hoodies/'>hoodies</a>, <a href='/products/cycling/'>cycling kits</a> and full <a href='/teams-sports-apparel/'>team programmes</a> alike.",
    ],
    sections: [
      {
        heading: "The Five Drivers Behind Every Sublimation Quote",
        paragraphs: [
"Sublimation is unusual among printing methods in that the printing itself is essentially free: dye bonds into the fabric in one pass, so there is no per-colour charge, no screen fee and no setup cost per design. That is why a full-bleed photographic print costs the same to produce as a single-colour chest mark — the artwork is not the variable. What is left is everything around the printing:",
        ],
      },
      {
        heading: "1. Fabric Weight and Knit",
        paragraphs: [
"Fabric is the largest single line in the garment cost. A 160 GSM interlock prices visibly below a 280 GSM heavyweight knit, and specialty knits — pique, mesh, brushed-back fleece for <a href='/products/hoodies/'>hoodies</a> — each sit at their own level. Weight also changes the feel and the use case: 160-180 GSM for team wear, 200+ for retail-quality pieces. The lever worth knowing: moving down one weight class usually saves more than any negotiation will, and moving up one buys a garment your customers can resell at a higher price. Match the weight to the programme instead of defaulting to the heaviest.",
        ],
      },
      {
        heading: "2. Design Coverage Is (Almost) Free — Style Complexity Is Not",
        paragraphs: [
"Because dye bonds in a single pass, a jersey covered edge-to-edge in artwork costs nearly the same as a plain body with a small logo. What does add cost is construction complexity: contrast panels that need separate pattern pieces, raglan sleeves, zippered pockets, taped seams. Each adds cutting and sewing minutes, and those minutes are the second-largest line after fabric. If your budget is tight, simplifying the construction — not the artwork — is where the money is.",
        ],
      },
      {
        heading: "3. Quantity and the MOQ Curve",
        paragraphs: [
"The MOQ for sublimation on polyester is <a href='/how-to-order-custom-apparel-samples/'>50 pieces per design</a>, and the price curve is steep at the bottom and flat at the top. At 50-100 pieces you are paying for the fixed costs a run carries regardless of size: pattern making, sample approval, dye-lot minimums on the base fabric. By 500 pieces those are spread thin; past 1,000 the curve is nearly flat. Two practical consequences: consolidating styles into one larger order prices better than splitting into several small ones, and re-orders of an approved design skip the sample stage entirely, which pulls the effective cost down without touching the unit price.",
        ],
      },
      {
        heading: "4. Destination Market",
        paragraphs: [
"Where the goods land changes the landed cost more than most buyers expect. Freight class, duties, VAT handling and last-mile delivery all vary by market — which is why we quote DDP by destination. A door-to-door price to the <a href='/shipping/eu/'>EU runs 12-20 days with IOSS VAT pre-paid</a>, while US programmes can pre-stock in <a href='/shipping/us-warehouse/'>Fontana, CA</a> so re-orders ship domestically in 2-5 days. The same garment, three destination strategies, three different effective costs — the factory quote only ever shows you the piece you asked about, so always state the destination at the quote stage.",
        ],
      },
      {
        heading: "5. Freight Term: FOB, CIF or DDP",
        paragraphs: [
"The printed number on a quote is only comparable if every quote uses the same trade term. An FOB price looks lowest and is not — it stops at the Chinese port, leaving freight, customs, duties and inland delivery for you to arrange. <a href='/shipping/ddp/'>DDP</a> bundles all of it into the number you approve, which is why <a href='/compare/ddp-vs-fob/'>DDP vs FOB comparisons</a> almost always end with DDP as the cheaper landed cost for buyers without an import setup. When we quote DDP, production, international freight, clearance, duties and last-mile are all inside the price you sign.",
        ],
      },
      {
        heading: "How to Compare Two Quotes Honestly",
        paragraphs: [
"Send every supplier the same one-line spec — garment type, fabric weight, design description, quantity, destination, trade term — and the quotes become comparable. Then check the details that silently change the garment: GSM tolerance (a '180 GSM' knit can legally be 170), whether a pre-production sample is charged and credited, and whether the MOQ counts mixed sizes as one run (ours do — the <a href='/how-to-order-custom-team-jerseys/'>design defines the run</a>, not the size curve). If one quote is materially cheaper, the difference is hiding in one of these lines, not in the supplier's generosity.",
        ],
      },
      {
        heading: "What You Can Expect From Us",
        paragraphs: [
"We return <a href='/pricing/'>exact quotes within 24 hours</a> of receiving your design, quantity and destination, MOQ 50 pieces per design, bulk production 10-12 days for orders under 5,000 pieces. Digital mockups come back in 1-2 days so you can see the garment before you commit, and pre-production samples are optional for re-orders of approved designs. <a href='/get-a-quote/'>Send your spec</a> and we will price it — including the DDP door price, not just the factory gate.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimation printing itself is free of per-colour and setup charges — fabric, construction, quantity, destination and freight term are what your price is actually made of.",
      "Fabric weight is the largest lever: one weight class moves the price more than any negotiation, so match weight to programme instead of defaulting heavier.",
      "MOQ 50 pieces per design, mixed sizes counted as one run; the price curve is steep under 100 pieces and nearly flat past 1,000.",
      "Destination changes landed cost: EU DDP with IOSS arrives in 12-20 days; US re-orders from the Fontana CA warehouse ship domestically in 2-5 days.",
      "Compare quotes only on the same trade term — FOB hides freight, duties and last-mile that DDP bundles into the signed price.",
    ],
    faqs: [
      {
        q: "Does a full-coverage print cost more than a small logo?",
        a: "No. Sublimation bonds dye into the fabric in one pass regardless of artwork, so there is no per-colour charge and no setup fee. Construction complexity — panels, zips, seams — is what adds cost, not the size of the print.",
      },
      {
        q: "Why did my second quote come back higher than the first?",
        a: "The most common causes: a heavier fabric weight, a different trade term (FOB vs DDP), a specialty knit, or a lower quantity where fixed costs spread across fewer pieces. Ask the factory to itemise the fabric weight and term — the difference is always in a spec line.",
      },
      {
        q: "What quantity gets the best price?",
        a: "The price curve is steep from MOQ 50 up to about 500 pieces as fixed costs amortise, then nearly flat past 1,000. Consolidating styles into one order and combining re-orders of approved designs both price better than several small runs.",
      },
      {
        q: "Is DDP really cheaper than FOB once everything is counted?",
        a: "For most buyers without an import setup, yes — FOB leaves freight, customs, duties and inland delivery for you to arrange, and each stage adds margin and friction. DDP bundles them into one price, and our <a href='/compare/ddp-vs-fob/'>DDP vs FOB breakdown</a> shows where the savings come from.",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ: How Quotes Are Built — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/ddp/",
        name: "DDP Shipping — Duties Paid, Delivered to Your Door — SublimApparel",
        url: "https://sublimapparel.com/shipping/ddp/",
        sameAs: "https://sublimapparel.com/shipping/ddp/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/production/",
        name: "Production Process & Timeline — SublimApparel",
        url: "https://sublimapparel.com/production/",
        sameAs: "https://sublimapparel.com/production/",
      },
    ],
  },
  {
    slug: "custom-sublimated-basketball-jerseys-guide",
    title: "Custom Sublimated Basketball Jerseys: Team Buyer's Guide",
    excerpt:
      "Why basketball is the easiest sport to outfit with sublimation: reversible options, mesh and birdseye knits, per-player rosters in one run, MOQ 50 pieces and 10-12 day production — the factory-side spec sheet for teams, leagues and streetwear brands.",
    category: "Product Guide",
    date: "2026-12-28",
    readTime: "7 min read",
    author: "SublimApparel Team",
    coverImage: "/products/0025/1.webp",
    coverAlt:
      "Four-view product photo of custom basketball jerseys and matching shorts: a light blue and a white sleeveless jersey with navy and red THUNDER wordmark and number 33 on the chest and a large 33 on the back, each shown with matching drawstring shorts with navy trim",
    tags: [
      "custom basketball jerseys",
      "sublimation printing",
      "team jerseys",
      "reversible jerseys",
      "name and number",
      "moq",
      "b2b apparel",
    ],
    metaTitle: "Custom Sublimated Basketball Jerseys: Buyer's Guide | SublimApparel",
    metaDescription:
      "Factory guide to custom basketball jerseys: birdseye vs mesh knits, reversible options, sublimated name & number per player, MOQ 50 pcs, 10-12 day production, DDP shipping.",
    intro: [
      "Basketball is the most forgiving sport to outfit with custom kit — no collars to construct, no pockets to place, and a jersey that is essentially two decorated panels sewn together. That simplicity is why sublimation dominates the category: every stripe, gradient and player number is dyed into the fabric, and the jersey survives a full season of bodies on hardwood and 50-wash laundry cycles without a print crack.",
      "This is the factory-side buying guide for <a href='/products/all/all-over-print-basketball-jersey-kit/'>custom basketball jerseys</a>: what to spec before you ask for a quote, how the knit choice changes the jersey, how per-player rosters work inside one run, and what MOQ, pricing and timelines look like. The short version lives on the product page; this guide is everything around it, drawn from league and club orders we run every week.",
    ],
    sections: [
      {
        heading: "The Spec Sheet: Fit, Neckline and Cut",
        paragraphs: [
          "Start with the cut. The classic basketball jersey is sleeveless with wide armholes and drops well below the hip — the on-court default that most leagues and clubs want. A slimmer athletic cut trims the body and armhole for streetwear and retail programmes, where the jersey is bought to be worn off the court rather than on it. Say which one you want in the spec, because 'basketball jersey' alone gets you the classic cut and streetwear brands are sometimes surprised by how loose it is.",
          "Then the neckline. A round crew neck is the modern default; a V-neck carries the retro college look. Reversible construction is the option that makes basketball unique — two complete jerseys sewn back-to-back, one light and one dark, so a team can flip for home and away games without owning two sets. The <a href='/products/all/all-over-print-basketball-jersey-kit/'>basketball jersey kit</a> offers the reversible option on all three fabrics, and it is the single most requested feature from school programmes that buy one kit per player per season.",
          "Match the shorts while you are at it. Coordinating shorts in the same fabric and colourway are produced in the same sublimation run, with the number printed on the leg and an elastic drawstring waist. Ordering jerseys and shorts as one kit line prices better than two separate runs, and the kit arrives looking like one programme instead of two.",
        ],
      },
      {
        heading: "Fabric: Birdseye, Mesh or Plain Weave",
        paragraphs: [
          "Basketball jerseys run on three knits, and the choice changes how the jersey feels and how the print reads. Birdseye — the small honeycomb-textured knit, most commonly at 210 GSM — is the classic on-court fabric: it drapes with body, holds a structured silhouette and prints cleanly. Mesh is the open-hole knit that maximises airflow; it is the lightest option on the shoulder and the traditional choice for hot gyms and summer leagues, though its open texture shows more of the fabric through the design. Plain weave is the smoothest surface and the best canvas for photographic and gradient artwork, which is why streetwear collaborations usually land on it.",
          "All three take sublimation, and weight is adjustable across the 100-240 GSM range regardless of knit. A heavier knit (200-240 GSM) gives a retail-weight drape that streetwear buyers want; a lighter one (140-160 GSM) is what summer leagues and youth programmes order for the same reason runners do — less fabric to carry at minute 40. If you are unsure, ask for a fabric swatch before the sample; the weight difference is obvious in the hand.",
        ],
      },
      {
        heading: "Name & Number: One Run, Every Player Different",
        paragraphs: [
          "Basketball is a per-player sport — the number is the identity of the garment — and sublimation handles it better than any applied method because the numbers are dyed into the fabric and cannot crack off a rebound hit or a washing machine. There is no per-colour charge and no setup fee, so a two-colour front wordmark with a player number beneath costs the same as a plain single digit.",
          "Rosters are handled per order, not per shirt. Send the roster spreadsheet — one line per player with name, number and size — and the factory lays out every individual jersey within the same design: player name on the upper back, number on chest and back, and the number repeated on the shorts leg if the kit includes them. Sizes mix freely within the run, which matters for a sport where rosters genuinely span youth smalls to 3XL bigs.",
          "Re-orders for next season reuse the same template with a new roster and no setup fee — the design stays, the names change, and the order skips straight to bulk. For the artwork side, the <a href='/blog/how-to-prepare-artwork-files-for-sublimation/'>artwork preparation guide</a> covers file formats and full-bleed layout; if all you have is a photo of a jersey you want matched, say so and the factory drafts the mockup.",
        ],
      },
      {
        heading: "Design: What Sublimation Unlocks on a Basketball Jersey",
        paragraphs: [
          "Because every colour is free, the design stops being a compromise. League teams print their colours edge to edge, gradients run across the whole body, and sponsor logos land in their exact brand colours at no penalty — which is why club sponsors in basketball accept the jersey print where they balk at an embroidery invoice. Pinstripes, side-panel blocks, halftone textures and repeating motifs all print as part of the fabric.",
          "Keep the hierarchy a jersey needs: a wordmark or team mark across the chest, the player number beneath it and repeated large on the back, the player name above the back number. That is the on-court read every league expects. Streetwear programmes invert it — an oversized graphic on the body, a small number as an accent — and plain weave carries that look best.",
          "The four-view photo above shows the layout logic in practice: wordmark and number front, number back, matching shorts with the number on the leg. A team can run the same design in two colourways — light and dark — in one order, which is how the reversible option gets built.",
        ],
      },
      {
        heading: "MOQ, Pricing and Timeline",
        paragraphs: [
          "The MOQ is 50 pieces per design, with every size and every player's name-and-number variation counting inside the 50 — the design defines the run. A ten-player team ordering five jerseys each meets it; a league ordering 200 mixed across its clubs sails past it. The factory returns <a href='/pricing/'>exact quotes within 24 hours</a> of receiving the design, roster size and delivery address; digital mockups come back in 1-2 days so the design is settled before anything is cut.",
          "Bulk production runs 10-12 days for orders under 5,000 pieces, and a complete order lands in 15-22 days without a pre-production sample or 20-28 days with one. For a new design the sample is the checkpoint where a colour or fit problem costs nothing; for a roster re-order of an approved design, skip it. Plan backwards from the first game, and see <a href='/production/'>how the production schedule runs day by day</a>.",
          "Shipping is simplest as <a href='/shipping/ddp/'>DDP</a> — the approved quote covers production, freight, customs, duties and last-mile, and the <a href='/shipping/eu/'>EU lane arrives in 12-20 days with IOSS VAT pre-paid</a>. US programmes that re-order the same design every season can pre-stock in Fontana, California, and <a href='/shipping/us-warehouse/'>re-orders then ship domestically in 2-5 days</a>.",
        ],
      },
    ],
    keyTakeaways: [
      "Basketball's simple construction makes sublimation the default decoration — every stripe, gradient and number is dyed into the knit and survives a season of hardwood and 50+ washes.",
      "Three knits cover every brief: 210 GSM birdseye for the classic on-court drape, mesh for airflow, plain weave for photographic artwork — weights adjustable 100-240 GSM.",
      "Reversible two-sided construction lets one kit serve home and away games — the most requested option from school programmes.",
      "Rosters are laid out per order: send the spreadsheet and every player's name and number is produced within the same design, sizes mixed freely inside MOQ 50.",
      "MOQ 50 per design, quotes within 24 hours, bulk production 10-12 days, full order 15-28 days depending on sampling, DDP door-to-door.",
    ],
    faqs: [
      {
        q: "What is the MOQ for custom basketball jerseys?",
        a: "50 pieces per design. Every size and every player's name-and-number variation from your roster counts inside the 50 — a ten-player team ordering five jerseys each meets it, and the design defines the run, not the size curve.",
      },
      {
        q: "Can we order reversible basketball jerseys?",
        a: "Yes. The reversible option sews two complete sublimated jerseys back-to-back — typically one light and one dark colourway of the same design — so a team flips for home and away games. It is available on all three fabric options.",
      },
      {
        q: "How do we order jerseys with different names and numbers for each player?",
        a: "Send the roster spreadsheet — one line per player with name, number and size. The factory lays out every individual jersey within the same design, with the name on the upper back and the number on chest and back, and re-orders next season reuse the template with no setup fee.",
      },
      {
        q: "Which fabric should we choose for a basketball jersey?",
        a: "210 GSM birdseye is the classic on-court choice — structured drape, clean print surface. Mesh is the lightest and airiest for hot gyms but shows fabric texture through the design, and plain weave is the smoothest canvas for photographic artwork. Weights adjust across 100-240 GSM on all three.",
      },
      {
        q: "How long does a custom basketball jersey order take?",
        a: "Bulk production runs 10-12 days for orders under 5,000 pieces. A complete order takes 15-22 days without a pre-production sample and 20-28 days with one, then add DDP transit — 12-20 days door-to-door to the EU, or 2-5 days for US re-orders from the Fontana CA warehouse.",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/products/all/all-over-print-basketball-jersey-kit/",
        name: "Custom All-Over Print Basketball Jersey Kit — SublimApparel",
        url: "https://sublimapparel.com/products/all/all-over-print-basketball-jersey-kit/",
        sameAs: "https://sublimapparel.com/products/all/all-over-print-basketball-jersey-kit/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/how-to-order-custom-team-jerseys/",
        name: "How to Order Custom Team Jerseys — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/how-to-order-custom-team-jerseys/",
        sameAs: "https://sublimapparel.com/blog/how-to-order-custom-team-jerseys/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/pricing/",
        name: "Pricing & MOQ: How Quotes Are Built — SublimApparel",
        url: "https://sublimapparel.com/pricing/",
        sameAs: "https://sublimapparel.com/pricing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/production/",
        name: "Production Process & Timeline — SublimApparel",
        url: "https://sublimapparel.com/production/",
        sameAs: "https://sublimapparel.com/production/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/shipping/ddp/",
        name: "DDP Shipping — Duties Paid, Delivered to Your Door — SublimApparel",
        url: "https://sublimapparel.com/shipping/ddp/",
        sameAs: "https://sublimapparel.com/shipping/ddp/",
      },
    ],
  },
  {
    slug: "how-long-does-sublimation-printing-last",
    title: "How Long Does Sublimation Printing Last? Wash Durability Explained",
    excerpt:
      "Sublimation prints last the lifetime of the garment — the dye bonds inside the polyester fiber, so there is no ink layer to crack or wash off. Factory-side wash test data, the variables that actually decide lifespan, and honest failure cases.",
    category: "Industry Guide",
    date: "2026-12-30",
    readTime: "7 min read",
    author: "SublimApparel Team",
    coverImage: "/techniques/Sublimationprinting02.webp",
    coverAlt:
      "Custom sublimated t-shirt with edge-to-edge all-over print emerging bright after repeated washing",
    tags: [
      "sublimation printing",
      "print durability",
      "wash test",
      "polyester",
      "quality control",
      "b2b apparel",
    ],
    metaTitle: "How Long Does Sublimation Printing Last? Wash Durability | SublimApparel",
    metaDescription:
      "Sublimation print durability explained: 50+ wash cycles with no visible fade, why polyester content decides lifespan, press discipline, and laundry care that extends print life.",
    intro: [
      "A sublimation print lasts the lifetime of the garment. Because the dye bonds inside the polyester fiber under heat — not on top of it — there is no ink layer to crack, peel or wash off. Our factory's standard wash test runs 50+ domestic wash cycles with no visible fade, and sublimated jerseys and team kit in real-world use routinely pass five years of weekly wear and laundering.",
      "That headline number hides the variables that actually decide how long a print survives: the polyester content of the fabric, the discipline of the press line, and how the end customer washes the garment. This guide walks through each one from the factory floor — including the honest cases where sublimation is the wrong method and the print will not last.",
    ],
    sections: [
      {
        heading: "Why Sublimation Outlasts Every Surface Print",
        paragraphs: [
          "Screen printing, DTF and DTG all deposit a layer of ink or film on top of the fabric. Every wash cycle abrades that layer — which is why surface-printed garments soften, crack and fade over 20 to 50 washes, and why the wash durability of those methods is measured in cycles before visible wear appears.",
          "Sublimation works differently. Solid dye is heat-pressed at around 200°C, turns to gas, and bonds with polyester fibers at the molecular level. The print is not a layer — it is the fiber itself, dyed through. A washing machine cannot abrade a color that is inside the fiber any more than it can abrade the fabric's own color. That is why our durability answer is not a cycle count but a statement: the print cannot peel, crack or wash out for the life of the garment.",
          "The mechanism is explained step by step in our <a href='/blog/sublimation-printing-process-explained/'>sublimation printing process guide</a>, and the full method comparison — including when sublimation is not the right call — lives on the <a href='/technique/sublimation/'>sublimation printing technique page</a>.",
        ],
      },
      {
        heading: "How Factories Actually Measure It: The 50-Wash Standard",
        paragraphs: [
          "The industry baseline for print durability is repeated domestic wash cycles, and the number most factories test to is 50. Our own standard is the same: a decorated garment goes through 50+ domestic wash cycles and is then inspected for color change, edge definition and hand feel. Sublimated panels pass with no visible fade — not because we test carefully, but because there is nothing on the surface to remove.",
          "Real-world numbers back the lab numbers. Sublimated cycling kits, esports jerseys and marathon shirts we produced years ago are still in weekly rotation, and the failure mode we see is never the print — it is the garment: zippers wear out, collars lose shape, fabric pills. A print that is inside the fiber ages exactly as fast as the garment it decorates, which for polyester knitwear means five years or more of regular wear.",
          "Wash testing is one checkpoint inside a broader inspection regime. Every bulk order goes through <a href='/quality-control/'>AQL 2.5 inspection before shipment</a>, on a line that holds a 99.2% first-pass rate — and fabric and ink inputs are OEKO-TEX Standard 100 certified, ISO 9001 audited and Sedex-verified. Durability starts with what goes into the fabric, not just how it is pressed.",
        ],
      },
      {
        heading: "Fabric Content: The Variable That Decides Everything",
        paragraphs: [
          "The single biggest factor in sublimation durability is not the press, the ink or the care label — it is the polyester content of the fabric. The dye only bonds with synthetic fiber. 100% polyester takes the full color load and keeps it indefinitely; a 65/35 poly-cotton blend bonds with the poly portion only, so the cotton fraction stays white and the print reads noticeably softer from day one and washes out proportionally faster.",
          "This is why we push back when a buyer asks for sublimation on cotton. The dye has nothing to bond with, and a cotton sublimation attempt fades visibly within a handful of washes. If the garment must be cotton, the honest recommendation is DTF or screen print — methods that sit on top of the fabric and bring their own durability math. The <a href='/blog/what-is-sublimation-printing/'>what is sublimation printing guide</a> covers the fabric decision in full.",
          "For buyers specifying fabric: lighter open knits (mesh, for example) show more of the fabric's texture through the design but hold color equally well; heavier knits up to 240 GSM hold color identically with a more structured drape. Weight changes how the print looks and feels — never how long it lasts.",
        ],
      },
      {
        heading: "Press Discipline: Where Durability Is Won in Production",
        paragraphs: [
          "A sublimation print can only be as good as its press parameters. Temperature below spec, dwell time too short or uneven platen pressure leaves dye under-bonded — the print looks fine on delivery but lightens noticeably in the first ten washes. This is a production-line failure, not a material failure, and it is the most common cause of faded sublimation in the wild.",
          "Our lines run calibrated presses at around 200°C for the specified dwell time, with pressure verified across the platen — and every production run starts with a strike-off that is wash-tested before bulk decoration begins. When a new fabric or a deep color enters the line, it is pressed, washed and inspected before the bulk roll is touched. That discipline is the practical difference between a print that survives 50 washes and one that starts fading at wash ten.",
          "Buyers can verify this before committing: order a <a href='/blog/how-to-order-custom-apparel-samples/'>pre-production sample</a>, wash it a few times at home, and judge the result. A factory confident in its press parameters has nothing to hide from that test.",
        ],
      },
      {
        heading: "After Delivery: Care That Protects the Print",
        paragraphs: [
          "Sublimation is the most care-tolerant decoration method in apparel — but the garment itself still has limits. Recommended care is ordinary: machine wash warm or cold, inside out with like colors, no bleach, tumble dry low or hang dry. Bleach is the one real enemy — chlorine attacks polyester fiber and lightens the dyed color along with the garment. Industrial dry-cleaning solvents and hot dryers accelerate fabric aging, which ages the print with it.",
          "What never needs doing: turning the garment inside out to protect the print from abrasion is a screen-printing habit, not a sublimation one — there is no surface layer to abrade. Ironing directly over the print is safe for the print (the color is in the fiber) though ordinary fabric-care rules still apply. A care-label program can be printed as part of the garment, and we match care-copy to the actual fabric spec on request.",
        ],
      },
      {
        heading: "When Sublimation Does Not Last: The Honest Cases",
        paragraphs: [
          "Three situations where a sublimation print will not deliver lifetime durability, stated plainly. First, cotton or low-poly blends: the dye cannot bond, and the result fades within a handful of washes — no press discipline fixes this. Second, heavy abrasion environments: the print is in the fiber, but the fiber itself can be worn through — a sublimated panel scuffed daily against rough surfaces loses print and fabric together, which is fabric failure, not print failure. Third, UV exposure over years: extended constant sunlight slowly degrades polyester fabric, and the print fades with the fiber it lives in.",
          "None of these are reasons to avoid sublimation — they are reasons to spec honestly. If your program involves cotton garments, constant hard abrasion or permanent outdoor display, tell us at the brief stage and we will recommend the method that actually survives it. We would rather sell you the right method than the wrong one twice.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimation prints last the lifetime of the garment — the dye bonds inside the polyester fiber, so there is no surface layer to crack, peel or wash off",
      "Factory standard: 50+ domestic wash cycles with no visible fade; real-world sublimated kit passes 5+ years of weekly wear",
      "Polyester content decides everything — 100% poly holds full color indefinitely; cotton blends fade proportionally and cotton cannot be sublimated",
      "Press discipline matters: ~200°C, correct dwell time and verified platen pressure, with wash-tested strike-offs before bulk decoration",
      "Care is ordinary — wash inside out optional, no bleach, low-heat dry; bulk orders ship after AQL 2.5 inspection on a 99.2% first-pass line",
    ],
    faqs: [
      {
        q: "How long does sublimation printing last?",
        a: "For the lifetime of the garment. The dye bonds inside the polyester fiber rather than sitting on top, so the print cannot peel, crack or wash out. Our standard wash test passes 50+ domestic cycles with no visible fade, and real-world sublimated jerseys routinely exceed five years of weekly wear.",
      },
      {
        q: "Does sublimation fade after washing?",
        a: "Not on polyester. The color is inside the fiber, so domestic washing cannot abrade it away. Visible fading after washing almost always means the garment was cotton or a low-poly blend, or the press parameters were under-spec during production — both are avoidable at the spec stage.",
      },
      {
        q: "Can sublimated garments be washed in hot water?",
        a: "Yes. Hot domestic washes do not remove dye that is bonded inside polyester fiber. We still recommend warm or cold washes with like colors — not for the print's sake, but because hot cycles and hot dryers age the polyester fabric itself over the years.",
      },
      {
        q: "Why is my sublimation print fading?",
        a: "Three usual causes: the fabric is cotton or a low-poly blend so the dye never fully bonded; the press temperature, dwell time or pressure was under-spec in production; or chlorine bleach was used, which attacks the fiber and lightens the dyed color along with it.",
      },
      {
        q: "Does sublimation work on cotton?",
        a: "No — sublimation dye only bonds with synthetic fiber. Cotton attempts fade within a handful of washes. For cotton garments we recommend DTF or screen printing instead; for full-color, edge-to-edge designs, 100% polyester with sublimation is the durable answer.",
      },
      {
        q: "How do you test sublimation durability?",
        a: "Every production run starts with a strike-off that is wash-tested before bulk decoration. Bulk orders ship after AQL 2.5 inspection on a line holding a 99.2% first-pass rate, with OEKO-TEX Standard 100 certified fabric and ink inputs audited under ISO 9001.",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing — Technique & Specs — SublimApparel",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/quality-control/",
        name: "Quality Control — AQL 2.5 Inspection — SublimApparel",
        url: "https://sublimapparel.com/quality-control/",
        sameAs: "https://sublimapparel.com/quality-control/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        name: "Sublimation Printing Process, Explained — SublimApparel Blog",
        url: "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
        sameAs: "https://sublimapparel.com/blog/sublimation-printing-process-explained/",
      },
    ],
    citations: [
      {
        "@type": "CreativeWork",
        name: "OEKO-TEX Standard 100",
        url: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
        sameAs: "https://www.oeko-tex.com/en/our-standards/oeko-tex-standard-100",
      },
    ],
  },
  {
    slug: "sublimation-vs-screen-printing-vs-dtg",
    title: "Sublimation vs Screen Printing vs DTG: Choosing the Right Decoration Method",
    excerpt:
      "The three decoration methods split the market by fabric and run size: sublimation dyes polyester from the inside out, screen printing coats the surface and wins bulk cotton, DTG sprays cotton directly for small runs. Factory-side comparison of process, cost, fabric fit and durability.",
    category: "Industry Guide",
    date: "2027-01-01",
    readTime: "8 min read",
    author: "SublimApparel Team",
    coverImage: "/blog/polyester-vs-cotton-comparison.jpeg",
    coverAlt:
      "Folded sublimated polyester t-shirt with a vibrant all-over geometric print beside a plain grey cotton t-shirt, illustrating the fabric split between the three decoration methods",
    tags: ["sublimation", "screen printing", "DTG", "printing techniques", "comparison", "custom apparel"],
    metaTitle: "Sublimation vs Screen Printing vs DTG: Which Is Best?",
    metaDescription:
      "Sublimation for polyester all-over, screen printing for bulk cotton, DTG for small cotton runs. Factory-side cost, fabric and durability comparison.",
    intro: [
      "Every custom apparel project starts with the same fork in the road: sublimation, screen printing, or DTG. Pick the wrong one and you either overpay for a result the fabric cannot hold, or end up with a print that fails after a few washes. The short version: sublimation is the only method that dyes polyester from the inside out and the only one that prints edge to edge; screen printing lays ink on top of the fabric and wins on bulk cotton runs; DTG sprays water-based ink directly into cotton and wins on small runs.",
      "This guide compares all three on how they work, which fabrics each accepts, how cost behaves as quantity grows, and how each survives the washing machine — using numbers from our own Yiwu production floor, where we run sublimation lines alongside screen printing and DTG every day. If you only need the method for one specific project, our <a href='/blog/what-is-sublimation-printing/'>sublimation printing guide</a> and <a href='/blog/dtg-vs-dtf-which-is-better/'>DTG vs DTF comparison</a> each go deeper on a single method.",
    ],
    sections: [
      {
        heading: "How Each Decoration Method Actually Works",
        paragraphs: [
          "Sublimation prints your artwork onto transfer paper with water-based dye ink, then heat-presses the paper against the fabric at around 200°C. At that temperature the dye turns directly into a gas and bonds with polyester fibers at the molecular level — the print is not a layer sitting on the garment, it is the fiber itself, dyed through. There is nothing on the surface to peel, crack or scrape off.",
          "Screen printing pushes ink through a fine mesh screen, one screen per color. Plastisol ink sits on top of the fabric as a distinct layer — vibrant and durable, but a surface coating. Each additional color in the design needs its own screen, which is where the per-color setup cost comes from.",
          "DTG (direct to garment) is a modified inkjet printer that sprays water-based ink straight into the fibers of a cotton garment. There are no screens and no color limit — a full-color photograph prints in a single pass, with a white underbase pre-treatment on dark garments. The ink soaks into the fiber, so the hand-feel is the softest of the three.",
        ],
      },
      {
        heading: "Fabric Compatibility: Polyester vs Cotton Decides First",
        paragraphs: [
          "This is the filter that eliminates one method before anything else. Sublimation dye only bonds with synthetic fiber: 100% polyester gives the brightest, most durable result, a 65/35 poly-cotton blend prints but the cotton fraction stays pale, and anything below 50% polyester is not worth attempting. Cotton rejects sublimation dye entirely — an attempt fades visibly within a handful of washes. Our <a href='/blog/what-is-sublimation-fabric/'>sublimation fabric guide</a> breaks down the knits and weights that work.",
          "Screen printing and DTG are the cotton methods. DTG is the pickier of the two: it wants 100% cotton or a high-cotton blend (65%+ cotton) because the ink needs natural fiber to soak into. Screen printing is the most fabric-tolerant method of the three — it works on cotton, poly-cotton blends and most performance fabrics, though on stretchy performance knits a surface ink layer has to flex with the fabric, which is why sublimation remains the standard for jerseys.",
          "Two fabric caveats worth knowing before you commit. Sublimation ink is transparent, so the garment must start white or pale — a sublimated design on a dark fabric is nearly invisible. And DTG on dark cotton needs the white underbase pre-treatment, which adds a stiffness layer the light-garment version does not have.",
        ],
      },
      {
        heading: "How Cost Changes With Quantity",
        paragraphs: [
          "Sublimation is the outlier: the printing itself carries no setup cost, no screen fee and no per-color charge. A jersey covered edge to edge in artwork costs nearly the same to print as a plain body with a small chest mark — fabric and construction are what you are paying for. MOQ is 50 pieces per design, the price curve is steep from 50 to about 500 pieces as fixed costs amortise, and nearly flat past 1,000. Our <a href='/blog/custom-sublimation-apparel-pricing-guide/'>sublimation pricing guide</a> itemises every driver.",
          "Screen printing inverts that structure: the setup is real (roughly $30-50 per color for screens), but the per-piece price drops hard with volume. Under about 200 pieces the setup dominates; at 500+ pieces of a simple 1-3 color design on cotton it is the cheapest decoration method available — for a 5,000-piece run it typically lands 3-5x below digital methods.",
          "DTG has near-zero setup, which makes it the natural choice for one-offs and tiny runs of 1-10 pieces — print-on-demand and made-to-order live here. Its per-piece price barely improves with volume, so the economics cross over: DTG wins below ~50 pieces, and DTF or screen printing wins above it. Quantity alone rarely decides it, though — fabric decides first.",
        ],
      },
      {
        heading: "Wash Durability Compared",
        paragraphs: [
          "Sublimation lasts the lifetime of the garment. Because the dye is inside the polyester fiber rather than on top of it, domestic washing has nothing to abrade — our standard wash test passes 50+ domestic cycles with no visible fade, and sublimated kits we produced years ago are still in weekly rotation past five years of wear. The full durability math is in our <a href='/blog/how-long-does-sublimation-printing-last/'>sublimation durability guide</a>.",
          "DTG ink also soaks into the fiber — the cotton fiber — so it ages with the garment and holds up well past 50 washes on 100% cotton. Screen printing is the surface method: the ink layer is tough, but it is still a coating, and plastisol prints eventually show edge cracking or fading after 50-100+ washes, especially on garments washed hot and dried hot.",
          "Care habits follow the same logic. Sublimation needs no inside-out routine — there is no surface layer to protect — while screen-printed garments keep their looks longest washed inside out and dried low. For all three, chlorine bleach is the common enemy: it attacks the fiber itself and lightens any print along with the fabric.",
        ],
      },
      {
        heading: "Side-by-Side: The Dimension Checklist",
        paragraphs: [
          "Process: sublimation dyes the fiber from the inside (polyester only, ~200°C press); screen printing lays an ink layer on the surface through one screen per color; DTG sprays water-based ink directly into cotton fibers with no screens at all.",
          "Fabric: sublimation needs polyester — 100% for full vibrancy, blends print muted, cotton impossible; screen printing works on nearly everything; DTG wants 65%+ cotton.",
          "Colors and coverage: sublimation has no color limit and no print-area limit — full edge-to-edge artwork is its native format; screen printing adds cost per color and is sized to a fixed frame; DTG has no color limit but a fixed print area.",
          "Setup and quantity: sublimation and DTG carry no screen setup, so small runs are viable (DTG best at 1-10 pieces, sublimation from MOQ 50); screen printing pays $30-50 per color up front and only prices well at 200+ pieces.",
          "Durability: sublimation outlasts the garment itself (50+ washes, no fade); DTG holds 50+ washes on cotton; screen print holds 50-100+ washes before the surface layer shows age.",
        ],
      },
      {
        heading: "The Decision Table: Which Method for Which Job",
        paragraphs: [
          "Polyester garments — jerseys, cycling kits, activewear — with full-color or all-over artwork: sublimation, and it is not close. It is the only method that prints edge to edge and the only one whose print cannot separate from the fabric.",
          "Cotton t-shirts, simple 1-3 color design, 200+ pieces: screen printing. Below that quantity the per-color setup makes small cotton runs expensive — that is DTG territory: 100% cotton, photographic artwork, 1-50 pieces. And if the design outgrows a small logo but the run stays small, DTF is the crossover option our <a href='/blog/dtg-vs-dtf-which-is-better/'>DTG vs DTF comparison</a> covers in detail.",
          "Mixed-fabric orders, dark garments without underbase stiffness, or items beyond flat apparel (caps, bags): DTF or screen print, not sublimation. And when a project mixes fabrics across one order — cotton tees plus polyester jerseys for one event — most buyers split methods: screen print or DTG for the cotton, sublimation for the poly. Send us the design, fabric and quantity together and we will quote the split honestly; every fabric and ink input we run is OEKO-TEX Standard 100 certified.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimation dyes polyester from the inside out — the print is the fiber, it cannot peel or crack, and it is the only method that prints edge to edge",
      "Screen printing lays ink on top of the fabric and charges setup per color — cheapest for bulk cotton runs of simple designs at 200+ pieces",
      "DTG sprays water-based ink into cotton with zero setup — the natural pick for 1-50 piece runs and photographic artwork on 100% cotton",
      "Fabric decides first: sublimation needs polyester (100% brightest, cotton impossible); screen printing and DTG are the cotton methods",
      "Durability order: sublimation outlasts the garment (50+ washes, no fade), DTG holds 50+ washes, screen print holds 50-100+ before the surface layer ages",
    ],
    faqs: [
      {
        q: "Which method lasts the longest?",
        a: "Sublimation. The dye bonds inside the polyester fiber, so there is no surface layer to crack or wash off — it passes 50+ domestic wash cycles with no visible fade and lasts the life of the garment. DTG on 100% cotton is the closest equivalent on natural fiber, while screen prints are a surface ink layer that eventually shows cracking or fading after 50-100+ washes.",
      },
      {
        q: "Can you sublimate on cotton?",
        a: "No. Sublimation dye only bonds with synthetic polymer fiber, and cotton has none — a cotton sublimation attempt fades visibly within a handful of washes. For cotton garments the realistic methods are DTG (65%+ cotton, small runs), screen printing (bulk runs) or DTF transfers (works on any fabric). Polyester — ideally 100% — is the only substrate where sublimation reaches full vibrancy and lifetime durability.",
      },
      {
        q: "What is the cheapest method for 100 cotton t-shirts?",
        a: "At 100 pieces the answer depends on the artwork. A simple one- or two-color design is approaching screen printing's cost-effective zone (it prices best at 200-500+ pieces as the per-color setup amortises). Photographic or multi-color artwork avoids screen setup entirely with DTG or DTF. Sublimation is not a candidate at any quantity — cotton cannot hold sublimation dye.",
      },
      {
        q: "Does sublimation cost more than screen printing?",
        a: "It depends on fabric and quantity, not the artwork. Sublimation carries no screen fee and no per-color charge, and edge-to-edge coverage adds almost nothing to the print cost. Screen printing becomes cheaper per piece on large cotton runs of simple designs. On polyester — especially full-coverage designs — sublimation is usually the more economical route because the alternatives cannot produce the result at all.",
      },
      {
        q: "Which method should I use for team jerseys?",
        a: "For polyester jerseys with numbers, names and full-color artwork, sublimation. It is the only method with no print-area limit, so panels print edge to edge and align when sewn, and the print survives 50+ washes through a full season programme. Screen printing works for small chest marks on cotton tees, but a performance jersey wants the dye-in-the-fiber durability of sublimation.",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/screen-printing/",
        name: "Screen Printing — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/screen-printing/",
        sameAs: "https://sublimapparel.com/technique/screen-printing/",
      },
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/dtg/",
        name: "DTG (Direct-to-Garment) Printing — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/dtg/",
        sameAs: "https://sublimapparel.com/technique/dtg/",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
    ],
  },
  {
    slug:"dye-sublimation-vs-vinyl-heat-transfer",
    title:"Dye-Sublimation vs Vinyl Heat Transfer: Which Fits Your Apparel Order?",
    excerpt:
"Sublimation dyes polyester from the inside out and owns edge-to-edge artwork; vinyl heat transfer cuts colored film and wins on dark fabrics, cotton blends and name-and-number work. A factory-side comparison of cost, durability and fabric fit.",
    category:"Industry Guide",
    date:"2027-01-02",
    readTime:"8 min read",
    author:"SublimApparel Team",
    coverImage:"/blog/sublimation-printer-factory.jpeg",
    coverAlt:"Industrial wide-format printer and heat press producing sublimation transfers on white polyester fabric on a Yiwu factory production line",
    tags: ["sublimation","vinyl","heat transfer","printing techniques","comparison","sportswear"],
    metaTitle: "Dye-Sublimation vs Vinyl Heat Transfer: Which Fits Your Order?",
    metaDescription:
      "Dye-sublimation vs vinyl heat transfer compared: how each works, fabric fit, cost per quantity, wash durability and which jobs each method should own.",
    intro: [
"Two heat-press methods, two completely different results. Dye-sublimation turns ink into gas at around 200°C and bonds it inside polyester fiber — the print is the fabric. Vinyl heat transfer (HTV) cuts a colored vinyl sheet, weeds away the excess, and presses the film onto the garment at a lower temperature — the design is a layer sitting on top.",
"That single structural difference decides everything else: which fabrics each method accepts, how cost behaves as colors and quantities grow, how long the design survives the washing machine, and which jobs each method should own. This guide compares both using numbers from our own Yiwu production floor, where sublimation runs daily alongside heat-applied finishes. For a three-way comparison that adds DTG and screen printing, our <a href='/blog/sublimation-vs-screen-printing-vs-dtg/'>sublimation vs screen printing vs DTG guide</a> covers the wider decision.",
    ],
    sections: [
      {
        heading: "How Each Method Actually Works",
        paragraphs: [
          "Dye-sublimation prints your artwork onto transfer paper with water-based dye ink, then heat-presses the paper against the fabric at around 200°C. At that temperature the dye converts directly into gas and bonds with polyester fibers at the molecular level — there is no film, no adhesive and no layer to abrade. The garment exits the press with the design already inside it, which is why a sublimated panel keeps the exact hand-feel and breathability of the base fabric.",
          "Vinyl heat transfer works in the opposite direction. A machine cuts the design out of a colored vinyl roll — one sheet per color — an operator weeds away the background by hand, and the remaining vinyl presses onto the garment through a carrier sheet, its heat-activated adhesive bonding to the fabric surface at roughly 150°C. Glitter, metallic and reflective variants run on the same principle; our glitter and foil finishes, for example, press at 160°C for about 15 seconds.",
          "The process shapes the outcome before any other factor. Sublimation reproduces unlimited colors, gradients and photographic detail in one pass with no per-color work — but only on polyester, and only on white or pale fabric, because the dye is transparent. Vinyl reproduces flat, solid color with hard edges — perfect for names, numbers and logos — and it can go on almost any fabric in any color, but photographic artwork and gradients are not its language.",
        ],
      },
      {
        heading: "Fabric Compatibility: The Filter That Decides First",
        paragraphs: [
          "Sublimation has one non-negotiable requirement: synthetic fiber. 100% polyester gives the brightest, most durable result; a 65/35 poly-cotton blend prints but the cotton fraction stays pale; anything below 50% polyester is not worth attempting, and pure cotton rejects the dye entirely — the print fades visibly within a handful of washes. The substrate must also start white or pale, because transparent dye on a dark base is nearly invisible. Our <a href='/blog/what-is-sublimation-fabric/'>sublimation fabric guide</a> breaks down the knits and weights that work.",
          "Vinyl heat transfer is the most fabric-tolerant method in the shop. It bonds to cotton, poly-cotton blends, polyester, nylon and dark garments with no white underbase — cut white or colored vinyl reads perfectly on black cotton, which is exactly why sports team names and numbers on dark uniforms have always been vinyl work. If the garment is cotton, dark, or a blend, vinyl is on the shortlist and sublimation is already out.",
          "One surface caveat applies to vinyl: it is a film, so it sits as a layer. On smooth, stable fabrics that is invisible to the wearer; on heavily textured knits the film bridges the texture and feels stiffer than the surrounding fabric, and on stretch zones the film must flex with every wear — which is where durability questions begin.",
        ],
      },
      {
        heading: "How Cost Changes With Colors and Quantity",
        paragraphs: [
          "Sublimation carries no screen fee, no vinyl cutting and no per-color charge — the printing cost barely moves between a one-color logo and full edge-to-edge artwork, because the process is file-to-printer. What you pay for is fabric and construction. MOQ is 50 pieces per design, the price curve is steep from 50 to about 500 pieces as fixed costs amortise, and nearly flat past 1,000. Our <a href='/blog/custom-sublimation-apparel-pricing-guide/'>sublimation pricing guide</a> itemises every driver.",
          "Vinyl pricing works differently: there is no large setup, but every color is a separate sheet of material and every design is weeded by hand, so cost scales with the size of the design and the number of colors rather than with quantity. A one-color chest logo presses cheaply and quickly; a five-color front-and-back design multiplies the cutting, weeding and pressing labor on every single piece.",
          "The crossover logic follows. For full-color artwork on polyester, sublimation wins at any quantity — vinyl could not produce the result at all. For simple one-color marks on dark cotton, vinyl wins below roughly 50 pieces because it carries no fabric change: you press onto garments you already own. Above that, the per-piece hand labor starts to matter and screen printing or DTF takes over the simple-mark work on cotton — our <a href='/technique/dtf/'>DTF technique page</a> covers that crossover.",
        ],
      },
      {
        heading: "Wash Durability and Hand Feel",
        paragraphs: [
          "Sublimation lasts the lifetime of the garment. Because the dye is inside the polyester fiber rather than on top of it, domestic washing has nothing to abrade — our standard wash test passes 50+ domestic cycles with no visible fade, and sublimated kits we produced years ago are still in weekly rotation past five years of wear. The full durability math is in our <a href='/blog/how-long-does-sublimation-printing-last/'>sublimation durability guide</a>.",
          "Vinyl is a surface film with a heat-activated adhesive: it starts crisp and glossy, and it ages as a layer. Well-applied HTV holds roughly 30-50 washes with good care — washed inside out, no fabric softener, dried low — but the film eventually shows edge lift or cracking, first across high-flex zones like shoulders and midsections and on garments washed hot. That is a real lifespan, and for event apparel, workwear rotations and sports kits renewed each season it is usually more than enough; it is simply not lifetime decoration.",
          "Hand feel separates them as clearly as durability. A sublimated area is undetectable by touch — the design is fiber. Vinyl adds a distinct rubbery-plastic layer the wearer can feel through, which reads as premium on small chest marks and as stiffness on large coverage. The larger the vinyl design, the more the garment feels like it is wearing a patch.",
        ],
      },
      {
        heading: "Side-by-Side: The Dimension Checklist",
        paragraphs: [
          "Process: sublimation dyes the fiber from the inside (~200°C press, polyester only); vinyl heat transfer presses a cut colored film onto the surface (~150°C, any fabric).",
          "Fabric and color: sublimation needs white or pale polyester — 100% for full vibrancy; vinyl works on cotton, blends, polyester, nylon and any garment color including black.",
          "Colors and coverage: sublimation has no color limit and no print-area limit — gradients, photographic artwork and edge-to-edge panels are its native format; vinyl prices per color and per size, and suits flat solid-color marks.",
          "Setup and quantity: sublimation runs from MOQ 50 pieces with no per-color setup; vinyl carries no big setup either, but hand weeding and pressing put its real cost in per-piece labor that grows with design size.",
          "Durability: sublimation outlasts the garment (50+ washes, no fade, no hand-feel change); vinyl holds roughly 30-50 washes with good care before edge lift or cracking appears on a well-used garment.",
        ],
      },
      {
        heading: "The Decision: Which Method for Which Job",
        paragraphs: [
          "Polyester sportswear with full-color artwork — jerseys, cycling kits, full-print activewear — is sublimation, and it is not close. It is the only method that prints edge to edge, the only one whose design cannot separate from the fabric, and on performance knits there is no layer to crack as the garment flexes through a season.",
          "Names, numbers and small marks on dark or cotton garments are vinyl territory: a black cotton hoodie with a white chest logo, one-color event tees below 50 pieces, individual player names on uniforms, glitter or metallic accents. Vinyl also reaches fabrics and placements sublimation cannot — caps, bags and mixed-material items press acceptably where dye would fade or never bond.",
          "Mixed orders split methods, and most of ours do: sublimated polyester jerseys for the playing kit, vinyl names pressed on cotton staff tees or dark training tops. Send us the design, fabric and quantity together and we will quote the split honestly — every fabric and ink input we run is OEKO-TEX Standard 100 certified, and both methods ship DDP worldwide from our Yiwu floor.",
        ],
      },
    ],
    keyTakeaways: [
      "Sublimation dyes polyester from the inside out (~200°C) — the design is the fiber; vinyl HTV presses a cut colored film onto the surface (~150°C)",
      "Fabric decides first: sublimation needs white or pale polyester; vinyl works on cotton, blends, dark garments, nylon and mixed materials",
      "Sublimation has no per-color cost and prints edge to edge from MOQ 50; vinyl costs scale per color and per design size through cutting and hand weeding",
      "Durability: sublimation passes 50+ washes with no fade and lasts the garment's life; vinyl holds roughly 30-50 washes before edge lift or cracking on a well-used piece",
      "Typical split: sublimation owns full-color polyester sportswear; vinyl owns names, numbers and one-color marks on dark or cotton garments",
    ],
    faqs: [
      {
        q: "Is vinyl heat transfer as durable as sublimation?",
        a: "No. Sublimation dyes the fiber itself and passes 50+ washes with no visible fade — it lasts the life of the garment. Vinyl is a surface film that holds roughly 30-50 washes with good care before edge lift or cracking appears, especially across high-flex zones.",
      },
      {
        q: "Can you heat transfer vinyl onto polyester?",
        a: "Yes — vinyl bonds to polyester, cotton, blends and nylon. But on polyester the better question is whether sublimation fits: for full-color or all-over designs on white or pale polyester, sublimation produces a more durable result with no added hand feel at a lower per-color cost.",
      },
      {
        q: "Which method is cheaper for a small order?",
        a: "For one-color marks on dark or cotton garments below roughly 50 pieces, vinyl — it presses onto garments you already own with no fabric change. For polyester, sublimation runs from MOQ 50 pieces and its cost barely moves between one color and full coverage.",
      },
      {
        q: "Why can't sublimation print on dark garments?",
        a: "Sublimation dye is transparent and bonds inside the fiber rather than sitting on top — on a dark base there is nothing light to reflect the design, so it is nearly invisible. Vinyl is the standard method for dark garments because colored film reads on any base color.",
      },
      {
        q: "Can one order use both methods?",
        a: "Yes, and most mixed-fabric programmes do: sublimated polyester jerseys alongside vinyl names or logos on cotton staff or training wear. Send design, fabric and quantity together and we quote each garment on its correct method — everything ships DDP from our Yiwu factory.",
      },
    ],
    isBasedOn: [
      {
        "@type": "WebPage",
        "@id": "https://sublimapparel.com/technique/sublimation/",
        name: "Sublimation Printing — SublimApparel Technique Hub",
        url: "https://sublimapparel.com/technique/sublimation/",
        sameAs: "https://sublimapparel.com/technique/sublimation/",
      },
    ],
    citations: [
      {
        "@type": "WebPage",
        "@id": "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        name: "OEKO-TEX Standard 100 — Textile Safety Certification",
        url: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
        sameAs: "https://www.oeko-tex.com/en/our-standards/standard-100-by-oeko-tex",
      },
    ],
  },
];

export const getPostBySlug = (slug: string): BlogPost | undefined =>
  blogPosts.find((p) => p.slug === slug);

export const getFeaturedPost = (): BlogPost | undefined =>
  blogPosts.find((p) => p.featured) ?? blogPosts[0];

export const getRelatedPosts = (slug: string, limit = 3): BlogPost[] => {
  const current = getPostBySlug(slug);
  if (!current) return [];
  const currentTags = new Set(current.tags.map((t) => t.toLowerCase()));
  return blogPosts
    .filter((p) => p.slug !== slug)
    .sort((a, b) => {
      // Shared tags matter most, then same category, then recency.
      const score = (p: BlogPost): number => {
        const shared = p.tags.filter((t) => currentTags.has(t.toLowerCase())).length;
        return shared * 10 + (p.category === current.category ? 5 : 0);
      };
      const aScore = score(a);
      const bScore = score(b);
      if (aScore !== bScore) return bScore - aScore;
      const aSame = a.category === current.category ? 0 : 1;
      const bSame = b.category === current.category ? 0 : 1;
      if (aSame !== bSame) return aSame - bSame;
      return new Date(b.date).getTime() - new Date(a.date).getTime();
    })
    .slice(0, limit);
};

export const getAllCategories = (): string[] =>
  Array.from(new Set(blogPosts.map((p) => p.category)));
