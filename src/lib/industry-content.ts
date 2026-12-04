// Industry overview content for the /cases/[slug]/ pages.
//
// 2026-12-04: a content audit measured every /cases/[slug]/ industry hub at
// 232-443 visible words, far below the ~700-word floor where Google treats
// a page as thin content. Six of the twelve slugs have zero case studies and
// render an empty state, which made them the thinnest of the set.
//
// This file carries the editorial floor that the case studies alone cannot:
// four buyer-facing sub-topic blocks, five real project types a buyer in
// that vertical would actually order, and five pre-purchase questions that
// differ per vertical.
//
// Ground truth for every claim below lives in src/lib/cases.ts (industries,
// blurbs, pitches, case narratives) plus the site-wide commitments already
// published on /cases/, /shipping/ddp/ and /about/:
//   MOQ 50 pieces per design | samples 5-7 days | bulk 15-25 business days
//   DDP to 100+ countries | AQL 2.5 inspection | US stock in Fontana CA
//   reorders from US stock ship in 2-5 days domestic
//   samples $25-$60 per piece | rush bulk 7-10 days at a 20% surcharge
//   6,000+ design archive
// Every figure below comes either from that published set or from a case
// narrative already recorded in src/lib/cases.ts. No client, testimonial or
// certification is invented here.

export type IndustryContent = {
  overview: { heading: string; body: string }[];
  typicalProjects: { name: string; detail: string }[];
  faq: { q: string; a: string }[];
};

