// ============================================================
// Tag Content Blocks: long-form copy for high-value tag pages
// ============================================================
//
// Long-form per-tag content used by the tag archive template at
// src/app/tag/[dimension]/[slug]/page.tsx to fill the thin body of
// the indexable tag archives (lacrosse, golf, basketball, dance,
// boxing, soccer, t-shirt, jersey).
//
// Keys are tag slugs exactly as produced by slugify() in
// src/lib/tag-archive.ts.

export type TagContent = {
  /** 3 long-form intro paragraphs, each 80-130 words, unique per tag. */
  intro: { heading: string; body: string }[];
  /** 6 spec rows shown as a two-column table. */
  specs: { label: string; value: string }[];
  /** 4 buyer-facing questions, answers 45-90 words each. */
  faq: { q: string; a: string }[];
};

export const tagContent: Record<string, TagContent> = {
  "lacrosse": {
    intro: [
      {
        heading: "Built for the cut, the checks and the ride home",
        body: "Lacrosse is a contact sport played in heat, so the first question a buyer asks about a kit is how it breathes. We build lacrosse jerseys and shorts on 140-160 GSM polyester eyelet mesh, an open knit that moves air across the body and dries between pulls. The crest, player name, number and tournament branding are dyed into the fabric during sublimation, so a full-color back panel survives a season of machine washing without cracking. Production runs on our own floor in Yiwu, where six inline sublimation printers feed twelve sewing lines across three shifts.",
      },
      {
        heading: "Four-in-one shorts and position-specific cuts",
        body: "Modern lacrosse programs rarely issue a single pair of shorts. Four-in-one shorts combine game shorts, compression tights and a base layer in one garment, which cuts down on the pieces a player has to pack and removes the layer shifting that causes bunching during cuts. We also cut position-specific versions: attack and midfield players get a shorter rise and a tighter leg opening for mobility, while goalies get a longer, roomier cut that sits over pads. Reversible pinnies for scrimmages and tournament side squads print from the same artwork at no extra setup cost.",
      },
      {
        heading: "Names, numbers and tournament branding in one run",
        body: "Every lacrosse program runs on identity. A custom tournament crest, an event date, a sponsor bar and a player name above the number all need to sit in the same place on every piece in the squad, which is easier to control in a single print file than in pieces patched on afterwards. Names and numbers are set as text in the artwork and transferred into the polyester, so they do not peel and they do not sit heavy on the chest. A school or club can order the jersey, the short and the reversible pinnie together in one production run.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces per design on a reorder of the same file" },
      { label: "Sample lead time", value: "7-10 days from artwork approval" },
      { label: "Bulk lead time", value: "14-18 days after sample sign-off" },
      { label: "Recommended fabric", value: "140-160 GSM polyester eyelet mesh" },
      { label: "Print method", value: "Sublimation on polyester mesh, full front and back coverage" },
      { label: "Shipping", value: "DDP or FOB, DDP door to door in 8-22 days" },
    ],
    faq: [
      {
        q: "What fabric works best for a lacrosse kit?",
        a: "Polyester eyelet mesh at 140-160 GSM is the standard for lacrosse because it moves air, wicks moisture away from the skin and survives repeated machine washing without stretching at the shoulder. We keep the fabric in stock at our Yiwu plant, so a full-size run does not wait on a mill. Interlock is available when a program wants a smoother, denser feel, but mesh is what most club and school sides settle on for summer season play.",
      },
      {
        q: "Can you produce four-in-one shorts?",
        a: "Yes. Four-in-one shorts are built as a combination of game shorts, compression tights and a base layer, and we can print the short panel edge to edge while keeping the tights in a solid color, or carry the same artwork across all three layers. They are usually specified per player rather than per style, so send the size list and we will confirm the garment measurements before cutting starts.",
      },
      {
        q: "How are player names and numbers applied?",
        a: "Names and numbers are set as text inside the print file and transferred into the polyester during sublimation. That means they behave like the rest of the design: they do not crack, they do not peel, and they sit flush against the fabric instead of adding a raised layer. If a program needs a specific typeface or a fixed distance between the name and the number, send a reference sample and we will match it across the whole squad.",
      },
      {
        q: "Can one order include several jersey designs?",
        a: "Yes, and club programs usually need that. A team kit might carry a home jersey, an away jersey and a reversible pinnie, each with its own artwork, and all of them can be produced in one order and shipped together. The minimum applies per design at 50 pieces, or 30 pieces on a reorder, so a split order means the per-design count is what matters. Send the artwork and the quantities for each and we will build one production plan around them.",
      },
    ],
  },

  "golf": {
    intro: [
      {
        heading: "Collar, cuff and the details golfers notice first",
        body: "Golf apparel is judged in close quarters. The collar has to lie flat after eighteen holes, the cuff has to stay closed without gapping, and the placket has to hold its line when a player swings. We build golf polos on 200-220 GSM polyester bird-eye or piqué, which gives a smooth, structured face that holds a collar shape far better than a light jersey knit. The moisture story is handled by the knit itself: an open bird-eye structure wicks and dries quickly, so the shirt does not stay wet against the body after a hot nine.",
      },
      {
        heading: "Sponsor panels and tournament artwork that hold together",
        body: "Golf polos carry more sponsorship than most garments we print. A tournament sponsor bar on the chest, a logo on the sleeve, an event mark on the back and the club crest all have to read cleanly at the same visual weight. Because sublimation puts color into the polyester rather than on top of it, a sponsor panel keeps its edges and its opacity without sitting stiff or adding weight. We print from a single artwork so the club logo, the player name and the sponsor marks all scale to the same reference, and one file can drive polos, pants and outerwear.",
      },
      {
        heading: "Pro shop, country club and tournament runs",
        body: "Golf buyers tend to order in two very different ways. A pro shop needs repeated sizes across a range of styles and a steady reorder rhythm, while a country club or a corporate tournament order is usually one event with a fixed date and a fixed headcount. Our MOQ of 50 pieces per design suits a single drop, and a reorder of the same artwork starts at 30 pieces, which is how most teams top up mid-season. Bulk production runs 14-18 days after sign-off, and the factory runs three shifts so a tournament deadline inside a month is workable.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces for a reorder of an approved file" },
      { label: "Sample lead time", value: "7-10 days, sample shipped after artwork sign-off" },
      { label: "Bulk lead time", value: "14-18 days once the sample is approved" },
      { label: "Recommended fabric", value: "200-220 GSM polyester bird-eye or piqué" },
      { label: "Print method", value: "Sublimation on polyester bird-eye and piqué" },
      { label: "Shipping", value: "DDP or FOB, DDP lands in 8-22 days" },
    ],
    faq: [
      {
        q: "Why bird-eye or piqué rather than a jersey knit for a golf polo?",
        a: "A polo is structured, and the fabric has to support that. Piqué has a raised texture that holds its body and reads as more premium, while bird-eye is a smooth flat knit with a fine pore structure. Both are offered on our 200-220 GSM range, so the collar, placket and cuffs keep a clean edge. A lighter jersey knit works for a base layer, but it will not hold a collar through a full round.",
      },
      {
        q: "How do you handle moisture on a golf polo?",
        a: "Moisture management is a fabric and construction decision, not a coating. Bird-eye and piqué both wick and dry quickly because the knit structure moves air rather than sealing it against the skin. We keep them at 200-220 GSM, heavy enough to hold a shape but open enough to breathe in heat. Where a player wants more airflow, a mesh insert can be specified for the side and back panels.",
      },
      {
        q: "Can sponsor panels be printed on a golf polo?",
        a: "Yes. Sponsor panels are printed as part of the same artwork as the club crest and the player name, so a chest sponsor bar and a sleeve logo keep the same scale and edge quality across the run. Because the color is sublimated into the polyester, the panel does not sit on top of the shirt as a film, which keeps the hand feel consistent and avoids the edge lifting you get with heat-applied vinyl after a few washes.",
      },
      {
        q: "Can we order golf polos, pants and outerwear together?",
        a: "Yes. The catalog covers golf polos, pants and outerwear, and they can be produced in one order from a coordinated artwork set so the crest and the sponsor marks land in the same position on each piece. Minimums apply per design, so a polo run and a pant run are counted separately, but they share one production slot and one shipping window. Send the pieces and the quantities and we will confirm which designs need separate files.",
      },
    ],
  },

  "basketball": {
    intro: [
      {
        heading: "Reversible mesh built for a full season of play",
        body: "Basketball uniforms have to survive contact, so most programs want a reversible build: one garment that shows the home design on one side and the road design on the other, doubling the output of a single cut. We make that on 140-160 GSM eyelet mesh, an open polyester knit that moves air under a fast pace and does not cling when a player changes direction. Names, numbers and sponsor marks are sublimated into both faces of the fabric, so the reversal carries the same detail as the front rather than a simplified version.",
      },
      {
        heading: "Tackle twill numbers, side panels and the tank question",
        body: "Number application is where basketball uniforms separate from generic teamwear. A printed number sits flush with the graphic and costs nothing extra, but many school and AAU programs want the raised look of a tackle twill number stitched onto the back and the front. We do that on top of a fully sublimated jersey, which keeps the body graphic edge to edge and the numerals crisp. Side panels in a contrasting color give the torso a cleaner break than printing a block of color, and they are cut from the same dye lot so the shade matches.",
      },
      {
        heading: "Tank or jersey: choosing the cut for your roster",
        body: "The tank and the short-sleeve jersey are cut from the same print file but suit different programs. Tanks are lighter and easier to layer over an undershirt, which suits AAU play and summer ball, while a jersey is the standard for high school and adult league rosters. A combined order can cover both cuts in the same run, which is useful when a club fields mixed age groups. Send the roster breakdown and we will map sizes and cuts to one size run so nothing is short at the start of the season.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces on a repeat of the same artwork" },
      { label: "Sample lead time", value: "7-10 days, driven from approved artwork" },
      { label: "Bulk lead time", value: "14-18 days after sign-off, reversible builds add print time" },
      { label: "Recommended fabric", value: "140-160 GSM polyester eyelet mesh, optional interlock for heavier contact" },
      { label: "Print method", value: "Sublimation on polyester mesh, reversible construction, tackle twill numbers optional" },
      { label: "Shipping", value: "DDP or FOB, DDP transit in 8-22 days" },
    ],
    faq: [
      {
        q: "How does a reversible basketball jersey work?",
        a: "Both designs are printed onto the same mesh panel and the panel is sewn so either face can be worn outward. We print the full front and back of the home design, then run a second full-coverage pass for the road design on the reverse of the same piece before cutting. Nothing is sewn onto the back, so the reverse still carries names, numbers and sponsor marks. Reversible builds take extra print time, so plan that into the 14-18 day bulk window.",
      },
      {
        q: "Can we add tackle twill numbers to a sublimated jersey?",
        a: "Yes, and that combination is common in school and AAU programs that want the raised collegiate look. The body is printed edge to edge in sublimation, then the numerals are cut from tackle twill and stitched on the front and the back. The twill is sourced to match your palette, and the placement follows the artwork so the numbers line up with the crest and the name. Send a reference photo if you have a specific style in mind.",
      },
      {
        q: "Should we order tanks or short-sleeve jerseys?",
        a: "It depends on how the team dresses underneath. Tanks work best with a mandatory undershirt and suit AAU and summer leagues, while a jersey is the safer choice for school and rec programs where players wear whatever they choose under it. A mixed order covering both cuts from the same artwork is straightforward and still counts as one design, so there is no extra print setup for the second cut. Tell us the roster and we will recommend the mix.",
      },
      {
        q: "How do side panels affect the print?",
        a: "Side panels are cut from fabric rather than printed as a block of color, so the contrast is a true dye color instead of ink sitting on the surface. The panels are sewn into the torso before the garment is finished, which means the front and back graphics stop cleanly at the seam and the silhouette reads slimmer. Because both panels come from the same dye lot, the tone across the jersey stays consistent. Send the panel layout and we will place it under the artwork.",
      },
    ],
  },

  "dance": {
    intro: [
      {
        heading: "Stretch, recovery and why a leotard has to give back",
        body: "Dance apparel is judged on one property above all others: stretch and recovery. A 4-way stretch poly-spandex at 200-240 GSM extends in every direction and returns to its original shape after a stretch, which is what keeps a leotard from going baggy at the hip over a full rehearsal week. Print is sublimated into the fiber rather than coated on the surface, so a full-body gradient or a studio logo keeps the same soft hand as the unprinted fabric. That matters for a costume that is judged on movement, not only on fit.",
      },
      {
        heading: "Lining, drape and the difference between costume and rehearsal wear",
        body: "Costume and rehearsal wear are two different briefs, and they should not share one spec. A competition costume usually needs a lined body, shaped panels and a smooth drape, since it is designed to read as a finished garment under stage lighting. Rehearsal wear is judged on function: it needs to survive a wash every other day and hold its shape across a season. We can build both from the same artwork, with the heavier construction reserved for the performance piece, so a studio reorders against one design file and one color standard.",
      },
      {
        heading: "Matching a studio or a competitive team across one run",
        body: "A dance program usually needs a leotard, a crop top, a legging and a unitard, plus team or studio branding that stays consistent across all of them. Because the artwork is the same across the set, the pieces can be produced together on one production plan and shipped as one package, which simplifies distribution to a competition or a studio group order. Size runs for dance are often wide at the top end and tight at the bottom, so send the actual roster measurement chart and we will cut to it rather than to a standard size block.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces on a repeat order of the same artwork" },
      { label: "Sample lead time", value: "7-10 days from artwork approval, fitted sample available on request" },
      { label: "Bulk lead time", value: "14-18 days after the sample is approved" },
      { label: "Recommended fabric", value: "200-240 GSM four-way stretch poly-spandex" },
      { label: "Print method", value: "Sublimation on poly-spandex, full body and sleeve coverage" },
      { label: "Shipping", value: "DDP or FOB, DDP delivery in 8-22 days" },
    ],
    faq: [
      {
        q: "What stretch fabric should a dance leotard use?",
        a: "Four-way stretch poly-spandex is the standard for leotards and unitards because it extends in both length and width and recovers to its original shape. We build ours at 200-240 GSM, which is heavy enough to give a clean line under stage light and light enough for a full routine. Recovery is the property that matters over time, since a fabric that stretches without recovering reads as loose by the second rehearsal. Ask for a fabric swatch before sampling.",
      },
      {
        q: "What is the difference between costume and rehearsal wear?",
        a: "Costume is built for presentation, so it carries a lined body, shaped panels and a smooth drape that holds its line under stage lighting. Rehearsal wear is built for frequency: it is cut lighter, skips the lining, and prioritises holding shape across many wash cycles. The print is identical in both, so the studio branding and the color match across the set. Most programs order the costume version once for competition and the rehearsal version for weekly use.",
      },
      {
        q: "How is sizing handled for dancewear?",
        a: "Send the roster measurement chart, ideally in centimetres, and we cut to it. Standard size blocks rarely match a dance roster, because the fit has to work across a range of body types without the garment riding up during a lift. A size run can mix XS through XL in one design at no extra print cost. We would also ask for one fitted sample before bulk, since 7-10 days is cheap insurance against a whole set being built to the wrong block.",
      },
      {
        q: "Can a full studio set be produced in one order?",
        a: "Yes. A leotard, crop top, legging and unitard set can run from one artwork in a single production plan, then ship together so a studio group order arrives as one package. Minimums apply per design at 50 pieces, or 30 on a reorder, so the split across pieces matters more than the total. Send the pieces, the quantities and the measurements and we will confirm the cut plan and the production slot.",
      },
    ],
  },

  "boxing": {
    intro: [
      {
        heading: "Trunks built for the ring walk and the training floor",
        body: "Boxing kits carry a lot of branding in a small area, and the fabric has to hold a shape a fighter can move in. Our boxing trunks run on polyester satin or poly-spandex, with a ring-weight option for professional bouts where the garment needs to sit heavier and stay put through twelve rounds. Satin is the classic fight-night look and takes a full-panel print cleanly, so a fighter name, gym logo and event date run across the front and the back without a break at the seam.",
      },
      {
        heading: "Sponsor placement and event graphics that read at a distance",
        body: "A ring is a difficult viewing environment. Low light, fast movement and a long lens mean the graphics that matter are the ones with contrast and scale, not the ones with fine detail. We work with promoters and gyms on where the sponsor mark sits, whether that is a waistband panel, a side leg panel or the back of the trunks, and we keep it in the artwork so it stays flat and does not lift when the fighter moves. Event dates and bout numbers are set as text so a re-run for a later fight does not need a new file.",
      },
      {
        heading: "A complete set: trunks, robe, hoodie and training tee",
        body: "Most gym orders are a set rather than a single garment: trunks for the fight, a robe for the walkout, a hoodie for the corners and a short sleeve training tee for the gym floor. The catalog covers boxing trunks, robes, hoodies and training tees as a coordinated package, and they can share one artwork so the gym identity is identical across all four. The training tee is printed on the same process as the rest, which keeps the color reference consistent across the set and makes a reorder simpler.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces for a repeat run of an approved design" },
      { label: "Sample lead time", value: "7-10 days, artwork locked before cutting" },
      { label: "Bulk lead time", value: "14-18 days from artwork approval" },
      { label: "Recommended fabric", value: "Polyester satin or poly-spandex, ring-weight option for fight night" },
      { label: "Print method", value: "Sublimation on polyester satin and poly-spandex" },
      { label: "Shipping", value: "DDP or FOB, DDP to your door in 8-22 days" },
    ],
    faq: [
      {
        q: "What is ring-weight fabric and when do we use it?",
        a: "Ring-weight fabric is a heavier construction that hangs straighter and stays in place through a full bout, which is why it is specified for professional fight-night trunks. For daily gym use, poly-spandex is the more practical choice because it is lighter and more forgiving during rounds and pad work. A mid-weight option is also available when a fighter wants more structure than a training short without the full fight-night build.",
      },
      {
        q: "How do sponsor marks sit on boxing trunks?",
        a: "Placement is decided on the artwork before cutting begins. We typically use a side leg panel, a waistband panel or the back of the trunks, and the sponsor sits in the print so it stays flat and does not peel or crack when the fighter moves. Low light and fast movement at a fight make contrast and scale more important than detail, so we usually simplify a busy logo. Send a vector file and we will recommend the position that reads best.",
      },
      {
        q: "Can you produce a trunks, robe and tee set?",
        a: "Yes, and it is the most common boxing order we take. The trunks, robe, hoodie and training tee are built from one artwork so the fighter name, gym logo and event branding match across the whole set, and they are produced together on one production plan. Minimums are counted per design at 50 pieces, or 30 on a reorder, so send the quantities per piece and we will confirm how the set is split across the run.",
      },
      {
        q: "Can event dates be changed between bouts?",
        a: "Yes. Dates, bout numbers and opponent names are set as text in the artwork, so a change is a layout edit rather than a new design. That keeps a re-run for a later fight on the same reprint process and the same bulk timeline of 14-18 days, which matters when a card is rescheduled at short notice. Send the artwork once with the editable fields identified and we will build a reusable template for the promoter.",
      },
    ],
  },

  "soccer": {
    intro: [
      {
        heading: "The kit as one order: shirt, short and sock",
        body: "A soccer kit is a set, not a shirt. We build shirt, short and sock from one artwork so the crest, the trim color and the sponsor marks land in the same place on every piece, and the sock is dyed to the same colorway rather than being a separate product sourced elsewhere. Shirts run on 140-160 GSM eyelet mesh for the same reason as other field sports: it breathes, it dries and it survives a season of machine washing. Club and tournament orders ship as one package with the pieces counted per set.",
      },
      {
        heading: "Numbers, names and league size runs",
        body: "Squad orders need individual numbers and names, and a league roster is rarely one size. Both are handled inside the print file rather than by re-printing each shirt: the name and number are placed as text at fixed positions, and the artwork is set so the same layout works across the size run, including the larger sizes where a chest number can drift out of proportion if the layout is scaled blindly. We ask for the roster by name and number so the sheet is checked before it goes to print.",
      },
      {
        heading: "What league and tournament buyers usually order",
        body: "Most club and school orders settle into one of three patterns: a full squad kit with home and away shirts, a single match kit with a light warm-up layer, or a tournament run where every player needs the same set before a weekend. In each case the constraint is the size run and the deadline, not the decoration. Our factory runs three shifts on twelve lines, so a 500-piece tournament kit inside a two-week window is realistic, and the reorder MOQ of 30 pieces covers the extra player who joins mid-season.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces per design on a reorder" },
      { label: "Sample lead time", value: "7-10 days from artwork approval, roster list checked before print" },
      { label: "Bulk lead time", value: "14-18 days following sample sign-off" },
      { label: "Recommended fabric", value: "140-160 GSM polyester eyelet mesh, birdseye or interlock options" },
      { label: "Print method", value: "Sublimation on polyester eyelet mesh, shirt short and sock set" },
      { label: "Shipping", value: "DDP or FOB, door-to-door DDP in 8-22 days" },
    ],
    faq: [
      {
        q: "Can shirt, short and sock be ordered as one kit?",
        a: "Yes, and we recommend it, because the pieces are dyed in the same run and share one artwork file. The sock is produced to the same colorway as the shirt and short, so the trim and the stripe match rather than being approximated. Minimums apply per design, so a kit counts as three designs at 50 pieces each, or 30 on a reorder of the same artwork. Send the quantities per piece and we will build one production slot around them.",
      },
      {
        q: "How do individual names and numbers work?",
        a: "Names and numbers are set as text within the artwork at fixed positions on the chest and the back, so every shirt is different while every shirt comes from the same production run. We ask for the roster in a simple list of number, name and size, and that list is checked against the artwork before the sample is produced. Because the text is transferred into the polyester, it does not crack or peel and it does not sit on the chest as a raised layer.",
      },
      {
        q: "What size run should a league order cover?",
        a: "A league roster typically runs from youth small through adult large, and it is normal for a single design to be produced across a wide size range at no extra print cost. Send the actual count per size rather than a guess, because a short size at the end of the run delays the whole shipment. If you are unsure of the split, tell us the age groups and we will suggest a ratio, then confirm it with the club before cutting.",
      },
      {
        q: "What is the typical lead time for a tournament kit?",
        a: "A sample takes 7-10 days from artwork approval and bulk production runs 14-18 days after sign-off, with the option to skip the physical sample on artwork we have already produced. Shipping is quoted DDP for door-to-door delivery with duties prepaid, or FOB Yiwu if you use your own forwarder. Working back from a tournament date, send the artwork about five weeks ahead for a comfortable full run.",
      },
    ],
  },

  "t-shirt": {
    intro: [
      {
        heading: "Choosing the blank before choosing the print",
        body: "Most t-shirt problems are decided before a single pixel is printed. The blank sets the hand feel, the weight and the drape, so it is worth settling first. Polyester at 160-200 GSM gives a light, quick-drying garment with unlimited color and no cracking, while 100% cotton at 180-220 GSM gives the soft hand that retail buyers expect, printed with all-over digital print so the artwork still covers the full panel edge to edge. A tee with a side seam that interrupts the graphic will always look worse than one cut for the artwork.",
      },
      {
        heading: "Necklines, weight and fit that hold up in wear",
        body: "Three details decide whether a printed tee looks like a retail product or a giveaway. The neckline matters most: a ribbed collar holds its shape through repeated washing, and a self-fabric collar with a taping finish gives a cleaner line than a raw cut edge. The weight follows the market, with 160-200 GSM polyester for an active fit and 180-220 GSM cotton for a heavier hand. Fit is the third point, since a boxy or drop-shoulder block changes how a full-body print reads, and an oversized cut gives more panel area for artwork.",
      },
      {
        heading: "Digital print on cotton versus sublimation on polyester",
        body: "The print method follows the fiber, not the preference. Cotton cannot be sublimated, so cotton blanks go through all-over digital print, where the ink is applied across the whole panel and cured into the surface, giving a soft hand and a matte finish. Polyester takes dye sublimation, where the artwork turns to gas under heat and bonds inside the fiber, so it stays saturated after washing and adds no weight. We will send samples on both if you are deciding between them, because the hand feel difference is easier to judge in person.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces for a second drop of the same artwork" },
      { label: "Sample lead time", value: "7-10 days, sample shipped after file approval" },
      { label: "Bulk lead time", value: "14-18 days of bulk sewing after sample approval" },
      { label: "Recommended fabric", value: "Polyester 160-200 GSM or cotton 180-220 GSM" },
      { label: "Print method", value: "Sublimation on polyester, all-over digital print on cotton" },
      { label: "Shipping", value: "DDP or FOB, DDP door-to-door in 8-22 days" },
    ],
    faq: [
      {
        q: "Should we print on cotton or polyester?",
        a: "Polyester is the better choice for a garment that gets washed hard or worn outdoors, because sublimation bonds color inside the fiber, so there is no surface layer to crack and the fabric dries fast. Cotton gives the softer hand that lifestyle and retail buyers want, printed with all-over digital print for full panel coverage with a matte surface. Both print edge to edge. If the audience is a working crew or a sports club, polyester is usually the lower risk choice.",
      },
      {
        q: "What is the minimum for a printed t-shirt?",
        a: "The minimum is 50 pieces per design, and that is a per-design count rather than a per-order count, so an order can mix several designs as long as each one clears 50. Reorders of artwork we have already printed start at 30 pieces, which is the number most event and merch buyers use for a second drop. Send the design split and the totals and we will confirm the production plan before you commit.",
      },
      {
        q: "How do you handle necklines and fit?",
        a: "Send the blank you like and we will match it, or we can recommend a construction. A ribbed collar with a taping finish survives repeated washing better than a raw cut edge, and a self-fabric collar gives a cleaner line under a full-panel print. Fit is chosen per market: 160-200 GSM polyester for an active or relaxed fit, 180-220 GSM cotton for a heavier hand. We will send a sample in your target size so you can check the drape and the print together.",
      },
      {
        q: "How long does a t-shirt order take end to end?",
        a: "Plan on 7-10 days for a sample and 14-18 days for bulk production after sign-off, and treat the sample as a real step rather than a formality, because neckline, drape and print saturation are easier to judge on a finished garment. Shipping adds 8-22 days door to door on DDP, or you can take FOB Yiwu and use your own forwarder. For a fixed event date, work back about six weeks from delivery.",
      },
    ],
  },

  "jersey": {
    intro: [
      {
        heading: "Interlock or mesh, and why the fabric defines the jersey",
        body: "A jersey is defined by two fabric families. Interlock at 160-200 GSM is a smooth, dense knit with a clean face, which is the right choice for a basketball or football body where the graphic needs to read crisply and the garment has to hold its shape through contact. Eyelet mesh at 140-160 GSM is an open structure that moves air and is the standard for soccer, lacrosse and other field kits. Both take a full front, back and sleeve print with numbers, names and sponsor logos included, with no seam interruption.",
      },
      {
        heading: "Panels, names and the cost of a true squad set",
        body: "A squad set is not a single shirt multiplied. Names and numbers change across the team, which makes each piece a variation on a base layout, and the layout has to be checked for proportion rather than simply scaled. Panel construction matters too: a set-in sleeve reads cleaner than a raglan on some bodies, and a contrast side panel or a mesh side insert changes how the torso graphic is cropped. We build to a tech pack or a reference sample, and we test the full name and number set on the sample before the bulk run starts.",
      },
      {
        heading: "From a single kit to league-wide production",
        body: "League and club buyers usually start with one team, then need the same artwork at a second size, a second colorway, or across every division in the league. Because the spec is kept on file for 24 months and reorders of the same artwork start at 30 pieces, adding a division later does not restart the process. Our factory runs 12 production lines on three shifts with six inline printers and 180 sewing machines, so a league-wide run of several hundred pieces is a scheduled slot rather than an exception.",
      },
    ],
    specs: [
      { label: "Minimum order", value: "50 pieces per design, 30 pieces for a repeat of an approved squad file" },
      { label: "Sample lead time", value: "7-10 days, built against the submitted tech pack" },
      { label: "Bulk lead time", value: "14-18 days after sample approval" },
      { label: "Recommended fabric", value: "Polyester 160-200 GSM interlock or 140-160 GSM eyelet mesh" },
      { label: "Print method", value: "Sublimation on polyester interlock and mesh, front back and sleeve" },
      { label: "Shipping", value: "DDP or FOB, DDP door-to-door in 8-22 days, sea or air freight" },
    ],
    faq: [
      {
        q: "Which fabric should a team jersey use?",
        a: "Interlock at 160-200 GSM for a smooth, dense body that holds its shape and reads crisply, or eyelet mesh at 140-160 GSM for an open structure that moves air in play. Basketball, football and training bodies usually take interlock, while soccer, lacrosse and field hockey run on mesh. Both are stocked at the factory, so a full size run does not wait on a mill. We will send a swatch if you are still deciding.",
      },
      {
        q: "How are names and numbers printed?",
        a: "Names, numbers and sponsor logos are set inside the print file and transferred into the polyester, so they stay crisp and do not peel. The full front, back and both sleeves are covered, which means a large back number does not need a separate stitched layer sitting on top of the graphic. If a design calls for a specific font, height or distance from the shoulder, send the reference and we will hold it across every piece in the squad.",
      },
      {
        q: "Can we order a squad set with different names?",
        a: "Yes. A squad set is one base artwork with the name and number varying per player, and we produce it as a single run so every piece comes out of the same print and the same dye lot. The roster list should give number, name and size for each player, and we check that list against the artwork before the sample is made. Minimums are counted per design, so a single base design across a whole squad is the most efficient way to order.",
      },
      {
        q: "What does a jersey order include beyond the garment?",
        a: "The garment is cut, printed, sewn and packed on one floor, with quality control at AQL 2.5 sampling and a dedicated eight-person QC team on inspection. Every jersey in the run gets its own panel set, and packing with poly-bags, hangtags and cartons is handled to your spec. A US warehouse in Fontana CA is also available if you want buffer stock for a reorder, and DDP or FOB shipping is quoted with the order.",
      },
    ],
  },
};
