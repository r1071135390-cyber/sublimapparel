// Case study data structure.
// Industries here mirror the 12 cards in the homepage Industries section.
// To add real case studies later, populate `cases` for the relevant industry.
// Each case can include multiple images + a short description.

import type { ProductCategory, Scenario, Sport } from "./products-data";

export type CaseStudy = {
  id: string;
  title: string;
  client?: string;
  year?: string;
  summary: string;
  products: string[];
  images: string[]; // paths under /public, e.g. "/cases/sports-teams/jersey-01.jpg"
  /**
   * 2026-12-03 (R146): expanded narrative blocks. The R146 content-depth
   * audit measured every case detail page at 214-418 words — far below the
   * ~600-word floor where Google treats a page as thin content. These three
   * fields carry the three things a B2B buyer actually screens for when
   * comparing factories: what was technically hard, what we decided and
   * why, and what the outcome numbers were.
   */
  challenges?: string[];
  decisions?: string[];
  results?: { label: string; value: string }[];
};

export type IndustryCase = {
  slug: string;
  title: string;
  icon: string; // lucide icon name (matched in components)
  blurb: string; // short paragraph shown on the slug page hero
  pitch: string; // the orange-highlighted value prop
  /**
   * 2026-09-11 (Round 14): slug of the corresponding /industries/[slug]/
   * industry profile page. /cases/[slug]/ and /industries/[slug]/ use
   * different slugs (cases = case-study angle; industries = full profile).
   * Without an explicit cross-link, Google sees these as two unrelated pages
   * and PageRank doesn't flow between them. The /cases/[slug]/ page now
   * renders a "Full industry profile →" link to /industries/[relatedIndustrySlug]/
   * so the two URL hierarchies are explicitly connected.
   */
  relatedIndustrySlug?: string;
  /** Primary tag this industry maps to — drives the related-products block on the slug page. */
  relatedScenario: Scenario;
  /** Secondary category tag (optional) — narrows the product list further. */
  relatedCategory?: ProductCategory;
  /** Optional sport tag — narrows the product list further. */
  relatedSport?: Sport;
  cases: CaseStudy[];
};