export const industryContent: Record<string, IndustryContent> = {
  "events-conferences": {
    overview: [
      {
        heading: "What a conference programme usually includes",
        body: "A conference package is rarely one garment. Most programmes need crew tees for registration staff, polos for speakers and session chairs, lanyards for delegates, tote bags for sponsor handouts, and cover-ups for staff working outdoors in the loading bay. The mix is what decides your cost, not the headline item. Lanyards and totes scale cheaply to thousands, while polos and jackets carry embroidery or screen print setup that only pays off above a few hundred pieces. We build the quote per product line so you can see where the money actually sits before you commit the whole package.",
      },
      {
        heading: "Budgeting for headcount you cannot predict",
        body: "Registrations close late, speakers swap, and sponsors add crew at the last minute. The standard answer is to order above your confirmed count and let the surplus sit in inventory, but that only works if you have somewhere to put it and someone to ship it. We hold buffer stock in our Fontana, California warehouse, so the practical route is to order the confirmed number plus a margin, then release the extra pieces domestically once final headcount lands. Domestic reorders from that stock ship in 2 to 5 days, which is faster than any international lane and carries no duty to absorb.",
      },
      {
        heading: "Artwork and colour approvals across sub-brands",
        body: "Every sponsor logo, session track and sponsor tier arrives as a separate file, usually in a different colour space from the last one. Left alone, that produces a programme where the teal on the keynote tees does not match the teal on the badge lanyards, and a sponsor rejects the whole run over a shade. We ask for one consolidated artwork package early, then print a physical colour-control strip per design so you can hold two designs side by side before bulk production. Most programmes need two or three approval rounds, and each one runs five to seven days.",
      },
      {
        heading: "Shipping and delivery windows that cannot move",
        body: "The venue sets the delivery date and you cannot argue with it, which makes freight planning the part most often missed. We ship DDP to more than 100 countries, so duties and clearance are handled before the goods reach the loading dock rather than by your team on arrival. Tell us the actual delivery address, whether there is a receiving window, and who signs for it. Show floor freight is often the shortest leg of the journey, so we plan backwards from the load-in slot instead of the production date.",
      },
    ],
    typicalProjects: [
      {
        name: "Conference staff tees",
        detail: "Heavyweight cotton crew necks printed with the event mark by DTF, one colour and one position per design. Typical run 200 to 800 pieces across sizes S to 3XL. Lead time 15 to 25 business days after the pre-production sample is approved.",
      },
      {
        name: "Volunteer uniform polos",
        detail: "Polyester pique polos with the event wordmark screen printed on the chest and the volunteer title embroidered on the sleeve. Typical run 100 to 400 pieces. Lead time 15 to 25 business days, with embroidery produced in the same production window.",
      },
      {
        name: "Delegate badge lanyards",
        detail: "Polyester lanyards printed by sublimation with the delegate name and repeat sponsor logos, supplied with a safety breakaway and metal hook. Typical run 500 to 5000 pieces. Lead time 15 to 25 business days, with the badge holder running alongside.",
      },
      {
        name: "Sponsor booth backdrops",
        detail: "Tension fabric backdrop walls with a silicone edge and aluminium frame, sized to the booth footprint you send us. Typical run 50 to 100 panels. Lead time 15 to 25 business days including the frame and hardware.",
      },
      {
        name: "Feather flag banners",
        detail: "Single-sided feather flags on a pole and base, printed by dye-sublimation on polyester so the reverse reads mirrored. Typical run 50 to 200 flags. Lead time 15 to 25 business days, with poles and bases packed alongside the fabric.",
      },
    ],
    faq: [
      {
        q: "How do you handle extra staff shirts before the doors open?",
        a: "Order to your confirmed headcount plus a margin and we hold the surplus in our Fontana, California warehouse. When final numbers land, we ship the extra pieces domestically in 2 to 5 days, which avoids a second international production run and a second duty payment. Standard bulk production is 15 to 25 business days, so the buffer needs to be approved up front.",
      },
      {
        q: "What is the minimum order across several garment types?",
        a: "MOQ is 50 pieces per design, so each print or garment type counts on its own rather than as one combined order. A package of tees, lanyards and totes therefore has three separate minimums rather than one shared pool. If a line needs less than 50 pieces, drop it or raise the count on the lines that matter most to you.",
      },
      {
        q: "Can you deliver to a convention centre on a specific morning?",
        a: "Yes. We ship DDP to more than 100 countries and plan the freight backwards from your load-in slot rather than the production date. Give us the delivery address, the receiving window and a contact who can sign, and we build the schedule around the venue booking. Rush bulk production in 7 to 10 days is available on select products at a 20% surcharge, plus any air freight delta.",
      },
      {
        q: "How long does a lanyard and badge order take?",
        a: "Lanyards run on the same schedule as apparel: 15 to 25 business days for bulk production after you approve a pre-production sample. Samples take five to seven days to reach you, and the badge holders run alongside the lanyard print rather than after it, so they do not add a week. If you need them for a print deadline, tell us the date and we will check the line capacity.",
      },
      {
        q: "Can you match our existing event branding?",
        a: "Send us your artwork or a reference photo and we will match the style directly, then free-check every file for printability. Low resolution, colour space mismatches and bleed problems get flagged before we commit to production rather than after the run is finished. If you are unsure about a Pantone on fabric, ask for a printed colour-control strip and hold it against your existing signage.",
      },
    ],
  },

  "promotional-products": {
    overview: [
      {
        heading: "Pricing a landed promotional order",
        body: "Distributors sell on a landed number, so the quote has to survive contact with the importer. Every line we quote is built from the garment cost, the decoration setup, packing and a duty-paid freight leg to your door. That means the price you hand to a client is the price the client pays, with no customs bill arriving later and no separate broker fee to argue about. We also hold blanket stock in our Fontana, California warehouse, which lets you quote a domestic delivery in 2 to 5 days alongside the international option, at a fixed landed cost your customer can repeat.",
      },
      {
        heading: "Blind drop shipping without exposing the factory",
        body: "Your client should not know who made the goods, and often should not know they came from China at all. We ship direct to your client's address with your own packing slip and no factory identification on the carton, the hang tag or the garment label. The invoice and the customs paperwork stay between us, and we handle the duty payment on our side of the account. It is a normal production flow for us and it protects the relationship you have worked to build, which is usually worth more than a small freight saving.",
      },
      {
        heading: "Matching a client brief without a physical sample",
        body: "Clients send a reference photo and a colour, sometimes from a supplier they no longer use. Reproducing that exactly from a phone photo is not realistic, so we work from something specific: an existing garment, a vector file, or a physical swatch. Where a client has a current supplier, you can send us their garment and we match weight, hand-feel and fit, then adjust artwork to suit our print methods. Finish matches come closest on embroidery and screen print, while full-bleed graphic work belongs on DTG or sublimation.",
      },
      {
        heading: "One catalogue across many product lines",
        body: "A promo catalogue usually mixes cheap giveaway items with higher-value pieces, and the same logo has to appear on all of them. Different substrates take decoration differently: cotton tees print well with DTF, polyester tote bags take sublimation cleanly, and towels and blankets need embroidery rather than a flat print. We quote each line separately and use a single approved logo file across the set, so a client comparing a cap against a tote sees the same mark and the same colour.",
      },
    ],
    typicalProjects: [
      {
        name: "Branded tote bags",
        detail: "Polyester or canvas totes printed by dye-sublimation or screen print with the client logo. Typical run 100 to 2000 pieces. Lead time 15 to 25 business days after artwork approval, with a physical sample shown before the bulk run.",
      },
      {
        name: "Promotional towels",
        detail: "Cotton or microfibre square towels with the logo embroidered on the corner, or printed edge to edge. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, and the embroidery setup is carried in the per-piece cost.",
      },
      {
        name: "Giveaway caps",
        detail: "Six-panel cotton caps with an embroidered front logo and a printed strap, with adjustable or snapback closures. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, with the embroidery setup carried on the first run only.",
      },
      {
        name: "Lanyard and badge sets",
        detail: "Polyester lanyards printed by sublimation with your client logo, supplied with a breakaway clip and a card holder. Typical run 250 to 5000 pieces. Lead time 15 to 25 business days for bulk, with holders packed alongside the lanyards.",
      },
      {
        name: "Fleece blankets",
        detail: "Polyester fleece blankets with an embroidered logo, sized as a lapel throw or a larger bed throw. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, and these pack into cartons at a good weight-to-volume ratio.",
      },
    ],
    faq: [
      {
        q: "Can you ship to my client without your factory name on it?",
        a: "Yes. Blind drop shipping is a normal part of our distributor work. Your client receives the order at their own address with your branding on the packing slip and invoice, and no factory identification on the carton, hang tag or garment label. We keep the customs paperwork and duty payment on our side of the account, so nothing arrives with an unexpected charge on it.",
      },
      {
        q: "What is the MOQ per design on a distributor catalogue?",
        a: "MOQ is 50 pieces per design on every product line, so a catalogue of five products carries five minimums rather than one shared pool. Runs under 50 pieces per line rarely justify the setup cost, so most distributors raise the count on the lines that carry volume and drop the rest. If a line is small, talk to us before ordering and we will check the setup.",
      },
      {
        q: "How do you keep the same logo consistent across products?",
        a: "We work from one approved artwork file and apply it with the method that suits each substrate: embroidery on towels, caps and fleece, screen print or DTF on cotton tees, sublimation on polyester bags. Where a logo has to hold on every item, we will tell you which method survives washing. A pre-production sample per product line, five to seven days each, keeps the set consistent before bulk.",
      },
      {
        q: "Is the DDP price per unit really the final number?",
        a: "Yes. The quote covers the garment, decoration, packing and the duty-paid freight leg to your door, so duty and clearance are not a separate bill later. That is what makes the landed number you quote to a client defensible. Air freight changes the cost, so confirm the delivery date with us before you commit, and we will tell you which lane the quoted price assumes.",
      },
      {
        q: "Can you restock a fast-moving item from the US?",
        a: "We hold buffer stock in our Fontana, California warehouse, and replenishment orders ship domestically in 2 to 5 days with no duty to absorb. That is the route for a bestseller that sells out between catalogue orders, and it avoids air freight on a full container. Tell us which sizes are moving and we will advise a stock level you can hold without tying up cash.",
      },
    ],
  },

  "sports-teams": {
    overview: [
      {
        heading: "Sizing a kit to individual bodies",
        body: "A team kit is worn by named people, and standard size grids treat a 40 chest and a 46 chest as the same garment. On a cycling jersey that difference shows in the shoulders, which is where a rider feels it at speed. We draft individual patterns from your measurement sheet and grade them so the kit still reads as one design, then cut per unit rather than per size. It takes a measurement round and an extra sample, and it is the difference between a kit that fits and a kit that looks right on the team photo.",
      },
      {
        heading: "Choosing mesh weight for a full season",
        body: "The fabric a team asks for is rarely the fabric that survives a season. Light mesh feels good in a showroom and shows print cracking at the sleeve seam after repeated washing, because the print and the fabric flex at different rates. We recommend 220 gsm polyester mesh over a lighter 160 gsm for race use, and we show you a printed sample so you can see the finish before the run. Sublimation on polyester is the right call for a match kit, since the print is in the fibre and cannot crack.",
      },
      {
        heading: "Numbering and names that stay in position",
        body: "Numbers that move between garments are the most common complaint we hear after a kit delivery. If the number is printed into the artwork, every design has to be redrawn to keep it in the same place, and one mistake means a reprint of the whole run. We apply numbers and names as a separate heat-transfer step after printing, so the training, race and podium kits share one numbering template. It also means a mis-numbered player is a short fix rather than a new order.",
      },
      {
        heading: "Delivering before the season opener",
        body: "Club kit has a hard start date, because the season opener does not wait for a factory. Standard bulk production runs 15 to 25 business days after the sample is approved, and the approval is the part that slips. We lock the pattern, the fabric and the size list before the bulk cut, then hold a pre-production sample that arrives in five to seven days. From pattern lock to delivery on a recent kit run we worked in 28 days, which landed ahead of the season opening.",
      },
    ],
    typicalProjects: [
      {
        name: "Cycling racing jerseys",
        detail: "Full sublimation on 220 gsm polyester mesh with a cut-and-sew pattern per rider, individual numbers and names. Typical run 50 to 200 pieces. Lead time 15 to 25 business days after pattern lock and sample approval.",
      },
      {
        name: "Basketball match jerseys",
        detail: "Reversible polyester jerseys with full sublimation on front, back and sleeves, numbered per player. Typical run 50 to 500 pieces. Lead time 15 to 25 business days, with matching shorts produced as a separate line on the same schedule.",
      },
      {
        name: "Soccer kit sets",
        detail: "Shirt and shorts sets with a sublimated shirt, side panels and player names, plus a goalkeeper cut in the same run. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, sized from your roster sheet.",
      },
      {
        name: "Esports match jerseys",
        detail: "Polyester esports jerseys with full-bleed team art, sponsor marks and a player name and number applied separately. Typical run 50 to 300 pieces. Lead time 15 to 25 business days, including the sponsor artwork round.",
      },
      {
        name: "Sideline staff polos",
        detail: "Polyester pique polos for coaches and staff with an embroidered crest and a printed back sponsor. Typical run 50 to 150 pieces. Lead time 15 to 25 business days, and they can ship with the kit to save a freight leg.",
      },
    ],
    faq: [
      {
        q: "Can every player have a different size?",
        a: "Yes, and for a fitted kit it is the recommended route. We draft each pattern from your measurement sheet, grade them so the design still looks uniform, and cut per unit rather than per size. It adds a measurement round and one extra sample, both of which happen inside the normal sample schedule. Send measurements early, because the pattern lock date drives the delivery date.",
      },
      {
        q: "What is the minimum for a full team kit?",
        a: "MOQ is 50 pieces per design, so a full squad or roster in one kit is comfortably above it, while a squad kit in three colourways needs each colourway to clear 50. Mixed sizes within one design count together, so sizes do not split the minimum. If you are ordering several designs, each one clears its own minimum and we quote them together.",
      },
      {
        q: "How are individual numbers and names applied?",
        a: "As a separate heat-transfer step after printing rather than inside the artwork. That keeps every design on one numbering template, so the number stays in the same position across the shirt, the shorts and the podium version, and it means a mis-numbered player is a short fix rather than a reprint. We send a numbered sample for approval before the bulk cut.",
      },
      {
        q: "What if a player grows during the season?",
        a: "We build in a hem allowance on the side seams, so a growth spurt between the sample round and the first race can be let out instead of failing. On a recent junior kit run we graded the patterns from individual measurements and left that allowance in. If you expect regular growth, tell us at order stage and we can plan a spare set in the same colourway.",
      },
      {
        q: "Which fabric should I choose for match play?",
        a: "Polyester, and heavier than most clubs ask for. We recommend 220 gsm mesh for racing and match kits over a lighter 160 gsm, because the lighter version shows print cracking at the sleeve seam after a season of washing. Sublimation is the right decoration on polyester because the print is dyed into the fibre rather than sitting on top of it.",
      },
    ],
  },

  "music-tour-festival": {
    overview: [
      {
        heading: "Choosing a print method for cotton merch",
        body: "Festival merch is usually heavyweight cotton because that is what a fan will pay at a table, and that rules out dye-sublimation, which bonds into polyester fibre and cannot do it on cotton. We print all-over cotton by DTG, which reaches edge-to-edge coverage without a per-colour screen. Polyester pieces like staff shirts, retail hoodies and tote bags can still run by sublimation. Deciding the method early is what keeps a 14,000-piece run to a single production calendar instead of a change of process halfway through. The cost difference between the two routes is small next to the risk of a run that has to be reprinted.",
      },
      {
        heading: "Running several designs at once",
        body: "A festival with three stages has three designs, and none of them can wait for the other. When designs run in sequence, an approval on the after-hours shirt holds up the main stage run behind it, and the merch table ends up with one stage stocked and two bare. We run the designs in parallel with separate operators per artwork so approvals do not block each other. It is the single scheduling decision that decides whether a 21-day window closes.",
      },
      {
        heading: "Matching colour across adjacent designs",
        body: "The orange on the main stage tee and the orange on the after-hours tee are printed weeks apart on different lines, and they will not match unless you make them match. Screen printing the two designs separately produces two inks that drift. We print a physical colour-control strip with each design, one garment per design printed alongside the bulk and held against it at pack-out. It costs almost nothing and it is the cheapest insurance against a visible mismatch between two shirts that sit next to each other on the same table.",
      },
      {
        heading: "Meeting a merch deadline at volume",
        body: "A festival does not accept a partial delivery, because a stage-specific shirt that arrives after the stage has played is dead stock. That makes the production window the whole project. We start cutting and sewing against the forecast while the artwork is still being approved, because cutting is the one step that does not depend on final artwork. Printing waits for the lock. On a recent festival run we moved 14,000 pieces across three designs from artwork lock to venue delivery in 21 days by air, duty paid.",
      },
    ],
    typicalProjects: [
      {
        name: "All-over festival tees",
        detail: "Heavyweight all-cotton tees with a full-bleed back print by DTG, one design per stage or act. Typical run 1000 to 5000 pieces across three designs. Lead time 15 to 25 business days, with rush windows available at a 20% surcharge.",
      },
      {
        name: "Tour hoodie drops",
        detail: "Heavyweight fleece hoodies with a back and sleeve print, sized for a unisex retail fit. Typical run 200 to 2000 pieces. Lead time 15 to 25 business days, and hoodies are pulled forward so they do not sit behind a tee run.",
      },
      {
        name: "Bandana merch runs",
        detail: "Polyester or cotton bandanas printed edge to edge by sublimation or DTF. Typical run 500 to 5000 pieces. Lead time 15 to 25 business days, and the low unit cost suits an add-on to the ticket price.",
      },
      {
        name: "Totebag merch bundles",
        detail: "Canvas or polyester totes printed by screen print or DTF, packed alongside the tees in the same carton count. Typical run 500 to 5000 pieces. Lead time 15 to 25 business days, and they pack efficiently in the same cartons as apparel.",
      },
      {
        name: "Crew and security wear",
        detail: "Polyester crew shirts for stage and security staff, printed with a staff mark and a back radio position. Typical run 100 to 800 pieces. Lead time 15 to 25 business days, produced in parallel with the public merch run.",
      },
    ],
    faq: [
      {
        q: "Can you do all-over print on cotton?",
        a: "Yes, by DTG rather than dye-sublimation. Sublimation bonds into polyester fibre and cannot do it on cotton, so all-over cotton merch runs on a direct-to-garment press instead. That gets you full-bleed coverage on a heavyweight cotton tee, which is what fans actually buy. A mixed order can run cotton by DTG and polyester by sublimation in parallel.",
      },
      {
        q: "How long does a festival merch run take?",
        a: "Standard bulk production is 15 to 25 business days after the pre-production sample is approved. On a recent festival we moved 14,000 pieces across three designs from artwork lock to venue delivery in 21 days, which included DDP air freight to Miami. Rush windows in the 7 to 10 day range are available on select products at a 20% surcharge, and we confirm capacity the same day you ask.",
      },
      {
        q: "How do you keep three designs in the same colour?",
        a: "We print a physical colour-control strip with each design, one garment per design printed at the same time as the bulk and held against it at pack-out. Screen printing three designs separately will drift, and the drift is only obvious once two shirts sit on the same table. A printed control garment per design catches it before the cartons close.",
      },
      {
        q: "Can you ship straight to the festival venue?",
        a: "Yes, duty paid. We ship DDP to more than 100 countries, which includes freight, clearance and import duty, so the venue is not billed customs on arrival. Send the delivery address, the receiving window and a contact who can sign, and we plan the freight backwards from the load-in slot rather than the production date. Air freight is the usual choice for festival runs.",
      },
      {
        q: "What happens if the lineup changes late?",
        a: "Artwork revisions are the normal condition of a festival run, not an exception. We ran five revisions on a recent mountain-graphic race series and treated each as a printed sample rather than a screen mockup, because a mockup hides a gradient shift that a real garment shows immediately. Send revisions as early as possible and we will hold the schedule, but every revision consumes days from the same window.",
      },
    ],
  },

  "trade-show-display": {
    overview: [
      {
        heading: "Why the edge finish decides the product",
        body: "A tension fabric graphic is only as good as its edge. The silicone edge strip that grips the aluminium frame is a sewing operation, and it has to be even along every side or the graphic ripples under stand lighting. That is why this product sits with a sewing factory rather than a print shop. We sew the silicone strip onto the printed face, tension it into the frame and check the graphic under light before it ships. It is the detail a buyer touches first when they walk into the booth.",
      },
      {
        heading: "Sizing table and counter covers",
        body: "Booth furniture comes in standard sizes, and a cover that is slightly short reads as a mistake on a stand that costs thousands. Table throws are cut to the drop length you need, from the table edge to just above the floor, and counter covers are sized to the counter footprint. Send the finished dimensions rather than the product listing, and tell us whether the fabric should sit floor length or stop short of it. We make the pattern from your measurements, not from a catalogue size.",
      },
      {
        heading: "Backdrops and walls that stand up",
        body: "The frame carries the load and the fabric carries the image, and both have to arrive together. A step-and-repeat wall needs matched panels so the logo reads correctly across the seam, and a double-sided panel needs both faces printed or the reverse shows through under booth lighting. We produce the graphic, sew the silicone edge and pack the frame hardware in the same carton. Panel numbers are marked so the exhibitor can identify which graphic belongs to which bay. We also check the finished size against the stand order before printing, because artwork that is right but the wrong size has to be reprinted.",
      },
      {
        heading: "Shipping bulky display freight duty paid",
        body: "Display hardware is the awkward part of an international shipment: it is light, it is bulky, and it takes more cubic volume than the goods are worth. We consolidate the frames into the cartons with the printed graphics rather than shipping them separately, and we quote DDP to more than 100 countries so duty is handled before delivery. Give us the delivery address and the venue access rules, because a show freight arrival can be charged twice by a convention centre if it is booked as a parcel.",
      },
    ],
    typicalProjects: [
      {
        name: "Tension fabric backdrop walls",
        detail: "SEG-style fabric graphics with a silicone edge that clips into an aluminium frame, sized to the booth footprint. Typical run 50 to 100 panels. Lead time 15 to 25 business days including the frame and hardware.",
      },
      {
        name: "Step-and-repeat banners",
        detail: "Double-sided or single-sided fabric walls for photo calls, printed by dye-sublimation with matching logos across every panel. Typical run 50 to 60 panels. Lead time 15 to 25 business days, with panel numbers marked on the reverse.",
      },
      {
        name: "Table throws",
        detail: "Stretch or fitted table covers in polyester or polycotton, printed to the drop length you specify. Typical run 50 to 200 covers. Lead time 15 to 25 business days, with a sample of the finished drop shown before the bulk run.",
      },
      {
        name: "Counter cover kits",
        detail: "Counter wraps and front panels in printed polyester sized to your counter dimensions. Typical run 50 to 150 kits. Lead time 15 to 25 business days, and multiple booth colours can run in one production window.",
      },
      {
        name: "Exhibition tent wall panels",
        detail: "Printed canopy and wall panels that clip into a standard pop-up frame, with reinforced hems and eyelets. Typical run 50 to 120 panels. Lead time 15 to 25 business days, packed flat with the hardware in the same carton.",
      },
    ],
    faq: [
      {
        q: "What is tension fabric and how is it different to vinyl?",
        a: "Tension fabric is a polyester graphic with a silicone strip sewn onto the edge, so it stretches inside an aluminium frame and stays flat under lighting. Vinyl is a printed film with a rigid edge and can ripple or catch the light. The silicone edge is a sewing operation, which is why we produce it in-house rather than buying it finished elsewhere. Both are possible, but fabric photographs better.",
      },
      {
        q: "Can I order a small quantity for one show only?",
        a: "MOQ is 50 pieces per design, and display graphics are priced per panel rather than per piece, so one show often does not need 50. Talk to us before ordering and we will work out whether to treat a set of panels as one design, or whether buying the frame once and reprinting the graphic for the next show is cheaper. We will tell you plainly which is cheaper.",
      },
      {
        q: "How is the silicone edge actually made?",
        a: "It is sewn. The printed graphic is cut to size, a silicone strip is sewn along the edge, and the panel is tensioned into the frame and checked under light for ripples and alignment. The edge has to be even on every side or the graphic waves, which is the failure buyers notice first. We sew it here, which is why we can promise the finish.",
      },
      {
        q: "Do you ship display freight duty paid?",
        a: "Yes, DDP to more than 100 countries, which covers freight, clearance and import duty so the venue is not billed customs on arrival. We consolidate the frames into the cartons with the printed graphics rather than shipping hardware separately, because bulky light freight costs more in volume than in weight. Give us the venue address and access rules before booking.",
      },
      {
        q: "Can you match a booth colour to our brand Pantone?",
        a: "Yes. Give us the Pantone reference and we print to it on the substrate you choose, then send a printed colour-control panel with the bulk for you to hold against your brand guide before packing. Polyester dye-sublimation holds a Pantone match closely, and on coated or woven surfaces we recommend a printed control piece rather than a screen proof, because the substrate shifts the result.",
      },
    ],
  },

  "corporate-programs": {
    overview: [
      {
        heading: "Decoration that survives an industrial wash cycle",
        body: "Staff wear is washed every day at high heat, and screen-printed logos crack under that regime while embroidered logos do not. We separate the two elements of a uniform logo: the durable information goes into the embroidery, and the part that changes by department or site goes into the print. That way the piece that identifies the site lasts, and the piece that identifies the role can be replaced without replacing the whole garment. It is a decision that costs nothing extra and protects the uniform budget.",
      },
      {
        heading: "Colour coding across multiple sites",
        body: "When a colour identifies a department, a shade difference between two sites is an operational problem rather than an aesthetic one. We produce colourways from a single dye lot so the match holds across a large run, and we flag the risk early if a requested colour sits outside what the fabric will hold. If a network uses five colour-coded designs, we price and schedule them as one run rather than five separate orders, which keeps the colour consistent and the freight consolidated in a single consignment.",
      },
      {
        heading: "Packing lists that route to the right location",
        body: "A multi-site rollout cannot deliver to every location on the same day, so the packing list has to be right per carton. We pack by site and by size run rather than by colour, print the site code on every carton label, and ship to regional distribution centres pre-sorted so your own staff do not repack a single box. A mis-packed carton sends forty polos to the wrong clinic. We build the carton plan from your delivery list before the run, not after it, and check it against the final size curve.",
      },
      {
        heading: "Restocking multiple sites on one landed cost",
        body: "The first rollout is the easy part, because everything ships in one consignment. The second order is where uniform programmes normally break, because each site reorders on its own schedule and small parcels from China cost more per unit than the original container. We hold the produced stock in our Fontana, California warehouse, so restocks ship domestically in 2 to 5 days on a fixed landed cost. A recent network rolled out 4,800 pieces to 12 clinics and now reorders in days rather than weeks.",
      },
    ],
    typicalProjects: [
      {
        name: "Branded uniform polos",
        detail: "Polyester pique polos with an embroidered chest logo and a screen-printed back message, produced in site-specific colourways. Typical run 500 to 5000 pieces per design. Lead time 15 to 25 business days after the sample is approved.",
      },
      {
        name: "Onboarding kit hoodies",
        detail: "Heavyweight fleece hoodies for new starter packs, with a small embroidered logo and a printed insert card. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, and inserts can be packed into the hood before folding.",
      },
      {
        name: "Golf and leisure polos",
        detail: "Performance polyester polos for client and corporate golf days, with an embroidered chest mark and a printed sleeve sponsor. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, with a short sleeve variant available on the same run.",
      },
      {
        name: "Branded outerwear jackets",
        detail: "Softshell or workwear jackets with an embroidered chest logo and a printed back. Typical run 100 to 1500 pieces. Lead time 15 to 25 business days, and we hold repeat sizes for reorder from the US warehouse.",
      },
      {
        name: "Employee gift sets",
        detail: "Coordinated gift sets pairing a cotton tee, a tote and a cap under one brand mark, packed in a printed box. Typical run 200 to 2000 sets. Lead time 15 to 25 business days, with the packing cost fixed per set.",
      },
    ],
    faq: [
      {
        q: "Which decoration survives repeated industrial washing?",
        a: "Embroidery, without qualification. Screen-printed logos crack and lift once a garment is washed regularly at industrial temperatures, and staff wear gets washed far more often than customer-facing garments. We put the durable element of your logo into the embroidery and keep the printed element for anything that changes between departments or sites. A pre-production sample in five to seven days confirms the finish before the run.",
      },
      {
        q: "Can you ship to multiple sites in one order?",
        a: "Yes. On a recent network rollout we delivered 4,800 pieces to 12 clinics across three regional distribution centres over a six-week window. We pack by site and by size run rather than by colour, print the site code on every carton label, and pre-sort cartons so your staff do not repack a box. Give us the site list and delivery sequence and we build the carton plan first.",
      },
      {
        q: "How do you keep colour consistent across a large run?",
        a: "We produce the colourways from a single dye lot, which is what keeps the match holding across thousands of pieces instead of drifting lot by lot. That matters most where colour is functional, for example a colour-coded department system where a charge nurse identifies a ward by the shirt. We flag any requested colour that the fabric will not hold before you approve the sample.",
      },
      {
        q: "How fast can you restock a site already wearing the uniform?",
        a: "Fast, if the stock is with us. We hold produced stock in our Fontana, California warehouse and replenishment orders ship domestically in 2 to 5 days with no duty to absorb. On a recent rollout that turned a restock from a 25-day international transit into a domestic shipment. It also keeps your landed unit cost fixed across the year instead of rising on small urgent orders.",
      },
      {
        q: "What is the MOQ for a staff uniform rollout?",
        a: "MOQ is 50 pieces per design, so a uniform programme across five sizes and three sites is comfortably above it, but each colourway counts as its own design and has to clear 50 on its own. If one site needs fewer than 50 pieces of a colourway, raise counts on the other lines or consolidate sites onto fewer colourways. We would rather fix the plan before production than at pack-out.",
      },
    ],
  },

  "apparel-brands": {
    overview: [
      {
        heading: "Working from your tech pack",
        body: "Brand work usually starts with a tech pack: measurements, grade rules, construction notes, fabric weight and trims. We can work from a full pack and follow it closely, or from a sample and a reference garment when the pack is incomplete. Grading is where most cost sits, so it is worth agreeing the size run and the fit tolerance up front rather than at sample stage. We send a sealed pre-production sample for approval, and bulk is cut only against that approved sample, not against the original tech pack.",
      },
      {
        heading: "All-over print for a retail range",
        body: "A graphic-heavy range is a print problem before it is a garment problem. All-over print on cotton runs by DTG, on polyester by sublimation, and the choice affects the hand-feel, the cost and how the design behaves across seams. For a panel-based design we print the panels separately and sew them so the artwork lines up, which is how continuous imagery gets around a body without a visible break. Bring the artwork early, because the panel layout determines whether the print actually fits the garment.",
      },
      {
        heading: "Private label packaging and labelling",
        body: "A brand is not finished until the tag, the fold and the box are right. We sew in your own woven or printed labels, size tabs and care labels, fold to your specification and polybag or box to your artwork. Hang tags and stickers can be applied in the factory so they arrive attached rather than loose in a carton. If you already have packaging artwork, we check it for printability, and if you do not, we work from a reference you approve. Trims and packaging are what turn a good sample into a unit that can go on a shelf.",
      },
      {
        heading: "Running a capsule collection",
        body: "Collections are small by design and awkward by arithmetic: every style and every colourway counts as its own minimum, so five styles across three colourways is fifteen separate minimums. The workable approach is to choose fewer runs, put more depth into the styles that sell, and hold the rest for a second drop. Our MOQ is 50 pieces per design, so a colourway that will not reach 50 should be merged or dropped at the sample stage rather than discovered at the bulk cut. We also keep the archive, so a reorder of a past season needs no new design.",
      },
    ],
    typicalProjects: [
      {
        name: "All-over print streetwear tees",
        detail: "Full-bleed cotton tees printed by DTG with panel-matched artwork across the body. Typical run 100 to 1000 pieces per design. Lead time 15 to 25 business days after the pre-production sample is approved.",
      },
      {
        name: "Private label hoodies",
        detail: "Heavyweight fleece hoodies with your woven labels, size tabs, hang tags and folded packing to your specification. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, with tags attached in the factory rather than packed loose.",
      },
      {
        name: "Capsule colourway runs",
        detail: "Small runs across several colourways of one style, produced on a shared fabric basis so the shades sit together. Typical run 50 to 300 pieces per colourway. Lead time 15 to 25 business days, with the colourways run in parallel.",
      },
      {
        name: "Sample and pre-production runs",
        detail: "Low-volume sample pieces for line reviews, sales appointments and photography, built from the same tech pack as the bulk run. Typical run 50 to 200 pieces. Lead time 5 to 7 days for samples, and the approved sample becomes the reference for the bulk cut.",
      },
      {
        name: "Logo-only essential tees",
        detail: "Blank cotton tees in your brand colour with a small screen-printed chest mark, the core SKU a collection is built around. Typical run 200 to 3000 pieces. Lead time 15 to 25 business days, and the easiest line to reorder from US stock.",
      },
    ],
    faq: [
      {
        q: "Do you work from our tech pack or your own patterns?",
        a: "Both. If you send a full tech pack with measurements, grade rules and construction notes we work from it directly, and if the pack is incomplete we draft from a reference garment or a sample you send. Bulk is cut against the approved pre-production sample rather than the original document, which is what stops a pack revision turning into a dispute at delivery. Samples take 5 to 7 days.",
      },
      {
        q: "How do you handle all-over print on cotton?",
        a: "On cotton we use DTG, because dye-sublimation bonds into polyester fibre and cannot print cotton at all. All-over print on polyester runs by sublimation, which gives edge-to-edge coverage with no print layer on the surface. For a panel design we print the panels separately and match the seams during sewing. Bulk production runs 15 to 25 business days after the sample is approved.",
      },
      {
        q: "Can you pack the order in our own retail packaging?",
        a: "Yes, and it happens inside the production run rather than as a separate packing step. We sew in your labels, size tabs and care labels, fold to your specification, and apply hang tags and stickers in the factory so they arrive attached, not loose in a carton. If you supply packaging artwork we check it for printability, and if you do not, we work from a reference you approve.",
      },
      {
        q: "What is the minimum for a capsule collection?",
        a: "MOQ is 50 pieces per design, and that is the number that shapes a capsule. Five styles across three colourways is fifteen separate minimums, so the practical approach is fewer runs with more depth in the styles that sell. We keep the design archive, so a reorder of a past season needs no new artwork and no new sample round, which makes a top-up far cheaper than the first run.",
      },
      {
        q: "How long does a collection take from approval to delivery?",
        a: "Samples take 5 to 7 days to reach you, and bulk production runs 15 to 25 business days after the pre-production sample is approved. We ship DDP to more than 100 countries, so the landed cost arrives with the goods rather than as a separate customs bill later. If your launch date is close, rush production in 7 to 10 days is available on select products at a 20% surcharge.",
      },
    ],
  },

  "schools-greek-life": {
    overview: [
      {
        heading: "Reading the size curve before you cut",
        body: "Campus apparel is bought by the individual, so the quantity per size per design cannot be derived from chapter headcount. The pre-order form is the only real forecast, and it is always wrong in the same way, with large sizes short and extra smalls left over. We build the size curve from your pre-order data, confirm it with you before the bulk cut, and hold a buffer in the sizes that move first. That buffer is the difference between a chapter house with nothing on the rack and a table that clears on day one.",
      },
      {
        heading: "Making eight chapter designs look like one event",
        body: "Eight student organisations submitting eight pieces of artwork is eight chances for the weekend to fragment. We consolidate the submissions into shared layout templates, one for the tee and one for the tank, with only the chapter identity swapping, which is what keeps the event reading as a single weekend. Each chapter still gets its own mark, but it sits inside a layout that has already been tested on the fabric. We also run every chapter design on the same fabric lot, so the colourways sit in one shade family under event lighting rather than looking like eight unrelated shirts.",
      },
      {
        heading: "Delivering before the weekend, not during it",
        body: "The apparel has to land on campus before the event, because distribution to eight chapter houses happens on the same weekend the shirts are worn. We ship DDP to a single consolidation point and split locally, which costs less than eight separate international shipments and cuts the customs risk to one clearance instead of eight. We build the carton plan around that split, so each chapter's sizes are packed together before the shipment leaves. On a recent Greek Weekend run we delivered 2,800 pieces across eight chapter designs with nine days of margin in front of the event.",
      },
      {
        heading: "Reorders while the weekend is running",
        body: "Reorders during a live event are the normal case, not the exception. We hold the surplus from the original run in our Fontana, California warehouse, so an express reorder reaches the campus in 2 to 5 days domestically with no duty to absorb. On a recent run, reorder shirts were shipped by express from US stock while the weekend was still going. That is not possible with a China-direct reorder, which is why we plan the buffer into the first order rather than hoping nobody runs out.",
      },
    ],
    typicalProjects: [
      {
        name: "Chapter rush shirts",
        detail: "Heavyweight cotton tees printed by DTF with a chapter identity and event date graphic, one design per chapter. Typical run 200 to 1500 pieces per chapter. Lead time 15 to 25 business days, with rush production available when the order deadline is close.",
      },
      {
        name: "Bid day tank tops",
        detail: "Polyester or cotton tanks printed by sublimation or DTF in a matching bid day colourway. Typical run 100 to 800 pieces per design. Lead time 15 to 25 business days, and mix-and-match sizing is accepted across the size curve.",
      },
      {
        name: "Greek weekend tees",
        detail: "Cotton tees printed with a unified event design worn across all chapters, using a shared template so every shirt matches. Typical run 500 to 3000 pieces. Lead time 15 to 25 business days, and these consolidate with the chapter designs onto one fabric lot.",
      },
      {
        name: "Alumni and class of hoodies",
        detail: "Heavyweight fleece hoodies with a printed alumni mark and an embroidered school emblem. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, and a second run from the same artwork needs no new sample round.",
      },
      {
        name: "Campus embroidered twill caps",
        detail: "Cotton twill caps with an embroidered chapter or school emblem and an adjustable strap. Typical run 50 to 600 pieces. Lead time 15 to 25 business days, with the embroidery setup carried on the first run only.",
      },
    ],
    faq: [
      {
        q: "How do you handle the size mix on a pre-order?",
        a: "We build the size curve from your pre-order data rather than from chapter headcount, because the individual member buys the shirt, not the chapter. We hold a 20% buffer in each size and confirm the curve before the bulk cut, then flag sizes that look short. On a recent Greek Weekend run of 2,800 pieces across eight chapters, event reorders went out by express from US stock.",
      },
      {
        q: "Can eight chapters have different designs that still match?",
        a: "Yes. We consolidate the submissions into two shared layout templates, one for the tee and one for the tank, with only the chapter identity swapping. That kept a recent Greek Weekend reading as one event rather than eight campaigns, while every chapter still got its own mark. We also print all chapter designs on the same fabric lot, so the colourways sit in one shade family under event lighting.",
      },
      {
        q: "What lead time should we allow for rush order shirts?",
        a: "Standard bulk production is 15 to 25 business days after the pre-production sample is approved, and samples take 5 to 7 days. Rush production in 7 to 10 days is available on select products at a 20% surcharge, plus any air freight delta. On a recent run we delivered 2,800 pieces with nine days of margin in front of Greek Weekend, so the buffer is planned rather than chased.",
      },
      {
        q: "Can students reorder during the event weekend?",
        a: "Yes, and it is why we keep surplus from the original run in our Fontana, California warehouse. A reorder after the event starts ships domestically in 2 to 5 days, with no duty to absorb, which a China-direct reorder cannot match on timing. We hold buffer stock at the split point so a chapter can be resupplied without a new run. Include reorder headroom in the first order.",
      },
      {
        q: "Do you ship to one point on campus?",
        a: "We do, and it is the recommended route. Shipping DDP to a single consolidation point and splitting locally costs less than eight separate international shipments and reduces the customs risk to one clearance instead of eight. On a recent run we delivered to one campus consolidation point and split locally to the chapter houses. Give us the receiving address, the campus access rules and the date the boxes must arrive.",
      },
    ],
  },

  "political-campaigns": {
    overview: [
      {
        heading: "Running apparel and signage in parallel",
        body: "Campaign merchandise usually mixes garments with printed signage, and those are two different manufacturing disciplines. Corrugated plastic yard signs with stakes are not a sewing operation, so running them sequentially inside one window is what makes a four-week deadline impossible. We schedule the two on parallel production calendars so a delay on one line does not become a delay on the other. On a recent state senate race we produced 3,200 campaign tees and 12,500 yard signs in four weeks, and that parallelism was the single decision that made the window work.",
      },
      {
        heading: "Choosing a print method on a short timeline",
        body: "Setup cost matters more than unit cost when four designs have to run inside four weeks. Screen printing needs a separate screen burned for every colourway, which costs both money and days. DTF on cotton-poly does not, which is why four designs can run on one line in one pass and we chose it on a recent campaign tee run. Sublimation is worth considering for polyester, and it removes setup entirely. The right method depends on how many designs you have and how long you have, not on which one is cheapest per piece.",
      },
      {
        heading: "Locking the size run from sign-up data",
        body: "Volunteer apparel is ordered against a sign-up list that keeps moving, so the size run has to be locked from real data rather than a guess. We work from the sign-up data you already have, lock six size runs at the same time as the artwork, and hold a 15% buffer in the two most-requested sizes so late sign-ups do not force a second production run. That buffer is cheap insurance against a volunteer turning up on canvassing day with nothing to wear.",
      },
      {
        heading: "Getting goods to volunteers in time",
        body: "A campaign that misses a canvassing weekend loses hours that cannot be recovered before election day, so distribution is treated as part of the production plan rather than a logistics afterthought. We ship DDP to three regional field offices instead of one central point, so the campaign's own distribution is a short domestic leg rather than a state-wide relay that would eat the schedule buffer. The field offices then hand out locally on the days that matter, which is where the deadline actually lives.",
      },
    ],
    typicalProjects: [
      {
        name: "Campaign rally tees",
        detail: "Cotton-poly crew necks printed by DTF with the candidate message and campaign artwork, four designs across six size runs. Typical run 500 to 5000 pieces. Lead time 15 to 25 business days, with DTF chosen so four designs share one setup.",
      },
      {
        name: "Canvasser vests",
        detail: "Lightweight mesh or polyester vests printed on the back panel with the candidate name and district. Typical run 100 to 2000 pieces. Lead time 15 to 25 business days, and the lighter fabric is chosen for full-day canvassing wear in summer.",
      },
      {
        name: "Volunteer campaign caps",
        detail: "Polyester or cotton twill caps with an embroidered campaign mark and a printed back, matched to the tees. Typical run 200 to 3000 pieces. Lead time 15 to 25 business days, and caps ship in the same carton as the apparel.",
      },
      {
        name: "Hand-held rally flags",
        detail: "Polyester flags printed by dye-sublimation on a pole, sized for door-knocking and rally use. Typical run 100 to 1500 pieces. Lead time 15 to 25 business days, with poles packed alongside the printed flags.",
      },
      {
        name: "Rally towels and fabric banners",
        detail: "Cotton rally towels with a printed campaign mark, and stretch fabric banners for rally stages. Typical run 100 to 2000 pieces. Lead time 15 to 25 business days, with the banners produced on a parallel calendar to the apparel.",
      },
    ],
    faq: [
      {
        q: "Can you produce apparel and yard signs inside four weeks?",
        a: "Yes, because we run apparel and signage on parallel calendars rather than sequentially. On a recent state senate race we produced 3,200 campaign tees across four designs in four weeks, landing them 18 days before election day. Artwork and samples have to be approved in week one, because a failed sample round inside a fixed window cannot recover. Tell us the election date and we will plan backwards from it.",
      },
      {
        q: "How do you size volunteer apparel before the deadline?",
        a: "We work from the sign-up data you have collected rather than estimating, and we lock the six size runs at the same time as the artwork so the cut does not wait on a list that keeps changing. We hold a 15% buffer in the two most-requested sizes, so late sign-ups do not force a second run. Bulk production runs 15 to 25 business days after the sample is approved.",
      },
      {
        q: "Why use DTF rather than screen print for campaign tees?",
        a: "With four designs and four weeks, setup cost matters more than unit cost. Screen printing burns a separate screen for every colourway, which costs money and days, while DTF on cotton-poly needs no per-colour screen and lets all four designs run on one line. Screen print is still better on a single design in a large quantity. We recommend the method that fits your design count and date.",
      },
      {
        q: "Can you deliver to several field offices on one shipment?",
        a: "Yes, and shipping to three regional field offices is usually better than one central drop. It shortens the distribution to a domestic leg rather than a state-wide relay, protecting the schedule buffer on canvassing weekends. We ship DDP to more than 100 countries, so no field office is surprised with a customs bill. Give us each address, the quantity per site and the date each site needs the goods.",
      },
      {
        q: "What happens if we need more shirts after the primary?",
        a: "You do not have to wait for another production cycle if we hold buffer. Surplus from the original run is kept in our Fontana, California warehouse, so extra campaign tees ship domestically in 2 to 5 days on a fixed landed cost, not a 25-day sea transit. Tell us at order stage how much buffer to hold and where it should sit.",
      },
    ],
  },

  "breweries-hospitality": {
    overview: [
      {
        heading: "Merch that survives the merch table",
        body: "Taproom merch is not corporate merch. It gets worn to the pub, washed at home, and it competes with a shelf of things the customer could have bought anywhere. Cotton tees and hoodies therefore carry the brand rather than an event date, because the shirt has to still look right in two years. Full-bleed DTG on cotton gives you a photographic graphic that will not crack at the seams, and hoodies in heavier fleece hold their shape after the season is over. The artwork has to survive being a favourite t-shirt, not just a purchase.",
      },
      {
        heading: "Staff wear that survives a shift",
        body: "Bar and kitchen staff wear is a different brief from merch. Aprons, tees and towels get washed every night, bleached, and hung wet, so decoration has to survive that regime. Embroidery is the answer for aprons and towels because it will not crack under industrial washing, where a screen-printed logo lifts after a few cycles. We also specify fabric weight and weave for staff pieces rather than reusing a merch blank, because a light merch tee that survives a season of customers will not survive a year of dishwashing.",
      },
      {
        heading: "Soft signage that changes with the tap list",
        body: "Taproom banners and patio covers are seasonal. A brewery redecorates when the tap list changes, and a coffee roaster updates its wall every quarter, so the signage has to be replaceable without replacing the hardware. Polyester fabric printed by dye-sublimation takes full-colour artwork edge to edge and rolls without creasing, which matters when it is stored between seasons. Cotton and canvas are the wrong choice here, because they take a set. We build the print and the fixings so the hardware outlives the artwork.",
      },
      {
        heading: "One supplier for merch and uniform",
        body: "A taproom buys merch and staff wear from the same place, which means the logo should be identical on a hoodie and on an apron. That is difficult when one supplier does the garments and another does the soft goods, because the logo scale and colour shift between processes. Working with one factory for both means embroidery on cotton and sublimation on polyester are matched against the same approved artwork file, so the brand reads consistently across the merch table and behind the bar. It also means one shipment and one duty clearance.",
      },
    ],
    typicalProjects: [
      {
        name: "Brewery merch tees",
        detail: "Heavyweight all-cotton tees with a full-bleed graphic printed by DTG, so the artwork covers the front and back without cracking. Typical run 200 to 2000 pieces per design. Lead time 15 to 25 business days after the pre-production sample is approved.",
      },
      {
        name: "Taproom staff aprons",
        detail: "Cotton or poly-cotton aprons with an embroidered logo, cut for the waist ties and pocket placement the staff actually use. Typical run 50 to 400 pieces. Lead time 15 to 25 business days, and embroidery is specified because it survives the nightly wash.",
      },
      {
        name: "Embroidered bar towels",
        detail: "Cotton bar towels with an embroidered logo, chosen for absorbency and for surviving commercial laundering. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, and a screen-printed logo is not recommended on this item.",
      },
      {
        name: "Taproom wall banners",
        detail: "Stretch polyester banners printed by dye-sublimation with full-colour artwork, supplied with the fixings so the hardware can be reused next season. Typical run 50 to 200 pieces. Lead time 15 to 25 business days, with seasonal artwork changes handled as a reprint.",
      },
      {
        name: "Patio canopy covers",
        detail: "Printed polyester canopy panels sized to the market umbrella or pergola frame, with reinforced hems and grommets. Typical run 50 to 150 pieces. Lead time 15 to 25 business days, and the fabric is UV-stable polyester rather than canvas.",
      },
    ],
    faq: [
      {
        q: "What decoration survives commercial washing on aprons and towels?",
        a: "Embroidery, without qualification. Screen-printed logos crack and lift after repeated hot washes, which is exactly what a bar towel or apron gets every night. We put the logo into the embroidery and specify a washable thread so it does not bleed or fray. For a piece worn once and never washed, a print is fine and we will say so rather than upselling durability you do not need.",
      },
      {
        q: "Can you match the same logo across merch and staff wear?",
        a: "Yes, and that is the point of using one factory for both. We work from a single approved artwork file, then apply it with the method each substrate needs, embroidery on cotton and dye-sublimation on polyester, and check colour against the approved sample. A hoodie and an apron carry the same mark at comparable scale. MOQ is 50 pieces per design, and each colourway counts separately.",
      },
      {
        q: "Can I order small quantities for a single taproom?",
        a: "Yes, as long as each design clears the 50-piece MOQ. A single-venue restock of 60 aprons or 100 bar towels is a normal order size for us, and small quantities are a normal way to test a new logo before a seasonal run. Samples cost $25 to $60 per piece depending on the product and process, and the sample fee is credited back when you place a bulk order.",
      },
      {
        q: "How quickly can you resupply a seasonal tap list change?",
        a: "Fast if the artwork already exists. A new seasonal banner print against artwork we have produced before needs no new sample round, so it can move in the normal 15 to 25 business day production window, and rush production in 7 to 10 days is available on select products at a 20% surcharge. We keep a 6,000+ design archive, so we can usually find your previous artwork and reuse it.",
      },
      {
        q: "Do you ship DDP to taprooms and cafes outside the US?",
        a: "Yes, DDP to more than 100 countries, which means freight, customs clearance, import duties and taxes are covered and delivered to your door rather than billed later to you. That matters more in hospitality than in most sectors, because a brewery taproom cannot absorb a surprise customs invoice on 500 aprons. Give us the delivery address, a receiving window and a contact who can sign for the freight.",
      },
    ],
  },

  "endurance-race-events": {
    overview: [
      {
        heading: "Producing before the final count lands",
        body: "Final registration numbers routinely arrive around two weeks out, which is too late to start from nothing. Cutting and sewing can begin against the pre-registration forecast because it depends on fabric and size, not artwork, so we cut early and hold the balance of the quantity back. On a recent marathon we produced 8,200 finisher tees plus 1,500 volunteer shirts in 12 days from the final count to delivery. The planning question is not when the numbers arrive but what can honestly start before they do, and how much of it can be absorbed from stock afterwards.",
      },
      {
        heading: "Two substrates for two different jobs",
        body: "The finisher shirt and the volunteer shirt are different products that happen to ship together. Finishers want cotton because the shirt is worn for years after the race, and cotton cannot be sublimated, so the all-over graphic runs by DTG. Volunteers want polyester because they are on their feet for fourteen hours and the shirt doubles as a high-visibility staff marker, and that runs by sublimation on a press line in hours. Same order, same delivery, two substrates and two processes, and the volunteer batch is produced first because it moves fastest.",
      },
      {
        heading: "Sorting an all-over print stack",
        body: "A distance category has to be identifiable on the shirt and in the carton. An all-over printed stack is impossible to sort visually once folded, because every garment looks identical from the outside, so the category label has to be applied at the folding stage rather than at packing. On a recent marathon we bagged and counted by distance category during folding, which is a small process decision that stops a runner collecting a 10K shirt in the marathon wave. It is also why three distance designs get their own colour, not just their own artwork.",
      },
      {
        heading: "Artwork that keeps moving",
        body: "Race artwork has a habit of changing late, because a sponsor lock or a route correction lands after the design is signed off. Each revision invalidates the printed panel layout, so every revision has to be treated as a new layout rather than a tweak, and each one needs a real printed sample rather than a screen mockup. On a recent 50K the series changed the panorama five times in three weeks, and the third revision looked correct on screen but printed visibly darker at the sky gradient. We separate the sponsor banner from the tee artwork so a sponsor change does not re-open the whole layout.",
      },
    ],
    typicalProjects: [
      {
        name: "Finisher tees with all-over print",
        detail: "Heavyweight all-cotton tees with a full-bleed back graphic printed by DTG, one design per distance. Typical run 500 to 5000 pieces. Lead time 15 to 25 business days, with the category applied at the folding stage rather than at packing.",
      },
      {
        name: "Volunteer staff shirts",
        detail: "Polyester crew shirts printed by dye-sublimation in a high-visibility colourway for pacing and course teams. Typical run 200 to 1500 pieces. Lead time 15 to 25 business days, and this batch is produced first because sublimation runs faster than DTG.",
      },
      {
        name: "Technical race singlets",
        detail: "Polyester singlets and short-sleeve tops with a full-back graphic by dye-sublimation, built for the racing wave. Typical run 100 to 1000 pieces. Lead time 15 to 25 business days, with the print fused into the fibre so it survives race washing.",
      },
      {
        name: "Route and finish banners",
        detail: "Polyester banners and finish-line signage printed by dye-sublimation, sized to the placement plan you supply. Typical run 50 to 300 pieces. Lead time 15 to 25 business days, shipped on the same DDP air freight as the apparel so the race kit lands together.",
      },
      {
        name: "Cotton finisher tees, single design",
        detail: "All-cotton tees with a printed front graphic rather than an all-over back, used where a runner buys more than one. Typical run 300 to 3000 pieces. Lead time 15 to 25 business days, with DTG on cotton where a front-only print allows a lighter fabric.",
      },
    ],
    faq: [
      {
        q: "Can you deliver finisher shirts after the final registration count lands?",
        a: "Yes, if the artwork and the size curve are locked earlier than the count. We start cutting and sewing against the pre-registration forecast and hold the balance of the quantity back, because cutting depends on fabric and size while printing depends on the locked artwork. On a recent marathon we moved 8,200 finisher tees plus 1,500 volunteer shirts from final numbers to delivery in 12 days, before packet pickup opened.",
      },
      {
        q: "Why not use sublimation on cotton finisher shirts?",
        a: "Because dye-sublimation bonds into polyester fibre and cannot bond to cotton at all. Cotton finisher shirts are printed by DTG instead, which reaches full-bleed coverage without a per-colour screen setup, and for an 8,200-piece run screen setup across a complex all-over graphic would cost more time than it saved in ink. Polyester volunteer shirts still run by sublimation, and they are produced first because that process is faster.",
      },
      {
        q: "How do you keep distance categories separate in the packing?",
        a: "We apply the category label at the folding stage, not at packing. An all-over printed stack cannot be sorted visually once folded, because every garment looks the same from the outside, so the information has to be attached before the fold. Each category is then counted and bagged separately, which stops a runner collecting a 10K shirt in the marathon wave on race morning.",
      },
      {
        q: "What happens when the artwork changes five times before race day?",
        a: "Each revision is treated as a new layout and verified on a real printed sample rather than a screen mockup, because a mockup hides a gradient shift that a printed garment shows immediately. We run the three designs in parallel so an approval on one does not hold up another. On a recent 50K the panorama was revised five times in three weeks.",
      },
      {
        q: "Can you ship the shirts, banners and signage together to the venue?",
        a: "Yes, and that is the correct route. On a recent 50K the route banner was pulled into the same production window and shipped on the same DDP air freight to Denver, so the entire race-day kit moved as one consignment. We ship DDP to more than 100 countries, so duty and clearance are covered. Give us the venue address and the date the boxes must be on site.",
      },
    ],
  },

  "ecommerce-fulfillment": {
    overview: [
      {
        heading: "A landed cost you can price a margin on",
        body: "Selling online means the duty, the clearance and the last-mile leg all have to sit inside your landed cost, and the number has to be stable enough to price a margin against. DDP removes the import problem because freight, customs clearance, duties and taxes arrive in one landed figure rather than as a separate bill that turns up later. It also means the goods clear before they reach your customer, which removes the clearance delay that turns a two-week restock into a five-week one. For a catalogue that ships to many countries, this is the difference between a margin you can plan and one you have to hedge.",
      },
      {
        heading: "Home goods rather than apparel",
        body: "E-commerce fulfilment is usually not about jerseys. Blankets, pillow covers, towels, tapestries, pet goods, aprons and tote bags are the products that move in volume, and each one has a different production constraint. A fleece blanket is cut and sewn from a printed panel, a pillow cover is a printed sleeve with a zip, a towel is embroidered, and a tapestry is printed on a single large piece and rolled. The decoration method follows the substrate, so the print recommendation is not a preference, it is what the product can physically take.",
      },
      {
        heading: "Replenishing from stock, not from a new run",
        body: "A best-seller that sells out between production runs is the normal condition of an online catalogue, and re-running a factory order costs another 15 to 25 business days before it even ships. Holding buffer stock in our Fontana, California warehouse changes that, because a replenishment order ships domestically in 2 to 5 days and carries no new duty. It also means you are not paying to rush the same design twice. For a catalogue with steady sellers and slow lines, the right split is usually to hold the fast movers locally and let the rest arrive in planned drops.",
      },
      {
        heading: "Packaging that survives the parcel network",
        body: "Home goods reach the customer through a parcel network that is not gentle, and a blanket that arrives creased or a pillow cover with a broken zip is a return. We pack to the product rather than to the carton, which means polybags for soft goods, boxed sets for pillows, and rolled tubes for tapestries. The packing specification is agreed at order stage rather than improvised at pack-out, because the packing line is where a good product becomes a refund. For a catalogue, we would rather standardise one packing method across the range than vary it per SKU.",
      },
    ],
    typicalProjects: [
      {
        name: "Printed fleece blankets",
        detail: "Polyester fleece blankets with an all-over print, cut and sewn from printed panels with a bound edge. Typical run 200 to 3000 pieces. Lead time 15 to 25 business days, and the fleece gives a soft hand without needing an extra lining.",
      },
      {
        name: "Decorative pillow covers",
        detail: "Printed pillow covers with a concealed zip, produced in a standard square insert size. Typical run 200 to 5000 pieces. Lead time 15 to 25 business days, with the print applied to the face and the back kept plain to reduce cost.",
      },
      {
        name: "Embroidered kitchen towels",
        detail: "Cotton or poly-cotton towels with an embroidered motif, sized for hanging on an oven rail. Typical run 100 to 3000 pieces. Lead time 15 to 25 business days, and embroidery is used because it survives the wash cycle on a home goods item.",
      },
      {
        name: "Tapestry wall hangings",
        detail: "Printed polyester tapestries with a sleeve and hanging cord, produced as a single printed piece rather than a sewn panel. Typical run 100 to 1500 pieces. Lead time 15 to 25 business days, and the polyester rolls for shipping without a permanent crease.",
      },
      {
        name: "Branded tote and pet goods",
        detail: "Printed tote bags and polyester pet blankets with an all-over print, cut from printed panels and bound. Typical run 200 to 5000 pieces. Lead time 15 to 25 business days, and these two run on the same print and sewing lines as the blankets.",
      },
    ],
    faq: [
      {
        q: "How do you price a landed cost for an online store?",
        a: "DDP, which is the point. The landed figure we quote covers the product, decoration, packing, freight, customs clearance, duties and taxes delivered to your door, so there is no separate import bill to chase after the goods ship. That is what makes the price you list reliable across 100+ countries. We also hold stock in our Fontana, California warehouse, with US replenishment in 2 to 5 days.",
      },
      {
        q: "What is the minimum order for a printed home goods line?",
        a: "MOQ is 50 pieces per design, and for printed home goods the design count matters more than style count. A blanket, a pillow cover and a towel are three separate designs, so three minimums, and two colourways of the same blanket are two more. Blankets and tapestries cost more to set up because they are cut and sewn from printed panels, so we will say where a 50-piece run pays.",
      },
      {
        q: "Can you restock fast sellers without a new production run?",
        a: "Yes. We hold buffer stock in our Fontana, California warehouse, and a replenishment order ships domestically in 2 to 5 days with no new duty to absorb, which is far faster than re-running the design. For a catalogue with steady sellers we usually recommend holding the fast movers in the US and letting slower lines arrive in planned drops, so you are not paying for rush production twice.",
      },
      {
        q: "How do you print on blankets and towels?",
        a: "The method follows the substrate. A fleece blanket is cut and sewn from a printed polyester panel, a tapestry is printed as a single large piece, and a towel is embroidered because it is washed repeatedly. We will not put a screen print on a product that has to survive a washing machine, and we will tell you when a cheaper decoration is acceptable.",
      },
      {
        q: "Can you ship a mixed product range in one shipment?",
        a: "Yes, and for an online catalogue that is usually cheaper. Blankets, pillow covers, towels and totes produced together move as one consignment, so you pay for one freight leg and one clearance instead of four. Packing is specified per product within the shipment, so a blanket is still boxed and a tapestry rolled. Give us the range and quantities and we will tell you which lines share a carton.",
      },
    ],
  },
};