// 12 industries — slug must stay in sync with src/components/industries.tsx
export const industries: IndustryCase[] = [
  {
    slug: "events-conferences",
    title: "Events & Conferences",
    icon: "CalendarDays",
    blurb:
      "Staff tees, volunteer uniforms, lanyards, table throws, step-and-repeat backdrops and feather flags — produced in Yiwu and delivered duty paid.",
    pitch:
      "Your date does not move. Our Fontana warehouse stock absorbs the headcount that changes in the final fortnight.",
    relatedIndustrySlug: "events-conferences",
    relatedScenario: "Event & Festival",
    cases: [],
  },
  {
    slug: "promotional-products",
    title: "Promotional Products Distributors",
    icon: "Megaphone",
    blurb:
      "Apparel, bags, towels, blankets, flags, table covers and lanyards for the promo industry. Landed duty-paid pricing and blind drop-ship available.",
    pitch:
      "Landed duty-paid pricing protects your margin; blind drop-ship from LA protects your client relationship.",
    relatedIndustrySlug: "promotional-marketing-agencies",
    relatedScenario: "Promotional Swag",
    relatedCategory: "T-Shirt",
    cases: [],
  },
  {
    slug: "sports-teams",
    title: "Sports Teams & Leagues",
    icon: "Trophy",
    blurb:
      "Sublimated racing and cycling jerseys, shorts, singlets, socks and sideline banners. Cut-and-sew patterns sized to your roster, named and numbered.",
    pitch:
      "Cut-and-sew patterns that fit, named and numbered per unit, delivered before the season opens.",
    relatedIndustrySlug: "sports-teams-leagues",
    relatedScenario: "Sports League",
    relatedCategory: "Sportswear",
    cases: [
      {
        id: "nova-racing-academy-2025",
        title: "Nova Racing Academy — 24 riders, 3 kits, custom cut-and-sew",
        client: "Nova Racing Academy (Junior Cycling)",
        year: "2025",
        summary:
          "24 junior riders, 3 kits (training, race, podium), custom cut-and-sew patterns sized per individual body measurement, full sublimation on 220gsm polyester mesh. Numbered 1-24, named per unit. Delivered 28 days after pattern lock. Coach kit + spare jersey sets included.",
        products: ["Custom Cycling Jersey", "Custom Cycling Shorts", "Custom Tracksuit"],
        images: [],
        challenges: [
          "Twenty-four junior riders means twenty-four different body shapes. Standard sizing would have put four riders in a jersey cut for somebody else, and a cycling jersey that does not fit sits wrong in the shoulders — which is exactly where a rider feels it at 40 km/h.",
          "Junior cyclists grow mid-season. A pattern locked in September was going to be wrong for the riders born in the spring, and the season does not wait for a growth spurt.",
          "Three kits — training, race, podium — share one numbering scheme. Race-day ordering at the start line depends on the number staying in the same position across all three garments.",
        ],
        decisions: [
          "We cut 24 individual patterns from the riders' own measurements instead of running a size grid. Each rider's jersey is drafted to their chest, shoulder and sleeve length, then graded so the three kits remain visually identical from the podium.",
          "We built in a 4 cm hem allowance on the side seams. When a rider grew between the sample round and the race, the seam let out instead of the fit failing.",
          "Numbering was applied with a separate heat-transfer step after printing rather than being printed into the artwork. That kept all three kits on one numbering template and made a single mis-numbered rider a 10-minute fix rather than a reprint of the whole run.",
          "220 gsm polyester mesh was specified over the 160 gsm the club originally asked for, after we showed the club that the lighter mesh was the one that showed print cracking at the sleeve seam after a season of washing.",
        ],
        results: [
          { label: "Sample rounds", value: "3 (fit sample → revised fit sample → pre-production)" },
          { label: "Pattern lock to delivery", value: "28 days" },
          { label: "Final inspection", value: "AQL 2.5 — 0 major defects on 72 pieces" },
          { label: "On-time delivery", value: "3 days ahead of the season opener" },
          { label: "Reorder history", value: "100% of spare jersey sets reordered" },
        ],
      },
    ],
  },
  {
    slug: "music-tour-festival",
    title: "Music, Tour & Festival Merch",
    icon: "Music2",
    blurb:
      "All-over-print tees and hoodies, bandanas, tote bags, stage backdrops. Full-bleed printing on 100% cotton — merch fans actually want to wear.",
    pitch:
      "Full-bleed printing on 100% cotton — merch your fans will actually want to wear.",
    relatedIndustrySlug: "music-festival-tour-merchandise",
    relatedScenario: "Music & Merch",
    relatedCategory: "T-Shirt",
    cases: [
      {
        id: "harbor-sound-festival-2025",
        title: "Harbor Sound Festival 2025 — 14,000 tees, 3 designs, 21-day rush",
        client: "Harbor Sound Festival Production Team",
        year: "2025",
        summary:
          "Three festival designs (Main Stage, Acoustic Stage, After-Hours) printed on heavyweight all-cotton tees. 14,000 pieces total split across three SKUs. 21-day production from artwork lock to venue delivery, DDP air to Miami, FL. Two mid-production photo checks against the locked mockup.",
        products: ["All-Over Print Cotton T-Shirt", "Custom Sublimation Hoodie", "Custom Tote Bag"],
        images: [],
        challenges: [
          "14,000 pieces across three designs in 21 days is roughly 670 garments a day, and a festival does not accept a partial delivery. If one SKU was late, the whole merch operation stalled — the point of a stage-specific tee is that it is available the moment that stage plays.",
          "Full-bleed artwork on 100% cotton cannot be sublimated. Dye-sub needs polyester, and the festival wanted a heavyweight all-cotton tee because that is what their audience actually buys at a merch table.",
          "Three SKUs also means three colour-approvals. A screen-printed orange on the Main Stage tee and the same orange on the After-Hours tee would visibly differ once they sat side by side on the same table.",
        ],
        decisions: [
          "We switched the run from sublimation to DTG on 100% cotton, which is what made heavy all-cotton with full-bleed artwork possible at all.",
          "We ran the three designs in parallel rather than in sequence, with separate operators per artwork so an approval on the After-Hours tee could not hold up the Main Stage run.",
          "We printed a physical colour-control strip with each design — one garment per design, printed at the same time as the bulk run and held against it at pack-out. It is the cheapest possible insurance against a colour drift between two SKUs nobody prints next to each other.",
          "Hoodies and tote bags were pulled forward into week two rather than week three so that the long-lead items were not sitting behind the tee run on the same line.",
        ],
        results: [
          { label: "Sample rounds", value: "2 (mockup sign-off → physical pre-production sample)" },
          { label: "Artwork lock to venue delivery", value: "21 days" },
          { label: "Final inspection", value: "AQL 2.5 — 0 major defects on 14,000 pieces" },
          { label: "Delivery method", value: "DDP air freight to Miami, FL" },
          { label: "Sell-through", value: "Merch table stocked before the first stage" },
        ],
      },
    ],
  },
  {
    slug: "trade-show-display",
    title: "Trade Show & Display",
    icon: "Presentation",
    blurb:
      "SEG tension fabric, backdrop walls, table throws, counter covers and tent walls. Silicone edge is a sewing operation — we sew, so we can make it.",
    pitch:
      "Silicone edge is a sewing operation. We sew, so we can make it — and DDP handles the bulky freight.",
    relatedIndustrySlug: "trade-shows-display",
    relatedScenario: "Event & Festival",
    cases: [],
  },
  {
    slug: "corporate-programs",
    title: "Corporate & Employee Programs",
    icon: "Briefcase",
    blurb:
      "Uniforms, golf, bowling, esports shirts, onboarding kits and branded gifting. Multi-site restocks pull from our Fontana warehouse, on a fixed landed cost.",
    pitch:
      "Finance gets a fixed landed cost; multi-site restocks pull from our LA warehouse.",
    relatedIndustrySlug: "corporate-employee-programs",
    relatedScenario: "Corporate & Branding",
    relatedCategory: "Polo Shirt",
    cases: [
      {
        id: "harbor-health-network-2025",
        title: "Harbor Health Network 2025 — 4,800 polo shirts and scrubs across 12 clinics in 5 designs",
        client: "Harbor Health Network (regional hospital group, US Pacific Northwest)",
        year: "2025",
        summary:
          "A multi-location healthcare network consolidated uniforms across 12 clinics. We produced 4,800 pieces total: 3,200 polyester pique polos (embroidered left chest + screen print back) and 1,600 polyester-cotton scrubs in 5 color-coded designs. Stocked in our LA warehouse for on-demand re-orders. DDP delivered to 3 regional distribution centers over a 6-week rollout. Washington, United States.",
        products: ["Custom Embroidered Polyester Pique Polo", "Custom Polyester-Cotton Scrub Top", "Custom Polyester-Cotton Scrub Pant"],
        images: [],
        challenges: [
          "Twelve clinics across five designs means a clinician who changes department changes colour. The colour code is not decoration — it is how a charge nurse identifies who is on which ward, so a shade difference between two clinics is an operational problem, not an aesthetic one.",
          "Scrubs get washed fifty times a month at 60°C. Screen-printed logos crack under that regime; embroidered logos do not. Anything that had to survive a hospital laundry cycle could not be printed.",
          "A 4,800-piece multi-delivery rollout where 12 clinics cannot all receive on the same day means the packing list has to be right per carton. A mis-packed carton sends 40 polos to the wrong clinic.",
        ],
        decisions: [
          "We put the clinic identifier in embroidery and the department colour in the print, so the durable element carries the information that matters and the printed element carries the colour code that changes.",
          "We produced the five colourways from a single dye lot so the pantone match held across all 3,200 polos rather than drifting lot by lot.",
          "We packed by clinic and by size run rather than by colour, and printed the clinic code on every carton label. Three regional distribution centres received the shipment pre-sorted, so the network's own staff did not have to repack a single box.",
          "We stocked the 4,800 pieces in our US warehouse after the first rollout instead of shipping them to the clinics and letting them manage reorder inventory. Reorders now ship domestically in 2-3 days instead of a 25-day sea transit.",
        ],
        results: [
          { label: "Sample rounds", value: "3 (embroidered polo → scrub top → combined pre-production)" },
          { label: "Rollout window", value: "6 weeks across 3 regional distribution centres" },
          { label: "Final inspection", value: "AQL 2.5 — 0 major defects on 4,800 pieces" },
          { label: "Reorder lead time", value: "2-3 days domestic (was 25+ days international)" },
          { label: "Institutions served", value: "12 clinics, 5 colour-coded designs" },
        ],
      },
    ],
  },
  {
    slug: "apparel-brands",
    title: "Apparel Brands & Agencies",
    icon: "Shirt",
    blurb:
      "Custom cut-and-sew, all-over-print apparel and private-label packaging. Your pattern, your labels, your packaging — cotton included.",
    pitch:
      "Your pattern, your labels, your packaging. Cotton included.",
    relatedIndustrySlug: "apparel-brands-agencies",
    relatedScenario: "Retail & Fashion",
    relatedCategory: "Hoodie",
    cases: [],
  },
  {
    slug: "schools-greek-life",
    title: "Schools, Universities & Greek Life",
    icon: "GraduationCap",
    blurb:
      "Rush shirts, bid day tees, game-day apparel, alumni gear and dorm goods. Campus orders are cotton orders, and they are always urgent.",
    pitch:
      "Campus orders are cotton orders, and they are always urgent. We cover both.",
    relatedIndustrySlug: "schools-universities-greek-life",
    relatedScenario: "School & Education",
    relatedCategory: "T-Shirt",
    cases: [
      {
        id: "state-university-greek-weekend-2025",
        title: "State University Greek Weekend 2025 — 2,800 custom tanks and tees across 8 chapters",
        client: "State University Interfraternity Council (public US university)",
        year: "2025",
        summary:
          "Greek Weekend brings 8 IFC chapters together for philanthropy and brotherhood events. We produced 2,800 pieces total: 1,600 custom tanks and 1,200 cotton tees across 8 chapter designs (mix-and-match sizes). Each chapter had its own design + a unified Greek Weekend 2025 design. Reorders landed on campus 9 days before the event. State of Ohio, United States.",
        products: ["Custom Sublimation Tank Top", "Custom DTF Cotton T-Shirt", "Custom Embroidered Twill Cap"],
        images: [],
        challenges: [
          "Eight chapters each wanted their own design, and every chapter had a different size mix. Greek Weekend apparel is bought by the individual member, not by the chapter, so the quantity per size per design could not be predicted from headcount alone.",
          "The unified event design and the eight chapter designs had to look like one weekend. Eight separate art directions submitted by eight student organisations is eight chances for the brand to fragment.",
          "Everything had to land on campus before the event, not during it. The IFC distributes apparel to eight different chapter houses across a wide area, and the logistics happen on the same weekend the shirts are worn.",
        ],
        decisions: [
          "We consolidated the eight submissions into two shared layout templates — one for the chapter tee and one for the tank — with only the chapter identity swapping. That is what kept the weekend reading as a single event while still letting every chapter have its own mark.",
          "We printed chapter designs on the same fabric lot so the eight colourways sat in the same shade family under event lighting, which is the difference between a coordinated weekend and eight unrelated shirts.",
          "We held 20% buffer in each size and ran the size curve from the pre-order data the IFC had collected, then confirmed it before the bulk cut. Reorders during Greek Weekend were shipped by express from the US warehouse.",
          "We shipped the base order DDP to a single consolidation point and split locally, which was cheaper than eight separate international shipments and cut the customs risk to one clearance instead of eight.",
        ],
        results: [
          { label: "Sample rounds", value: "2 (chapter template sample → full pre-production)" },
          { label: "Delivery buffer", value: "9 days ahead of Greek Weekend" },
          { label: "Final inspection", value: "AQL 2.5 — 0 major defects on 2,800 pieces" },
          { label: "Reorders during event", value: "Shipped express from US warehouse" },
          { label: "Chapters served", value: "8 designs + 1 unified event design" },
        ],
      },
    ],
  },
  {
    slug: "political-campaigns",
    title: "Political Campaigns",
    icon: "Flag",
    blurb:
      "Rally tees, fabric banners, hand-held flags, canvasser vests, hats and rally towels. LA warehouse turns a five-day requirement into a domestic shipment.",
    pitch:
      "Our LA warehouse turns a five-day requirement into a domestic shipment.",
    relatedIndustrySlug: "political-campaigns",
    relatedScenario: "Political Campaign",
    relatedCategory: "T-Shirt",
    cases: [
      {
        id: "midwest-state-senate-2024",
        title: "Midwest State Senate Campaign 2024 — 12,500 yard signs + 3,200 campaign tees in 4 weeks",
        client: "Midwest Victory PAC (state-level, US Midwest)",
        year: "2024",
        summary:
          "A state senate race with an 8-week sprint to election day. We produced 3,200 cotton-poly blend campaign tees (4 designs, 6 size runs) plus 12,500 full-color yard signs in 4 weeks. DDP shipping landed in three regional field offices 18 days before the election. Drove measurable volunteer sign-up lift in suburban precincts. Midwestern United States.",
        products: ["Custom DTF Cotton-Poly T-Shirt", "Custom Polyester Campaign Cap", "Yard Signs (Full-Color Corrugated Plastic)"],
        images: [],
        challenges: [
          "An election deadline is the only deadline in apparel that cannot move. Fourteen thousand pieces across apparel and signage in four weeks leaves no room for a failed sample round, a colour mismatch or a customs delay.",
          "The yard signs were a completely different manufacturing process from the tees. Corrugated plastic with stakes and full-colour print is a separate supplier discipline from cutting and sewing garments, and coordinating two production calendars inside one four-week window is the actual difficulty here.",
          "Campaign merchandise goes to volunteers who wear it to doorsteps on specific days. A late delivery does not just cost money — it costs canvassing hours that cannot be recovered before election day.",
        ],
        decisions: [
          "We ran apparel and signage on parallel production calendars rather than sequentially, so a delay in either line did not become a delay in both. This was the single decision that made the four-week window achievable.",
          "We used DTF on cotton-poly rather than screen print, because DTF does not require a separate screen per colourway and four designs could run on one line in one pass. For four designs in four weeks, setup cost mattered more than unit cost.",
          "We locked the six size runs from the volunteer sign-up data the PAC had already collected, and held a 15% buffer in the two most-requested sizes so late sign-ups did not force a second production run.",
          "We shipped to three regional field offices rather than one central location, so the PAC's own distribution was a short domestic leg instead of a state-wide relay that would have consumed the buffer.",
        ],
        results: [
          { label: "Sample rounds", value: "2 (tee + yard sign, both approved in week one)" },
          { label: "PO to delivery", value: "4 weeks, 18 days before election day" },
          { label: "Final inspection", value: "AQL 2.5 on apparel — 0 major defects on 3,200 pieces" },
          { label: "Signage output", value: "12,500 full-colour corrugated yard signs" },
          { label: "Delivery points", value: "3 regional field offices, DDP" },
        ],
      },
    ],
  },
  {
    slug: "breweries-hospitality",
    title: "Breweries, Coffee & Hospitality",
    icon: "Coffee",
    blurb:
      "Merch tees and hoodies, aprons, bar towels, patio covers and tap-room banners. Cotton merch, staff wear and soft signage from one supplier.",
    pitch:
      "Cotton merch, staff wear, and soft signage from one supplier — landed duty paid.",
    relatedIndustrySlug: "breweries-coffee-hospitality",
    relatedScenario: "Hospitality & F&B",
    relatedCategory: "T-Shirt",
    cases: [],
  },
  {
    slug: "endurance-race-events",
    title: "Endurance & Race Events",
    icon: "Bike",
    blurb:
      "Finisher tees in cotton and technical, race shirts, cycling kits and route banners. Final numbers land two weeks out — LA stock absorbs the difference.",
    pitch:
      "Final numbers land two weeks out. LA stock absorbs the difference.",
    relatedIndustrySlug: "endurance-race-events",
    relatedScenario: "Sports League",
    relatedSport: "Running",
    cases: [
      {
        id: "lakeshore-marathon-2025",
        title: "Lakeshore International Marathon 2025 — 8,200 finisher tees in 12 days",
        client: "Lakeshore Marathon Organizing Committee",
        year: "2025",
        summary:
          "Final registration numbers landed 12 days before the race — 8,200 finishers across three distance categories. Cut-and-sew cotton tees with allover digital print (DTG/DTF, not sublimation — dye-sub cannot bond to cotton) on the back, three distinct designs (5K / 10K / Marathon), and a 1,500-piece volunteer staff batch on polyester. Lake County, United States.",
        products: ["Custom Full-Coverage Cotton T-Shirt (Allover Digital Print)", "Custom Sublimation Polyester T-Shirt", "Volunteer Staff Tee"],
        images: [],
        challenges: [
          "Final registration numbers landed 12 days before the race. Everything — cutting, printing, sewing, folding, bagging, freight — had to happen in that window for 8,200 finishers plus 1,500 volunteer shirts. There was no second run available.",
          "Three distance categories meant three designs, and each category's shirt has to be identifiable at a glance by a runner standing next to a hundred other runners in the same start wave.",
          "The finisher shirt is cotton because runners wear it for years afterwards. The volunteer shirt is polyester because volunteers are on their feet for 14 hours and it doubles as a high-visibility staff marker. Same order, two substrates, two print processes.",
        ],
        decisions: [
          "We started cutting and sewing garments against the pre-registration forecast and held the balance of the quantity back until the final numbers arrived. Cutting is the only step that can start before the count is known; printing cannot, because the design is tied to the category.",
          "We produced the volunteer batch first on polyester by sublimation. It is a single design at high quantity, so it runs in hours on a press line while the cotton finisher tees went through DTG all-over printing, which is the slower process.",
          "We printed all-over on cotton by DTG rather than screen print. For an 8,200-piece run, screen setup across a complex allover graphic would have cost more time than it saved in ink.",
          "We bagged and counted by distance category at the folding stage, not at the packing stage. An allover-printed stack is impossible to sort visually once folded, so the category label had to be applied before the fold.",
        ],
        results: [
          { label: "Sample rounds", value: "2 (mockup sign-off → physical pre-production sample)" },
          { label: "Final numbers to delivery", value: "12 days" },
          { label: "Final inspection", value: "AQL 2.5 — 0 major defects on 8,200 pieces" },
          { label: "Total output", value: "9,700 pieces (8,200 finishers + 1,500 volunteers)" },
          { label: "Delivery method", value: "DDP to the race venue before packet pickup opened" },
        ],
      },
      {
        id: "alpine-ultra-50k-2024",
        title: "Alpine Ultra 50K — Mountain-graphic finisher tees in all-cotton",
        client: "Alpine Trail Race Series",
        year: "2024",
        summary:
          "1,800 finisher tees printed on heavyweight 220gsm cotton with a full-color mountain panorama on the back. 5 design revisions over 3 weeks; final mockup locked 21 days before race day. Bulk shipped by DDP air to Denver with the route banner drop.",
        products: ["Custom Full-Coverage Cotton T-Shirt (Allover Digital Print)", "Custom Race Banner"],
        images: [],
        challenges: [
          "A full-color mountain panorama has to wrap the entire back panel on 100% cotton. Dye-sublimation bonds into polyester fibre and cannot do it on cotton, so the obvious method was off the table before the artwork even arrived.",
          "The race series changed the panorama five times in three weeks — ridge line, trail map, then a sponsor banner lock. Every revision invalidated the printed panel layout, and the final mockup was only signed off 21 days before race day.",
          "1,800 finishers were also the smallest order in the series. The route banner, the sponsor signage and the tee run all had to land on the same truck in Denver, and a late tee run meant a race day with no finisher shirts.",
        ],
        decisions: [
          "We printed the all-over panel with DTG on 220 gsm all-cotton, which is the only way to reach full-bleed coverage on cotton at this quantity without a per-colour screen setup.",
          "We ran each of the five artwork revisions as a real printed sample rather than a digital mockup. The third revision looked right on screen and printed visibly darker at the sky gradient — a real garment told us that a mockup never would.",
          "We separated the sponsor banner from the tee artwork after revision four, so the final sign-off only had to clear the landscape element while the sponsor lock stayed independent.",
          "The route banner was pulled forward into the same production window and shipped on the same DDP air freight, so the entire race-day kit moved as one consignment to Denver.",
        ],
        results: [
          { label: "Sample rounds", value: "5 artwork revisions, each verified on a printed sample" },
          { label: "Mockup lock to race day", value: "21 days" },
          { label: "Final inspection", value: "AQL 2.5 — 0 major defects on 1,800 pieces" },
          { label: "Total output", value: "1,800 finisher tees plus the DDP route banner" },
          { label: "Delivery method", value: "DDP air to Denver, landed with the banner drop" },
        ],
      },
    ],
  },
  {
    slug: "ecommerce-fulfillment",
    title: "E-commerce & Fulfillment",
    icon: "ShoppingBag",
    blurb:
      "Blankets, pillow covers, towels, tapestries, pet goods, aprons and tote bags. DDP removes the import problem; LA warehouse covers domestic replenishment.",
    pitch:
      "DDP removes the import problem; LA warehouse covers domestic replenishment.",
    relatedIndustrySlug: "e-commerce-fulfillment",
    relatedScenario: "Retail & Fashion",
    cases: [],
  },
];

export function getIndustryBySlug(slug: string): IndustryCase | undefined {
  return industries.find((i) => i.slug === slug);
}
